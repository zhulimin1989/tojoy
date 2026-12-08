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

public class BcToPassJob implements IJob {
	public void execute(JobExecutionContext arg0) throws JobExecutionException {
		
		 String dicSql = "select * from BO_EU_YWXTB_MT ";
		 List<RowMap> dicRowMaps = DBSql.getMaps(dicSql);
	      if  (dicRowMaps != null && dicRowMaps.size() > 0) {
	      for (RowMap boDataDic : dicRowMaps) { 
	    	  
	     String  bindId=boDataDic.getString("BINDID");
	     
	     DBSql.update("delete  from   BO_EU_ZJYWTB_ST  where  bindid='"+bindId+"' ");
		 
		  String dictSql = "select * from BO_EU_XJLR_ZJT where bindid='"+bindId+"'";
	      List<RowMap> dictRowMaps = DBSql.getMaps(dictSql);
	      if  (dictRowMaps != null && dictRowMaps.size() > 0) {
	      for (RowMap boData : dictRowMaps) {
	    	  //预算和资金科目
	          String YSZJKM = boData.getString("YSZJKM");
	 
	          //预算金额
	          String YSJE = boData.getString("YSJE");
	          
	          //说明
	          String SM = boData.getString("SM");
	          //企服对应科目
	          String QFKM = boData.getString("QFKM");
		        BO boFkbxm = new BO();
		        boFkbxm.set("OZBMC", YSZJKM); // 一级指标名称
		        boFkbxm.set("JEW", YSJE); // 金额（万元）
		        boFkbxm.set("SM", SM); // 说明
		        boFkbxm.set("SZLX", "到款"); // 说明
		        boFkbxm.set("QFKM", QFKM); // 企服对应科目
	            SDK.getBOAPI().create("BO_EU_ZJYWTB_ST", boFkbxm, bindId, "admin");
	 
	 
	      }
	     }
        
	      
	       dictSql = "select * from BO_EU_XJZC_XJT where bindid='"+bindId+"'";
	       dictRowMaps = DBSql.getMaps(dictSql);
	      if  (dictRowMaps != null && dictRowMaps.size() > 0) {
	    	  for (RowMap boData : dictRowMaps) {
	    
	    		  
	    		  //预算和资金科目
		          String YSZJKM = boData.getString("YSZJKM");
		 
		          //预算金额
		          String YSJE = boData.getString("YSJE");
		          
		          //说明
		          String SM = boData.getString("SM");
		          //企服对应科目
		          String QFKM = boData.getString("QFKM");
			        BO boFkbxm = new BO();
			        boFkbxm.set("OZBMC", YSZJKM); // 一级指标名称
			        boFkbxm.set("JEW", YSJE); // 金额（万元）
			        boFkbxm.set("SM", SM); // 说明
			        boFkbxm.set("SZLX", "付款"); // 说明
			        boFkbxm.set("QFKM", QFKM); // 企服对应科目
		            SDK.getBOAPI().create("BO_EU_ZJYWTB_ST", boFkbxm, bindId, "admin");
		 
	    		  
	    	  }
	      }
	  	      
	      }
	    }          
	     
	}
	
	
	//需要回写的月份
		public static String mounthP(){
			  
			Calendar cal = Calendar.getInstance();
			int month = cal.get(Calendar.MONTH) + 2; // Calendar.MONTH返回的值是从0开始计数的，所以需要加1
			System.out.println(month);
			String  Lname="";
			if(month==1){
				Lname="ONE";
			}
			
			if(month==2){
				Lname="TWO";
			}
			
			if(month==3){
				Lname="THREE";
			}
			
			if(month==4){
				Lname="FOUR";
			}
			
			if(month==5){
				Lname="FIVE";
			}
			
			if(month==6){
				Lname="SIX";
			}
			
			if(month==7){
				Lname="SEVEN";
			}
			
			if(month==8){
				Lname="EIGHT";
			}
			
			if(month==9){
				Lname="NINE";
			}
			
			if(month==10){
				Lname="TEN";
			}
			if(month==11){
				Lname="ELEVEN";
			}
			if(month==12){
				Lname="TWELVE";
			}
			
			return Lname;
		}
	    
}