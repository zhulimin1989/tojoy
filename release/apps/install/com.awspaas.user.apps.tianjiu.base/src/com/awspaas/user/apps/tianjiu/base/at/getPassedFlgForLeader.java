package com.awspaas.user.apps.tianjiu.base.at;

import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.AWSExpressionException;

import java.util.List;

public class getPassedFlgForLeader extends AbstExpression {
    public String getDescription() {
        return "判断付款业务支付跳过直接领导审批节点";
    }

    public String getProvider() {
        return "张志东";
    }

    public String getVersion() {
        return "1.0";
    }

    public getPassedFlgForLeader(ExpressionContext atContext, String expressionValue) {
        super(atContext, expressionValue);
    }

    @Override
    public String execute(String s) throws AWSExpressionException {
        String strSlId = getParameter(s, 1); // 流程实例ID
        String strUserId = getParameter(s, 2); // 用户ID
        String strRtn = "1";
        if (UtilString.isEmpty(strSlId) || UtilString.isEmpty(strUserId)) {
            return strRtn;
        }
        String strSql0 = "SELECT COUNT(YWLX) AS YWLX_CNT FROM " +
                " (SELECT XJLMXXM_PK AS YWLX FROM BO_TJ_YC_FK_S WHERE BINDID=? AND XJLMXXM_PK IN (SELECT XL_LV3_PK FROM BO_TJ_XJLLXM_DA WHERE XL_LV1_PK='LC04') GROUP BY XJLMXXM_PK " +
                " UNION ALL " +
                " SELECT FZLRMXXM_PK AS YWLX FROM BO_TJ_YC_BX_S WHERE BINDID=? AND FZLRMXXM_PK IN (SELECT XL_LV3_PK FROM BO_TJ_XJLLXM_DA WHERE XL_LV1_PK='LC04') GROUP BY FZLRMXXM_PK " +
                " UNION ALL " +
                " SELECT BUSINESS_TYPE_PK AS YWLX FROM BO_EU_APMGT_DGRD WHERE BINDID=? AND BUSINESS_TYPE_PK IN (SELECT XL_LV3_PK FROM BO_TJ_XJLLXM_DA WHERE XL_LV1_PK='LC04') GROUP BY BUSINESS_TYPE_PK " +
                " UNION ALL " +
                " SELECT BUSINESS_TYPE_PK AS YWLX FROM BO_EU_APMGT_DGPD WHERE BINDID=? AND BUSINESS_TYPE_PK IN (SELECT XL_LV3_PK FROM BO_TJ_XJLLXM_DA WHERE XL_LV1_PK='LC04') GROUP BY BUSINESS_TYPE_PK " +
                " UNION ALL " +
                " SELECT BUSINESS_TYPE_PK AS YWLX FROM BO_EU_APMGT_YGRD WHERE BINDID=? AND BUSINESS_TYPE_PK IN (SELECT XL_LV3_PK FROM BO_TJ_XJLLXM_DA WHERE XL_LV1_PK='LC04') GROUP BY BUSINESS_TYPE_PK " +
                " UNION ALL " +
                " SELECT BUSINESS_TYPE_PK AS YWLX FROM BO_EU_APMGT_YGPD WHERE BINDID=? AND BUSINESS_TYPE_PK IN (SELECT XL_LV3_PK FROM BO_TJ_XJLLXM_DA WHERE XL_LV1_PK='LC04') GROUP BY BUSINESS_TYPE_PK " +
                ") ";
        int ywlxCnt = 0;
        List<RowMap> rows = DBSql.getMaps(strSql0, new Object[]{strSlId, strSlId, strSlId, strSlId, strSlId, strSlId});
        if (rows != null && !rows.isEmpty()) {
            RowMap row = rows.get(0);
            Object cnt = row.get("YWLX_CNT");
            if (cnt != null) {
                try {
                    ywlxCnt = Integer.parseInt(cnt.toString().trim());
                } catch (NumberFormatException ignore) {
                    ywlxCnt = 0;
                }
            }
        }
        if (ywlxCnt > 0 && "dongwen".equals(strUserId)) {
            strRtn = "0";
        }
        return strRtn;
    }
}
