package com.tojoy.apps.fundingplan.event;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;

import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListenerInterface;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.tojoy.apps.fundingplan.util.baseUtil;

public class TJJTZXAfterComplete extends ExecuteListener implements ExecuteListenerInterface {
    @Override
    public String getDescription() {
        return "更新序号";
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
        DBSql.update("UPDATE BO_EU_TJJTZX_HZ_S t2  set   t2.XH = ( SELECT t1.XH FROM BO_EU_NDJY_ZBWH t1 WHERE t1.BM = t2.BM) WHERE t2.BINDID = '"+bindId+"' ");
        
        DBSql.update("update  BO_EU_TJJTZX_HZ_S  set  LYSJZX=NVL(ONEM, 0) + NVL(TWOM, 0) + NVL(THREEM, 0) + NVL(FOURM, 0) + NVL(FIVEM, 0) + NVL(SIXM, 0) + NVL(SEVENM, 0) + NVL(EIGHTM, 0) + NVL(NINEM, 0) + NVL(TENM, 0) + NVL(ELEVENM, 0) + NVL(TWELVEM, 0) where  BINDID='"+bindId+"' ");
//        DBSql.update("update  BO_EU_NDJYHZS_TJJT  set  LYSJZX=(select sum(LYSJZX) from BO_EU_NDJYHZS_TJJT where BINDID='"+bindId+"' and BM  like '%2.8.%' )   where BM='2.8' and BINDID='"+bindId+"' ");
//        
//        DBSql.update("update  BO_EU_NDJYHZS_TJJT  set  LYSJZX=(select sum(LYSJZX) from BO_EU_NDJYHZS_TJJT where BINDID='"+bindId+"' and BM  in ('2.1','2.2','2.3','2.4','2.9','2.10'))-(select sum(LYSJZX) from BO_EU_NDJYHZS_TJJT where BINDID='"+bindId+"' and BM  in ('2.5','2.6','2.7','2.8','2.11'))   where BM='2.12' and BINDID='"+bindId+"' ");
//        baseUtil.hxzxsSum(bindId,"BO_EU_NDJYHZS_TJJT","LYSJZX"); 
       
        String ETSql="select * from  BO_EU_TJJTZX_HZ_S  where bindid='"+bindId+"' ";
    	   	List<RowMap> dataLists = DBSql.getMaps(ETSql);
    	 	if  (dataLists != null && dataLists.size() > 0) {
    	 		for (RowMap rowMaps : dataLists) {
    	 			 try {
    	 				 //累月实际执行
    	 			BigDecimal LYSJZX=new BigDecimal(baseUtil.normalizeNumber(rowMaps.getString("LYSJZX")));
    	 			     //年度预算
    	 			BigDecimal NDYSHJ=new BigDecimal(baseUtil.normalizeNumber(rowMaps.getString("NDYSHJ")));
    	 			    //年度预算达成率
    	 			BigDecimal NDYSDC=new BigDecimal("0");
    	 			String ID=rowMaps.getString("ID");  
    	 			
    	 			//预算>0  执行/预算   	 			预算=0  空				预算<0 2-执行/预算
    	 		  
    	 			int result = NDYSHJ.compareTo(BigDecimal.ZERO);

    	 	        if (result > 0) {
    	 	            System.out.println(NDYSHJ + " 大于 0");
    	 	           NDYSDC=LYSJZX.divide(NDYSHJ, 6, RoundingMode.HALF_UP);
    	 	           NDYSDC=NDYSDC.multiply(new BigDecimal("100")).setScale(6, RoundingMode.HALF_UP);
    	 	            
    	 	        } else if (result == 0) {
    	 	        	 NDYSDC=new BigDecimal("0");
    	 	        } else {
    	 	            System.out.println(NDYSHJ + " 小于 0");
    	 	            NDYSDC= LYSJZX.divide(NDYSHJ, 6, RoundingMode.HALF_UP);
    	 	            NDYSDC= new BigDecimal("2").subtract(NDYSDC);
    	 	            NDYSDC=NDYSDC.multiply(new BigDecimal("100")).setScale(6, RoundingMode.HALF_UP);
    	 	        }
    	 			
    	 	       DBSql.update(" update   BO_EU_TJJTZX_HZ_S  set  NDYSDC='"+NDYSDC+"'  where  ID='"+ID+"' ");
    	 			} catch (NumberFormatException e) {
    	 	            // 处理字符串格式不正确的情况
    	 	            System.err.println("字符串格式错误，无法转换为BigDecimal: " + e.getMessage());
    	 	        }
    	 			
    	 			
    	 		     }
    	 		}
    	 	
    	 	
    }
    
	
    
}
