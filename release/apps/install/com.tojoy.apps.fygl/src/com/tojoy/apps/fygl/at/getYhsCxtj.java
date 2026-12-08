package com.tojoy.apps.fygl.at;

import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.exception.AWSExpressionException;
import com.tojoy.apps.fygl.util.fyglUtil;

import java.util.ArrayList;
import java.util.List;

public class getYhsCxtj extends AbstExpression {
    public String getDescription() {
        return "根据登录用户返回已经配置的其可查询的印花税数据";
    }

    public String getProvider() {
        return "张志东";
    }

    public String getVersion() {
        return "1.0";
    }

    public getYhsCxtj(ExpressionContext atContext, String expressionValue) {
        super(atContext, expressionValue);
    }

    @Override
    public String execute(String s) throws AWSExpressionException {
        String strTjfl = getParameter(s, 1); // 条件分类(1:合约印花税、2:非合约印花税)
        String strSqUserid = getParameter(s, 2); // 授权用户
        String strCxtj = "";
        List<String> lsSqdw = new ArrayList<String>();
//        if ("liuxiaomei01".equals(strSqUserid)) {
//            strCxtj = "1=1";
//        } else {
            String strFrdwSql = "SELECT FRDW_NM FROM BO_TJ_REVIEWER_FR WHERE CWBP='"
                    + strSqUserid + "' OR CWKJ='" + strSqUserid
                    + "' OR INSTR(SQ_USER, '" + strSqUserid + "')>0";
            List<RowMap> lsFrdw = DBSql.getMaps(strFrdwSql, new Object[]{});
            for (RowMap rmFrdw : lsFrdw) {
                lsSqdw.add(rmFrdw.getString("FRDW_NM"));
            }
            if (lsSqdw.size() > 0) {
                if ("1".equals(strTjfl)) {
                    String strSqdwtj = fyglUtil.getOracleSQLIn(lsSqdw, lsSqdw.size(), "WFDW");
                    strCxtj = "(" + strSqdwtj + ")";
                } else if ("2".equals(strTjfl)) {
                    String strSqdwtj = fyglUtil.getOracleSQLIn(lsSqdw, lsSqdw.size(), "OUR_COMPANY_NAME");
                    strCxtj = "(" + strSqdwtj + ")";
                } else {
                    strCxtj = "1=0";
                }
            } else {
                strCxtj = "1=0";
            }
      //  }
        return strCxtj;
    }
}
