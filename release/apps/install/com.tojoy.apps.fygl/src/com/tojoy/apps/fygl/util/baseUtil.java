//package com.tojoy.apps.fygl.util;
//
//import java.util.Calendar;
//import java.util.List;
//
//import com.actionsoft.bpms.commons.database.RowMap;
//import com.actionsoft.bpms.util.DBSql;
//
//public class baseUtil {//需要回写的月份
//	public static String mounthP(){
//		  
//		Calendar cal = Calendar.getInstance();
//		int month = cal.get(Calendar.MONTH) + 1; // Calendar.MONTH返回的值是从0开始计数的，所以需要加1
//		System.out.println(month);
//		String  Lname="";
//		if(month==1){
//			Lname="ONEM";
//		}
//		
//		if(month==2){
//			Lname="TWOM";
//		}
//		
//		if(month==3){
//			Lname="THREEM";
//		}
//		
//		if(month==4){
//			Lname="FOURM";
//		}
//		
//		if(month==5){
//			Lname="FIVEM";
//		}
//		
//		if(month==6){
//			Lname="SIXM";
//		}
//		
//		if(month==7){
//			Lname="SEVENM";
//		}
//		
//		if(month==8){
//			Lname="EIGHTM";
//		}
//		
//		if(month==9){
//			Lname="NINEM";
//		}
//		
//		if(month==10){
//			Lname="TENM";
//		}
//		if(month==11){
//			Lname="ELEVENM";
//		}
//		if(month==12){
//			Lname="TWELVEM";
//		}
//		
//		return Lname;
//	}
//	
//	
//	
//	
//	
//
	
//          
//	    
//	
//	//计算
//	public static String sumJt(){
//		String sql=" SELECT * from  BO_EU_JTTB_M  WHERE ISEND='1' ";
//	    List<RowMap> dataList1 = DBSql.getMaps(sql);
//	    
//	    if  (dataList1 != null && dataList1.size() > 0) {
//			 for (RowMap rowMap1 : dataList1) {
//				 
//				 String jhid=rowMap1.getString("SSJT");
//				 //明细金额
//				 String SSYF=rowMap1.getString("SSYF");
//		String bindId=DBSql.getString("select bindid from  BO_EU_JTTB_M where SSJT='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ");
//		  
//        DBSql.update("update BO_EU_JTTB_Z tgt   set ONEM=(select NVL(sum(ONEM), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YWXTB_M   WHERE SSJT ='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ) and BM<>'0')  where bindid='"+bindId+"' and BM<>'0' ");
//        DBSql.update("update BO_EU_JTTB_Z tgt   set TWOM=(select NVL(sum(TWOM), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YWXTB_M   WHERE SSJT ='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ) and BM<>'0')  where bindid='"+bindId+"' and BM<>'0' ");
//        DBSql.update("update BO_EU_JTTB_Z tgt   set THREEM=(select NVL(sum(THREEM), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YWXTB_M   WHERE SSJT ='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ) and BM<>'0')  where bindid='"+bindId+"' and BM<>'0' ");
//        DBSql.update("update BO_EU_JTTB_Z tgt   set FOURM=(select NVL(sum(FOURM), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YWXTB_M   WHERE SSJT ='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ) and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
//        DBSql.update("update BO_EU_JTTB_Z tgt   set FIVEM=(select NVL(sum(FIVEM), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YWXTB_M   WHERE SSJT ='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ) and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
//        
//        DBSql.update("update BO_EU_JTTB_Z tgt   set SIXM=(select NVL(sum(SIXM), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YWXTB_M   WHERE SSJT ='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ) and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
//        DBSql.update("update BO_EU_JTTB_Z tgt   set SEVENM=(select NVL(sum(SEVENM), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YWXTB_M   WHERE SSJT ='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ) and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
//        DBSql.update("update BO_EU_JTTB_Z tgt   set EIGHTM=(select NVL(sum(EIGHTM), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YWXTB_M   WHERE SSJT ='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ) and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
//        DBSql.update("update BO_EU_JTTB_Z tgt   set NINEM=(select NVL(sum(NINEM), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YWXTB_M   WHERE SSJT ='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ) and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
//        DBSql.update("update BO_EU_JTTB_Z tgt   set TENM=(select NVL(sum(TENM), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YWXTB_M   WHERE SSJT ='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ) and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
//        DBSql.update("update BO_EU_JTTB_Z tgt   set ELEVENM=(select NVL(sum(ELEVENM), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YWXTB_M   WHERE SSJT ='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ) and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
//        DBSql.update("update BO_EU_JTTB_Z tgt   set TWELVEM=(select NVL(sum(TWELVEM), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YWXTB_M   WHERE SSJT ='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ) and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
//        
//       
//        DBSql.update("update BO_EU_JTTB_Z set  HJM=ONEM+TWOM+THREEM+FOURM+FIVEM+SIXM+SEVENM+EIGHTM+NINEM+TENM+ELEVENM+TWELVEM  where  BINDID='"+bindId+"'");
//			 }
//		}
//        return "";
//	} }
//
//
//





package com.tojoy.apps.fygl.util;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.text.DecimalFormat;
import java.text.SimpleDateFormat;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.Calendar;
import java.util.Date;
import java.util.List;

import org.quartz.JobExecutionException;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.commons.mvc.view.ResponseObject;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;
import com.alipay.sofa.common.profile.StringUtil;

public class baseUtil {
	
	
	
	//回写人力成本及成本费用支出通用执行数	
	public static  void  hxzxsSumNDDCL(String bindId,String table,String yf){
		
		 System.out.println("apps.fundingplan.util.baseUtil.hxzxsSumNDDCL:"+"开始！！！！！！！！！！！！！ ");
	        System.out.println("capps.fundingplan.util.baseUtil.hxzxsSumNDDCL_CWGTX——bindId:"+bindId);
	    
			        DBSql.update("update  "+table+"  set  JEW=(select sum(JEW) from "+table+" where BINDID='"+bindId+"' and BM  like '%2.8.%' )   where BM='2.8' and BINDID='"+bindId+"' ");
			        DBSql.update("update  "+table+"  set  NDYSHJ=(select sum(NDYSHJ) from "+table+" where BINDID='"+bindId+"' and BM  like '%2.8.%' )   where BM='2.8' and BINDID='"+bindId+"' ");
			        DBSql.update("update  "+table+"  set  ONEM=(select sum(ONEM) from "+table+" where BINDID='"+bindId+"' and BM  like '%2.8.%' )   where BM='2.8' and BINDID='"+bindId+"' ");
			        DBSql.update("update  "+table+"  set  TWOM=(select sum(TWOM) from "+table+" where BINDID='"+bindId+"' and BM  like '%2.8.%' )   where BM='2.8' and BINDID='"+bindId+"' ");
			        DBSql.update("update  "+table+"  set  THREEM=(select sum(THREEM) from "+table+" where BINDID='"+bindId+"' and BM  like '%2.8.%' )   where BM='2.8' and BINDID='"+bindId+"' ");
			        DBSql.update("update  "+table+"  set  FOURM=(select sum(FOURM) from "+table+" where BINDID='"+bindId+"' and BM  like '%2.8.%' )   where BM='2.8' and BINDID='"+bindId+"' ");
			        DBSql.update("update  "+table+"  set  FIVEM=(select sum(FIVEM) from "+table+" where BINDID='"+bindId+"' and BM  like '%2.8.%' )   where BM='2.8' and BINDID='"+bindId+"' ");
			        DBSql.update("update  "+table+"  set  SIXM=(select sum(SIXM) from "+table+" where BINDID='"+bindId+"' and BM  like '%2.8.%' )   where BM='2.8' and BINDID='"+bindId+"' ");
			        DBSql.update("update  "+table+"  set  SEVENM=(select sum(SEVENM) from "+table+" where BINDID='"+bindId+"' and BM  like '%2.8.%' )   where BM='2.8' and BINDID='"+bindId+"' ");
			        DBSql.update("update  "+table+"  set  EIGHTM=(select sum(EIGHTM) from "+table+" where BINDID='"+bindId+"' and BM  like '%2.8.%' )   where BM='2.8' and BINDID='"+bindId+"' ");
			        DBSql.update("update  "+table+"  set  NINEM=(select sum(NINEM) from "+table+" where BINDID='"+bindId+"' and BM  like '%2.8.%' )   where BM='2.8' and BINDID='"+bindId+"' ");
			        DBSql.update("update  "+table+"  set  TENM=(select sum(TENM) from "+table+" where BINDID='"+bindId+"' and BM  like '%2.8.%' )   where BM='2.8' and BINDID='"+bindId+"' ");
			        DBSql.update("update  "+table+"  set  ELEVENM=(select sum(ELEVENM) from "+table+" where BINDID='"+bindId+"' and BM  like '%2.8.%' )   where BM='2.8' and BINDID='"+bindId+"' ");
			        DBSql.update("update  "+table+"  set  TWELVEM=(select sum(TWELVEM) from "+table+" where BINDID='"+bindId+"' and BM  like '%2.8.%' )   where BM='2.8' and BINDID='"+bindId+"' ");
			    	
			        DBSql.update("update  "+table+"  set  JEW=(select JEW*0.3 from "+table+" where BINDID='"+bindId+"' and BM ='3.1' )   where BM='2.2' and BINDID='"+bindId+"' ");
			        DBSql.update("update  "+table+"  set  NDYSHJ=(select NDYSHJ*0.3 from "+table+" where BINDID='"+bindId+"' and BM ='3.1' )   where BM='2.2' and BINDID='"+bindId+"' ");
			        DBSql.update("update  "+table+"  set  ONEM=(select ONEM*0.3 from "+table+" where BINDID='"+bindId+"' and BM ='3.1' )   where BM='2.2' and BINDID='"+bindId+"' ");
			        DBSql.update("update  "+table+"  set  TWOM=(select TWOM*0.3 from "+table+" where BINDID='"+bindId+"' and BM ='3.1' )   where BM='2.2' and BINDID='"+bindId+"' ");
			        DBSql.update("update  "+table+"  set  THREEM=(select THREEM*0.3 from "+table+" where BINDID='"+bindId+"' and BM ='3.1' )   where BM='2.2' and BINDID='"+bindId+"' ");
			        DBSql.update("update  "+table+"  set  FOURM=(select FOURM*0.3 from "+table+" where BINDID='"+bindId+"' and BM ='3.1' )   where BM='2.2' and BINDID='"+bindId+"' ");
			        DBSql.update("update  "+table+"  set  FIVEM=(select FIVEM*0.3 from "+table+" where BINDID='"+bindId+"' and BM ='3.1' )   where BM='2.2' and BINDID='"+bindId+"' ");
			        DBSql.update("update  "+table+"  set  SIXM=(select SIXM*0.3 from "+table+" where BINDID='"+bindId+"' and BM ='3.1' )   where BM='2.2' and BINDID='"+bindId+"' ");
			        DBSql.update("update  "+table+"  set  SEVENM=(select SEVENM*0.3 from "+table+" where BINDID='"+bindId+"' and BM ='3.1' )   where BM='2.2' and BINDID='"+bindId+"' ");
			        DBSql.update("update  "+table+"  set  EIGHTM=(select EIGHTM*0.3 from "+table+" where BINDID='"+bindId+"' and BM ='3.1' )   where BM='2.2' and BINDID='"+bindId+"' ");
			        DBSql.update("update  "+table+"  set  NINEM=(select NINEM*0.3 from "+table+" where BINDID='"+bindId+"' and BM ='3.1' )   where BM='2.2' and BINDID='"+bindId+"' ");
			        DBSql.update("update  "+table+"  set  TENM=(select TENM*0.3 from "+table+" where BINDID='"+bindId+"' and BM ='3.1' )   where BM='2.2' and BINDID='"+bindId+"' ");
			        DBSql.update("update  "+table+"  set  ELEVENM=(select ELEVENM*0.3 from "+table+" where BINDID='"+bindId+"' and BM ='3.1' )   where BM='2.2' and BINDID='"+bindId+"' ");
			        DBSql.update("update  "+table+"  set  TWELVEM=(select TWELVEM*0.3 from "+table+" where BINDID='"+bindId+"' and BM ='3.1' )   where BM='2.2' and BINDID='"+bindId+"' ");
			    
			        DBSql.update("update  "+table+"  set  NDYSHJ=NVL(JEW, 0)+NVL(YSTZJ, 0) where "
			        		+ "BINDID='"+bindId+"'  ");
			        
			        baseUtil.hxzxsSum(bindId,table,"ONEM"); 
			        baseUtil.hxzxsSum(bindId,table,"TWOM"); 
			        baseUtil.hxzxsSum(bindId,table,"THREEM"); 
			        baseUtil.hxzxsSum(bindId,table,"FOURM"); 
			        baseUtil.hxzxsSum(bindId,table,"FIVEM"); 
			        baseUtil.hxzxsSum(bindId,table,"SIXM"); 
			        baseUtil.hxzxsSum(bindId,table,"SEVENM"); 
			        baseUtil.hxzxsSum(bindId,table,"EIGHTM"); 
			        baseUtil.hxzxsSum(bindId,table,"NINEM"); 
			        baseUtil.hxzxsSum(bindId,table,"TENM"); 
			        baseUtil.hxzxsSum(bindId,table,"ELEVENM"); 
			        baseUtil.hxzxsSum(bindId,table,"TWELVEM"); 
			        baseUtil.hxzxsSum(bindId,table,"JEW"); 
			        baseUtil.hxzxsSum(bindId,table,"NDYSHJ"); 
			        
			        
			        
			        DBSql.update("update  "+table+"  set  LYSJZX=ONEM+TWOM+THREEM+FOURM+FIVEM+SIXM+SEVENM+EIGHTM+NINEM+TENM+ELEVENM+TWELVEM where  BINDID='"+bindId+"' ");
			        DBSql.update("update  "+table+"  set  LYSJZX=(select sum(LYSJZX) from "+table+" where BINDID='"+bindId+"' and BM  like '%2.8.%' )   where BM='2.8' and BINDID='"+bindId+"' ");
			        
			        DBSql.update("update  "+table+"  set  LYSJZX=(select sum(LYSJZX) from "+table+" where BINDID='"+bindId+"' and BM  in ('2.1','2.2','2.3','2.4','2.9','2.10'))-(select sum(LYSJZX) from "+table+" where BINDID='"+bindId+"' and BM  in ('2.5','2.6','2.7','2.8','2.11'))   where BM='2.12' and BINDID='"+bindId+"' ");
			        baseUtil.hxzxsSum(bindId,table,"LYSJZX"); 
			       
			        String ETSql="select * from  "+table+"  where bindid='"+bindId+"' ";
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
			    	 			
			    	 	       DBSql.update(" update   "+table+"  set  NDYSDC='"+NDYSDC+"'  where  ID='"+ID+"' ");
			    	 			} catch (NumberFormatException e) {
			    	 	            // 处理字符串格式不正确的情况
			    	 	            System.err.println("字符串格式错误，无法转换为BigDecimal: " + e.getMessage());
			    	 	        }
			    	 			
			    	 			
			    	 		     }
			    	 		}
				
		  DBSql.update("update  "+table+" set DYZX="+yf+"  where  bindid='"+bindId+"'"  );
		
	}
  
	//回写人力成本及成本费用支出通用执行数	
	public static  void  hxzxsSum(String bindid,String table,String zname){
		
//		System.out.println("baseUtil.hxzxsSum:bindid_"+bindid+"_table_"+table+"_zname_"+zname);
//		System.out.println("baseUtil.hxzxsSum_2.8"+"update  "+table+"  set  "+zname+"=(select sum("+zname+") from "+table+"  where BINDID='"+bindid+"' and BM  like '%2.8.%' )   where BM='2.8' and BINDID='"+bindid+"' ");
//		System.out.println("baseUtil.hxzxsSum_2.12"+"update  "+table+"  set  "+zname+"=(select sum("+zname+") from "+table+"  where BINDID='"+bindid+"' and BM  in ('2.1','2.2','2.3','2.4','2.9','2.10'))-(select sum("+zname+") from "+table+"  where BINDID='"+bindid+"' and BM  in ('2.5','2.6','2.7','2.8','2.11'))   where BM='2.12' and BINDID='"+bindid+"' ");
		
		DBSql.update("update  "+table+"  set  "+zname+"=(select "+zname+"*0.3 from "+table+"  where BINDID='"+bindid+"' and BM ='3.1' )   where BM='2.2' and BINDID='"+bindid+"' ");
		DBSql.update("update  "+table+"  set  "+zname+"=(select sum("+zname+") from "+table+"  where BINDID='"+bindid+"' and BM  in ('2.1','2.2','2.3','2.4','2.9','2.10'))-(select sum("+zname+") from "+table+"  where BINDID='"+bindid+"' and BM  in ('2.5','2.6','2.7','2.8','2.11'))   where BM='2.12' and BINDID='"+bindid+"' ");
		DBSql.update("update  "+table+"  set  "+zname+"=(select sum("+zname+") from "+table+"  where BINDID='"+bindid+"' and BM  in ('2.12','4.3'))-(select sum("+zname+") from "+table+"  where BINDID='"+bindid+"' and BM  in ('4.2'))   where BM='4.4' and BINDID='"+bindid+"' ");
		
		
	   
		
	}
	
	
	//回写人力成本及成本费用支出通用执行数	
	public static  void  hxzxsDR(){
	     String ETSql="select * from  BO_TJ_RLCBDR_TY  where ZT ='0'  ";
	     
	     List<RowMap> dataLists = DBSql.getMaps(ETSql);
	     if  (dataLists != null && dataLists.size() > 0) {
				 for (RowMap rowMaps : dataLists) {
	
		//付款类型： 1付款   2还款
		 String  PAYMENT_TYPE =  rowMaps.getString("FKLX");
		 //业务线
		 String  YWX = rowMaps.getString("SYX");
		 //付款日期
		 String  FKRQ = rowMaps.getString("FKRQ");
		 
		 String yf="";
		 
          yf=JavaDateParse(FKRQ);
//          yf=mounthP();
		 
		 String  ID=rowMaps.getString("ID");
		
//		 if(YWX.equals("平台集团")||YWX.equals("企服总部")||YWX.equals("网科集团")||YWX.equals("开发板块")||YWX.equals("智慧企服")||(PAYMENT_UNIT.equals("海南天九叁号飞享管理咨询中心（有限合伙）")&&PAYMENT_TYPE.equals("1"))||(PAYMENT_UNIT.equals("海南天九二号飞享管理咨询中心（有限合伙）")&&PAYMENT_TYPE.equals("1"))||(PAYMENT_UNIT.equals("海南天九一号飞享管理咨询中心（有限合伙）")&&PAYMENT_TYPE.equals("1"))||(PAYMENT_UNIT.equals("海南天九五号飞享管理咨询中心（有限合伙）")&&PAYMENT_TYPE.equals("1"))){
//		    	System.out.println("企服暂时不回写！");
//		    }else{
		 //集团
		 String  SSJT = DBSql.getString("SELECT  SSJT  FROM  BO_EU_YWXWH  WHERE  YWX='"+YWX+"'  ");
//		 if(YWX.equals("平台集团")||YWX.equals("企服总部")||YWX.equals("网科集团")||YWX.equals("开发板块")||YWX.equals("智慧企服")){
//			 YWX="集团事务";
//			 SSJT="d07454c6-2f05-4e53-ba3b-9f7f88e25d2e";
//		 }
		 
	     // 获取当前日期
	     LocalDate currentDate = LocalDate.now();
	     
	     // 定义格式化模式为 "yyyy-MM"
	     DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM");
	     
	     // 格式化当前日期为年月格式
	     String formattedDate = currentDate.format(formatter);
	     
	     int currentYear = currentDate.getYear();
	     int currentMonth = currentDate.getMonthValue();
	     
	     String result;
	     if (currentMonth < 3) {
	         // 如果当前月份小于3，输出（当前年-1）'03'-'当前年' '02'
	         String startYear = String.valueOf(currentYear - 1);
	         result = startYear + "03-" + currentYear + "02";
	     } else {
	         // 如果当前月份大于3，输出'2026' '03'-'2027' '02'
	         String startYear = String.valueOf(currentYear);
	         String endYear = String.valueOf(currentYear + 1);
	         result = startYear + "03-" + endYear + "02";
	     }
	     
	     String LYSJZXsql="";
	     String DYZXsql="";
	     String yfsql="";
	     DBSql.update("UPDATE BO_TJ_RLCBDR_TY t2  set   t2.XL_LV2_NM = ( SELECT t1.XL_LV2_NM FROM BO_TJ_XJLLXM_DA t1 WHERE t1.XL_LV3_NM = t2.YWLXSJ) WHERE t2.ID = '"+ID+"' ");
	     //资金计划BINDID
	     String  ONEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"'");
	     //资金集团计划BINDID
	     String  TWOBINDID=DBSql.getString("select  bindid  from  BO_EU_1769762790931  where  SSYF='"+result+"'  and  SSJT='"+SSJT+"'");
	     
	     //天九集团计划BINDID
	     String  THREEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJYHZM_TJJT  where  SSYF='"+result+"'");
	     
					 //业务类型二级
					 String YSZJKM=rowMaps.getString("YWLXEJ");
					 //明细人民币金额
					 String DETAILED_AMOUNT=rowMaps.getString("MXJE");
					 
					  if(YSZJKM.equals("经营到款")){
	    	        	  YSZJKM="经营收入"; 
	    	          }
	    	          
	    	          if(YSZJKM.equals("内部结算收入")){
	    	        	  YSZJKM="内部结算收入"; 
	    	          }
	    	          if(YSZJKM.equals("战略项目到款")){
	    	        	  YSZJKM="战略项目净到款V3"; 
	    	          }
	    	          
	    	          
	    	          String BUSINESS_TYPE=rowMaps.getString("YWLXSJ");
	    				if(BUSINESS_TYPE.equals("代收代付款-外籍人员增值税")){
	    					YSZJKM="咨询服务费用"; 
	    				}
	    				
	    				if(BUSINESS_TYPE.equals("代收代付款-外籍人员企业所得")){
	    					YSZJKM="咨询服务费用"; 
	    				}
	    				
	    				if(BUSINESS_TYPE.equals("个税代扣代缴-劳务报酬所得")){
	    					YSZJKM="劳务费"; 
	    				}
	    				if(BUSINESS_TYPE.equals("个税代扣代缴-离职补偿")){
	    					YSZJKM="招聘解聘费"; 
	    				}
	    				
	    				if(BUSINESS_TYPE.equals("战略项目业务提成")){
	    					YSZJKM="战略项目业务提成"; 
	    				}
	    				
	    				if(BUSINESS_TYPE.equals("战略项目企服结算")){
	    					YSZJKM="战略项目企服结算"; 
	    				}
	    				
	    				
	    				if(BUSINESS_TYPE.equals("个税代扣代缴-利息、股息、红利所得")){
	    					YSZJKM="财务费用"; 
	    				}
	    				if(BUSINESS_TYPE.equals("内部商品收入")||BUSINESS_TYPE.equals("内部服务收入")||BUSINESS_TYPE.equals("内部利息收入")){
	    					YSZJKM="内部结算收入"; 
	    				}
	    				
	    				if(BUSINESS_TYPE.equals("合伙人服务费")){
	    					YSZJKM="合伙人权益兑付成本"; 
	    				}
	    	        	  LYSJZXsql="update  BO_EU_NDJY_S  set LYSJZX =" +" NVL(LYSJZX, 0)+"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid='"+ONEBINDID+"' and ZBMC='"+YSZJKM+"'";
	    	        	  DYZXsql="update  BO_EU_NDJY_S  set DYZX =" +" NVL(DYZX, 0)+"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid='"+ONEBINDID+"' and ZBMC='"+YSZJKM+"'";
	    	        	  yfsql="update  BO_EU_NDJY_S  set "+yf+" =NVL(" +yf+", 0) +"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid='"+ONEBINDID+"' and ZBMC='"+YSZJKM+"'";
	    	         
	    	        	  baseUtil.hxzxsSumNDDCL(ONEBINDID, "BO_EU_NDJY_S",yf);
	    	          System.out.println("com.tojoy.apps.fygl.util.baseUtil.hxzxsDR.LYSJZXsql:"+LYSJZXsql);   
	    	 		 System.out.println("com.tojoy.apps.fygl.util.baseUtil.hxzxsDR.DYZXsql:"+DYZXsql);   
	    	 		 System.out.println("com.tojoy.apps.fygl.util.baseUtil.hxzxsDR.yfsql:"+yfsql);   
	    	 		 DBSql.update(LYSJZXsql);
	    	 		 // DBSql.update(DYZXSql);
	    	 		 DBSql.update(yfsql);
		   String bind=DBSql.getString("select  BIND   from  BO_EU_1769762790931  where bindid ='"+TWOBINDID+"' ");
		   //更新集团数据
		   DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt.LYSJZX=(select NVL(sum(LYSJZX), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
		   DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt.DYZX=(select NVL(sum(DYZX), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
		   DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt."+yf+" =(select NVL(sum("+yf+" ), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
		   baseUtil.hxzxsSumNDDCL(TWOBINDID, "BO_EU_NDJYHZ_JT",yf);
		   
		   
//		   bind=DBSql.getString("select  BID   from  BO_EU_NDJYHZM_TJJT  where bindid ='"+THREEBINDID+"' ");
//		   DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt.LYSJZX=(select NVL(sum(LYSJZX), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+THREEBINDID+"' ");
//		   DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt.LYSJZX=(select NVL(sum(LYSJZX), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+THREEBINDID+"' ");
//		   DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt."+yf+" =(select NVL(sum("+yf+" ), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+THREEBINDID+"' ");
//		   baseUtil.hxzxsSumNDDCL(THREEBINDID, "BO_EU_NDJYHZS_TJJT",yf);
		   
			 BO boFkbxm = new BO();
	 		 boFkbxm.set("YWX", YWX); // 业务线
	 		 boFkbxm.set("SSJT", SSJT); // 业务集团
	 		 boFkbxm.set("JE", StringDivideBy10000(DETAILED_AMOUNT)); // 金额
	 		 boFkbxm.set("SSMK", "回写人力成本及成本费用支出通用执行数"); // 所属月份
	 		 boFkbxm.set("YSZJKM", YSZJKM); //业务类型二级
	 		 boFkbxm.set("SSYF", result); //业务类型二级
	 		 
	 		 boFkbxm.set("LYSJZXsql", LYSJZXsql); //业务类型二级
	 		 boFkbxm.set("DYZXsql", DYZXsql); //业务类型二级
	 		 boFkbxm.set("yfsql", yfsql); //业务类型二级
	 		 boFkbxm.set("ZXLX", "1"); //业务类型二级
	 		 boFkbxm.set("SPDH", ID); //业务类型二级
	 		 SDK.getBOAPI().createDataBO("BO_EU_ZXS_GC", boFkbxm, null);
		   		 
		   DBSql.update("update BO_TJ_RLCBDR_TY     set zt='1' where  ID='"+ID+"' ");
			}	
				 }
	     }
	
	
	//回写收款执行数	
	public static  void  hxzxsSK(String BINDID, BO boFkbxM){
		
//		 //业务线
//		 String  YWX = boFkbxM.getString("YWX");
//		 //所属集团
//		 String  SSJT = boFkbxM.getString("SSJT");
//		 if(YWX.equals("平台集团")||YWX.equals("企服总部")||YWX.equals("网科集团")||YWX.equals("开发板块")||YWX.equals("智慧企服")){
//			 YWX="集团事务";
//			 SSJT="d07454c6-2f05-4e53-ba3b-9f7f88e25d2e";
//		 }
//		 
//		   // 获取当前日期
//	     LocalDate currentDate = LocalDate.now();
//	     
//	     // 定义格式化模式为 "yyyy-MM"
//	     DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM");
//	     
//	     // 格式化当前日期为年月格式
//	     String formattedDate = currentDate.format(formatter);
//	     
//	     int currentYear = currentDate.getYear();
//	     int currentMonth = currentDate.getMonthValue();
//	     
//	     String result;
//	     if (currentMonth < 3) {
//	         // 如果当前月份小于3，输出（当前年-1）'03'-'当前年' '02'
//	         String startYear = String.valueOf(currentYear - 1);
//	         result = startYear + "03-" + currentYear + "02";
//	     } else {
//	         // 如果当前月份大于3，输出'2026' '03'-'2027' '02'
//	         String startYear = String.valueOf(currentYear);
//	         String endYear = String.valueOf(currentYear + 1);
//	         result = startYear + "03-" + endYear + "02";
//	     }
//	     
//	     
//	     
//	     DBSql.update("UPDATE BO_TJ_YC_SK_S t2  set   t2.XL_LV2_NM = ( SELECT t1.XL_LV2_NM FROM BO_TJ_XJLLXM_DA t1 WHERE t1.XL_LV3_NM = t2.XJLMXXM) WHERE t2.BINDID = '"+BINDID+"' ");
//	     String ETSql="select * from  BO_TJ_YC_SK_S  where bindid='"+BINDID+"'  ";
//	     //资金计划BINDID
//	     String  ONEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"'");
//	     //资金集团计划BINDID
//	     String  TWOBINDID=DBSql.getString("select  bindid  from  BO_EU_1769762790931  where  SSYF='"+result+"'  and  SSJT='"+SSJT+"'");
//	     
//	     //天九集团计划BINDID
//	     String  THREEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJYHZM_TJJT  where  SSYF='"+result+"'");
//	     String yf=mounthP();
//	     
//	     List<RowMap> dataLists = DBSql.getMaps(ETSql);
//	     if  (dataLists != null && dataLists.size() > 0) {
//				 for (RowMap rowMaps : dataLists) {
//					 //业务类型二级
//					 String YSZJKM=rowMaps.getString("XL_LV2_NM");
//					 //明细人民币金额
//					 String DETAILED_AMOUNT=rowMaps.getString("SKJE");
//					 
//					  if(YSZJKM.equals("经营到款")){
//	    	        	  YSZJKM="经营收入"; 
//	    	          }
//	    	          
//	    	          if(YSZJKM.equals("内部结算收入")){
//	    	        	  YSZJKM="内部结算收入"; 
//	    	          }
//	    	          if(YSZJKM.equals("战略项目到款")){
//	    	        	  YSZJKM="战略项目净到款V3"; 
//	    	          }
//	    	          
//	    	          
//	    	          String BUSINESS_TYPE=rowMaps.getString("XJLMXXM");
//	    				if(BUSINESS_TYPE.equals("代收代付款-外籍人员增值税")){
//	    					YSZJKM="咨询服务费用"; 
//	    				}
//	    				
//	    				if(BUSINESS_TYPE.equals("代收代付款-外籍人员企业所得")){
//	    					YSZJKM="咨询服务费用"; 
//	    				}
//	    				
//	    				if(BUSINESS_TYPE.equals("个税代扣代缴-劳务报酬所得")){
//	    					YSZJKM="劳务费"; 
//	    				}
//	    				if(BUSINESS_TYPE.equals("个税代扣代缴-离职补偿")){
//	    					YSZJKM="招聘解聘费"; 
//	    				}
//	    				
//	    				if(BUSINESS_TYPE.equals("利息补偿")){
//	    					YSZJKM="财务费用"; 
//	    				}
//	    	   
//	    	          DBSql.update("update  BO_EU_NDJY_S  set LYSJZX =" +" NVL(LYSJZX, 0)+"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid='"+ONEBINDID+"' and ZBMC='"+YSZJKM+"'");
//	    	          DBSql.update("update  BO_EU_NDJY_S  set DYZX =" +"NVL( DYZX, 0)+"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid='"+ONEBINDID+"' and ZBMC='"+YSZJKM+"'");
//	    	          DBSql.update("update  BO_EU_NDJY_S  set "+yf+" =NVL(" +yf+", 0) +"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid='"+ONEBINDID+"' and ZBMC='"+YSZJKM+"'");
//	    	        
//	    	          
//	        }	 				    
//	    }  
//		   
//		   String bind=DBSql.getString("select  BIND   from  BO_EU_1769762790931  where bindid ='"+ONEBINDID+"' ");
//		   //更新集团数据
//		   DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt.LYSJZX=(select NVL(sum(LYSJZX), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
//		   DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt.DYZX=(select NVL(sum(DYZX), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
//		   DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt."+yf+" =(select NVL(sum("+yf+" ), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
//		   bind=DBSql.getString("select  BID   from  BO_EU_NDJYHZM_TJJT  where bindid ='"+THREEBINDID+"' ");
//		   DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt.LYSJZX=(select NVL(sum(LYSJZX), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+THREEBINDID+"' ");
//		   DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt.LYSJZX=(select NVL(sum(LYSJZX), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+THREEBINDID+"' ");
//		   DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt."+yf+" =(select NVL(sum("+yf+" ), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+THREEBINDID+"' ");
//		
}	
	
	//回写经营分摊结算	
	public static  void  hxzxsDG(String BINDID, BO boFkbxM){
		
		 String yf=mounthP();
		
		 //业务线
		 String  YWX = boFkbxM.getString("JRYWX");
		 
	     // 获取当前日期
	     LocalDate currentDate = LocalDate.now();
	     
	     // 定义格式化模式为 "yyyy-MM"
	     DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM");
	     
	     // 格式化当前日期为年月格式
	     String formattedDate = currentDate.format(formatter);
	     
	     int currentYear = currentDate.getYear();
	     int currentMonth = currentDate.getMonthValue();
	     
	     String result;
	     if (currentMonth < 3) {
	         // 如果当前月份小于3，输出（当前年-1）'03'-'当前年' '02'
	         String startYear = String.valueOf(currentYear - 1);
	         result = startYear + "03-" + currentYear + "02";
	     } else {
	         // 如果当前月份大于3，输出'2026' '03'-'2027' '02'
	         String startYear = String.valueOf(currentYear);
	         String endYear = String.valueOf(currentYear + 1);
	         result = startYear + "03-" + endYear + "02";
	     }
		 
		   
		    
		 //结入方业务类型
		 String  JRYWLX = boFkbxM.getString("JRYWLX");
		 
		 //集团
		 String  SSJT = DBSql.getString("select SSJT from   BO_EU_YWXWH  where YWX='"+YWX+"'");
		 
	     //资金计划BINDID
	     String  JRONEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"'");
	     //资金集团计划BINDID
	     String  JRTWOBINDID=DBSql.getString("select  bindid  from  BO_EU_1769762790931  where  SSYF='"+result+"'  and  SSJT='"+SSJT+"'");
	     
	     //天九集团计划BINDID
	     String  JRTHREEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJYHZM_TJJT  where  SSYF='"+result+"'");
	     String  YSZJKM=DBSql.getString(" SELECT XL_LV2_NM from  BO_TJ_XJLLXM_DA WHERE XL_LV3_NM='"+JRYWLX+"'");
	     if(YSZJKM.equals("经营到款")){
       	  YSZJKM="经营收入"; 
         }
         
         if(YSZJKM.equals("内部结算收入")){
       	  YSZJKM="内部结算收入"; 
         }
         if(YSZJKM.equals("战略项目到款")){
       	  YSZJKM="战略项目净到款V3"; 
         }
         
         
     	if(JRYWLX.equals("代收代付款-外籍人员增值税")){
			YSZJKM="咨询服务费用"; 
		}
		
		if(JRYWLX.equals("代收代付款-外籍人员企业所得")){
			YSZJKM="咨询服务费用"; 
		}
		
		if(JRYWLX.equals("个税代扣代缴-劳务报酬所得")){
			YSZJKM="劳务费"; 
		}
		if(JRYWLX.equals("个税代扣代缴-离职补偿")){
			YSZJKM="招聘解聘费"; 
		}
		
		if(JRYWLX.equals("利息补偿")){
			YSZJKM="财务费用"; 
		}
		
		
		if(JRYWLX.equals("合伙人服务费")){
			YSZJKM="合伙人权益兑付成本"; 
		}
	     //接入方金额
		 String DETAILED_AMOUNT=boFkbxM.getString("JSJEHJ");
		 
		 BO boFkbxm = new BO(); 
	     String LYSJZXsql="";
	     String DYZXsql="";
	     String yfsql="";
		
		 if(JRYWLX.indexOf("内部")!=-1){
	     YSZJKM="内部结算收入";
	     if(YWX.equals("平台集团")||YWX.equals("企服总部")||YWX.equals("网科集团")||YWX.equals("开发板块")||YWX.equals("智慧企服")){
	    	 YWX="智慧企服";
			 SSJT="7e004371-dbf1-4129-a685-140d50924720";
		    }
	     //资金计划BINDID
	       JRONEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"'");
	     //资金集团计划BINDID
	       JRTWOBINDID=DBSql.getString("select  bindid  from  BO_EU_1769762790931  where  SSYF='"+result+"'  and  SSJT='"+SSJT+"'");
	     
	     //天九集团计划BINDID
	       JRTHREEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJYHZM_TJJT  where  SSYF='"+result+"'");
	  
	     LYSJZXsql="update  BO_EU_NDJY_S  set LYSJZX =" +" NVL( LYSJZX, 0)+"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid='"+JRONEBINDID+"' and ZBMC='"+YSZJKM+"'";
	     DYZXsql="update  BO_EU_NDJY_S  set DYZX =" +" NVL( DYZX, 0)+"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid='"+JRONEBINDID+"' and ZBMC='"+YSZJKM+"'";
	     yfsql="update  BO_EU_NDJY_S  set "+yf+" = NVL(" +yf+", 0) +"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid='"+JRONEBINDID+"' and ZBMC='"+YSZJKM+"'";
 		 boFkbxm.set("JE", StringDivideBy10000(DETAILED_AMOUNT)); // 金额
		 } 
		 if(JRYWLX.indexOf("战略项目企服结算")!=-1){
			 YSZJKM="战略项目企服结算";	 
			 if(YWX.equals("平台集团")||YWX.equals("企服总部")||YWX.equals("网科集团")||YWX.equals("开发板块")||YWX.equals("智慧企服")){
				 YWX="智慧企服";
				 SSJT="7e004371-dbf1-4129-a685-140d50924720";
			    }
			    //资金计划BINDID
		       JRONEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"'");
		     //资金集团计划BINDID
		       JRTWOBINDID=DBSql.getString("select  bindid  from  BO_EU_1769762790931  where  SSYF='"+result+"'  and  SSJT='"+SSJT+"'");
		     
		     //天九集团计划BINDID
		       JRTHREEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJYHZM_TJJT  where  SSYF='"+result+"'");
		  
			 LYSJZXsql="update  BO_EU_NDJY_S  set LYSJZX =" +"  NVL(LYSJZX, 0)-"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid='"+JRONEBINDID+"' and ZBMC='"+YSZJKM+"'";
			 DYZXsql="update  BO_EU_NDJY_S  set DYZX =" +" NVL( DYZX, 0)-"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid='"+JRONEBINDID+"' and ZBMC='"+YSZJKM+"'";
			 yfsql="update  BO_EU_NDJY_S  set "+yf+" = NVL(" +yf+", 0) -"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid='"+JRONEBINDID+"' and ZBMC='"+YSZJKM+"'";
	 		 boFkbxm.set("JE", "-"+StringDivideBy10000(DETAILED_AMOUNT)); // 金额
		 } 
	     
		 if(JRYWLX.indexOf("内部")==-1&&JRYWLX.indexOf("战略项目企服结算")==-1){
			 
			
			 if(YWX.equals("平台集团")||YWX.equals("企服总部")||YWX.equals("网科集团")||YWX.equals("开发板块")||YWX.equals("智慧企服")){
				 YWX="集团事务";
				 SSJT="d07454c6-2f05-4e53-ba3b-9f7f88e25d2e";
			 }
			    //资金计划BINDID
		       JRONEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"'");
		     //资金集团计划BINDID
		       JRTWOBINDID=DBSql.getString("select  bindid  from  BO_EU_1769762790931  where  SSYF='"+result+"'  and  SSJT='"+SSJT+"'");
		     
		     //天九集团计划BINDID
		       JRTHREEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJYHZM_TJJT  where  SSYF='"+result+"'");
		       LYSJZXsql="update  BO_EU_NDJY_S  set LYSJZX =" +" NVL(LYSJZX, 0)-"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid='"+JRONEBINDID+"' and ZBMC='"+YSZJKM+"'";
		       DYZXsql="update  BO_EU_NDJY_S  set DYZX =" +" NVL(DYZX, 0)-"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid='"+JRONEBINDID+"' and ZBMC='"+YSZJKM+"'";
		       yfsql="update  BO_EU_NDJY_S  set "+yf+" =NVL(" +yf+", 0) -"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid='"+JRONEBINDID+"' and ZBMC='"+YSZJKM+"'";
		 
		 } 
		 
		 
		 
		  	 String  SPDH = DBSql.getString("select DJBH from  BO_TJ_FTJS_M  where  bindid='"+BINDID+"'");

	 	
 		 boFkbxm.set("YWX", YWX); // 业务线
 		 boFkbxm.set("SSJT", SSJT); // 业务集团
 		 
 		 boFkbxm.set("SSMK", "经营分摊结入执行数"); // 所属月份
 		 boFkbxm.set("YSZJKM", YSZJKM); //业务类型二级
 		 boFkbxm.set("SSYF", result); //业务类型二级
 		 boFkbxm.set("LYSJZXsql", LYSJZXsql); //业务类型二级
 		 boFkbxm.set("DYZXsql", DYZXsql); //业务类型二级
 		 boFkbxm.set("yfsql", yfsql); //业务类型二级
 		 boFkbxm.set("ZXLX", "1"); //业务类型二级
 		 boFkbxm.set("SPDH", SPDH); //业务类型二级
 		 SDK.getBOAPI().createDataBO("BO_EU_ZXS_GC", boFkbxm, null);
          
		 
		 System.out.println("com.tojoy.apps.fygl.util.baseUtil.LYSJZXsql:"+LYSJZXsql);   
		 System.out.println("com.tojoy.apps.fygl.util.baseUtil.DYZXsql:"+DYZXsql);   
		 System.out.println("com.tojoy.apps.fygl.util.baseUtil.yfsql:"+yfsql);   
		 DBSql.update(LYSJZXsql);
		 // DBSql.update(DYZXSql);
		 DBSql.update(yfsql);
		 
		 
		 
		  baseUtil.hxzxsSumNDDCL(JRONEBINDID, "BO_EU_NDJY_S",yf);
	     String bind=DBSql.getString("select  BIND   from  BO_EU_1769762790931  where bindid ='"+JRTWOBINDID+"' ");
		   //更新集团数据
		   DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt.LYSJZX=(select NVL(sum(LYSJZX), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+JRTWOBINDID+"' ");
		   DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt.DYZX=(select NVL(sum(DYZX), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+JRTWOBINDID+"' ");
		   DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt."+yf+" =(select NVL(sum("+yf+" ), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+JRTWOBINDID+"' ");
		 
//		   baseUtil.hxzxsSumNDDCL(JRTWOBINDID, "BO_EU_NDJYHZ_JT",yf);
//		   bind=DBSql.getString("select  BID   from  BO_EU_NDJYHZM_TJJT  where bindid ='"+JRTHREEBINDID+"' ");
//		   DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt.LYSJZX=(select NVL(sum(LYSJZX), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+JRTHREEBINDID+"' ");
//		   DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt.LYSJZX=(select NVL(sum(LYSJZX), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+JRTHREEBINDID+"' ");
//		   DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt."+yf+" =(select NVL(sum("+yf+" ), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+JRTHREEBINDID+"' ");
//	     
//		   baseUtil.hxzxsSumNDDCL(JRTHREEBINDID, "BO_EU_NDJYHZS_TJJT",yf);
	     DBSql.update("UPDATE BO_TJ_FTJS_MX t2  set   t2.XL_LV2_NM = ( SELECT t1.XL_LV2_NM FROM BO_TJ_XJLLXM_DA t1 WHERE t1.XL_LV3_NM = t2.FTYWLX) WHERE t2.BINDID = '"+BINDID+"' ");
		    
	     String ETSql="select * from  BO_TJ_FTJS_MX  where bindid='"+BINDID+"'  ";
	     System.out.println("com.tojoy.apps.fygl.util.baseUtil.hxzxsDG:"+ETSql);         
	     List<RowMap> dataLists = DBSql.getMaps(ETSql);
	     if  (dataLists != null && dataLists.size() > 0) {
				 for (RowMap rowMaps : dataLists) {
					 //业务类型二级
					  YSZJKM=rowMaps.getString("XL_LV2_NM");
					  
					  //结出方业务线
				String	  JRYWX=rowMaps.getString("JRYWX");
				//结出方业务类型
				String	  FTYWLX=rowMaps.getString("FTYWLX");
					 //明细人民币金额
					  DETAILED_AMOUNT=rowMaps.getString("JSJE");
					 
					  if(YSZJKM.equals("经营到款")){
	    	        	  YSZJKM="经营收入"; 
	    	          }
	    	          
	    	          if(YSZJKM.equals("内部结算收入")){
	    	        	  YSZJKM="内部结算收入"; 
	    	          }
	    	          if(YSZJKM.equals("战略项目到款")){
	    	        	  YSZJKM="战略项目净到款V3"; 
	    	          }
	    	          
	    	          
	    	          String BUSINESS_TYPE=rowMaps.getString("FTYWLX");
	    				if(BUSINESS_TYPE.equals("代收代付款-外籍人员增值税")){
	    					YSZJKM="咨询服务费用"; 
	    				}
	    				
	    				if(BUSINESS_TYPE.equals("代收代付款-外籍人员企业所得")){
	    					YSZJKM="咨询服务费用"; 
	    				}
	    				
	    				if(BUSINESS_TYPE.equals("个税代扣代缴-劳务报酬所得")){
	    					YSZJKM="劳务费"; 
	    				}
	    				if(BUSINESS_TYPE.equals("个税代扣代缴-离职补偿")){
	    					YSZJKM="招聘解聘费"; 
	    				}
	    				
	    				if(BUSINESS_TYPE.equals("利息补偿")){
	    					YSZJKM="财务费用"; 
	    				}
	    				
	    				if(BUSINESS_TYPE.equals("合伙人服务费")){
	    					YSZJKM="合伙人权益兑付成本"; 
	    				}
	    				
	    				 //资金计划BINDID
	    			     String  ONEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+JRYWX+"'");		
	    			     //资金集团计划BINDID
	    			     String  TWOBINDID=DBSql.getString("select  bindid  from  BO_EU_1769762790931  where  SSYF='"+result+"'  and  SSJT='"+DBSql.getString("select  SSJT  from  BO_EU_YWXWH  where YWX='"+JRYWX+"'")+"'");
	    			     
	    			     //天九集团计划BINDID
	    			     String  THREEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJYHZM_TJJT  where  SSYF='"+result+"'");
	    			     
//	    				 if(FTYWLX.indexOf("内部")!=-1){
//		    				 System.out.println("com.tojoy.apps.fygl.util.baseUtil.LYSJZXsql_Ss: 内部"); 
//	    					 if(JRYWX.equals("平台集团")||JRYWX.equals("企服总部")||JRYWX.equals("网科集团")||JRYWX.equals("开发板块")||JRYWX.equals("智慧企服")){
//	    						 JRYWX="智慧企服";
//	    						 SSJT="7e004371-dbf1-4129-a685-140d50924720";
//	    					    }
//	    					 //资金计划BINDID
//		    			       ONEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+JRYWX+"'");		
//		    			     //资金集团计划BINDID
//		    			       TWOBINDID=DBSql.getString("select  bindid  from  BO_EU_1769762790931  where  SSYF='"+result+"'  and  SSJT='"+DBSql.getString("select  SSJT  from  BO_EU_YWXWH  where YWX='"+JRYWX+"'")+"'");
//		    			     
//		    			     //天九集团计划BINDID
//		    			       THREEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJYHZM_TJJT  where  SSYF='"+result+"'");
//		    			     
//	    				     YSZJKM="内部采购";	 
//	    				     LYSJZXsql="update  BO_EU_NDJY_S  set LYSJZX =" +" NVL(LYSJZX, 0)+"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid='"+ONEBINDID+"' and ZBMC='"+YSZJKM+"'";
//	    				     DYZXsql="update  BO_EU_NDJY_S  set DYZX =" +" NVL(DYZX, 0)+"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid='"+ONEBINDID+"' and ZBMC='"+YSZJKM+"'";
//	    				     yfsql="update  BO_EU_NDJY_S  set "+yf+" =NVL(" +yf+", 0) +"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid='"+ONEBINDID+"' and ZBMC='"+YSZJKM+"'";
//	    			 		 boFkbxm.set("JE", StringDivideBy10000(DETAILED_AMOUNT)); // 金额 
//	    				   } 
//	    					 if(FTYWLX.indexOf("战略项目企服结算")!=-1){
//	    						 System.out.println("com.tojoy.apps.fygl.util.baseUtil.LYSJZXsql_Ss: 战略项目企服结算"); 
//	    						 if(JRYWX.equals("平台集团")||JRYWX.equals("企服总部")||JRYWX.equals("网科集团")||JRYWX.equals("开发板块")||JRYWX.equals("智慧企服")){
//	    							 JRYWX="智慧企服";
//		    						 SSJT="7e004371-dbf1-4129-a685-140d50924720";
//		    					    }
//
//		    					 //资金计划BINDID
//			    			       ONEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+JRYWX+"'");		
//			    			     //资金集团计划BINDID
//			    			       TWOBINDID=DBSql.getString("select  bindid  from  BO_EU_1769762790931  where  SSYF='"+result+"'  and  SSJT='"+DBSql.getString("select  SSJT  from  BO_EU_YWXWH  where YWX='"+JRYWX+"'")+"'");
//			    			     
//			    			     //天九集团计划BINDID
//			    			       THREEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJYHZM_TJJT  where  SSYF='"+result+"'");
//			    			     
//	    						 YSZJKM="战略项目企服结算";	 
//	    						 LYSJZXsql="update  BO_EU_NDJY_S  set LYSJZX =" +" NVL(LYSJZX, 0)-"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid='"+ONEBINDID+"' and ZBMC='"+YSZJKM+"'";
//	    						 DYZXsql="update  BO_EU_NDJY_S  set DYZX =" +" NVL(DYZX, 0)-"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid='"+ONEBINDID+"' and ZBMC='"+YSZJKM+"'";
//	    						 yfsql="update  BO_EU_NDJY_S  set "+yf+" =NVL(" +yf+", 0) -"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid='"+ONEBINDID+"' and ZBMC='"+YSZJKM+"'";
//	    				 		 boFkbxm.set("JE", "-"+StringDivideBy10000(DETAILED_AMOUNT)); // 金额
//	    					 } 
	    				     
	    					 if(FTYWLX.indexOf("内部")==-1&&FTYWLX.indexOf("战略项目企服结算")==-1){
	    						 System.out.println("com.tojoy.apps.fygl.util.baseUtil.LYSJZXsql_Ss:不是内部也不是 战略项目企服结算"); 
	    						 if(JRYWX.equals("平台集团")||JRYWX.equals("企服总部")||JRYWX.equals("网科集团")||JRYWX.equals("开发板块")||JRYWX.equals("智慧企服")){
	    							 JRYWX="集团事务";
		    						 SSJT="d07454c6-2f05-4e53-ba3b-9f7f88e25d2e";
		    					 }
	    						 //资金计划BINDID
			    			       ONEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+JRYWX+"'");		
			    			     //资金集团计划BINDID
			    			       TWOBINDID=DBSql.getString("select  bindid  from  BO_EU_1769762790931  where  SSYF='"+result+"'  and  SSJT='"+DBSql.getString("select  SSJT  from  BO_EU_YWXWH  where YWX='"+JRYWX+"'")+"'");
			    			     
			    			     //天九集团计划BINDID
			    			       THREEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJYHZM_TJJT  where  SSYF='"+result+"'");
			    			     
	    						 
	    						 LYSJZXsql="update  BO_EU_NDJY_S  set LYSJZX =" +" NVL(LYSJZX, 0)+"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid='"+ONEBINDID+"' and ZBMC='"+YSZJKM+"'";
	    						 DYZXsql="update  BO_EU_NDJY_S  set DYZX =" +" NVL(DYZX, 0)+"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid='"+ONEBINDID+"' and ZBMC='"+YSZJKM+"'";
	    						 yfsql="update  BO_EU_NDJY_S  set "+yf+" =NVL(" +yf+", 0) +"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid='"+ONEBINDID+"' and ZBMC='"+YSZJKM+"'";
	    				 		 boFkbxm.set("JE", StringDivideBy10000(DETAILED_AMOUNT)); // 金额
	    					 } 
	    	          
	    			    bind=DBSql.getString("select  BIND   from  BO_EU_1769762790931  where bindid ='"+TWOBINDID+"' ");
	    			    
	    		 		  boFkbxm = new BO();
	    		 		 boFkbxm.set("YWX", JRYWX); // 业务线
	    		 		 boFkbxm.set("SSJT", SSJT); // 业务集团
	    		 		 
	    		 		 boFkbxm.set("SSMK", "经营分摊结入执行数"); // 所属月份
	    		 		 boFkbxm.set("YSZJKM", YSZJKM); //业务类型二级
	    		 		 boFkbxm.set("SSYF", result); //业务类型二级
	    		 		 boFkbxm.set("LYSJZXsql", LYSJZXsql); //业务类型二级
	    		 		 boFkbxm.set("DYZXsql", DYZXsql); //业务类型二级
	    		 		 boFkbxm.set("yfsql", yfsql); //业务类型二级
	    		 		 boFkbxm.set("ZXLX", "1"); //业务类型二级
	    		 		 boFkbxm.set("SPDH", SPDH); //业务类型二级
	    		 		 SDK.getBOAPI().createDataBO("BO_EU_ZXS_GC", boFkbxm, null);
	    			    
	    				 System.out.println("com.tojoy.apps.fygl.util.baseUtil.LYSJZXsql_Ss:"+LYSJZXsql);   
	    				 System.out.println("com.tojoy.apps.fygl.util.baseUtil.DYZXsql_Ss:"+DYZXsql);   
	    				 System.out.println("com.tojoy.apps.fygl.util.baseUtil.yfsql_Ss:"+yfsql);   
	    				 DBSql.update(LYSJZXsql);
	    				 // DBSql.update(DYZXSql);
	    				 DBSql.update(yfsql); 
	    			   System.out.println("com.tojoy.apps.fygl.util.baseUtil.hxzxsDG_bind:"+bind);
	    			   System.out.println("com.tojoy.apps.fygl.util.baseUtil.hxzxsDG_ONEBINDID:"+ONEBINDID+"  sql:"+"update BO_EU_NDJYHZ_JT tgt   set tgt.LYSJZX=(select NVL(sum(LYSJZX), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
	    			   System.out.println("com.tojoy.apps.fygl.util.baseUtil.hxzxsDG_TWOBINDID:"+TWOBINDID+"  sql:"+"update BO_EU_NDJYHZ_JT tgt   set tgt.DYZX=(select NVL(sum(DYZX), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
	    			   System.out.println("com.tojoy.apps.fygl.util.baseUtil.hxzxsDG_THREEBINDID:"+TWOBINDID+"  sql:"+"update BO_EU_NDJYHZ_JT tgt   set tgt."+yf+" =(select NVL(sum("+yf+" ), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
	    			  
	    			   baseUtil.hxzxsSumNDDCL(ONEBINDID, "BO_EU_NDJY_S",yf);
	    			   //更新集团数据
	    			   DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt.LYSJZX=(select NVL(sum(LYSJZX), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
	    			   DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt.DYZX=(select NVL(sum(DYZX), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
	    			   DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt."+yf+" =(select NVL(sum("+yf+" ), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
	    			 
	    			   baseUtil.hxzxsSumNDDCL(TWOBINDID, "BO_EU_NDJYHZ_JT",yf);
	    			   
//	    			   bind=DBSql.getString("select  BID   from  BO_EU_NDJYHZM_TJJT  where bindid ='"+THREEBINDID+"' ");
//	    			   DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt.LYSJZX=(select NVL(sum(LYSJZX), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+THREEBINDID+"' ");
//	    			   DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt.LYSJZX=(select NVL(sum(LYSJZX), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+THREEBINDID+"' ");
//	    			   DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt."+yf+" =(select NVL(sum("+yf+" ), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+THREEBINDID+"' ");
//				
//	    			   baseUtil.hxzxsSumNDDCL(THREEBINDID, "BO_EU_NDJYHZS_TJJT",yf);
				 }	
	    	          
	        }	
	      } 				    
		   
	//金额转万元
	public static String StringDivideBy10000(String value) {

	    // 将字符串转换为BigDecimal
	    BigDecimal bigDecimal = new BigDecimal(value);

	    // 转换为万元（除以10000）
	    BigDecimal decimal = bigDecimal.divide(new BigDecimal("10000"));

	    // 保留两位小数并四舍五入
	    DecimalFormat formatter = new DecimalFormat("0.000000");
	    formatter.setRoundingMode(RoundingMode.HALF_UP);

	    // 格式化输出结果
	    String formatNum = formatter.format(decimal);
		return formatNum;
	}
	
	
	public static String htEHYtb(String SPDH,String BINDID) {
        ResponseObject ro = ResponseObject.newOkResponse();
        
    	String sqls="";
        try {
    		
            //合同执行同步事件  
       		//获取需要执行同步
       	
       					 sqls=" AND BINDID  in ('"+BINDID+"'  )";
       					lshttb( sqls, sqls,BINDID );
       	
        } catch (Exception ex) {
            ro.err(ex);
        }
        return ro.toString();
    }
public static  void  lshttb(String sqls,String sqls1,String BINDID ){
        //执行跟踪的补偿事件
		
		String sql="";
		List<RowMap> dataList=null;
		
		//获取需要补偿的合同
		 sql="SELECT NVL( CON_NO ,MA_CON_NO ) AS HTDH,ID,BINDID  from BO_TJ_HTSQJL  where  BINDID in (SELECT ID FROM  WFC_PROCESS WHERE CONTROLSTATE = 'end' or  CONTROLSTATE = 'active'  ) "+sqls;
		System.out.println("获取需要补偿的合同:"+sql);
        dataList = DBSql.getMaps(sql);
        if  (dataList != null && dataList.size() > 0) {
			 for (RowMap rowMap : dataList) {
				 String strHtbh=rowMap.getString("HTDH"); //审批单号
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
	                        " AND  P.CONTROLSTATE = 'end'  AND M.PROCESSDEFID in ('obj_e51d4f13cde74312abada482104e0c27','obj_865d8b46b8ac483c9c4d7020db7d8e86','obj_38af3ac728c4486a984d1f07b21f7be9')" +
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
		                        " AND  P.CONTROLSTATE = 'end'  AND M.PROCESSDEFID in ('obj_e51d4f13cde74312abada482104e0c27','obj_865d8b46b8ac483c9c4d7020db7d8e86','obj_38af3ac728c4486a984d1f07b21f7be9')" +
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
		                        " AND  P.CONTROLSTATE = 'end'  AND M.PROCESSDEFID in ('obj_e51d4f13cde74312abada482104e0c27','obj_865d8b46b8ac483c9c4d7020db7d8e86','obj_38af3ac728c4486a984d1f07b21f7be9')" +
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
		 sql="SELECT  SPDH,ID,BINDID  from BO_EU_TJHTGLP_SPD  where  BINDID in (SELECT ID FROM  WFC_PROCESS WHERE CONTROLSTATE = 'end' or  CONTROLSTATE = 'active'  ) "+sqls1;
		System.out.println("获取需要补偿的合同:"+sql);
        dataList = DBSql.getMaps(sql);
        if  (dataList != null && dataList.size() > 0) {
			 for (RowMap rowMap : dataList) {
				 String strHtbh=rowMap.getString("SPDH"); //审批单号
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
	                        " AND  P.CONTROLSTATE = 'end'  AND M.PROCESSDEFID in ('obj_e51d4f13cde74312abada482104e0c27','obj_865d8b46b8ac483c9c4d7020db7d8e86','obj_38af3ac728c4486a984d1f07b21f7be9')" +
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
		                        " AND  P.CONTROLSTATE = 'end'  AND M.PROCESSDEFID in ('obj_e51d4f13cde74312abada482104e0c27','obj_865d8b46b8ac483c9c4d7020db7d8e86','obj_38af3ac728c4486a984d1f07b21f7be9')" +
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
		                        " AND  P.CONTROLSTATE = 'end'  AND M.PROCESSDEFID in ('obj_e51d4f13cde74312abada482104e0c27','obj_865d8b46b8ac483c9c4d7020db7d8e86','obj_38af3ac728c4486a984d1f07b21f7be9')" +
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
	                        " AND  P.CONTROLSTATE = 'end'  AND M.PROCESSDEFID in ('obj_e51d4f13cde74312abada482104e0c27','obj_865d8b46b8ac483c9c4d7020db7d8e86','obj_38af3ac728c4486a984d1f07b21f7be9')" +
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



//需要回写的月份
       public static String JavaDateParse(String dateStr){
    	   LocalDate date = LocalDate.parse(dateStr);
           int month = date.getMonthValue();
         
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
//需要回写的月份
		public static String mounthP(){
			  
			Calendar cal = Calendar.getInstance();
			int month = cal.get(Calendar.MONTH) + 1; // Calendar.MONTH返回的值是从0开始计数的，所以需要加1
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
		
		
		
		
		

		 public static void saveAfterZXHX( String bindId,String tb) throws Exception {
		        
		      
		       
			 
			 //未来一个月
		        String ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来两个月
		        String TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来三个月
		        String THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来四个月
		        String FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来五个月
		        String FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来六个月
		        String SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来七个月
		        String SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来八个月
		        String EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来九个月
		        String NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来十个月
		        String TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来十一个月
		        String ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来十二个月
		        String TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1.3' ");
		        

		 
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1.4' ");
		        
		       

		        //未来一个月
		    	         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来两个月
		    	         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来三个月
		    	         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来四个月
		    	         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来五个月
		    	         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来六个月
		    	         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来七个月
		    	         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来八个月
		    	         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来九个月
		    	         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来十个月
		    	         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来十一个月
		    	         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来十二个月
		    	         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1.5' "); 
		                
		    	        //未来一个月
		   	         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来两个月
		   	         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来三个月
		   	         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来四个月
		   	         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来五个月
		   	         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来六个月
		   	         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来七个月
		   	         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来八个月
		   	         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来九个月
		   	         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来十个月
		   	         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来十一个月
		   	         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来十二个月
		   	         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1.6' ");
		   	
		   	     //未来一个月
			         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来两个月
			         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来三个月
			         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来四个月
			         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来五个月
			         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来六个月
			         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来七个月
			         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来八个月
			         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来九个月
			         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来十个月
			         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来十一个月
			         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来十二个月
			         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1.7' ");
			
			        
			        
			        //未来一个月
			         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来两个月
			         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来三个月
			         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来四个月
			         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来五个月
			         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来六个月
			         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来七个月
			         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来八个月
			         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来九个月
			         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来十个月
			         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来十一个月
			         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来十二个月
			         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1.8.1' ");
			        
	      //未来一个月
	      ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	     //未来两个月
	      TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	     //未来三个月
	      THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	     //未来四个月
	      FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	     //未来五个月
	      FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	     //未来六个月
	      SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	     //未来七个月
	      SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	     //未来八个月
	      EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	     //未来九个月
	      NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	     //未来十个月
	      TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	     //未来十一个月
	      ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	     //未来十二个月
	      TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	     DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1.8.2' ");
	     
			 //未来一个月
			 ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
			//未来两个月
			 TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
			//未来三个月
			 THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
			//未来四个月
			 FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
			//未来五个月
			 FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
			//未来六个月
			 SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
			//未来七个月
			 SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
			//未来八个月
			 EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
			//未来九个月
			 NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
			//未来十个月
			 TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
			//未来十一个月
			 ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
			//未来十二个月
			 TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
			DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1.8.3' ");
			 
			
			        //未来一个月
			 ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来两个月
			 TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来三个月
			 THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来四个月
			 FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来五个月
			 FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来六个月
			 SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来七个月
			 SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来八个月
			 EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来九个月
			 NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来十个月
			 TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来十一个月
			 ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来十二个月
			 TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1.8.4' ");
	      
			        //未来一个月
			 ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来两个月
			 TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来三个月
			 THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来四个月
			 FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来五个月
			 FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来六个月
			 SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来七个月
			 SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来八个月
			 EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来九个月
			 NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来十个月
			 TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来十一个月
			 ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来十二个月
			 TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1.8.5' ");

			
			        //未来一个月
			 ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来两个月
			 TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来三个月
			 THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来四个月
			 FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来五个月
			 FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来六个月
			 SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来七个月
			 SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来八个月
			 EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来九个月
			 NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来十个月
			 TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来十一个月
			 ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来十二个月
			 TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1.8.6' ");
	     
			
			        //未来一个月
			    ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来两个月
			    TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来三个月
			    THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来四个月
			    FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来五个月
			    FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来六个月
			    SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来七个月
			    SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来八个月
			    EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来九个月
			    NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来十个月
			    TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来十一个月
			    ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来十二个月
			    TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1.8' ");
			   
			   
			           //未来一个月
			    ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9','2.1.7','2.1.8','2.1.9')");
			   //未来两个月
			    TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   //未来三个月
			    THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   //未来四个月
			    FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   //未来五个月
			    FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   //未来六个月
			    SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   //未来七个月
			    SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   //未来八个月
			    EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   //未来九个月
			    NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   //未来十个月
			    TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   //未来十一个月
			    ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   //未来十二个月
			    TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1' ");
			   
		         //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.2.1.1' ");
		       
		           //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.2.1.2' ");
				        
				        
				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.1') ");
				        
				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.2') ");
				        
				        
				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.3') ");
				        
				        
	                 //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.4') ");
		        
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.5') ");

	            
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
		        DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.6') ");
		         
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1') ");
		        
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.2.1') ");
		        
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.2.2') ");
		        
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.2.3') ");
		        
		        
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.2.4') ");
		        
		        
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.2') ");
		        
		      //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.1') ");
		        
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.2') ");
		        
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.3') ");
		        
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        
		         DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.4') ");
		        
		      //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.5') ");
		      
		         
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.6') ");
		        
		        
		      //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.7') ");
		        
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.8') ");
		        
		        
		      //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.9') ");
		        
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.10') ");
		        
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.11') ");
		        
		      //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.12') ");
		        
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.13') ");
		        
		        
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
		        DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3') ");
		        
		        
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.4.1') ");
		        
		        
		      //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.4.2') ");
		        
		        
						        
					            //未来一个月
					     ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来两个月
					     TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来三个月
					     THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来四个月
					     FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来五个月
					     FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来六个月
					     SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来七个月
					     SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来八个月
					     EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来九个月
					     NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来十个月
					     TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来十一个月
					     ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来十二个月
					     TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.4.3') ");
					    
					    
					    
					  //未来一个月
					    ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来两个月
					    TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来三个月
					    THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来四个月
					    FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来五个月
					    FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来六个月
					    SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来七个月
					    SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来八个月
					    EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来九个月
					    NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来十个月
					    TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来十一个月
					    ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来十二个月
					    TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.4') ");
					   
					 //未来一个月
					   ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来两个月
					   TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来三个月
					   THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来四个月
					   FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来五个月
					   FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来六个月
					   SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来七个月
					   SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来八个月
					   EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来九个月
					   NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来十个月
					   TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来十一个月
					   ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来十二个月
					   TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3') ");
					  
					  //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1') ");
				        
				        
				           //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.2') ");
				        
				        
				      //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.3') ");
				        
				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
				        DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.4') ");
				        
				        
				      //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
				        DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.5') ");
				        
				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.1') ");
				   
				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.2') ");
				   
					 
				      //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.3') ");
				   
					

				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.4') ");
				   
					
				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.5') ");
				   
					
				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.6') ");
				   
					

				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.6') ");
				   
					


				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2') ");
				   
				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        DBSql.update("update "+tb+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2') ");
			        
		                DBSql.update("UPDATE   "+tb+"  SET ONEM= (SELECT SUM(ONEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(ONEM)   from   "+tb+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
						DBSql.update("UPDATE   "+tb+"  SET TWOM= (SELECT SUM(TWOM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(TWOM)   from   "+tb+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
						DBSql.update("UPDATE   "+tb+"  SET THREEM= (SELECT SUM(THREEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(THREEM)   from   "+tb+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");    
						DBSql.update("UPDATE   "+tb+"  SET FOURM= (SELECT SUM(FOURM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(FOURM)   from   "+tb+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
						DBSql.update("UPDATE   "+tb+"  SET FIVEM= (SELECT SUM(FIVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(FIVEM)   from   "+tb+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
						DBSql.update("UPDATE   "+tb+"  SET SIXM= (SELECT SUM(SIXM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(SIXM)   from   "+tb+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
						DBSql.update("UPDATE   "+tb+"  SET SEVENM= (SELECT SUM(SEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(SEVENM)   from   "+tb+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
						DBSql.update("UPDATE   "+tb+"  SET EIGHTM= (SELECT SUM(EIGHTM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(EIGHTM)   from   "+tb+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
						DBSql.update("UPDATE   "+tb+"  SET NINEM= (SELECT SUM(NINEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(NINEM)   from   "+tb+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
						DBSql.update("UPDATE   "+tb+"  SET TENM= (SELECT SUM(TENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(TENM)   from   "+tb+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
						DBSql.update("UPDATE   "+tb+"  SET ELEVENM= (SELECT SUM(ELEVENM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(ELEVENM)   from   "+tb+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
						DBSql.update("UPDATE   "+tb+"  SET TWELVEM= (SELECT SUM(TWELVEM)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(TWELVEM)   from   "+tb+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
						
			        
			        DBSql.update("UPDATE "+tb+"  SET HJM = (SELECT HJM FROM "+tb+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT HJM FROM "+tb+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tb+"  SET ONEM = (SELECT ONEM FROM "+tb+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT ONEM FROM "+tb+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tb+"  SET TWOM = (SELECT TWOM FROM "+tb+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT TWOM FROM "+tb+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tb+"  SET THREEM = (SELECT THREEM FROM "+tb+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT THREEM FROM "+tb+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tb+"  SET FOURM = (SELECT FOURM FROM "+tb+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT FOURM FROM "+tb+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tb+"  SET FIVEM = (SELECT FIVEM FROM "+tb+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT FIVEM FROM "+tb+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tb+"  SET SIXM = (SELECT SIXM FROM "+tb+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT SIXM FROM "+tb+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tb+"  SET SEVENM = (SELECT SEVENM FROM "+tb+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT SEVENM FROM "+tb+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tb+"  SET EIGHTM = (SELECT EIGHTM FROM "+tb+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT EIGHTM FROM "+tb+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tb+"  SET NINEM = (SELECT NINEM FROM "+tb+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT NINEM FROM "+tb+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tb+"  SET TENM = (SELECT TENM FROM "+tb+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT TENM FROM "+tb+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tb+"  SET ELEVENM = (SELECT ELEVENM FROM "+tb+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT ELEVENM FROM "+tb+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tb+"  SET TWELVEM = (SELECT TWELVEM FROM "+tb+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT TWELVEM FROM "+tb+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");

			        DBSql.update("update "+tb+" set  HJM=ONEM+TWOM+THREEM+FOURM+FIVEM+SIXM+SEVENM+EIGHTM+NINEM+TENM+ELEVENM+TWELVEM  where  BINDID='"+bindId+"'");
			        DBSql.update("update "+tb+" set  ONEM='0',TWOM='0',THREEM='0',FOURM='0',FIVEM='0',SIXM='0',SEVENM='0',EIGHTM='0',NINEM='0',TENM='0',ELEVENM='0',TWELVEM='0',HJM='0' where  BINDID='"+bindId+"' and BM in ('2','1','3','4') ");
			        
//				    String HJywjh =DBSql.getString("SELECT sum(HJ)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('1.1','1.2')");
//				    DBSql.update("update "+tb+" set  HJ='"+HJywjh+"'  where  BINDID='"+bindId+"' AND BM ='1'");
//				    String HJzjjh =DBSql.getString("SELECT sum(HJ)   from   "+tb+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3')");
//				    DBSql.update("update "+tb+" set  HJ='"+HJzjjh+"'  where  BINDID='"+bindId+"' AND BM ='2'");
				    	   	 															        
				    	   	 															     
				    	   	 															        
				    	   	 															        
		      }
            
		    
		
		//计算
		public static String sumJt(){
			String sql=" SELECT * from  BO_EU_JTTB_M  WHERE ISEND='1' ";
		    List<RowMap> dataList1 = DBSql.getMaps(sql);
		    
		    if  (dataList1 != null && dataList1.size() > 0) {
				 for (RowMap rowMap1 : dataList1) {
					 
					 String jhid=rowMap1.getString("SSJT");
					 //明细金额
					 String SSYF=rowMap1.getString("SSYF");
			String bindId=DBSql.getString("select bindid from  BO_EU_JTTB_M where SSJT='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ");
			  
	        DBSql.update("update BO_EU_JTTB_Z tgt   set ONEM=(select NVL(sum(ONEM), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YWXTB_M   WHERE SSJT ='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ) and BM<>'0')  where bindid='"+bindId+"' and BM<>'0' ");
	        DBSql.update("update BO_EU_JTTB_Z tgt   set TWOM=(select NVL(sum(TWOM), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YWXTB_M   WHERE SSJT ='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ) and BM<>'0')  where bindid='"+bindId+"' and BM<>'0' ");
	        DBSql.update("update BO_EU_JTTB_Z tgt   set THREEM=(select NVL(sum(THREEM), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YWXTB_M   WHERE SSJT ='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ) and BM<>'0')  where bindid='"+bindId+"' and BM<>'0' ");
	        DBSql.update("update BO_EU_JTTB_Z tgt   set FOURM=(select NVL(sum(FOURM), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YWXTB_M   WHERE SSJT ='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ) and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
	        DBSql.update("update BO_EU_JTTB_Z tgt   set FIVEM=(select NVL(sum(FIVEM), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YWXTB_M   WHERE SSJT ='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ) and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
	        
	        DBSql.update("update BO_EU_JTTB_Z tgt   set SIXM=(select NVL(sum(SIXM), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YWXTB_M   WHERE SSJT ='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ) and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
	        DBSql.update("update BO_EU_JTTB_Z tgt   set SEVENM=(select NVL(sum(SEVENM), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YWXTB_M   WHERE SSJT ='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ) and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
	        DBSql.update("update BO_EU_JTTB_Z tgt   set EIGHTM=(select NVL(sum(EIGHTM), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YWXTB_M   WHERE SSJT ='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ) and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
	        DBSql.update("update BO_EU_JTTB_Z tgt   set NINEM=(select NVL(sum(NINEM), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YWXTB_M   WHERE SSJT ='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ) and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
	        DBSql.update("update BO_EU_JTTB_Z tgt   set TENM=(select NVL(sum(TENM), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YWXTB_M   WHERE SSJT ='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ) and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
	        DBSql.update("update BO_EU_JTTB_Z tgt   set ELEVENM=(select NVL(sum(ELEVENM), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YWXTB_M   WHERE SSJT ='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ) and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
	        DBSql.update("update BO_EU_JTTB_Z tgt   set TWELVEM=(select NVL(sum(TWELVEM), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YWXTB_M   WHERE SSJT ='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ) and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
	        
	       
	        DBSql.update("update BO_EU_JTTB_Z set  HJM=ONEM+TWOM+THREEM+FOURM+FIVEM+SIXM+SEVENM+EIGHTM+NINEM+TENM+ELEVENM+TWELVEM  where  BINDID='"+bindId+"'");
				 }
			}
	        return "";
		}
		
		//计算
				public static String sumJtYS(){
					String sql=" SELECT * from  BO_EU_YS_JTTB_M  WHERE ISEND='1' ";
				    List<RowMap> dataList1 = DBSql.getMaps(sql);
				    
				    if  (dataList1 != null && dataList1.size() > 0) {
						 for (RowMap rowMap1 : dataList1) {
							 
							 String jhid=rowMap1.getString("SSJT");
							 //明细金额
							 String SSYF=rowMap1.getString("SSYF");
					String bindId=DBSql.getString("select bindid from  BO_EU_YS_JTTB_M where SSJT='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ");
					  
			        DBSql.update("update BO_EU_YS_JTTB_Z tgt   set ONEM=(select NVL(sum(ONEM), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YS_YWXTB_M   WHERE SSJT ='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ) and BM<>'0')  where bindid='"+bindId+"' and BM<>'0' ");
			        DBSql.update("update BO_EU_YS_JTTB_Z tgt   set TWOM=(select NVL(sum(TWOM), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YS_YWXTB_M   WHERE SSJT ='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ) and BM<>'0')  where bindid='"+bindId+"' and BM<>'0' ");
			        DBSql.update("update BO_EU_YS_JTTB_Z tgt   set THREEM=(select NVL(sum(THREEM), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YS_YWXTB_M   WHERE SSJT ='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ) and BM<>'0')  where bindid='"+bindId+"' and BM<>'0' ");
			        DBSql.update("update BO_EU_YS_JTTB_Z tgt   set FOURM=(select NVL(sum(FOURM), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YS_YWXTB_M   WHERE SSJT ='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ) and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
			        DBSql.update("update BO_EU_YS_JTTB_Z tgt   set FIVEM=(select NVL(sum(FIVEM), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YS_YWXTB_M   WHERE SSJT ='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ) and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
			        
			        DBSql.update("update BO_EU_YS_JTTB_Z tgt   set SIXM=(select NVL(sum(SIXM), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YS_YWXTB_M   WHERE SSJT ='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ) and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
			        DBSql.update("update BO_EU_YS_JTTB_Z tgt   set SEVENM=(select NVL(sum(SEVENM), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YS_YWXTB_M   WHERE SSJT ='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ) and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
			        DBSql.update("update BO_EU_YS_JTTB_Z tgt   set EIGHTM=(select NVL(sum(EIGHTM), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YS_YWXTB_M   WHERE SSJT ='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ) and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
			        DBSql.update("update BO_EU_YS_JTTB_Z tgt   set NINEM=(select NVL(sum(NINEM), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YS_YWXTB_M   WHERE SSJT ='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ) and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
			        DBSql.update("update BO_EU_YS_JTTB_Z tgt   set TENM=(select NVL(sum(TENM), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YS_YWXTB_M   WHERE SSJT ='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ) and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
			        DBSql.update("update BO_EU_YS_JTTB_Z tgt   set ELEVENM=(select NVL(sum(ELEVENM), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YS_YWXTB_M   WHERE SSJT ='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ) and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
			        DBSql.update("update BO_EU_YS_JTTB_Z tgt   set TWELVEM=(select NVL(sum(TWELVEM), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YS_YWXTB_M   WHERE SSJT ='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ) and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
			        
			       
			        DBSql.update("update BO_EU_YS_JTTB_Z set  HJM=ONEM+TWOM+THREEM+FOURM+FIVEM+SIXM+SEVENM+EIGHTM+NINEM+TENM+ELEVENM+TWELVEM  where  BINDID='"+bindId+"'");
						 }
					}
			        return "";
				}
				
				
				

				//获取需要回写的月份
				   public static String GetMounthP(String date) {
				        int month = Integer.parseInt(date.substring(5, 7)); // 从索引 5 开始，取 2 个字符
				        System.out.println(month); // 输出：03
				      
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
				
				
				
				
				//对公预算执行回写
				public static void YSDGZXywx(String  bid) throws JobExecutionException   {
					
					  
				    List<RowMap> dataList=null;
						   
						   System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:"+"预算对公业务线回写补偿开始");
						 
						   //对公业务线回写补偿
						    String dDg="select  * from  BO_EU_APMGT_DGM  where  YWX is not null and bindid = '"+bid+"'";
						    dataList = DBSql.getMaps(dDg);
						 
						    //准备回写执行数
						    if  (dataList != null && dataList.size() > 0) {
								 for (RowMap rowMap : dataList) {
									 String processInstId=rowMap.getString("BINDID");
							//遍历付款
						    BO  boFkbhxM = SDK.getBOAPI().getByProcess("BO_EU_APMGT_DGM", processInstId);
						    //业务线
						    String YWX=boFkbhxM.getString("YWX");
						    String REIMBURSEMENT_TYPE=boFkbhxM.getString("PAYMENT_TYPE");
						    //付款时间
						    String PAYMENT_DATE=boFkbhxM.getString("PAYMENT_DATE");
						    String zf="+";
						    String bm="";
						    if(REIMBURSEMENT_TYPE.equals("1")){
						    	zf="+";
						    	bm="2.2%";
						    }else{
						    	bm="2.1%";
						    	zf="-";
						    }
						    String  BINDID =processInstId;
						    String  bindid=DBSql.getString("select  bindid from  BO_EU_YWXTB_M where TBZX='"+YWX+"' and bindid='"+bid+"' and isend='1' ");
							String sql="SELECT * from  BO_EU_APMGT_DGPD   WHERE BINDID ='"+BINDID+"' and BUSINESS_TYPE in (select ZBMC  from   BO_EU_TBMBMX)  or   BUSINESS_TYPE = '内部利息收支'   ";
						    List<RowMap> dataList1 = DBSql.getMaps(sql);
						    
						    //收款
						    String PAYEE_PK=boFkbhxM.getString("PAYEE_PK");
						    //付款
						    String PAYMENT_UNIT_PK=boFkbhxM.getString("PAYMENT_UNIT_PK");
						    String  YF=baseUtil.GetMounthP(PAYMENT_DATE);
						    if  (dataList1 != null && dataList1.size() > 0) {
								 for (RowMap rowMap1 : dataList1) {
									 
									 //明细金额
									 String DETAILED_AMOUNT=rowMap1.getString("DETAILED_AMOUNT");
									 
									 
									 String  SK_UNIFIED_CD=SDK.getRuleAPI().executeAtScript("@sqlValue(select id from ORGDEPARTMENT where  DEPARTMENTNAME=(select   JTNM  from  BO_TJ_TJFRDW_DA  where UNIFIED_CD='"+PAYEE_PK+"'  and JTNM is not null  and  CLOSED='0' GROUP BY JTNM) )");
									 String  FK_UNIFIED_CD=SDK.getRuleAPI().executeAtScript("@sqlValue(select id from ORGDEPARTMENT where  DEPARTMENTNAME=(select JTNM  from  BO_TJ_TJFRDW_DA  where UNIFIED_CD='"+PAYMENT_UNIT_PK+"'  and JTNM is not null  and  CLOSED='0' GROUP BY JTNM) )");
								     
									 
									 //指标名称
									 String zbmc=rowMap1.getString("BUSINESS_TYPE");
									  
									 //内部结算款   内部借款
									 if(zbmc.equals("内部结算款")||zbmc.equals("内部借款")||zbmc.equals("内部利息收支")){
										 
										 String SKZBMC="";
										 
										 String FKZBMC="";
										 if(zbmc.equals("内部结算款")){
											 SKZBMC="内部结算收入";
											 FKZBMC="内部结算支出";
										 }
										 if(zbmc.equals("内部利息收支")){
											 SKZBMC="内部利息收入";
											 FKZBMC="内部利息支出";
										 }
										 if(zbmc.equals("内部借款")){
											 SKZBMC="2.1.5.1";
											 FKZBMC="2.2.4.1";
										 }
										 
										 
										 String  sk_ywx="";
										 String  fk_ywx="";
										
										 if(!SK_UNIFIED_CD.equals("bee10ab8-80c2-41d1-b1de-e2f2fdfbfebb")&&!SK_UNIFIED_CD.equals("7e004371-dbf1-4129-a685-140d50924720")){
											 //天九总部
											 if(SK_UNIFIED_CD.equals("d07454c6-2f05-4e53-ba3b-9f7f88e25d2e")){
												 sk_ywx="财务管理中心";
											 }else if(SK_UNIFIED_CD.equals("716ce3c2-a37c-432d-8de6-872220aed5da")){
												 sk_ywx="康老板集团事务";
											 }else if(SK_UNIFIED_CD.equals("3c53bcc2-4821-44bb-8573-8e637dbad404")){
												 sk_ywx="康旅集团事务";
											 }else if(SK_UNIFIED_CD.equals("e8a64bb4-4922-4016-92cc-87aa51f4e554")){
												 sk_ywx="锦上集团事务";
											 }else if(SK_UNIFIED_CD.equals("0f4276d2-c490-4fd0-9146-f3b0311fc98e")){
												 sk_ywx="数科集团事务";
											 }
											 String skbid=DBSql.getString("select  bindid from  BO_EU_YWXTB_M where TBZX='"+sk_ywx+"' and bindid='"+bindid+"' and LCZT='1' ");
											 if(zbmc.equals("内部借款")){
											     DBSql.update("update  BO_EU_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+skbid+"' and BM='"+SKZBMC+"'");	 
												 }else{
												 DBSql.update("update  BO_EU_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+skbid+"' and ZBMC='"+SKZBMC+"'");
												 }
											
											 
										 }
										 if(!FK_UNIFIED_CD.equals("bee10ab8-80c2-41d1-b1de-e2f2fdfbfebb")&&!FK_UNIFIED_CD.equals("7e004371-dbf1-4129-a685-140d50924720")){
											 
											 //天九总部
											 if(SK_UNIFIED_CD.equals("d07454c6-2f05-4e53-ba3b-9f7f88e25d2e")){
												 fk_ywx="财务管理中心";
											 }else if(SK_UNIFIED_CD.equals("716ce3c2-a37c-432d-8de6-872220aed5da")){
												 fk_ywx="康老板集团事务";
											 }else if(SK_UNIFIED_CD.equals("3c53bcc2-4821-44bb-8573-8e637dbad404")){
												 fk_ywx="康旅集团事务";
											 }else if(SK_UNIFIED_CD.equals("e8a64bb4-4922-4016-92cc-87aa51f4e554")){
												 fk_ywx="锦上集团事务";
											 }else if(SK_UNIFIED_CD.equals("0f4276d2-c490-4fd0-9146-f3b0311fc98e")){
												 fk_ywx="数科集团事务";
											 }else if(SK_UNIFIED_CD.equals("bee10ab8-80c2-41d1-b1de-e2f2fdfbfebb")){
												 fk_ywx="通航集团事务";
											 }
											 String fkbid=DBSql.getString("select  bindid from  BO_EU_YWXTB_M where TBZX='"+fk_ywx+"' and bindid='"+bindid+"' and LCZT='1' ");
											 if(zbmc.equals("内部借款")){
										     DBSql.update("update  BO_EU_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+fkbid+"' and BM='"+FKZBMC+"'");	 
											 }else {
											 DBSql.update("update  BO_EU_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+fkbid+"' and ZBMC='"+FKZBMC+"'");
											 }
//											 String jtbid=DBSql.getString("select bindid from  BO_EU_JTTB_M where SSJT='"+SK_UNIFIED_CD+"' and bindid='"+bindid+"' and LCZT='1' ");
//											 DBSql.update("update  BO_EU_JTTB_Z  set  "+YF+"='"+YF+"+"+DETAILED_AMOUNT+"'   where bindid='"+jtbid+"' and ZBMC='"+FKZBMC+"'");
											
											 
										 }
									 
									 }else{
										 
										 
									 String  zb=DBSql.getString("select count(*) from  BO_EU_TBMBMX  where  ZBMC='"+zbmc+"' and BM like '2.%'"); 
									 String  updateSql="";
									 if(!zb.equals("0")){
										 
								       updateSql="update   BO_EU_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+" where ZBMC='"+zbmc+"' and bindid='"+bindid+"' and  BM like '"+bm+"'";
									 }else{
									   updateSql="update   BO_EU_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+" where ZBMC='"+zbmc+"' and bindid='"+bindid+"'";
									 }
									 System.out.println(updateSql);
									 DBSql.update(updateSql);
									 
								
									 }
								 }
							}
						    
							
				
				    }
						    
				    }

							 System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:"+"对公业务线汇总计算回写补偿开始"); 
								String sql="select  bindid from  BO_EU_TJJTYS_HZ_M where  isend='1'  ";
							    List<RowMap> dataList1 = DBSql.getMaps(sql);
							    
							    if  (dataList1 != null && dataList1.size() > 0) {
							    	 for (RowMap rowMap1 : dataList1) {
							    	 String fkbid=rowMap1.getString("bindid");
							          try {
										baseUtil.saveAfterZXHX(fkbid,"");
									} catch (Exception e) {
										// TODO Auto-generated catch block
										e.printStackTrace();
									}
							            }
							          }
							    System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:"+"对公业务线汇总计算回写补偿结束"); 
				  }	
				
				
				
				public static void YSyg( String  bid) throws JobExecutionException   {
					
				    List<RowMap> dataList=null;
							 System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:"+"员工业务线回写补偿开始"); 
						 
								   //员工业务线回写补偿
								    String Yg="select  * from  BO_EU_APMGT_YGM  where  YWX is not null and bindid  = '"+bid+"' ORDER BY UPDATEDATE DESC ";
								    dataList = DBSql.getMaps(Yg);
								 
								    //准备回写执行数
								    if  (dataList != null && dataList.size() > 0) {
										 for (RowMap rowMap : dataList) {
											 String processInstId=rowMap.getString("BINDID");
									//遍历付款
								    BO  boFkbhxM = SDK.getBOAPI().getByProcess("BO_EU_APMGT_YGM", processInstId);
								    //收款
								    String PAYEE_PK=boFkbhxM.getString("PAYEE_PK");
								    //付款
								    String PAYMENT_UNIT_PK=boFkbhxM.getString("PAYMENT_UNIT_PK");
								    //业务线
								    String YWX=boFkbhxM.getString("YWX");
								    String REIMBURSEMENT_TYPE=boFkbhxM.getString("PAYMENT_TYPE");
								    String zf="+";
								    String bm="";
								    if(REIMBURSEMENT_TYPE.equals("1")){
								    	zf="+";
								    	bm="2.2%";
								    }else{
								    	bm="2.2%";
								    	zf="-";
								    }
								    String  BINDID =processInstId;
								    
								    System.out.println("BO_EU_APMGT_YGPD_BINDID:"+BINDID); 
								    String  bindid=DBSql.getString("select  bindid from  BO_EU_YS_YWXTB_M where TBZX='"+YWX+"'  and isend='1'   ORDER BY UPDATEDATE DESC ");
									String sql="SELECT * from  BO_EU_APMGT_YGPD   WHERE BINDID ='"+BINDID+"' ";
								    List<RowMap> dataList1 = DBSql.getMaps(sql);
								    String  YF=baseUtil.mounthP();
								    if  (dataList1 != null && dataList1.size() > 0) {
										 for (RowMap rowMap1 : dataList1) {
											 //明细金额
											 String DETAILED_AMOUNT=rowMap1.getString("DETAILED_AMOUNT");
											 //指标名称
											 String zbmc=rowMap1.getString("BUSINESS_TYPE");
											 System.out.println("BUSINESS_TYPE:"+zbmc);
											 
											 if(zbmc.equals("商品销售收入")||zbmc.equals("提供服务收入")||zbmc.equals("提供租赁服务收入")||zbmc.equals("出行服务预存收")||zbmc.equals("代订机票收入")||zbmc.equals("代订火车票收入")||zbmc.equals("代订住宿收入")||zbmc.equals("代订用车收入")||zbmc.equals("代订服务收入")){
												zbmc="经营性净到款V5";
												 
											 }
											 if(zbmc.equals("资本金")||zbmc.equals("资本溢价")){
												 zbmc="战略项目净到款V5";
											 }
											 
											 //内部结算款   内部借款
											 if(zbmc.equals("内部结算款")||zbmc.equals("内部借款")){
												 
												 String SKZBMC="";
												 if(PAYEE_PK.equals("91460000MA5TX4AK06")||PAYEE_PK.equals("91110105335497258Y")||PAYMENT_UNIT_PK.equals("91460000MA5TX4AK06")){
												 if(zbmc.equals("内部结算款")){
													 SKZBMC="内部结算收入";
												 }else{
													 SKZBMC="内部利息收入";
												 }
												 } 
												 String FKZBMC="";
												 if(zbmc.equals("内部结算款")){
													 FKZBMC="内部结算支出";
												 }else{
													 FKZBMC="内部利息支出";
												 }
												 if(zbmc.equals("内部借款")){
//													 SKZBMC="2.1.5.1";
//													 FKZBMC="2.2.4.1";
												 }
												 
												 
												 String  SK_UNIFIED_CD=SDK.getRuleAPI().executeAtScript("@sqlValue(select id from ORGDEPARTMENT where  DEPARTMENTNAME=(select   JTNM  from  BO_TJ_TJFRDW_DA  where UNIFIED_CD='"+PAYEE_PK+"'  and JTNM is not null  and  CLOSED='0' GROUP BY JTNM))");
												 String  FK_UNIFIED_CD=SDK.getRuleAPI().executeAtScript("@sqlValue(select id from ORGDEPARTMENT where  DEPARTMENTNAME=(select JTNM  from  BO_TJ_TJFRDW_DA  where UNIFIED_CD='"+PAYMENT_UNIT_PK+"'  and JTNM is not null  and  CLOSED='0' GROUP BY JTNM) )");
											    
												 String  sk_ywx="";
												 String  fk_ywx="";
												
													 //天九总部
													 if(SK_UNIFIED_CD.equals("d07454c6-2f05-4e53-ba3b-9f7f88e25d2e")){
														 sk_ywx="财务管理中心";
													 }else if(SK_UNIFIED_CD.equals("716ce3c2-a37c-432d-8de6-872220aed5da")){
														 sk_ywx="康老板集团事务";
													 }else if(SK_UNIFIED_CD.equals("3c53bcc2-4821-44bb-8573-8e637dbad404")){
														 sk_ywx="康旅集团事务";
													 }else if(SK_UNIFIED_CD.equals("e8a64bb4-4922-4016-92cc-87aa51f4e554")){
														 sk_ywx="锦上集团事务";
													 }else if(SK_UNIFIED_CD.equals("0f4276d2-c490-4fd0-9146-f3b0311fc98e")){
														 sk_ywx="数科集团事务";
													 }
													 String skbid=DBSql.getString("select bindid from  (select  bindid from  BO_EU_YS_YWXTB_M where TBZX='"+sk_ywx+"'      ORDER BY UPDATEDATE DESC) WHERE  ROWNUM = 1");
													 if(zbmc.equals("内部借款")){
														 System.out.println("Open Declaration com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob_内部借款:"+"update  BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+skbid+"' and BM='"+SKZBMC+"'");
													     DBSql.update("update  BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+skbid+"' and BM='"+SKZBMC+"'");	 
														 }else{
														 DBSql.update("update  BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+skbid+"' and ZBMC='"+SKZBMC+"'");
														 }
													 try {
														baseUtil.saveAfterZXHX(skbid,"BO_EU_YS_YWXTB_Z");
													} catch (Exception e) {
														// TODO Auto-generated catch block
														System.out.println("SumYwxProcessPassJob_Exception:"+e.getMessage());
													} 
													 
													 
													 //天九总部
													 if(FK_UNIFIED_CD.equals("d07454c6-2f05-4e53-ba3b-9f7f88e25d2e")){
														 fk_ywx="财务管理中心";
													 }else if(FK_UNIFIED_CD.equals("716ce3c2-a37c-432d-8de6-872220aed5da")){
														 fk_ywx="康老板集团事务";
													 }else if(FK_UNIFIED_CD.equals("3c53bcc2-4821-44bb-8573-8e637dbad404")){
														 fk_ywx="康旅集团事务";
													 }else if(FK_UNIFIED_CD.equals("e8a64bb4-4922-4016-92cc-87aa51f4e554")){
														 fk_ywx="锦上集团事务";
													 }else if(FK_UNIFIED_CD.equals("0f4276d2-c490-4fd0-9146-f3b0311fc98e")){
														 fk_ywx="数科集团事务";
													 }else if(FK_UNIFIED_CD.equals("bee10ab8-80c2-41d1-b1de-e2f2fdfbfebb")){
														 fk_ywx="通航集团事务";
													 }
													 String fkbid=DBSql.getString("select bindid from  (select  bindid from  BO_EU_YS_YWXTB_M where TBZX='"+fk_ywx+"'   ORDER BY UPDATEDATE DESC) WHERE  ROWNUM = 1 ");
													 if(zbmc.equals("内部借款")){
													     DBSql.update("update  BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+fkbid+"' and BM='"+FKZBMC+"'");	 
														 
													     System.out.println("内部借款:"+"update  BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+fkbid+"' and BM='"+FKZBMC+"'"); 
													 }else{
														 DBSql.update("update  BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+fkbid+"' and ZBMC='"+FKZBMC+"'");
														 System.out.println("非内部借款:"+"update  BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+fkbid+"' and ZBMC='"+FKZBMC+"'"); 
														 }
													 try {
														baseUtil.saveAfterZXHX(fkbid,"BO_EU_YS_YWXTB_Z");
													} catch (Exception e) {
														// TODO Auto-generated catch block
														System.out.println("SumYwxProcessPassJob_Exception:"+e.getMessage());
													} 
													
											 
											 }else{
												 
												 String  zb=DBSql.getString("select count(*) from  BO_EU_TBMBMX  where  ZBMC='"+zbmc+"' and BM like '2.%'"); 
												 System.out.println("zb:"+"select count(*) from  BO_EU_TBMBMX  where  ZBMC='"+zbmc+"' and BM like '2.%'"); 

												 
												 String  updateSql="";
												 if(!zb.equals("0")){
													 
											       updateSql="update   BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+" where ZBMC='"+zbmc+"' and bindid='"+bindid+"' and  BM like '"+bm+"'";
												 }else{
												   updateSql="update   BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+" where ZBMC='"+zbmc+"' and bindid='"+bindid+"'";
												 }
										     System.out.println("updateSql:"+updateSql); 
											 DBSql.update(updateSql);
											  try {
													baseUtil.saveAfterZXHX(bindid,"BO_EU_YS_YWXTB_Z");
												} catch (Exception e) {
													// TODO Auto-generated catch block
													System.out.println("SumYwxProcessPassJob_Exception:"+e.getMessage());
												} 
										 }
									}
								   
								    }	
								}
						 
						 
						 }
								    
								    System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:"+"员工业务线回写补偿结束"); 

				    
						    
				    }

				 public static void saveAfterZXHX( String bindId) throws Exception {
				        
				      
				       
					 
					 //未来一个月
				        String ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
				        //未来两个月
				        String TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
				        //未来三个月
				        String THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
				        //未来四个月
				        String FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
				        //未来五个月
				        String FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
				        //未来六个月
				        String SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
				        //未来七个月
				        String SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
				        //未来八个月
				        String EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
				        //未来九个月
				        String NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
				        //未来十个月
				        String TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
				        //未来十一个月
				        String ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
				        //未来十二个月
				        String TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
				        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1.3' ");
				        

				 
				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
				        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1.4' ");
				        
				       

				        //未来一个月
				    	         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
				    	        //未来两个月
				    	         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
				    	        //未来三个月
				    	         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
				    	        //未来四个月
				    	         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
				    	        //未来五个月
				    	         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
				    	        //未来六个月
				    	         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
				    	        //未来七个月
				    	         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
				    	        //未来八个月
				    	         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
				    	        //未来九个月
				    	         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
				    	        //未来十个月
				    	         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
				    	        //未来十一个月
				    	         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
				    	        //未来十二个月
				    	         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
				    	        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1.5' "); 
				                
				    	        //未来一个月
				   	         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
				   	        //未来两个月
				   	         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
				   	        //未来三个月
				   	         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
				   	        //未来四个月
				   	         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
				   	        //未来五个月
				   	         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
				   	        //未来六个月
				   	         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
				   	        //未来七个月
				   	         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
				   	        //未来八个月
				   	         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
				   	        //未来九个月
				   	         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
				   	        //未来十个月
				   	         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
				   	        //未来十一个月
				   	         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
				   	        //未来十二个月
				   	         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
				   	        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1.6' ");
				   	
				   	     //未来一个月
					         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
					        //未来两个月
					         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
					        //未来三个月
					         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
					        //未来四个月
					         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
					        //未来五个月
					         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
					        //未来六个月
					         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
					        //未来七个月
					         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
					        //未来八个月
					         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
					        //未来九个月
					         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
					        //未来十个月
					         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
					        //未来十一个月
					         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
					        //未来十二个月
					         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
					        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1.7' ");
					
					        
					        
					        //未来一个月
					         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
					        //未来两个月
					         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
					        //未来三个月
					         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
					        //未来四个月
					         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
					        //未来五个月
					         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
					        //未来六个月
					         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
					        //未来七个月
					         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
					        //未来八个月
					         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
					        //未来九个月
					         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
					        //未来十个月
					         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
					        //未来十一个月
					         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
					        //未来十二个月
					         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
					        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1.8.1' ");
					        
			      //未来一个月
			      ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
			     //未来两个月
			      TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
			     //未来三个月
			      THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
			     //未来四个月
			      FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
			     //未来五个月
			      FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
			     //未来六个月
			      SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
			     //未来七个月
			      SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
			     //未来八个月
			      EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
			     //未来九个月
			      NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
			     //未来十个月
			      TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
			     //未来十一个月
			      ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
			     //未来十二个月
			      TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
			     DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1.8.2' ");
			     
					 //未来一个月
					 ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
					//未来两个月
					 TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
					//未来三个月
					 THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
					//未来四个月
					 FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
					//未来五个月
					 FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
					//未来六个月
					 SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
					//未来七个月
					 SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
					//未来八个月
					 EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
					//未来九个月
					 NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
					//未来十个月
					 TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
					//未来十一个月
					 ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
					//未来十二个月
					 TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
					DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1.8.3' ");
					 
					
					        //未来一个月
					 ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
					//未来两个月
					 TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
					//未来三个月
					 THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
					//未来四个月
					 FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
					//未来五个月
					 FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
					//未来六个月
					 SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
					//未来七个月
					 SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
					//未来八个月
					 EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
					//未来九个月
					 NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
					//未来十个月
					 TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
					//未来十一个月
					 ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
					//未来十二个月
					 TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
					DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1.8.4' ");
			      
					        //未来一个月
					 ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
					//未来两个月
					 TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
					//未来三个月
					 THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
					//未来四个月
					 FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
					//未来五个月
					 FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
					//未来六个月
					 SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
					//未来七个月
					 SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
					//未来八个月
					 EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
					//未来九个月
					 NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
					//未来十个月
					 TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
					//未来十一个月
					 ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
					//未来十二个月
					 TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
					DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1.8.5' ");

					
					        //未来一个月
					 ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
					//未来两个月
					 TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
					//未来三个月
					 THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
					//未来四个月
					 FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
					//未来五个月
					 FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
					//未来六个月
					 SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
					//未来七个月
					 SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
					//未来八个月
					 EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
					//未来九个月
					 NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
					//未来十个月
					 TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
					//未来十一个月
					 ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
					//未来十二个月
					 TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
					DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1.8.6' ");
			     
					
					        //未来一个月
					    ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
					   //未来两个月
					    TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
					   //未来三个月
					    THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
					   //未来四个月
					    FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
					   //未来五个月
					    FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
					   //未来六个月
					    SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
					   //未来七个月
					    SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
					   //未来八个月
					    EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
					   //未来九个月
					    NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
					   //未来十个月
					    TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
					   //未来十一个月
					    ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
					   //未来十二个月
					    TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
					   DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1.8' ");
					   
					   
					           //未来一个月
					    ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9','2.1.7','2.1.8','2.1.9')");
					   //未来两个月
					    TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
					   //未来三个月
					    THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
					   //未来四个月
					    FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
					   //未来五个月
					    FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
					   //未来六个月
					    SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
					   //未来七个月
					    SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
					   //未来八个月
					    EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
					   //未来九个月
					    NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
					   //未来十个月
					    TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
					   //未来十一个月
					    ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
					   //未来十二个月
					    TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
					   DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1' ");
					   
				         //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
				        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.2.1.1' ");
				       
				           //未来一个月
						         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
						        //未来两个月
						         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
						        //未来三个月
						         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
						        //未来四个月
						         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
						        //未来五个月
						         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
						        //未来六个月
						         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
						        //未来七个月
						         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
						        //未来八个月
						         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
						        //未来九个月
						         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
						        //未来十个月
						         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
						        //未来十一个月
						         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
						        //未来十二个月
						         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
						        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.2.1.2' ");
						        
						        
						        //未来一个月
						         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
						        //未来两个月
						         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
						        //未来三个月
						         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
						        //未来四个月
						         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
						        //未来五个月
						         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
						        //未来六个月
						         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
						        //未来七个月
						         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
						        //未来八个月
						         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
						        //未来九个月
						         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
						        //未来十个月
						         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
						        //未来十一个月
						         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
						        //未来十二个月
						         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
						        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.1') ");
						        
						        //未来一个月
						         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
						        //未来两个月
						         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
						        //未来三个月
						         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
						        //未来四个月
						         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
						        //未来五个月
						         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
						        //未来六个月
						         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
						        //未来七个月
						         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
						        //未来八个月
						         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
						        //未来九个月
						         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
						        //未来十个月
						         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
						        //未来十一个月
						         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
						        //未来十二个月
						         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
						        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.2') ");
						        
						        
						        //未来一个月
						         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
						        //未来两个月
						         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
						        //未来三个月
						         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
						        //未来四个月
						         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
						        //未来五个月
						         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
						        //未来六个月
						         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
						        //未来七个月
						         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
						        //未来八个月
						         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
						        //未来九个月
						         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
						        //未来十个月
						         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
						        //未来十一个月
						         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
						        //未来十二个月
						         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
						        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.3') ");
						        
						        
			                 //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
				        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.4') ");
				        
				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
				        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.5') ");

			            
				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
				        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.6') ");
				         
				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
				        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1') ");
				        
				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
				        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.2.1') ");
				        
				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
				        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.2.2') ");
				        
				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
				        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.2.3') ");
				        
				        
				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
				        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.2.4') ");
				        
				        
				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
				        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.2') ");
				        
				      //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
				        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.1') ");
				        
				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
				        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.2') ");
				        
				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
				        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.3') ");
				        
				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
				        
				         DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.4') ");
				        
				      //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
				        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.5') ");
				      
				         
				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
				        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.6') ");
				        
				        
				      //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
				        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.7') ");
				        
				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
				        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.8') ");
				        
				        
				      //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
				        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.9') ");
				        
				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
				        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.10') ");
				        
				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
				        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.11') ");
				        
				      //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
				        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.12') ");
				        
				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
				        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.13') ");
				        
				        
				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
				        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3') ");
				        
				        
				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
				        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.4.1') ");
				        
				        
				      //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
				        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.4.2') ");
				        
				        
								        
							            //未来一个月
							     ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
							    //未来两个月
							     TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
							    //未来三个月
							     THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
							    //未来四个月
							     FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
							    //未来五个月
							     FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
							    //未来六个月
							     SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
							    //未来七个月
							     SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
							    //未来八个月
							     EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
							    //未来九个月
							     NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
							    //未来十个月
							     TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
							    //未来十一个月
							     ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
							    //未来十二个月
							     TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
							    DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.4.3') ");
							    
							    
							    
							  //未来一个月
							    ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
							   //未来两个月
							    TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
							   //未来三个月
							    THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
							   //未来四个月
							    FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
							   //未来五个月
							    FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
							   //未来六个月
							    SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
							   //未来七个月
							    SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
							   //未来八个月
							    EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
							   //未来九个月
							    NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
							   //未来十个月
							    TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
							   //未来十一个月
							    ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
							   //未来十二个月
							    TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
							   DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.4') ");
							   
							 //未来一个月
							   ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
							  //未来两个月
							   TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
							  //未来三个月
							   THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
							  //未来四个月
							   FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
							  //未来五个月
							   FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
							  //未来六个月
							   SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
							  //未来七个月
							   SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
							  //未来八个月
							   EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
							  //未来九个月
							   NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
							  //未来十个月
							   TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
							  //未来十一个月
							   ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
							  //未来十二个月
							   TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
							  DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3') ");
							  
							  //未来一个月
						         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
						        //未来两个月
						         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
						        //未来三个月
						         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
						        //未来四个月
						         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
						        //未来五个月
						         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
						        //未来六个月
						         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
						        //未来七个月
						         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
						        //未来八个月
						         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
						        //未来九个月
						         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
						        //未来十个月
						         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
						        //未来十一个月
						         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
						        //未来十二个月
						         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
						        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1') ");
						        
						        
						           //未来一个月
						         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
						        //未来两个月
						         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
						        //未来三个月
						         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
						        //未来四个月
						         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
						        //未来五个月
						         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
						        //未来六个月
						         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
						        //未来七个月
						         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
						        //未来八个月
						         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
						        //未来九个月
						         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
						        //未来十个月
						         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
						        //未来十一个月
						         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
						        //未来十二个月
						         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
						        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.2') ");
						        
						        
						      //未来一个月
						         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
						        //未来两个月
						         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
						        //未来三个月
						         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
						        //未来四个月
						         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
						        //未来五个月
						         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
						        //未来六个月
						         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
						        //未来七个月
						         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
						        //未来八个月
						         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
						        //未来九个月
						         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
						        //未来十个月
						         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
						        //未来十一个月
						         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
						        //未来十二个月
						         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
						        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.3') ");
						        
						        //未来一个月
						         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
						        //未来两个月
						         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
						        //未来三个月
						         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
						        //未来四个月
						         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
						        //未来五个月
						         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
						        //未来六个月
						         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
						        //未来七个月
						         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
						        //未来八个月
						         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
						        //未来九个月
						         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
						        //未来十个月
						         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
						        //未来十一个月
						         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
						        //未来十二个月
						         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
						        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.4') ");
						        
						        
						      //未来一个月
						         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
						        //未来两个月
						         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
						        //未来三个月
						         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
						        //未来四个月
						         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
						        //未来五个月
						         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
						        //未来六个月
						         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
						        //未来七个月
						         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
						        //未来八个月
						         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
						        //未来九个月
						         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
						        //未来十个月
						         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
						        //未来十一个月
						         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
						        //未来十二个月
						         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
						        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.5') ");
						        
						        //未来一个月
						         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
						        //未来两个月
						         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
						        //未来三个月
						         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
						        //未来四个月
						         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
						        //未来五个月
						         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
						        //未来六个月
						         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
						        //未来七个月
						         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
						        //未来八个月
						         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
						        //未来九个月
						         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
						        //未来十个月
						         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
						        //未来十一个月
						         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
						        //未来十二个月
						         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
						        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.1') ");
						   
						        //未来一个月
						         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
						        //未来两个月
						         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
						        //未来三个月
						         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
						        //未来四个月
						         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
						        //未来五个月
						         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
						        //未来六个月
						         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
						        //未来七个月
						         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
						        //未来八个月
						         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
						        //未来九个月
						         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
						        //未来十个月
						         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
						        //未来十一个月
						         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
						        //未来十二个月
						         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
						        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.2') ");
						   
							 
						      //未来一个月
						         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
						        //未来两个月
						         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
						        //未来三个月
						         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
						        //未来四个月
						         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
						        //未来五个月
						         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
						        //未来六个月
						         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
						        //未来七个月
						         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
						        //未来八个月
						         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
						        //未来九个月
						         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
						        //未来十个月
						         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
						        //未来十一个月
						         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
						        //未来十二个月
						         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
						        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.3') ");
						   
							

						        //未来一个月
						         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
						        //未来两个月
						         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
						        //未来三个月
						         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
						        //未来四个月
						         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
						        //未来五个月
						         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
						        //未来六个月
						         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
						        //未来七个月
						         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
						        //未来八个月
						         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
						        //未来九个月
						         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
						        //未来十个月
						         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
						        //未来十一个月
						         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
						        //未来十二个月
						         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
						        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.4') ");
						   
							
						        //未来一个月
						         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
						        //未来两个月
						         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
						        //未来三个月
						         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
						        //未来四个月
						         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
						        //未来五个月
						         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
						        //未来六个月
						         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
						        //未来七个月
						         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
						        //未来八个月
						         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
						        //未来九个月
						         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
						        //未来十个月
						         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
						        //未来十一个月
						         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
						        //未来十二个月
						         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
						        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.5') ");
						   
							
						        //未来一个月
						         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
						        //未来两个月
						         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
						        //未来三个月
						         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
						        //未来四个月
						         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
						        //未来五个月
						         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
						        //未来六个月
						         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
						        //未来七个月
						         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
						        //未来八个月
						         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
						        //未来九个月
						         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
						        //未来十个月
						         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
						        //未来十一个月
						         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
						        //未来十二个月
						         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
						        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.6') ");
						   
							

						        //未来一个月
						         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
						        //未来两个月
						         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
						        //未来三个月
						         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
						        //未来四个月
						         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
						        //未来五个月
						         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
						        //未来六个月
						         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
						        //未来七个月
						         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
						        //未来八个月
						         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
						        //未来九个月
						         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
						        //未来十个月
						         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
						        //未来十一个月
						         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
						        //未来十二个月
						         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
						        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.6') ");
						   
							


						        //未来一个月
						         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
						        //未来两个月
						         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
						        //未来三个月
						         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
						        //未来四个月
						         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
						        //未来五个月
						         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
						        //未来六个月
						         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
						        //未来七个月
						         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
						        //未来八个月
						         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
						        //未来九个月
						         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
						        //未来十个月
						         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
						        //未来十一个月
						         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
						        //未来十二个月
						         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
						        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2') ");
						   
						        //未来一个月
						         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
						        //未来两个月
						         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
						        //未来三个月
						         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
						        //未来四个月
						         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
						        //未来五个月
						         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
						        //未来六个月
						         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
						        //未来七个月
						         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
						        //未来八个月
						         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
						        //未来九个月
						         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
						        //未来十个月
						         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
						        //未来十一个月
						         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
						        //未来十二个月
						         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
						        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2') ");
					        
				                DBSql.update("UPDATE   BO_EU_YWXTB_Z  SET ONEM= (SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
								DBSql.update("UPDATE   BO_EU_YWXTB_Z  SET TWOM= (SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
								DBSql.update("UPDATE   BO_EU_YWXTB_Z  SET THREEM= (SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");    
								DBSql.update("UPDATE   BO_EU_YWXTB_Z  SET FOURM= (SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
								DBSql.update("UPDATE   BO_EU_YWXTB_Z  SET FIVEM= (SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
								DBSql.update("UPDATE   BO_EU_YWXTB_Z  SET SIXM= (SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
								DBSql.update("UPDATE   BO_EU_YWXTB_Z  SET SEVENM= (SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
								DBSql.update("UPDATE   BO_EU_YWXTB_Z  SET EIGHTM= (SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
								DBSql.update("UPDATE   BO_EU_YWXTB_Z  SET NINEM= (SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
								DBSql.update("UPDATE   BO_EU_YWXTB_Z  SET TENM= (SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
								DBSql.update("UPDATE   BO_EU_YWXTB_Z  SET ELEVENM= (SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
								DBSql.update("UPDATE   BO_EU_YWXTB_Z  SET TWELVEM= (SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
								
					        
					        DBSql.update("UPDATE BO_EU_YWXTB_Z  SET HJM = (SELECT HJM FROM BO_EU_YWXTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT HJM FROM BO_EU_YWXTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
					        DBSql.update("UPDATE BO_EU_YWXTB_Z  SET ONEM = (SELECT ONEM FROM BO_EU_YWXTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT ONEM FROM BO_EU_YWXTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
					        DBSql.update("UPDATE BO_EU_YWXTB_Z  SET TWOM = (SELECT TWOM FROM BO_EU_YWXTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT TWOM FROM BO_EU_YWXTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
					        DBSql.update("UPDATE BO_EU_YWXTB_Z  SET THREEM = (SELECT THREEM FROM BO_EU_YWXTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT THREEM FROM BO_EU_YWXTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
					        DBSql.update("UPDATE BO_EU_YWXTB_Z  SET FOURM = (SELECT FOURM FROM BO_EU_YWXTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT FOURM FROM BO_EU_YWXTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
					        DBSql.update("UPDATE BO_EU_YWXTB_Z  SET FIVEM = (SELECT FIVEM FROM BO_EU_YWXTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT FIVEM FROM BO_EU_YWXTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
					        DBSql.update("UPDATE BO_EU_YWXTB_Z  SET SIXM = (SELECT SIXM FROM BO_EU_YWXTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT SIXM FROM BO_EU_YWXTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
					        DBSql.update("UPDATE BO_EU_YWXTB_Z  SET SEVENM = (SELECT SEVENM FROM BO_EU_YWXTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT SEVENM FROM BO_EU_YWXTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
					        DBSql.update("UPDATE BO_EU_YWXTB_Z  SET EIGHTM = (SELECT EIGHTM FROM BO_EU_YWXTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT EIGHTM FROM BO_EU_YWXTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
					        DBSql.update("UPDATE BO_EU_YWXTB_Z  SET NINEM = (SELECT NINEM FROM BO_EU_YWXTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT NINEM FROM BO_EU_YWXTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
					        DBSql.update("UPDATE BO_EU_YWXTB_Z  SET TENM = (SELECT TENM FROM BO_EU_YWXTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT TENM FROM BO_EU_YWXTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
					        DBSql.update("UPDATE BO_EU_YWXTB_Z  SET ELEVENM = (SELECT ELEVENM FROM BO_EU_YWXTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT ELEVENM FROM BO_EU_YWXTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
					        DBSql.update("UPDATE BO_EU_YWXTB_Z  SET TWELVEM = (SELECT TWELVEM FROM BO_EU_YWXTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT TWELVEM FROM BO_EU_YWXTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");

					        
					        DBSql.update("UPDATE   BO_EU_YWXTB_Z  SET ONEM= (SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
							DBSql.update("UPDATE   BO_EU_YWXTB_Z  SET TWOM= (SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
							DBSql.update("UPDATE   BO_EU_YWXTB_Z  SET THREEM= (SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");    
							DBSql.update("UPDATE   BO_EU_YWXTB_Z  SET FOURM= (SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
							DBSql.update("UPDATE   BO_EU_YWXTB_Z  SET FIVEM= (SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
							DBSql.update("UPDATE   BO_EU_YWXTB_Z  SET SIXM= (SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
							DBSql.update("UPDATE   BO_EU_YWXTB_Z  SET SEVENM= (SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
							DBSql.update("UPDATE   BO_EU_YWXTB_Z  SET EIGHTM= (SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
							DBSql.update("UPDATE   BO_EU_YWXTB_Z  SET NINEM= (SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
							DBSql.update("UPDATE   BO_EU_YWXTB_Z  SET TENM= (SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
							DBSql.update("UPDATE   BO_EU_YWXTB_Z  SET ELEVENM= (SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
							DBSql.update("UPDATE   BO_EU_YWXTB_Z  SET TWELVEM= (SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
							
						      //未来一个月
					         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
					        //未来两个月
					         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
					        //未来三个月
					         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
					        //未来四个月
					         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
					        //未来五个月
					         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
					        //未来六个月
					         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
					        //未来七个月
					         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
					        //未来八个月
					         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
					        //未来九个月
					         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
					        //未来十个月
					         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
					        //未来十一个月
					         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
					        //未来十二个月
					         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
					        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('3.11') ");
				        
					        //未来一个月
					         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
					        //未来两个月
					         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
					        //未来三个月
					         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
					        //未来四个月
					         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
					        //未来五个月
					         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
					        //未来六个月
					         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
					        //未来七个月
					         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
					        //未来八个月
					         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
					        //未来九个月
					         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
					        //未来十个月
					         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
					        //未来十一个月
					         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
					        //未来十二个月
					         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
					        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('3.13') ");
				        
					        
					                    DBSql.update("UPDATE   BO_EU_YWXTB_Z  SET ONEM= (SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
					    				DBSql.update("UPDATE   BO_EU_YWXTB_Z  SET TWOM= (SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
					    				DBSql.update("UPDATE   BO_EU_YWXTB_Z  SET THREEM= (SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");    
					    				DBSql.update("UPDATE   BO_EU_YWXTB_Z  SET FOURM= (SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
					    				DBSql.update("UPDATE   BO_EU_YWXTB_Z  SET FIVEM= (SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
					    				DBSql.update("UPDATE   BO_EU_YWXTB_Z  SET SIXM= (SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
					    				DBSql.update("UPDATE   BO_EU_YWXTB_Z  SET SEVENM= (SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
					    				DBSql.update("UPDATE   BO_EU_YWXTB_Z  SET EIGHTM= (SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
					    				DBSql.update("UPDATE   BO_EU_YWXTB_Z  SET NINEM= (SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
					    				DBSql.update("UPDATE   BO_EU_YWXTB_Z  SET TENM= (SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
					    				DBSql.update("UPDATE   BO_EU_YWXTB_Z  SET ELEVENM= (SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
					    				DBSql.update("UPDATE   BO_EU_YWXTB_Z  SET TWELVEM= (SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
					    				
					    			    DBSql.update("UPDATE   BO_EU_YWXTB_Z  SET ONEM= (SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(ONEM)   from   BO_EU_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
					    				DBSql.update("UPDATE   BO_EU_YWXTB_Z  SET TWOM= (SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(TWOM)   from   BO_EU_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
					    				DBSql.update("UPDATE   BO_EU_YWXTB_Z  SET THREEM= (SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(THREEM)   from   BO_EU_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");    
					    				DBSql.update("UPDATE   BO_EU_YWXTB_Z  SET FOURM= (SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(FOURM)   from   BO_EU_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
					    				DBSql.update("UPDATE   BO_EU_YWXTB_Z  SET FIVEM= (SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(FIVEM)   from   BO_EU_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
					    				DBSql.update("UPDATE   BO_EU_YWXTB_Z  SET SIXM= (SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(SIXM)   from   BO_EU_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
					    				DBSql.update("UPDATE   BO_EU_YWXTB_Z  SET SEVENM= (SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(SEVENM)   from   BO_EU_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
					    				DBSql.update("UPDATE   BO_EU_YWXTB_Z  SET EIGHTM= (SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(EIGHTM)   from   BO_EU_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
					    				DBSql.update("UPDATE   BO_EU_YWXTB_Z  SET NINEM= (SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(NINEM)   from   BO_EU_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
					    				DBSql.update("UPDATE   BO_EU_YWXTB_Z  SET TENM= (SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(TENM)   from   BO_EU_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
					    				DBSql.update("UPDATE   BO_EU_YWXTB_Z  SET ELEVENM= (SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(ELEVENM)   from   BO_EU_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
					    				DBSql.update("UPDATE   BO_EU_YWXTB_Z  SET TWELVEM= (SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(TWELVEM)   from   BO_EU_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
					    				
							
					        DBSql.update("update BO_EU_YWXTB_Z set  HJM=ONEM+TWOM+THREEM+FOURM+FIVEM+SIXM+SEVENM+EIGHTM+NINEM+TENM+ELEVENM+TWELVEM  where  BINDID='"+bindId+"'");
					        DBSql.update("update BO_EU_YWXTB_Z set  ONEM='0',TWOM='0',THREEM='0',FOURM='0',FIVEM='0',SIXM='0',SEVENM='0',EIGHTM='0',NINEM='0',TENM='0',ELEVENM='0',TWELVEM='0',HJM='0' where  BINDID='"+bindId+"' and BM in ('2','1','3','4') ");
					        
//						    String HJywjh =DBSql.getString("SELECT sum(HJ)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1','1.2')");
//						    DBSql.update("update BO_EU_YWXTB_Z set  HJ='"+HJywjh+"'  where  BINDID='"+bindId+"' AND BM ='1'");
//						    String HJzjjh =DBSql.getString("SELECT sum(HJ)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3')");
//						    DBSql.update("update BO_EU_YWXTB_Z set  HJ='"+HJzjjh+"'  where  BINDID='"+bindId+"' AND BM ='2'");
						    	   	 															        
						    	   	 															     
						    	   	 															        
						    	   	 															        
				      }
				 
				 
				 
				 public static void YsSK( String  bid) throws JobExecutionException   {
						
						
					    List<RowMap> dataList=null;
								    System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:"+"收款业务线回写补偿开始"); 
									    
									    
									    

										   //收款业务线回写补偿
										    String SK="select * from  (select  * from  BO_TJ_YC_SKYS_M  where  YWX is not null and bindid = '"+bid+"' ORDER BY UPDATEDATE DESC) ";
										    dataList = DBSql.getMaps(SK);
										 
										    //准备回写执行数
										    if  (dataList != null && dataList.size() > 0) {
												 for (RowMap rowMap : dataList) {
													 String processInstId=rowMap.getString("BINDID");
											//遍历付款
										    BO  boFkbhxM = SDK.getBOAPI().getByProcess("BO_TJ_YC_SKYS_M", processInstId);
										    //收款
										    String PAYEE_PK=boFkbhxM.getString("SKDW_PK");
										    //付款
										    String PAYMENT_UNIT_PK=boFkbhxM.getString("FKDW_PK");
										    //业务线
										    String YWX=boFkbhxM.getString("YWX");
										    String REIMBURSEMENT_TYPE=boFkbhxM.getString("SKTYPE");
										    String zf="+";
										    String bm="";
										    if(REIMBURSEMENT_TYPE.equals("1")){
										    	zf="+";
										    	bm="2.1%";
										    }else{
										    	bm="2.1%";
										    	zf="-";
										    }
										    String  BINDID =processInstId;
										    String  bindid=DBSql.getString("select bindid from  (select  bindid from  BO_EU_YS_YWXTB_M where TBZX='"+YWX+"'  and isend='1'   ORDER BY UPDATEDATE DESC) WHERE  ROWNUM = 1 ");
											//String sql="SELECT * from  BO_TJ_YC_SK_S   WHERE BINDID ='"+BINDID+"' and XJLMXXM in (select ZBMC  from   BO_EU_TBMBMX) or   XJLMXXM = '内部结算款' or   XJLMXXM = '内部利息收支'";
											String sql="SELECT * from  BO_TJ_YC_SK_S   WHERE BINDID ='"+BINDID+"' ";
											
											
											
											
											
										    List<RowMap> dataList1 = DBSql.getMaps(sql);
										      // 获取当前时间
									        Date currentDate = new Date();

									        // 定义日期格式
									        SimpleDateFormat formatter = new SimpleDateFormat("yyyy-MM-dd");

									        // 格式化日期
									        String formattedDate = formatter.format(currentDate);
										    String  YF=baseUtil.GetMounthP(formattedDate);
										    if  (dataList1 != null && dataList1.size() > 0) {
												 for (RowMap rowMap1 : dataList1) {
													 String BUSINESS_TYPE_PK=rowMap1.getString("XJLMXXM_PK");
													 //明细金额
													 String DETAILED_AMOUNT=rowMap1.getString("SKJE");
													 //指标名称
													 String zbmc=rowMap1.getString("XJLMXXM");
													 
													 System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YsSK_XJLMXXM:"+zbmc); 

													 
													 if(zbmc.equals("商品销售收入")||zbmc.equals("提供服务收入")||zbmc.equals("提供租赁服务收入")||zbmc.equals("出行服务预存收")||zbmc.equals("代订机票收入")||zbmc.equals("代订火车票收入")||zbmc.equals("代订住宿收入")||zbmc.equals("代订用车收入")||zbmc.equals("代订服务收入")){
															zbmc="经营性净到款V5";
															 
														 }
													 if(zbmc.equals("资本金")||zbmc.equals("资本溢价")){
															 zbmc="战略项目净到款V5";
														
														 }
													 //内部结算款   内部借款
													 if(zbmc.equals("内部结算款")||zbmc.equals("内部借款")||zbmc.equals("内部利息收支")){
														 
														 String SKZBMC="";
														 String FKZBMC="";
														 if(PAYEE_PK.equals("91460000MA5TX4AK06")||PAYEE_PK.equals("91110105335497258Y")||PAYMENT_UNIT_PK.equals("91460000MA5TX4AK06")){
														 if(zbmc.equals("内部结算款")){
															 SKZBMC="内部结算收入";
															 FKZBMC="内部结算支出";
														 }
														 } 
//														 if(zbmc.equals("内部利息收支")){
//															 SKZBMC="内部利息收入";
//															 FKZBMC="内部利息支出";
//														 }
														 if(zbmc.equals("内部借款")){
//															 SKZBMC="2.1.5.1";
//															 FKZBMC="2.2.4.1";
														 }
													
														 System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YsSK_SKZBMC:"+SKZBMC); 
														 System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YsSK_FKZBMC:"+FKZBMC); 
														 System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YsSK_PAYEE_PK:"+PAYEE_PK); 
														 System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YsSK_PAYMENT_UNIT_PK:"+PAYMENT_UNIT_PK); 
														 
														 String  SK_UNIFIED_CD=SDK.getRuleAPI().executeAtScript("@sqlValue(select id from ORGDEPARTMENT where  DEPARTMENTNAME=(select   JTNM  from  BO_TJ_TJFRDW_DA  where UNIFIED_CD='"+PAYEE_PK+"'  and JTNM is not null  and  CLOSED='0' GROUP BY JTNM) )");
														 String  FK_UNIFIED_CD=SDK.getRuleAPI().executeAtScript("@sqlValue(select id from ORGDEPARTMENT where  DEPARTMENTNAME=(select JTNM  from  BO_TJ_TJFRDW_DA  where UNIFIED_CD='"+PAYMENT_UNIT_PK+"'  and JTNM is not null  and  CLOSED='0' GROUP BY JTNM) )");
													    
//														 String  sk_ywx="";
														 String  fk_ywx="";
														
															 //天九总部
//															 if(SK_UNIFIED_CD.equals("d07454c6-2f05-4e53-ba3b-9f7f88e25d2e")){
//																 sk_ywx="财务管理中心";
//															 }else if(SK_UNIFIED_CD.equals("716ce3c2-a37c-432d-8de6-872220aed5da")){
//																 sk_ywx="康老板集团事务";
//															 }else if(SK_UNIFIED_CD.equals("3c53bcc2-4821-44bb-8573-8e637dbad404")){
//																 sk_ywx="康旅集团事务";
//															 }else if(SK_UNIFIED_CD.equals("e8a64bb4-4922-4016-92cc-87aa51f4e554")){
//																 sk_ywx="锦上集团事务";
//															 }else if(SK_UNIFIED_CD.equals("0f4276d2-c490-4fd0-9146-f3b0311fc98e")){
//																 sk_ywx="数科集团事务";
//															 }
//															 System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YsSK_sk_ywx:"+sk_ywx); 
															 String skbid=DBSql.getString("select  bindid from  BO_EU_YS_YWXTB_M where TBZX='"+YWX+"'   ");
															 String sqls="";
															 if(zbmc.equals("内部借款")){
																 sqls="update  BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+skbid+"' and BM='"+SKZBMC+"'";	 
																 }else{
																 sqls="update  BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+skbid+"' and ZBMC='"+SKZBMC+"'";
																 }
															 
															 DBSql.update(sqls);
															 try {
																baseUtil.saveAfterZXHX(skbid,"BO_EU_YS_YWXTB_Z");
															} catch (Exception e) {
																// TODO Auto-generated catch block
																System.out.println("SumYwxProcessPassJob_Exception:"+e.getMessage());
															 
														 }
															 
															 //天九总部
															 if(FK_UNIFIED_CD.equals("d07454c6-2f05-4e53-ba3b-9f7f88e25d2e")){
																 fk_ywx="财务管理中心";
															 }else if(FK_UNIFIED_CD.equals("716ce3c2-a37c-432d-8de6-872220aed5da")){
																 fk_ywx="康老板集团事务";
															 }else if(FK_UNIFIED_CD.equals("3c53bcc2-4821-44bb-8573-8e637dbad404")){
																 fk_ywx="康旅集团事务";
															 }else if(FK_UNIFIED_CD.equals("e8a64bb4-4922-4016-92cc-87aa51f4e554")){
																 fk_ywx="锦上集团事务";
															 }else if(FK_UNIFIED_CD.equals("0f4276d2-c490-4fd0-9146-f3b0311fc98e")){
																 fk_ywx="数科集团事务";
															 }else if(FK_UNIFIED_CD.equals("bee10ab8-80c2-41d1-b1de-e2f2fdfbfebb")){
																 fk_ywx="通航集团事务";
															 }
															 String fkbid=DBSql.getString("select  bindid from  BO_EU_YS_YWXTB_M where TBZX='"+fk_ywx+"' and  LCZT='1'    ORDER BY UPDATEDATE DESC ");
															
															 System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob_zbmc:"+zbmc); 
			                                                 String  updateSql="";
															 if(zbmc.equals("内部借款")){
																 updateSql="update  BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+fkbid+"' and BM='"+FKZBMC+"'";	 
															 }else{
																 updateSql="update  BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+fkbid+"' and ZBMC='"+FKZBMC+"'";
																 }
															 
															 System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob_updateSql:"+updateSql); 
														     DBSql.update(updateSql);
//															 String jtbid=DBSql.getString("select bindid from  BO_EU_JTTB_M where SSJT='"+SK_UNIFIED_CD+"' and SSYF='"+SSYF+"'  ");
//															 DBSql.update("update  BO_EU_JTTB_Z  set  "+YF+"='"+YF+"+"+DETAILED_AMOUNT+"'   where bindid='"+jtbid+"' and ZBMC='"+FKZBMC+"'");
															 try {
																baseUtil.saveAfterZXHX(fkbid,"BO_EU_YS_YWXTB_Z");
															} catch (Exception e) {
																// TODO Auto-generated catch block
																System.out.println("SumYwxProcessPassJob_Exception:"+e.getMessage());
															} 
															
													 
													 }else{
														 String  zb=DBSql.getString("select count(*) from  BO_EU_TBMBMX  where  ZBMC='"+zbmc+"' and BM like '2.%'"); 
														 String  updateSql="";
														 if(!zb.equals("0")){
															 
													       updateSql="update   BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+" where ZBMC='"+zbmc+"' and bindid='"+bindid+"' and  BM like '"+bm+"'";
														 }else{
														   updateSql="update   BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+" where ZBMC='"+zbmc+"' and bindid='"+bindid+"'";
														 }
														 System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob_updateSql:"+updateSql); 
													     DBSql.update(updateSql);
													   try {
															baseUtil.saveAfterZXHX(bindid,"BO_EU_YS_YWXTB_Z");
														} catch (Exception e) {
															// TODO Auto-generated catch block
															System.out.println("SumYwxProcessPassJob_Exception:"+e.getMessage());
															
															
														} 
													 }
												 }
											}
										  
											
										}
								 
								 
								 }
										    
										    System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:"+"收款业务线回写补偿结束"); 

					    
							    
					    }
				 
				 public static void YSDGywxOld(String  bid) throws JobExecutionException   {
						
						
						List<RowMap> dataList=null;
						
						System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:"+"预算旧对公业务线回写补偿开始");
						
						//对公业务线回写补偿
						String dDg="select  * from  BO_TJ_YC_FKBX_M  where  YWX is not null and bindid = '"+bid+"'";
						// String dDg="select  * from  BO_EU_APMGT_DGM  where  DOCUMENT_NUMBER='ZF202502060062' or DOCUMENT_NUMBER='ZF202502210157'";
						dataList = DBSql.getMaps(dDg);
						
						//准备回写执行数
						if  (dataList != null && dataList.size() > 0) {
							for (RowMap rowMap : dataList) {
								String processInstId=rowMap.getString("BINDID");
								//遍历付款
								BO  boFkbhxM = SDK.getBOAPI().getByProcess("BO_TJ_YC_FKBX_M", processInstId);
								//业务线
								String YWX=boFkbhxM.getString("YWX");
								String REIMBURSEMENT_TYPE=boFkbhxM.getString("FKTYPE");
								String zf="+";
								String bm="";
								if(REIMBURSEMENT_TYPE.equals("1")){
									zf="+";
									bm="2.2%";
								}else{
									bm="2.2%";
									zf="-";
								}
								String  BINDID =processInstId;
								String  bindid=DBSql.getString("select bindid  from (select  bindid from  BO_EU_YS_YWXTB_M where TBZX='"+YWX+"' and isend='1'  ORDER BY UPDATEDATE DESC) WHERE ROWNUM = 1 ");
								String sql="SELECT * from  BO_TJ_YC_FK_S   WHERE BINDID ='"+BINDID+"' ";
								List<RowMap> dataList1 = DBSql.getMaps(sql);
								System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YSDGywx_bindid:"+bindid);
								System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YSDGywx_YWX:"+YWX);
								//收款
								String PAYEE_PK=boFkbhxM.getString("PAYEE_PK");
								String PAYMENT_UNIT_PK=boFkbhxM.getString("PAYMENT_UNIT_PK");
								String SSYF=boFkbhxM.getString("ZFRQ");
								//付款
//							    String PAYMENT_UNIT_PK=boFkbhxM.getString("PAYMENT_UNIT_PK");
								String  YF=baseUtil.GetMounthP(SSYF);
								
								
								
								if  (dataList1 != null && dataList1.size() > 0) {
									for (RowMap rowMap1 : dataList1) {
										
										//明细金额
										String DETAILED_AMOUNT=rowMap1.getString("FKMXJE");
										
										
										String  SK_UNIFIED_CD=SDK.getRuleAPI().executeAtScript("@sqlValue(select id from ORGDEPARTMENT where  DEPARTMENTNAME=(select   JTNM  from  BO_TJ_TJFRDW_DA  where UNIFIED_CD='"+PAYEE_PK+"'  and JTNM is not null  and  CLOSED='0' GROUP BY JTNM) )");
										// String  FK_UNIFIED_CD=SDK.getRuleAPI().executeAtScript("@sqlValue(select id from ORGDEPARTMENT where  DEPARTMENTNAME=(select JTNM  from  BO_TJ_TJFRDW_DA  where UNIFIED_CD='"+PAYMENT_UNIT_PK+"'  and JTNM is not null  and  CLOSED='0' GROUP BY JTNM) )");
										
										
										//指标名称
										String zbmc=rowMap1.getString("XJLMXXM");
										
										
										if(zbmc.equals("商品销售收入")||zbmc.equals("提供服务收入")||zbmc.equals("提供租赁服务收入")||zbmc.equals("出行服务预存收")||zbmc.equals("代订机票收入")||zbmc.equals("代订火车票收入")||zbmc.equals("代订住宿收入")||zbmc.equals("代订用车收入")||zbmc.equals("代订服务收入")){
											zbmc="经营性净到款V5";
											
										}
										if(zbmc.equals("资本金")||zbmc.equals("资本溢价")){
											zbmc="战略项目净到款V5";
											
											
										}
										
										//内部结算款   内部借款
										if(zbmc.equals("内部结算款")||zbmc.equals("内部借款")||zbmc.equals("内部利息收支")){
											
											String SKZBMC="";
											
											String FKZBMC="";
											
											 if(PAYEE_PK.equals("91460000MA5TX4AK06")||PAYEE_PK.equals("91110105335497258Y")||PAYMENT_UNIT_PK.equals("91460000MA5TX4AK06")){
											if(zbmc.equals("内部结算款")){
												SKZBMC="内部结算收入";
												FKZBMC="内部结算支出";
											}
											 }	
//											if(zbmc.equals("内部利息收支")){
//												SKZBMC="内部利息收入";
//												FKZBMC="内部利息支出";
//											}
											if(zbmc.equals("内部借款")){
												SKZBMC="";
												FKZBMC="";
											}
											
											String  sk_ywx="";
											
											//天九总部
											if(SK_UNIFIED_CD.equals("d07454c6-2f05-4e53-ba3b-9f7f88e25d2e")){
												sk_ywx="财务管理中心";
											}else if(SK_UNIFIED_CD.equals("716ce3c2-a37c-432d-8de6-872220aed5da")){
												sk_ywx="康老板集团事务";
											}else if(SK_UNIFIED_CD.equals("3c53bcc2-4821-44bb-8573-8e637dbad404")){
												sk_ywx="康旅集团事务";
											}else if(SK_UNIFIED_CD.equals("e8a64bb4-4922-4016-92cc-87aa51f4e554")){
												sk_ywx="锦上集团事务";
											}else if(SK_UNIFIED_CD.equals("0f4276d2-c490-4fd0-9146-f3b0311fc98e")){
												sk_ywx="数科集团事务";
											}
											String skbid=DBSql.getString("select bindid from  (select  bindid from  BO_EU_YS_YWXTB_M where TBZX='"+sk_ywx+"'   ORDER BY UPDATEDATE DESC) WHERE  ROWNUM = 1");
											
											System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YSDGywx_YWX:"+"select bindid from  (select  bindid from  BO_EU_YS_YWXTB_M where TBZX='"+sk_ywx+"'    ORDER BY UPDATEDATE DESC) WHERE  ROWNUM = 1");
											System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YSDGywx_skbid:"+skbid);
											String updateSqlSK="";
											if(zbmc.equals("内部借款")){
												updateSqlSK="update  BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+skbid+"' and BM='"+SKZBMC+"'";	 
											}else{
												updateSqlSK="update  BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+skbid+"' and ZBMC='"+SKZBMC+"'";
											}
											DBSql.update(updateSqlSK);
											System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YSDGywx_updateSqlSK:"+updateSqlSK);
											
											
											//天九总部
//												 if(FK_UNIFIED_CD.equals("d07454c6-2f05-4e53-ba3b-9f7f88e25d2e")){
//													 fk_ywx="财务管理中心";
//												 }else if(FK_UNIFIED_CD.equals("716ce3c2-a37c-432d-8de6-872220aed5da")){
//													 fk_ywx="康老板集团事务";
//												 }else if(FK_UNIFIED_CD.equals("3c53bcc2-4821-44bb-8573-8e637dbad404")){
//													 fk_ywx="康旅集团事务";
//												 }else if(FK_UNIFIED_CD.equals("e8a64bb4-4922-4016-92cc-87aa51f4e554")){
//													 fk_ywx="锦上集团事务";
//												 }else if(FK_UNIFIED_CD.equals("0f4276d2-c490-4fd0-9146-f3b0311fc98e")){
//													 fk_ywx="数科集团事务";
//												 }else if(FK_UNIFIED_CD.equals("bee10ab8-80c2-41d1-b1de-e2f2fdfbfebb")){
//													 fk_ywx="通航集团事务";
//												 }
											String updateSqlFK="";
											String fkbid=DBSql.getString("select bindid from  (select  bindid from  BO_EU_YS_YWXTB_M where TBZX='"+YWX+"'    ORDER BY UPDATEDATE DESC) WHERE  ROWNUM = 1");
											
											System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YSDGywx_YWX:"+"select bindid from  (select  bindid from  BO_EU_YS_YWXTB_M where TBZX='"+YWX+"'    ORDER BY UPDATEDATE DESC) WHERE  ROWNUM = 1");
											System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YSDGywx_fkbid:"+fkbid);
											if(zbmc.equals("内部借款")){
												updateSqlFK="update  BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+fkbid+"' and BM='"+FKZBMC+"'";	 
											}else {
												updateSqlFK="update  BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+fkbid+"' and ZBMC='"+FKZBMC+"'";
											}
											DBSql.update(updateSqlFK);
//												 String jtbid=DBSql.getString("select bindid from  BO_EU_JTTB_M where SSJT='"+SK_UNIFIED_CD+"' and SSYF='"+SSYF+"'  ");
//												 DBSql.update("update  BO_EU_JTTB_Z  set  "+YF+"='"+YF+"+"+DETAILED_AMOUNT+"'   where bindid='"+jtbid+"' and ZBMC='"+FKZBMC+"'");
											System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YSDGywx_updateSqlFK:"+updateSqlFK);
											
											
										}else{
											
											
											String  zb=DBSql.getString("select count(*) from  BO_EU_TBMBMX  where  ZBMC='"+zbmc+"' and BM like '2.%'"); 
											String  updateSql="";
											if(!zb.equals("0")){
												
												updateSql="update   BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+" where ZBMC='"+zbmc+"' and bindid='"+bindid+"' and  BM like '"+bm+"'";
											}else{
												updateSql="update   BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+" where ZBMC='"+zbmc+"' and bindid='"+bindid+"'";
											}
											System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YSDGywx_updateSql:"+updateSql);
											DBSql.update(updateSql);
											
											
										}
									}
								}
								
								
								
							}
							
						}
						
						System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:"+"对公业务线汇总计算回写补偿开始"); 
						String sql="select  bindid from  BO_EU_TJJTYS_HZ_M where  isend='1'  ";
						List<RowMap> dataList1 = DBSql.getMaps(sql);
						
						if  (dataList1 != null && dataList1.size() > 0) {
							for (RowMap rowMap1 : dataList1) {
								String fkbid=rowMap1.getString("bindid");
								try {
									baseUtil.saveAfterZXHX(fkbid,"BO_EU_YS_YWXTB_Z");
								} catch (Exception e) {
									// TODO Auto-generated catch block
									e.printStackTrace();
								}
							}
						}
						System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:"+"旧对公业务线汇总计算回写补偿结束"); 
					}	
					
					

}

