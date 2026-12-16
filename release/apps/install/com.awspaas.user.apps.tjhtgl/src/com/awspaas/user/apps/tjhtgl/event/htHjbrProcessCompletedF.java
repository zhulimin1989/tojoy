package com.awspaas.user.apps.tjhtgl.event;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListenerInterface;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;

import java.util.List;

public class htHjbrProcessCompletedF extends ExecuteListener implements ExecuteListenerInterface {

    public htHjbrProcessCompletedF() {
    }

    public String getDescription() {
        return "替换经办人流程完成后，将范围内的申请更新成新的经办人";
    }

    public String getProvider() {
        return "梁雪冬";
    }

    public String getVersion() {
        return "3.0";
    }

    public void execute(ProcessExecutionContext ctx) throws Exception {
        BO boHtjbrth = ctx.getBO("BO_EU_HTJBRZB");
        String strXsqr = boHtjbrth.getString("OPERATOR_OLD");
        String QCSF = boHtjbrth.getString("QCSF");
        String JSID = boHtjbrth.getString("JSID");
        String BMID = boHtjbrth.getString("BMID");
        String strXsqrDep = boHtjbrth.getString("OPERATOR_OLDDEPTID");
        String strUserNmSql = "select USERNAME from ORGUSER where USERID='" + strXsqr + "'";
        String strUserNm = DBSql.getString(strUserNmSql);
        String strThlx = boHtjbrth.getString("THLX");
        System.out.println("com.tojoy.apps.fygl1.event.htHjbrProcessCompletedF_strXsqr:" + strXsqr);
        System.out.println("com.tojoy.apps.fygl1.event.htHjbrProcessCompletedF_strXsqrDep:" + strXsqrDep);
        String bindId = ctx.getProcessInstance().getId();
        String dictSql = "SELECT * FROM BO_EU_HTJBRJJZB where bindid='" + bindId + "' ";
        System.err.println("fygl1.event.htlsTaskAfterComplete_dictSql:" + dictSql);
        List<RowMap> dictRowMaps = DBSql.getMaps(dictSql, new Object[0]);
        if ("1".equals(strThlx)) {
            if (dictRowMaps != null && dictRowMaps.size() > 0) {
                for (RowMap boData : dictRowMaps) {
                    String strConno = boData.getString("CON_NO");
                    String SPDH = boData.getString("SPDH");
                    if (strConno != null && !strConno.isEmpty()) {
                        String strXjbrSql = "update BO_TJ_HTSQJL set OPERATOR='" + strXsqr + "',RESP_DEPT='" + strXsqrDep + "' where CON_NO='" + strConno + "' OR MA_CON_NO='" + strConno + "'";
                        DBSql.update(strXjbrSql);
                        String updSql1 = "UPDATE BO_EU_HT_MAIN SET JBR='" + strUserNm + "' ,JBRID='" + strXsqr + "' WHERE CONTRACTNO = '" + strConno + "'";
                        DBSql.update(updSql1);
                        String updSql2 = "UPDATE BO_EU_HTTZ_MAIN SET JBR='" + strUserNm + "' ,JBRID='" + strXsqr + "' WHERE CONTRACTNO = '" + strConno + "'";
                        DBSql.update(updSql2);
                        String updSql3 = "UPDATE BO_EU_TJHTGLP_SPD SET OPERATOR='" + strXsqr + "',RESP_DEPT='" + strXsqrDep + "' WHERE MA_CON_NO='" + strConno + "' OR CON_NO='" + strConno + "'";
                        DBSql.update(updSql3);
                    } else {
                        String updSql = "UPDATE BO_EU_TJHTGLP_SPD SET OPERATOR='" + strXsqr + "',RESP_DEPT='" + strXsqrDep + "' WHERE SPDH='" + SPDH + "'";
                        DBSql.update(updSql);
                    }

                    String dictSqls = "SELECT ID FROM  VIEW_EU_TJHTGLP_SPD where SPDH='" + SPDH + "' ";
                    System.err.println("fygl1.event.htlsTaskAfterComplete_dictSqlsssssss:" + dictSqls);
                    List<RowMap> dictRowMapss = DBSql.getMaps(dictSqls, new Object[0]);
                    if (dictRowMapss != null && dictRowMapss.size() > 0) {
                        for (RowMap enterpriseBos : dictRowMapss) {
                            BO bo = new BO();
                            bo.set("SPDH", SPDH);
                            bo.set("QCSF", QCSF);
                            bo.set("JSID", JSID);
                            bo.set("BMID", BMID);
                            bo.set("HTID", enterpriseBos.getString("ID"));
                            SDK.getBOAPI().create("BO_EU_HTQCPZ", bo, bindId, strXsqr);
                        }
                    }
                }
            } else {
                String strYjbr = boHtjbrth.getString("OPERATOR_NEW");
                System.out.println("com.tojoy.apps.fygl1.event.htHjbrProcessCompletedF_strYjbr:" + strYjbr);
                String strXjbrSql = "update BO_TJ_HTSQJL set OPERATOR='" + strXsqr + "',RESP_DEPT='" + strXsqrDep + "' where OPERATOR='" + strYjbr + "'";
                DBSql.update(strXjbrSql);
                String updSql = "UPDATE BO_EU_TJHTGLP_SPD SET OPERATOR='" + strXsqr + "' ,RESP_DEPT='" + strXsqrDep + "' WHERE OPERATOR = '" + strYjbr + "'";
                DBSql.update(updSql);
                String updSql1 = "UPDATE BO_EU_HT_MAIN SET JBR='" + strUserNm + "' ,JBRID='" + strXsqr + "' WHERE JBRID = '" + strYjbr + "'";
                DBSql.update(updSql1);
                String updSql2 = "UPDATE BO_EU_HTTZ_MAIN SET JBR='" + strUserNm + "' ,JBRID='" + strXsqr + "' WHERE JBRID = '" + strYjbr + "'";
                DBSql.update(updSql2);
                String updSql3 = "UPDATE BO_EU_TJHTGLP_SPD SET OPERATOR='" + strXsqr + "',RESP_DEPT='" + strXsqrDep + "' WHERE OPERATOR='" + strYjbr + "'";
                DBSql.update(updSql3);
            }
        } else if (dictRowMaps != null && dictRowMaps.size() > 0) {
            for (RowMap boData : dictRowMaps) {
                String strConno = boData.getString("CON_NO");
                String SPDH = boData.getString("SPDH");
                if (strConno != null && !strConno.isEmpty()) {
                    String strXjbrSql = "update BO_TJ_HTSQJL set OPERATOR='" + strXsqr + "',RESP_DEPT='" + strXsqrDep + "' where CON_NO='" + strConno + "' OR MA_CON_NO='" + strConno + "'";
                    DBSql.update(strXjbrSql);
                    String updSql1 = "UPDATE BO_EU_HT_MAIN SET JBR='" + strUserNm + "' ,JBRID='" + strXsqr + "' WHERE CONTRACTNO = '" + strConno + "'";
                    DBSql.update(updSql1);
                    String updSql2 = "UPDATE BO_EU_HTTZ_MAIN SET JBR='" + strUserNm + "' ,JBRID='" + strXsqr + "' WHERE CONTRACTNO = '" + strConno + "'";
                    DBSql.update(updSql2);
                    String updSql3 = "UPDATE BO_EU_TJHTGLP_SPD SET OPERATOR='" + strXsqr + "',RESP_DEPT='" + strXsqrDep + "' WHERE MA_CON_NO='" + strConno + "' OR CON_NO='" + strConno + "'";
                    DBSql.update(updSql3);
                    String dictSqls = "SELECT ID FROM  VIEW_EU_TJHTGLP_SPD where SPDH='" + SPDH + "' ";
                    System.err.println("fygl1.event.htlsTaskAfterComplete_dictSqlsssssss:" + dictSqls);
                    List<RowMap> dictRowMapss = DBSql.getMaps(dictSqls, new Object[0]);
                    if (dictRowMapss != null && dictRowMapss.size() > 0) {
                        for (RowMap enterpriseBos : dictRowMapss) {
                            BO bo = new BO();
                            bo.set("SPDH", SPDH);
                            bo.set("QCSF", QCSF);
                            bo.set("JSID", JSID);
                            bo.set("BMID", BMID);
                            bo.set("HTID", enterpriseBos.getString("ID"));
                            SDK.getBOAPI().create("BO_EU_HTQCPZ", bo, bindId, strXsqr);
                        }
                    }
                } else {
                    String updSql = "UPDATE BO_EU_TJHTGLP_SPD SET OPERATOR='" + strXsqr + "',RESP_DEPT='" + strXsqrDep + "' WHERE SPDH='" + SPDH + "'";
                    DBSql.update(updSql);
                }
            }
        }
    }
}
