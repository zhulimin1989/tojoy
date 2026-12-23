package com.awspaas.user.apps.tjapmgt.at;

import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.exception.AWSExpressionException;

import java.util.List;

public class getAuthorizedPerson extends AbstExpression {

    public String getDescription() {
        return "获取当前登录录用户可发起申请的付款合同编号";
    }

    public String getProvider() {
        return "张志东";
    }

    public String getVersion() {
        return "1.0";
    }

    public getAuthorizedPerson(ExpressionContext atContext, String expressionValue) {
        super(atContext, expressionValue);
    }

    @Override
    public String execute(String s) throws AWSExpressionException {
        // 当前登录人的userId账号
        String strUserId = getParameter(s, 1);

        StringBuilder strWhere = new StringBuilder();
        String sql = "SELECT DJBH FROM BO_TJ_FYCZ_GRSQ WHERE SQ_KSR<=SYSDATE and SQ_JSR>=SYSDATE and SQ_USER='" + strUserId + "' and SQ_DJLX='1'";
        List<RowMap> lsData = DBSql.getMaps(sql, new Object[]{});
        String strRtn = "";
        if (!lsData.isEmpty()) {
            for (RowMap rmData : lsData) {
                String strSqUser = rmData.getString("DJBH");
                String[] strlist;
                strlist = strSqUser.split(",");
                for (String strTmp : strlist) {
                    strWhere.append("'");
                    strWhere.append(strTmp);
                    strWhere.append("'");
                    strWhere.append(",");
                }
            }
            if (strWhere.length() > 0) {
                strWhere = new StringBuilder(strWhere.substring(0, strWhere.length() - 1));
                strRtn = "MA_CON_NO IN (" + strWhere + ") OR SPDH IN (" + strWhere + ")";
                strRtn = strRtn + " OR OPERATOR='" + strUserId + "'";
            }
        } else {
            strRtn = "OPERATOR='" + strUserId + "'";
        }
        return strRtn;
    }

}
