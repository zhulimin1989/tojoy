package com.awspaas.user.apps.tjapmgt.at;

import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.exception.AWSExpressionException;

import java.util.List;
import java.util.Map;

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
        String strUserId = getParameter(s, 1);
        String strWhere = "";
        String sql = "select DJBH from BO_TJ_FYCZ_GRSQ " + " where SQ_KSR<=SYSDATE and SQ_JSR>=SYSDATE and SQ_USER='"
                + strUserId + "' and SQ_DJLX='1'";
        List<RowMap> lsData = DBSql.getMaps(sql, new Object[]{});
        String strRtn = "";
        if (lsData.size() > 0) {
            for (RowMap rmData : lsData) {
                String strSqUser = rmData.getString("DJBH");
                String[] strlist;
                strlist = strSqUser.split(",");
                for (String strTmp : strlist) {
                    strWhere = strWhere + "'";
                    strWhere = strWhere + strTmp;
                    strWhere = strWhere + "'";
                    strWhere = strWhere + ",";
                }
            }
            if (strWhere.length() > 0) {
                strWhere = strWhere.substring(0, strWhere.length() - 1);
                strRtn = "MA_CON_NO IN (" + strWhere + ") OR SPDH IN (" + strWhere + ")";
                strRtn = strRtn + " OR OPERATOR='" + strUserId + "'";
            }
            
//        	strWhere="select "+ 
//"DJBH "+
//"from "+
//"("+
// // ----将列拆分成多行的语句
//  "select distinct REGEXP_SUBSTR(a.DJBH, '[^,]+', 1, L) AS DJBH "+ 
//  "from BO_TJ_FYCZ_GRSQ a, (SELECT LEVEL L FROM DUAL CONNECT BY LEVEL <= 10000) b "+
//  "WHERE (b.L(+) <= LENGTH(a.DJBH) - LENGTH(REPLACE(a.DJBH, ',')) + 1 )  AND a.SQ_KSR<=SYSDATE and a.SQ_JSR>=SYSDATE and a.SQ_USER='"
//                + strUserId + "' and a.SQ_DJLX='1' "+
//") tt "+
//"where trim(tt.DJBH) is not null";
//        	strRtn = "MA_CON_NO IN (" + strWhere + ")";
//        	strRtn = strRtn + " OR OPERATOR='" + strUserId + "'";
        } else {
            strRtn = "OPERATOR='" + strUserId + "'";
        }
        return strRtn;
    }
}
