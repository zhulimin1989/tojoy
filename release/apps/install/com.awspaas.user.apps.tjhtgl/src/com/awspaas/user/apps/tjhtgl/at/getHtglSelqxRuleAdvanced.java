package com.awspaas.user.apps.tjhtgl.at;

import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.exception.AWSExpressionException;
import com.awspaas.user.apps.tjhtgl.util.tjhtglUtil;

import java.util.ArrayList;
import java.util.List;

public class getHtglSelqxRuleAdvanced extends AbstExpression {

    public String getDescription() {
        return "获取配置的合同查询权限并返回可以查询的合同和支付数据";
    }

    public String getProvider() {
        return "梁雪冬";
    }

    public String getVersion() {
        return "1.0";
    }

    public getHtglSelqxRuleAdvanced(ExpressionContext atContext, String expressionValue) {
        super(atContext, expressionValue);
    }

    public String execute(String s) throws AWSExpressionException {
        String strUserid = this.getParameter(s, 1);
        String OPERATOR = this.getParameter(s, 2);
        String REV_COMP = this.getParameter(s, 3);
        String strSqlWhere = "";
        strSqlWhere = OPERATOR + "='" + strUserid + "'";
        String strFrdwWhere = this.getFrdwCxtj(strUserid, REV_COMP);
        if (strFrdwWhere.length() > 0) {
            strSqlWhere = strSqlWhere + " OR " + strFrdwWhere;
        }
        return strSqlWhere;
    }

    private String getFrdwCxtj(String strUserid, String REV_COMP) {
        String strFrdwWhere = "";
        String strFrgzSql = "SELECT ZTFRNPK FROM ( SELECT ZTFRNPK FROM BO_EU_ZTFRGZ_M M,BO_EU_ZTFRGZ_D D WHERE M.BINDID = D.BINDID AND ( D.SPUSRR = '" + strUserid + "' OR INSTR( M.SQUSER, '" + strUserid + "' ) > 0 ) UNION ALL" + " SELECT FRDW_PK AS ZTFRNPK" + " FROM BO_TJ_REVIEWER_FR" + " WHERE ( CWBP = '" + strUserid + "'" + " OR CWJH = '" + strUserid + "'" + " OR CWYZ = '" + strUserid + "'" + " OR CWDA = '" + strUserid + "'" + " OR CWCN = '" + strUserid + "'" + " OR CWKJ = '" + strUserid + "'" + " OR INSTR( SQ_USER, '" + strUserid + "' ) > 0" + " ) ) GROUP BY ZTFRNPK";
        List<RowMap> lsFrgzData = DBSql.getMaps(strFrgzSql, new Object[0]);
        if (lsFrgzData.size() > 0) {
            List<String> lsFrdw = new ArrayList<>();
            for (RowMap frgzData : lsFrgzData) {
                lsFrdw.add(frgzData.getString("ZTFRNPK"));
            }
            strFrdwWhere = tjhtglUtil.getOracleSQLIn(lsFrdw, lsFrdw.size(), REV_COMP);
        }

        if (strFrdwWhere.length() > 0) {
            strFrdwWhere = "(" + strFrdwWhere + ")";
            return strFrdwWhere;
        } else {
            return "";
        }
    }


}
