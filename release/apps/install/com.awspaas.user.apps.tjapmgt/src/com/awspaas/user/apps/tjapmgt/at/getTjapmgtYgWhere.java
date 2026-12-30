package com.awspaas.user.apps.tjapmgt.at;

import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.exception.AWSExpressionException;

public class getTjapmgtYgWhere extends AbstExpression {

    public getTjapmgtYgWhere(ExpressionContext atContext, String expressionValue) {
        super(atContext, expressionValue);
    }

    @Override
    public String execute(String s) throws AWSExpressionException {
        // 当前登录用户
        String strUserId = getParameter(s, 1);
        String strTj = "OPERATOR='" + strUserId + "'";
        // 法人单位审批规则表
        String strCntSql = "select COUNT(FRDW_PK) AS FRDW_PK from BO_TJ_REVIEWER_FR " + " where INSTR(SQ_USER, '"
                + strUserId + "')>0 or CWBP='" + strUserId + "' or CWJH='" + strUserId + "' or CWCN='" + strUserId
                + "' or CWKJ='" + strUserId + "'";
        int iCnt = DBSql.getInt(strCntSql, "FRDW_PK");
        if (iCnt > 0) {
            strTj = strTj + " OR ";
            strTj = strTj + "PAYMENT_UNIT_PK in (";
            strTj = strTj + "select DISTINCT FRDW_PK from BO_TJ_REVIEWER_FR where INSTR(SQ_USER, '";
            strTj = strTj + strUserId;
            strTj = strTj + "')>0 or CWBP='";
            strTj = strTj + strUserId;
            strTj = strTj + "' or CWJH='";
            strTj = strTj + strUserId;
            strTj = strTj + "' or CWCN='";
            strTj = strTj + strUserId;
            strTj = strTj + "' or CWKJ='";
            strTj = strTj + strUserId;
            strTj = strTj + "')";
        }
        return strTj;
    }
}
