package com.awspaas.user.apps.tjhtgl.job;

import com.actionsoft.bpms.schedule.IJob;
import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * 原实现为测试代码：硬编码固定收件人、固定测试消息、固定测试流程地址，
 * 且每次调度都会重复发送通知并创建测试通知任务，未更新 isend 标记。
 * 在业务明确可配置的收件人/消息模板/任务定义和 isend 语义前，禁止自动发送。
 */
public class SendMassagePassJob implements IJob {

    private static final Logger log = LoggerFactory.getLogger(SendMassagePassJob.class);

    public SendMassagePassJob() {
    }

    public void execute(JobExecutionContext arg0) throws JobExecutionException {
        log.warn("SendMassagePassJob 已停用：原实现为硬编码测试消息，不执行任何通知发送");
    }
}
