package com.awspaas.user.apps.tjapmgt.job;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;

import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.bpms.util.DBSql;

public class UpdateHTPassJob implements IJob {
    private static final int BATCH_SIZE = 500;

    public void execute(JobExecutionContext arg0) throws JobExecutionException {
        //先按合同汇总付款台账，再一次性比对需要变化的合同，按批更新，避免全表相关子查询及无变化时的重复写入
        List<RowMap> sumList = DBSql.getMaps(
                "SELECT Z.BINDID, " +
                        " SUM(CASE WHEN D.PAYMENT_TYPE = '2' THEN -ABS(Z.FKJEHJ) ELSE Z.FKJEHJ END) AS FKJEHJ, " +
                        " SUM(CASE WHEN D.REIMBURSEMENT_TYPE = '2' THEN -ABS(Z.BXJEHJ) ELSE Z.BXJEHJ END) AS BXJEHJ " +
                        "FROM BO_EU_TJHTGLS_ZFR Z " +
                        "LEFT JOIN (SELECT DOCUMENT_NUMBER, MAX(PAYMENT_TYPE) AS PAYMENT_TYPE, MAX(REIMBURSEMENT_TYPE) AS REIMBURSEMENT_TYPE " +
                        " FROM BO_EU_APMGT_DGM GROUP BY DOCUMENT_NUMBER) D ON D.DOCUMENT_NUMBER = Z.DJBH " +
                        "WHERE Z.BINDID IS NOT NULL GROUP BY Z.BINDID", new Object[0]);
        Map<String, BigDecimal[]> sumMap = new HashMap<>();
        if (sumList != null) {
            for (RowMap row : sumList) {
                String bindId = row.getString("BINDID");
                if (bindId == null || bindId.trim().isEmpty()) {
                    continue;
                }
                sumMap.put(bindId, new BigDecimal[]{decimal(row.getString("FKJEHJ")), decimal(row.getString("BXJEHJ"))});
            }
        }

        List<RowMap> contractList = DBSql.getMaps(
                "SELECT ID, BINDID, OCCURRED_AMT, INVOICE_AMT, UNINVOICED_AMT FROM BO_EU_TJHTGLP_SPD", new Object[0]);
        if (contractList == null || contractList.isEmpty()) {
            return;
        }
        List<String> updateSqls = new ArrayList<>();
        for (RowMap contract : contractList) {
            String bindId = contract.getString("BINDID");
            BigDecimal[] sums = bindId == null ? null : sumMap.get(bindId);
            BigDecimal currentOccurred = decimal(contract.getString("OCCURRED_AMT"));
            BigDecimal currentInvoice = decimal(contract.getString("INVOICE_AMT"));
            BigDecimal currentUninvoiced = decimal(contract.getString("UNINVOICED_AMT"));
            //无付款台账记录时保留合同已有累计金额，不再覆盖为 0
            BigDecimal targetOccurred = sums == null ? currentOccurred : sums[0];
            BigDecimal targetInvoice = sums == null ? currentInvoice : sums[1];
            //应冲金额=已付累计金额-已收票金额
            BigDecimal targetUninvoiced = targetOccurred.subtract(targetInvoice);
            boolean needUpdate = targetOccurred.compareTo(currentOccurred) != 0
                    || targetInvoice.compareTo(currentInvoice) != 0
                    || targetUninvoiced.compareTo(currentUninvoiced) != 0;
            if (!needUpdate) {
                continue;
            }
            String id = contract.getString("ID");
            if (id == null || id.trim().isEmpty()) {
                continue;
            }
            updateSqls.add("update BO_EU_TJHTGLP_SPD set OCCURRED_AMT=" + targetOccurred.toPlainString()
                    + ",INVOICE_AMT=" + targetInvoice.toPlainString()
                    + ",UNINVOICED_AMT=" + targetUninvoiced.toPlainString()
                    + " where ID='" + escapeSql(id) + "'");
            if (updateSqls.size() >= BATCH_SIZE) {
                flush(updateSqls);
            }
        }
        flush(updateSqls);
    }

    private void flush(List<String> updateSqls) {
        if (updateSqls.isEmpty()) {
            return;
        }
        DBSql.batch(updateSqls.toArray(new String[0]));
        updateSqls.clear();
    }

    private BigDecimal decimal(String value) {
        if (value == null) {
            return BigDecimal.ZERO;
        }
        String trimmed = value.trim();
        if (trimmed.isEmpty() || "null".equalsIgnoreCase(trimmed)) {
            return BigDecimal.ZERO;
        }
        try {
            return new BigDecimal(trimmed);
        } catch (NumberFormatException e) {
            return BigDecimal.ZERO;
        }
    }

    private String escapeSql(String value) {
        return value.replace("'", "''");
    }
}
