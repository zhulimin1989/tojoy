package com.awspaas.user.apps.tjhtgl.event;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;
import com.actionsoft.sdk.local.api.BOQueryAPI;
import java.util.List;

public class htGLCompletedAfter extends ExecuteListener {

    public htGLCompletedAfter() {
    }

    public String getDescription() {
        return "合同关联";
    }

    public String getProvider() {
        return "梁雪冬";
    }

    public String getVersion() {
        return "1.0";
    }

    public void execute(ProcessExecutionContext ctx) throws Exception {
        BO boFkbx = ctx.getBO("BO_EU_HBHTLCMB");
        String bindId = ctx.getProcessInstance().getId();
        String MA_CON_NO = boFkbx.getString("CONTRACT_NUMBER");
        String dictSql = "SELECT * FROM BO_EU_HBHTLCZB where bindId='" + bindId + "'";
        List<RowMap> dictRowMaps = DBSql.getMaps(dictSql, new Object[0]);
        if (dictRowMaps != null && dictRowMaps.size() > 0) {
            for(RowMap enterpriseBo : dictRowMaps) {
                String SPDH = enterpriseBo.getString("SPDH");
                String CON_ID = enterpriseBo.getString("CON_ID");
                BO boHtsq = (BO)((BOQueryAPI)SDK.getBOAPI().query("BO_TJ_HTSQJL").addQuery("ID=", CON_ID)).detail();
                if (boHtsq != null) {
                    System.err.println("com.awspaas.user.apps.tjhtgl.event_boHtsq_CON_ID合同id:" + CON_ID + "为旧版本合同无法绑定");
                } else {
                    boHtsq = (BO)((BOQueryAPI)SDK.getBOAPI().query("BO_EU_TJHTGLP_SPD").addQuery("ID=", CON_ID)).detail();
                    if (boHtsq != null) {
                        String strMacono = "";
                        String APPLY_TYPE = enterpriseBo.getString("APPLY_TYPE");
                        String SPD_MA_CON_NO = enterpriseBo.getString("MA_CON_NO");
                        if (!APPLY_TYPE.equals("3") || SPD_MA_CON_NO != null && !SPD_MA_CON_NO.isEmpty()) {
                            String strFdate = MA_CON_NO.substring(0, MA_CON_NO.length() - 5);
                            String strDjbhCntSql = "SELECT MA_CON_NO FROM  (SELECT  MA_CON_NO from  BO_EU_TJHTGLP_SPD WHERE MA_CON_NO like '%" + strFdate + "%'   ORDER BY MA_CON_NO DESC ) where ROWNUM=1";
                            String strMaxDjbh = DBSql.getString(strDjbhCntSql);
                            strMaxDjbh = strMaxDjbh.substring(strMaxDjbh.length() - 5);
                            int iMaxDjbh = Integer.parseInt(strMaxDjbh);
                            String strTmpno = String.format("%05d", iMaxDjbh + 1);
                            strMacono = strFdate + strTmpno;
                            DBSql.update("update  BO_EU_TJHTGLP_SPD set  SPDH='" + SPDH + "',MA_CON_NO='" + MA_CON_NO + "',CON_NO='" + strMacono + "'  where id= '" + CON_ID + "'");
                        } else {
                            DBSql.update("update  BO_EU_TJHTGLP_SPD set  SPDH='" + SPDH + "'  where id= '" + CON_ID + "'");
                        }
                    }
                }
            }
        }
    }
}
