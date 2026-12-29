package com.awspaas.user.apps.idmsso.plugin;

import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ProcessPubicListener;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.TaskInstance;
import com.actionsoft.sdk.local.api.LogAPI;
import com.actionsoft.sdk.local.api.Logger;
import com.awspaas.user.apps.idmsso.util.idmssoConst;
import com.awspaas.user.apps.idmsso.util.idmssoUtil;

import java.util.concurrent.ArrayBlockingQueue;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.RejectedExecutionException;
import java.util.concurrent.ThreadFactory;
import java.util.concurrent.ThreadPoolExecutor;
import java.util.concurrent.TimeUnit;

public class cwztProcessJk extends ProcessPubicListener {

    private static final Logger LOGGER = LogAPI.getLogger(cwztProcessJk.class);
    private static final int WORKER_COUNT = 4;
    private static final int QUEUE_CAPACITY_PER_WORKER = 500;
    private static final int MAX_ATTEMPTS = 3;
    private static final long RETRY_BASE_DELAY_MS = 1000L;
    private static final ExecutorService[] WORKERS = createWorkers();

    public String getDescription() {
        return "监控财务中台系统的流程完成与OA系统的待办已办数据集成";
    }

    public String getProvider() {
        return "张志东";
    }

    public String getVersion() {
        return "1.0";
    }

    @Override
    public void call(String eventName, TaskInstance taskInstance, ProcessExecutionContext processExecutionContext) {
        // PROCESS_CREATE / PROCESS_UPDATE / PROCESS_DELETE 等事件没有任务实例
        if (taskInstance == null) {
            return;
        }
        try {
            String strScopeId = taskInstance.getScopeId();
            if (idmssoConst.BPM_TASK_SCOPEID.equals(strScopeId)) {
                return;
            }
            if ("TASK_DELEGATE".equals(eventName)) {
                handleDelegate(taskInstance, processExecutionContext);
            } else if ("TASK_CREATE".equals(eventName)) {
                handleCreate(taskInstance, processExecutionContext);
            } else if ("TASK_DELETE".equals(eventName)) {
                handleTodoDone(taskInstance);
            } else if ("TASK_COMPLETE".equals(eventName)) {
                handleTodoDone(taskInstance);
            }
            // 原 TASK_READ 分支仅针对硬编码流程实例ID做重发，属于临时补丁；已移除，避免硬编码特定流程实例。
        } catch (Exception e) {
            String taskId = "";
            try {
                taskId = taskInstance.getId();
            } catch (Exception ignore) {
            }
            // 事件监听器不能因外部OA系统异常而阻断/回滚工作流事件
            LOGGER.error("OA待办集成事件处理异常 eventName=" + eventName + ", taskId=" + taskId, e);
        }
    }

    private void handleCreate(TaskInstance taskInstance, ProcessExecutionContext processExecutionContext) {
        final String taskId = taskInstance.getId();
        String strTarget = taskInstance.getTarget();
        if ("admin".equals(strTarget)) {
            return;
        }
        if (idmssoUtil.isBlank(strTarget)) {
            LOGGER.warn("TASK_CREATE 待办目标人为空，跳过OA待办同步 taskId=" + taskId);
            return;
        }
        String modelName = idmssoUtil.resolveModelName(taskInstance.getProcessDefId());
        final String payload = idmssoUtil.buildSendTodoPayload(
                taskId,
                taskInstance.getProcessInstId(),
                strTarget,
                taskInstance.getTitle(),
                modelName,
                taskInstance.getOwner(),
                resolveCreateUser(processExecutionContext),
                idmssoUtil.formatCreateTime(taskInstance.getBeginTime()),
                idmssoUtil.isNoticeTaskState(taskInstance.getState()));
        submitForTask(taskId, new Runnable() {
            @Override
            public void run() {
                sendTodoWithRetry(payload, taskId);
            }
        });
    }

    private void handleDelegate(TaskInstance taskInstance, ProcessExecutionContext processExecutionContext) {
        final String taskId = taskInstance.getId();
        String strTarget = taskInstance.getTarget();
        if ("admin".equals(strTarget)) {
            return;
        }
        if (idmssoUtil.isBlank(strTarget)) {
            LOGGER.warn("TASK_DELEGATE 待办目标人为空，跳过OA待办同步 taskId=" + taskId);
            return;
        }
        String modelName = idmssoUtil.resolveModelName(taskInstance.getProcessDefId());
        final String donePayload = idmssoUtil.buildSetTodoDonePayload(taskId, modelName);
        final String todoPayload = idmssoUtil.buildSendTodoPayload(
                taskId,
                taskInstance.getProcessInstId(),
                strTarget,
                taskInstance.getTitle(),
                modelName,
                taskInstance.getOwner(),
                resolveCreateUser(processExecutionContext),
                idmssoUtil.formatCreateTime(taskInstance.getBeginTime()),
                idmssoUtil.isNoticeTaskState(taskInstance.getState()));
        // 同一 taskId 的两次调用固定路由到同一单线程 worker，保证“先置已办、后建待办”的顺序
        submitForTask(taskId, new Runnable() {
            @Override
            public void run() {
                if (!setTodoDoneWithRetry(donePayload, taskId)) {
                    // 第一步失败时不创建新待办，失败安全，避免新旧待办并存产生重复待办
                    LOGGER.error("TASK_DELEGATE 原办理人待办置为已办失败，跳过为新办理人创建待办 taskId=" + taskId);
                    return;
                }
                sendTodoWithRetry(todoPayload, taskId);
            }
        });
    }

    private void handleTodoDone(TaskInstance taskInstance) {
        final String taskId = taskInstance.getId();
        String strTarget = taskInstance.getTarget();
        if ("admin".equals(strTarget)) {
            return;
        }
        if (idmssoUtil.isBlank(strTarget)) {
            LOGGER.warn("待办置为已办目标人为空，跳过OA同步 taskId=" + taskId);
            return;
        }
        String modelName = idmssoUtil.resolveModelName(taskInstance.getProcessDefId());
        final String payload = idmssoUtil.buildSetTodoDonePayload(taskId, modelName);
        submitForTask(taskId, new Runnable() {
            @Override
            public void run() {
                setTodoDoneWithRetry(payload, taskId);
            }
        });
    }

    private static String resolveCreateUser(ProcessExecutionContext processExecutionContext) {
        if (processExecutionContext == null || processExecutionContext.getProcessInstance() == null) {
            return "";
        }
        return processExecutionContext.getProcessInstance().getCreateUser();
    }

    private static void submitForTask(String taskId, Runnable action) {
        int index = taskId == null ? 0 : (taskId.hashCode() & 0x7fffffff) % WORKER_COUNT;
        try {
            WORKERS[index].execute(action);
        } catch (RejectedExecutionException e) {
            LOGGER.error("OA待办同步队列已满，丢弃本次同步 taskId=" + taskId, e);
        }
    }

    private static boolean sendTodoWithRetry(String payload, String taskId) {
        for (int attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
            try {
                String result = idmssoUtil.sendTodoForOA(payload);
                if ("2".equals(result)) {
                    return true;
                }
                LOGGER.warn("OA发送待办返回失败 taskId=" + taskId + ", returnState=" + result + ", attempt=" + attempt);
            } catch (Exception e) {
                LOGGER.warn("OA发送待办调用异常 taskId=" + taskId + ", attempt=" + attempt + ": " + e.getMessage(), e);
            }
            if (attempt < MAX_ATTEMPTS) {
                sleepQuietly(RETRY_BASE_DELAY_MS * attempt);
            }
        }
        LOGGER.error("OA发送待办最终失败，已重试" + MAX_ATTEMPTS + "次 taskId=" + taskId);
        return false;
    }

    private static boolean setTodoDoneWithRetry(String payload, String taskId) {
        for (int attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
            try {
                String result = idmssoUtil.setTodoDoneForOA(payload);
                // 2=成功；0=未操作（待办已不存在/已处理，重复调用幂等视为成功）；1=失败需重试
                if ("2".equals(result) || "0".equals(result)) {
                    return true;
                }
                LOGGER.warn("OA设为已办返回失败 taskId=" + taskId + ", returnState=" + result + ", attempt=" + attempt);
            } catch (Exception e) {
                LOGGER.warn("OA设为已办调用异常 taskId=" + taskId + ", attempt=" + attempt + ": " + e.getMessage(), e);
            }
            if (attempt < MAX_ATTEMPTS) {
                sleepQuietly(RETRY_BASE_DELAY_MS * attempt);
            }
        }
        LOGGER.error("OA设为已办最终失败，已重试" + MAX_ATTEMPTS + "次 taskId=" + taskId);
        return false;
    }

    private static void sleepQuietly(long millis) {
        try {
            Thread.sleep(millis);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
    }

    private static ExecutorService[] createWorkers() {
        ExecutorService[] workers = new ExecutorService[WORKER_COUNT];
        for (int i = 0; i < WORKER_COUNT; i++) {
            final int workerIndex = i;
            workers[i] = new ThreadPoolExecutor(
                    1,
                    1,
                    0L,
                    TimeUnit.MILLISECONDS,
                    new ArrayBlockingQueue<Runnable>(QUEUE_CAPACITY_PER_WORKER),
                    new ThreadFactory() {
                        @Override
                        public Thread newThread(Runnable r) {
                            Thread thread = new Thread(r, "cwztProcessJk-oa-sync-" + workerIndex);
                            thread.setDaemon(true);
                            return thread;
                        }
                    },
                    new ThreadPoolExecutor.AbortPolicy());
        }
        return workers;
    }
}
