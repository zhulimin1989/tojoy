package com.tojoy.apps.fundingplan.event;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.Calendar;
import java.util.List;

import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListenerInterface;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.tojoy.apps.fundingplan.util.baseUtil;

public class TJNDYSSaveAfter extends ExecuteListener implements ExecuteListenerInterface {
    @Override
    public String getDescription() {
        return "天九年度预算计算环节";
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
        System.out.println("com.tojoy.apps.fundingplan.event.TJNDYSSaveAfter_CWGTX:"+"开始！！！！！！！！！！！！！ ");
        System.out.println("com.tojoy.apps.fundingplan.event.TJNDYSSaveAfter_CWGTX——bindId:"+bindId);
        
        String  bind=DBSql.getString("SELECT  BID  FROM  BO_EU_NDJYHZM_TJJT  WHERE  BINDID='"+bindId+"'");
        
        
 	   DBSql.update("update BO_EU_NDJYHZS_TJJT tgt   set tgt.FOURM=(select NVL(sum(FOURM), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+bindId+"' and tgt.BM not in('1.2','2.12','4.4')");
	   DBSql.update("update BO_EU_NDJYHZS_TJJT tgt   set tgt.FIVEM=(select NVL(sum(FIVEM), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+bindId+"' and tgt.BM not in('1.2','2.12','4.4')");
	   DBSql.update("update BO_EU_NDJYHZS_TJJT tgt   set tgt.SIXM=(select NVL(sum(SIXM), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+bindId+"' and tgt.BM not in('1.2','2.12','4.4')");
	   DBSql.update("update BO_EU_NDJYHZS_TJJT tgt   set tgt.SEVENM=(select NVL(sum(SEVENM), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+bindId+"' and tgt.BM not in('1.2','2.12','4.4')");
	   DBSql.update("update BO_EU_NDJYHZS_TJJT tgt   set tgt.EIGHTM=(select NVL(sum(EIGHTM), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+bindId+"' and tgt.BM not in('1.2','2.12','4.4')");
	   DBSql.update("update BO_EU_NDJYHZS_TJJT tgt   set tgt.NINEM=(select NVL(sum(NINEM), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+bindId+"' and tgt.BM not in('1.2','2.12','4.4')");
	   DBSql.update("update BO_EU_NDJYHZS_TJJT tgt   set tgt.TENM=(select NVL(sum(TENM), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+bindId+"' and tgt.BM not in('1.2','2.12','4.4')");
	   DBSql.update("update BO_EU_NDJYHZS_TJJT tgt   set tgt.ELEVENM=(select NVL(sum(ELEVENM), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+bindId+"' and tgt.BM not in('1.2','2.12','4.4')");
	   DBSql.update("update BO_EU_NDJYHZS_TJJT tgt   set tgt.TWELVEM=(select NVL(sum(TWELVEM), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+bindId+"' and tgt.BM not in('1.2','2.12','4.4')");
	   DBSql.update("update BO_EU_NDJYHZS_TJJT tgt   set tgt.ONEM=(select NVL(sum(ONEM), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+bindId+"' and tgt.BM not in('1.2','2.12','4.4')");
	   DBSql.update("update BO_EU_NDJYHZS_TJJT tgt   set tgt.TWOM=(select NVL(sum(TWOM), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+bindId+"' and tgt.BM not in('1.2','2.12','4.4')");
	 
	   DBSql.update("update BO_EU_NDJYHZS_TJJT tgt   set tgt.THREEM=(select NVL(sum(THREEM), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+bindId+"' and tgt.BM not in('1.2','2.12','4.4')");
	   
       
        
//        DBSql.update("update  BO_EU_NDJYHZS_TJJT  set  JEW=(select sum(JEW) from BO_EU_NDJYHZS_TJJT where BINDID='"+bindId+"' and BM  like '%2.8.%' )   where BM='2.8' and BINDID='"+bindId+"' ");
//        DBSql.update("update  BO_EU_NDJYHZS_TJJT  set  NDYSHJ=(select sum(NDYSHJ) from BO_EU_NDJYHZS_TJJT where BINDID='"+bindId+"' and BM  like '%2.8.%' )   where BM='2.8' and BINDID='"+bindId+"' ");
//        DBSql.update("update  BO_EU_NDJYHZS_TJJT  set  ONEM=(select sum(ONEM) from BO_EU_NDJYHZS_TJJT where BINDID='"+bindId+"' and BM  like '%2.8.%' )   where BM='2.8' and BINDID='"+bindId+"' ");
//        DBSql.update("update  BO_EU_NDJYHZS_TJJT  set  TWOM=(select sum(TWOM) from BO_EU_NDJYHZS_TJJT where BINDID='"+bindId+"' and BM  like '%2.8.%' )   where BM='2.8' and BINDID='"+bindId+"' ");
//        DBSql.update("update  BO_EU_NDJYHZS_TJJT  set  THREEM=(select sum(THREEM) from BO_EU_NDJYHZS_TJJT where BINDID='"+bindId+"' and BM  like '%2.8.%' )   where BM='2.8' and BINDID='"+bindId+"' ");
//        DBSql.update("update  BO_EU_NDJYHZS_TJJT  set  FOURM=(select sum(FOURM) from BO_EU_NDJYHZS_TJJT where BINDID='"+bindId+"' and BM  like '%2.8.%' )   where BM='2.8' and BINDID='"+bindId+"' ");
//        DBSql.update("update  BO_EU_NDJYHZS_TJJT  set  FIVEM=(select sum(FIVEM) from BO_EU_NDJYHZS_TJJT where BINDID='"+bindId+"' and BM  like '%2.8.%' )   where BM='2.8' and BINDID='"+bindId+"' ");
//        DBSql.update("update  BO_EU_NDJYHZS_TJJT  set  SIXM=(select sum(SIXM) from BO_EU_NDJYHZS_TJJT where BINDID='"+bindId+"' and BM  like '%2.8.%' )   where BM='2.8' and BINDID='"+bindId+"' ");
//        DBSql.update("update  BO_EU_NDJYHZS_TJJT  set  SEVENM=(select sum(SEVENM) from BO_EU_NDJYHZS_TJJT where BINDID='"+bindId+"' and BM  like '%2.8.%' )   where BM='2.8' and BINDID='"+bindId+"' ");
//        DBSql.update("update  BO_EU_NDJYHZS_TJJT  set  EIGHTM=(select sum(EIGHTM) from BO_EU_NDJYHZS_TJJT where BINDID='"+bindId+"' and BM  like '%2.8.%' )   where BM='2.8' and BINDID='"+bindId+"' ");
//        DBSql.update("update  BO_EU_NDJYHZS_TJJT  set  NINEM=(select sum(NINEM) from BO_EU_NDJYHZS_TJJT where BINDID='"+bindId+"' and BM  like '%2.8.%' )   where BM='2.8' and BINDID='"+bindId+"' ");
//        DBSql.update("update  BO_EU_NDJYHZS_TJJT  set  TENM=(select sum(TENM) from BO_EU_NDJYHZS_TJJT where BINDID='"+bindId+"' and BM  like '%2.8.%' )   where BM='2.8' and BINDID='"+bindId+"' ");
//        DBSql.update("update  BO_EU_NDJYHZS_TJJT  set  ELEVENM=(select sum(ELEVENM) from BO_EU_NDJYHZS_TJJT where BINDID='"+bindId+"' and BM  like '%2.8.%' )   where BM='2.8' and BINDID='"+bindId+"' ");
//        DBSql.update("update  BO_EU_NDJYHZS_TJJT  set  TWELVEM=(select sum(TWELVEM) from BO_EU_NDJYHZS_TJJT where BINDID='"+bindId+"' and BM  like '%2.8.%' )   where BM='2.8' and BINDID='"+bindId+"' ");
//    	
//        DBSql.update("update  BO_EU_NDJYHZS_TJJT  set  JEW=(select JEW*0.3 from BO_EU_NDJYHZS_TJJT where BINDID='"+bindId+"' and BM ='3.1' )   where BM='2.2' and BINDID='"+bindId+"' ");
//        DBSql.update("update  BO_EU_NDJYHZS_TJJT  set  NDYSHJ=(select NDYSHJ*0.3 from BO_EU_NDJYHZS_TJJT where BINDID='"+bindId+"' and BM ='3.1' )   where BM='2.2' and BINDID='"+bindId+"' ");
//        DBSql.update("update  BO_EU_NDJYHZS_TJJT  set  ONEM=(select ONEM*0.3 from BO_EU_NDJYHZS_TJJT where BINDID='"+bindId+"' and BM ='3.1' )   where BM='2.2' and BINDID='"+bindId+"' ");
//        DBSql.update("update  BO_EU_NDJYHZS_TJJT  set  TWOM=(select TWOM*0.3 from BO_EU_NDJYHZS_TJJT where BINDID='"+bindId+"' and BM ='3.1' )   where BM='2.2' and BINDID='"+bindId+"' ");
//        DBSql.update("update  BO_EU_NDJYHZS_TJJT  set  THREEM=(select THREEM*0.3 from BO_EU_NDJYHZS_TJJT where BINDID='"+bindId+"' and BM ='3.1' )   where BM='2.2' and BINDID='"+bindId+"' ");
//        DBSql.update("update  BO_EU_NDJYHZS_TJJT  set  FOURM=(select FOURM*0.3 from BO_EU_NDJYHZS_TJJT where BINDID='"+bindId+"' and BM ='3.1' )   where BM='2.2' and BINDID='"+bindId+"' ");
//        DBSql.update("update  BO_EU_NDJYHZS_TJJT  set  FIVEM=(select FIVEM*0.3 from BO_EU_NDJYHZS_TJJT where BINDID='"+bindId+"' and BM ='3.1' )   where BM='2.2' and BINDID='"+bindId+"' ");
//        DBSql.update("update  BO_EU_NDJYHZS_TJJT  set  SIXM=(select SIXM*0.3 from BO_EU_NDJYHZS_TJJT where BINDID='"+bindId+"' and BM ='3.1' )   where BM='2.2' and BINDID='"+bindId+"' ");
//        DBSql.update("update  BO_EU_NDJYHZS_TJJT  set  SEVENM=(select SEVENM*0.3 from BO_EU_NDJYHZS_TJJT where BINDID='"+bindId+"' and BM ='3.1' )   where BM='2.2' and BINDID='"+bindId+"' ");
//        DBSql.update("update  BO_EU_NDJYHZS_TJJT  set  EIGHTM=(select EIGHTM*0.3 from BO_EU_NDJYHZS_TJJT where BINDID='"+bindId+"' and BM ='3.1' )   where BM='2.2' and BINDID='"+bindId+"' ");
//        DBSql.update("update  BO_EU_NDJYHZS_TJJT  set  NINEM=(select NINEM*0.3 from BO_EU_NDJYHZS_TJJT where BINDID='"+bindId+"' and BM ='3.1' )   where BM='2.2' and BINDID='"+bindId+"' ");
//        DBSql.update("update  BO_EU_NDJYHZS_TJJT  set  TENM=(select TENM*0.3 from BO_EU_NDJYHZS_TJJT where BINDID='"+bindId+"' and BM ='3.1' )   where BM='2.2' and BINDID='"+bindId+"' ");
//        DBSql.update("update  BO_EU_NDJYHZS_TJJT  set  ELEVENM=(select ELEVENM*0.3 from BO_EU_NDJYHZS_TJJT where BINDID='"+bindId+"' and BM ='3.1' )   where BM='2.2' and BINDID='"+bindId+"' ");
//        DBSql.update("update  BO_EU_NDJYHZS_TJJT  set  TWELVEM=(select TWELVEM*0.3 from BO_EU_NDJYHZS_TJJT where BINDID='"+bindId+"' and BM ='3.1' )   where BM='2.2' and BINDID='"+bindId+"' ");
//    
//        DBSql.update("update  BO_EU_NDJYHZS_TJJT  set  NDYSHJ=NVL(JEW, 0)+NVL(YSTZJ, 0) where "
//        		+ "BINDID='"+bindId+"'  ");
//        
//        baseUtil.hxzxsSum(bindId,"BO_EU_NDJYHZS_TJJT","ONEM"); 
//        baseUtil.hxzxsSum(bindId,"BO_EU_NDJYHZS_TJJT","TWOM"); 
//        baseUtil.hxzxsSum(bindId,"BO_EU_NDJYHZS_TJJT","THREEM"); 
//        baseUtil.hxzxsSum(bindId,"BO_EU_NDJYHZS_TJJT","FOURM"); 
//        baseUtil.hxzxsSum(bindId,"BO_EU_NDJYHZS_TJJT","FIVEM"); 
//        baseUtil.hxzxsSum(bindId,"BO_EU_NDJYHZS_TJJT","SIXM"); 
//        baseUtil.hxzxsSum(bindId,"BO_EU_NDJYHZS_TJJT","SEVENM"); 
//        baseUtil.hxzxsSum(bindId,"BO_EU_NDJYHZS_TJJT","EIGHTM"); 
//        baseUtil.hxzxsSum(bindId,"BO_EU_NDJYHZS_TJJT","NINEM"); 
//        baseUtil.hxzxsSum(bindId,"BO_EU_NDJYHZS_TJJT","TENM"); 
//        baseUtil.hxzxsSum(bindId,"BO_EU_NDJYHZS_TJJT","ELEVENM"); 
//        baseUtil.hxzxsSum(bindId,"BO_EU_NDJYHZS_TJJT","TWELVEM"); 
//        baseUtil.hxzxsSum(bindId,"BO_EU_NDJYHZS_TJJT","JEW"); 
//        baseUtil.hxzxsSum(bindId,"BO_EU_NDJYHZS_TJJT","NDYSHJ"); 
        
        
        
        DBSql.update("update  BO_EU_NDJYHZS_TJJT  set  LYSJZX=NVL(ONEM, 0) + NVL(TWOM, 0) + NVL(THREEM, 0) + NVL(FOURM, 0) + NVL(FIVEM, 0) + NVL(SIXM, 0) + NVL(SEVENM, 0) + NVL(EIGHTM, 0) + NVL(NINEM, 0) + NVL(TENM, 0) + NVL(ELEVENM, 0) + NVL(TWELVEM, 0) where  BINDID='"+bindId+"' ");
//        DBSql.update("update  BO_EU_NDJYHZS_TJJT  set  LYSJZX=(select sum(LYSJZX) from BO_EU_NDJYHZS_TJJT where BINDID='"+bindId+"' and BM  like '%2.8.%' )   where BM='2.8' and BINDID='"+bindId+"' ");
//        
//        DBSql.update("update  BO_EU_NDJYHZS_TJJT  set  LYSJZX=(select sum(LYSJZX) from BO_EU_NDJYHZS_TJJT where BINDID='"+bindId+"' and BM  in ('2.1','2.2','2.3','2.4','2.9','2.10'))-(select sum(LYSJZX) from BO_EU_NDJYHZS_TJJT where BINDID='"+bindId+"' and BM  in ('2.5','2.6','2.7','2.8','2.11'))   where BM='2.12' and BINDID='"+bindId+"' ");
//        baseUtil.hxzxsSum(bindId,"BO_EU_NDJYHZS_TJJT","LYSJZX"); 
       
        String ETSql="select * from  BO_EU_NDJYHZS_TJJT  where bindid='"+bindId+"' ";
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
    	 			
    	 	       DBSql.update(" update   BO_EU_NDJYHZS_TJJT  set  NDYSDC='"+NDYSDC+"'  where  ID='"+ID+"' ");
    	 			} catch (NumberFormatException e) {
    	 	            // 处理字符串格式不正确的情况
    	 	            System.err.println("字符串格式错误，无法转换为BigDecimal: " + e.getMessage());
    	 	        }
    	 			
    	 			
    	 		     }
    	 		}
    	 	
    	 	
    	 	
//    		// 获取当前日期
//    		LocalDate currentDate = LocalDate.now();
//    		int currentYear = currentDate.getYear();
//    		int currentMonth = currentDate.getMonthValue();
//    		
//    		String result;
//    		if (currentMonth < 3) {
//    			// 如果当前月份小于3，输出（当前年-1）'03'-'当前年' '02'
//    			String startYear = String.valueOf(currentYear - 1);
//    			result = startYear + "03-" + currentYear + "02";
//    		} else {
//    			// 如果当前月份大于3，输出'2026' '03'-'2027' '02'
//    			String startYear = String.valueOf(currentYear);
//    			String endYear = String.valueOf(currentYear + 1);
//    			result = startYear + "03-" + endYear + "02";
//    		}
//        	
//    		String Lname=mounthP();
//    		
//    		
//    		 //资金计划BINDID
//    	     String  ONEBINDID="update  BO_EU_NDJYHZS_TJJT  set  DYZX="+Lname+"  where  bindid in ( select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  )";		
//    	     //资金集团计划BINDID
//    	     String  TWOBINDID="update  BO_EU_NDJYHZ_JT  set  DYZX="+Lname+"  where  bindid in  (select  bindid  from  BO_EU_1769762790931  where  SSYF='"+result+"')";
//    	     
//    	     //天九集团计划BINDID
//    	     String  THREEBINDID="update  BO_EU_NDJYHZS_TJJT  set  DYZX="+Lname+"  where  bindid  in (select  bindid  from  BO_EU_NDJYHZM_TJJT  where  SSYF='"+result+"' )";
//    	    
//    	     
//    	     System.out.println("com.tojoy.apps.fundingplan.event.YSZXSaveAfter_CWGTX_ONEBINDID:"+ONEBINDID);
//    	     System.out.println("com.tojoy.apps.fundingplan.event.YSZXSaveAfter_CWGTX_TWOBINDID:"+TWOBINDID);
//    	     System.out.println("com.tojoy.apps.fundingplan.event.YSZXSaveAfter_CWGTX_THREEBINDID:"+THREEBINDID);
//    	 
//    	     
//    	     
//    		DBSql.update(ONEBINDID);
//    		DBSql.update(TWOBINDID);
//    		DBSql.update(THREEBINDID);
         
            System.out.println("com.tojoy.apps.fundingplan.event.TJNDYSSaveAfter_CWGTX:"+"结束！！！！！！！！！！！！！ "); 
    }
  //需要回写的月份
  	public static String mounthP(){
  		  
  		Calendar cal = Calendar.getInstance();
  		int month = cal.get(Calendar.MONTH) ; // Calendar.MONTH返回的值是从0开始计数的，所以需要加1
  		System.out.println(month);
  		if(month==0){
  			month=12;
  		}
  		String  Lname="";
  		if(month==1){
  			Lname="ONEM";
  		}
  		
  		if(month==2){
  			Lname="TWOM";
  		}
  		
  		if(month==3){
  			Lname="THREEM";
  		}
  		
  		if(month==4){
  			Lname="FOURM";
  		}
  		
  		if(month==5){
  			Lname="FIVEM";
  		}
  		
  		if(month==6){
  			Lname="SIXM";
  		}
  		
  		if(month==7){
  			Lname="SEVENM";
  		}
  		
  		if(month==8){
  			Lname="EIGHTM";
  		}
  		
  		if(month==9){
  			Lname="NINEM";
  		}
  		
  		if(month==10){
  			Lname="TENM";
  		}
  		if(month==11){
  			Lname="ELEVENM";
  		}
  		if(month==12){
  			Lname="TWELVEM";
  		}
  		
  		return Lname;
  	}
}
