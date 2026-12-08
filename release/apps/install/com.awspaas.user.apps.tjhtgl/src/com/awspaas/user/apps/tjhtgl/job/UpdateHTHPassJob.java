package com.awspaas.user.apps.tjhtgl.job;

import java.util.List;

import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;

import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.bpms.util.DBSql;

public class UpdateHTHPassJob implements IJob {
	public void execute(JobExecutionContext arg0) throws JobExecutionException {
		
     //审批单号补偿事件
		//获取需要补偿的合同
		String sql="SELECT * from BO_EU_TJHTGLP_SPD where OWNERSHIP is null";
		System.out.println("获取需要补偿的合同:"+sql);
        List<RowMap> dataList = DBSql.getMaps(sql);
        if  (dataList != null && dataList.size() > 0) {
			 for (RowMap rowMap : dataList) {
				 String JBRBMNM=rowMap.getString("JBRBMNM");
				 String BINDID=rowMap.getString("BINDID");
                 
			      

			    
			 }
		}
	}
}