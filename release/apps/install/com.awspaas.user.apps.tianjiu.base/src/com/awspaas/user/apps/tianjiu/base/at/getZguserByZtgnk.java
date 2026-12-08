package com.awspaas.user.apps.tianjiu.base.at;

import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.AWSExpressionException;
import com.actionsoft.sdk.local.SDK;
import com.awspaas.user.apps.tianjiu.base.util.tianjiuBaseConst;

import java.util.List;

public class getZguserByZtgnk extends AbstExpression {
    public String getDescription() {
        return "按决策功能块获取配置的专岗用户";
    }

    public String getProvider() {
        return "张志东";
    }

    public String getVersion() {
        return "1.0";
    }

    public getZguserByZtgnk(ExpressionContext atContext, String expressionValue) {
        super(atContext, expressionValue);
        // TODO Auto-generated constructor stub
    }

    @Override
    public String execute(String expression) throws AWSExpressionException {
        String strSlId = getParameter(expression, 1); // 流程实例ID
        String strJcgnk = getParameter(expression, 2); // 决策功能块
        String strJbr = getParameter(expression, 3); // 经办人
        // ZTGN000:财务中台|ZTGN001:合同办理|ZTGN002:财务支付
        String strZgSql = "";
        if ("ZTGN001".equals(strJcgnk)) {
            strZgSql = "select RESP_DEPT,CON_TYPE_ID from BO_TJ_HTSQJL where BINDID='" + strSlId + "'";
            RowMap rmHt = DBSql.getMap(strZgSql, new Object[]{});
            if (rmHt == null) {
                return "admin";
            } else {
                String strDeptPath = rmHt.getString("RESP_DEPT");
                String[] arrDepPathId;
                arrDepPathId = strDeptPath.split("/");
                String strJtId = arrDepPathId[0];
                String strYjId = arrDepPathId[1];
                String strGzSql = "select M.GZYWXBM,HT.ZGUSER from BO_EU_CWZTZG_M M,BO_EU_CWZTZG_HT HT "
                        + " where M.BINDID=HT.BINDID and M.GZJTNO='" + strJtId + "' and HT.HTFLPK='"
                        + rmHt.getString("CON_TYPE_ID") + "'";
                List<RowMap> lsGz = DBSql.getMaps(strGzSql, new Object[]{});
                if (lsGz.size() > 0) {
                    for (RowMap rmTmp : lsGz) {
                        if (UtilString.isEmpty(rmTmp.get("GZYWXBM"))) {
                            return rmTmp.getString("ZGUSER");
                        } else {
                            if (strYjId.equals(rmTmp.get("GZYWXBM"))) {
                                return rmTmp.getString("ZGUSER");
                            }
                        }
                    }
                } else {
                    return "admin";
                }
            }
        } else if ("ZTGN002".equals(strJcgnk)) {
            String strDgGr = getParameter(expression, 4); // 对公或个人（1：对公，2：个人）
            String strZfSql = "";
            String strTtpk = "";
            String[] arrYtgjz = tianjiuBaseConst.ZG_FOR_YT_GJZ.split(",");
            for (String strYtgjz : arrYtgjz) {
                strZgSql = "";
                if ("1".equals(strDgGr)) {
                    strZgSql = "select PURPOSE_PK from BO_EU_APMGT_DGPD where BINDID='"
                            + strSlId
                            + "' and INSTR(PURPOSE,'"
                            + strYtgjz
                            + "')>0 and ROWNUM=1";
                } else {
                    strZgSql = "select PURPOSE_PK from BO_EU_APMGT_YGPD where BINDID='"
                            + strSlId
                            + "' and INSTR(PURPOSE,'"
                            + strYtgjz
                            + "')>0 and ROWNUM=1";
                }
                strTtpk = DBSql.getString(strZgSql);
                if (UtilString.isNotEmpty(strTtpk)) {
                    break;
                }
            }
            if (UtilString.isNotEmpty(strTtpk)) {
                String strDeptSql = "SELECT DEPARTMENTID FROM ORGUSER WHERE USERID = '" + strJbr + "'";
                String strDepId = DBSql.getString(strDeptSql); // 经办人部门ID
                String[] arrDepPathId;
                // 部门Id路径
                String strDeptPath = SDK.getRuleAPI().executeAtScript("@departmentPathId(" + "org," + strDepId + ")");
                arrDepPathId = strDeptPath.split("/");
                String strJtId = arrDepPathId[0];
                String strYjId="";
                if(arrDepPathId.length>1){
                     strYjId = arrDepPathId[1];
                }
                String strGzSql = "select M.GZYWXBM,YT.ZGUSER from BO_EU_CWZTZG_M M,BO_EU_CWZTZG_YT YT "
                        + " where M.BINDID=YT.BINDID and M.GZJTNO='"
                        + strJtId
                        + "' and YT.GZYTPK='"
                        + strTtpk
                        + "'";
                List<RowMap> lsGz = DBSql.getMaps(strGzSql, new Object[]{});
                if (lsGz.size() > 0) {
                    for (RowMap rmTmp : lsGz) {
                        if (UtilString.isEmpty(rmTmp.get("GZYWXBM"))) {
                            return rmTmp.getString("ZGUSER");
                        } else {
                            if (strYjId.equals(rmTmp.get("GZYWXBM"))) {
                                return rmTmp.getString("ZGUSER");
                            }
                        }
                    }
                } else {
                    return "admin";
                }
            } else {
                return "admin";
            }
        } else {
            return "admin";
        }
        return "admin";
    }
}
