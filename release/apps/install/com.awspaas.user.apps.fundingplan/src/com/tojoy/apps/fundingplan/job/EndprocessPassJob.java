package com.tojoy.apps.fundingplan.job;

import java.util.List;

import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;

import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;

public class EndprocessPassJob implements IJob {
	public void execute(JobExecutionContext arg0) throws JobExecutionException {
		
     //流程补偿事件
		
//		String sql="SELECT s.id from  WFC_PROCESS s,WFC_TASK ck  WHERE s.ID=ck.PROCESSINSTID   AND ck.PROCESSGROUPID in ('obj_02366318e012405bab67e27d997f71fe','obj_eac59c8f7cf24adea90c3261f67fc900','obj_252e7bdab9274165bf770e05fffc01fb','obj_1f0adb20bcb44297a179bf023e64fb00','obj_3c42a436b5f44a28b05d6cf5ac8df81c')  AND s.CONTROLSTATE='active'  ";
//		
//		
//		System.out.println("获取需要终止的审批单:"+sql);
//        List<RowMap> dataList = DBSql.getMaps(sql);
//        if  (dataList != null && dataList.size() > 0) {
//			 for (RowMap rowMap : dataList) {
//				 String processInstId=rowMap.getString("id");
//				 String odg=DBSql.getString("select  count(*)  from  BO_TJ_YC_FKBX_M where bindid='"+processInstId+"' and DJBH in (select SPDH  from  BO_EU_NOEND_PROCESS)");
//				 String  dg=DBSql.getString("select  count(*)  from  BO_EU_APMGT_DGM where bindid='"+processInstId+"' and DOCUMENT_NUMBER in (select SPDH  from  BO_EU_NOEND_PROCESS)");
//				 String  yg=DBSql.getString("select  count(*)  from  BO_EU_APMGT_YGM where bindid='"+processInstId+"' and DOCUMENT_NUMBER in (select SPDH  from  BO_EU_NOEND_PROCESS)");
//				 if(odg.equals("0")&&dg.equals("0")&&yg.equals("0")){
//					 try {
//						 SDK.getProcessAPI().cancelById(processInstId, "admin");
//					} catch (Exception e) {
//						// TODO: handle exception
//						System.out.println("EndprocessPassJob_processInstId:"+processInstId);
//					}
//				 
//				 }
//				 
//			 }
//		}
	}
}