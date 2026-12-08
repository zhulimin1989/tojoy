package com.awspaas.user.apps.tjhtgl.at;

import java.util.ArrayList;
import java.util.List;

import org.docx4j.model.datastorage.XPathEnhancerParser.main_return;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.AWSExpressionException;
import com.actionsoft.sdk.local.SDK;
import com.awspaas.user.apps.tjhtgl.util.tjhtglUtil;

public class getHtglSelqxRule extends AbstExpression {
    public String getDescription() {
        return "获取配置的合同查询权限并返回可以查询的合同和支付数据";
    }

    public String getProvider() {
        return "张志东";
    }

    public String getVersion() {
        return "1.0";
    }

    public getHtglSelqxRule(ExpressionContext atContext, String expressionValue) {
        super(atContext, expressionValue);
    }
    public static void main(String[] args) {
	}   
    @Override
    public String execute(String s) throws AWSExpressionException {
        String strUserid = getParameter(s, 1);
        String strSqlWhere = "";
        
//        if(strUserid.equals("admin")){
//        	 strSqlWhere = "1=1";
//        	 return strSqlWhere;
//        }
        String strHtcxpzjg = getHtSelQx(strUserid);
        
        if (strHtcxpzjg.length() > 0) {
            if ("SELALL".equals(strHtcxpzjg)) {
                strSqlWhere = "1=1";
            } else {
                strSqlWhere = "OPERATOR='" + strUserid + "'";
                String strFrdwWhere = getFrdwCxtj(strUserid);
                if (strFrdwWhere.length() > 0) {
                    strSqlWhere = strSqlWhere + " OR " + strFrdwWhere + " OR " + strHtcxpzjg;
                } else {
                    strSqlWhere = strSqlWhere + " OR " + strHtcxpzjg;
                }
                System.out.println("com.awspaas.user.apps.tjhtgl.at.getHtglSelqxRule.strSqlWhere:"+strSqlWhere);
                System.out.println("com.awspaas.user.apps.tjhtgl.at.getHtglSelqxRule.strFrdwWhere:"+strFrdwWhere);
                System.out.println("com.awspaas.user.apps.tjhtgl.at.getHtglSelqxRule.strHtcxpzjg:"+strHtcxpzjg);
            }
        } else {
            strSqlWhere = "OPERATOR='" + strUserid + "'";
            String strFrdwWhere = getFrdwCxtj(strUserid);
            if (strFrdwWhere.length() > 0) {
                strSqlWhere = strSqlWhere + " OR " + strFrdwWhere;
            }
        }

        return strSqlWhere;
    }

    private String getFrdwCxtj(String strUserid) {
        String strFrdwWhere = "";
        String strFrgzSql = "SELECT ZTFRNPK FROM (" +
                " SELECT ZTFRNPK" +
                " FROM BO_EU_ZTFRGZ_M M,BO_EU_ZTFRGZ_D D" +
                " WHERE M.BINDID = D.BINDID" +
                " AND ( D.SPUSRR = '" + strUserid + "' OR INSTR( M.SQUSER, '" + strUserid + "' ) > 0 ) UNION ALL" +
                " SELECT FRDW_PK AS ZTFRNPK" +
                " FROM BO_TJ_REVIEWER_FR" +
                " WHERE ( CWBP = '" + strUserid + "'" +
                " OR CWJH = '" + strUserid + "'" +
                " OR CWYZ = '" + strUserid + "'" +
                " OR CWDA = '" + strUserid + "'" +
                " OR CWCN = '" + strUserid + "'" +
                " OR CWKJ = '" + strUserid + "'" +
                " OR INSTR( SQ_USER, '" + strUserid + "' ) > 0" +
                " ) ) GROUP BY ZTFRNPK";
        List<RowMap> lsFrgzData = DBSql.getMaps(strFrgzSql, new Object[]{});
        if (lsFrgzData.size() > 0) {
            List<String> lsFrdw = new ArrayList<String>();
            for (RowMap frgzData : lsFrgzData) {
                lsFrdw.add(frgzData.getString("ZTFRNPK"));
            }
            strFrdwWhere = tjhtglUtil.getOracleSQLIn(lsFrdw, lsFrdw.size(), "REV_COMP");
        }
        if (strFrdwWhere.length() > 0) {
            strFrdwWhere = "(" + strFrdwWhere + ")";
            return strFrdwWhere;
        } else {
            return "";
        }
    }
    
    
    
    private String getHtSelQx(String strUserid) {
        String strRtnData = "";
        List<BO> lsHtSelQx = SDK.getBOAPI().query("BO_EU_TJHTGL_SELSQ").addQuery("USERID=", strUserid).list();
        List<String> lsRevComp = new ArrayList<String>();
        List<String> lsOwnership = new ArrayList<String>();
        List<String> lsPrjNm = new ArrayList<String>();
        String strContype = "";
        if (lsHtSelQx.size() > 0) {
            for (BO boHtSelQx : lsHtSelQx) {
                String strIsSelAll = boHtSelQx.getString("ISSELALL");
                if ("1".equals(strIsSelAll)) {
                    strRtnData = "SELALL";
                    return strRtnData;
                } else {
                
                    if (UtilString.isNotEmpty(boHtSelQx.getString("REV_COMP"))) {
                        lsRevComp.add(boHtSelQx.getString("REV_COMP"));
                        lsRevComp.add(boHtSelQx.getString("HSDW_NM"));
                        String strRevComp = "";
                        strRevComp = tjhtglUtil.getOracleSQLIn(lsRevComp, lsRevComp.size(), "REV_COMP");
                        strRevComp=strRevComp.replaceAll("','", ",");
                        strRevComp=strRevComp.replaceAll(",", "','");
                        strRevComp = "(" + strRevComp + ")";
                        strRtnData = strRtnData + " OR " + strRevComp;
                    }
                    if (UtilString.isNotEmpty(boHtSelQx.getString("OWNERSHIP"))) {
                        lsOwnership.add(boHtSelQx.getString("OWNERSHIP"));
                        String strOwnership = "";
                        strOwnership = tjhtglUtil.getOracleSQLIn(lsOwnership, lsOwnership.size(), "OWNERSHIP");
                        strOwnership = "(" + strOwnership + ")";
                        strRtnData = strRtnData + " OR " + strOwnership;
                    }
                    if (UtilString.isNotEmpty(boHtSelQx.getString("CON_TYPE_NM"))) {
                        String strContypes = "";
                        strContype=boHtSelQx.getString("CON_TYPE_NM");
                        strContypes = "INSTR('" + strContype + "',CON_TYPE_NM) > 0";
                        strContypes = "(" + strContypes + ")";
                        strRtnData = strRtnData + " OR " + strContypes;
                    }
                    if (UtilString.isNotEmpty(boHtSelQx.getString("PRJ_NM_LVL3"))) {
                        lsPrjNm.add(boHtSelQx.getString("PRJ_NM_LVL3"));
                        String strPrjNm = "";
                        strPrjNm = tjhtglUtil.getOracleSQLIn(lsPrjNm, lsPrjNm.size(), "PRJ_NM_LVL3");
                        strPrjNm = "(" + strPrjNm + ")";
                        strRtnData = strRtnData + " OR " + strPrjNm;
                    }
                }
            }
//            if (lsRevComp.size() > 0) {
//                String strRevComp = "";
//                strRevComp = tjhtglUtil.getOracleSQLIn(lsRevComp, lsRevComp.size(), "REV_COMP");
//                strRevComp = "(" + strRevComp + ")";
//                strRtnData = strRtnData + " and " + strRevComp;
//            }
//            if (lsOwnership.size() > 0) {
//                String strOwnership = "";
//                strOwnership = tjhtglUtil.getOracleSQLIn(lsOwnership, lsOwnership.size(), "OWNERSHIP");
//                strOwnership = "(" + strOwnership + ")";
//                strRtnData = strRtnData + " and " + strOwnership;
//            }
//            if (strContype.length() > 0 &&!strContype.equals(",")) {
//                String strContypes = "";
//                strContypes = "INSTR('" + strContype + "',CON_TYPE_NM) > 0";
//                strContypes = "(" + strContypes + ")";
//                strRtnData = strRtnData + " and " + strContypes;
//            }
//            if (lsPrjNm.size() > 0) {
//                String strPrjNm = "";
//                strPrjNm = tjhtglUtil.getOracleSQLIn(lsPrjNm, lsPrjNm.size(), "PRJ_NM_LVL3");
//                strPrjNm = "(" + strPrjNm + ")";
//                strRtnData = strRtnData + " and " + strPrjNm;
//            }
        }
        if (strRtnData.length() > 0) {
            if (strRtnData.startsWith(" and ")) {
                strRtnData = strRtnData.substring(5, strRtnData.length());
            }
            strRtnData=strRtnData.substring(4, strRtnData.length());
            strRtnData = "(" + strRtnData + ")";
            return strRtnData;
        } else {
            return "";
        }
    }
  
}
