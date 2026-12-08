package com.awspaas.user.apps.financematter.at;

import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.exception.AWSExpressionException;

import java.util.List;

public class GetFbtbillQueryAuthority extends AbstExpression {
    public GetFbtbillQueryAuthority(ExpressionContext atContext, String expressionValue) {
        super(atContext, expressionValue);
    }

    @Override
    public String execute(String s) throws AWSExpressionException {
        String strBillType = getParameter(s, 1); // 1:商务账单、2:分贝券账单、3：商务账单台账、4：分贝劵账单台账
        String strUserId = getParameter(s, 2);
        String strRule = "";
        String strSelSql = "";
        String strWhere = "";
        if ("1".equals(strBillType)) {
            /**
             * 1:商务账单
             */
            // 支付单位对应的财务官
            strSelSql = "SELECT RULETYPE,RULEDEPT FROM FBT_BILL_AUTHORIZATION_RULE "
                    + " WHERE (RULETYPE='ALL' OR RULETYPE='2') AND RULEUSERID='" + strUserId + "'";
            List<RowMap> lsRule = DBSql.getMaps(strSelSql, new Object[]{});
            if (lsRule.size() > 0) {
                strRule = "BBFIELD107!='已确认'";
                for (int i = 0; i < lsRule.size(); i++) {
                    String strRuleType = lsRule.get(i).getString("RULETYPE");
                    String strRuleDept = lsRule.get(i).getString("RULEDEPT");
                    if ("ALL".equals(strRuleType)) {
                        return strRule;
                    } else {
                        // 支付单位(BBFIELD89)
                        strWhere = strWhere + " INSTR(BBFIELD89,'" + strRuleDept + "') > 0 ";
                        strWhere = strWhere + " OR ";
                    }
                }
            }
            // 没有配置支付单位财务官，将查询权限给行政架构的财务官
            String strTsPayerSql = "SELECT DISTINCT bb.ID FROM BO_EU_BUSINESS_BILL bb "
                    + "WHERE NOT EXISTS (SELECT ba.RULEDEPT FROM FBT_BILL_AUTHORIZATION_RULE ba "
                    + "WHERE ba.RULEDEPT=bb.BBFIELD89 AND ba.RULETYPE='2' AND ba.RULEUSERID='" + strUserId
                    + "') AND bb.BBFIELD107!='已确认'";
            List<RowMap> lsTsPayer = DBSql.getMaps(strTsPayerSql, new Object[]{});
            String strTsWhere = "";
            String strTsPayerWhere = "";
            if (lsTsPayer.size() > 0) {
                for (int j = 0; j < lsTsPayer.size(); j++) {
                    String strId = lsTsPayer.get(j).getString("ID");
                    strTsWhere = strTsWhere + strId;
                    strTsWhere = strTsWhere + ",";
                }
                strTsPayerWhere = " INSTR(ID,'" + strTsPayerWhere + "') > 0 ";
            }

            // 查询条件拼接
            if (strTsPayerWhere.length() > 0) {
                if (strWhere.length() > 0) {
                    strWhere = strWhere.substring(0, strWhere.length() - 3);
                    strRule = strRule + " AND (" + strTsPayerWhere;
                    strRule = strRule + " OR " + strWhere + ")";
                } else {
                    strRule = strRule + " AND (" + strTsPayerWhere + ")";
                }
            } else {
                if (strWhere.length() > 0) {
                    strWhere = strWhere.substring(0, strWhere.length() - 3);
                    strRule = strRule + " AND (" + strWhere + ")";
                } else {
                    strRule = "1=0";
                }
            }
        } else if ("2".equals(strBillType)) {
            /**
             * 2:分贝券账单
             */
            // 行政架构对应的财务官
            strSelSql = "SELECT RULETYPE,RULEDEPT FROM FBT_BILL_AUTHORIZATION_RULE "
                    + " WHERE (RULETYPE='ALL' OR RULETYPE='1') AND RULEUSERID='" + strUserId
                    + "'";
            List<RowMap> lsRule = DBSql.getMaps(strSelSql, new Object[]{});
            if (lsRule.size() > 0) {
                strRule = "FBFIELD30!='已确认'";
                for (int i = 0; i < lsRule.size(); i++) {
                    String strRuleType = lsRule.get(i).getString("RULETYPE");
                    String strRuleDept = lsRule.get(i).getString("RULEDEPT");
                    if ("ALL".equals(strRuleType)) {
                        return strRule;
                    } else {
                        // 支付单位(BBFIELD89)
                        strWhere = strWhere + " INSTR(BBFIELD89,'" + strRuleDept + "') > 0 ";
                        strWhere = strWhere + " OR ";
                    }
                }
                if (strWhere.length() > 0) {
                    strWhere = strWhere.substring(0, strWhere.length() - 3);
                    strRule = strRule + " AND (" + strWhere + ")";
                } else {
                    strRule = "1=0";
                }
            } else {
                strRule = "1=0";
            }
        } else if ("3".equals(strBillType)) {
            /**
             * 3：商务账单台账
             */
            strSelSql = "SELECT RULETYPE,RULEDEPT FROM FBT_BILL_AUTHORIZATION_RULE "
                    + " WHERE RULEUSERID='" + strUserId
                    + "'";
            List<RowMap> lsRule = DBSql.getMaps(strSelSql, new Object[]{});
            if (lsRule.size() > 0) {
                strRule = "BBFIELD107='已确认'";
                for (int i = 0; i < lsRule.size(); i++) {
                    String strRuleType = lsRule.get(i).getString("RULETYPE");
                    String strRuleDept = lsRule.get(i).getString("RULEDEPT");
                    if ("ALL".equals(strRuleType)) {
                        return strRule;
                    } else {
                        if ("1".equals(strRuleType)) {
                            // 旅客/使用人层级部门(BBFIELD22)
                            strWhere = strWhere + " INSTR(BBFIELD22,'" + strRuleDept + "') > 0 ";
                            strWhere = strWhere + " OR ";
                        } else {
                            // 支付单位(BBFIELD89)
                            strWhere = strWhere + " INSTR(BBFIELD89,'" + strRuleDept + "') > 0 ";
                            strWhere = strWhere + " OR ";
                        }
                    }
                }
                if (strWhere.length() > 0) {
                    strWhere = strWhere.substring(0, strWhere.length() - 3);
                    strRule = strRule + " AND (" + strWhere + ")";
                } else {
                    strRule = "1=0";
                }
            } else {
                strRule = "1=0";
            }
        } else if ("4".equals(strBillType)) {
            /**
             * 4：分贝劵账单台账
             */
            // 行政架构对应的财务官
            strSelSql = "SELECT RULETYPE,RULEDEPT FROM FBT_BILL_AUTHORIZATION_RULE "
                    + " WHERE (RULETYPE='ALL' OR RULETYPE='1') AND RULEUSERID='" + strUserId + "'";
            List<RowMap> lsRule = DBSql.getMaps(strSelSql, new Object[]{});
            if (lsRule.size() > 0) {
                strRule = "FBFIELD30='已确认'";
                for (int i = 0; i < lsRule.size(); i++) {
                    String strRuleType = lsRule.get(i).getString("RULETYPE");
                    String strRuleDept = lsRule.get(i).getString("RULEDEPT");
                    if ("ALL".equals(strRuleType)) {
                        return strRule;
                    } else {
                        // 支付单位(BBFIELD89)
                        strWhere = strWhere + " INSTR(BBFIELD89,'" + strRuleDept + "') > 0 ";
                        strWhere = strWhere + " OR ";
                    }
                }
                if (strWhere.length() > 0) {
                    strWhere = strWhere.substring(0, strWhere.length() - 3);
                    strRule = strRule + " AND (" + strWhere + ")";
                } else {
                    strRule = "1=0";
                }
            } else {
                strRule = "1=0";
            }
        } else {
            strRule = "1=0";
        }
        // System.out.println("查询条件:" + strRule);
        return strRule;
    }
}
