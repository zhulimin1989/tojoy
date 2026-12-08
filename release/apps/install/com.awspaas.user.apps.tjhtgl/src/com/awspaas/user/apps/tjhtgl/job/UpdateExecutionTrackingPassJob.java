package com.awspaas.user.apps.tjhtgl.job;

import java.util.List;

import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;
import com.alipay.sofa.common.profile.StringUtil;

public class UpdateExecutionTrackingPassJob implements IJob {
	public void execute(JobExecutionContext arg0) throws JobExecutionException {
		
        //执行跟踪的补偿事件
		
		String sql="";
		List<RowMap> dataList=null;
		
		//获取需要补偿的合同
		 sql="SELECT NVL( CON_NO ,MA_CON_NO ) AS HTDH,ID,BINDID  from BO_TJ_HTSQJL  where  BINDID in (SELECT ID FROM  WFC_PROCESS WHERE CONTROLSTATE = 'end' or  CONTROLSTATE = 'active'  )";
		System.out.println("获取需要补偿的合同:"+sql);
        dataList = DBSql.getMaps(sql);
        if  (dataList != null && dataList.size() > 0) {
			 for (RowMap rowMap : dataList) {
				 String strHtbh=rowMap.getString("HTDH"); //审批单号
				 String BINDID=rowMap.getString("BINDID");//流程实例Id
                 //已付累计金额
			     String strJehjSql = DBSql.getString("SELECT NVL(SUM(FKJEHJ), 0) AS FKJEHJ FROM (" +
	                        " SELECT SUM( CASE WHEN M.FKTYPE = '1' THEN M.FKJEHJ ELSE ( - 1 * M.FKJEHJ ) END ) AS FKJEHJ" +
	                        " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P" +
	                        " WHERE M.BINDID = P.ID" +
	                        " AND   P.CONTROLSTATE = 'end' AND M.PROCESSDEFID  in ('obj_fd6a8933299e4d4481e7dbd75ed0dadc','obj_6078c19f550143a19e936e40ca95f464')  " +
	                        " AND M.HTDH = '" + strHtbh + "'" +
	                        " GROUP BY M.HTDH" +
	                        " UNION ALL" +
	                        " SELECT SUM( CASE WHEN M.PAYMENT_TYPE = '1' THEN M.TOTAL_PAYMENT ELSE ( - 1 * M.TOTAL_PAYMENT ) END ) AS FKJEHJ" +
	                        " FROM BO_EU_APMGT_DGM M,WFC_PROCESS P" +
	                        " WHERE M.BINDID = P.ID" +
	                        " AND  P.CONTROLSTATE = 'end'  AND M.PROCESSDEFID in ('obj_e51d4f13cde74312abada482104e0c27','obj_865d8b46b8ac483c9c4d7020db7d8e86')" +
	                        " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
	                        " GROUP BY M.CONTRACT_NUMBER )");
	              //冲销总额
				     String cxJehjSql = DBSql.getString("SELECT NVL(SUM(BXJEHJ), 0) AS BXJEHJ FROM (" +
		                        " SELECT SUM( CASE WHEN M.YFTYPE = '1' THEN M.BXJEHJ ELSE ( - 1 * M.BXJEHJ ) END ) AS BXJEHJ" +
		                        " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P" +
		                        " WHERE M.BINDID = P.ID" +
		                        " AND   P.CONTROLSTATE = 'end' AND M.PROCESSDEFID  in ('obj_fd6a8933299e4d4481e7dbd75ed0dadc','obj_6078c19f550143a19e936e40ca95f464')  " +
		                        " AND M.HTDH = '" + strHtbh + "'" +
		                        " GROUP BY M.HTDH" +
		                        " UNION ALL" +
		                        " SELECT SUM( CASE WHEN M.REIMBURSEMENT_TYPE = '1' THEN M.TOTAL_REIMBURSEMENT ELSE ( - 1 * M.TOTAL_REIMBURSEMENT ) END ) AS BXJEHJ" +
		                        " FROM BO_EU_APMGT_DGM M,WFC_PROCESS P" +
		                        " WHERE M.BINDID = P.ID" +
		                        " AND  P.CONTROLSTATE = 'end'  AND M.PROCESSDEFID in ('obj_e51d4f13cde74312abada482104e0c27','obj_865d8b46b8ac483c9c4d7020db7d8e86')" +
		                        " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
		                        " GROUP BY M.CONTRACT_NUMBER )");
			     
			    
			    	 
			     	 System.out.println("UpdateExecutionTrackingPassJob: 历史补偿开始        审批单号（strHtbh）："+strHtbh+"   BINDID："+BINDID);
			    
			    	 if(strJehjSql!=null&&!strJehjSql.equals("null")&&!strJehjSql.isEmpty()){
			    		 
			    		 System.out.println("获取需要补偿的合同UpdateExecutionTrackingPassJob_strJehjSql:"+strJehjSql);
			    	 DBSql.update("update  BO_TJ_HTSQJL  set OCCURRED_AMT='"+strJehjSql+"' where BINDID='"+BINDID+"'");
			    	 //冲销总额
			    	 DBSql.update("update  BO_TJ_HTSQJL  set INVOICE_AMT='"+cxJehjSql+"' where BINDID='"+BINDID+"'");
			    	//已付累计金额
			    	 Double OCCURRED_AMT=Double.parseDouble(strJehjSql);
			    	  //冲销总额
			    	 Double INVOICE_AMT=Double.parseDouble(cxJehjSql);
			    	 //应冲金额
			    	 Double UNINVOICED_AMT=OCCURRED_AMT-INVOICE_AMT;
			    	 DBSql.update("update  BO_TJ_HTSQJL  set YSLJ_AMT='"+UNINVOICED_AMT+"' where BINDID='"+BINDID+"'");
			    	 
                        //资金计划金额
			    	 
			    	 String  CON_AMTSql=DBSql.getString("SELECT NVL(SUM(FK_AMT), 0)  from  BO_TJ_FK_PLAN  where BINDID='"+BINDID+"'");
			    	 Double CON_AMT=Double.parseDouble(StringUtil.isNotEmpty(CON_AMTSql)?CON_AMTSql:"0");
			    	 //可用金额
			    	 Double KYYE=CON_AMT-OCCURRED_AMT;
			    	 DBSql.update("update  BO_TJ_HTSQJL  set KYYE='"+KYYE+"' where BINDID='"+BINDID+"'");
			    	 }else{
			    		 strJehjSql="0";
			    		 System.out.println("获取需要补偿的合同UpdateExecutionTrackingPassJob_strJehjSql:"+strJehjSql);
				    	 DBSql.update("update  BO_TJ_HTSQJL  set OCCURRED_AMT='"+strJehjSql+"' where BINDID='"+BINDID+"'");
				    	 //冲销总额
				    	 DBSql.update("update  BO_TJ_HTSQJL  set INVOICE_AMT='"+cxJehjSql+"' where BINDID='"+BINDID+"'");
				    	//已付累计金额
				    	 Double OCCURRED_AMT=Double.parseDouble(strJehjSql);
				    	  //冲销总额
				    	 Double INVOICE_AMT=Double.parseDouble(cxJehjSql);
				    	 //应冲金额
				    	 Double UNINVOICED_AMT=OCCURRED_AMT-INVOICE_AMT;
				    	 DBSql.update("update  BO_TJ_HTSQJL  set YSLJ_AMT='"+UNINVOICED_AMT+"' where BINDID='"+BINDID+"'");
				    	 
	                        //资金计划金额
				    	 
				    	 String  CON_AMTSql=DBSql.getString("SELECT NVL(SUM(FK_AMT), 0)  from  BO_TJ_FK_PLAN  where BINDID='"+BINDID+"'");
				    	 Double CON_AMT=Double.parseDouble(StringUtil.isNotEmpty(CON_AMTSql)?CON_AMTSql:"0");
				    	 //可用金额
				    	 Double KYYE=CON_AMT-OCCURRED_AMT;
				    	 DBSql.update("update  BO_TJ_HTSQJL  set KYYE='"+KYYE+"' where BINDID='"+BINDID+"'");
			    		 
			    	 }
			    	 
			    	 
			         String ETSql = "SELECT CREATEDATE,FKJEHJ,BXJEHJ,DJBH FROM (" +
		                        " SELECT M.CREATEDATE,M.FKJEHJ,M.BXJEHJ,M.DJBH" +
		                        " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P" +
		                        " WHERE M.BINDID = P.ID" +
		                        " AND   P.CONTROLSTATE = 'end' AND M.PROCESSDEFID  in ('obj_fd6a8933299e4d4481e7dbd75ed0dadc','obj_6078c19f550143a19e936e40ca95f464')  " +
		                        " AND M.HTDH = '" + strHtbh + "'" +
		                        " " +
		                        " UNION ALL" +
		                        " SELECT  M.CREATEDATE,M.TOTAL_PAYMENT AS FKJEHJ,M.TOTAL_REIMBURSEMENT AS BXJEHJ,M.DOCUMENT_NUMBER AS DJBH" +
		                        " FROM BO_EU_APMGT_DGM M,WFC_PROCESS P" +
		                        " WHERE M.BINDID = P.ID" +
		                        " AND  P.CONTROLSTATE = 'end'  AND M.PROCESSDEFID in ('obj_e51d4f13cde74312abada482104e0c27','obj_865d8b46b8ac483c9c4d7020db7d8e86')" +
		                        " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
		                        ")";
			         
			         
			         
			         List<RowMap> dataLists = DBSql.getMaps(ETSql);
			         System.out.println("获取需要补偿的合同UpdateExecutionTrackingPassJob_dataLists:"+dataLists);
			         if  (dataLists != null && dataLists.size() > 0) {
			 			 for (RowMap rowMaps : dataLists) {
			 				   
			 				 System.out.println("获取需要补偿的合同UpdateExecutionTrackingPassJob_DJBH:"+rowMaps.getString("DJBH"));
			 		    	 BO boSjfkjl = new BO();
			 				    String DJBH=rowMaps.getString("DJBH");
			 				    String DJBHSTATE=DBSql.getString("SELECT  COUNT(*)  from  BO_TJ_SJFKJL where DJBH='"+DJBH+"' and BINDID='"+BINDID+"'");
			 				    if(DJBHSTATE.equals("0")){
			
			    	//获取对公付款主表信息
			         boSjfkjl.set("DJBH", rowMaps.getString("DOCUMENT_NUMBER"));
			         boSjfkjl.set("FKJEHJ", rowMaps.getString("TOTAL_PAYMENT"));
			         boSjfkjl.set("BXJEHJ", rowMaps.getString("TOTAL_REIMBURSEMENT"));
			         
			        
			           SDK.getBOAPI().create("BO_TJ_SJFKJL", boSjfkjl, BINDID, "admin");
			         } 
			     }	 				    
			    }  
			 }
		}
        System.out.println("UpdateExecutionTrackingPassJob: 四月份以前旧的流程补偿结束  ");
		
		
		
		//获取需要补偿的合同
		 sql="SELECT  SPDH,ID,BINDID  from BO_EU_TJHTGLP_SPD  where  BINDID in (SELECT ID FROM  WFC_PROCESS WHERE CONTROLSTATE = 'end' or  CONTROLSTATE = 'active'  )";
		System.out.println("获取需要补偿的合同:"+sql);
        dataList = DBSql.getMaps(sql);
        if  (dataList != null && dataList.size() > 0) {
			 for (RowMap rowMap : dataList) {
				 String strHtbh=rowMap.getString("SPDH"); //审批单号
				 String BINDID=rowMap.getString("BINDID");//流程实例Id
                 //已付累计金额
			     String strJehjSql = DBSql.getString("SELECT NVL(SUM(FKJEHJ), 0) AS FKJEHJ FROM (" +
	                        " SELECT SUM( CASE WHEN M.FKTYPE = '1' THEN M.FKJEHJ ELSE ( - 1 * M.FKJEHJ ) END ) AS FKJEHJ" +
	                        " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P" +
	                        " WHERE M.BINDID = P.ID" +
	                        " AND   P.CONTROLSTATE = 'end' AND M.PROCESSDEFID  in ('obj_fd6a8933299e4d4481e7dbd75ed0dadc','obj_6078c19f550143a19e936e40ca95f464')  " +
	                        " AND M.HTDH = '" + strHtbh + "'" +
	                        " GROUP BY M.HTDH" +
	                        " UNION ALL" +
	                        " SELECT SUM( CASE WHEN M.PAYMENT_TYPE = '1' THEN M.TOTAL_PAYMENT ELSE ( - 1 * M.TOTAL_PAYMENT ) END ) AS FKJEHJ" +
	                        " FROM BO_EU_APMGT_DGM M,WFC_PROCESS P" +
	                        " WHERE M.BINDID = P.ID" +
	                        " AND  P.CONTROLSTATE = 'end'  AND M.PROCESSDEFID in ('obj_e51d4f13cde74312abada482104e0c27','obj_865d8b46b8ac483c9c4d7020db7d8e86')" +
	                        " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
	                        " GROUP BY M.CONTRACT_NUMBER )");
	              //冲销总额
				     String cxJehjSql = DBSql.getString("SELECT NVL(SUM(BXJEHJ), 0) AS BXJEHJ FROM (" +
		                        " SELECT SUM( CASE WHEN M.YFTYPE = '1' THEN M.BXJEHJ ELSE ( - 1 * M.BXJEHJ ) END ) AS BXJEHJ" +
		                        " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P" +
		                        " WHERE M.BINDID = P.ID" +
		                        " AND   P.CONTROLSTATE = 'end' AND M.PROCESSDEFID  in ('obj_fd6a8933299e4d4481e7dbd75ed0dadc','obj_6078c19f550143a19e936e40ca95f464')  " +
		                        " AND M.HTDH = '" + strHtbh + "'" +
		                        " GROUP BY M.HTDH" +
		                        " UNION ALL" +
		                        " SELECT SUM( CASE WHEN M.REIMBURSEMENT_TYPE = '1' THEN M.TOTAL_REIMBURSEMENT ELSE ( - 1 * M.TOTAL_REIMBURSEMENT ) END ) AS BXJEHJ" +
		                        " FROM BO_EU_APMGT_DGM M,WFC_PROCESS P" +
		                        " WHERE M.BINDID = P.ID" +
		                        " AND  P.CONTROLSTATE = 'end'  AND M.PROCESSDEFID in ('obj_e51d4f13cde74312abada482104e0c27','obj_865d8b46b8ac483c9c4d7020db7d8e86')" +
		                        " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
		                        " GROUP BY M.CONTRACT_NUMBER )");
			     
			    	 
			    	 System.out.println("UpdateExecutionTrackingPassJob: 补偿开始        审批单号（strHtbh）："+strHtbh+"   BINDID："+BINDID);
			    	
			    	 if(strJehjSql!=null&&!strJehjSql.equals("null")&&!strJehjSql.isEmpty()){
			    		 
			    		 System.out.println("获取需要补偿的合同UpdateExecutionTrackingPassJob_strJehjSql:"+strJehjSql);
			    	 DBSql.update("update  BO_EU_TJHTGLP_SPD  set OCCURRED_AMT='"+strJehjSql+"' where BINDID='"+BINDID+"'");
			    	 //冲销总额
			    	 DBSql.update("update  BO_EU_TJHTGLP_SPD  set INVOICE_AMT='"+cxJehjSql+"' where BINDID='"+BINDID+"'");
			    	 //已付累计金额
			    	 Double OCCURRED_AMT=Double.parseDouble(strJehjSql);
			    	
			    	 //应冲金额
			    	 Double UNINVOICED_AMT=OCCURRED_AMT-OCCURRED_AMT;
			    	 DBSql.update("update  BO_EU_TJHTGLP_SPD  set UNINVOICED_AMT='"+UNINVOICED_AMT+"' where BINDID='"+BINDID+"'");
			    	//资金计划金额
			    	 
			    	 String  CON_AMTSql=DBSql.getString("SELECT ZFPHJ_AMT  from  BO_EU_TJHTGLP_SPD  where BINDID='"+BINDID+"'");
			    	 Double CON_AMT=Double.parseDouble(StringUtil.isNotEmpty(CON_AMTSql)?CON_AMTSql:"0");
			    	 //可用金额
			    	 Double KYYE=CON_AMT-OCCURRED_AMT;
			    	 DBSql.update("update  BO_EU_TJHTGLP_SPD  set KYYE='"+KYYE+"' where BINDID='"+BINDID+"'");
			    	 
			    	 
			         String ETSql = "SELECT CREATEDATE,FKJEHJ,BXJEHJ,DJBH FROM (" +
		                        " SELECT M.CREATEDATE,M.FKJEHJ,M.BXJEHJ,M.DJBH" +
		                        " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P" +
		                        " WHERE M.BINDID = P.ID" +
		                        " AND   P.CONTROLSTATE = 'end' AND M.PROCESSDEFID  in ('obj_fd6a8933299e4d4481e7dbd75ed0dadc','obj_6078c19f550143a19e936e40ca95f464')  " +
		                        " AND M.HTDH = '" + strHtbh + "'" +
		                        " " +
		                        " UNION ALL" +
		                        " SELECT  M.CREATEDATE,M.TOTAL_PAYMENT AS FKJEHJ,M.TOTAL_REIMBURSEMENT AS BXJEHJ,M.DOCUMENT_NUMBER AS DJBH" +
		                        " FROM BO_EU_APMGT_DGM M,WFC_PROCESS P" +
		                        " WHERE M.BINDID = P.ID" +
		                        " AND  P.CONTROLSTATE = 'end'  AND M.PROCESSDEFID in ('obj_e51d4f13cde74312abada482104e0c27','obj_865d8b46b8ac483c9c4d7020db7d8e86')" +
		                        " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
		                        ")";
			         
			         
			         
			         List<RowMap> dataLists = DBSql.getMaps(ETSql);
			         System.out.println("获取需要补偿的合同UpdateExecutionTrackingPassJob_dataLists:"+dataLists);
			         if  (dataLists != null && dataLists.size() > 0) {
			 			 for (RowMap rowMaps : dataLists) {
			 				   
			 				 System.out.println("获取需要补偿的合同UpdateExecutionTrackingPassJob_DJBH:"+rowMaps.getString("DJBH"));
			 				 BO boZfr = new BO();
			 				    String DJBH=rowMaps.getString("DJBH");
			 				    String DJBHSTATE=DBSql.getString("SELECT  COUNT(*)  from  BO_EU_TJHTGLS_ZFR where DJBH='"+DJBH+"' and BINDID='"+BINDID+"'");
			 				    if(DJBHSTATE.equals("0")){
			                    boZfr.set("DJBH", rowMaps.getString("DJBH"));
			                    boZfr.set("FKJEHJ", rowMaps.getString("FKJEHJ"));
			                    boZfr.set("BXJEHJ", rowMaps.getString("BXJEHJ"));
			                    boZfr.set("FK_DATE", rowMaps.getString("CREATEDATE"));
			                    boZfr.set("STATE", "T");
			                    SDK.getBOAPI().create("BO_EU_TJHTGLS_ZFR", boZfr, BINDID, "admin");
			 				    }
			 			    }
			 			 }
			         
			     }else{
			    	 
			    	 strJehjSql="0";
		    		 System.out.println("获取需要补偿的合同UpdateExecutionTrackingPassJob_strJehjSql:"+strJehjSql);
		    	 DBSql.update("update  BO_EU_TJHTGLP_SPD  set OCCURRED_AMT='"+strJehjSql+"' where BINDID='"+BINDID+"'");
		    	 //冲销总额
		    	 DBSql.update("update  BO_EU_TJHTGLP_SPD  set INVOICE_AMT='"+cxJehjSql+"' where BINDID='"+BINDID+"'");
		    	 //已付累计金额
		    	 Double OCCURRED_AMT=Double.parseDouble(strJehjSql);
		    	
		    	 //应冲金额
		    	 Double UNINVOICED_AMT=OCCURRED_AMT-OCCURRED_AMT;
		    	 DBSql.update("update  BO_EU_TJHTGLP_SPD  set UNINVOICED_AMT='"+UNINVOICED_AMT+"' where BINDID='"+BINDID+"'");
		    	//资金计划金额
		    	 
		    	 String  CON_AMTSql=DBSql.getString("SELECT ZFPHJ_AMT  from  BO_EU_TJHTGLP_SPD  where BINDID='"+BINDID+"'");
		    	 Double CON_AMT=Double.parseDouble(StringUtil.isNotEmpty(CON_AMTSql)?CON_AMTSql:"0");
		    	 //可用金额
		    	 Double KYYE=CON_AMT-OCCURRED_AMT;
		    	 DBSql.update("update  BO_EU_TJHTGLP_SPD  set KYYE='"+KYYE+"' where BINDID='"+BINDID+"'");
		    	 
		    	 
		         String ETSql = "SELECT CREATEDATE,FKJEHJ,BXJEHJ,DJBH FROM (" +
	                        " SELECT M.CREATEDATE,M.FKJEHJ,M.BXJEHJ,M.DJBH" +
	                        " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P" +
	                        " WHERE M.BINDID = P.ID" +
	                        " AND   P.CONTROLSTATE = 'end' AND M.PROCESSDEFID  in ('obj_fd6a8933299e4d4481e7dbd75ed0dadc','obj_6078c19f550143a19e936e40ca95f464')  " +
	                        " AND M.HTDH = '" + strHtbh + "'" +
	                        " " +
	                        " UNION ALL" +
	                        " SELECT  M.CREATEDATE,M.TOTAL_PAYMENT AS FKJEHJ,M.TOTAL_REIMBURSEMENT AS BXJEHJ,M.DOCUMENT_NUMBER AS DJBH" +
	                        " FROM BO_EU_APMGT_DGM M,WFC_PROCESS P" +
	                        " WHERE M.BINDID = P.ID" +
	                        " AND  P.CONTROLSTATE = 'end'  AND M.PROCESSDEFID in ('obj_e51d4f13cde74312abada482104e0c27','obj_865d8b46b8ac483c9c4d7020db7d8e86')" +
	                        " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
	                        ")";
		         
		         
		         
		         List<RowMap> dataLists = DBSql.getMaps(ETSql);
		         System.out.println("获取需要补偿的合同UpdateExecutionTrackingPassJob_dataLists:"+dataLists);
		         if  (dataLists != null && dataLists.size() > 0) {
		 			 for (RowMap rowMaps : dataLists) {
		 				   
		 				 System.out.println("获取需要补偿的合同UpdateExecutionTrackingPassJob_DJBH:"+rowMaps.getString("DJBH"));
		 				 BO boZfr = new BO();
		 				    String DJBH=rowMaps.getString("DJBH");
		 				    String DJBHSTATE=DBSql.getString("SELECT  COUNT(*)  from  BO_EU_TJHTGLS_ZFR where DJBH='"+DJBH+"' and BINDID='"+BINDID+"'");
		 				    if(DJBHSTATE.equals("0")){
		                    boZfr.set("DJBH", rowMaps.getString("DJBH"));
		                    boZfr.set("FKJEHJ", rowMaps.getString("FKJEHJ"));
		                    boZfr.set("BXJEHJ", rowMaps.getString("BXJEHJ"));
		                    boZfr.set("FK_DATE", rowMaps.getString("CREATEDATE"));
		                    boZfr.set("STATE", "T");
		                    SDK.getBOAPI().create("BO_EU_TJHTGLS_ZFR", boZfr, BINDID, "admin");
		 				    }
		 			    }
		 			 }
		         
		     
			     }
			 }
		}
        System.out.println("UpdateExecutionTrackingPassJob: 四月份开始新的流程补偿结束  ");
	}
}