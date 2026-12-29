package com.tojoy.apps.fygl.job;

import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;

import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.sdk.local.api.LogAPI;
import com.tojoy.apps.fygl.plzd.JobLockBusyException;
import com.tojoy.apps.fygl.plzd.SdkPlzdGateway;
import com.tojoy.apps.fygl.plzd.ZftzService;

public class sumFYCXData implements IJob {
	public String getDescription() {
		return "费用查询";
	}

	public String getProvider() {
		return "梁雪冬";
	}

	public String getVersion() {
		return "1.0";
	}

	@Override
	public void execute(JobExecutionContext arg0) throws JobExecutionException {
		try {
			// 与手动同步共用同一套计算与重建逻辑（锁在写入事务内）
			new ZftzService(new SdkPlzdGateway()).rebuildFycx();
		} catch (JobLockBusyException ex) {
			LogAPI.getLogger(this.getClass()).warn("费用查询台账正在同步，跳过本次执行");
		} catch (RuntimeException ex) {
			throw new JobExecutionException("汇总费用查询台账失败: " + ex.getMessage(), ex);
		}
	}

}
