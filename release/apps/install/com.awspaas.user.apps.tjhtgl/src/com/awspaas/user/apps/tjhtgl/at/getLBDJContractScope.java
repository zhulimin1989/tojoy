package com.awspaas.user.apps.tjhtgl.at;

import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.org.model.DepartmentModel;
import com.actionsoft.bpms.org.model.UserMapModel;
import com.actionsoft.bpms.org.model.UserModel;
import com.actionsoft.exception.AWSExpressionException;
import com.actionsoft.sdk.local.SDK;

import java.util.List;

/**
 * 老板对接事业部员工合同查询范围 AT 公式。
 * 当前登录人为老板对接事业部（含下级部门）有效员工时，额外返回 LBDJ 同步的非终止合同过滤条件。
 */
public class getLBDJContractScope extends AbstExpression {

    /**
     * 老板对接事业部在 ORGDEPARTMENT 中的主键。
     */
    private static final String LBDJ_DEPT_ID = "df51a5cd-80de-43ef-a409-6e0e0db82b32";

    public String getDescription() {
        return "老板对接事业部员工可查询LBDJ同步的非终止合同";
    }

    public String getProvider() {
        return "张志东";
    }

    public String getVersion() {
        return "1.0";
    }

    public getLBDJContractScope(ExpressionContext atContext, String expressionValue) {
        super(atContext, expressionValue);
    }

    @Override
    public String execute(String s) throws AWSExpressionException {
        String userId = getParameter(s, 1);
        if (!isLbdjDeptEmployee(userId)) {
            return "1 = 0";
        }
        return "(SYSTEM='LBDJ' AND APPLY_TYPE <> '2')";
    }

    /**
     * 判断用户是否为老板对接事业部（含下级部门）的有效员工。
     * 同时检查用户主部门 ORGUSER.DEPARTMENTID 和组织映射 ORGUSERMAP。
     *
     * @param userId 当前登录用户 ID
     * @return true 表示属于老板对接事业部组织范围
     */
    private boolean isLbdjDeptEmployee(String userId) {
        if (userId == null || userId.trim().isEmpty()) {
            return false;
        }
        try {
            String uid = userId.trim();
            UserModel user = SDK.getORGAPI().getUser(uid);
            if (user == null || user.isClosed()) {
                return false;
            }
            DepartmentModel lbdjDept = SDK.getORGAPI().getDepartmentById(LBDJ_DEPT_ID);
            if (lbdjDept == null) {
                return false;
            }
            DepartmentModel userDept = SDK.getORGAPI().getDepartmentById(user.getDepartmentId());
            if (isLbdjDeptOrSub(lbdjDept, userDept)) {
                return true;
            }
            List<UserMapModel> userMaps = SDK.getORGAPI().getUserMaps(uid);
            if (userMaps != null) {
                for (UserMapModel userMap : userMaps) {
                    if (userMap != null && userMap.isShow()) {
                        DepartmentModel mapDept = SDK.getORGAPI().getDepartmentById(userMap.getDepartmentId());
                        if (isLbdjDeptOrSub(lbdjDept, mapDept)) {
                            return true;
                        }
                    }
                }
            }
        } catch (Exception e) {
            // 组织信息读取异常时不扩大查询范围
            return false;
        }
        return false;
    }

    /**
     * 判断部门是否为老板对接事业部本身或其下级部门。
     *
     * @param lbdjDept 老板对接事业部
     * @param dept     待判断部门
     * @return true 表示该部门在老板对接事业部组织树内
     */
    private boolean isLbdjDeptOrSub(DepartmentModel lbdjDept, DepartmentModel dept) {
        if (dept == null) {
            return false;
        }
        return LBDJ_DEPT_ID.equals(dept.getId()) || lbdjDept.isAncestor(dept);
    }
}
