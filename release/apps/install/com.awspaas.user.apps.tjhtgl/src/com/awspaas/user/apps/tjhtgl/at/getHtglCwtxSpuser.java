package com.awspaas.user.apps.tjhtgl.at;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.AWSExpressionException;
import com.actionsoft.sdk.local.SDK;

public class getHtglCwtxSpuser extends AbstExpression {

    public String getDescription() {
        return "获取配置的合同办理审批财务单位审批用户";
    }

    public String getProvider() {
        return "张志东";
    }

    public String getVersion() {
        return "1.0";
    }

    public getHtglCwtxSpuser(ExpressionContext atContext, String expressionValue) {
        super(atContext, expressionValue);
    }

    public String execute(String s) throws AWSExpressionException {
        String strBindId = this.getParameter(s, 1);
        String strCwspJs = this.getParameter(s, 2);
        BO boHtandZfSqd = SDK.getBOAPI().query("BO_EU_TJHTGLP_SPD").detailByBindId(strBindId);
        String strShdwpk = boHtandZfSqd.getString("REV_COMP_PK");
        String strCwtxSql = "SELECT D.SPUSRR FROM BO_EU_ZTFRGZ_M M,BO_EU_ZTFRGZ_D D  WHERE M.BINDID=D.BINDID AND D.SPWD='ZTGN001' AND M.ZTFRNPK='" + strShdwpk + "' AND D.SPJSNO LIKE '" + strCwspJs + "'";
        String strCwtxspuser = DBSql.getString(strCwtxSql);
        if (UtilString.isEmpty(strCwtxspuser)) {
            strCwtxspuser = "admin";
        }

        return strCwtxspuser;
    }
}
