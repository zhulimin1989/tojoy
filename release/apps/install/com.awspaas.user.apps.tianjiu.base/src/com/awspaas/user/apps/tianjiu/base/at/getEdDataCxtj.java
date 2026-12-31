package com.awspaas.user.apps.tianjiu.base.at;

import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.exception.AWSExpressionException;

public class getEdDataCxtj extends AbstExpression {

    public String getDescription() {
        return "根据登录用户获取额度提报数据的查询条件";
    }

    public String getProvider() {
        return "张志东";
    }

    public String getVersion() {
        return "1.0";
    }

    public getEdDataCxtj(ExpressionContext atContext, String expressionValue) {
        super(atContext, expressionValue);
    }

    @Override
    public String execute(String expression) throws AWSExpressionException {
        String strUserId = getParameter(expression, 1); // 登录用户
        String strRtnCxtj = "";
        String strCxSql = "select COUNT(ID) AS CNT_ID from BO_EU_RYFL_EDFF_M where INSTR(SQCXUSER, '" + strUserId + "')>0";
        int iCnt = DBSql.getInt(strCxSql, "CNT_ID");
        if (iCnt > 0) {
            strRtnCxtj = "INSTR(SQCXUSER, '" + strUserId + "')>0";
            strRtnCxtj = strRtnCxtj + " OR CREATEUSER='" + strUserId + "'";
        } else {
            strRtnCxtj = "CREATEUSER='" + strUserId + "'";
        }
        return strRtnCxtj;
    }
}
