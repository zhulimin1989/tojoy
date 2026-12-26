package com.tojoy.apps.fygl.at;

import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.exception.AWSExpressionException;

public class getShangshiByUID extends AbstExpression {


    public String getDescription() {
        return "根据uid获取上市非上市的报表查询权限";
    }

    public String getProvider() {
        return "梁雪冬";
    }

    public String getVersion() {
        return "1.0";
    }

    public getShangshiByUID(ExpressionContext atContext, String expressionValue) {
        super(atContext, expressionValue);
    }
    @Override
    public String execute(String arg0) throws AWSExpressionException {
        String dept = getParameter(arg0, 1);
        String fkdw = getParameter(arg0, 2);
        String targetField = getParameter(arg0, 3);

        // 第三个参数指定 BO_TJ_TJFRDW_DA 中的匹配列；
        // 老模型未传或传了非白名单值时，保持原行为按 UNIFIED_CD 匹配
        if (!"DEPARTMENTNAME".equalsIgnoreCase(targetField)) {
            targetField = "UNIFIED_CD";
        }

        if (dept == null || dept.trim().isEmpty()) {
            return "1=0";
        }

        boolean listed = dept.indexOf("企服总部") >= 0
            || dept.indexOf("平台集团") >= 0
            || dept.indexOf("网科集团") >= 0;

        String jtnmCondition = listed
            ? "JTNM in ('企服总部','平台集团','网科集团')"
            : "JTNM not in ('企服总部','平台集团','网科集团')";

        return fkdw + " in (select distinct " + targetField
            + " from BO_TJ_TJFRDW_DA where " + jtnmCondition + ")";
    }
    
}
