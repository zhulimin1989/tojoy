package com.awspaas.user.apps.tjapmgt.at;

import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.exception.AWSExpressionException;

public class getTjapmgtDeptidWhere extends AbstExpression {

    public getTjapmgtDeptidWhere(ExpressionContext atContext, String expressionValue) {
        super(atContext, expressionValue);
    }

    @Override
    public String execute(String s) throws AWSExpressionException {
        // 当前登录用户部门全路径ID
        String str = getParameter(s, 1);
        int index = str.indexOf('/');
        return str.substring(0, index);
    }
}
