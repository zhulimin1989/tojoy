package com.tojoy.apps.fundingplan.job;

import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;

import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;
import com.tojoy.apps.fundingplan.util.JobMarkUtil;
import com.tojoy.apps.fundingplan.util.baseUtil;

public class SumYwxProcessPassJob implements IJob {
	public void execute(JobExecutionContext arg0) throws JobExecutionException   {
		
	    SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM");
	    Date date = new Date();
	    String  SSYF=sdf.format(date);
	    System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:"+"旧对公业务线回写补偿开始");
	    //旧对公业务线回写补偿
	    String oldDg="select  * from  BO_TJ_YC_FKBX_M  where  isend='1'  AND TO_CHAR(UPDATEDATE,'YYYY-MM') = TO_CHAR(SYSDATE,'YYYY-MM')	 AND JBRBM  NOT  LIKE '%通航城市%'  and JBRBM  NOT  LIKE '%企服总部%' ";
	    List<RowMap> dataList = DBSql.getMaps(oldDg);
	    //准备回写执行数
	    if  (dataList != null && dataList.size() > 0) {
			 for (RowMap rowMap : dataList) {
				 String processInstId=rowMap.getString("BINDID");
				 if (JobMarkUtil.isProcessed("SumYwxProcessPassJob", processInstId, SSYF)) {
					 continue;
				 }
		//遍历付款
	    BO  boFkbhxM = SDK.getBOAPI().getByProcess("BO_TJ_YC_FKBX_M", processInstId);
	    //业务线
	    String REIMBURSEMENT_TYPE=boFkbhxM.getString("FKTYPE");
	    String zf="+";
	    if("1".equals(REIMBURSEMENT_TYPE)){
	    	zf="+";
	    }else{
	    	zf="-";
	    }
	    String  BINDID =processInstId;
	    String  bindid=DBSql.getString("select  bindid from  BO_EU_YWXTB_M where TBZX='人力资源中心' and SSYF='"+SSYF+"' and isend='1' ");
	    if (bindid == null || bindid.isEmpty()) {
	        continue;
	    }
		String sql="SELECT * from  BO_TJ_YC_FK_S   WHERE BINDID ='"+BINDID+"' and ( XJLMXXM in (select ZBMC  from   BO_EU_TBMBMX)   or   XJLMXXM = '内部结算款' ) ";
	    List<RowMap> dataList1 = DBSql.getMaps(sql);
	    String  YF=baseUtil.mounthP();
	    if  (dataList1 != null && dataList1.size() > 0) {
			 for (RowMap rowMap1 : dataList1) {
				 //明细金额
				 String DETAILED_AMOUNT=baseUtil.normalizeNumber(rowMap1.getString("FKMXJE"));
				 //指标名称
				 String zbmc=rowMap1.getString("XJLMXXM");
				 DBSql.update("update   BO_EU_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where ZBMC='"+zbmc+"' and bindid='"+bindid+"'  and  BM like '2.2%'");
			 }
		}
	     JobMarkUtil.markProcessed("SumYwxProcessPassJob", processInstId, SSYF);
	     try {
			baseUtil.saveAfterZXHX(bindid,"BO_EU_YWXTB_Z");
		} catch (Exception e) {
			// TODO Auto-generated catch block
			System.out.println("SumYwxProcessPassJob_Exception:"+e.getMessage());
		} 
		
	}
			   System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:"+"旧对公业务线回写补偿结束");	
//			   
//			   System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:"+"对公业务线回写补偿开始");
//			 
//			   //对公业务线回写补偿
//			    String dDg="select  * from  BO_EU_APMGT_DGM  where  YWX is not null and bindid in (SELECT ID from  WFC_PROCESS where  CONTROLSTATE='end') ";
//			    dataList = DBSql.getMaps(dDg);
//			 
//			    //准备回写执行数
//			    if  (dataList != null && dataList.size() > 0) {
//					 for (RowMap rowMap : dataList) {
//						 String processInstId=rowMap.getString("BINDID");
//				//遍历付款
//			    BO  boFkbhxM = SDK.getBOAPI().getByProcess("BO_EU_APMGT_DGM", processInstId);
//			    //业务线
//			    String YWX=boFkbhxM.getString("YWX");
//			    String REIMBURSEMENT_TYPE=boFkbhxM.getString("PAYMENT_TYPE");
//			    String zf="+";
//			    String bm="";
//			    if(REIMBURSEMENT_TYPE.equals("1")){
//			    	zf="+";
//			    	bm="2.2%";
//			    }else{
//			    	bm="2.1%";
//			    	zf="-";
//			    }
//			    String  BINDID =processInstId;
//			    String  bindid=DBSql.getString("select  bindid from  BO_EU_YWXTB_M where TBZX='"+YWX+"' and SSYF='"+SSYF+"' and isend='1' ");
//				String sql="SELECT * from  BO_EU_APMGT_DGPD   WHERE BINDID ='"+BINDID+"' and BUSINESS_TYPE in (select ZBMC  from   BO_EU_TBMBMX)  or   BUSINESS_TYPE = '内部结算款'  ";
//			    List<RowMap> dataList1 = DBSql.getMaps(sql);
//			    
//			    String  YF=baseUtil.mounthP();
//			    if  (dataList1 != null && dataList1.size() > 0) {
//					 for (RowMap rowMap1 : dataList1) {
//						 //收款
//						 String PAYEE_PK=rowMap1.getString("PAYEE_PK");
//						 //付款
//						 String PAYMENT_UNIT_PK=rowMap1.getString("PAYMENT_UNIT_PK");
//						 
//						 String BUSINESS_TYPE_PK=rowMap1.getString("BUSINESS_TYPE_PK");
//						 //明细金额
//						 String DETAILED_AMOUNT=rowMap1.getString("DETAILED_AMOUNT");
//						 
//						 
//						 String  SK_UNIFIED_CD=DBSql.getString("select id from ORGDEPARTMENT where  DEPARTMENTNAME=(select JTNM  from  BO_TJ_TJFRDW_DA  where UNIFIED_CD='"+PAYEE_PK+"'  and JTNM is not null  and  CLOSED='0') and parentdepartmentid <>'0'");
//						 String  FK_UNIFIED_CD=DBSql.getString("select id from ORGDEPARTMENT where  DEPARTMENTNAME=(select JTNM  from  BO_TJ_TJFRDW_DA  where UNIFIED_CD='"+PAYMENT_UNIT_PK+"'  and JTNM is not null  and  CLOSED='0') and parentdepartmentid <>'0'");
//					     
//						 
//						 //指标名称
//						 String zbmc=rowMap1.getString("BUSINESS_TYPE");
//						  
//						 //内部结算款   内部借款
//						 if(BUSINESS_TYPE_PK.equals("SZ250102")||BUSINESS_TYPE_PK.equals("SZ250101")||zbmc.equals("内部借款")){
//							 
//							 String SKZBMC="";
//							 
//							 if(BUSINESS_TYPE_PK.equals("SZ250102")){
//								 SKZBMC="内部结算到款";
//							 }else{
//								 SKZBMC="内部利息收入";
//							 }
//							 String FKZBMC="";
//							 if(BUSINESS_TYPE_PK.equals("SZ250102")){
//								 FKZBMC="内部结算支出";
//							 }else{
//								 FKZBMC="内部利息支出";
//							 }
//							 if(zbmc.equals("内部借款")){
//								 SKZBMC="2.1.5.1";
//								 FKZBMC="2.2.4.1";
//							 }
//							 
//							 String  sk_ywx="";
//							 String  fk_ywx="";
//							
//							 if(!SK_UNIFIED_CD.equals("bee10ab8-80c2-41d1-b1de-e2f2fdfbfebb")&&!SK_UNIFIED_CD.equals("7e004371-dbf1-4129-a685-140d50924720")){
//								 //天九总部
//								 if(SK_UNIFIED_CD.equals("d07454c6-2f05-4e53-ba3b-9f7f88e25d2e")){
//									 sk_ywx="财务管理中心";
//								 }else if(SK_UNIFIED_CD.equals("716ce3c2-a37c-432d-8de6-872220aed5da")){
//									 sk_ywx="康老板集团事务";
//								 }else if(SK_UNIFIED_CD.equals("3c53bcc2-4821-44bb-8573-8e637dbad404")){
//									 sk_ywx="康旅集团事务";
//								 }else if(SK_UNIFIED_CD.equals("e8a64bb4-4922-4016-92cc-87aa51f4e554")){
//									 sk_ywx="锦上集团事务";
//								 }else if(SK_UNIFIED_CD.equals("0f4276d2-c490-4fd0-9146-f3b0311fc98e")){
//									 sk_ywx="数科集团事务";
//								 }
//								 String skbid=DBSql.getString("select  bindid from  BO_EU_YWXTB_M where TBZX='"+sk_ywx+"' and SSYF='"+SSYF+"' and LCZT='1' ");
//								 if(zbmc.equals("内部借款")){
//								     DBSql.update("update  BO_EU_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+skbid+"' and BM='"+SKZBMC+"'");	 
//									 }else{
//									 DBSql.update("update  BO_EU_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+skbid+"' and ZBMC='"+SKZBMC+"'");
//									 }
//								 try {
//									baseUtil.saveAfterZXHX(skbid);
//								} catch (Exception e) {
//									// TODO Auto-generated catch block
//									System.out.println("SumYwxProcessPassJob_Exception:"+e.getMessage());
//								} 
//								 
//							 }
//							 if(!FK_UNIFIED_CD.equals("bee10ab8-80c2-41d1-b1de-e2f2fdfbfebb")&&!FK_UNIFIED_CD.equals("7e004371-dbf1-4129-a685-140d50924720")){
//								 
//								 //天九总部
//								 if(SK_UNIFIED_CD.equals("d07454c6-2f05-4e53-ba3b-9f7f88e25d2e")){
//									 fk_ywx="财务管理中心";
//								 }else if(SK_UNIFIED_CD.equals("716ce3c2-a37c-432d-8de6-872220aed5da")){
//									 fk_ywx="康老板集团事务";
//								 }else if(SK_UNIFIED_CD.equals("3c53bcc2-4821-44bb-8573-8e637dbad404")){
//									 fk_ywx="康旅集团事务";
//								 }else if(SK_UNIFIED_CD.equals("e8a64bb4-4922-4016-92cc-87aa51f4e554")){
//									 fk_ywx="锦上集团事务";
//								 }else if(SK_UNIFIED_CD.equals("0f4276d2-c490-4fd0-9146-f3b0311fc98e")){
//									 fk_ywx="数科集团事务";
//								 }else if(SK_UNIFIED_CD.equals("bee10ab8-80c2-41d1-b1de-e2f2fdfbfebb")){
//									 fk_ywx="通航集团事务";
//								 }
//								 String fkbid=DBSql.getString("select  bindid from  BO_EU_YWXTB_M where TBZX='"+fk_ywx+"' and SSYF='"+SSYF+"' and LCZT='1' ");
//								 if(zbmc.equals("内部借款")){
//							     DBSql.update("update  BO_EU_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+fkbid+"' and BM='"+FKZBMC+"'");	 
//								 }else{
//								 DBSql.update("update  BO_EU_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+fkbid+"' and ZBMC='"+FKZBMC+"'");
//								 }
////								 String jtbid=DBSql.getString("select bindid from  BO_EU_JTTB_M where SSJT='"+SK_UNIFIED_CD+"' and SSYF='"+SSYF+"' and LCZT='1' ");
////								 DBSql.update("update  BO_EU_JTTB_Z  set  "+YF+"='"+YF+"+"+DETAILED_AMOUNT+"'   where bindid='"+jtbid+"' and ZBMC='"+FKZBMC+"'");
//								 try {
//									baseUtil.saveAfterZXHX(fkbid);
//								} catch (Exception e) {
//									// TODO Auto-generated catch block
//									System.out.println("SumYwxProcessPassJob_Exception:"+e.getMessage());
//								} 
//								 
//							 }
//						 
//						 }else{
//							 
//							 
//						 String  zb=DBSql.getString("select count(*) from  BO_EU_TBMBMX  where  ZBMC='"+zbmc+"' and BM like '2.%'"); 
//						 String  updateSql="";
//						 if(!zb.equals("0")){
//							 
//					       updateSql="update   BO_EU_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+" where ZBMC='"+zbmc+"' and bindid='"+bindid+"' and  BM like '"+bm+"'";
//						 }else{
//						   updateSql="update   BO_EU_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+" where ZBMC='"+zbmc+"' and bindid='"+bindid+"'";
//						 }
//						 System.out.println(updateSql);
//						 DBSql.update(updateSql);
//						 
//						 try {
//								baseUtil.saveAfterZXHX(bindid);
//							} catch (Exception e) {
//								// TODO Auto-generated catch block
//								System.out.println("SumYwxProcessPassJob_Exception:"+e.getMessage());
//							} 
//						 }
//					 }
//				}
//			    
//				
//			}
//					 System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:"+"对公业务线回写补偿结束"); 
//					 System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:"+"员工业务线回写补偿开始"); 
//			 
//					   //员工业务线回写补偿
//					    String Yg="select  * from  BO_EU_APMGT_YGM  where  YWX is not null and bindid in (SELECT ID from  WFC_PROCESS where  CONTROLSTATE='end') ";
//					    dataList = DBSql.getMaps(Yg);
//					 
//					    //准备回写执行数
//					    if  (dataList != null && dataList.size() > 0) {
//							 for (RowMap rowMap : dataList) {
//								 String processInstId=rowMap.getString("BINDID");
//						//遍历付款
//					    BO  boFkbhxM = SDK.getBOAPI().getByProcess("BO_EU_APMGT_YGM", processInstId);
//					    //业务线
//					    String YWX=boFkbhxM.getString("YWX");
//					    String REIMBURSEMENT_TYPE=boFkbhxM.getString("PAYMENT_TYPE");
//					    String zf="+";
//					    String bm="";
//					    if(REIMBURSEMENT_TYPE.equals("1")){
//					    	zf="+";
//					    	bm="2.2%";
//					    }else{
//					    	bm="2.1%";
//					    	zf="-";
//					    }
//					    String  BINDID =processInstId;
//					    String  bindid=DBSql.getString("select  bindid from  BO_EU_YWXTB_M where TBZX='"+YWX+"' and SSYF='"+SSYF+"' and isend='1' ");
//						String sql="SELECT * from  BO_EU_APMGT_YGPD   WHERE BINDID ='"+BINDID+"' and BUSINESS_TYPE in (select ZBMC  from   BO_EU_TBMBMX)  or   BUSINESS_TYPE = '内部结算款' ";
//					    List<RowMap> dataList1 = DBSql.getMaps(sql);
//					    String  YF=baseUtil.mounthP();
//					    if  (dataList1 != null && dataList1.size() > 0) {
//							 for (RowMap rowMap1 : dataList1) {
//								 String BUSINESS_TYPE_PK=rowMap1.getString("BUSINESS_TYPE_PK");
//								 //明细金额
//								 String DETAILED_AMOUNT=rowMap1.getString("DETAILED_AMOUNT");
//								 //指标名称
//								 String zbmc=rowMap1.getString("BUSINESS_TYPE");
//								 //内部结算款   内部借款
//								 if(BUSINESS_TYPE_PK.equals("SZ250102")||BUSINESS_TYPE_PK.equals("SZ250101")||zbmc.equals("内部借款")){
//									 
//									 String SKZBMC="";
//									 if(BUSINESS_TYPE_PK.equals("SZ250102")){
//										 SKZBMC="内部结算到款";
//									 }else{
//										 SKZBMC="内部利息收入";
//									 }
//									 String FKZBMC="";
//									 if(BUSINESS_TYPE_PK.equals("SZ250102")){
//										 FKZBMC="内部结算支出";
//									 }else{
//										 FKZBMC="内部利息支出";
//									 }
//									 if(zbmc.equals("内部借款")){
//										 SKZBMC="2.1.5.1";
//										 FKZBMC="2.2.4.1";
//									 }
//									 //收款
//									 String PAYEE_PK=rowMap1.getString("PAYEE_PK");
//									 //付款
//									 String PAYMENT_UNIT_PK=rowMap1.getString("PAYMENT_UNIT_PK");
//									 
//									 String  SK_UNIFIED_CD=DBSql.getString("select id from ORGDEPARTMENT where  DEPARTMENTNAME=(select JTNM  from  BO_TJ_TJFRDW_DA  where UNIFIED_CD='"+PAYEE_PK+"'  and JTNM is not null  and  CLOSED='0') and parentdepartmentid <>'0'");
//									 String  FK_UNIFIED_CD=DBSql.getString("select id from ORGDEPARTMENT where  DEPARTMENTNAME=(select JTNM  from  BO_TJ_TJFRDW_DA  where UNIFIED_CD='"+PAYMENT_UNIT_PK+"'  and JTNM is not null  and  CLOSED='0') and parentdepartmentid <>'0'");
//								     
//									 String  sk_ywx="";
//									 String  fk_ywx="";
//									
//									 if(!SK_UNIFIED_CD.equals("bee10ab8-80c2-41d1-b1de-e2f2fdfbfebb")&&!SK_UNIFIED_CD.equals("7e004371-dbf1-4129-a685-140d50924720")){
//										 //天九总部
//										 if(SK_UNIFIED_CD.equals("d07454c6-2f05-4e53-ba3b-9f7f88e25d2e")){
//											 sk_ywx="财务管理中心";
//										 }else if(SK_UNIFIED_CD.equals("716ce3c2-a37c-432d-8de6-872220aed5da")){
//											 sk_ywx="康老板集团事务";
//										 }else if(SK_UNIFIED_CD.equals("3c53bcc2-4821-44bb-8573-8e637dbad404")){
//											 sk_ywx="康旅集团事务";
//										 }else if(SK_UNIFIED_CD.equals("e8a64bb4-4922-4016-92cc-87aa51f4e554")){
//											 sk_ywx="锦上集团事务";
//										 }else if(SK_UNIFIED_CD.equals("0f4276d2-c490-4fd0-9146-f3b0311fc98e")){
//											 sk_ywx="数科集团事务";
//										 }
//										 String skbid=DBSql.getString("select  bindid from  BO_EU_YWXTB_M where TBZX='"+sk_ywx+"' and SSYF='"+SSYF+"' and LCZT='1' ");
//										 if(zbmc.equals("内部借款")){
//											 System.out.println("Open Declaration com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob_内部借款:"+"update  BO_EU_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+skbid+"' and BM='"+SKZBMC+"'");
//										     DBSql.update("update  BO_EU_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+skbid+"' and BM='"+SKZBMC+"'");	 
//											 }else{
//											 DBSql.update("update  BO_EU_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+skbid+"' and ZBMC='"+SKZBMC+"'");
//											 }
//										 try {
//											baseUtil.saveAfterZXHX(skbid);
//										} catch (Exception e) {
//											// TODO Auto-generated catch block
//											System.out.println("SumYwxProcessPassJob_Exception:"+e.getMessage());
//										} 
//										 
//									 }
//									 if(!FK_UNIFIED_CD.equals("bee10ab8-80c2-41d1-b1de-e2f2fdfbfebb")&&!FK_UNIFIED_CD.equals("7e004371-dbf1-4129-a685-140d50924720")){
//										 
//										 //天九总部
//										 if(SK_UNIFIED_CD.equals("d07454c6-2f05-4e53-ba3b-9f7f88e25d2e")){
//											 fk_ywx="财务管理中心";
//										 }else if(SK_UNIFIED_CD.equals("716ce3c2-a37c-432d-8de6-872220aed5da")){
//											 fk_ywx="康老板集团事务";
//										 }else if(SK_UNIFIED_CD.equals("3c53bcc2-4821-44bb-8573-8e637dbad404")){
//											 fk_ywx="康旅集团事务";
//										 }else if(SK_UNIFIED_CD.equals("e8a64bb4-4922-4016-92cc-87aa51f4e554")){
//											 fk_ywx="锦上集团事务";
//										 }else if(SK_UNIFIED_CD.equals("0f4276d2-c490-4fd0-9146-f3b0311fc98e")){
//											 fk_ywx="数科集团事务";
//										 }else if(SK_UNIFIED_CD.equals("bee10ab8-80c2-41d1-b1de-e2f2fdfbfebb")){
//											 fk_ywx="通航集团事务";
//										 }
//										 String fkbid=DBSql.getString("select  bindid from  BO_EU_YWXTB_M where TBZX='"+fk_ywx+"' and SSYF='"+SSYF+"' and LCZT='1' ");
//										 if(zbmc.equals("内部借款")){
//										     DBSql.update("update  BO_EU_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+fkbid+"' and BM='"+FKZBMC+"'");	 
//											 }else{
//											 DBSql.update("update  BO_EU_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+fkbid+"' and ZBMC='"+FKZBMC+"'");
//											 }
//										 try {
//											baseUtil.saveAfterZXHX(fkbid);
//										} catch (Exception e) {
//											// TODO Auto-generated catch block
//											System.out.println("SumYwxProcessPassJob_Exception:"+e.getMessage());
//										} 
//										
//									 }
//								 
//								 }else{
//									 
//									 String  zb=DBSql.getString("select count(*) from  BO_EU_TBMBMX  where  ZBMC='"+zbmc+"' and BM like '2.%'"); 
//									 String  updateSql="";
//									 if(!zb.equals("0")){
//										 
//								       updateSql="update   BO_EU_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+" where ZBMC='"+zbmc+"' and bindid='"+bindid+"' and  BM like '"+bm+"'";
//									 }else{
//									   updateSql="update   BO_EU_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+" where ZBMC='"+zbmc+"' and bindid='"+bindid+"'";
//									 }
//								 DBSql.update(updateSql);
//								  try {
//										baseUtil.saveAfterZXHX(bindid);
//									} catch (Exception e) {
//										// TODO Auto-generated catch block
//										System.out.println("SumYwxProcessPassJob_Exception:"+e.getMessage());
//									} 
//							 }
//						}
//					   
//					    }	
//					}
//			 
//			 
//			 }
//					    
//					    System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:"+"员工业务线回写补偿结束"); 
//					    System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:"+"收款业务线回写补偿开始"); 
//					    
//					    
//					    
//
//						   //收款业务线回写补偿
//						    String SK="select  * from  BO_TJ_YC_SKYS_M  where  YWX is not null and bindid in (SELECT ID from  WFC_PROCESS where  CONTROLSTATE='end') ";
//						    dataList = DBSql.getMaps(SK);
//						 
//						    //准备回写执行数
//						    if  (dataList != null && dataList.size() > 0) {
//								 for (RowMap rowMap : dataList) {
//									 String processInstId=rowMap.getString("BINDID");
//							//遍历付款
//						    BO  boFkbhxM = SDK.getBOAPI().getByProcess("BO_TJ_YC_SKYS_M", processInstId);
//						    //业务线
//						    String YWX=boFkbhxM.getString("YWX");
//						    String REIMBURSEMENT_TYPE=boFkbhxM.getString("SKTYPE");
//						    String zf="+";
//						    String bm="";
//						    if(REIMBURSEMENT_TYPE.equals("1")){
//						    	zf="+";
//						    	bm="2.2%";
//						    }else{
//						    	bm="2.1%";
//						    	zf="-";
//						    }
//						    String  BINDID =processInstId;
//						    String  bindid=DBSql.getString("select  bindid from  BO_EU_YWXTB_M where TBZX='"+YWX+"' and SSYF='"+SSYF+"' and isend='1' ");
//							String sql="SELECT * from  BO_TJ_YC_SK_S   WHERE BINDID ='"+BINDID+"' and XJLMXXM in (select ZBMC  from   BO_EU_TBMBMX) or   XJLMXXM = '内部结算款'";
//						    List<RowMap> dataList1 = DBSql.getMaps(sql);
//						    String  YF=baseUtil.mounthP();
//						    if  (dataList1 != null && dataList1.size() > 0) {
//								 for (RowMap rowMap1 : dataList1) {
//									 String BUSINESS_TYPE_PK=rowMap1.getString("XJLMXXM_PK");
//									 //明细金额
//									 String DETAILED_AMOUNT=rowMap1.getString("SKJE");
//									 //指标名称
//									 String zbmc=rowMap1.getString("XJLMXXM");
//									 //内部结算款   内部借款
//									 if(BUSINESS_TYPE_PK.equals("SZ250102")||BUSINESS_TYPE_PK.equals("SZ250101")||zbmc.equals("内部借款")){
//										 
//										 String SKZBMC="";
//										 if(BUSINESS_TYPE_PK.equals("SZ250102")){
//											 SKZBMC="内部结算到款";
//										 }else{
//											 SKZBMC="内部利息收入";
//										 }
//										 String FKZBMC="";
//										 if(BUSINESS_TYPE_PK.equals("SZ250102")){
//											 FKZBMC="内部结算支出";
//										 }else{
//											 FKZBMC="内部利息支出";
//										 }
//										 if(zbmc.equals("内部借款")){
//											 SKZBMC="2.1.5.1";
//											 FKZBMC="2.2.4.1";
//										 }
//										 //收款
//										 String PAYEE_PK=rowMap1.getString("SKDW_PK");
//										 //付款
//										 String PAYMENT_UNIT_PK=rowMap1.getString("FKDW_PK");
//										 
//										 String  SK_UNIFIED_CD=DBSql.getString("select id from ORGDEPARTMENT where  DEPARTMENTNAME=(select JTNM  from  BO_TJ_TJFRDW_DA  where UNIFIED_CD='"+PAYEE_PK+"'  and JTNM is not null  and  CLOSED='0') and parentdepartmentid <>'0'");
//										 String  FK_UNIFIED_CD=DBSql.getString("select id from ORGDEPARTMENT where  DEPARTMENTNAME=(select JTNM  from  BO_TJ_TJFRDW_DA  where UNIFIED_CD='"+PAYMENT_UNIT_PK+"'  and JTNM is not null  and  CLOSED='0') and parentdepartmentid <>'0'");
//									     
//										 String  sk_ywx="";
//										 String  fk_ywx="";
//										
//										 if(!SK_UNIFIED_CD.equals("bee10ab8-80c2-41d1-b1de-e2f2fdfbfebb")&&!SK_UNIFIED_CD.equals("7e004371-dbf1-4129-a685-140d50924720")){
//											 //天九总部
//											 if(SK_UNIFIED_CD.equals("d07454c6-2f05-4e53-ba3b-9f7f88e25d2e")){
//												 sk_ywx="财务管理中心";
//											 }else if(SK_UNIFIED_CD.equals("716ce3c2-a37c-432d-8de6-872220aed5da")){
//												 sk_ywx="康老板集团事务";
//											 }else if(SK_UNIFIED_CD.equals("3c53bcc2-4821-44bb-8573-8e637dbad404")){
//												 sk_ywx="康旅集团事务";
//											 }else if(SK_UNIFIED_CD.equals("e8a64bb4-4922-4016-92cc-87aa51f4e554")){
//												 sk_ywx="锦上集团事务";
//											 }else if(SK_UNIFIED_CD.equals("0f4276d2-c490-4fd0-9146-f3b0311fc98e")){
//												 sk_ywx="数科集团事务";
//											 }
//											 String skbid=DBSql.getString("select  bindid from  BO_EU_YWXTB_M where TBZX='"+sk_ywx+"' and SSYF='"+SSYF+"' and LCZT='1' ");
//											 if(zbmc.equals("内部借款")){
//											     DBSql.update("update  BO_EU_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+skbid+"' and BM='"+SKZBMC+"'");	 
//												 }else{
//												 DBSql.update("update  BO_EU_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+skbid+"' and ZBMC='"+SKZBMC+"'");
//												 }
//											 try {
//												baseUtil.saveAfterZXHX(skbid);
//											} catch (Exception e) {
//												// TODO Auto-generated catch block
//												System.out.println("SumYwxProcessPassJob_Exception:"+e.getMessage());
//											} 
//											 
//										 }
//										 if(!FK_UNIFIED_CD.equals("bee10ab8-80c2-41d1-b1de-e2f2fdfbfebb")&&!FK_UNIFIED_CD.equals("7e004371-dbf1-4129-a685-140d50924720")){
//											 
//											 //天九总部
//											 if(SK_UNIFIED_CD.equals("d07454c6-2f05-4e53-ba3b-9f7f88e25d2e")){
//												 fk_ywx="财务管理中心";
//											 }else if(SK_UNIFIED_CD.equals("716ce3c2-a37c-432d-8de6-872220aed5da")){
//												 fk_ywx="康老板集团事务";
//											 }else if(SK_UNIFIED_CD.equals("3c53bcc2-4821-44bb-8573-8e637dbad404")){
//												 fk_ywx="康旅集团事务";
//											 }else if(SK_UNIFIED_CD.equals("e8a64bb4-4922-4016-92cc-87aa51f4e554")){
//												 fk_ywx="锦上集团事务";
//											 }else if(SK_UNIFIED_CD.equals("0f4276d2-c490-4fd0-9146-f3b0311fc98e")){
//												 fk_ywx="数科集团事务";
//											 }else if(SK_UNIFIED_CD.equals("bee10ab8-80c2-41d1-b1de-e2f2fdfbfebb")){
//												 fk_ywx="通航集团事务";
//											 }
//											 String fkbid=DBSql.getString("select  bindid from  BO_EU_YWXTB_M where TBZX='"+fk_ywx+"' and SSYF='"+SSYF+"' and LCZT='1' ");
//											 if(zbmc.equals("内部借款")){
//											     DBSql.update("update  BO_EU_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+fkbid+"' and BM='"+FKZBMC+"'");	 
//												 }else{
//												 DBSql.update("update  BO_EU_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+fkbid+"' and ZBMC='"+FKZBMC+"'");
//												 }
////											 String jtbid=DBSql.getString("select bindid from  BO_EU_JTTB_M where SSJT='"+SK_UNIFIED_CD+"' and SSYF='"+SSYF+"' and LCZT='1' ");
////											 DBSql.update("update  BO_EU_JTTB_Z  set  "+YF+"='"+YF+"+"+DETAILED_AMOUNT+"'   where bindid='"+jtbid+"' and ZBMC='"+FKZBMC+"'");
//											 try {
//												baseUtil.saveAfterZXHX(fkbid);
//											} catch (Exception e) {
//												// TODO Auto-generated catch block
//												System.out.println("SumYwxProcessPassJob_Exception:"+e.getMessage());
//											} 
//											
//										 }
//									 
//									 }else{
//										 String  zb=DBSql.getString("select count(*) from  BO_EU_TBMBMX  where  ZBMC='"+zbmc+"' and BM like '2.%'"); 
//										 String  updateSql="";
//										 if(!zb.equals("0")){
//											 
//									       updateSql="update   BO_EU_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+" where ZBMC='"+zbmc+"' and bindid='"+bindid+"' and  BM like '"+bm+"'";
//										 }else{
//										   updateSql="update   BO_EU_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+" where ZBMC='"+zbmc+"' and bindid='"+bindid+"'";
//										 }
//									 DBSql.update(updateSql);
//									   try {
//											baseUtil.saveAfterZXHX(bindid);
//										} catch (Exception e) {
//											// TODO Auto-generated catch block
//											System.out.println("SumYwxProcessPassJob_Exception:"+e.getMessage());
//											
//											
//										} 
//									 }
//								 }
//							}
//						  
//							
//						}
//				 
//				 
//				 }
//						    
//						    System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:"+"收款业务线回写补偿结束"); 
//
//	    }
			    
	    }
	    
	
	
	}
	
	
}