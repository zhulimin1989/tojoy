package com.tojoy.apps.fundingplan.event;

import java.util.List;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.tojoy.apps.fundingplan.util.baseUtil;

public class KGJSApplyCompletedAfterTH extends ExecuteListener
{
  public String getDescription()
  {
    return "控股服务结算结束后触发执行数回写";
  }

  public String getProvider()
  {
    return "梁雪冬";
  }

  public String getVersion()
  {
    return "3.0";
  }

  public void execute(ProcessExecutionContext ctx) throws Exception
  {
    String strState = ctx.getProcessInstance().getControlState();
    String  bindId =ctx.getProcessInstance().getId();
	//获取对公付款主表信息
    if ("end".equals(strState)) {
        //获取bindId 
   	 BO boHtzb = ctx.getBO("BO_EU_KGJS_M");
   	 String  JSYF=boHtzb.getString("JSYF");
 	 String ETSql="select * from  BO_EU_KJGJS_S  where bindid='"+bindId+"' ";
 	 String yf= baseUtil.extractMonth(JSYF); 
 	
 	String result;
 	result=boHtzb.getString("SSYF");
// 	// 获取当前日期
// 	LocalDate currentDate = LocalDate.now();
// 	int currentYear = currentDate.getYear();
// 	int currentMonth = currentDate.getMonthValue(); 
//	if (currentMonth < 3) {
//		// 如果当前月份小于3，输出（当前年-1）'03'-'当前年' '02'
//		String startYear = String.valueOf(currentYear - 1);
//		result = startYear + "03-" + currentYear + "02";
//	} else {
//		// 如果当前月份大于3，输出'2026' '03'-'2027' '02'
//		String startYear = String.valueOf(currentYear);
//		String endYear = String.valueOf(currentYear + 1);
//		result = startYear + "03-" + endYear + "02";
//	}
 	 
   	List<RowMap> dataLists = DBSql.getMaps(ETSql);
 	if  (dataLists != null && dataLists.size() > 0) {
 		for (RowMap rowMaps : dataLists) {
 			String YWX=rowMaps.getString("YWX");
 			String DETAILED_AMOUNT=rowMaps.getString("JSJE");
 			String SSJT=rowMaps.getString("SSJT");
 			 
 		     String LYSJZXsql="";
 		     String DYZXsql="";
 		     String yfsql="";
 			
 			//资金计划BINDID
 			String  ONEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"'  ORDER BY CREATEDATE DESC");
 			//资金集团计划BINDID
 			String  TWOBINDID=DBSql.getString("select  bindid  from  BO_EU_1769762790931  where  SSYF='"+result+"'  and  SSJT='"+SSJT+"'  ORDER BY CREATEDATE DESC");
 			
 			//天九集团计划BINDID
 			String  THREEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJYHZM_TJJT  where  SSYF='"+result+"'  ORDER BY CREATEDATE DESC");
 	
 			String YSZJKM="总部管理费分摊";
 		     if(YWX.endsWith("集团事务")){
 		    	LYSJZXsql="update  BO_EU_NDJY_S  set LYSJZX =" +"  NVL(LYSJZX, 0)-"+DETAILED_AMOUNT +" where bindid='"+ONEBINDID+"' and ZBMC='"+YSZJKM+"'";
 		    	DYZXsql="update  BO_EU_NDJY_S  set DYZX =" +"  NVL(DYZX, 0)-"+DETAILED_AMOUNT  +" where bindid='"+ONEBINDID+"' and ZBMC='"+YSZJKM+"'";
 		    	yfsql="update  BO_EU_NDJY_S  set "+yf+" =  -"+DETAILED_AMOUNT  +" where bindid='"+ONEBINDID+"' and ZBMC='"+YSZJKM+"'";
	   	         
 		     }else{
 		    	LYSJZXsql="update  BO_EU_NDJY_S  set LYSJZX =" +" NVL( LYSJZX, 0)+"+DETAILED_AMOUNT +" where bindid='"+ONEBINDID+"' and ZBMC='"+YSZJKM+"'";
 		    	 DYZXsql="update  BO_EU_NDJY_S  set DYZX =" +"  NVL(DYZX, 0)+"+DETAILED_AMOUNT +" where bindid='"+ONEBINDID+"' and ZBMC='"+YSZJKM+"'";
 		    	yfsql="update  BO_EU_NDJY_S  set "+yf+" =  "+DETAILED_AMOUNT +" where bindid='"+ONEBINDID+"' and ZBMC='"+YSZJKM+"'";
  	   	         
 		     }
 		     
 		    System.out.println("com.tojoy.apps.fundingplan.event.KGJSApplyCompletedAfterTH.LYSJZXsql:"+LYSJZXsql);   
 			 System.out.println("com.tojoy.apps.fundingplan.event.KGJSApplyCompletedAfterTH.DYZXsql:"+DYZXsql);   
 			 System.out.println("com.tojoy.apps.fundingplan.event.KGJSApplyCompletedAfterTHl.yfsql:"+yfsql);   
 			 System.out.println("com.tojoy.apps.fundingplan.event.KGJSApplyCompletedAfterTHl.ONEBINDID:"+ONEBINDID);   
 			 System.out.println("com.tojoy.apps.fundingplan.event.KGJSApplyCompletedAfterTHl.ONEBINDIDsql:"+"select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"' ORDER BY CREATEDATE DESC");   
 			 System.out.println("com.tojoy.apps.fundingplan.event.KGJSApplyCompletedAfterTHl.TWOBINDID:"+TWOBINDID);   
 			 System.out.println("com.tojoy.apps.fundingplan.event.KGJSApplyCompletedAfterTHl.TWOBINDIDsql:"+"select  bindid  from  BO_EU_1769762790931  where  SSYF='"+result+"'  and  SSJT='"+SSJT+"' ORDER BY CREATEDATE DESC");   
 			 System.out.println("com.tojoy.apps.fundingplan.event.KGJSApplyCompletedAfterTHl.THREEBINDID:"+THREEBINDID);   
 			 System.out.println("com.tojoy.apps.fundingplan.event.KGJSApplyCompletedAfterTHl.THREEBINDIDsql:"+"select  bindid  from  BO_EU_NDJYHZM_TJJT  where  SSYF='"+result+"'  ORDER BY CREATEDATE DESC");   
 			 DBSql.update(LYSJZXsql);
 			 DBSql.update(DYZXsql);
 			 DBSql.update(yfsql);
 		     
 			String bind=DBSql.getString("select  BIND   from  BO_EU_1769762790931  where bindid ='"+TWOBINDID+"' ");
 			//更新集团数据
 			DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt.LYSJZX=(select NVL(sum(LYSJZX), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
 			DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt.DYZX=(select NVL(sum(DYZX), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
 			DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt."+yf+"=(select NVL(sum("+yf+") , 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
 			//更新天九数据
 			DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt.LYSJZX=(select NVL(sum(LYSJZX), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+THREEBINDID+"' ");
 			DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt.DYZX=(select NVL(sum(DYZX), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+THREEBINDID+"' ");
 			DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt."+yf+" =(select NVL(sum("+yf+") , 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+THREEBINDID+"' ");
 		 
 		}
 	}
    
    }
  }
  
  
}