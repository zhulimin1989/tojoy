package com.awspaas.user.apps.tianjiu.base.at;

import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.exception.AWSExpressionException;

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
        String strSql0 = "SELECT COUNT(YWLX) AS YWLX_CNT FROM " +
                " (SELECT XJLMXXM_PK AS YWLX FROM BO_TJ_YC_FK_S WHERE XJLMXXM_PK IN (SELECT XL_LV3_PK FROM BO_TJ_XJLLXM_DA WHERE XL_LV1_PK='LC04') GROUP BY XJLMXXM_PK " +
                " UNION ALL " +
                " SELECT FZLRMXXM_PK AS YWLX FROM BO_TJ_YC_BX_S WHERE FZLRMXXM_PK IN (SELECT XL_LV3_PK FROM BO_TJ_XJLLXM_DA WHERE XL_LV1_PK='LC04') GROUP BY FZLRMXXM_PK " +
                " UNION ALL " +
                " SELECT BUSINESS_TYPE_PK AS YWLX FROM BO_EU_APMGT_DGRD WHERE BUSINESS_TYPE_PK IN (SELECT XL_LV3_PK FROM BO_TJ_XJLLXM_DA WHERE XL_LV1_PK='LC04') GROUP BY BUSINESS_TYPE_PK " +
                " UNION ALL " +
                " SELECT BUSINESS_TYPE_PK AS YWLX FROM BO_EU_APMGT_DGPD WHERE BUSINESS_TYPE_PK IN (SELECT XL_LV3_PK FROM BO_TJ_XJLLXM_DA WHERE XL_LV1_PK='LC04') GROUP BY BUSINESS_TYPE_PK " +
                " UNION ALL " +
                " SELECT BUSINESS_TYPE_PK AS YWLX FROM BO_EU_APMGT_YGRD WHERE BUSINESS_TYPE_PK IN (SELECT XL_LV3_PK FROM BO_TJ_XJLLXM_DA WHERE XL_LV1_PK='LC04') GROUP BY BUSINESS_TYPE_PK " +
                " UNION ALL " +
                " SELECT BUSINESS_TYPE_PK AS YWLX FROM BO_EU_APMGT_YGPD WHERE BUSINESS_TYPE_PK IN (SELECT XL_LV3_PK FROM BO_TJ_XJLLXM_DA WHERE XL_LV1_PK='LC04') GROUP BY BUSINESS_TYPE_PK " +
                ") ";
        int ywlxCnt = DBSql.getInt(strSql0, "YWLX_CNT");
        if (ywlxCnt > 0 && "dongwen".equals(strUserId)) {
            strRtn = "0";
        }
        return strRtn;
    }
}
