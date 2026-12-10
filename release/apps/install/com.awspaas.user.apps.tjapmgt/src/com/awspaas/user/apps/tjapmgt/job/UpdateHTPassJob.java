package com.awspaas.user.apps.tjapmgt.job;

import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;

import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.bpms.util.DBSql;

public class UpdateHTPassJob implements IJob {
	public void execute(JobExecutionContext arg0) throws JobExecutionException {
       DBSql.update("	update  BO_EU_TJHTGLP_SPD  s set   s.OCCURRED_AMT=(SELECT  SUM(b.FKJEHJ)  FROM  BO_EU_TJHTGLS_ZFR b  WHERE s.BINDID=b.BINDID )");
       DBSql.update("	update  BO_EU_TJHTGLP_SPD  s set   s.INVOICE_AMT=(SELECT  SUM(b.BXJEHJ)  FROM  BO_EU_TJHTGLS_ZFR b  WHERE s.BINDID=b.BINDID )");
	}
}