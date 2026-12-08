package com.awspaas.user.apps.tianjiu.base.at;

import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.exception.AWSExpressionException;
import com.actionsoft.sdk.local.SDK;

public class getCreateUserPathnm extends AbstExpression {
    public String getDescription() {
        return "获取流程创建人所选的部门全路径名称";
    }

    public String getProvider() {
        return "张志东";
    }

    public String getVersion() {
        return "1.0";
    }

    public getCreateUserPathnm(ExpressionContext atContext, String expressionValue) {
        super(atContext, expressionValue);
    }

    @Override
    public String execute(String expression) throws AWSExpressionException {
        String strBindId = getParameter(expression, 1); // 流程实例ID
        String strDeptSql = "SELECT CREATEUSERDEPTID FROM WFC_PROCESS WHERE ID='" + strBindId + "'";
        String strDeptId = DBSql.getString(strDeptSql);
        String strDeptPath = SDK.getRuleAPI().executeAtScript("@departmentPathName(" + "org," + strDeptId + ")");
        return strDeptPath;
    }
}
