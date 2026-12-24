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
        //部门
        String dept = getParameter(arg0, 1);
        //付款单位
        String fkdw = getParameter(arg0, 2);
        String sql = "";
        if (!dept.isEmpty()) {
            if (dept.indexOf("企服总部") != 0 || dept.indexOf("平台集团") != 0 || dept.indexOf("网科集团") != 0) {
                sql = fkdw + " in (SELECT UNIFIED_CD FROM BO_TJ_TJFRDW_DA WHERE JTNM ='企服总部' or JTNM ='平台集团'  or JTNM ='网科集团'  )";
            } else {
                sql = fkdw + " in (SELECT UNIFIED_CD FROM BO_TJ_TJFRDW_DA WHERE JTNM <>'企服总部' and JTNM <>'平台集团'  and JTNM <>'网科集团'  )";
            }
        }
        return sql;
    }

}
