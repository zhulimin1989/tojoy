package com.awspaas.user.apps.tjapmgt.event;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;
import java.math.BigDecimal;
import java.util.List;

public class dgApplyCompletedAfter extends ExecuteListener {
    private static final String OLD_CONTRACT = "BO_TJ_HTSQJL";
    private static final String NEW_CONTRACT = "BO_EU_TJHTGLP_SPD";
    private static final String OLD_PAY_RECORD = "BO_TJ_SJFKJL";
    private static final String NEW_PAY_RECORD = "BO_EU_TJHTGLS_ZFR";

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
        if (!"end".equals(strState)) {
            return;
        }
        BO boFkbxM = ctx.getBO("BO_EU_APMGT_DGM");
        if (boFkbxM == null) {
            return;
        }
        String strHtdh = trim(boFkbxM.getString("CONTRACT_NUMBER"));
        String strFkdjbh = trim(boFkbxM.getString("DOCUMENT_NUMBER"));
        if (strHtdh.isEmpty()) {
            return;
        }
        String strFkje = boFkbxM.getString("TOTAL_PAYMENT");
        String strCxje = boFkbxM.getString("TOTAL_REIMBURSEMENT");
        String paymentType = boFkbxM.getString("PAYMENT_TYPE");
        String reimbursementType = boFkbxM.getString("REIMBURSEMENT_TYPE");

        //=========旧数据处理
        List<RowMap> lsHistHtmx = DBSql.getMaps(
                "SELECT ID,BINDID,OCCURRED_AMT,INVOICE_AMT FROM " + OLD_CONTRACT
                        + " WHERE MA_CON_NO=? OR CON_NO=?",
                new Object[]{strHtdh, strHtdh});
        if (lsHistHtmx != null && !lsHistHtmx.isEmpty()) {
            BigDecimal bdHtyf = toDecimal(lsHistHtmx.get(0).getString("OCCURRED_AMT"));
            BigDecimal bdHtKp = toDecimal(lsHistHtmx.get(0).getString("INVOICE_AMT"));
            if (!strFkdjbh.isEmpty() && !hasPayRecord(OLD_PAY_RECORD, strFkdjbh)) {
                for (RowMap rmHistHtmx : lsHistHtmx) {
                    if (rmHistHtmx == null) {
                        continue;
                    }
                    BO boSjfkjl = buildPayRecord(strFkdjbh, strFkje, strCxje);
                    createPayRecord(OLD_PAY_RECORD, boSjfkjl, rmHistHtmx.getString("BINDID"));
                }
            }
            BigDecimal bdTmp1 = BigDecimal.ZERO;
            BigDecimal bdTmp2 = BigDecimal.ZERO;
            if ("1".equals(paymentType)) {
                bdTmp1 = bdHtyf.add(toDecimal(strFkje));
            } else if ("2".equals(paymentType)) {
                bdTmp1 = bdHtyf.subtract(toDecimal(strFkje));
            }
            if ("1".equals(reimbursementType)) {
                bdTmp2 = bdHtKp.add(toDecimal(strCxje));
            } else if ("2".equals(reimbursementType)) {
                bdTmp2 = bdHtKp.subtract(toDecimal(strCxje));
            }
            DBSql.update("UPDATE " + OLD_CONTRACT + " SET OCCURRED_AMT=?, INVOICE_AMT=?"
                            + " WHERE MA_CON_NO=? OR CON_NO=?",
                    new Object[]{bdTmp1.toPlainString(), bdTmp2.toPlainString(), strHtdh, strHtdh});
        }

        //=========新数据处理
        List<RowMap> lsHtmx = DBSql.getMaps(
                "SELECT ID,BINDID,OCCURRED_AMT,INVOICE_AMT,UNINVOICED_AMT FROM " + NEW_CONTRACT
                        + " WHERE MA_CON_NO=?",
                new Object[]{strHtdh});
        if (lsHtmx == null || lsHtmx.isEmpty()) {
            return;
        }
        BigDecimal bdHtyf = toDecimal(lsHtmx.get(0).getString("OCCURRED_AMT"));
        BigDecimal bdHtKp = toDecimal(lsHtmx.get(0).getString("INVOICE_AMT"));
        if (!strFkdjbh.isEmpty() && !hasPayRecord(NEW_PAY_RECORD, strFkdjbh)) {
            for (RowMap rmHtmx : lsHtmx) {
                if (rmHtmx == null) {
                    continue;
                }
                BO boZfr = buildPayRecord(strFkdjbh, strFkje, strCxje);
                boZfr.set("FK_DATE", boFkbxM.getString("PAYMENT_DATE"));
                createPayRecord(NEW_PAY_RECORD, boZfr, rmHtmx.getString("BINDID"));
            }
        }
        BigDecimal bdTmp1 = BigDecimal.ZERO;
        BigDecimal bdTmp2 = BigDecimal.ZERO;
        if ("1".equals(paymentType)) {
            bdTmp1 = bdHtyf.add(toDecimal(strFkje));
        } else if ("2".equals(paymentType)) {
            bdTmp1 = bdHtyf.subtract(toDecimal(strFkje));
        }
        if ("1".equals(reimbursementType)) {
            bdTmp2 = bdHtKp.add(toDecimal(strCxje));
        } else if ("2".equals(reimbursementType)) {
            bdTmp2 = bdHtKp.subtract(toDecimal(strCxje));
        }
        BigDecimal bdYcje = bdTmp1.subtract(bdTmp2);
        DBSql.update("UPDATE " + NEW_CONTRACT
                        + " SET OCCURRED_AMT=?, INVOICE_AMT=?, UNINVOICED_AMT=? WHERE MA_CON_NO=?",
                new Object[]{bdTmp1.toPlainString(), bdTmp2.toPlainString(),
                        bdYcje.toPlainString(), strHtdh});
    }

    private static BO buildPayRecord(String documentNo, String paymentAmount, String reimbursementAmount) {
        BO boZfr = new BO();
        boZfr.set("DJBH", documentNo);
        boZfr.set("FKJEHJ", paymentAmount);
        boZfr.set("BXJEHJ", reimbursementAmount);
        return boZfr;
    }

    private static void createPayRecord(String table, BO record, String bindId) {
        String contractBindId = trim(bindId);
        if (contractBindId.isEmpty()) {
            SDK.getBOAPI().createDataBO(table, record, null);
        } else {
            SDK.getBOAPI().create(table, record, contractBindId, "admin");
        }
    }

    private static boolean hasPayRecord(String table, String documentNo) {
        int count = DBSql.getInt(
                "select COUNT(DJBH) AS DJCNT from " + table + " where DJBH=?",
                new Object[]{documentNo});
        return count > 0;
    }

    private static BigDecimal toDecimal(String value) {
        if (value == null) {
            return BigDecimal.ZERO;
        }
        String trimmed = value.trim();
        if (trimmed.isEmpty() || "null".equalsIgnoreCase(trimmed)) {
            return BigDecimal.ZERO;
        }
        try {
            return new BigDecimal(trimmed);
        } catch (NumberFormatException ex) {
            return BigDecimal.ZERO;
        }
    }

    private static String trim(String value) {
        return value == null ? "" : value.trim();
    }
}
