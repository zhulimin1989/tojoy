package com.awspaas.user.apps.tjhtgl.job;

import java.util.List;

import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;

import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.bpms.util.DBSql;

public class JBDateToHKPassJob implements IJob {
	public void execute(JobExecutionContext arg0) throws JobExecutionException {
		
     //流程补偿事件
		
		String sql="SELECT DJBH,FKJEHJ  from  BO_EU_TJHTGLS_ZFR  WHERE DJBH in  (SELECT  DOCUMENT_NUMBER from BO_EU_APMGT_DGM  where  PAYMENT_TYPE='2'  )  and FKJEHJ>0";
		System.out.println("获取需要补偿的审批单:"+sql);
        List<RowMap> dataList = DBSql.getMaps(sql);
        if  (dataList != null && dataList.size() > 0) {
			 for (RowMap rowMap : dataList) {
				 String DJBH=rowMap.getString("DJBH");
				 String FKJEHJ=rowMap.getString("FKJEHJ");
				 DBSql.update("update  BO_EU_TJHTGLS_ZFR  set  FKJEHJ='-"+FKJEHJ+"'  where  DJBH='"+DJBH+"'");
				 
			 }
		}
	}
}