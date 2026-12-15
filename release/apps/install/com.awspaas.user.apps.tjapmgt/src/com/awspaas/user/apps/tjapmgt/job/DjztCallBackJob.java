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

    @Override
    public void execute(JobExecutionContext jobExecutionContext) throws JobExecutionException {
        log.info("===== DjztCallBackJob 旅途管家单据状态回调通知定时任务开始执行 =====");

        try {
            // 1. 查询需要重试的回调记录：待发送 或 失败且未超过最大重试次数

            String sql = "select * from BO_EU_CALLBACK_RECORD where nvl(STATUS,'0')<>'1'";

            List<RowMap> recordList = DBSql.getMaps(sql, new Object[0]);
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
                    log.error("单条回调处理异常，跳过：ID={}，错误：{}", record.getString("DJBH"), e.getMessage());
                    e.printStackTrace();
                }
            }

        } catch (Exception e) {
            log.error("回调定时任务执行失败：{}", e.getMessage());
            e.printStackTrace();
            throw new JobExecutionException(e);
        }
        log.info("===== ===== DjztCallBackJob旅途管家单据状态回调通知定时任务执行完毕 =====");
    }

    /**
     * 执行单条回调
     */
    private void executeSingleCallback(RowMap record) {
        String callbackUrl = record.getString("CALLBACK_URL");
        String djbh = record.getString("DJBH");
        int retryCount = Integer.parseInt(record.getString("RETRY_COUNT"));

        if (StringUtils.isBlank(callbackUrl)) {
            updateFail(record, "回调地址为空");
            return;
        }

        String apiMethod = "BpmSyncApi.callback";
        String accessKey = "LTGJ";
        String secret = "xR07DhKH9sP2k7aGz8mQ5wE1rT6yU";

        Map<String, Object> args = new HashMap<>();
        args.put("djbh", djbh);
        args.put("djzt", "1");
        args.put("businessExtraParam", record.getString("BUSINESSEXTRAPARAM"));

        try {
            log.info("开始发送回调，单据号：{}，重试次数：{}", djbh, retryCount);

            OpenApiClient client = new OpenApiClient(callbackUrl, accessKey, secret);
            String r = client.exec(apiMethod, args, String.class);
            JSONObject result = JSONObject.parseObject(r);
            // 判断成功
            if (!"200".equals(result.getString("code"))) {
                updateFail(record, "返回非200，响应：" + result);
                log.error("回调失败，返回非200，单据号：{}", djbh);
            } else {
                updateSuccess(record);
                log.info("回调成功，单据号：{}", djbh);
            }

        } catch (Exception e) {
            String errMsg = "调用异常：" + e.getMessage();
            updateFail(record, errMsg);
            log.error("回调异常，单据号：{}，{}", djbh, errMsg);
            e.printStackTrace();
        }
    }

    /**
     * 更新为成功
     */
    private void updateSuccess(RowMap record) {
        String updateSql = "update BO_EU_CALLBACK_RECORD set STATUS='1',ERROR_MSG='成功',UPDATEDATE=sysdate  where djbh='" + record.getString("DJBH") + "'";
        DBSql.update(updateSql);
    }

    /**
     * 更新为失败（重试次数+1）
     */
    private void updateFail(RowMap record, String errorMsg) {
        if (errorMsg.length() >= 1000) {
            errorMsg = errorMsg.substring(0, 1000);
        }
        int newRetryCount = Integer.parseInt(record.getString("RETRY_COUNT") == null ? "0" : record.getString("RETRY_COUNT")) + 1;
        String updateSql = "update BO_EU_CALLBACK_RECORD set STATUS='2',RETRY_COUNT='" + newRetryCount + "',ERROR_MSG='" + errorMsg + "' ,UPDATEDATE=sysdate where djbh='" + record.getString("DJBH") + "'";
        DBSql.update(updateSql);
    }

}
