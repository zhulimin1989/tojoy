package com.awspaas.user.apps.tjhtgl.job;

import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.sdk.local.SDK;

public class JBDAtaToNewPassJob implements IJob {
	public void execute(JobExecutionContext arg0) throws JobExecutionException {
		
         //替换经办人数据迁移
		
		 BO boTjhtgl = SDK.getBOAPI().query("VIEW_EU_TJHTGLP_SPD").detail();
		 SDK.getBOAPI().query("BO_EU_TJHTGLP_SPD").bindId("").copyTo("", "");

			    
	}
}