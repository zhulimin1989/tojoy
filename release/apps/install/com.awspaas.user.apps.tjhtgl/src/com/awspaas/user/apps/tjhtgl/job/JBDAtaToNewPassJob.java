package com.awspaas.user.apps.tjhtgl.job;

import com.actionsoft.bpms.schedule.IJob;
import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * 未完成的占位数据迁移任务：原实现调用 bindId("").copyTo("", "") 属于危险的空参数占位调用，且未注册调度器。
 * 在数据迁移范围、源/目标模型和幂等策略确认前不执行任何操作。
 */
public class JBDAtaToNewPassJob implements IJob {

    private static final Logger log = LoggerFactory.getLogger(JBDAtaToNewPassJob.class);

    public JBDAtaToNewPassJob() {
    }

    public void execute(JobExecutionContext arg0) throws JobExecutionException {
        log.warn("JBDAtaToNewPassJob 为未实现的占位数据迁移任务，未执行任何操作");
    }
}
