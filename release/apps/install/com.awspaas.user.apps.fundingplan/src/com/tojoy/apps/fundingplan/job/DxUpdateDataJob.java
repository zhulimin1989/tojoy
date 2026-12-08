package com.tojoy.apps.fundingplan.job;

import java.util.List;

import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;

import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.bpms.util.DBSql;
import com.tojoy.apps.fundingplan.util.baseUtil;

public class DxUpdateDataJob implements IJob {
	public void execute(JobExecutionContext arg0) throws JobExecutionException {
		
	     String  dictSql = "select * from BO_EU_YSDXD_M";
	     List<RowMap>  dictRowMaps = DBSql.getMaps(dictSql);
	      if  (dictRowMaps != null && dictRowMaps.size() > 0) {
	    	  for (RowMap boData : dictRowMaps) {
	    		
	    		  String BINDID = boData.getString("BINDID");
	    		  
	    		  baseUtil.dxSum(BINDID);
	    	  }
	      }
     
    }
    

	
	
}