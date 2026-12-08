package com.tojoy.apps.fundingplan.job;

import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;

import com.actionsoft.bpms.schedule.IJob;
import com.tojoy.apps.fundingplan.util.baseUtil;

public class SumJtYwxProcessPassJob implements IJob {
	public void execute(JobExecutionContext arg0) throws JobExecutionException   {
		
	 
	    baseUtil.sumJt();
	
	}
	
	
}