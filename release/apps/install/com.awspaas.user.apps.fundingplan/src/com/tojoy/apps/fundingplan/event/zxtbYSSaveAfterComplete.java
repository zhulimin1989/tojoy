package com.tojoy.apps.fundingplan.event;

import java.util.List;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListenerInterface;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;

public class zxtbYSSaveAfterComplete extends ExecuteListener implements ExecuteListenerInterface {
    @Override
    public String getDescription() {
        return "业务线提报计算表单中数据";
    }

    @Override
    public String getProvider() {
        return "梁雪冬";
    }

    @Override
    public String getVersion() {
        return "1.0";
    }

    public void execute(ProcessExecutionContext ctx) throws Exception {
    	//获取bindId 
        String bindId = ctx.getProcessInstance().getId();
        
        //业务线提报明细
        String YWXTB=DBSql.getString("select  COUNT(*) from  BO_EU_YWXTB_M  where  bindid='"+bindId+"'");
        
        
        
        	
        	 DBSql.update("delete  from  BO_EU_YWXTB_M  where  bindid='"+bindId+"'");
        	
        	 DBSql.update("delete  from  BO_EU_ZJYWTB_SYT  where  bindid='"+bindId+"'");   
        	  SDK.getBOAPI().query("BO_EU_YWXTB_MYT").bindId(bindId).copyTo("BO_EU_YWXTB_M", bindId).exec();
        	  SDK.getBOAPI().query("BO_EU_NDJY_ZBWH").copyTo("BO_EU_ZJYWTB_SYT", bindId).exec();
              
              String dictSql = "select * from BO_EU_XJLR_ZJYT where bindid='"+bindId+"'  ";
              System.out.println("zxtbYSSaveAfterComplete_dictSql3:"+dictSql);
              
              List<RowMap> dictRowMaps = DBSql.getMaps(dictSql);
    	      if  (dictRowMaps != null && dictRowMaps.size() > 0) {
    	    	  
    	      for (RowMap boData : dictRowMaps) {
    	    	  //预算和资金科目
    	          String YSZJKM = boData.getString("YSZJKM");

    	          if (YSZJKM == null) { YSZJKM = ""; }
    	 
    	          //预算金额
    	          String YSJE = boData.getString("YSJE");
    	          
    	          if(YSZJKM.endsWith("经营到款")){
    	        	  YSZJKM="经营收入"; 
    	          }
    	          
    	          if(YSZJKM.endsWith("内部结算到款")){
    	        	  YSZJKM="内部结算收入"; 
    	          }
    	          if(YSZJKM.endsWith("战略项目到款")){
    	        	  YSZJKM="战略项目净到款V3"; 
    	          }
    	          
    	          //说明
    	          String SM = boData.getString("SM");
    		        BO boFkbxm = new BO();
    		        String ID = DBSql.getString("select ID from  BO_EU_ZJYWTB_SYT where ZBMC='"+YSZJKM+"' and  bindid='"+bindId+"'");
//  	  		        boFkbxm.set("ID", ID); // 
//    		        boFkbxm.set("OZBMC", YSZJKM); // 一级指标名称
//    		        boFkbxm.set("JEW", YSJE); // 金额（万元）
//    		        boFkbxm.set("SM", SM); // 说明
//    		        boFkbxm.set("SZLX", "到款"); // 说明
//    		        SDK.getBOAPI().update("BO_EU_ZJYWTB_SYT", boFkbxm);
//    	 
    		        System.out.println("zxtbYSSaveAfterComplete3:"+"update BO_EU_ZJYWTB_SYT  set  OZBMC='"+YSZJKM+"', JEW='"+YSJE+"',SM='"+SM+"',SZLX='到款'  where ID='"+ID+"'");
    		        if (ID != null && !ID.isEmpty()) { DBSql.update("update BO_EU_ZJYWTB_SYT  set  OZBMC='"+YSZJKM+"', JEW='"+YSJE+"',SM='"+SM+"',SZLX='到款'  where ID='"+ID+"'"); }
    	      }
    	     }
            
    	      
    	       dictSql = "select * from BO_EU_XJZC_XJYT where bindid='"+bindId+"'  ";
    	        System.out.println("zxtbYSSaveAfterComplete_dictSql4:"+dictSql);
    	       dictRowMaps = DBSql.getMaps(dictSql);
    	      if  (dictRowMaps != null && dictRowMaps.size() > 0) {
    	    	  for (RowMap boData : dictRowMaps) {
    	    		  //预算和资金科目
    	    		  String YSZJKM = boData.getString("YSZJKM");

    	          if (YSZJKM == null) { YSZJKM = ""; }
    	    		  
    	    		  
    	    		     if(YSZJKM.endsWith("经营到款")){
    	    	        	  YSZJKM="经营收入"; 
    	    	          }
    	    	          
    	    	          if(YSZJKM.endsWith("内部结算到款")){
    	    	        	  YSZJKM="内部结算收入"; 
    	    	          }
    	    	          if(YSZJKM.endsWith("战略项目到款")){
    	    	        	  YSZJKM="战略项目净到款V3"; 
    	    	          }
    	    	          
    	    		  //预算金额
    	    		  String YSJE = boData.getString("YSJE");
    	    		  
    	    		  //说明
    	    		  String SM = boData.getString("SM");
    	    		  BO boFkbxm = new BO();
    	    		   String ID = DBSql.getString("select ID from  BO_EU_ZJYWTB_SYT where ZBMC='"+YSZJKM+"'  and  bindid='"+bindId+"'");
//    	    		   boFkbxm.set("ID", ID); // 
//    	    		  boFkbxm.set("OZBMC", YSZJKM); // 一级指标名称
//    	    		  boFkbxm.set("JEW", YSJE); // 金额（万元）
//    	    		  boFkbxm.set("SM", SM); // 说明
//    	    		  boFkbxm.set("SZLX", "付款"); // 说明
//    	    		  SDK.getBOAPI().update("BO_EU_ZJYWTB_SYT", boFkbxm);
    	  	  		  if (ID != null && !ID.isEmpty()) { DBSql.update("update BO_EU_ZJYWTB_SYT  set  OZBMC='"+YSZJKM+"', JEW='"+YSJE+"',SM='"+SM+"',SZLX='付款'  where ID='"+ID+"'"); }
    	  	  		  System.out.println("zxtbYSSaveAfterComplete4:"+"update BO_EU_ZJYWTB_SYT  set  OZBMC='"+YSZJKM+"', JEW='"+YSJE+"',SM='"+SM+"',SZLX='到款'  where ID='"+ID+"'");
    	    	  }
    	      }
    	      

   	       dictSql = "select * from BO_EU_BCZL_ZJYT where bindid='"+bindId+"'  ";
   	        System.out.println("zxtbYSSaveAfterComplete_dictSql5:"+dictSql);
   	       dictRowMaps = DBSql.getMaps(dictSql);
    	      if  (dictRowMaps != null && dictRowMaps.size() > 0) {
    	    	  for (RowMap boData : dictRowMaps) {
    	    		  //预算和资金科目
    	    		  String YSZJKM = boData.getString("YSZJKM");

    	          if (YSZJKM == null) { YSZJKM = ""; }
    	    		  
    	    		     if(YSZJKM.endsWith("经营到款")){
    	    	        	  YSZJKM="经营收入"; 
    	    	          }
    	    	          
    	    	          if(YSZJKM.endsWith("内部结算到款")){
    	    	        	  YSZJKM="内部结算收入"; 
    	    	          }
    	    	          if(YSZJKM.endsWith("战略项目到款")){
    	    	        	  YSZJKM="战略项目净到款V3"; 
    	    	          }
    	    	          
    	    		  
    	    		  //预算金额
    	    		  String YSJE = boData.getString("YSJE");
    	    		  
    	    		  //说明
    	    		  String SM = boData.getString("SM");
    	    		  String ID = DBSql.getString("select ID from  BO_EU_ZJYWTB_SYT where ZBMC='"+YSZJKM+"'  and  bindid='"+bindId+"'");
//    	    		   boFkbxm.set("ID", ID); // 
//    	    		  boFkbxm.set("OZBMC", YSZJKM); // 一级指标名称
//    	    		  boFkbxm.set("JEW", YSJE); // 金额（万元）
//    	    		  boFkbxm.set("SM", SM); // 说明
//    	    		  boFkbxm.set("SZLX", "付款"); // 说明
//    	    		  SDK.getBOAPI().update("BO_EU_ZJYWTB_SYT", boFkbxm);
    	    		  if (ID != null && !ID.isEmpty()) { DBSql.update("update BO_EU_ZJYWTB_SYT  set  OZBMC='"+YSZJKM+"', JEW='"+YSJE+"',SM='"+SM+"',SZLX='付款'  where ID='"+ID+"'"); }
    	    		  System.out.println("zxtbYSSaveAfterComplete4:"+"update BO_EU_ZJYWTB_SYT  set  OZBMC='"+YSZJKM+"', JEW='"+YSJE+"',SM='"+SM+"',SZLX='到款'  where ID='"+ID+"'");
    	    	  }
    	      }
        	
        }     
       
   
    
}
