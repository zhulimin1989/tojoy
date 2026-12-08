package com.tojoy.apps.fundingplan.event;

import java.util.List;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListenerInterface;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.tojoy.apps.fundingplan.util.baseUtil;

public class TZAfterCompleteTH extends ExecuteListener implements ExecuteListenerInterface {
    @Override
    public String getDescription() {
        return "调整调剂申请单回写";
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
        
        String strState = ctx.getProcessInstance().getControlState();
        if ("end".equals(strState)) {
        	
            //获取bindId 
          	 BO boHtzb = ctx.getBO("BO_EU_ADJUST");
          	String SSYF = boHtzb.getString("YSQJ") ;
          	String YWX = boHtzb.getString("YWX") ;
          	 //集团
			 String  SSJT = DBSql.getString("select SSJT from   BO_EU_YWXWH  where YWX='"+YWX+"'");
          	
            String dictSql = "select * from BO_EU_ADJUST_C where bindid='"+bindId+"'";
            List<RowMap> dictRowMaps = DBSql.getMaps(dictSql);
    		// 收款信息
            if  (dictRowMaps != null && dictRowMaps.size() > 0) {
            	   for (RowMap boData : dictRowMaps) {
            		   String TZYF=boData.getString("TZYF");
            		   String TZJE=boData.getString("TZJE");
            		 //业务类型名称
            		   String YSZJKM=boData.getString("ZBMC");
            		   
            			 //天九集团计划BINDID
        		       String  THREEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJYHZM_TJJT  where  SSYF='"+SSYF+"' ORDER BY CREATEDATE DESC");
            		    	   DBSql.update("update BO_EU_NDJYHZS_TJJT SET YSTZJ=NVL(YSTZJ,0)+"+TZJE+"   where  bindid='"+THREEBINDID+"'  and   ZBMC='"+YSZJKM+"'");
            		    	   DBSql.update("update BO_EU_NDJYHZS_TJJT SET NDYSHJ= NVL(NDYSHJ,0) + "+TZJE+"  where  bindid='"+THREEBINDID+"'   and   ZBMC='"+YSZJKM+"'");
//            		    	   baseUtil.hxzxsSum(THREEBINDID,"BO_EU_NDJYHZS_TJJT","YSTZJ"); 
//            			  	   baseUtil.hxzxsSum(THREEBINDID,"BO_EU_NDJYHZS_TJJT","NDYSHJ"); 
            		    	   
            			  	   
            				   String table="BO_EU_NDJYHZS_TJJT";
            				   baseUtil.hxzxsSumNDDCL(THREEBINDID, table, "YSTZJ");
            				   baseUtil.hxzxsSumNDDCL(THREEBINDID, table, "JEW");
            				   baseUtil.hxzxsSumNDDCL(THREEBINDID, table, "NDYSHJ");
            				   baseUtil.hxzxsSumNDDCL(THREEBINDID, table, "DYZX");
            				   baseUtil.hxzxsSumNDDCL(THREEBINDID, table, "NDHD");
            				   
            		    	//资金集团计划BINDID
            			  	String  TWOBINDID=DBSql.getString("select  bindid  from  BO_EU_1769762790931  where  SSYF='"+SSYF+"'  and  SSJT='"+SSJT+"' ORDER BY CREATEDATE DESC");
                  			  	 
                			  	   
                		    	   DBSql.update("update BO_EU_NDJYHZ_JT SET YSTZJ=NVL(YSTZJ,0)+"+TZJE+"    where  bindid='"+TWOBINDID+"'  and   ZBMC='"+YSZJKM+"'");
                		    	   DBSql.update("update BO_EU_NDJYHZ_JT SET NDYSHJ= NVL(NDYSHJ,0) + "+TZJE+"  where  bindid='"+TWOBINDID+"'  and   ZBMC='"+YSZJKM+"'");

//                		    	 baseUtil.hxzxsSum(TWOBINDID,"BO_EU_NDJYHZ_JT","YSTZJ"); 
//                			  	 baseUtil.hxzxsSum(TWOBINDID,"BO_EU_NDJYHZ_JT","NDYSHJ"); 
                			  	 
                			  	 
                 				    table="BO_EU_NDJYHZ_JT";
                 				    baseUtil.hxzxsSumNDDCL(TWOBINDID, table, "YSTZJ");
                				   baseUtil.hxzxsSumNDDCL(TWOBINDID, table, "JEW");
                				   baseUtil.hxzxsSumNDDCL(TWOBINDID, table, "NDYSHJ");
                				   baseUtil.hxzxsSumNDDCL(TWOBINDID, table, "DYZX");
                				   baseUtil.hxzxsSumNDDCL(TWOBINDID, table, "NDHD");
                				   
            		   
                			  	 //资金集团计划BINDID
                			  	 String  ONEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+SSYF+"'  and  SSJT='"+SSJT+"'  and TBZX='"+YWX+"' ORDER BY CREATEDATE DESC");
                			  	 
                			  	 
                			  	 DBSql.update("update BO_EU_NDJY_S SET YSTZJ=NVL(YSTZJ,0)+"+TZJE+"    where  bindid='"+ONEBINDID+"'  and   ZBMC='"+YSZJKM+"'");
                			  	 DBSql.update("update BO_EU_NDJY_S SET NDYSHJ= NVL(NDYSHJ,0) + "+TZJE+"  where  bindid='"+ONEBINDID+"'  and   ZBMC='"+YSZJKM+"'");
                			  	 
//                			  	 baseUtil.hxzxsSum(ONEBINDID,"BO_EU_NDJY_S","YSTZJ"); 
//                			  	 baseUtil.hxzxsSum(ONEBINDID,"BO_EU_NDJY_S","NDYSHJ"); 
                			  	 
             				    table="BO_EU_NDJY_S";
             				    baseUtil.hxzxsSumNDDCL(ONEBINDID, table, "YSTZJ");
             				   baseUtil.hxzxsSumNDDCL(ONEBINDID, table, "JEW");
             				   baseUtil.hxzxsSumNDDCL(ONEBINDID, table, "NDYSHJ");
             				   baseUtil.hxzxsSumNDDCL(ONEBINDID, table, "DYZX");
                			  	 
            	     }		   
            		   
            	   }  	
            }

    }
    
	
    
}
