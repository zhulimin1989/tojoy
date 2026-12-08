package com.awspaas.user.apps.tjapmgt.at;

import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.exception.AWSExpressionException;

public class getTjapmgtDeptidWhere extends AbstExpression {
    public getTjapmgtDeptidWhere(ExpressionContext atContext, String expressionValue) {
        super(atContext, expressionValue);
    }

    @Override
    public String execute(String s) throws AWSExpressionException {
        String str = getParameter(s, 1); // 当前登录用户部门全路径ID
        int index = str.indexOf('/');
        String strTj = str.substring(0, index);
    
        return strTj;
    }
}
