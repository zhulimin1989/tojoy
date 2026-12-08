package com.awspaas.user.apps.financematter.at;

import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.AWSExpressionException;

import java.util.List;

public class FenbeitongByQueryRoleSql extends AbstExpression {
    public String getDescription() {
        return "根据分贝通提报查询授权拼接台账查询条件";
    }

    public FenbeitongByQueryRoleSql(ExpressionContext atContext, String expressionValue) {
        super(atContext, expressionValue);
        // TODO Auto-generated constructor stub
    }

    @Override
    public String execute(String param) throws AWSExpressionException {
        String userId = getParameter(param, 1);
        if (UtilString.isEmpty(userId)) {
            return " 1 = 0";
        }
        String rtnTj = "";
        String tjQbHt = "";
        // 查询当前登录用户是否配置了查询规则
        String ruleSql = "SELECT QUANBU_HT,SZ_DEPT_LV0 FROM BO_EU_FENBEITONG_PREMISSION WHERE INSTR(USERID, '" + userId
                + "')>0";
        List<RowMap> ruleList = DBSql.getMaps(ruleSql, new Object[]{});
        if (ruleList.size() > 0) {
            for (RowMap rmRule : ruleList) {
                tjQbHt = rmRule.getString("QUANBU_HT"); // 全部
                if ("1".equals(tjQbHt)) {
                    rtnTj = "APPROVAL_TIME IS NOT NULL";
                    break;
                } else {
                    rtnTj = "APPROVAL_TIME IS NOT NULL AND (CREATEUSER='" + userId
                            + "' OR EXISTS (SELECT SZ_DEPT_LV0 FROM BO_EU_FENBEITONG_PREMISSION BEFP WHERE INSTR(BEFP.USERID, '"
                            + userId + "')>0 AND BEFP.SZ_DEPT_LV0=VIEW_EU_FENBEITONG_DETAIL.DEPT1))";
                    break;
                }
            }
        } else {
            rtnTj = "APPROVAL_TIME IS NOT NULL AND CREATEUSER='" + userId + "'";
        }
        return rtnTj;
    }
}
