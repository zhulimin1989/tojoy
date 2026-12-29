package com.awspaas.user.apps.tjhtgl.event;

import com.actionsoft.bpms.bpmn.engine.model.run.delegate.ProcessInstance;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.dw.design.event.DataWindowBeforeLoadEventInterface;
import com.actionsoft.bpms.dw.exec.component.DataView;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;
import com.awspaas.user.apps.tjhtgl.util.tjhtglUtil;

import java.util.List;
import java.util.concurrent.atomic.AtomicBoolean;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public class htfr_FORM_BEFORE_LOAD implements DataWindowBeforeLoadEventInterface {

    private static final Logger log = LoggerFactory.getLogger(htfr_FORM_BEFORE_LOAD.class);
    private static final int PAGE_SIZE = 50;
    private static final long MIN_INTERVAL_MS = 60L * 1000L;
    private static final AtomicBoolean RUNNING = new AtomicBoolean(false);
    private static volatile long lastRunMillis = 0L;

    public htfr_FORM_BEFORE_LOAD() {
    }

    public String getDescription() {
        return "数据加载前检查数据库bindid是否存在";
    }

    public String getVersion() {
        return "1.0";
    }

    public String getProvider() {
        return "梁雪冬";
    }

    public boolean excute(UserContext arg0, DataView arg1) {
        long now = System.currentTimeMillis();
        if (now - lastRunMillis < MIN_INTERVAL_MS) {
            return true;
        }
        if (!RUNNING.compareAndSet(false, true)) {
            return true;
        }
        lastRunMillis = now;
        try {
            String dictSql = "SELECT ID, UNIFIED_CD FROM (SELECT ID, UNIFIED_CD FROM BO_TJ_TJFRDW_DA t1"
                    + " WHERE BINDID IS NULL AND t1.ROWID IN (SELECT MIN(rowid) FROM BO_TJ_TJFRDW_DA t2 WHERE t1.UNIFIED_CD=t2.UNIFIED_CD)"
                    + " ORDER BY ID) WHERE ROWNUM <= ?";
            List<RowMap> dictRowMaps = DBSql.getMaps(dictSql, new Object[]{PAGE_SIZE});
            if (dictRowMaps == null || dictRowMaps.isEmpty()) {
                return true;
            }
            for (RowMap dictRowMap : dictRowMaps) {
                String id = dictRowMap.getString("ID");
                if (tjhtglUtil.isEmpty(id)) {
                    continue;
                }
                try {
                    ProcessInstance boProcessInstance = SDK.getProcessAPI().createBOProcessInstance("obj_f9d3abf5fee147a3a056826b953d9aff", "admin", "bindid管理");
                    if (boProcessInstance == null || tjhtglUtil.isEmpty(boProcessInstance.getId())) {
                        log.warn("htfr_FORM_BEFORE_LOAD: 创建流程实例返回空 ID={}", id);
                        continue;
                    }
                    DBSql.update("UPDATE BO_TJ_TJFRDW_DA SET BINDID=? WHERE ID=? AND BINDID IS NULL",
                            new Object[]{boProcessInstance.getId(), id});
                } catch (Exception ex) {
                    log.error("htfr_FORM_BEFORE_LOAD: 处理 bindid 失败 ID={}", id, ex);
                }
            }
        } catch (Exception ex) {
            log.error("htfr_FORM_BEFORE_LOAD: 查询待处理 bindid 失败", ex);
        } finally {
            RUNNING.set(false);
        }
        return true;
    }
}
