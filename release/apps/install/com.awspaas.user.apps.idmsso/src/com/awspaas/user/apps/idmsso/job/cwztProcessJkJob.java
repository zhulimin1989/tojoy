package com.awspaas.user.apps.idmsso.job;

import com.actionsoft.bpms.bpmn.engine.model.run.delegate.TaskInstance;
import com.actionsoft.bpms.commons.cluster.GloabLock;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;
import com.actionsoft.sdk.local.api.LogAPI;
import com.actionsoft.sdk.local.api.Logger;
import com.awspaas.user.apps.idmsso.util.idmssoConst;
import com.awspaas.user.apps.idmsso.util.idmssoUtil;
import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;

import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.concurrent.atomic.AtomicBoolean;

public class cwztProcessJkJob implements IJob {

    private static final Logger LOGGER = LogAPI.getLogger(cwztProcessJkJob.class);
    private static final String JOB_LOCK_KEY = "com.awspaas.user.apps.idmsso.cwztProcessJkJob";
    private static final AtomicBoolean RUNNING = new AtomicBoolean(false);
    private static final int MAX_ATTEMPTS = 3;
    private static final long RETRY_BASE_DELAY_MS = 1000L;

    @Override
    public void execute(JobExecutionContext arg0) throws JobExecutionException {
        if (!RUNNING.compareAndSet(false, true)) {
            LOGGER.warn("cwztProcessJkJob 正在执行，跳过本次调度");
            return;
        }
        boolean clusterLocked = false;
        try {
            // 集群/单机双重防重：本地 AtomicBoolean + 平台集群锁，避免同一批待办重复发送
            clusterLocked = GloabLock.tryLock(JOB_LOCK_KEY);
            if (!clusterLocked) {
                LOGGER.warn("cwztProcessJkJob 其他节点正在执行，跳过本次调度");
                return;
            }
            List<RowMap> lsBo = DBSql.getMaps("select OATASKID from BO_EU_OATASKID", new Object[]{});
            if (lsBo == null || lsBo.isEmpty()) {
                return;
            }
            Set<String> processed = new HashSet<String>();
            for (RowMap bo : lsBo) {
                String taskInstId = bo == null ? null : bo.getString("OATASKID");
                if (idmssoUtil.isBlank(taskInstId)) {
                    LOGGER.warn("BO_EU_OATASKID 存在空的 OATASKID，跳过");
                    continue;
                }
                taskInstId = taskInstId.trim();
                if (!processed.add(taskInstId)) {
                    continue;
                }
                try {
                    TaskInstance taskInstance = SDK.getTaskAPI().getInstanceById(taskInstId);
                    if (taskInstance == null) {
                        // 任务已不存在：清理毒丸记录，避免每次调度重复失败
                        LOGGER.warn("BO_EU_OATASKID 对应任务不存在，清理该记录 taskId=" + taskInstId);
                        deleteTaskRecord(taskInstId);
                        continue;
                    }
                    call(taskInstance);
                    deleteTaskRecord(taskInstId);
                } catch (Exception e) {
                    // 单行异常不影响其它记录；失败记录保留，下次调度幂等重试
                    LOGGER.error("处理OA待办补发记录失败，保留记录待下次重试 taskId=" + taskInstId, e);
                }
            }
        } catch (Exception e) {
            LOGGER.error("cwztProcessJkJob 执行异常", e);
        } finally {
            if (clusterLocked) {
                try {
                    GloabLock.unlock(JOB_LOCK_KEY);
                } catch (Exception e) {
                    LOGGER.warn("cwztProcessJkJob 释放集群锁异常", e);
                }
            }
            RUNNING.set(false);
        }
    }

    public void call(TaskInstance taskInstance) {
        if (taskInstance == null) {
            return;
        }
        String strScopeId = taskInstance.getScopeId();
        if (idmssoConst.BPM_TASK_SCOPEID.equals(strScopeId)) {
            return;
        }
        String strTarget = taskInstance.getTarget();
        if ("admin".equals(strTarget)) {
            return;
        }
        if (idmssoUtil.isBlank(strTarget)) {
            LOGGER.warn("定时任务OA待办目标人为空，跳过 taskId=" + taskInstance.getId());
            return;
        }
        String strTaskid = taskInstance.getId();
        String strOwner = taskInstance.getOwner();
        String strMkNm = idmssoUtil.resolveModelName(taskInstance.getProcessDefId());
        String payload = idmssoUtil.buildSendTodoPayload(
                strTaskid,
                taskInstance.getProcessInstId(),
                strTarget,
                taskInstance.getTitle(),
                strMkNm,
                strOwner,
                strOwner,
                idmssoUtil.formatCreateTime(taskInstance.getBeginTime()),
                idmssoUtil.isNoticeTaskState(taskInstance.getState()));
        RuntimeException lastFailure = null;
        for (int attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
            try {
                String strRtnData = idmssoUtil.sendTodoForOA(payload);
                if ("2".equals(strRtnData)) {
                    return;
                }
                LOGGER.warn("OA发送待办接口返回失败 taskId=" + strTaskid + ", returnState=" + strRtnData + ", attempt=" + attempt);
            } catch (Exception e) {
                lastFailure = (e instanceof RuntimeException) ? (RuntimeException) e : new RuntimeException(e);
                LOGGER.warn("OA发送待办接口调用异常 taskId=" + strTaskid + ", attempt=" + attempt + ": " + e.getMessage(), e);
            }
            if (attempt < MAX_ATTEMPTS) {
                sleepQuietly(RETRY_BASE_DELAY_MS * attempt);
            }
        }
        throw new IllegalStateException("OA发送待办接口调用失败 taskId=" + strTaskid, lastFailure);
    }

    private void deleteTaskRecord(String taskInstId) {
        try {
            DBSql.update("delete from BO_EU_OATASKID where OATASKID=?", new Object[]{taskInstId});
        } catch (Exception e) {
            LOGGER.warn("清理BO_EU_OATASKID记录失败 taskId=" + taskInstId, e);
        }
    }

    private static void sleepQuietly(long millis) {
        try {
            Thread.sleep(millis);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
    }
}
