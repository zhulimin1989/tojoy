package com.awspaas.user.apps.tjhtgl.job;

import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.bpms.util.DBSql;
import com.awspaas.user.apps.tjhtgl.util.tjhtglUtil;

import java.math.BigDecimal;
import java.util.List;
import java.util.concurrent.atomic.AtomicBoolean;

import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public class JBDateToHKPassJob implements IJob {

    private static final Logger log = LoggerFactory.getLogger(JBDateToHKPassJob.class);
    private static final int PAGE_SIZE = 200;
    private static final int MAX_PAGES = 50;
    private static final AtomicBoolean RUNNING = new AtomicBoolean(false);

    public JBDateToHKPassJob() {
    }

    public void execute(JobExecutionContext arg0) throws JobExecutionException {
        if (!RUNNING.compareAndSet(false, true)) {
            log.warn("JBDateToHKPassJob is already running, skip this round");
            return;
        }
        try {
            String baseSql = "SELECT * FROM (SELECT ID, DJBH, FKJEHJ FROM BO_EU_TJHTGLS_ZFR"
                    + " WHERE FKJEHJ > 0 AND DJBH IN (SELECT DOCUMENT_NUMBER FROM BO_EU_APMGT_DGM WHERE PAYMENT_TYPE = '2')";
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
                    String id = rowMap.getString("ID");
                    if (!tjhtglUtil.isEmpty(id)) {
                        lastId = id;
                    }
                    try {
                        String djbh = rowMap.getString("DJBH");
                        if (tjhtglUtil.isEmpty(id) || tjhtglUtil.isEmpty(djbh)) {
                            continue;
                        }
                        BigDecimal fkje = tjhtglUtil.toBigDecimal(rowMap.get("FKJEHJ"));
                        if (fkje.compareTo(BigDecimal.ZERO) <= 0) {
                            continue;
                        }
                        DBSql.update("UPDATE BO_EU_TJHTGLS_ZFR SET FKJEHJ=? WHERE ID=? AND FKJEHJ > 0",
                                new Object[]{fkje.negate().toPlainString(), id});
                    } catch (Exception ex) {
                        log.error("JBDateToHKPassJob: 处理 BO_EU_TJHTGLS_ZFR 失败 ID={}", id, ex);
                    }
                }
                if (dataList.size() < PAGE_SIZE || lastId == null) {
                    return;
                }
            }
            log.warn("JBDateToHKPassJob: 达到单次最大分页限制 {} 页，剩余数据下轮继续处理", MAX_PAGES);
        } catch (Exception ex) {
            log.error("JBDateToHKPassJob: 执行异常", ex);
        } finally {
            RUNNING.set(false);
        }
    }
}
