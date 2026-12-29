package com.awspaas.user.apps.tjhtgl.job;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;
import com.awspaas.user.apps.tjhtgl.util.tjhtglUtil;

import java.math.BigDecimal;
import java.util.List;
import java.util.concurrent.atomic.AtomicBoolean;

import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public class UpdateExecutionTrackingPassJob implements IJob {

    private static final Logger log = LoggerFactory.getLogger(UpdateExecutionTrackingPassJob.class);

    private static final String OLD_PROCESS_IDS = "'obj_fd6a8933299e4d4481e7dbd75ed0dadc','obj_6078c19f550143a19e936e40ca95f464'";
    private static final String NEW_PROCESS_IDS = "'obj_e51d4f13cde74312abada482104e0c27','obj_865d8b46b8ac483c9c4d7020db7d8e86','obj_38af3ac728c4486a984d1f07b21f7be9'";

    private static final int PAGE_SIZE = 200;
    private static final int MAX_PAGES = 50;
    private static final AtomicBoolean RUNNING = new AtomicBoolean(false);

    public UpdateExecutionTrackingPassJob() {
    }

    public void execute(JobExecutionContext arg0) throws JobExecutionException {
        if (!RUNNING.compareAndSet(false, true)) {
            log.warn("UpdateExecutionTrackingPassJob is already running, skip this round");
            return;
        }
        try {
            syncHtsqjl();
            log.info("UpdateExecutionTrackingPassJob: 四月份以前旧的流程补偿结束!");
            syncSpd();
            log.info("UpdateExecutionTrackingPassJob: 四月份开始新的流程补偿结束! ");
        } catch (Exception ex) {
            log.error("UpdateExecutionTrackingPassJob: 执行异常", ex);
        } finally {
            RUNNING.set(false);
        }
    }

    private void syncHtsqjl() {
        String baseSql = "SELECT * FROM (SELECT ID, BINDID, NVL(CON_NO, MA_CON_NO) AS HTDH FROM BO_TJ_HTSQJL"
                + " WHERE BINDID IN (SELECT ID FROM WFC_PROCESS WHERE CONTROLSTATE = 'end' OR CONTROLSTATE = 'active')";
        String lastId = null;
        for (int page = 0; page < MAX_PAGES; page++) {
            List<RowMap> dataList;
            if (lastId == null) {
                dataList = DBSql.getMaps(baseSql + " ORDER BY ID) WHERE ROWNUM <= ?", new Object[]{PAGE_SIZE});
            } else {
                dataList = DBSql.getMaps(baseSql + " AND ID > ? ORDER BY ID) WHERE ROWNUM <= ?", new Object[]{lastId, PAGE_SIZE});
            }
            if (dataList == null || dataList.isEmpty()) {
                return;
            }
            for (RowMap rowMap : dataList) {
                String rowId = rowMap.getString("ID");
                if (!tjhtglUtil.isEmpty(rowId)) {
                    lastId = rowId;
                }
                try {
                    syncHtsqjlRow(rowMap);
                } catch (Exception ex) {
                    log.error("UpdateExecutionTrackingPassJob: 处理 BO_TJ_HTSQJL 行失败 ID={} BINDID={}",
                            rowId, rowMap.getString("BINDID"), ex);
                }
            }
            if (dataList.size() < PAGE_SIZE || lastId == null) {
                return;
            }
        }
        log.warn("UpdateExecutionTrackingPassJob: BO_TJ_HTSQJL 达到单次最大分页限制 {} 页，剩余数据下轮继续处理", MAX_PAGES);
    }

    private void syncHtsqjlRow(RowMap rowMap) {
        String strHtbh = rowMap.getString("HTDH");
        String bindId = rowMap.getString("BINDID");
        if (tjhtglUtil.isEmpty(strHtbh) || tjhtglUtil.isEmpty(bindId)) {
            return;
        }
        String htbhEsc = tjhtglUtil.sqlEscape(strHtbh);
        log.info("UpdateExecutionTrackingPassJob: 历史补偿开始        审批单号（strHtbh）：{}   BINDID：{}", strHtbh, bindId);

        String strJehjSql = DBSql.getString(buildOccurredSql(htbhEsc), new Object[0]);
        String cxJehjSql = DBSql.getString(buildReimburseSql(htbhEsc), new Object[0]);
        boolean hasOcc = strJehjSql != null && !"null".equals(strJehjSql) && !strJehjSql.isEmpty();
        if (hasOcc) {
            log.info("获取需要补偿的合同UpdateExecutionTrackingPassJob_strJehjSql: {}", strJehjSql);
        } else {
            log.info("获取需要补偿的合同UpdateExecutionTrackingPassJob_strJehjSql: 0");
        }
        BigDecimal occurredAmt = hasOcc ? tjhtglUtil.toBigDecimal(strJehjSql) : BigDecimal.ZERO;
        BigDecimal invoiceAmt = tjhtglUtil.toBigDecimal(cxJehjSql);
        BigDecimal uninvoicedAmt = occurredAmt.subtract(invoiceAmt);
        String conAmtSql = DBSql.getString("SELECT NVL(SUM(FK_AMT), 0) AS AMT FROM BO_TJ_FK_PLAN WHERE BINDID=?", new Object[]{bindId});
        BigDecimal conAmt = tjhtglUtil.toBigDecimal(conAmtSql);
        BigDecimal kyye = conAmt.subtract(occurredAmt);
        DBSql.update("update BO_TJ_HTSQJL set OCCURRED_AMT=?, INVOICE_AMT=?, YSLJ_AMT=?, KYYE=? where BINDID=?",
                new Object[]{tjhtglUtil.amountToString(occurredAmt), tjhtglUtil.amountToString(invoiceAmt),
                        tjhtglUtil.amountToString(uninvoicedAmt), tjhtglUtil.amountToString(kyye), bindId});

        String etSql = "SELECT CREATEDATE,FKJEHJ,BXJEHJ,DJBH FROM ( SELECT M.CREATEDATE,M.FKJEHJ,M.BXJEHJ,M.DJBH FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P WHERE M.BINDID = P.ID AND   P.CONTROLSTATE = 'end' AND M.PROCESSDEFID  in (" + OLD_PROCESS_IDS + ")   AND M.HTDH = '" + htbhEsc + "'" + " " + " UNION ALL" + " SELECT  M.CREATEDATE,M.TOTAL_PAYMENT AS FKJEHJ,M.TOTAL_REIMBURSEMENT AS BXJEHJ,M.DOCUMENT_NUMBER AS DJBH" + " FROM BO_EU_APMGT_DGM M,WFC_PROCESS P" + " WHERE M.BINDID = P.ID" + " AND  P.CONTROLSTATE = 'end'  AND M.PROCESSDEFID in (" + NEW_PROCESS_IDS + ")" + " AND M.CONTRACT_NUMBER = '" + htbhEsc + "'" + ")";
        List<RowMap> dataLists = DBSql.getMaps(etSql, new Object[0]);
        if (dataLists == null || dataLists.isEmpty()) {
            return;
        }
        for (RowMap rowMaps : dataLists) {
            String djbh = rowMaps.getString("DJBH");
            if (tjhtglUtil.isEmpty(djbh)) {
                continue;
            }
            try {
                log.info("获取需要补偿的合同UpdateExecutionTrackingPassJob_DJBH: {}", djbh);
                int count = DBSql.getInt("SELECT COUNT(*) FROM BO_TJ_SJFKJL WHERE DJBH=? AND BINDID=?", new Object[]{djbh, bindId});
                if (count == 0) {
                    BO boSjfkjl = new BO();
                    boSjfkjl.set("DJBH", djbh);
                    boSjfkjl.set("FKJEHJ", rowMaps.getString("FKJEHJ"));
                    boSjfkjl.set("BXJEHJ", rowMaps.getString("BXJEHJ"));
                    SDK.getBOAPI().create("BO_TJ_SJFKJL", boSjfkjl, bindId, "admin");
                }
            } catch (Exception ex) {
                log.error("UpdateExecutionTrackingPassJob: 新增 BO_TJ_SJFKJL 失败 DJBH={} BINDID={}", djbh, bindId, ex);
            }
        }
    }

    private void syncSpd() {
        String baseSql = "SELECT * FROM (SELECT ID, BINDID, SPDH AS HTDH FROM BO_EU_TJHTGLP_SPD"
                + " WHERE BINDID IN (SELECT ID FROM WFC_PROCESS WHERE CONTROLSTATE = 'end' OR CONTROLSTATE = 'active')";
        String lastId = null;
        for (int page = 0; page < MAX_PAGES; page++) {
            List<RowMap> dataList;
            if (lastId == null) {
                dataList = DBSql.getMaps(baseSql + " ORDER BY ID) WHERE ROWNUM <= ?", new Object[]{PAGE_SIZE});
            } else {
                dataList = DBSql.getMaps(baseSql + " AND ID > ? ORDER BY ID) WHERE ROWNUM <= ?", new Object[]{lastId, PAGE_SIZE});
            }
            if (dataList == null || dataList.isEmpty()) {
                return;
            }
            for (RowMap rowMap : dataList) {
                String rowId = rowMap.getString("ID");
                if (!tjhtglUtil.isEmpty(rowId)) {
                    lastId = rowId;
                }
                try {
                    syncSpdRow(rowMap);
                } catch (Exception ex) {
                    log.error("UpdateExecutionTrackingPassJob: 处理 BO_EU_TJHTGLP_SPD 行失败 ID={} BINDID={}",
                            rowId, rowMap.getString("BINDID"), ex);
                }
            }
            if (dataList.size() < PAGE_SIZE || lastId == null) {
                return;
            }
        }
        log.warn("UpdateExecutionTrackingPassJob: BO_EU_TJHTGLP_SPD 达到单次最大分页限制 {} 页，剩余数据下轮继续处理", MAX_PAGES);
    }

    private void syncSpdRow(RowMap rowMap) {
        String strHtbh = rowMap.getString("HTDH");
        String bindId = rowMap.getString("BINDID");
        if (tjhtglUtil.isEmpty(strHtbh) || tjhtglUtil.isEmpty(bindId)) {
            return;
        }
        String htbhEsc = tjhtglUtil.sqlEscape(strHtbh);
        log.info("UpdateExecutionTrackingPassJob: 补偿开始        审批单号（strHtbh）：{} , BINDID：{}", strHtbh, bindId);

        String strJehjSql = DBSql.getString(buildOccurredSql(htbhEsc), new Object[0]);
        String cxJehjSql = DBSql.getString(buildReimburseSql(htbhEsc), new Object[0]);
        boolean hasOcc = strJehjSql != null && !"null".equals(strJehjSql) && !strJehjSql.isEmpty();
        if (hasOcc) {
            log.info("获取需要补偿的合同UpdateExecutionTrackingPassJob_strJehjSql: {}", strJehjSql);
        } else {
            log.info("获取需要补偿的合同UpdateExecutionTrackingPassJob_strJehjSql: 0");
        }
        BigDecimal occurredAmt = hasOcc ? tjhtglUtil.toBigDecimal(strJehjSql) : BigDecimal.ZERO;
        BigDecimal invoiceAmt = tjhtglUtil.toBigDecimal(cxJehjSql);
        BigDecimal uninvoicedAmt = occurredAmt.subtract(invoiceAmt);
        String conAmtSql = DBSql.getString("SELECT ZFPHJ_AMT AS AMT FROM BO_EU_TJHTGLP_SPD WHERE BINDID=?", new Object[]{bindId});
        BigDecimal conAmt = tjhtglUtil.toBigDecimal(conAmtSql);
        BigDecimal kyye = conAmt.subtract(occurredAmt);
        DBSql.update("update BO_EU_TJHTGLP_SPD set OCCURRED_AMT=?, INVOICE_AMT=?, UNINVOICED_AMT=?, KYYE=? where BINDID=?",
                new Object[]{tjhtglUtil.amountToString(occurredAmt), tjhtglUtil.amountToString(invoiceAmt),
                        tjhtglUtil.amountToString(uninvoicedAmt), tjhtglUtil.amountToString(kyye), bindId});

        String etSql = "SELECT CREATEDATE,FKJEHJ,BXJEHJ,DJBH FROM ( SELECT M.CREATEDATE,M.FKJEHJ,M.BXJEHJ,M.DJBH FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P WHERE M.BINDID = P.ID AND   P.CONTROLSTATE = 'end' AND M.PROCESSDEFID  in (" + OLD_PROCESS_IDS + ")   AND M.HTDH = '" + htbhEsc + "'" + " " + " UNION ALL" + " SELECT  M.CREATEDATE,M.TOTAL_PAYMENT AS FKJEHJ,M.TOTAL_REIMBURSEMENT AS BXJEHJ,M.DOCUMENT_NUMBER AS DJBH" + " FROM BO_EU_APMGT_DGM M,WFC_PROCESS P" + " WHERE M.BINDID = P.ID" + " AND  P.CONTROLSTATE = 'end'  AND M.PROCESSDEFID in (" + NEW_PROCESS_IDS + ")" + " AND M.CONTRACT_NUMBER = '" + htbhEsc + "'" + ")";
        List<RowMap> dataLists = DBSql.getMaps(etSql, new Object[0]);
        if (dataLists == null || dataLists.isEmpty()) {
            return;
        }
        for (RowMap rowMaps : dataLists) {
            String djbh = rowMaps.getString("DJBH");
            if (tjhtglUtil.isEmpty(djbh)) {
                continue;
            }
            try {
                log.info("获取需要补偿的合同UpdateExecutionTrackingPassJob_DJBH: {}", djbh);
                int count = DBSql.getInt("SELECT COUNT(*) FROM BO_EU_TJHTGLS_ZFR WHERE DJBH=? AND BINDID=?", new Object[]{djbh, bindId});
                if (count == 0) {
                    BO boZfr = new BO();
                    boZfr.set("DJBH", djbh);
                    boZfr.set("FKJEHJ", rowMaps.getString("FKJEHJ"));
                    boZfr.set("BXJEHJ", rowMaps.getString("BXJEHJ"));
                    boZfr.set("FK_DATE", rowMaps.getString("CREATEDATE"));
                    boZfr.set("STATE", "T");
                    SDK.getBOAPI().create("BO_EU_TJHTGLS_ZFR", boZfr, bindId, "admin");
                }
            } catch (Exception ex) {
                log.error("UpdateExecutionTrackingPassJob: 新增 BO_EU_TJHTGLS_ZFR 失败 DJBH={} BINDID={}", djbh, bindId, ex);
            }
        }
    }

    private String buildOccurredSql(String htbhEsc) {
        return "SELECT NVL(SUM(FKJEHJ), 0) AS FKJEHJ FROM ( SELECT SUM( CASE WHEN M.FKTYPE = '1' THEN M.FKJEHJ ELSE ( - 1 * M.FKJEHJ ) END ) AS FKJEHJ FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P WHERE M.BINDID = P.ID AND   P.CONTROLSTATE = 'end' AND M.PROCESSDEFID  in (" + OLD_PROCESS_IDS + ")   AND M.HTDH = '" + htbhEsc + "'" + " GROUP BY M.HTDH" + " UNION ALL" + " SELECT SUM( CASE WHEN M.PAYMENT_TYPE = '1' THEN M.TOTAL_PAYMENT ELSE ( - 1 * M.TOTAL_PAYMENT ) END ) AS FKJEHJ" + " FROM BO_EU_APMGT_DGM M,WFC_PROCESS P" + " WHERE M.BINDID = P.ID" + " AND  P.CONTROLSTATE = 'end'  AND M.PROCESSDEFID in (" + NEW_PROCESS_IDS + ")" + " AND M.CONTRACT_NUMBER = '" + htbhEsc + "'" + " GROUP BY M.CONTRACT_NUMBER )";
    }

    private String buildReimburseSql(String htbhEsc) {
        return "SELECT NVL(SUM(BXJEHJ), 0) AS BXJEHJ FROM ( SELECT SUM( CASE WHEN M.YFTYPE = '1' THEN M.BXJEHJ ELSE ( - 1 * M.BXJEHJ ) END ) AS BXJEHJ FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P WHERE M.BINDID = P.ID AND   P.CONTROLSTATE = 'end' AND M.PROCESSDEFID  in (" + OLD_PROCESS_IDS + ")   AND M.HTDH = '" + htbhEsc + "'" + " GROUP BY M.HTDH" + " UNION ALL" + " SELECT SUM( CASE WHEN M.REIMBURSEMENT_TYPE = '1' THEN M.TOTAL_REIMBURSEMENT ELSE ( - 1 * M.TOTAL_REIMBURSEMENT ) END ) AS BXJEHJ" + " FROM BO_EU_APMGT_DGM M,WFC_PROCESS P" + " WHERE M.BINDID = P.ID" + " AND  P.CONTROLSTATE = 'end'  AND M.PROCESSDEFID in (" + NEW_PROCESS_IDS + ")" + " AND M.CONTRACT_NUMBER = '" + htbhEsc + "'" + " GROUP BY M.CONTRACT_NUMBER )";
    }
}
