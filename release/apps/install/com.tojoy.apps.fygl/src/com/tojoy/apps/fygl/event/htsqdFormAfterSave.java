package com.tojoy.apps.fygl.event;

import java.util.List;
import java.util.Map;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListener;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListenerInterface;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.sdk.local.SDK;

public class htsqdFormAfterSave extends InterruptListener implements InterruptListenerInterface {
    @Override
    public String getDescription() {
        return "合同审批单在经办人节点任务完成（结束）前被触发";
    }

    @Override
    public String getProvider() {
        return "张志东";
    }

    @Override
    public String getVersion() {
        return "1.0";
    }

    @Override
    public boolean execute(ProcessExecutionContext ctx) throws Exception {
        String strBindId = ctx.getProcessInstance().getId();

        BO boHt = ctx.getBO("BO_TJ_HTSQJL");
        String strDeptId = boHt.getString("RESP_DEPT");
        String strHtfl = boHt.getString("CON_TYPE_ID");
        String strMaConno = boHt.getString("MA_CON_NO");
        String strConno = boHt.getString("CON_NO");
        String strAbno = boHt.getString("OWNERSHIP");
        String strHtflSql = "select CON_TYPE_PATHID from BO_TJ_HTFL where CON_TYPE_ID='" + strHtfl + "'";
        String strHtflPahtId = DBSql.getString(strHtflSql);
        String[] arrHtflPahtId = strHtflPahtId.split("/");
        String strProcessDef = boHt.getProcessDefId();

        String strConPtyTmp = "";
        List<BO> lsBoQyf = ctx.getBOQuery("BO_TJ_HTQYF").list();
        for (BO boData : lsBoQyf) {
            strConPtyTmp = strConPtyTmp + boData.getString("CUST_NM");
            strConPtyTmp = strConPtyTmp + "|";
        }
        String[] arrDeptId = strDeptId.split("/");
        String strOwnership = arrDeptId[0];
        String strConTypeLvl1 = "";
        String strConTypeLvl2 = "";
        String strConTypeLvl3 = "";
        int iLoop = 1;
        for (String strCt : arrHtflPahtId) {
            if (UtilString.isNotEmpty(strCt)) {
                if (iLoop == 1) {
                    strConTypeLvl1 = strCt;
                } else if (iLoop == 2) {
                    strConTypeLvl2 = strCt;
                } else if (iLoop == 3) {
                    strConTypeLvl3 = strCt;
                } else {
                    break;
                }
            } else {
                break;
            }
            iLoop++;
        }

        String strConPty = "";
        if (strConPtyTmp.length() > 0) {
            strConPty = strConPtyTmp.substring(0, strConPtyTmp.length() - 1);
        }

        BO boRecordData = new BO();
        if (UtilString.isEmpty(strAbno)) {
            String strTmpConno = "";
            if (UtilString.isNotEmpty(strMaConno)) {
                strTmpConno = strMaConno;
            } else {
                strTmpConno = strConno;
            }
            String strPcSql = "select (NVL(MAX(APV_BATCH_NO), 0)+1) as APV_BATCH_NO from BO_TJ_HTSQJL where CON_NO='"
                    + strTmpConno + "'";
            String strPcno = DBSql.getString(strPcSql);
            boRecordData.set("APV_BATCH_NO", strPcno);
        }
        String strShdwSql = "select PK_CUST from BO_TJ_HTQYF where HTSHDW='1' AND BINDID='" + strBindId + "'";
        String strZsdw = DBSql.getString(strShdwSql);
        boRecordData.setBindId(strBindId);
        if (UtilString.isEmpty(boHt.getString("SIGN_DT"))) {
            boRecordData.set("SIGN_DT", boHt.getCreateDate());
        }
        boRecordData.set("CON_TYPE_LVL1", strConTypeLvl1);
        boRecordData.set("CON_TYPE_LVL2", strConTypeLvl2);
        boRecordData.set("CON_TYPE_LVL3", strConTypeLvl3);
        boRecordData.set("OWNERSHIP", strOwnership);
        boRecordData.set("CON_PTY", strConPty);
        boRecordData.set("REV_COMP", strZsdw);
        if ("obj_839c1735b0b94e66ae5966dc9bee27b7".equals(strProcessDef) || "obj_060151563b214f45bdf216b6cacf1cc5".equals(strProcessDef)) {
            boRecordData.set("CON_CATEGORY", "4"); // 形式合同
        }
        if ("0".equals(boHt.getString("CON_CATEGORY")) || "4".equals(boHt.getString("CON_CATEGORY"))) {
            // boRecordData.set("CON_TYPE_NM", boHt.getString("HTFL_FK"));
            boRecordData.set("CON_TYPE_NM", boHt.getString("HTFLFK"));
        } else if ("1".equals(boHt.getString("CON_CATEGORY"))) {
            // boRecordData.set("CON_TYPE_NM", boHt.getString("HTFL_SK"));
            boRecordData.set("CON_TYPE_NM", boHt.getString("HTFLSK"));
        } else if ("2".equals(boHt.getString("CON_CATEGORY"))) {
            // boRecordData.set("CON_TYPE_NM", boHt.getString("HTFL_YF"));
            boRecordData.set("CON_TYPE_NM", boHt.getString("HTFLYF"));
        } else {
            // boRecordData.set("CON_TYPE_NM", boHt.getString("HTFL_KJ"));
            boRecordData.set("CON_TYPE_NM", boHt.getString("HTFLKJ"));
        }
        if (boHt.get("PRJ_NM_LVL3") != null && boHt.get("PRJ_CODE") == null) {
            String strPrjCdSql = "select PRJ_CODE from BO_TJ_XMZD where PRJ_NM_LVL3='" + boHt.getString("PRJ_NM_LVL3")
                    + "'";
            String strPrjCd = DBSql.getString(strPrjCdSql);
            boRecordData.set("PRJ_CODE", strPrjCd);
        }
        if (UtilString.isNotEmpty(strMaConno)) {
            String strSqlsSql = "select BINDID,MA_CON_NO,CON_NO,CHANGE_TYPE,APV_BATCH_NO,OCCURRED_AMT,INVOICE_AMT from BO_TJ_HTSQJL "
                    + " where ( MA_CON_NO = '" + strMaConno + "' OR CON_NO = '" + strMaConno + "' ) "
                    + " AND CON_NO NOT IN ( SELECT CON_NO FROM BO_TJ_HTSQPC WHERE MA_CON_NO = '" + strMaConno
                    + "' OR CON_NO = '" + strMaConno + "' ) " + " AND ( BINDID != '" + strBindId
                    + "' OR BINDID IS NULL ) ORDER BY CREATEDATE";
            List<RowMap> rmbgjlData = DBSql.getMaps(strSqlsSql, new Object[]{});
            if (rmbgjlData.size() > 0) {
                for (RowMap mapSqls : rmbgjlData) {
                    BO boSqpcData = new BO();
                    boSqpcData.set("APV_BINDID", mapSqls.get("BINDID"));
                    boSqpcData.set("APV_BATCH_NO", mapSqls.get("APV_BATCH_NO"));
                    boSqpcData.set("BILL_TYPE", mapSqls.get("CHANGE_TYPE"));
                    boSqpcData.set("MA_CON_NO", mapSqls.get("MA_CON_NO"));
                    boSqpcData.set("CON_NO", mapSqls.get("CON_NO"));
                    SDK.getBOAPI().create("BO_TJ_HTSQPC", boSqpcData, ctx.getProcessInstance(), ctx.getUserContext());
                    boRecordData.set("OCCURRED_AMT", mapSqls.get("OCCURRED_AMT"));
                    boRecordData.set("INVOICE_AMT", mapSqls.get("INVOICE_AMT"));
                }
            }
        }
        SDK.getBOAPI().updateByBindId("BO_TJ_HTSQJL", boRecordData);
        // 合同类别
        String strHtLb = boHt.getString("CON_CATEGORY");
        if (null != boHt.get("MA_CON_NO")) {
            String strMaHtno = boHt.getString("MA_CON_NO");
            String strHtNewSql = "select BINDID from (select * from BO_TJ_HTSQJL where ISEND='1' and MA_CON_NO='"
                    + strMaHtno + "' ORDER BY CREATEDATE DESC) where ROWNUM=1";
            String strLsBindid = DBSql.getString(strHtNewSql);
            // 支付合同、研发合同
            if ("0".equals(strHtLb) || "2".equals(strHtLb) || "4".equals(strHtLb)) {
                SDK.getBOAPI().query("BO_TJ_SJFKJL").bindId(strLsBindid).copyTo("BO_TJ_SJFKJL", strBindId);
            }
            // 收入合同
            if ("1".equals(strHtLb)) {
                SDK.getBOAPI().query("BO_TJ_HTDKJL").bindId(strLsBindid).copyTo("BO_TJ_HTDKJL", strBindId);
            }
        }
        return true;
    }

}
