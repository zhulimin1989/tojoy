package com.awspaas.user.apps.tjhtgl.event;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListenerInterface;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.sdk.local.SDK;

import java.util.Iterator;
import java.util.List;

public class htlsTaskAfterComplete extends ExecuteListener implements ExecuteListenerInterface {

    public htlsTaskAfterComplete() {
    }

    public String getDescription() {
        return "流程结束后更新合同历史记录";
    }

    public String getProvider() {
        return "梁雪冬";
    }

    public String getVersion() {
        return "1.0";
    }

    public void execute(ProcessExecutionContext ctx) throws Exception {
        String bindId = ctx.getProcessInstance().getId();
        BO enterpriseBo1 = (BO) SDK.getBOAPI().query("BO_EU_TJHTGLP_SPD").bindId(bindId).detail();
        String MA_CON_NO = enterpriseBo1.getString("MA_CON_NO");
        String SPDH = enterpriseBo1.getString("SPDH");
        String APPLY_TYPE = enterpriseBo1.getString("APPLY_TYPE");
        String SQLX = enterpriseBo1.getString("SQLX");
        if (SQLX.equals("补充") && (APPLY_TYPE == null || APPLY_TYPE.isEmpty())) {
            DBSql.update("update BO_EU_TJHTGLP_SPD set APPLY_TYPE='1' where  bindid='" + bindId + "'   ");
        }

        String strZfphjamt = "";
        if (UtilString.isEmpty(enterpriseBo1.get("ZFPHJ_AMT"))) {
            strZfphjamt = "0";
        } else {
            strZfphjamt = enterpriseBo1.getString("ZFPHJ_AMT");
        }

        double bdZfphjamt = Double.parseDouble(strZfphjamt);
        String OCCURRED_AMTamt = "";
        if (UtilString.isEmpty(enterpriseBo1.get("OCCURRED_AMT"))) {
            OCCURRED_AMTamt = "0";
        } else {
            OCCURRED_AMTamt = enterpriseBo1.getString("OCCURRED_AMT");
        }

        double OCCURRED_AMT = Double.parseDouble(OCCURRED_AMTamt);
        double KYYE = bdZfphjamt - OCCURRED_AMT;
        DBSql.update("update BO_EU_TJHTGLP_SPD set KYYE='" + KYYE + "' where  bindid='" + bindId + "'   ");
        String BGJLSX = enterpriseBo1.getString("BGJLSX");
        System.err.println("fygl1.event.htlsTaskAfterComplete_BGJLSX:" + BGJLSX);
        String dictSql = "SELECT * FROM BO_EU_TJHTGLP_SPD where bindId='" + bindId + "'";
        System.err.println("fygl1.event.htlsTaskAfterComplete_dictSql:" + dictSql);
        List<RowMap> dictRowMaps = DBSql.getMaps(dictSql, new Object[0]);
        if (dictRowMaps != null && !dictRowMaps.isEmpty()) {
            Iterator<RowMap> var20 = dictRowMaps.iterator();
            if (var20.hasNext()) {
                RowMap enterpriseBo = (RowMap) var20.next();
                String OPERATOR = enterpriseBo.getString("OPERATOR");
                MA_CON_NO = enterpriseBo.getString("MA_CON_NO");
                String CON_NO = enterpriseBo.getString("CON_NO");
                String APV_BINDID = enterpriseBo.getString("BINDID");
                String CHANGE_DATE = enterpriseBo.getString("CREATEDATE");
                BO bo = new BO();
                bo.set("OPERATOR", OPERATOR);
                bo.set("MA_CON_NO", MA_CON_NO);
                bo.set("CON_NO", CON_NO);
                bo.set("APV_BINDID", APV_BINDID);
                bo.set("CHANGE_DATE", CHANGE_DATE);
                bo.set("F_DZOYZRBJ", BGJLSX);
                bo.set("SPDH", SPDH);
                SDK.getBOAPI().create("BO_EU_TJHTGLS_BGR", bo, bindId, null);
                System.err.println("fygl1.event.htlsTaskAfterComplete_完成！！！！！");
            }
        }

        dictSql = "SELECT OWNERSHIP,JBRBMNM,BINDID FROM  VIEW_EU_TJHTGLP_SPD where OWNERSHIP  is null ";
        System.err.println("fygl1.event.htlsTaskAfterComplete_dictSqlsssssss:" + dictSql);
        dictRowMaps = DBSql.getMaps(dictSql, new Object[0]);
        if (dictRowMaps != null && !dictRowMaps.isEmpty()) {
            for (RowMap enterpriseBo : dictRowMaps) {
                String BINDID = enterpriseBo.getString("BINDID");
                String JBRBMNM = enterpriseBo.getString("JBRBMNM");
                String OWNERSHIP = DBSql.getString("SELECT id from ORGDEPARTMENT WHERE INSTR('" + JBRBMNM + "',DEPARTMENTNAME)>0 AND PARENTDEPARTMENTID='0'");
                DBSql.update(" UPDATE  BO_EU_TJHTGLP_SPD  SET OWNERSHIP='" + OWNERSHIP + "'  where BINDID='" + BINDID + "'");
                DBSql.update(" UPDATE  BO_TJ_HTSQJL  SET OWNERSHIP='" + OWNERSHIP + "'  where BINDID='" + BINDID + "'");
            }
        }
    }
}
