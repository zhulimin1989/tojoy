 package com.tojoy.apps.fundingplan.conutroller;


import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;

import net.sf.json.JSONObject;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.ProcessInstance;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.TaskInstance;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.commons.mvc.view.ResponseObject;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.server.bind.annotation.Controller;
import com.actionsoft.bpms.server.bind.annotation.Mapping;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;
import com.tojoy.apps.fundingplan.util.YsBaseUtil;
import com.tojoy.apps.fundingplan.util.baseUtil;

@Controller
public class fundingplanDataNewController {
	
	
	  //指定月份业务线回写
	   @Mapping("com.awspaas.user.apps.fundingplan.ZDyfhxYWX")
	    public String ZDyfhxYWX(UserContext me ) {
	        ResponseObject ro = ResponseObject.newOkResponse();
	        
	        try {
	        	
	        	
	        
	    		
	            //合同执行同步事件  
	       		//获取需要执行同步
	       		String sqltb="SELECT * from BO_EU_1780560700494 where ZT='0'";
	       		////System.out.println("获取需要执行的月份:"+sqltb);
	               List<RowMap> dataListtb = DBSql.getMaps(sqltb);
	               if  (dataListtb != null && dataListtb.size() > 0) {
	       			 for (RowMap rowMap : dataListtb) {
	       				 //回写月份
	       				 String HXYF=rowMap.getString("HXYF");
	       				 
//	       				 String yf= baseUtil.convertYearMonthToEnglish(HXYF);
	       				 
	       				 String YWX=rowMap.getString("YWX");
	       				 String yf= baseUtil.convertYearMonthToEnglish(HXYF);
	       				 String ID=rowMap.getString("ID");
//	       				 DBSql.update("update  BO_EU_NDJYHZ_JT  set   LYSJZX=NULL,LYSJZXHJ=NULL,DYZX=NULL,NDYSDC=NULL,"+yf+"=NULL  where bindid in ()");
//	       				 DBSql.update("update  BO_EU_NDJYHZS_TJJT  set   LYSJZX=NULL,LYSJZXHJ=NULL,DYZX=NULL,NDYSDC=NULL,"+yf+"=NULL");
//	       				 DBSql.update("update  BO_EU_NDJY_S  set   LYSJZX=NULL,DYZX=NULL,NDYSDC=NULL,"+yf+"=NULL   WHERE BM NOT in ('1.1','1.2','2.1','2.4','2.9','2.10','3.1','4.1','4.2','4.3')");
//	       				 DBSql.update("DELETE FROM BO_EU_ZXS_GC  WHERE ZXLX='0'");
//	       				 DBSql.update("UPDATE  BO_EU_APMGT_YGM  SET PAYMENT_DATE=UPDATEDATE  where  PAYMENT_DATE is NULL  AND ISEND='1' ");
//	       				 DBSql.update("UPDATE  BO_EU_APMGT_DGM  SET PAYMENT_DATE=UPDATEDATE  where  PAYMENT_DATE is NULL  AND ISEND='1' ");
	       				 
	       				 //执行对公
	       				 
	       		 		String sqlDG=baseUtil.queryDataByMonth( HXYF,  "PAYMENT_DATE",  "BO_EU_APMGT_D"
	       		 				+ "GM")+ "  and  bindid in (SELECT ID FROM  WFC_PROCESS  WHERE   CONTROLSTATE='end')  and     YWX='"+YWX+"' ";
	    	       		////System.out.println("获取需要执行的月份——sqlDG:"+sqlDG);
	    	               List<RowMap> dataListDG = DBSql.getMaps(sqlDG);
	    	               if  (dataListDG != null && dataListDG.size() > 0) {
	    	       			 for (RowMap rowMapDG : dataListDG) {
	    	       				 String BINDID=rowMapDG.getString("BINDID");
//	    	       				 BO boFkbxM = SDK.getBOAPI().query("BO_EU_APMGT_DGM").bindId(BINDID).detail();
	    	       				 
	    	       		   		////System.out.println("获取需要执行的月份——rowMapDG_BINDID:"+BINDID);
	    	       				 baseUtil.hxzxsDG( BINDID,yf); 
	    	       				 
	    	       			 }
	    	       		}
	    	          	 //执行员工 
	    	               String sqlYG=baseUtil.queryDataByMonth( HXYF,  "PAYMENT_DATE",  "BO_EU_APMGT_YGM")+ "  and  bindid in (SELECT ID FROM  WFC_PROCESS  WHERE   CONTROLSTATE='end')  and   YWX='"+YWX+"' ";
	    	               ////System.out.println("获取需要执行的月份-sqlYG:"+sqlYG);
	    	               List<RowMap> dataListYG = DBSql.getMaps(sqlYG);
	    	               if  (dataListYG != null && dataListYG.size() > 0) {
	    	            	   for (RowMap rowMapYG : dataListYG) {
	    	            		   String BINDID=rowMapYG.getString("BINDID");
//	    	            		   BO boFkbxM = SDK.getBOAPI().getByProcess("BO_EU_APMGT_YGM", BINDID);
//	    	            		   BO boFkbxM = SDK.getBOAPI().query("BO_EU_APMGT_YGM").bindId(BINDID).detail();
	    	            		   baseUtil.hxzxsYG( BINDID,yf); 
	    	            	   }
	    	               }
	    	               
	    	             //回写人力成本及成本费用支出通用执行数
	    	               baseUtil.hxzxsDR(baseUtil.queryDataByMonthDR( HXYF,  "FKRQ",  "BO_TJ_RLCBDR_TY")+ "    and   SYX='"+YWX+"' ",yf);
	    	               
	    	             //回写收款执行数	  
	    	             
//	    	               String sqlSK=baseUtil.queryDataByMonth( HXYF,  "UPDATEDATE",  "BO_TJ_YC_SKYS_M")+ "  and  ISEND=1";
//	    	               ////System.out.println("获取需要执行的月份:"+sqlSK);
//	    	               List<RowMap> dataListsk = DBSql.getMaps(sqlSK);
//	    	               if  (dataListsk != null && dataListsk.size() > 0) {
//	    	            	   for (RowMap rowMapsk : dataListsk) {
//	    	            		   String BINDID=rowMapsk.getString("BINDID");
//	    	            		   BO boFkbxM = SDK.getBOAPI().getByProcess("BO_TJ_YC_SKYS_M", BINDID);
//	    	            		   baseUtil.hxzxsSK( BINDID,boFkbxM); 
//	    	            	   }
//	    	               }
	    	             //回写经营分摊结算
	    	               
	    	               String sqlJYFT=baseUtil.queryDataByMonth( HXYF,  "ENDDATE",  "BO_TJ_FTJS_M")+ "  and  bindid in (SELECT ID FROM  WFC_PROCESS  WHERE   CONTROLSTATE='end')";
	    	               ////System.out.println("获取需要执行的月份-sqlJYFT:"+sqlJYFT);
	    	               List<RowMap> dataListjyft = DBSql.getMaps(sqlJYFT);
	    	               if  (dataListjyft != null && dataListjyft.size() > 0) {
	    	            	   for (RowMap rowMapjyft : dataListjyft) {
	    	            		   String BINDID=rowMapjyft.getString("BINDID");
//	    	            		   BO boFkbxM = SDK.getBOAPI().getByProcess("BO_TJ_FTJS_M", BINDID);
//	    	            		   BO boFkbxM = SDK.getBOAPI().query("BO_TJ_FTJS_M").bindId(BINDID).detail();
	    	            		   baseUtil.hxzxsjyftYWX( BINDID,yf,YWX); 
	    	            	   }
	    	               }
	    	               
	    	               
//   //回写抵消
	    	               
	    	               String sqlDX= " select DISTINCT BINDID from BO_EU_YSDXD_S where  YF='"+HXYF+"'  and  bindid in (SELECT ID FROM  WFC_PROCESS  WHERE   CONTROLSTATE='end')";
	    	               ////System.out.println("获取需要执行的月份-sqlJYFT:"+sqlDX);
	    	               List<RowMap> dataListdx = DBSql.getMaps(sqlDX);
	    	               if  (dataListdx != null && dataListdx.size() > 0) {
	    	            	   for (RowMap rowMapjyft : dataListdx) {
	    	            		   String BINDID=rowMapjyft.getString("BINDID");
//	    	            		   BO boFkbxM = SDK.getBOAPI().getByProcess("BO_TJ_FTJS_M", BINDID);
//	    	            		   BO boFkbxM = SDK.getBOAPI().query("BO_TJ_FTJS_M").bindId(BINDID).detail();
	    	            		   baseUtil.dxSum( BINDID); 
	    	            	   }
	    	               }
//	    	               
	    	               //控股总部服务费结算方案
	    	               
	    	               String sqlZBFW="SELECT  *  FROM BO_EU_KGJS_M  WHERE   JSYF='"+HXYF+"'  AND bindid in (SELECT ID FROM  WFC_PROCESS  WHERE   CONTROLSTATE='end')";
	    	               ////System.out.println("获取需要执行的月份-sqlZBFW:"+sqlZBFW);
	    	               List<RowMap> dataListZBFW = DBSql.getMaps(sqlZBFW);
	    	               if  (dataListZBFW != null && dataListZBFW.size() > 0) {
	    	            	   for (RowMap rowMapZBFW : dataListZBFW) {
	    	            		   String BINDID=rowMapZBFW.getString("BINDID");
//	    	            		   BO boFkbxM = SDK.getBOAPI().getByProcess("BO_TJ_FTJS_M", BINDID);
//	    	            		   BO boFkbxM = SDK.getBOAPI().query("BO_TJ_FTJS_M").bindId(BINDID).detail();
	    	            		   baseUtil.hxzxsZBFW( BINDID); 
	    	            	   }
	    	               }
	    	               
	    	               DBSql.update("  update  BO_EU_1780560700494  set  ZT='1' where  ID='"+ID+"'");
	       			 }
	       		}
	       	
	        } catch (Exception ex) {
	            ro.err(ex);
	        }
	        return ro.toString();
	    }
	
	
	  //指定月份回写
	   @Mapping("com.awspaas.user.apps.fundingplan.ZDyfhx")
	    public String ZDyfhx(UserContext me ) {
	        ResponseObject ro = ResponseObject.newOkResponse();
	        
	        
	        
	        try {
	    		
	            //合同执行同步事件  
	       		//获取需要执行同步
	       		String sqltb="SELECT * from BO_EU_ZDYF_M where ZT='0'";
	       		////System.out.println("获取需要执行的月份:"+sqltb);
	               List<RowMap> dataListtb = DBSql.getMaps(sqltb);
	               if  (dataListtb != null && dataListtb.size() > 0) {
	       			 for (RowMap rowMap : dataListtb) {
	       				 //回写月份
	       				 String HXYF=rowMap.getString("HXYF");
	       				 String yf= baseUtil.convertYearMonthToEnglish(HXYF);
	       				 String ID=rowMap.getString("ID");
	       				 String fiscalPeriod = baseUtil.getFiscalPeriod(HXYF);
	       				 DBSql.update("update  BO_EU_NDJYHZ_JT  set   LYSJZX=NULL,LYSJZXHJ=NULL,DYZX=NULL,NDYSDC=NULL,"+yf+"=NULL where bindid in (select bindid from BO_EU_1769762790931 where SSYF='"+fiscalPeriod+"')");
	       				 DBSql.update("update  BO_EU_NDJYHZS_TJJT  set   LYSJZX=NULL,LYSJZXHJ=NULL,DYZX=NULL,NDYSDC=NULL,"+yf+"=NULL where bindid in (select bindid from BO_EU_NDJYHZM_TJJT where SSYF='"+fiscalPeriod+"')");
	       				 DBSql.update("update  BO_EU_NDJY_S  set   LYSJZX=NULL,DYZX=NULL,NDYSDC=NULL,"+yf+"=NULL   WHERE BM NOT in ('1.1','1.2','2.1','2.4','2.9','2.10','3.1','4.1','4.2','4.3')  and bindid in (select bindid from BO_EU_NDJY_M where SSYF='"+fiscalPeriod+"')");
	       				 DBSql.update("DELETE FROM BO_EU_ZXS_GC  WHERE ZXLX='0' AND SSYF='"+HXYF+"'");
	       				 DBSql.update("UPDATE  BO_EU_APMGT_YGM  SET PAYMENT_DATE=UPDATEDATE  where  PAYMENT_DATE is NULL  AND ISEND='1' ");
	       				 DBSql.update("UPDATE  BO_EU_APMGT_DGM  SET PAYMENT_DATE=UPDATEDATE  where  PAYMENT_DATE is NULL  AND ISEND='1' ");
	       				 
	       				 
	       				 
	       				 //执行对公
	       				 
	       		 		String sqlDG=baseUtil.queryDataByMonth( HXYF,  "PAYMENT_DATE",  "BO_EU_APMGT_DGM")+ "  and  bindid in (SELECT ID FROM  WFC_PROCESS  WHERE   CONTROLSTATE='end') ";
	    	       		////System.out.println("获取需要执行的月份——sqlDG:"+sqlDG);
	    	               List<RowMap> dataListDG = DBSql.getMaps(sqlDG);
	    	               if  (dataListDG != null && dataListDG.size() > 0) {
	    	       			 for (RowMap rowMapDG : dataListDG) {
	    	       				 String BINDID=rowMapDG.getString("BINDID");
	    	       				 
	    	       		   		////System.out.println("获取需要执行的月份——rowMapDG_BINDID:"+BINDID);
	    	       				 baseUtil.hxzxsDG( BINDID,yf); 
	    	       	
	    	       				 
	    	       			 }
	    	       		}
	    	          	 //执行员工 
	    	               String sqlYG=baseUtil.queryDataByMonth( HXYF,  "PAYMENT_DATE",  "BO_EU_APMGT_YGM")+ "  and  bindid in (SELECT ID FROM  WFC_PROCESS  WHERE   CONTROLSTATE='end')";
	    	               ////System.out.println("获取需要执行的月份-sqlYG:"+sqlYG);
	    	               List<RowMap> dataListYG = DBSql.getMaps(sqlYG);
	    	               if  (dataListYG != null && dataListYG.size() > 0) {
	    	            	   for (RowMap rowMapYG : dataListYG) {
	    	            		   String BINDID=rowMapYG.getString("BINDID");
	    	            		   baseUtil.hxzxsYG( BINDID,yf); 
	    	            	   }
	    	               }
	    	               
	    	             //回写人力成本及成本费用支出通用执行数
	    	               baseUtil.hxzxsDR(baseUtil.queryDataByMonthDR( HXYF,  "FKRQ",  "BO_TJ_RLCBDR_TY"),yf);
	    	               
	    	             //回写收款执行数	  
//	    	             
//	    	               String sqlSK=baseUtil.queryDataByMonth( HXYF,  "UPDATEDATE",  "BO_TJ_YC_SKYS_M")+ "  and  ISEND=1";
//	    	               ////System.out.println("获取需要执行的月份:"+sqlSK);
//	    	               List<RowMap> dataListsk = DBSql.getMaps(sqlSK);
//	    	               if  (dataListsk != null && dataListsk.size() > 0) {
//	    	            	   for (RowMap rowMapsk : dataListsk) {
//	    	            		   String BINDID=rowMapsk.getString("BINDID");
//	    	            		   BO boFkbxM = SDK.getBOAPI().getByProcess("BO_TJ_YC_SKYS_M", BINDID);
//	    	            		   baseUtil.hxzxsSK( BINDID,boFkbxM); 
//	    	            	   }
//	    	               }
	    	             //回写经营分摊结算
	    	               
	    	               String sqlJYFT=baseUtil.queryDataByMonth( HXYF,  "ENDDATE",  "BO_TJ_FTJS_M")+ "  and bindid in (SELECT ID FROM  WFC_PROCESS  WHERE   CONTROLSTATE='end')";
	    	               ////System.out.println("获取需要执行的月份-sqlJYFT:"+sqlJYFT);
	    	               List<RowMap> dataListjyft = DBSql.getMaps(sqlJYFT);
	    	               if  (dataListjyft != null && dataListjyft.size() > 0) {
	    	            	   for (RowMap rowMapjyft : dataListjyft) {
	    	            		   String BINDID=rowMapjyft.getString("BINDID");
	    	            		   baseUtil.hxzxsjyft( BINDID,yf); 
	    	            	   }
	    	               }
	    	               
   //回写抵消
	    	               
	    	               String sqlDX= " select DISTINCT BINDID from BO_EU_YSDXD_S where  YF='"+HXYF+"'  and  bindid in (SELECT ID FROM  WFC_PROCESS  WHERE   CONTROLSTATE='end')";
	    	               ////System.out.println("获取需要执行的月份-sqlDX:"+sqlDX);
	    	               List<RowMap> dataListdx = DBSql.getMaps(sqlDX);
	    	               if  (dataListdx != null && dataListdx.size() > 0) {
	    	            	   for (RowMap rowMapjyft : dataListdx) {
	    	            		   String BINDID=rowMapjyft.getString("BINDID");
//	    	            		   BO boFkbxM = SDK.getBOAPI().getByProcess("BO_TJ_FTJS_M", BINDID);
//	    	            		   BO boFkbxM = SDK.getBOAPI().query("BO_TJ_FTJS_M").bindId(BINDID).detail();
	    	            		   baseUtil.dxSum( BINDID); 
	    	            	   }
	    	               }
	    	               
	    	               
	    	               //控股总部服务费结算方案
	    	               
	    	               String sqlZBFW="SELECT  *  FROM BO_EU_KGJS_M  WHERE   JSYF='"+HXYF+"'  AND bindid in (SELECT ID FROM  WFC_PROCESS  WHERE   CONTROLSTATE='end')";
	    	               ////System.out.println("获取需要执行的月份-sqlZBFW:"+sqlZBFW);
	    	               List<RowMap> dataListZBFW = DBSql.getMaps(sqlZBFW);
	    	               if  (dataListZBFW != null && dataListZBFW.size() > 0) {
	    	            	   for (RowMap rowMapZBFW : dataListZBFW) {
	    	            		   String BINDID=rowMapZBFW.getString("BINDID");
//	    	            		   BO boFkbxM = SDK.getBOAPI().getByProcess("BO_TJ_FTJS_M", BINDID);
//	    	            		   BO boFkbxM = SDK.getBOAPI().query("BO_TJ_FTJS_M").bindId(BINDID).detail();
	    	            		   baseUtil.hxzxsZBFW( BINDID); 
	    	            	   }
	    	               }
	    	               
	    	               DBSql.update("  update  BO_EU_ZDYF_M  set  ZT='1' where  ID='"+ID+"'");
	       			 }
	       		}
	       	
	        } catch (Exception ex) {
	            ro.err(ex);
	        }
	        return ro.toString();
	    }
	
	   
	   //控股总部服务费结算方案
	   @Mapping("com.awspaas.user.apps.fundingplan.YSdxsq")
	   public String YSdxsq(UserContext me ) {
		   
		   String strTitle = me.getUserName() + "发起的202603-202702 "+"预算抵消申请";
		   String strProcessdefid = "obj_b3a814adf2ba43a78d933d418915a9c8";
		   String strAccount = me.getUID();
		   
		   
		   ResponseObject ro = ResponseObject.newOkResponse();
		   ProcessInstance processInst = SDK.getProcessAPI().createProcessInstance(strProcessdefid, strAccount,
				   strTitle);
		   TaskInstance taskInst = (TaskInstance) SDK.getProcessAPI().start(processInst).fetchActiveTasks().get(0);
		   SDK.getTaskAPI().setTrash(taskInst.getId(), false);
		   SDK.getProcessAPI().setTrash(processInst.getId(), false);
		   
		   
		   //获取bindId 
		   String bindId = processInst.getId();
		   BO boFkbxm = new BO();
		   boFkbxm.set("SSYF", SDK.getRuleAPI().executeAtScript("@getDateInterval‌()")); // 预算期间
		   boFkbxm.set("JBR",  me.getUID()); //经办人
//         SDK.getBOAPI().create("BO_EU_JTTB_M", boFkbxm, bindId, "");
		   SDK.getBOAPI().create("BO_EU_YSDXD_M", boFkbxm, processInst, me);
		   
		   
		   String strFormUrl = SDK.getFormAPI().getFormURL("", me.getSessionId(), processInst.getId(), taskInst.getId(),
				   1, "", "", "");
		   JSONObject joUrl = new JSONObject();
		   joUrl.put("formUrl", strFormUrl);
		   ro.ok("控股总部服务费结算方案发起成功!");
		   ro.setData(joUrl);
		   
		   return ro.toString();
	   }
	   
	   //控股总部服务费结算方案
	   @Mapping("com.awspaas.user.apps.fundingplan.KGjsfw")
	   public String KGjsfw(UserContext me ) {
		   
		   String strTitle = me.getUserName() + "发起的202603-202702 "+"控股总部服务费结算方案";
		   String strProcessdefid = "obj_bc080ee596dc4b768b63d7b34fc5647d";
		   String strAccount = me.getUID();
		   
		   
		   ResponseObject ro = ResponseObject.newOkResponse();
		   ProcessInstance processInst = SDK.getProcessAPI().createProcessInstance(strProcessdefid, strAccount,
				   strTitle);
		   TaskInstance taskInst = (TaskInstance) SDK.getProcessAPI().start(processInst).fetchActiveTasks().get(0);
		   SDK.getTaskAPI().setTrash(taskInst.getId(), false);
		   SDK.getProcessAPI().setTrash(processInst.getId(), false);
		   
		   
		   SDK.getBOAPI().query("BO_EU_KJGJS_MB").copyTo("BO_EU_KJGJS_S", processInst).exec();
		   //获取bindId 
		   String bindId = processInst.getId();
		   BO boFkbxm = new BO();
		   boFkbxm.set("SSYF", SDK.getRuleAPI().executeAtScript("@getDateInterval‌()")); // 预算期间
		   boFkbxm.set("JBR",  me.getUID()); //经办人
//         SDK.getBOAPI().create("BO_EU_JTTB_M", boFkbxm, bindId, "");
		   SDK.getBOAPI().create("BO_EU_KGJS_M", boFkbxm, processInst, me);
		   
		   
		   String strFormUrl = SDK.getFormAPI().getFormURL("", me.getSessionId(), processInst.getId(), taskInst.getId(),
				   1, "", "", "");
		   JSONObject joUrl = new JSONObject();
		   joUrl.put("formUrl", strFormUrl);
		   ro.ok("控股总部服务费结算方案发起成功!");
		   ro.setData(joUrl);
		   
		   return ro.toString();
	   }
	   
       
	   
		  //财务官手动填写执行数功能
	   @Mapping("com.awspaas.user.apps.fundingplan.cwChangeZXS")
	    public String cwChangeZXS(UserContext me, String bind , String SSYF , String SSJT , String TBZX  ) {
		   
//		   String  ST=DBSql.getString("select departmentname  from  orgdepartment  where  ID='"+SSJT+"'  ");
		   String strTitle = me.getUserName() + "发起的202603-202702 "+TBZX+"财务官手动填写执行数";
           String strProcessdefid = "obj_859b28ecd7dc43acbf12cfbeb393c393";
           String strAccount = me.getUID();
		   ResponseObject ro = ResponseObject.newOkResponse();
	        ProcessInstance processInst = SDK.getProcessAPI().createProcessInstance(strProcessdefid, strAccount,
                 strTitle);
         TaskInstance taskInst = (TaskInstance) SDK.getProcessAPI().start(processInst).fetchActiveTasks().get(0);
         SDK.getTaskAPI().setTrash(taskInst.getId(), false);
         SDK.getProcessAPI().setTrash(processInst.getId(), false);
//         String SSJT=DBSql.getString("SELECT SSJT from BO_EU_YWXWH  where   ywx='战略项目企服结算'  ");
	     
         BO boCreateTjht = new BO();
     	boCreateTjht.set("TBZX", TBZX);
     	boCreateTjht.set("SSJT", SSJT);
		boCreateTjht.set("ZT", "1");
		boCreateTjht.set("BIND", bind);
		SDK.getBOAPI().create("BO_EU_NDJY_MS", boCreateTjht, processInst, me);
         SDK.getBOAPI().query("BO_EU_NDJY_MS").bindId(bind).copyTo("BO_EU_NDJY_MS", processInst).addNewData("ZT", "1").addNewData("TBZX", TBZX).addNewData("BIND", processInst.getId()).exec();
         SDK.getBOAPI().query("BO_EU_NDJY_S").bindId(bind).copyTo("BO_EU_NDJY_S", processInst).exec();
           
	        String strFormUrl = SDK.getFormAPI().getFormURL("", me.getSessionId(), processInst.getId(), taskInst.getId(),
                 1, "", "", "");
	        JSONObject joUrl = new JSONObject();
         joUrl.put("formUrl", strFormUrl);
         ro.ok("财务官手动填写执行数功能发起成功!");
         ro.setData(joUrl);
		   
         return ro.toString();
	   }
	   
	   
	  //集团提报
	   @Mapping("com.awspaas.user.apps.fundingplan.jttbhzT")
	    public String htordjChange(UserContext me, String bind , String SSYF , String SSJT ) {
		   
		   String  ST=DBSql.getString("select departmentname  from  orgdepartment  where  ID='"+SSJT+"'  ");
		   String strTitle = me.getUserName() + "发起的202603-202702 "+ST+"年度经营预算";
        String strProcessdefid = "obj_94bc5afa94d747c1833b682a4644d6bf";
        String strAccount = me.getUID();
        
        
		   ResponseObject ro = ResponseObject.newOkResponse();
		   String sql="SELECT COUNT(*) FROM BO_EU_1769762790931 WHERE SSYF like '"+SSYF+"%'  and SSJT='"+SSJT+"' ";
			String  state=DBSql.getString(sql);
			if(!state.equals("0")){
				 ro.err("本月已经提过集团提报，如需重新提交请作废该提报方可重新发起提报。");
	        	 return ro.toString();
			}
        
        bind=bind.replaceAll("&#39;", "'");
	        ProcessInstance processInst = SDK.getProcessAPI().createProcessInstance(strProcessdefid, strAccount,
                 strTitle);
         TaskInstance taskInst = (TaskInstance) SDK.getProcessAPI().start(processInst).fetchActiveTasks().get(0);
         SDK.getTaskAPI().setTrash(taskInst.getId(), false);
         SDK.getProcessAPI().setTrash(processInst.getId(), false);
         
         
         SDK.getBOAPI().query("BO_EU_NDJY_ZBWH").copyTo("BO_EU_NDJYHZ_JT", processInst).exec();
	    	//获取bindId 
	        String bindId = processInst.getId();
	        
	        
	        DBSql.update("update BO_EU_1769762790931    set SSYF='"+SSYF+"'  where   bindid='"+bindId+"'  ");
	        DBSql.update("update BO_EU_1769762790931    set SSJT='"+SSJT+"'  where   bindid='"+bindId+"'  ");
	        DBSql.update("update BO_EU_1769762790931    set SFYS='0'  where   bindid='"+bindId+"'  ");
	        BO boFkbxm = new BO();
	        boFkbxm.set("SSYF", SSYF); // 所属月份
	        boFkbxm.set("SSJT", SSJT); // 所属月份
	        boFkbxm.set("BIND", bind); // 所选的汇总流程bindid
//         SDK.getBOAPI().create("BO_EU_JTTB_M", boFkbxm, bindId, "");
            SDK.getBOAPI().create("BO_EU_1769762790931", boFkbxm, processInst, me);
	        
	        DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt.JEW=(select NVL(sum(JEW), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+bindId+"' ");
	        
	        
			   DBSql.update("UPDATE BO_EU_NDJYHZ_JT  SET JEW = (SELECT  SUM(JEW) FROM BO_EU_NDJYHZ_JT  WHERE  BINDID='"+processInst.getId()+"' AND  BM like '2.8.%' ) WHERE BM='2.8' and bindid='"+processInst.getId()+"'");
			   DBSql.update("UPDATE BO_EU_NDJYHZ_JT  SET JEW = (SELECT  SUM(JEW) FROM BO_EU_NDJYHZ_JT  WHERE  BINDID='"+processInst.getId()+"' AND  BM in ('2.1','2.2','2.3','2.4','2.9','2.10') ) -  (SELECT  SUM(JEW) FROM BO_EU_NDJYHZ_JT  WHERE  BINDID='"+processInst.getId()+"' AND  BM in ('2.5','2.6','2.7','2.8','2.11') )  WHERE BM='2.12' and bindid='"+processInst.getId()+"'");
			   DBSql.update("UPDATE BO_EU_NDJYHZ_JT  SET JEW = NVL((SELECT  SUM(JEW) FROM BO_EU_NDJYHZ_JT  WHERE  BINDID='"+processInst.getId()+"' AND  BM in ('3.1') ) , 0) * 0.3  WHERE BM='2.2' and bindid='"+processInst.getId()+"'");

	        DBSql.update("UPDATE BO_EU_NDJYHZ_JT  SET NDYSHJ = NVL(JEW, 0) + NVL(YSTZJ, 0) WHERE (JEW IS NOT NULL OR YSTZJ IS NOT NULL) and bindid='"+processInst.getId()+"'");
//		        String HJywjh =DBSql.getString("SELECT sum(HJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1','1.2')");
//		        DBSql.update("update BO_EU_JTTB_Z set  HJ='"+HJywjh+"'  where  BINDID='"+bindId+"' AND BM ='1'");
//		        
//		        String HJzjjh =DBSql.getString("SELECT sum(HJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3')");
//		        DBSql.update("update BO_EU_JTTB_Z set  HJ='"+HJzjjh+"'  where  BINDID='"+bindId+"' AND BM ='2'");
//	        
	        String strFormUrl = SDK.getFormAPI().getFormURL("", me.getSessionId(), processInst.getId(), taskInst.getId(),
                 1, "", "", "");
	        JSONObject joUrl = new JSONObject();
         joUrl.put("formUrl", strFormUrl);
         ro.ok("集团提报发起成功!");
         ro.setData(joUrl);
		   
         return ro.toString();
	   }
	   //天九集团提报
	   @Mapping("com.awspaas.user.apps.fundingplan.htordjTJChange")
	   public String htordjTJChange(UserContext me, String bind , String SSYF , String SSJT ) {
		   
		   String strTitle = me.getUserName() + "发起的"+SSYF+"  年度经营预算";
		   String strProcessdefid = "obj_3a0ee113ec084f34b2d73f64503a1340";
		   String strAccount = me.getUID();
		   
		   
		   ResponseObject ro = ResponseObject.newOkResponse();
		   String sql="SELECT COUNT(*) FROM BO_EU_NDJYHZM_TJJT WHERE SSYF like '"+SSYF+"%' ";
		   String  state=DBSql.getString(sql);
		   if(!state.equals("0")){
			   ro.err("本预算期间已经提过您度经营预算提报，如需重新提交请作废该提报方可重新发起提报。");
			   return ro.toString();
		   }
		   
		   bind=bind.replaceAll("&#39;", "'");
		   ProcessInstance processInst = SDK.getProcessAPI().createProcessInstance(strProcessdefid, strAccount,
				   strTitle);
		   TaskInstance taskInst = (TaskInstance) SDK.getProcessAPI().start(processInst).fetchActiveTasks().get(0);
		   SDK.getTaskAPI().setTrash(taskInst.getId(), false);
		   SDK.getProcessAPI().setTrash(processInst.getId(), false);
		   
		   
		   SDK.getBOAPI().query("BO_EU_NDJY_ZBWH").copyTo("BO_EU_NDJYHZS_TJJT", processInst).exec();
		   //获取bindId 
		   String bindId = processInst.getId();
		   
		   
		   DBSql.update("update BO_EU_NDJYHZM_TJJT    set SSYF='"+SSYF+"'  where   bindid='"+bindId+"'  ");
		   DBSql.update("update BO_EU_NDJYHZM_TJJT    set SSJT='"+SSJT+"'  where   bindid='"+bindId+"'  ");
		   DBSql.update("update BO_EU_NDJYHZM_TJJT    set SFYS='0'  where   bindid='"+bindId+"'  ");
		   BO boFkbxm = new BO();
		   boFkbxm.set("SSYF", SSYF); // 所属月份
		   boFkbxm.set("SSJT", "天九集团"); // 所属月份
		   boFkbxm.set("BID", bind); // 所选的汇总流程bindid
//         SDK.getBOAPI().create("BO_EU_JTTB_M", boFkbxm, bindId, "");
		   SDK.getBOAPI().create("BO_EU_NDJYHZM_TJJT", boFkbxm, processInst, me);
		   
		   DBSql.update("update BO_EU_NDJYHZS_TJJT tgt   set tgt.JEW=(select NVL(sum(JEW), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+bindId+"' ");
		   DBSql.update("update BO_EU_NDJYHZS_TJJT tgt   set tgt.NDYSHJ=(select NVL(sum(NDYSHJ), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+bindId+"' ");
		   DBSql.update("update BO_EU_NDJYHZS_TJJT tgt   set tgt.DYZX=(select NVL(sum(DYZX), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+bindId+"' ");
		   DBSql.update("update BO_EU_NDJYHZS_TJJT tgt   set tgt.THREEM=(select NVL(sum(THREEM), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+bindId+"' ");
		   DBSql.update("update BO_EU_NDJYHZS_TJJT tgt   set tgt.FOURM=(select NVL(sum(FOURM), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+bindId+"' ");
		   DBSql.update("update BO_EU_NDJYHZS_TJJT tgt   set tgt.FIVEM=(select NVL(sum(FIVEM), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+bindId+"' ");
		   DBSql.update("update BO_EU_NDJYHZS_TJJT tgt   set tgt.SIXM=(select NVL(sum(SIXM), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+bindId+"' ");
		   DBSql.update("update BO_EU_NDJYHZS_TJJT tgt   set tgt.SEVENM=(select NVL(sum(SEVENM), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+bindId+"' ");
		   DBSql.update("update BO_EU_NDJYHZS_TJJT tgt   set tgt.EIGHTM=(select NVL(sum(EIGHTM), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+bindId+"' ");
		   DBSql.update("update BO_EU_NDJYHZS_TJJT tgt   set tgt.NINEM=(select NVL(sum(NINEM), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+bindId+"' ");
		   DBSql.update("update BO_EU_NDJYHZS_TJJT tgt   set tgt.TENM=(select NVL(sum(TENM), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+bindId+"' ");
		   DBSql.update("update BO_EU_NDJYHZS_TJJT tgt   set tgt.ELEVENM=(select NVL(sum(ELEVENM), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+bindId+"' ");
		   DBSql.update("update BO_EU_NDJYHZS_TJJT tgt   set tgt.TWELVEM=(select NVL(sum(TWELVEM), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+bindId+"' ");
		   DBSql.update("update BO_EU_NDJYHZS_TJJT tgt   set tgt.ONEM=(select NVL(sum(ONEM), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+bindId+"' ");
		   DBSql.update("update BO_EU_NDJYHZS_TJJT tgt   set tgt.TWOM=(select NVL(sum(TWOM), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+bindId+"' ");
		   DBSql.update("update BO_EU_NDJYHZS_TJJT tgt   set tgt.YSTZJ=(select NVL(sum(YSTZJ), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+bindId+"' ");
		   DBSql.update("update BO_EU_NDJYHZS_TJJT tgt   set tgt.NDHD=(select NVL(sum(NDHD), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+bindId+"' ");
		   
		   String table="BO_EU_NDJYHZS_TJJT";
		   baseUtil.hxzxsSumNDDCL(bindId, table, "JEW");
		   baseUtil.hxzxsSumNDDCL(bindId, table, "NDYSHJ");
		   baseUtil.hxzxsSumNDDCL(bindId, table, "DYZX");
		   baseUtil.hxzxsSumNDDCL(bindId, table, "YSTZJ");
		   baseUtil.hxzxsSumNDDCL(bindId, table, "NDHD");
		   
//		   DBSql.update("UPDATE BO_EU_NDJYHZS_TJJT  SET JEW = (SELECT  SUM(JEW) FROM BO_EU_NDJYHZS_TJJT  WHERE  BINDID='"+processInst.getId()+"' AND  BM like '2.8.%' ) WHERE BM='2.8' and bindid='"+processInst.getId()+"'");
//		   DBSql.update("UPDATE BO_EU_NDJYHZS_TJJT  SET JEW = (SELECT  SUM(JEW) FROM BO_EU_NDJYHZS_TJJT  WHERE  BINDID='"+processInst.getId()+"' AND  BM in ('2.1','2.2','2.3','2.4','2.9','2.10') ) -  (SELECT  SUM(JEW) FROM BO_EU_NDJYHZS_TJJT  WHERE  BINDID='"+processInst.getId()+"' AND  BM in ('2.5','2.6','2.7','2.8','2.11') )  WHERE BM='2.12' and bindid='"+processInst.getId()+"'");
//		   DBSql.update("UPDATE BO_EU_NDJYHZS_TJJT  SET JEW = NVL((SELECT  SUM(JEW) FROM BO_EU_NDJYHZS_TJJT  WHERE  BINDID='"+processInst.getId()+"' AND  BM in ('3.1') ) , 0) * 0.3  WHERE BM='2.2' and bindid='"+processInst.getId()+"'");
//		   
//		   DBSql.update("UPDATE BO_EU_NDJYHZS_TJJT  SET NDYSHJ = NVL(JEW, 0) + NVL(YSTZJ, 0) WHERE (JEW IS NOT NULL OR YSTZJ IS NOT NULL) and bindid='"+processInst.getId()+"'");
////		        String HJywjh =DBSql.getString("SELECT sum(HJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1','1.2')");
//		        DBSql.update("update BO_EU_JTTB_Z set  HJ='"+HJywjh+"'  where  BINDID='"+bindId+"' AND BM ='1'");
//		        
//		        String HJzjjh =DBSql.getString("SELECT sum(HJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3')");
//		        DBSql.update("update BO_EU_JTTB_Z set  HJ='"+HJzjjh+"'  where  BINDID='"+bindId+"' AND BM ='2'");
//	        
		   String strFormUrl = SDK.getFormAPI().getFormURL("", me.getSessionId(), processInst.getId(), taskInst.getId(),
				   1, "", "", "");
		   JSONObject joUrl = new JSONObject();
		   joUrl.put("formUrl", strFormUrl);
		   ro.ok("集团提报发起成功!");
		   ro.setData(joUrl);
		   
		   return ro.toString();
	   }
	   //天九集团预算提报执行
	   @Mapping("com.awspaas.user.apps.fundingplan.jtYStbhz_TJS")
	   public String htordjYSChangeS(UserContext me , String bindid) {
		   
	       String year1 = DBSql.getString("SELECT  SSYF  FROM  BO_EU_NDJYHZM_TJJT  WHERE  BINDID='"+bindid+"'");
		   String strTitle = me.getUserName() + "发起的"+year1+"天九集团预算执行报表";
		   //天九集团预算汇总
		   String strProcessdefid = "obj_aa9fde910a5a46dfa24de3f6e4c9bf6e";
		   String strAccount = me.getUID();
		   
		   
		   ResponseObject ro = ResponseObject.newOkResponse();
		   ProcessInstance processInst = SDK.getProcessAPI().createProcessInstance(strProcessdefid, strAccount,
				   strTitle);
		   TaskInstance taskInst = (TaskInstance) SDK.getProcessAPI().start(processInst).fetchActiveTasks().get(0);
		   SDK.getBOAPI().query("BO_EU_NDJYHZM_TJJT").bindId(bindid).copyTo("BO_EU_TJJTYS_HZ_M", processInst).addNewData("JBR", strAccount).addNewData("BID", bindid).addNewData("SPDH", SDK.getRuleAPI().executeAtScript("@getyyyymmdd()@sequence(@year@month@date()BO_EU_TJJTYS_HZ_M,5,0,1)")).exec();
		   SDK.getBOAPI().query("BO_EU_NDJYHZS_TJJT").bindId(bindid).copyTo("BO_EU_TJJTZX_HZ_S", processInst).exec();
		   SDK.getTaskAPI().setTrash(taskInst.getId(), false);
		   SDK.getProcessAPI().setTrash(processInst.getId(), false);
		   
		   String strFormUrl = SDK.getFormAPI().getFormURL("", me.getSessionId(), processInst.getId(), taskInst.getId(),
				   1, "", "", "");
		   JSONObject joUrl = new JSONObject();
		   joUrl.put("formUrl", strFormUrl);
		   ro.ok("天九集团预算汇总发起成功!");
		   ro.setData(joUrl); 
		   
		   
		   return ro.toString();
	   }
	   //集团预算执行提报
	   @Mapping("com.awspaas.user.apps.fundingplan.jtYStbhz_YDSST")
	   public String jtYStbhz_YDSSTChangeS(UserContext me , String bindid) {
		   
		  
		   
		   String strTitle = me.getUserName() + "发起的业务集团月度执行数审批流";
		   String strProcessdefid = "obj_fdc1b5a8b9c94ea9b3fc325a79d42846";
		   String strAccount = me.getUID();
		   
		   
		   ResponseObject ro = ResponseObject.newOkResponse();
		   ProcessInstance processInst = SDK.getProcessAPI().createProcessInstance(strProcessdefid, strAccount,
				   strTitle);
		   TaskInstance taskInst = (TaskInstance) SDK.getProcessAPI().start(processInst).fetchActiveTasks().get(0);
		   SDK.getTaskAPI().setTrash(taskInst.getId(), false);
		   SDK.getProcessAPI().setTrash(processInst.getId(), false);
		   
		   
		   // 获取当前时间
		   Date currentDate = new Date();
		   // 定义日期格式
		   SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd");
		   
		   SDK.getBOAPI().query("BO_EU_1769762790931").bindId(bindid).copyTo("BO_EU_YWYDZX_M", processInst).addNewData("YSZXY", YsBaseUtil.mounthPY(sdf.format(currentDate))).addNewData("ZXORYS", "1").addNewData("JBR", strAccount).addNewData("SPDH", SDK.getRuleAPI().executeAtScript("@getyyyymmdd()@sequence(@year@month@date()BO_EU_YWYDZX_M,5,0,1)")).exec();
		   SDK.getBOAPI().query("BO_EU_NDJYHZ_JT").bindId(bindid).copyTo("BO_EU_YWYDZX_S", processInst).exec();
		   
	        
		   //		        
//		        String HJywjh =DBSql.getString("SELECT sum(HJ)   from   BO_EU_YS_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1','1.2')");
//		        DBSql.update("update BO_EU_YS_JTTB_Z set  HJ='"+HJywjh+"'  where  BINDID='"+bindId+"' AND BM ='1'");
//		        
//		        String HJzjjh =DBSql.getString("SELECT sum(HJ)   from   BO_EU_YS_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3')");
//		        DBSql.update("update BO_EU_YS_JTTB_Z set  HJ='"+HJzjjh+"'  where  BINDID='"+bindId+"' AND BM ='2'");
//	        
		   String strFormUrl = SDK.getFormAPI().getFormURL("", me.getSessionId(), processInst.getId(), taskInst.getId(),
				   1, "", "", "");
		   JSONObject joUrl = new JSONObject();
		   joUrl.put("formUrl", strFormUrl);
		   ro.ok("预算月度汇总小表（业务集团）发起成功!");
		   ro.setData(joUrl);
		   
		   return ro.toString();
	   }
}

