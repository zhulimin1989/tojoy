package com.tojoy.apps.fundingplan.job;

import java.util.List;

import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;

import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.bpms.util.DBSql;

public class AddRolePassJob implements IJob {
	public void execute(JobExecutionContext arg0) throws JobExecutionException {
		
		

		
		
		//序号补偿事件
		
		String sql="SELECT * from  BO_EU_TBMBMX   WHERE BINDID ='ebd48ec8-b114-443b-9597-41b6b1d4b1a0'";
		
		
		System.out.println("指标名称:"+sql);
        List<RowMap> dataList = DBSql.getMaps(sql);
        if  (dataList != null && dataList.size() > 0) {
			 for (RowMap rowMap : dataList) {
				 String XH=rowMap.getString("XH");
				 String BM=rowMap.getString("BM");
				 
				 DBSql.update("update   BO_EU_YWXTB_Z    SET XH='"+XH+"'  where BM='"+BM+"' ");
				 DBSql.update("update   BO_EU_JTTB_Z    SET XH='"+XH+"'  where BM='"+BM+"' ");
			 }
		}
	}
}