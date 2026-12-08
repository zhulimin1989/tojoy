package com.tojoy.apps.fundingplan.event;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Date;
import java.util.List;

import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListenerInterface;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;
import com.tojoy.apps.fundingplan.util.baseUtil;

public class YSZXTAfterCompleteTH extends ExecuteListener implements ExecuteListenerInterface {
    @Override
    public String getDescription() {
        return "年度经营预算（财务官执行回写）";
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
        String bid=DBSql.getString("select  BIND  FROM  BO_EU_NDJY_MS  WHERE  bindid='"+bindId+"'  ");
        DBSql.update("delete  from  BO_EU_NDJY_S  where  bindid='"+bid+"'");
    	System.out.println("Open Declaration com.tojoy.apps.fundingplan.event.YSZXTAfterCompleteTH_bid:"+bid);
    	String result=DBSql.getString("select  SSYF  FROM  BO_EU_NDJY_M  WHERE  bindid='"+bid+"'  ");
    	String YWX=DBSql.getString("select  TBZX  FROM  BO_EU_NDJY_M  WHERE  bindid='"+bid+"'  ");
    	String SSJT=DBSql.getString("select  SSJT  FROM  BO_EU_NDJY_M  WHERE  bindid='"+bid+"'  ");
    	
        SDK.getBOAPI().query("BO_EU_NDJY_S").bindId(bindId).copyTo("BO_EU_NDJY_S", bid).exec();
        System.out.println("Open Declaration com.tojoy.apps.fundingplan.event.YSZXTAfterCompleteTH_bindId:"+bindId);
        //资金计划BINDID
        String  ONEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"' ORDER BY CREATEDATE DESC" );
        //资金集团计划BINDID
        String  TWOBINDID=DBSql.getString("select  bindid  from  BO_EU_1769762790931  where  SSYF='"+result+"'  and  SSJT='"+SSJT+"' ORDER BY CREATEDATE DESC");
        
        //天九集团计划BINDID
        String  THREEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJYHZM_TJJT  where  SSYF='"+result+"' ORDER BY CREATEDATE DESC");
		
 	   String bind=DBSql.getString("select  BIND   from  BO_EU_1769762790931  where bindid ='"+TWOBINDID+"' ");
 	   //更新集团数据
 	   DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt.JEW=(select NVL(sum(JEW), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
 	   DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt.NDYSHJ=(select NVL(sum(NDYSHJ), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
 	   DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt.LYSJZX=(select NVL(sum(LYSJZX), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
 	   DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt.DYZX=(select NVL(sum(DYZX), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
 	   DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt.THREEM=(select NVL(sum(THREEM), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
 	   DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt.FOURM=(select NVL(sum(FOURM), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
 	   DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt.FIVEM=(select NVL(sum(FIVEM), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
 	   DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt.SIXM=(select NVL(sum(SIXM), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
 	   DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt.SEVENM=(select NVL(sum(SEVENM), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
 	   DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt.EIGHTM=(select NVL(sum(EIGHTM), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
 	   DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt.NINEM=(select NVL(sum(NINEM), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
 	   DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt.TENM=(select NVL(sum(TENM), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
 	   DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt.ELEVENM=(select NVL(sum(ELEVENM), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
 	   DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt.TWELVEM=(select NVL(sum(TWELVEM), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
 	   DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt.ONEM=(select NVL(sum(ONEM), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
 	   DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt.TWOM=(select NVL(sum(TWOM), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
// 	   DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt."+yf+" =(select NVL(sum("+yf+" ), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
 	   baseUtil.UpdateData(TWOBINDID,"BO_EU_NDJYHZ_JT"); 
 	   
 	  baseUtil.hxzxsSum(TWOBINDID,"BO_EU_NDJYHZ_JT","ONEM"); 
      baseUtil.hxzxsSum(TWOBINDID,"BO_EU_NDJYHZ_JT","TWOM"); 
      baseUtil.hxzxsSum(TWOBINDID,"BO_EU_NDJYHZ_JT","THREEM"); 
      baseUtil.hxzxsSum(TWOBINDID,"BO_EU_NDJYHZ_JT","FOURM"); 
      baseUtil.hxzxsSum(TWOBINDID,"BO_EU_NDJYHZ_JT","FIVEM"); 
      baseUtil.hxzxsSum(TWOBINDID,"BO_EU_NDJYHZ_JT","SIXM"); 
      baseUtil.hxzxsSum(TWOBINDID,"BO_EU_NDJYHZ_JT","SEVENM"); 
      baseUtil.hxzxsSum(TWOBINDID,"BO_EU_NDJYHZ_JT","EIGHTM"); 
      baseUtil.hxzxsSum(TWOBINDID,"BO_EU_NDJYHZ_JT","NINEM"); 
      baseUtil.hxzxsSum(TWOBINDID,"BO_EU_NDJYHZ_JT","TENM"); 
      baseUtil.hxzxsSum(TWOBINDID,"BO_EU_NDJYHZ_JT","ELEVENM"); 
      baseUtil.hxzxsSum(TWOBINDID,"BO_EU_NDJYHZ_JT","TWELVEM"); 
      baseUtil.hxzxsSum(TWOBINDID,"BO_EU_NDJYHZ_JT","JEW"); 
      baseUtil.hxzxsSum(TWOBINDID,"BO_EU_NDJYHZ_JT","NDYSHJ"); 
      DBSql.update(" update BO_EU_NDJYHZ_JT  set LYSJZX= NVL(ONEM, 0)+NVL(TWOM, 0)+NVL(THREEM, 0)+NVL(FOURM, 0)+NVL(FIVEM, 0)+NVL(SIXM, 0)+NVL(SEVENM, 0)+NVL(EIGHTM, 0)+NVL(NINEM, 0)+NVL(TENM, 0)+NVL(ELEVENM, 0)+NVL(TWELVEM, 0)  where  bindid='"+TWOBINDID+"'");
      

      String ETSql="select * from  BO_EU_NDJYHZ_JT  where bindid='"+TWOBINDID+"' ";
  	   	List<RowMap> dataLists = DBSql.getMaps(ETSql);
  	 	if  (dataLists != null && dataLists.size() > 0) {
  	 		for (RowMap rowMaps : dataLists) {
  	 			 try {
  	 				 //累月实际执行
  	 			BigDecimal LYSJZX=new BigDecimal(rowMaps.getString("LYSJZX"));
  	 			     //年度预算
  	 			BigDecimal NDYSHJ=new BigDecimal(rowMaps.getString("NDYSHJ"));
  	 			    //年度预算达成率
  	 			BigDecimal NDYSDC=new BigDecimal("0");
  	 			String ID=rowMaps.getString("ID");  
  	 			
  	 			//预算>0  执行/预算   	 			预算=0  空				预算<0 2-执行/预算
  	 		  
  	 			int res = NDYSHJ.compareTo(BigDecimal.ZERO);

  	 	        if (res > 0) {
  	 	            System.out.println(NDYSHJ + " 大于 0");
  	 	           NDYSDC=LYSJZX.divide(NDYSHJ, 6, RoundingMode.HALF_UP);
  	 	           NDYSDC=NDYSDC.multiply(new BigDecimal("100")).setScale(6, RoundingMode.HALF_UP);
  	 	            
  	 	        } else if (res == 0) {
  	 	        	 NDYSDC=new BigDecimal("0");
  	 	        } else {
  	 	            System.out.println(NDYSHJ + " 小于 0");
  	 	            NDYSDC= LYSJZX.divide(NDYSHJ, 6, RoundingMode.HALF_UP);
  	 	            NDYSDC= new BigDecimal("2").subtract(NDYSDC);
  	 	            NDYSDC=NDYSDC.multiply(new BigDecimal("100")).setScale(6, RoundingMode.HALF_UP);
  	 	        }
  	 			
  	 	       DBSql.update(" update   BO_EU_NDJYHZ_JT  set  NDYSDC='"+NDYSDC+"'  where  ID='"+ID+"' ");
  	 			} catch (NumberFormatException e) {
  	 	            // 处理字符串格式不正确的情况
  	 	            System.err.println("字符串格式错误，无法转换为BigDecimal: " + e.getMessage());
  	 	        }
  	 			
  	 			
  	 		     }
  	 		}
  	 	
      
      
 	   
 	   bind=DBSql.getString("select  bid   from  BO_EU_NDJYHZM_TJJT  where bindid ='"+THREEBINDID+"' ");
 	   //更新天九数据
 	   DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt.LYSJZX=(select NVL(sum(LYSJZX), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+THREEBINDID+"' ");
 	   DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt.LYSJZX=(select NVL(sum(LYSJZX), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+THREEBINDID+"' ");
// 	   DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt."+yf+" =(select NVL(sum("+yf+" ), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+THREEBINDID+"' ");
 	   DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt.THREEM=(select NVL(sum(THREEM), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+THREEBINDID+"' ");
 	   DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt.FOURM=(select NVL(sum(FOURM), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+THREEBINDID+"' ");
 	   DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt.FIVEM=(select NVL(sum(FIVEM), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+THREEBINDID+"' ");
 	   DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt.SIXM=(select NVL(sum(SIXM), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+THREEBINDID+"' ");
 	   DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt.SEVENM=(select NVL(sum(SEVENM), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+THREEBINDID+"' ");
 	   DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt.EIGHTM=(select NVL(sum(EIGHTM), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+THREEBINDID+"' ");
 	   DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt.NINEM=(select NVL(sum(NINEM), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+THREEBINDID+"' ");
 	   DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt.TENM=(select NVL(sum(TENM), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+THREEBINDID+"' ");
 	   DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt.ELEVENM=(select NVL(sum(ELEVENM), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+THREEBINDID+"' ");
 	   DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt.TWELVEM=(select NVL(sum(TWELVEM), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+THREEBINDID+"' ");
 	   DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt.ONEM=(select NVL(sum(ONEM), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+THREEBINDID+"' ");
 	   DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt.TWOM=(select NVL(sum(TWOM), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+THREEBINDID+"' ");
 	  
 	   
 	   
  	  baseUtil.hxzxsSum(THREEBINDID,"BO_EU_NDJYHZS_TJJT","ONEM"); 
      baseUtil.hxzxsSum(THREEBINDID,"BO_EU_NDJYHZS_TJJT","TWOM"); 
      baseUtil.hxzxsSum(THREEBINDID,"BO_EU_NDJYHZS_TJJT","THREEM"); 
      baseUtil.hxzxsSum(THREEBINDID,"BO_EU_NDJYHZS_TJJT","FOURM"); 
      baseUtil.hxzxsSum(THREEBINDID,"BO_EU_NDJYHZS_TJJT","FIVEM"); 
      baseUtil.hxzxsSum(THREEBINDID,"BO_EU_NDJYHZS_TJJT","SIXM"); 
      baseUtil.hxzxsSum(THREEBINDID,"BO_EU_NDJYHZS_TJJT","SEVENM"); 
      baseUtil.hxzxsSum(THREEBINDID,"BO_EU_NDJYHZS_TJJT","EIGHTM"); 
      baseUtil.hxzxsSum(THREEBINDID,"BO_EU_NDJYHZS_TJJT","NINEM"); 
      baseUtil.hxzxsSum(THREEBINDID,"BO_EU_NDJYHZS_TJJT","TENM"); 
      baseUtil.hxzxsSum(THREEBINDID,"BO_EU_NDJYHZS_TJJT","ELEVENM"); 
      baseUtil.hxzxsSum(THREEBINDID,"BO_EU_NDJYHZS_TJJT","TWELVEM"); 
//      baseUtil.hxzxsSum(bindId,"BO_EU_NDJYHZS_TJJT","JEW"); 
//      baseUtil.hxzxsSum(bindId,"BO_EU_NDJYHZS_TJJT","NDYSHJ"); 
 	  baseUtil.UpdateData(THREEBINDID,"BO_EU_NDJYHZS_TJJT"); 

    }
    
    
	//根据所传的字符串转化为日期 月份减1
	public static String mounthP(String dateString){
		  
		   SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM");
		   String newDateString ="";   
		      try {
		          // 将字符串转换为日期
		          Date date = sdf.parse(dateString);
		          
		          // 使用Calendar来增加月份
		          Calendar calendar = Calendar.getInstance();
		          calendar.setTime(date);
		          calendar.add(Calendar.MONTH, -1); //减少1个月
		          
		          // 将增加月份后的日期转换回字符串
		           newDateString = sdf.format(calendar.getTime());
		          System.out.println("新的日期字符串: " + newDateString);
		     
		      } catch (Exception e) {
		          e.printStackTrace();
		      }
		return newDateString;
	}
	
    
}
