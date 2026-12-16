package com.awspaas.user.apps.tjhtgl.at;

import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.exception.AWSExpressionException;

public class getRLJT extends AbstExpression {

    public String getDescription() {
        return "根据部门id全路径获取所属集团";
    }

    public String getProvider() {
        return "梁雪冬";
    }

    public String getVersion() {
        return "1.0";
    }

    public getRLJT(ExpressionContext atContext, String expressionValue) {
        super(atContext, expressionValue);
    }

    @Override
    public String execute(String s) throws AWSExpressionException {
        //bindid
        String deptId = getParameter(s, 1);
        String[] arrDep = deptId.split("/");
        // 集团
        String strJtId = arrDep[0];
        return strJtId;
    }
}
