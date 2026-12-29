package com.awspaas.user.apps.tjhtgl.job;

import com.actionsoft.bpms.schedule.IJob;
import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * 未完成的占位补偿任务：原实现仅查询后丢弃结果，没有可确认的业务处理逻辑，且未注册调度器。
 * 保留为空实现，避免误注册后产生无效全表扫描或误更新。
 */
public class EndTHEPassJob implements IJob {

    private static final Logger log = LoggerFactory.getLogger(EndTHEPassJob.class);

    public EndTHEPassJob() {
    }

    public void execute(JobExecutionContext arg0) throws JobExecutionException {
        log.warn("EndTHEPassJob 为未实现的占位任务，未执行任何操作");
    }
}
