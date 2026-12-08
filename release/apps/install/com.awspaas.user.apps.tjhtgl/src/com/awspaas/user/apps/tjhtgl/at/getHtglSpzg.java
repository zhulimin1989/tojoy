package com.awspaas.user.apps.tjhtgl.at;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.AWSExpressionException;
import com.actionsoft.sdk.local.SDK;

public class getHtglSpzg extends AbstExpression {
    public String getDescription() {
        return "获取配置的合同办理审批专岗用户";
    }

    public String getProvider() {
        return "张志东";
    }

    public String getVersion() {
        return "1.0";
    }

    public getHtglSpzg(ExpressionContext atContext, String expressionValue) {
        super(atContext, expressionValue);
    }

    @Override
    public String execute(String s) throws AWSExpressionException {
        String strBindId = getParameter(s, 1);

        //BO boHtandZfSqd = SDK.getBOAPI().get("BO_EU_TJHTGLP_SPD", strBindId);
        BO boHtandZfSqd = SDK.getBOAPI().query("BO_EU_TJHTGLP_SPD").detailByBindId(strBindId);
        String strJtNo = boHtandZfSqd.getString("OWNERSHIP");
        String strDjfl = boHtandZfSqd.getString("CON_TYPE_NM");

        String strZgsql = "SELECT HT.ZGUSER FROM BO_EU_CWZTZG_M M,BO_EU_CWZTZG_HT HT " +
                " WHERE M.BINDID=HT.BINDID AND M.GZJTNO='" + strJtNo + "' AND HT.HTFLNM LIKE '%" + strDjfl + "%'";
        String strZgUserid = DBSql.getString(strZgsql);
        if (UtilString.isEmpty(strZgUserid)) {
            strZgUserid = "admin";
        }
        return strZgUserid;
    }
}
