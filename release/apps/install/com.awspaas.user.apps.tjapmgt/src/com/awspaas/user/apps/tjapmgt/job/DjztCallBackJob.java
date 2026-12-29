package com.awspaas.user.apps.tjapmgt.job;

import com.actionsoft.bpms.api.OpenApiClient;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.bpms.util.DBSql;
import com.alibaba.fastjson.JSONObject;
import org.apache.commons.lang.StringUtils;
import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class DjztCallBackJob implements IJob {

    private static final Logger log = LoggerFactory.getLogger(DjztCallBackJob.class);
    private static final int MAX_RETRY_COUNT = 5;
    private static final int MAX_BATCH_SIZE = 100;
    private static final Object JOB_LOCK = new Object();

    @Override
    public void execute(JobExecutionContext jobExecutionContext) throws JobExecutionException {
        synchronized (JOB_LOCK) {
            log.info("===== DjztCallBackJob 旅途管家单据状态回调通知定时任务开始执行 =====");

            try {
                // 1. 查询需要重试的回调记录：待发送/失败，且重试次数未超过上限，限制单次处理条数
                StringBuilder retryIn = new StringBuilder();
                for (int i = 0; i < MAX_RETRY_COUNT; i++) {
                    if (i > 0) {
                        retryIn.append(",");
                    }
                    retryIn.append("'").append(i).append("'");
                }
                String sql = "select * from (select * from BO_EU_CALLBACK_RECORD " +
                        "where nvl(STATUS,'0')<>'1' and (RETRY_COUNT is null or RETRY_COUNT in (" + retryIn + ")) " +
                        "order by CREATEDATE, ID) where rownum <= ?";

                List<RowMap> recordList = DBSql.getMaps(sql, new Object[]{MAX_BATCH_SIZE});
                if (recordList == null || recordList.isEmpty()) {
                    log.info("===== 暂无需要回调的记录 =====");
                    return;
                }

                log.info("===== 本次待处理回调记录数：{} =====", recordList.size());

                // 2. 逐个发送回调（单个异常不影响整体）
                for (RowMap record : recordList) {
                    try {
                        executeSingleCallback(record);
                    } catch (Exception e) {
                        log.error("单条回调处理异常，跳过：ID={}，单据号={}，错误：{}",
                                record.getString("ID"), record.getString("DJBH"), e.getMessage());
                    }
                }

            } catch (Exception e) {
                log.error("回调定时任务执行失败：{}", e.getMessage());
                throw new JobExecutionException(e);
            }
            log.info("===== ===== DjztCallBackJob旅途管家单据状态回调通知定时任务执行完毕 =====");
        }
    }

    /**
     * 执行单条回调
     */
    private void executeSingleCallback(RowMap record) {
        String recordId = record.getString("ID");
        if (StringUtils.isBlank(recordId)) {
            log.error("回调记录缺少主键ID，跳过：DJBH={}", record.getString("DJBH"));
            return;
        }
        String callbackUrl = record.getString("CALLBACK_URL");
        String djbh = record.getString("DJBH");
        int retryCount = parseRetryCount(record.getString("RETRY_COUNT"));
        if (retryCount >= MAX_RETRY_COUNT) {
            log.warn("回调记录重试次数已达上限，跳过：ID={}，DJBH={}，RETRY_COUNT={}", recordId, djbh, retryCount);
            return;
        }

        // 原子抢占记录并递增重试次数，避免多节点/并发重复发送同一回调
        int claimed = DBSql.update("update BO_EU_CALLBACK_RECORD set RETRY_COUNT=?, UPDATEDATE=sysdate " +
                        "where ID=? and nvl(STATUS,'0')<>'1' and nvl(RETRY_COUNT,'0')=?",
                new Object[]{String.valueOf(retryCount + 1), recordId, String.valueOf(retryCount)});
        if (claimed == 0) {
            log.info("回调记录已被其他任务处理，跳过：ID={}，DJBH={}", recordId, djbh);
            return;
        }

        if (StringUtils.isBlank(callbackUrl)) {
            updateFail(recordId, retryCount + 1, "回调地址为空");
            return;
        }

        String apiMethod = "BpmSyncApi.callback";
        String accessKey = configValue("tjapmgt.callback.accessKey", "TJAPMGT_CALLBACK_ACCESSKEY", "LTGJ");
        String secret = configValue("tjapmgt.callback.secret", "TJAPMGT_CALLBACK_SECRET", "xR07DhKH9sP2k7aGz8mQ5wE1rT6yU");

        Map<String, Object> args = new HashMap<>();
        args.put("djbh", djbh);
        args.put("djzt", "1");
        args.put("businessExtraParam", record.getString("BUSINESSEXTRAPARAM"));

        try {
            log.info("开始发送回调，单据号：{}，本次重试次数：{}", djbh, retryCount + 1);

            OpenApiClient client = new OpenApiClient(callbackUrl, accessKey, secret);
            String r = client.exec(apiMethod, args, String.class);
            JSONObject result = JSONObject.parseObject(r);
            // 判断成功
            if (result == null || !"200".equals(result.getString("code"))) {
                updateFail(recordId, retryCount + 1, "返回非200，响应：" + r);
                log.error("回调失败，返回非200，单据号：{}", djbh);
            } else {
                updateSuccess(recordId, retryCount + 1);
                log.info("回调成功，单据号：{}", djbh);
            }

        } catch (Exception e) {
            String errMsg = "调用异常：" + e.getMessage();
            updateFail(recordId, retryCount + 1, errMsg);
            log.error("回调异常，单据号：{}，{}", djbh, errMsg);
        }
    }

    private int parseRetryCount(String retryCount) {
        if (StringUtils.isBlank(retryCount)) {
            return 0;
        }
        try {
            int value = Integer.parseInt(retryCount.trim());
            return Math.max(value, 0);
        } catch (NumberFormatException e) {
            return 0;
        }
    }

    private String configValue(String propKey, String envKey, String defaultValue) {
        String value = System.getProperty(propKey);
        if (StringUtils.isBlank(value)) {
            value = System.getenv(envKey);
        }
        return StringUtils.isBlank(value) ? defaultValue : value.trim();
    }

    /**
     * 更新为成功
     */
    private void updateSuccess(String recordId, int retryCount) {
        DBSql.update("update BO_EU_CALLBACK_RECORD set STATUS='1',RETRY_COUNT=?,ERROR_MSG='成功',UPDATEDATE=sysdate where ID=?",
                new Object[]{String.valueOf(retryCount), recordId});
    }

    /**
     * 更新为失败（重试次数已由抢占步骤递增）
     */
    private void updateFail(String recordId, int retryCount, String errorMsg) {
        if (errorMsg == null) {
            errorMsg = "";
        }
        if (errorMsg.length() >= 1000) {
            errorMsg = errorMsg.substring(0, 1000);
        }
        DBSql.update("update BO_EU_CALLBACK_RECORD set STATUS='2',RETRY_COUNT=?,ERROR_MSG=?,UPDATEDATE=sysdate where ID=?",
                new Object[]{String.valueOf(retryCount), errorMsg, recordId});
    }

}
