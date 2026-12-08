package com.awspaas.user.apps.tianjiu.base.at;

import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.exception.AWSExpressionException;

public class getEdsyDataCxtj extends AbstExpression {
    public String getDescription() {
        return "根据登录用户获取额度使用报数据的查询条件";
    }

    public String getProvider() {
        return "张志东";
    }

    public String getVersion() {
        return "1.0";
    }

    public getEdsyDataCxtj(ExpressionContext atContext, String expressionValue) {
        super(atContext, expressionValue);
    }

    @Override
    public String execute(String expression) throws AWSExpressionException {
        String strUserNo = getParameter(expression, 1); // 员工编号
        String strRtnCxtj = "";
        String strCxSql = "select COUNT(ID) AS CNT_ID from BO_EU_RYFL_EDSY where INSTR(SQCXUSER, '" + strUserNo + "')>0";
        int iCnt = DBSql.getInt(strCxSql, "CNT_ID");
        if (iCnt > 0) {
            strRtnCxtj = "INSTR(SQCXUSER, '" + strUserNo + "')>0";
            strRtnCxtj = strRtnCxtj + " OR EDSY_FLD2='" + strUserNo + "'";
        } else {
            strRtnCxtj = "EDSY_FLD2='" + strUserNo + "'";
        }
        return strRtnCxtj;
    }
}
