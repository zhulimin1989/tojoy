package com.awspaas.user.apps.tjhtgl.at;

import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.exception.AWSExpressionException;

/**
 * 合同台账按上市/非上市归属范围过滤的 AT 公式。
 * 用法：@getShangshiBySSJT(@departmentPathName(),OWNERSHIP)。
 * 当前登录人部门路径属于企服总部、平台集团、网科集团（含下级部门）时，
 * 仅可查看归属单位为这三个上市板块的合同；其他部门仅可查看归属单位不属于这三个板块的合同。
 */
public class getShangshiBySSJT extends AbstExpression {

    /**
     * 上市板块对应的部门名称，ORGDEPARTMENT 中同名历史部门也会一并匹配。
     */
    private static final String LISTED_GROUP_NAMES = "'企服总部','平台集团','网科集团'";

    public String getDescription() {
        return "根据部门路径获取上市非上市合同查询权限";
    }

    public String getProvider() {
        return "梁雪冬";
    }

    public String getVersion() {
        return "1.0";
    }

    public getShangshiBySSJT(ExpressionContext atContext, String expressionValue) {
        super(atContext, expressionValue);
    }

    @Override
    public String execute(String s) throws AWSExpressionException {
        // 当前登录人部门名称全路径
        String dept = getParameter(s, 1);
        // 合同归属单位字段，例如 OWNERSHIP
        String ssjt = getParameter(s, 2);
        if (isBlank(dept) || isBlank(ssjt)) {
            return "1 = 0";
        }
        String listedGroupIdsSql = "SELECT ID FROM ORGDEPARTMENT WHERE DEPARTMENTNAME in (" + LISTED_GROUP_NAMES + ")";
        if (isListedGroupDept(dept)) {
            return ssjt + " in (" + listedGroupIdsSql + ")";
        }
        return ssjt + " not in (" + listedGroupIdsSql + ")";
    }

    /**
     * 判断部门全路径是否属于上市板块（企服总部、平台集团、网科集团及其下级部门）。
     */
    private static boolean isListedGroupDept(String dept) {
        return dept.contains("企服总部") || dept.contains("平台集团") || dept.contains("网科集团");
    }

    private static boolean isBlank(String value) {
        return value == null || value.trim().isEmpty();
    }

}
