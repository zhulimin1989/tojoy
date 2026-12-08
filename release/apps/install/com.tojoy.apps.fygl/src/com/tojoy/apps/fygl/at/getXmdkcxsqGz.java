package com.tojoy.apps.fygl.at;

import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.AWSExpressionException;

public class getXmdkcxsqGz extends AbstExpression {
    public String getDescription() {
        return "根据登录用户返回已经配置的到款查询授权结果";
    }

    public String getProvider() {
        return "张志东";
    }

    public String getVersion() {
        return "1.0";
    }

    public getXmdkcxsqGz(ExpressionContext atContext, String expressionValue) {
        super(atContext, expressionValue);
    }

    @Override
    public String execute(String s) throws AWSExpressionException {
        String strSqUserid = getParameter(s, 1); // 授权用户
        String strGzSql = "select IS_CXALL,DZDWMC,DKXM_LV1,DKXM_LV2,DKXM_LV3 from BO_TJ_XMDK_CXSQ where SQGZYH='" + strSqUserid + "'";
        RowMap rmGz = DBSql.getMap(strGzSql, new Object[]{});
        String strCxTj = "";
        if (rmGz == null) {
            strCxTj = "1=0";
        } else {
            String strCxall = rmGz.getString("IS_CXALL");
            if ("1".equals(strCxall)) {
                strCxTj = "'@uid'='" + strSqUserid + "'";
            } else {
                if (!UtilString.isEmpty(rmGz.get("DZDWMC"))) {
                    strCxTj = strCxTj + "INSTR('" + rmGz.getString("DZDWMC") + "', DZDW)>0";
                    strCxTj = strCxTj + " OR";
                }
                if (!UtilString.isEmpty(rmGz.get("DKXM_LV1"))) {
                    strCxTj = strCxTj + "INSTR('" + rmGz.getString("DKXM_LV1") + "', XMNM_LV1)>0";
                    strCxTj = strCxTj + " OR";
                }
                if (!UtilString.isEmpty(rmGz.get("DKXM_LV2"))) {
                    strCxTj = strCxTj + "INSTR('" + rmGz.getString("DKXM_LV2") + "', DKXM_LV2)>0";
                    strCxTj = strCxTj + " OR";
                }
                if (!UtilString.isEmpty(rmGz.get("DKXM_LV3"))) {
                    strCxTj = strCxTj + "INSTR('" + rmGz.getString("DKXM_LV3") + "', DKXM_LV3)>0";
                    strCxTj = strCxTj + " OR";
                }
                if (strCxTj.length() > 0) {
                    strCxTj = strCxTj.substring(0, strCxTj.length() - 2);
                }
            }
        }
        return strCxTj;
    }
}
