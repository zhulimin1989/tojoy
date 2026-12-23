package com.awspaas.user.apps.tjapmgt.at;

import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.org.model.DepartmentModel;
import com.actionsoft.bpms.org.model.UserMapModel;
import com.actionsoft.bpms.org.model.UserModel;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.exception.AWSExpressionException;
import com.actionsoft.sdk.local.SDK;

import java.util.List;

public class getAuthorizedPerson extends AbstExpression {

    /**
     * 老板对接事业部在 ORGDEPARTMENT 中的主键。
     */
    private static final String LBDJ_DEPT_ID = "df51a5cd-80de-43ef-a409-6e0e0db82b32";

    public String getDescription() {
        return "获取当前登录录用户可发起申请的付款合同编号";
    }

    public String getProvider() {
        return "张志东";
    }

    public String getVersion() {
        return "1.0";
    }

    public getAuthorizedPerson(ExpressionContext atContext, String expressionValue) {
        super(atContext, expressionValue);
    }

    @Override
    public String execute(String s) throws AWSExpressionException {
        // 当前登录人的userId账号
        String strUserId = getParameter(s, 1);

        StringBuilder strWhere = new StringBuilder();
        String sql = "SELECT DJBH FROM BO_TJ_FYCZ_GRSQ WHERE SQ_KSR<=SYSDATE and SQ_JSR>=SYSDATE and SQ_USER='" + strUserId + "' and SQ_DJLX='1'";
        List<RowMap> lsData = DBSql.getMaps(sql, new Object[]{});
        String strRtn = "";
        if (!lsData.isEmpty()) {
            for (RowMap rmData : lsData) {
                String strSqUser = rmData.getString("DJBH");
                String[] strlist;
                strlist = strSqUser.split(",");
                for (String strTmp : strlist) {
                    strWhere.append("'");
                    strWhere.append(strTmp);
                    strWhere.append("'");
                    strWhere.append(",");
                }
            }
            if (strWhere.length() > 0) {
                strWhere = new StringBuilder(strWhere.substring(0, strWhere.length() - 1));
                strRtn = "MA_CON_NO IN (" + strWhere + ") OR SPDH IN (" + strWhere + ")";
                strRtn = strRtn + " OR OPERATOR='" + strUserId + "'";
            }
        } else {
            strRtn = "OPERATOR='" + strUserId + "'";
        }
        // 老板对接事业部（含下级部门）员工：除原有权限外，额外可查看 LBDJ 同步的未终止合同
        if (isLbdjDeptEmployee(strUserId)) {
            // VIEW_EU_FKHTCD_INFO 没有 APPLY_TYPE 列，按 BINDID 关联主表过滤 APPLY_TYPE <> '2'
            String lbdjScope = "SYSTEM='LBDJ' AND BINDID IN ("
                    + "SELECT BINDID FROM BO_EU_TJHTGLP_SPD"
                    + " WHERE SYSTEM='LBDJ' AND APPLY_TYPE <> '2')";
            strRtn = "(" + strRtn + ") OR (" + lbdjScope + ")";
        }
        return strRtn;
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
            // 组织信息读取异常时不扩大查询范围，保持原有权限逻辑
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
