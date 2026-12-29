package com.awspaas.user.apps.tjhtgl.job;

import com.actionsoft.bpms.schedule.IJob;
import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * 未完成的占位补偿任务：原实现全表查询 OWNERSHIP IS NULL 后丢弃 JBRBMNM/BINDID，没有任何更新逻辑，且未注册调度器。
 * OWNERSHIP 的补齐已由合同流程结束后的事件 htlsTaskAfterComplete 按当前流程实例处理。
 */
public class UpdateHTHPassJob implements IJob {

    private static final Logger log = LoggerFactory.getLogger(UpdateHTHPassJob.class);

    public UpdateHTHPassJob() {
    }

    //审批单号补偿事件
    public void execute(JobExecutionContext arg0) throws JobExecutionException {
        log.warn("UpdateHTHPassJob 为未实现的占位任务，未执行任何操作");
    }
}
