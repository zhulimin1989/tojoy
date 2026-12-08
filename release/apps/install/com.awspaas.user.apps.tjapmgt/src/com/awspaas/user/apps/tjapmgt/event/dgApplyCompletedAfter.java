package com.awspaas.user.apps.tjapmgt.event;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.sdk.local.SDK;

import java.math.BigDecimal;
import java.util.List;

public class dgApplyCompletedAfter extends ExecuteListener {
    @Override
    public String getDescription() {
        return "付款与报销审批流完成后，回写付款记录到对应的合同";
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
    public void execute(ProcessExecutionContext ctx) throws Exception {
        String strState = ctx.getProcessInstance().getControlState();
        if ("end".equals(strState)) {
            BO boFkbxM = ctx.getBO("BO_EU_APMGT_DGM");
            String strHtdh = boFkbxM.getString("CONTRACT_NUMBER");
            String strFkdjbh = boFkbxM.getString("DOCUMENT_NUMBER");
            String strFkje = boFkbxM.getString("TOTAL_PAYMENT");
            String strCxje = boFkbxM.getString("TOTAL_REIMBURSEMENT");
            BigDecimal bdHtyf = new BigDecimal("0.00");
            BigDecimal bdHtKp = new BigDecimal("0.00");
            BigDecimal bdTmp1 = new BigDecimal("0.00");
            BigDecimal bdTmp2 = new BigDecimal("0.00");

            String strHistHtjlSql = "SELECT ID,BINDID,OCCURRED_AMT,INVOICE_AMT FROM BO_TJ_HTSQJL WHERE MA_CON_NO='"
                    + strHtdh + "' or CON_NO='" + strHtdh + "'";
            List<RowMap> lsHistHtmx = DBSql.getMaps(strHistHtjlSql, new Object[]{});
            if (lsHistHtmx.size() > 0) {
                int iLoop = 0;
                for (RowMap rmHistHtmx : lsHistHtmx) {
                    if (iLoop == 0) {
                        bdHtyf = new BigDecimal(rmHistHtmx.getString("OCCURRED_AMT"));
                        bdHtKp = new BigDecimal(rmHistHtmx.getString("INVOICE_AMT"));
                    }
                    BO boSjfkjl = new BO();
                    boSjfkjl.set("DJBH", strFkdjbh);
                    boSjfkjl.set("FKJEHJ", strFkje);
                    boSjfkjl.set("BXJEHJ", strCxje);
                    SDK.getBOAPI().create("BO_TJ_SJFKJL", boSjfkjl, rmHistHtmx.getString("BINDID"), "admin");
                    iLoop++;
                }
                if ("1".equals(boFkbxM.get("PAYMENT_TYPE"))) {
                    bdTmp1 = bdHtyf.add(new BigDecimal(strFkje));
                }
                if ("2".equals(boFkbxM.get("PAYMENT_TYPE"))) {
                    bdTmp1 = bdHtyf.subtract(new BigDecimal(strFkje));
                }
                if ("1".equals(boFkbxM.get("REIMBURSEMENT_TYPE"))) {
                    bdTmp2 = bdHtKp.add(new BigDecimal(strCxje));
                }
                if ("2".equals(boFkbxM.get("REIMBURSEMENT_TYPE"))) {
                    bdTmp2 = bdHtKp.subtract(new BigDecimal(strCxje));
                }
                String strUpdSql = "UPDATE BO_TJ_HTSQJL set OCCURRED_AMT=" + bdTmp1 + ",INVOICE_AMT=" + bdTmp2 +
                        " WHERE MA_CON_NO='" + strHtdh + "' or CON_NO='" + strHtdh + "'";
                DBSql.update(strUpdSql);
            }

            bdHtyf = new BigDecimal("0.00");
            bdHtKp = new BigDecimal("0.00");
            bdTmp1 = new BigDecimal("0.00");
            bdTmp2 = new BigDecimal("0.00");
            String strHtjlSql = "SELECT ID,BINDID,OCCURRED_AMT,INVOICE_AMT,UNINVOICED_AMT FROM BO_EU_TJHTGLP_SPD WHERE MA_CON_NO='"
                    + strHtdh + "'";
            List<RowMap> lsHtmx = DBSql.getMaps(strHtjlSql, new Object[]{});
            if (lsHtmx.size() > 0) {
                int iLoop = 0;
                for (RowMap rmHtmx : lsHtmx) {
                    if (iLoop == 0) {
                        bdHtyf = new BigDecimal(rmHtmx.getString("OCCURRED_AMT"));
                        bdHtKp = new BigDecimal(rmHtmx.getString("INVOICE_AMT"));
                    }
                    BO boZfr = new BO();
                    boZfr.set("DJBH", strFkdjbh);
                    boZfr.set("FKJEHJ", strFkje);
                    boZfr.set("BXJEHJ", strCxje);
                    boZfr.set("FK_DATE", boFkbxM.getString("PAYMENT_DATE"));
                    SDK.getBOAPI().create("BO_EU_APMGT_DGM", boZfr, rmHtmx.getString("BINDID"), "admin");
                    iLoop++;
                }
                if ("1".equals(boFkbxM.get("PAYMENT_TYPE"))) {
                    bdTmp1 = bdHtyf.add(new BigDecimal(strFkje));
                }
                if ("2".equals(boFkbxM.get("PAYMENT_TYPE"))) {
                    bdTmp1 = bdHtyf.subtract(new BigDecimal(strFkje));
                }
                if ("1".equals(boFkbxM.get("REIMBURSEMENT_TYPE"))) {
                    bdTmp2 = bdHtKp.add(new BigDecimal(strCxje));
                }
                if ("2".equals(boFkbxM.get("REIMBURSEMENT_TYPE"))) {
                    bdTmp2 = bdHtKp.subtract(new BigDecimal(strCxje));
                }
                BigDecimal bdYcje = bdTmp1.subtract(bdTmp2);
                String strUpdSql = "UPDATE BO_EU_TJHTGLP_SPD set OCCURRED_AMT=" + bdTmp1 + ",INVOICE_AMT=" + bdTmp2 +
                        ",UNINVOICED_AMT=" + bdYcje + " WHERE MA_CON_NO='" + strHtdh + "'";
                DBSql.update(strUpdSql);
            }
        }
    }
}
