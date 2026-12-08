package com.awspaas.user.apps.tjhtgl.job;

import java.util.List;

import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;

import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;

public class EndTHEPassJob implements IJob {
	public void execute(JobExecutionContext arg0) throws JobExecutionException {
		
     //流程补偿事件
		
		String sql="SELECT *  from  BO_EU_APMGT_DGM  WHERE PAYMENT_DATE is not null  AND  ISEND='0'  AND BINDID NOT in  (SELECT  PROCESSINSTID from WFC_TASK  where  TASKSTATE='1'  )";
		System.out.println("获取需要补偿的审批单:"+sql);
        List<RowMap> dataList = DBSql.getMaps(sql);
        if  (dataList != null && dataList.size() > 0) {
			 for (RowMap rowMap : dataList) {
				 String BINDID=rowMap.getString("BINDID");
				 
			 }
		}
	}
}