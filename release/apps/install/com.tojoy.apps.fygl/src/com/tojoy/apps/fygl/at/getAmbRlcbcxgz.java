package com.tojoy.apps.fygl.at;

import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.AWSExpressionException;

public class getAmbRlcbcxgz extends AbstExpression {
    public String getDescription() {
        return "根据登录用户返回已经配置的人力成本台账查询条件";
    }

    public String getProvider() {
        return "张志东";
    }

    public String getVersion() {
        return "1.0";
    }

    public getAmbRlcbcxgz(ExpressionContext atContext, String expressionValue) {
        super(atContext, expressionValue);
    }

    @Override
    public String execute(String s) throws AWSExpressionException {
        String strSqUserid = getParameter(s, 1); // 授权用户
        String strSqSql = "SELECT CXGZ_FLD1,CXGZ_FLD2,CXGZ_FLD3,CXGZ_FLD4 FROM BO_TJ_AMB_RLCB_CXGZ WHERE SQGZYH='" + strSqUserid + "'";
        RowMap rmSqgz = DBSql.getMap(strSqSql, new Object[]{});
        String strCxtj = "";
        if (rmSqgz == null) {
            strCxtj = "1=0";
        } else {
            if (!UtilString.isEmpty(rmSqgz.get("CXGZ_FLD1"))) {
                strCxtj = strCxtj + "INSTR('" + rmSqgz.get("CXGZ_FLD1") + "', RLCBTZ_FLD4)>0";
            }
            if (!UtilString.isEmpty(rmSqgz.get("CXGZ_FLD2"))) {
                strCxtj = strCxtj + " OR ";
                strCxtj = strCxtj + "INSTR('" + rmSqgz.get("CXGZ_FLD2") + "', RLCBTZ_FLD5)>0";
            }
            if (!UtilString.isEmpty(rmSqgz.get("CXGZ_FLD3"))) {
                strCxtj = strCxtj + " OR ";
                strCxtj = strCxtj + "INSTR('" + rmSqgz.get("CXGZ_FLD3") + "', RLCBTZ_FLD6)>0";
            }
            if (!UtilString.isEmpty(rmSqgz.get("CXGZ_FLD4"))) {
                strCxtj = strCxtj + " OR ";
                strCxtj = strCxtj + "INSTR('" + rmSqgz.get("CXGZ_FLD4") + "', RLCBTZ_FLD7)>0";
            }
        }
        return strCxtj;
    }
}
