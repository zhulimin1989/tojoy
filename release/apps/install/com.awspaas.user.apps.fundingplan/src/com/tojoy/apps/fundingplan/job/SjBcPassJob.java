package com.tojoy.apps.fundingplan.job;

import java.util.Calendar;
import java.util.List;

import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;
import com.tojoy.apps.fundingplan.util.baseUtil;
import com.tojoy.apps.fundingplan.util.publicBaseUtil;

public class SjBcPassJob implements IJob {
	public void execute(JobExecutionContext arg0) throws JobExecutionException {
		
		

		
		
		//序号补偿事件
		
		String sql="SELECT * from  BO_EU_NDJY_M   WHERE isend='1' ";
		
		
        List<RowMap> dataList = DBSql.getMaps(sql);
        if  (dataList != null && dataList.size() > 0) {
			 for (RowMap rowMap : dataList) {
				 String bindId=rowMap.getString("bindid");
				 baseUtil.hxzxsSumNDDCL(bindId, "BO_EU_NDJY_S","FIVEM");
		        
			 }
        } 
			
				
		 sql="SELECT * from  BO_EU_1769762790931   WHERE isend='1' ";
				
				
		   dataList = DBSql.getMaps(sql);
		        if  (dataList != null && dataList.size() > 0) {
					 for (RowMap rowMap : dataList) {
						 String bindId=rowMap.getString("bindid");
						 baseUtil.hxzxsSumNDDCL(bindId, "BO_EU_NDJYHZ_JT","FIVEM");
				        
					 }
		}
        
        
	
	
        }
	    
}