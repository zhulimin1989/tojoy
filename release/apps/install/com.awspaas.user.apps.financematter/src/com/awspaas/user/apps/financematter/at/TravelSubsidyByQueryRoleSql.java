package com.awspaas.user.apps.financematter.at;

import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.AWSExpressionException;

import java.util.List;

public class TravelSubsidyByQueryRoleSql extends AbstExpression {
    public String getDescription() {
        return "根据差旅补助提报查询授权拼接台账查询条件";
    }

    public TravelSubsidyByQueryRoleSql(ExpressionContext atContext, String expressionValue) {
        super(atContext, expressionValue);
    }

    @Override
    public String execute(String s) throws AWSExpressionException {
        String userId = getParameter(s, 1);
        if (UtilString.isEmpty(userId)) {
            return " 1 = 0";
        }
        String rtnTj = "";
        String tjQbHt = "";
        // 查询当前登录用户是否配置了查询规则
        String ruleSql = "SELECT QUANBU_HT,SZ_DEPT_LV0 FROM BO_EU_TRAVEL_PREMISSION WHERE INSTR(USERID, '" + userId
                + "')>0";
        List<RowMap> ruleList = DBSql.getMaps(ruleSql, new Object[]{});
        if (ruleList.size() > 0) {
            for (RowMap rmRule : ruleList) {
                tjQbHt = rmRule.getString("QUANBU_HT"); // 全部
                if ("1".equals(tjQbHt)) {
                    rtnTj = "ISEND='1'";
                    break;
                } else {
                    rtnTj = "ISEND='1' AND (TB_USERID='" + userId
                            + "' OR EXISTS (SELECT SZ_DEPT_LV0 FROM BO_EU_TRAVEL_PREMISSION BETP WHERE INSTR(BETP.USERID, '"
                            + userId + "')>0 AND BETP.SZ_DEPT_LV0=BO_EU_TRAVEL_SUBSIDY.SZ_DEPT_LV0))";
                    break;
                }
            }
        } else {
            rtnTj = "ISEND='1' AND TB_USERID='" + userId + "'";
        }
        return rtnTj;
    }
}
