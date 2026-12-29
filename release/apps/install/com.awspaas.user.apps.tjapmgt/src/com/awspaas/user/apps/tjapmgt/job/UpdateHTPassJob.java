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
                "SELECT BINDID, SUM(FKJEHJ) AS FKJEHJ, SUM(BXJEHJ) AS BXJEHJ FROM BO_EU_TJHTGLS_ZFR " +
                        "WHERE BINDID IS NOT NULL GROUP BY BINDID", new Object[0]);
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
                "SELECT ID, BINDID, OCCURRED_AMT, INVOICE_AMT FROM BO_EU_TJHTGLP_SPD", new Object[0]);
        if (contractList == null || contractList.isEmpty()) {
            return;
        }
        List<String> updateSqls = new ArrayList<>();
        for (RowMap contract : contractList) {
            String bindId = contract.getString("BINDID");
            BigDecimal[] sums = bindId == null ? null : sumMap.get(bindId);
            BigDecimal targetOccurred = sums == null ? BigDecimal.ZERO : sums[0];
            BigDecimal targetInvoice = sums == null ? BigDecimal.ZERO : sums[1];
            BigDecimal currentOccurred = decimal(contract.getString("OCCURRED_AMT"));
            BigDecimal currentInvoice = decimal(contract.getString("INVOICE_AMT"));
            boolean needUpdate = targetOccurred.compareTo(currentOccurred) != 0
                    || targetInvoice.compareTo(currentInvoice) != 0;
            if (!needUpdate) {
                continue;
            }
            String id = contract.getString("ID");
            if (id == null || id.trim().isEmpty()) {
                continue;
            }
            updateSqls.add("update BO_EU_TJHTGLP_SPD set OCCURRED_AMT=" + targetOccurred.toPlainString()
                    + ",INVOICE_AMT=" + targetInvoice.toPlainString()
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
