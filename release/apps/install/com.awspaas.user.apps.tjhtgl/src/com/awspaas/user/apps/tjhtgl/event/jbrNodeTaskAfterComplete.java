package com.awspaas.user.apps.tjhtgl.event;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListenerInterface;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilDate;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.sdk.local.SDK;
import com.awspaas.user.apps.tjhtgl.util.tjhtglUtil;

import java.math.BigDecimal;
import java.util.Date;
import java.util.List;

public class jbrNodeTaskAfterComplete extends ExecuteListener implements ExecuteListenerInterface {

    public jbrNodeTaskAfterComplete() {
    }

    public String getDescription() {
        return "合同和支付审批流经办人提交单据时，补充处理";
    }

    public String getProvider() {
        return "张志东";
    }

    public String getVersion() {
        return "1.0";
    }

    public void execute(ProcessExecutionContext ctx) throws Exception {
        BO boHtzb = ctx.getBO("BO_EU_TJHTGLP_SPD");
        if (boHtzb == null) {
            return;
        }
        String bindId = ctx.getProcessInstance().getId();
        BO boUpdateData = new BO();
        // 申请类型 0：新建  1：变更合同 2：终止合同 3：变更单据
        String strApplyType = boHtzb.getString("APPLY_TYPE");
        // 资金计划无合同  1:是   0:否
        String SFFHTJH = boHtzb.getString("SFFHTJH");
        // 合同名称
        String CON_NM = boHtzb.getString("CON_NM");
        if (CON_NM == null) {
            CON_NM = "";
        }
        // 合同文本
        String ORIG_FILE = boHtzb.getString("ORIG_FILE");
        if (ORIG_FILE == null) {
            ORIG_FILE = "";
        }
        // 申请类型
        String SQLX = boHtzb.getString("SQLX");
        String strRcjcid = boHtzb.getString("REV_COMP_JCID");
        if (strRcjcid == null) {
            strRcjcid = "";
        }
        String input = boHtzb.getString("MA_CON_NO");
        if (input == null) {
            input = "";
        }
        String result = input.split("-")[0];
        // 编号生成无误
        String rs = "0";
        // 编号生成与业务单位不同
        if (!strRcjcid.equals(result)) {
            rs = "1";
        }

        //=======开始处理新建的逻辑=======
        if ("0".equals(strApplyType) && (UtilString.isEmpty(boHtzb.get("MA_CON_NO")) || "1".equals(rs))) {
            String strFdate = tjhtglUtil.dateToyyyymmdd();
            String strMacono = "";
            if ("0".equals(SFFHTJH) && !CON_NM.isEmpty() && !ORIG_FILE.isEmpty()) {
                String strTmpno = SDK.getRuleAPI().executeAtScript("@sequence(" + strRcjcid + "-" + strFdate + ",5,0,1)");
                strMacono = strRcjcid + "-" + strFdate + "-" + strTmpno;
                boUpdateData.set("MA_CON_NO", strMacono);
            }

            String strRespDept = boHtzb.getString("RESP_DEPT");
            if (strRespDept != null) {
                String[] arrRespDept = strRespDept.split("/");
                if (arrRespDept.length > 0) {
                    String strOwnerShip = arrRespDept[0];
                    boUpdateData.set("OWNERSHIP", strOwnerShip);
                }
            }

            Date dSysRq = new Date();
            String strDjcjrq = UtilDate.datetimeFormat(dSysRq, "yyyy-MM-dd HH:mm:ss");
            boUpdateData.set("DJCJRQ", strDjcjrq);
            boUpdateData.set("CON_ST", "有效");
        }
        //=======开始处理  变更合同=======
        if (("1".equals(strApplyType) || "2".equals(strApplyType)) && UtilString.isEmpty(boHtzb.get("CON_NO"))) {
            String strMacono = boHtzb.getString("MA_CON_NO");
            if (strMacono == null || strMacono.isEmpty()) {
                strRcjcid = boHtzb.getString("REV_COMP_JCID");
                if (strRcjcid == null) {
                    strRcjcid = "";
                }
                String strFdate = tjhtglUtil.dateToyyyymmdd();
                if ("0".equals(SFFHTJH) && !CON_NM.isEmpty() && !ORIG_FILE.isEmpty()) {
                    String strTmpno = SDK.getRuleAPI().executeAtScript("@sequence(" + strRcjcid + "-" + strFdate + ",5,0,1)");
                    strMacono = strRcjcid + "-" + strFdate + "-" + strTmpno;
                    boUpdateData.set("MA_CON_NO", strMacono);
                }
            }

            String strMaconoEsc = tjhtglUtil.sqlEscape(strMacono);
            String strConcntSql = "select COUNT(CON_NO)+1 AS CONCNT from BO_EU_TJHTGLS_BGR where MA_CON_NO='" + strMaconoEsc + "'  and  CON_NO  is not null";
            int iConcnt = DBSql.getInt(strConcntSql, "CONCNT");
            String strFzbh = String.format("%02d", iConcnt);
            String strCono = strMacono + "-" + strFzbh;
            boUpdateData.set("CON_NO", strCono);
        }

        List<BO> lsBoQyf = ctx.getBOQuery("BO_EU_TJHTGLS_QSF").list();
        if (lsBoQyf != null && lsBoQyf.size() > 0) {
            String strConPtyTmp = "";

            for (BO boData : lsBoQyf) {
                strConPtyTmp = strConPtyTmp + boData.getString("CUST_NM");
                strConPtyTmp = strConPtyTmp + "|";
            }

            if (strConPtyTmp.length() > 0) {
                String strConPty = strConPtyTmp.substring(0, strConPtyTmp.length() - 1);
                boUpdateData.set("CON_PTY", strConPty);
            }
        }

        if ("补充".equals(SQLX) && "0".equals(SFFHTJH) && !CON_NM.isEmpty() && !ORIG_FILE.isEmpty()) {
            strRcjcid = boHtzb.getString("REV_COMP_JCID");
            if (strRcjcid == null) {
                strRcjcid = "";
            }
            String strFdate = tjhtglUtil.dateToyyyymmdd();
            String strMacono = "";
            String strTmpno = SDK.getRuleAPI().executeAtScript("@sequence(" + strRcjcid + "-" + strFdate + ",5,0,1)");
            strMacono = strRcjcid + "-" + strFdate + "-" + strTmpno;
            boUpdateData.set("MA_CON_NO", strMacono);
            boUpdateData.set("CON_NO", "");
        }

        List<BO> lsBoFkjh = ctx.getBOQuery("BO_EU_TJHTGLS_ZFP").list();
        if (lsBoFkjh != null && lsBoFkjh.size() > 0) {
            boUpdateData.set("IS_PAY", 1);
        }

        boUpdateData.set("APV_ST", "审批中");
        boUpdateData.setBindId(bindId);
        SDK.getBOAPI().updateByBindId("BO_EU_TJHTGLP_SPD", boUpdateData);
        // 资金计划总额
        BigDecimal bdZfphjamt = tjhtglUtil.toBigDecimal(boHtzb.get("ZFPHJ_AMT"));
        // 已付累计金额
        BigDecimal occurredAmt = tjhtglUtil.toBigDecimal(boHtzb.get("OCCURRED_AMT"));
        // 可用余额=资金计划总额-已付累计金额
        BigDecimal kyye = bdZfphjamt.subtract(occurredAmt);
        DBSql.update("update BO_EU_TJHTGLP_SPD set KYYE=? where  bindid=?", new Object[]{tjhtglUtil.amountToString(kyye), bindId});
    }


}
