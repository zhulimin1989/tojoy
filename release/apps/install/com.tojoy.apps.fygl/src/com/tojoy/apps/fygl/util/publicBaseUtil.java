package com.tojoy.apps.fygl.util;

import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Date;
import java.util.List;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.BPMNError;
import com.actionsoft.sdk.local.SDK;

public class publicBaseUtil {
	
	//根据所传的字符串转化为日期 月份加1
//	public static String mounthP(String dateString){
//		  
//	    SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM");
//	    String newDateString="";
//	    
//	    try {
//	        // 将字符串转换为日期
//	        Date date = sdf.parse(dateString);
//	        
//	        // 使用Calendar来增加月份
//	        Calendar calendar = Calendar.getInstance();
//	        calendar.setTime(date);
//	        calendar.add(Calendar.MONTH, 1); // 增加1个月
//	        
//	        // 将增加月份后的日期转换回字符串
//	         newDateString = sdf.format(calendar.getTime());
//	        System.out.println("新的日期字符串: " + newDateString);
//	        
//	    } catch (Exception e) {
//	        e.printStackTrace();
//	    }
//		return newDateString;
//	}
//	
	public static String MINGANWZ(String FK_WHERE,String ts){
    if (!UtilString.isEmpty(FK_WHERE)) {
      	String strSy = FK_WHERE;
      	String strMgzfSql = "select MINGANWZ from BO_TJ_MINGANWZ_DA where CLOSED=0";
      	List<RowMap> lsMgzf = DBSql.getMaps(strMgzfSql, new Object[]{});
      	String strMgzfMsg = "";
      	for (RowMap rmMgzf : lsMgzf) {
      		String strMgzf = rmMgzf.getString("MINGANWZ");
      		if (strSy.indexOf(strMgzf) != -1) {
      			strMgzfMsg = strMgzfMsg + strMgzf;
      			strMgzfMsg = strMgzfMsg + "、";
      		}
      	}
      	if (strMgzfMsg.length() > 0) {
      		strMgzfMsg = strMgzfMsg.substring(0, strMgzfMsg.length() - 1);
      		strMgzfMsg = ts+"字段包含“" + strMgzfMsg + "”等敏感文字，删除后再提交！";
      		throw new BPMNError(strMgzfMsg);
      	}
      }
	return FK_WHERE;
	}
	
	
	 public static void saveAfterZX( String bindId) throws Exception {
	        
	      
	       
		 
		 //未来一个月
	        String ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
	        //未来两个月
	        String TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
	        //未来三个月
	        String THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
	        //未来四个月
	        String FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
	        //未来五个月
	        String FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
	        //未来六个月
	        String SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
	        //未来七个月
	        String SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
	        //未来八个月
	        String EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
	        //未来九个月
	        String NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
	        //未来十个月
	        String TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
	        //未来十一个月
	        String ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
	        //未来十二个月
	        String TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
	        DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.3' ");
	        

	 
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
	        DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.4' ");
	        
	       

	        //未来一个月
	    	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
	    	        //未来两个月
	    	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
	    	        //未来三个月
	    	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
	    	        //未来四个月
	    	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
	    	        //未来五个月
	    	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
	    	        //未来六个月
	    	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
	    	        //未来七个月
	    	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
	    	        //未来八个月
	    	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
	    	        //未来九个月
	    	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
	    	        //未来十个月
	    	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
	    	        //未来十一个月
	    	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
	    	        //未来十二个月
	    	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
	    	        DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.5' "); 
	                
	    	        //未来一个月
	   	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
	   	        //未来两个月
	   	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
	   	        //未来三个月
	   	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
	   	        //未来四个月
	   	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
	   	        //未来五个月
	   	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
	   	        //未来六个月
	   	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
	   	        //未来七个月
	   	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
	   	        //未来八个月
	   	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
	   	        //未来九个月
	   	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
	   	        //未来十个月
	   	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
	   	        //未来十一个月
	   	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
	   	        //未来十二个月
	   	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
	   	        DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.6' ");
	   	
	   	     //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
		        DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.7' ");
		
		        
		        
		        //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
		        DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.8.1' ");
		        
      //未来一个月
      ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
     //未来两个月
      TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
     //未来三个月
      THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
     //未来四个月
      FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
     //未来五个月
      FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
     //未来六个月
      SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
     //未来七个月
      SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
     //未来八个月
      EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
     //未来九个月
      NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
     //未来十个月
      TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
     //未来十一个月
      ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
     //未来十二个月
      TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
     DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.8.2' ");
     
		 //未来一个月
		 ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
		//未来两个月
		 TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
		//未来三个月
		 THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
		//未来四个月
		 FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
		//未来五个月
		 FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
		//未来六个月
		 SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
		//未来七个月
		 SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
		//未来八个月
		 EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
		//未来九个月
		 NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
		//未来十个月
		 TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
		//未来十一个月
		 ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
		//未来十二个月
		 TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
		DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.8.3' ");
		 
		
		        //未来一个月
		 ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
		//未来两个月
		 TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
		//未来三个月
		 THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
		//未来四个月
		 FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
		//未来五个月
		 FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
		//未来六个月
		 SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
		//未来七个月
		 SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
		//未来八个月
		 EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
		//未来九个月
		 NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
		//未来十个月
		 TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
		//未来十一个月
		 ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
		//未来十二个月
		 TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
		DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.8.4' ");
      
		        //未来一个月
		 ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
		//未来两个月
		 TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
		//未来三个月
		 THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
		//未来四个月
		 FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
		//未来五个月
		 FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
		//未来六个月
		 SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
		//未来七个月
		 SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
		//未来八个月
		 EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
		//未来九个月
		 NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
		//未来十个月
		 TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
		//未来十一个月
		 ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
		//未来十二个月
		 TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
		DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.8.5' ");

		
		        //未来一个月
		 ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
		//未来两个月
		 TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
		//未来三个月
		 THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
		//未来四个月
		 FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
		//未来五个月
		 FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
		//未来六个月
		 SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
		//未来七个月
		 SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
		//未来八个月
		 EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
		//未来九个月
		 NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
		//未来十个月
		 TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
		//未来十一个月
		 ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
		//未来十二个月
		 TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
		DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.8.6' ");
     
		
		        //未来一个月
		    ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
		   //未来两个月
		    TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
		   //未来三个月
		    THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
		   //未来四个月
		    FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
		   //未来五个月
		    FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
		   //未来六个月
		    SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
		   //未来七个月
		    SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
		   //未来八个月
		    EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
		   //未来九个月
		    NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
		   //未来十个月
		    TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
		   //未来十一个月
		    ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
		   //未来十二个月
		    TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
		   DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.8' ");
		   
		   
		           //未来一个月
		    ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9','2.1.7','2.1.8','2.1.9')");
		   //未来两个月
		    TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
		   //未来三个月
		    THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
		   //未来四个月
		    FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
		   //未来五个月
		    FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
		   //未来六个月
		    SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
		   //未来七个月
		    SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
		   //未来八个月
		    EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
		   //未来九个月
		    NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
		   //未来十个月
		    TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
		   //未来十一个月
		    ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
		   //未来十二个月
		    TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
		   DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1' ");
		   
	         //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
	        DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.2.1.1' ");
	       
	           //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
			        DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.2.1.2' ");
			        
			        
			        //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
			        DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.1') ");
			        
			        //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
			        DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.2') ");
			        
			        
			        //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
			        DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.3') ");
			        
			        
                 //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
	        DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.4') ");
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
	        DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.5') ");

            
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
	        DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.6') ");
	         
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
	        DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1') ");
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
	        DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.2.1') ");
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
	        DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.2.2') ");
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
	        DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.2.3') ");
	        
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
	        DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.2.4') ");
	        
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
	        DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.2') ");
	        
	      //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
	        DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.1') ");
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
	        DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.2') ");
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
	        DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.3') ");
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
	        
	         DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.4') ");
	        
	      //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
	        DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.5') ");
	      
	         
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
	        DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.6') ");
	        
	        
	      //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
	        DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.7') ");
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
	        DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.8') ");
	        
	        
	      //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
	        DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.9') ");
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
	        DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.10') ");
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
	        DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.11') ");
	        
	      //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
	        DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.12') ");
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
	        DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.13') ");
	        
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
	        DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3') ");
	        
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
	        DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.4.1') ");
	        
	        
	      //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
	        DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.4.2') ");
	        
	        
					        
				            //未来一个月
				     ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
				    //未来两个月
				     TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
				    //未来三个月
				     THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
				    //未来四个月
				     FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
				    //未来五个月
				     FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
				    //未来六个月
				     SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
				    //未来七个月
				     SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
				    //未来八个月
				     EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
				    //未来九个月
				     NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
				    //未来十个月
				     TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
				    //未来十一个月
				     ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
				    //未来十二个月
				     TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
				    DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.4.3') ");
				    
				    
				    
				  //未来一个月
				    ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
				   //未来两个月
				    TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
				   //未来三个月
				    THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
				   //未来四个月
				    FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
				   //未来五个月
				    FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
				   //未来六个月
				    SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
				   //未来七个月
				    SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
				   //未来八个月
				    EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
				   //未来九个月
				    NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
				   //未来十个月
				    TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
				   //未来十一个月
				    ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
				   //未来十二个月
				    TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
				   DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.4') ");
				   
				 //未来一个月
				   ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
				  //未来两个月
				   TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
				  //未来三个月
				   THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
				  //未来四个月
				   FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
				  //未来五个月
				   FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
				  //未来六个月
				   SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
				  //未来七个月
				   SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
				  //未来八个月
				   EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
				  //未来九个月
				   NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
				  //未来十个月
				   TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
				  //未来十一个月
				   ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
				  //未来十二个月
				   TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
				  DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3') ");
				  
				  //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
			        DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1') ");
			        
			        
			           //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
			        DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.2') ");
			        
			        
			      //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.3') ");
			        
			        //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.3') ");
			        
			        
			      //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.3') ");
			        
			        //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
			        DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.1') ");
			   
			        //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
			        DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.2') ");
			   
				 
			      //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
			        DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.3') ");
			   
				

			        //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
			        DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.4') ");
			   
				
			        //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
			        DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.5') ");
			   
				
			        //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
			        DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.6') ");
			   
				

			        //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
			        DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.6') ");
			   
				


			        //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
			        DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2') ");
			   
			        //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
			        DBSql.update("update BO_EU_YWXTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2') ");
		        DBSql.update("update BO_EU_YWXTB_Z set  HJ=ONE+TWO+THREE+FOUR+FIVE+SIX+SEVEN+EIGHT+NINE+TEN+ELEVEN+TWELVE  where  BINDID='"+bindId+"'");
		        
		        
		        
		        DBSql.update("UPDATE BO_EU_YWXTB_Z  SET HJ = (SELECT HJ FROM BO_EU_YWXTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT HJ FROM BO_EU_YWXTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE BO_EU_YWXTB_Z  SET ONE = (SELECT ONE FROM BO_EU_YWXTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT ONE FROM BO_EU_YWXTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE BO_EU_YWXTB_Z  SET TWO = (SELECT TWO FROM BO_EU_YWXTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT TWO FROM BO_EU_YWXTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE BO_EU_YWXTB_Z  SET THREE = (SELECT THREE FROM BO_EU_YWXTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT THREE FROM BO_EU_YWXTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE BO_EU_YWXTB_Z  SET FOUR = (SELECT FOUR FROM BO_EU_YWXTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT FOUR FROM BO_EU_YWXTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE BO_EU_YWXTB_Z  SET FIVE = (SELECT FIVE FROM BO_EU_YWXTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT FIVE FROM BO_EU_YWXTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE BO_EU_YWXTB_Z  SET SIX = (SELECT SIX FROM BO_EU_YWXTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT SIX FROM BO_EU_YWXTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE BO_EU_YWXTB_Z  SET SEVEN = (SELECT SEVEN FROM BO_EU_YWXTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT SEVEN FROM BO_EU_YWXTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE BO_EU_YWXTB_Z  SET EIGHT = (SELECT EIGHT FROM BO_EU_YWXTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT EIGHT FROM BO_EU_YWXTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE BO_EU_YWXTB_Z  SET NINE = (SELECT NINE FROM BO_EU_YWXTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT NINE FROM BO_EU_YWXTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE BO_EU_YWXTB_Z  SET TEN = (SELECT TEN FROM BO_EU_YWXTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT TEN FROM BO_EU_YWXTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE BO_EU_YWXTB_Z  SET ELEVEN = (SELECT ELEVEN FROM BO_EU_YWXTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT ELEVEN FROM BO_EU_YWXTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE BO_EU_YWXTB_Z  SET TWELVE = (SELECT TWELVE FROM BO_EU_YWXTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT TWELVE FROM BO_EU_YWXTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");

		        DBSql.update("update BO_EU_YWXTB_Z set  ONE='0',TWO='0',THREE='0',FOUR='0',FIVE='0',SIX='0',SEVEN='0',EIGHT='0',NINE='0',TEN='0',ELEVEN='0',TWELVE='0',HJ='0' where  BINDID='"+bindId+"' and BM in ('2','1','3','4') ");
		        
//			    String HJywjh =DBSql.getString("SELECT sum(HJ)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1','1.2')");
//			    DBSql.update("update BO_EU_YWXTB_Z set  HJ='"+HJywjh+"'  where  BINDID='"+bindId+"' AND BM ='1'");
//			    String HJzjjh =DBSql.getString("SELECT sum(HJ)   from   BO_EU_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3')");
//			    DBSql.update("update BO_EU_YWXTB_Z set  HJ='"+HJzjjh+"'  where  BINDID='"+bindId+"' AND BM ='2'");
			    	   	 															        
			    	   	 															     
			    	   	 															        
			    	   	 															        
	    }
	 public static void saveAfterJT( String bindId) throws Exception {
		 

		//未来一个月
	        String ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
	        //未来两个月
	        String TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
	        //未来三个月
	        String THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
	        //未来四个月
	        String FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
	        //未来五个月
	        String FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
	        //未来六个月
	        String SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
	        //未来七个月
	        String SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
	        //未来八个月
	        String EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
	        //未来九个月
	        String NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
	        //未来十个月
	        String TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
	        //未来十一个月
	        String ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
	        //未来十二个月
	        String TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
	        DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.3' ");
	        

	 
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
	        DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.4' ");
	        
	       

	        //未来一个月
	    	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
	    	        //未来两个月
	    	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
	    	        //未来三个月
	    	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
	    	        //未来四个月
	    	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
	    	        //未来五个月
	    	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
	    	        //未来六个月
	    	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
	    	        //未来七个月
	    	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
	    	        //未来八个月
	    	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
	    	        //未来九个月
	    	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
	    	        //未来十个月
	    	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
	    	        //未来十一个月
	    	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
	    	        //未来十二个月
	    	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
	    	        DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.5' "); 
	                
	    	        //未来一个月
	   	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
	   	        //未来两个月
	   	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
	   	        //未来三个月
	   	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
	   	        //未来四个月
	   	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
	   	        //未来五个月
	   	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
	   	        //未来六个月
	   	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
	   	        //未来七个月
	   	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
	   	        //未来八个月
	   	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
	   	        //未来九个月
	   	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
	   	        //未来十个月
	   	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
	   	        //未来十一个月
	   	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
	   	        //未来十二个月
	   	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
	   	        DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.6' ");
	   	
	   	     //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
		        DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.7' ");
		
		        
		        
		        //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
		        DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.8.1' ");
		        
   //未来一个月
   ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
  //未来两个月
   TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
  //未来三个月
   THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
  //未来四个月
   FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
  //未来五个月
   FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
  //未来六个月
   SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
  //未来七个月
   SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
  //未来八个月
   EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
  //未来九个月
   NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
  //未来十个月
   TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
  //未来十一个月
   ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
  //未来十二个月
   TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
  DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.8.2' ");
  
		 //未来一个月
		 ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
		//未来两个月
		 TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
		//未来三个月
		 THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
		//未来四个月
		 FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
		//未来五个月
		 FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
		//未来六个月
		 SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
		//未来七个月
		 SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
		//未来八个月
		 EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
		//未来九个月
		 NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
		//未来十个月
		 TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
		//未来十一个月
		 ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
		//未来十二个月
		 TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
		DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.8.3' ");
		 
		
		        //未来一个月
		 ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
		//未来两个月
		 TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
		//未来三个月
		 THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
		//未来四个月
		 FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
		//未来五个月
		 FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
		//未来六个月
		 SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
		//未来七个月
		 SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
		//未来八个月
		 EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
		//未来九个月
		 NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
		//未来十个月
		 TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
		//未来十一个月
		 ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
		//未来十二个月
		 TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
		DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.8.4' ");
   
		        //未来一个月
		 ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
		//未来两个月
		 TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
		//未来三个月
		 THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
		//未来四个月
		 FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
		//未来五个月
		 FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
		//未来六个月
		 SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
		//未来七个月
		 SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
		//未来八个月
		 EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
		//未来九个月
		 NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
		//未来十个月
		 TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
		//未来十一个月
		 ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
		//未来十二个月
		 TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
		DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.8.5' ");

		
		        //未来一个月
		 ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
		//未来两个月
		 TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
		//未来三个月
		 THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
		//未来四个月
		 FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
		//未来五个月
		 FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
		//未来六个月
		 SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
		//未来七个月
		 SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
		//未来八个月
		 EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
		//未来九个月
		 NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
		//未来十个月
		 TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
		//未来十一个月
		 ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
		//未来十二个月
		 TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
		DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.8.6' ");
  
		
		        //未来一个月
		    ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
		   //未来两个月
		    TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
		   //未来三个月
		    THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
		   //未来四个月
		    FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
		   //未来五个月
		    FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
		   //未来六个月
		    SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
		   //未来七个月
		    SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
		   //未来八个月
		    EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
		   //未来九个月
		    NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
		   //未来十个月
		    TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
		   //未来十一个月
		    ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
		   //未来十二个月
		    TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
		   DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.8' ");
		   
		   
		           //未来一个月
		    ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9','2.1.7','2.1.8','2.1.9')");
		   //未来两个月
		    TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
		   //未来三个月
		    THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
		   //未来四个月
		    FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
		   //未来五个月
		    FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
		   //未来六个月
		    SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
		   //未来七个月
		    SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
		   //未来八个月
		    EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
		   //未来九个月
		    NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
		   //未来十个月
		    TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
		   //未来十一个月
		    ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
		   //未来十二个月
		    TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
		   DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1' ");
		   
	         //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
	        DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.2.1.1' ");
	       
	           //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
			        DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.2.1.2' ");
			        
			        
			        //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
			        DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.1') ");
			        
			        //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
			        DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.2') ");
			        
			        
			        //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
			        DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.3') ");
			        
			        
              //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
	        DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.4') ");
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
	        DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.5') ");

         
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
	        DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.6') ");
	         
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
	        DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1') ");
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
	        DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.2.1') ");
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
	        DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.2.2') ");
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
	        DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.2.3') ");
	        
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
	        DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.2.4') ");
	        
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
	        DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.2') ");
	        
	      //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
	        DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.1') ");
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
	        DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.2') ");
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
	        DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.3') ");
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
	        
	         DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.4') ");
	        
	      //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
	        DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.5') ");
	      
	         
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
	        DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.6') ");
	        
	        
	      //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
	        DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.7') ");
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
	        DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.8') ");
	        
	        
	      //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
	        DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.9') ");
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
	        DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.10') ");
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
	        DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.11') ");
	        
	      //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
	        DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.12') ");
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
	        DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.13') ");
	        
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
	        DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3') ");
	        
	        
	        //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
	        DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.4.1') ");
	        
	        
	      //未来一个月
	         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
	        //未来两个月
	         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
	        //未来三个月
	         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
	        //未来四个月
	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
	        //未来五个月
	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
	        //未来六个月
	         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
	        //未来七个月
	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
	        //未来八个月
	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
	        //未来九个月
	         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
	        //未来十个月
	         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
	        //未来十一个月
	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
	        //未来十二个月
	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
	        DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.4.2') ");
	        
	        
					        
				            //未来一个月
				     ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
				    //未来两个月
				     TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
				    //未来三个月
				     THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
				    //未来四个月
				     FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
				    //未来五个月
				     FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
				    //未来六个月
				     SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
				    //未来七个月
				     SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
				    //未来八个月
				     EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
				    //未来九个月
				     NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
				    //未来十个月
				     TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
				    //未来十一个月
				     ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
				    //未来十二个月
				     TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
				    DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.4.3') ");
				    
				    
				    
				  //未来一个月
				    ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
				   //未来两个月
				    TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
				   //未来三个月
				    THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
				   //未来四个月
				    FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
				   //未来五个月
				    FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
				   //未来六个月
				    SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
				   //未来七个月
				    SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
				   //未来八个月
				    EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
				   //未来九个月
				    NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
				   //未来十个月
				    TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
				   //未来十一个月
				    ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
				   //未来十二个月
				    TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
				   DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.4') ");
				   
				 //未来一个月
				   ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
				  //未来两个月
				   TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
				  //未来三个月
				   THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
				  //未来四个月
				   FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
				  //未来五个月
				   FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
				  //未来六个月
				   SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
				  //未来七个月
				   SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
				  //未来八个月
				   EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
				  //未来九个月
				   NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
				  //未来十个月
				   TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
				  //未来十一个月
				   ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
				  //未来十二个月
				   TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
				  DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3') ");
				  
				  //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
			        DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1') ");
			        
			        
			           //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
			        DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.2') ");
			        
			        
			      //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.3') ");
			        
			        //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.3') ");
			        
			        
			      //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
			        DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.3') ");
			        
			        //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
			        DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.1') ");
			   
			        //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
			        DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.2') ");
			   
				 
			      //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
			        DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.3') ");
			   
				

			        //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
			        DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.4') ");
			   
				
			        //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
			        DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.5') ");
			   
				
			        //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
			        DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.6') ");
			   
				

			        //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
			        DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.6') ");
			   
				


			        //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
			        DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2') ");
			   
			        //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
			        DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2') ");
		        DBSql.update("update BO_EU_JTTB_Z set  HJ=ONE+TWO+THREE+FOUR+FIVE+SIX+SEVEN+EIGHT+NINE+TEN+ELEVEN+TWELVE  where  BINDID='"+bindId+"'");
		        
		        
		        


		        DBSql.update("UPDATE BO_EU_JTTB_Z  SET HJ = (SELECT HJ FROM BO_EU_JTTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT HJ FROM BO_EU_JTTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE BO_EU_JTTB_Z  SET ONE = (SELECT ONE FROM BO_EU_JTTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT ONE FROM BO_EU_JTTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE BO_EU_JTTB_Z  SET TWO = (SELECT TWO FROM BO_EU_JTTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT TWO FROM BO_EU_JTTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE BO_EU_JTTB_Z  SET THREE = (SELECT THREE FROM BO_EU_JTTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT THREE FROM BO_EU_JTTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE BO_EU_JTTB_Z  SET FOUR = (SELECT FOUR FROM BO_EU_JTTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT FOUR FROM BO_EU_JTTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE BO_EU_JTTB_Z  SET FIVE = (SELECT FIVE FROM BO_EU_JTTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT FIVE FROM BO_EU_JTTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE BO_EU_JTTB_Z  SET SIX = (SELECT SIX FROM BO_EU_JTTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT SIX FROM BO_EU_JTTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE BO_EU_JTTB_Z  SET SEVEN = (SELECT SEVEN FROM BO_EU_JTTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT SEVEN FROM BO_EU_JTTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE BO_EU_JTTB_Z  SET EIGHT = (SELECT EIGHT FROM BO_EU_JTTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT EIGHT FROM BO_EU_JTTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE BO_EU_JTTB_Z  SET NINE = (SELECT NINE FROM BO_EU_JTTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT NINE FROM BO_EU_JTTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE BO_EU_JTTB_Z  SET TEN = (SELECT TEN FROM BO_EU_JTTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT TEN FROM BO_EU_JTTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE BO_EU_JTTB_Z  SET ELEVEN = (SELECT ELEVEN FROM BO_EU_JTTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT ELEVEN FROM BO_EU_JTTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE BO_EU_JTTB_Z  SET TWELVE = (SELECT TWELVE FROM BO_EU_JTTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT TWELVE FROM BO_EU_JTTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");

		        DBSql.update("update BO_EU_JTTB_Z set  ONE='0',TWO='0',THREE='0',FOUR='0',FIVE='0',SIX='0',SEVEN='0',EIGHT='0',NINE='0',TEN='0',ELEVEN='0',TWELVE='0',HJ='0' where  BINDID='"+bindId+"' and BM in ('2','1','3','4') ");
			        
			        
			        
			        
//			        //未来一个月
//			         ONE=DBSql.getString("SELECT SUM(ONE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
//			        //未来两个月
//			         TWO=DBSql.getString("SELECT SUM(TWO)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
//			        //未来三个月
//			         THREE=DBSql.getString("SELECT SUM(THREE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
//			        //未来四个月
//			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
//			        //未来五个月
//			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
//			        //未来六个月
//			         SIX=DBSql.getString("SELECT SUM(SIX)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
//			        //未来七个月
//			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
//			        //未来八个月
//			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
//			        //未来九个月
//			         NINE=DBSql.getString("SELECT SUM(NINE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
//			        //未来十个月
//			         TEN=DBSql.getString("SELECT SUM(TEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
//			        //未来十一个月
//			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
//			        //未来十二个月
//			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
//			        DBSql.update("update BO_EU_JTTB_Z set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2') ");
//			   
			        
		   
//		   
//		        DBSql.update("update BO_EU_JTTB_Z set  HJ=ONE+TWO+THREE+FOUR+FIVE+SIX+SEVEN+EIGHT+NINE+TEN+ELEVEN+TWELVE  where  BINDID='"+bindId+"'");
//			    String HJywjh =DBSql.getString("SELECT sum(HJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1','1.2')");
//			    DBSql.update("update BO_EU_JTTB_Z set  HJ='"+HJywjh+"'  where  BINDID='"+bindId+"' AND BM ='1'");
//			    String HJzjjh =DBSql.getString("SELECT sum(HJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3')");
//			    DBSql.update("update BO_EU_JTTB_Z set  HJ='"+HJzjjh+"'  where  BINDID='"+bindId+"' AND BM ='2'");					        
	 }
	 

		//根据所传的字符串转化为日期 月份加1
		public static String mounthP(String dateString){
			  
		    SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM");
		    String newDateString="";
		    
		    try {
		        // 将字符串转换为日期
		        Date date = sdf.parse(dateString);
		        
		        // 使用Calendar来增加月份
		        Calendar calendar = Calendar.getInstance();
		        calendar.setTime(date);
		        calendar.add(Calendar.MONTH, 1); // 增加1个月
		        
		        // 将增加月份后的日期转换回字符串
		         newDateString = sdf.format(calendar.getTime());
		        System.out.println("新的日期字符串: " + newDateString);
		        
		    } catch (Exception e) {
		        e.printStackTrace();
		    }
			return newDateString;
		}
		

		
		
		 public static void saveAfterZX( String bindId,String tableName) throws Exception {
		        
		      
		       
			 
			 //未来一个月
		        String ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来两个月
		        String TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来三个月
		        String THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来四个月
		        String FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来五个月
		        String FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来六个月
		        String SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来七个月
		        String SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来八个月
		        String EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来九个月
		        String NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来十个月
		        String TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来十一个月
		        String ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来十二个月
		        String TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.3' ");
		        

		 
		        //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.4' ");
		        
		       

		        //未来一个月
		    	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来两个月
		    	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来三个月
		    	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来四个月
		    	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来五个月
		    	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来六个月
		    	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来七个月
		    	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来八个月
		    	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来九个月
		    	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来十个月
		    	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来十一个月
		    	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来十二个月
		    	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.5' "); 
		                
		    	        //未来一个月
		   	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来两个月
		   	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来三个月
		   	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来四个月
		   	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来五个月
		   	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来六个月
		   	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来七个月
		   	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来八个月
		   	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来九个月
		   	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来十个月
		   	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来十一个月
		   	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来十二个月
		   	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.6' ");
		   	
		   	     //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.7' ");
			
			        
			        
			        //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.8.1' ");
			        
	      //未来一个月
	      ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	     //未来两个月
	      TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	     //未来三个月
	      THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	     //未来四个月
	      FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	     //未来五个月
	      FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	     //未来六个月
	      SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	     //未来七个月
	      SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	     //未来八个月
	      EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	     //未来九个月
	      NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	     //未来十个月
	      TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	     //未来十一个月
	      ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	     //未来十二个月
	      TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	     DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.8.2' ");
	     
			 //未来一个月
			 ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
			//未来两个月
			 TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
			//未来三个月
			 THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
			//未来四个月
			 FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
			//未来五个月
			 FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
			//未来六个月
			 SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
			//未来七个月
			 SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
			//未来八个月
			 EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
			//未来九个月
			 NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
			//未来十个月
			 TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
			//未来十一个月
			 ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
			//未来十二个月
			 TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
			DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.8.3' ");
			 
			
			        //未来一个月
			 ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来两个月
			 TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来三个月
			 THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来四个月
			 FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来五个月
			 FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来六个月
			 SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来七个月
			 SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来八个月
			 EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来九个月
			 NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来十个月
			 TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来十一个月
			 ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来十二个月
			 TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.8.4' ");
	      
			        //未来一个月
			 ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来两个月
			 TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来三个月
			 THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来四个月
			 FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来五个月
			 FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来六个月
			 SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来七个月
			 SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来八个月
			 EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来九个月
			 NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来十个月
			 TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来十一个月
			 ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来十二个月
			 TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.8.5' ");

			
			        //未来一个月
			 ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来两个月
			 TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来三个月
			 THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来四个月
			 FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来五个月
			 FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来六个月
			 SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来七个月
			 SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来八个月
			 EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来九个月
			 NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来十个月
			 TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来十一个月
			 ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来十二个月
			 TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.8.6' ");
	     
			
			        //未来一个月
			    ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来两个月
			    TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来三个月
			    THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来四个月
			    FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来五个月
			    FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来六个月
			    SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来七个月
			    SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来八个月
			    EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来九个月
			    NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来十个月
			    TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来十一个月
			    ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来十二个月
			    TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.8' ");
			   
			   
			           //未来一个月
			    ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9','2.1.7','2.1.8','2.1.9')");
			   //未来两个月
			    TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   //未来三个月
			    THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   //未来四个月
			    FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   //未来五个月
			    FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   //未来六个月
			    SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   //未来七个月
			    SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   //未来八个月
			    EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   //未来九个月
			    NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   //未来十个月
			    TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   //未来十一个月
			    ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   //未来十二个月
			    TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1' ");
			   
		         //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.2.1.1' ");
		       
		           //未来一个月
				         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来两个月
				         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来三个月
				         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来四个月
				         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来五个月
				         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来六个月
				         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来七个月
				         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来八个月
				         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来九个月
				         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来十个月
				         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来十一个月
				         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来十二个月
				         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.2.1.2' ");
				        
				        
				        //未来一个月
				         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来两个月
				         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来三个月
				         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来四个月
				         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来五个月
				         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来六个月
				         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来七个月
				         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来八个月
				         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来九个月
				         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来十个月
				         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来十一个月
				         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来十二个月
				         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.1') ");
				        
				        //未来一个月
				         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来两个月
				         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来三个月
				         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来四个月
				         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来五个月
				         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来六个月
				         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来七个月
				         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来八个月
				         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来九个月
				         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来十个月
				         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来十一个月
				         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来十二个月
				         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.2') ");
				        
				        
				        //未来一个月
				         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来两个月
				         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来三个月
				         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来四个月
				         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来五个月
				         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来六个月
				         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来七个月
				         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来八个月
				         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来九个月
				         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来十个月
				         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来十一个月
				         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来十二个月
				         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.3') ");
				        
				        
	                 //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.4') ");
		        
		        //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.5') ");

	            
		        //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
		        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.6') ");
		         
		        //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1') ");
		        
		        //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.2.1') ");
		        
		        //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.2.2') ");
		        
		        //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.2.3') ");
		        
		        
		        //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.2.4') ");
		        
		        
		        //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.2') ");
		        
		      //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.1') ");
		        
		        //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.2') ");
		        
		        //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.3') ");
		        
		        //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        
		         DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.4') ");
		        
		      //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.5') ");
		      
		         
		        //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.6') ");
		        
		        
		      //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.7') ");
		        
		        //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.8') ");
		        
		        
		      //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.9') ");
		        
		        //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.10') ");
		        
		        //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.11') ");
		        
		      //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.12') ");
		        
		        //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.13') ");
		       
		        //未来一个月
		        ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.14.1')");
		        //未来两个月
		        TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.14.1')");
		        //未来三个月
		        THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.14.1')");
		        //未来四个月
		        FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.14.1')");
		        //未来五个月
		        FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.14.1')");
		        //未来六个月
		        SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.14.1')");
		        //未来七个月
		        SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.14.1')");
		        //未来八个月
		        EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.14.1')");
		        //未来九个月
		        NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.14.1')");
		        //未来十个月
		        TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.14.1')");
		        //未来十一个月
		        ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.14.1')");
		        //未来十二个月
		        TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.14.1')");
		        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.14') ");
		        
		        
		        //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13','2.2.1.3.3.14')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13','2.2.1.3.3.14')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13','2.2.1.3.3.14')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13','2.2.1.3.3.14')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13','2.2.1.3.3.14')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13','2.2.1.3.3.14')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13','2.2.1.3.3.14')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13','2.2.1.3.3.14')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13','2.2.1.3.3.14')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13','2.2.1.3.3.14')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13','2.2.1.3.3.14')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13','2.2.1.3.3.14')");
		        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3') ");
		        
		        
		        //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.4.1') ");
		        
		        
		      //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.4.2') ");
		        
		        
						        
					            //未来一个月
					     ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来两个月
					     TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来三个月
					     THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来四个月
					     FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来五个月
					     FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来六个月
					     SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来七个月
					     SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来八个月
					     EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来九个月
					     NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来十个月
					     TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来十一个月
					     ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来十二个月
					     TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.4.3') ");
					    
					    
					    
					  //未来一个月
					    ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来两个月
					    TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来三个月
					    THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来四个月
					    FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来五个月
					    FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来六个月
					    SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来七个月
					    SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来八个月
					    EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来九个月
					    NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来十个月
					    TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来十一个月
					    ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来十二个月
					    TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.4') ");
					   
					 //未来一个月
					   ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来两个月
					   TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来三个月
					   THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来四个月
					   FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来五个月
					   FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来六个月
					   SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来七个月
					   SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来八个月
					   EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来九个月
					   NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来十个月
					   TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来十一个月
					   ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来十二个月
					   TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3') ");
					  
					  //未来一个月
				         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来两个月
				         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来三个月
				         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来四个月
				         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来五个月
				         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来六个月
				         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来七个月
				         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来八个月
				         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来九个月
				         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来十个月
				         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来十一个月
				         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来十二个月
				         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1') ");
				        
				        
				           //未来一个月
				         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来两个月
				         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来三个月
				         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来四个月
				         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来五个月
				         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来六个月
				         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来七个月
				         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来八个月
				         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来九个月
				         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来十个月
				         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来十一个月
				         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来十二个月
				         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.2') ");
				        
				        
				      //未来一个月
				         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来两个月
				         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来三个月
				         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来四个月
				         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来五个月
				         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来六个月
				         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来七个月
				         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来八个月
				         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来九个月
				         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来十个月
				         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来十一个月
				         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来十二个月
				         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.3') ");
				        
				        //未来一个月
				         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
				        //未来两个月
				         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
				        //未来三个月
				         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
				        //未来四个月
				         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
				        //未来五个月
				         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
				        //未来六个月
				         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
				        //未来七个月
				         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
				        //未来八个月
				         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
				        //未来九个月
				         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
				        //未来十个月
				         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
				        //未来十一个月
				         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
				        //未来十二个月
				         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
				        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.4') ");
				        
				        
				      //未来一个月
				         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
				        //未来两个月
				         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
				        //未来三个月
				         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
				        //未来四个月
				         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
				        //未来五个月
				         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
				        //未来六个月
				         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
				        //未来七个月
				         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
				        //未来八个月
				         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
				        //未来九个月
				         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
				        //未来十个月
				         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
				        //未来十一个月
				         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
				        //未来十二个月
				         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
				        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.5') ");
				        
				        //未来一个月
				         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来两个月
				         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来三个月
				         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来四个月
				         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来五个月
				         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来六个月
				         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来七个月
				         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来八个月
				         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来九个月
				         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来十个月
				         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来十一个月
				         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来十二个月
				         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.1') ");
				   
				        //未来一个月
				         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来两个月
				         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来三个月
				         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来四个月
				         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来五个月
				         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来六个月
				         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来七个月
				         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来八个月
				         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来九个月
				         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来十个月
				         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来十一个月
				         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来十二个月
				         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.2') ");
				   
					 
				      //未来一个月
				         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来两个月
				         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来三个月
				         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来四个月
				         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来五个月
				         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来六个月
				         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来七个月
				         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来八个月
				         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来九个月
				         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来十个月
				         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来十一个月
				         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来十二个月
				         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.3') ");
				   
					

				        //未来一个月
				         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来两个月
				         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来三个月
				         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来四个月
				         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来五个月
				         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来六个月
				         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来七个月
				         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来八个月
				         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来九个月
				         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来十个月
				         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来十一个月
				         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来十二个月
				         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.4') ");
				   
					
				        //未来一个月
				         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来两个月
				         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来三个月
				         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来四个月
				         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来五个月
				         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来六个月
				         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来七个月
				         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来八个月
				         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来九个月
				         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来十个月
				         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来十一个月
				         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来十二个月
				         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.5') ");
				   
					
				        //未来一个月
				         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来两个月
				         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来三个月
				         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来四个月
				         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来五个月
				         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来六个月
				         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来七个月
				         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来八个月
				         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来九个月
				         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来十个月
				         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来十一个月
				         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来十二个月
				         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.6') ");
				   
					

				        //未来一个月
				         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来两个月
				         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来三个月
				         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来四个月
				         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来五个月
				         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来六个月
				         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来七个月
				         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来八个月
				         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来九个月
				         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来十个月
				         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来十一个月
				         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来十二个月
				         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.6') ");
				   
					


				        //未来一个月
				         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来两个月
				         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来三个月
				         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来四个月
				         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来五个月
				         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来六个月
				         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来七个月
				         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来八个月
				         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来九个月
				         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来十个月
				         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来十一个月
				         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来十二个月
				         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2') ");
				   
				        //未来一个月
				         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来两个月
				         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来三个月
				         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来四个月
				         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来五个月
				         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来六个月
				         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来七个月
				         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来八个月
				         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来九个月
				         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来十个月
				         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来十一个月
				         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来十二个月
				         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2') ");
				        
				        DBSql.update("UPDATE   "+tableName+"  SET ONE= (SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(ONE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
				        DBSql.update("UPDATE   "+tableName+"  SET TWO= (SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(TWO)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
				        DBSql.update("UPDATE   "+tableName+"  SET THREE= (SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(THREE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");    
				        DBSql.update("UPDATE   "+tableName+"  SET FOUR= (SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(FOUR)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
				        DBSql.update("UPDATE   "+tableName+"  SET FIVE= (SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(FIVE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
				        DBSql.update("UPDATE   "+tableName+"  SET SIX= (SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(SIX)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
				        DBSql.update("UPDATE   "+tableName+"  SET SEVEN= (SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(SEVEN)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
				        DBSql.update("UPDATE   "+tableName+"  SET EIGHT= (SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(EIGHT)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
				        DBSql.update("UPDATE   "+tableName+"  SET NINE= (SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(NINE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
				        DBSql.update("UPDATE   "+tableName+"  SET TEN= (SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(TEN)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
				        DBSql.update("UPDATE   "+tableName+"  SET ELEVEN= (SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
				        DBSql.update("UPDATE   "+tableName+"  SET TWELVE= (SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(TWELVE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
			        
				        DBSql.update("update "+tableName+" set  HJ=ONE+TWO+THREE+FOUR+FIVE+SIX+SEVEN+EIGHT+NINE+TEN+ELEVEN+TWELVE  where  BINDID='"+bindId+"'");
			        
			        
			        DBSql.update("UPDATE "+tableName+"  SET HJ = (SELECT HJ FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT HJ FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableName+"  SET ONE = (SELECT ONE FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT ONE FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableName+"  SET TWO = (SELECT TWO FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT TWO FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableName+"  SET THREE = (SELECT THREE FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT THREE FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableName+"  SET FOUR = (SELECT FOUR FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT FOUR FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableName+"  SET FIVE = (SELECT FIVE FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT FIVE FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableName+"  SET SIX = (SELECT SIX FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT SIX FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableName+"  SET SEVEN = (SELECT SEVEN FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT SEVEN FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableName+"  SET EIGHT = (SELECT EIGHT FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT EIGHT FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableName+"  SET NINE = (SELECT NINE FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT NINE FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableName+"  SET TEN = (SELECT TEN FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT TEN FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableName+"  SET ELEVEN = (SELECT ELEVEN FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT ELEVEN FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableName+"  SET TWELVE = (SELECT TWELVE FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT TWELVE FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
	                
			        System.out.println("com.tojoy.apps.fundingplan.util.publicBaseUtil.saveAfterZX:"+"UPDATE   "+tableName+"  SET ONE= (SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(ONE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
			        
	//
//	                DBSql.update("UPDATE   "+tableName+"  SET ONE= (SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(ONE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
//					DBSql.update("UPDATE   "+tableName+"  SET TWO= (SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(TWO)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
//					DBSql.update("UPDATE   "+tableName+"  SET THREE= (SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(THREE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");    
//					DBSql.update("UPDATE   "+tableName+"  SET FOUR= (SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(FOUR)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
//					DBSql.update("UPDATE   "+tableName+"  SET FIVE= (SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(FIVE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
//					DBSql.update("UPDATE   "+tableName+"  SET SIX= (SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(SIX)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
//					DBSql.update("UPDATE   "+tableName+"  SET SEVEN= (SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(SEVEN)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
//					DBSql.update("UPDATE   "+tableName+"  SET EIGHT= (SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(EIGHT)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
//					DBSql.update("UPDATE   "+tableName+"  SET NINE= (SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(NINE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
//					DBSql.update("UPDATE   "+tableName+"  SET TEN= (SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(TEN)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
//					DBSql.update("UPDATE   "+tableName+"  SET ELEVEN= (SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
//					DBSql.update("UPDATE   "+tableName+"  SET TWELVE= (SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(TWELVE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
//					
		        
		        DBSql.update("UPDATE "+tableName+"  SET HJM = (SELECT HJM FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT HJM FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE "+tableName+"  SET ONE = (SELECT ONE FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT ONE FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE "+tableName+"  SET TWO = (SELECT TWO FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT TWO FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE "+tableName+"  SET THREE = (SELECT THREE FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT THREE FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE "+tableName+"  SET FOUR = (SELECT FOUR FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT FOUR FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE "+tableName+"  SET FIVE = (SELECT FIVE FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT FIVE FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE "+tableName+"  SET SIX = (SELECT SIX FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT SIX FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE "+tableName+"  SET SEVEN = (SELECT SEVEN FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT SEVEN FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE "+tableName+"  SET EIGHT = (SELECT EIGHT FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT EIGHT FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE "+tableName+"  SET NINE = (SELECT NINE FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT NINE FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE "+tableName+"  SET TEN = (SELECT TEN FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT TEN FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE "+tableName+"  SET ELEVEN = (SELECT ELEVEN FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT ELEVEN FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE "+tableName+"  SET TWELVE = (SELECT TWELVE FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT TWELVE FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");

		        
		        DBSql.update("UPDATE   "+tableName+"  SET ONE= (SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(ONE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
				DBSql.update("UPDATE   "+tableName+"  SET TWO= (SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(TWO)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
				DBSql.update("UPDATE   "+tableName+"  SET THREE= (SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(THREE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");    
				DBSql.update("UPDATE   "+tableName+"  SET FOUR= (SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(FOUR)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
				DBSql.update("UPDATE   "+tableName+"  SET FIVE= (SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(FIVE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
				DBSql.update("UPDATE   "+tableName+"  SET SIX= (SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(SIX)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
				DBSql.update("UPDATE   "+tableName+"  SET SEVEN= (SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(SEVEN)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
				DBSql.update("UPDATE   "+tableName+"  SET EIGHT= (SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(EIGHT)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
				DBSql.update("UPDATE   "+tableName+"  SET NINE= (SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(NINE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
				DBSql.update("UPDATE   "+tableName+"  SET TEN= (SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(TEN)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
				DBSql.update("UPDATE   "+tableName+"  SET ELEVEN= (SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
				DBSql.update("UPDATE   "+tableName+"  SET TWELVE= (SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(TWELVE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
				
			      //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
		        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('3.11') ");
	        
		        //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
		        DBSql.update("update "+tableName+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('3.13') ");
	        
		        
		                    DBSql.update("UPDATE   "+tableName+"  SET ONE= (SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(ONE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
		    				DBSql.update("UPDATE   "+tableName+"  SET TWO= (SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(TWO)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
		    				DBSql.update("UPDATE   "+tableName+"  SET THREE= (SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(THREE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");    
		    				DBSql.update("UPDATE   "+tableName+"  SET FOUR= (SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(FOUR)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
		    				DBSql.update("UPDATE   "+tableName+"  SET FIVE= (SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(FIVE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
		    				DBSql.update("UPDATE   "+tableName+"  SET SIX= (SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(SIX)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
		    				DBSql.update("UPDATE   "+tableName+"  SET SEVEN= (SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(SEVEN)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
		    				DBSql.update("UPDATE   "+tableName+"  SET EIGHT= (SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(EIGHT)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
		    				DBSql.update("UPDATE   "+tableName+"  SET NINE= (SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(NINE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
		    				DBSql.update("UPDATE   "+tableName+"  SET TEN= (SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(TEN)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
		    				DBSql.update("UPDATE   "+tableName+"  SET ELEVEN= (SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
		    				DBSql.update("UPDATE   "+tableName+"  SET TWELVE= (SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(TWELVE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
		    				
		    			    DBSql.update("UPDATE   "+tableName+"  SET ONE= (SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(ONE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
		    				DBSql.update("UPDATE   "+tableName+"  SET TWO= (SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(TWO)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
		    				DBSql.update("UPDATE   "+tableName+"  SET THREE= (SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(THREE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");    
		    				DBSql.update("UPDATE   "+tableName+"  SET FOUR= (SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(FOUR)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
		    				DBSql.update("UPDATE   "+tableName+"  SET FIVE= (SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(FIVE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
		    				DBSql.update("UPDATE   "+tableName+"  SET SIX= (SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(SIX)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
		    				DBSql.update("UPDATE   "+tableName+"  SET SEVEN= (SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(SEVEN)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
		    				DBSql.update("UPDATE   "+tableName+"  SET EIGHT= (SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(EIGHT)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
		    				DBSql.update("UPDATE   "+tableName+"  SET NINE= (SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(NINE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
		    				DBSql.update("UPDATE   "+tableName+"  SET TEN= (SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(TEN)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
		    				DBSql.update("UPDATE   "+tableName+"  SET ELEVEN= (SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
		    				DBSql.update("UPDATE   "+tableName+"  SET TWELVE= (SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(TWELVE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
		    				
			        
			        
			        
			        
			        DBSql.update("update "+tableName+" set  ONE='0',TWO='0',THREE='0',FOUR='0',FIVE='0',SIX='0',SEVEN='0',EIGHT='0',NINE='0',TEN='0',ELEVEN='0',TWELVE='0',HJ='0' where  BINDID='"+bindId+"' and BM in ('2','1','3','4') ");
			        
//				    String HJywjh =DBSql.getString("SELECT sum(HJ)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('1.1','1.2')");
//				    DBSql.update("update "+tableName+" set  HJ='"+HJywjh+"'  where  BINDID='"+bindId+"' AND BM ='1'");
//				    String HJzjjh =DBSql.getString("SELECT sum(HJ)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3')");
//				    DBSql.update("update "+tableName+" set  HJ='"+HJzjjh+"'  where  BINDID='"+bindId+"' AND BM ='2'");
				    	   	 															        
				    	   	 															     
				    	   	 															        
				    	   	 															        
		    }
		 public static void saveAfterJT( String bindId, String tableName, String tableNameM) throws Exception {
			 

			//未来一个月
		        String ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来两个月
		        String TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来三个月
		        String THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来四个月
		        String FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来五个月
		        String FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来六个月
		        String SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来七个月
		        String SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来八个月
		        String EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来九个月
		        String NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来十个月
		        String TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来十一个月
		        String ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来十二个月
		        String TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.3' ");
		        

		 
		        //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.4' ");
		        
		       

		        //未来一个月
		    	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来两个月
		    	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来三个月
		    	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来四个月
		    	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来五个月
		    	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来六个月
		    	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来七个月
		    	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来八个月
		    	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来九个月
		    	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来十个月
		    	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来十一个月
		    	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来十二个月
		    	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.5' "); 
		                
		    	        //未来一个月
		   	         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来两个月
		   	         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来三个月
		   	         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来四个月
		   	         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来五个月
		   	         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来六个月
		   	         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来七个月
		   	         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来八个月
		   	         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来九个月
		   	         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来十个月
		   	         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来十一个月
		   	         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来十二个月
		   	         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.6' ");
		   	
		   	     //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.7' ");
			
			        
			        
			        //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.8.1' ");
			        
	   //未来一个月
	   ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	  //未来两个月
	   TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	  //未来三个月
	   THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	  //未来四个月
	   FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	  //未来五个月
	   FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	  //未来六个月
	   SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	  //未来七个月
	   SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	  //未来八个月
	   EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	  //未来九个月
	   NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	  //未来十个月
	   TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	  //未来十一个月
	   ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	  //未来十二个月
	   TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	  DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.8.2' ");
	  
			 //未来一个月
			 ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
			//未来两个月
			 TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
			//未来三个月
			 THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
			//未来四个月
			 FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
			//未来五个月
			 FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
			//未来六个月
			 SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
			//未来七个月
			 SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
			//未来八个月
			 EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
			//未来九个月
			 NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
			//未来十个月
			 TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
			//未来十一个月
			 ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
			//未来十二个月
			 TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
			DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.8.3' ");
			 
			
			        //未来一个月
			 ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来两个月
			 TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来三个月
			 THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来四个月
			 FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来五个月
			 FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来六个月
			 SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来七个月
			 SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来八个月
			 EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来九个月
			 NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来十个月
			 TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来十一个月
			 ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来十二个月
			 TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.8.4' ");
	   
			        //未来一个月
			 ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来两个月
			 TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来三个月
			 THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来四个月
			 FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来五个月
			 FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来六个月
			 SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来七个月
			 SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来八个月
			 EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来九个月
			 NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来十个月
			 TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来十一个月
			 ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来十二个月
			 TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.8.5' ");

			
			        //未来一个月
			 ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来两个月
			 TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来三个月
			 THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来四个月
			 FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来五个月
			 FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来六个月
			 SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来七个月
			 SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来八个月
			 EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来九个月
			 NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来十个月
			 TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来十一个月
			 ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来十二个月
			 TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.8.6' ");
	  
			
			        //未来一个月
			    ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来两个月
			    TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来三个月
			    THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来四个月
			    FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来五个月
			    FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来六个月
			    SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来七个月
			    SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来八个月
			    EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来九个月
			    NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来十个月
			    TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来十一个月
			    ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来十二个月
			    TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1.8' ");
			   
			   
			           //未来一个月
			    ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9','2.1.7','2.1.8','2.1.9')");
			   //未来两个月
			    TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   //未来三个月
			    THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   //未来四个月
			    FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   //未来五个月
			    FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   //未来六个月
			    SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   //未来七个月
			    SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   //未来八个月
			    EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   //未来九个月
			    NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   //未来十个月
			    TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   //未来十一个月
			    ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   //未来十二个月
			    TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.1' ");
			   
		         //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.2.1.1' ");
		       
		           //未来一个月
				         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来两个月
				         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来三个月
				         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来四个月
				         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来五个月
				         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来六个月
				         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来七个月
				         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来八个月
				         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来九个月
				         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来十个月
				         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来十一个月
				         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来十二个月
				         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM ='2.2.1.2' ");
				        
				        
				        //未来一个月
				         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来两个月
				         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来三个月
				         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来四个月
				         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来五个月
				         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来六个月
				         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来七个月
				         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来八个月
				         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来九个月
				         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来十个月
				         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来十一个月
				         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来十二个月
				         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.1') ");
				        
				        //未来一个月
				         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来两个月
				         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来三个月
				         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来四个月
				         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来五个月
				         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来六个月
				         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来七个月
				         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来八个月
				         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来九个月
				         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来十个月
				         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来十一个月
				         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来十二个月
				         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.2') ");
				        
				        
				        //未来一个月
				         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来两个月
				         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来三个月
				         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来四个月
				         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来五个月
				         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来六个月
				         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来七个月
				         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来八个月
				         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来九个月
				         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来十个月
				         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来十一个月
				         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来十二个月
				         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.3') ");
				        
				        
	              //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.4') ");
		        
		        //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.5') ");

	         
		        //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
		        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.6') ");
		         
		        //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1') ");
		        
		        //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.2.1') ");
		        
		        //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.2.2') ");
		        
		        //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.2.3') ");
		        
		        
		        //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.2.4') ");
		        
		        
		        //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.2') ");
		        
		      //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.1') ");
		        
		        //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.2') ");
		        
		        //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.3') ");
		        
		        //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        
		         DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.4') ");
		        
		      //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.5') ");
		      
		         
		        //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.6') ");
		        
		        
		      //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.7') ");
		        
		        //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.8') ");
		        
		        
		      //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.9') ");
		        
		        //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.10') ");
		        
		        //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.11') ");
		        
		      //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.12') ");
		        
		        //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.13') ");
		        
		        
		        //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
		        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3') ");
		        
		        
		        //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.4.1') ");
		        
		        
		      //未来一个月
		         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来两个月
		         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来三个月
		         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来四个月
		         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来五个月
		         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来六个月
		         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来七个月
		         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来八个月
		         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来九个月
		         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来十个月
		         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来十一个月
		         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来十二个月
		         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.4.2') ");
		        
		        
						        
					            //未来一个月
					     ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来两个月
					     TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来三个月
					     THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来四个月
					     FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来五个月
					     FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来六个月
					     SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来七个月
					     SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来八个月
					     EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来九个月
					     NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来十个月
					     TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来十一个月
					     ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来十二个月
					     TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.4.3') ");
					    
					    
					    
					  //未来一个月
					    ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来两个月
					    TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来三个月
					    THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来四个月
					    FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来五个月
					    FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来六个月
					    SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来七个月
					    SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来八个月
					    EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来九个月
					    NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来十个月
					    TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来十一个月
					    ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来十二个月
					    TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.4') ");
					   
					 //未来一个月
					   ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来两个月
					   TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来三个月
					   THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来四个月
					   FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来五个月
					   FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来六个月
					   SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来七个月
					   SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来八个月
					   EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来九个月
					   NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来十个月
					   TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来十一个月
					   ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来十二个月
					   TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3') ");
					  
					  //未来一个月
				         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来两个月
				         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来三个月
				         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来四个月
				         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来五个月
				         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来六个月
				         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来七个月
				         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来八个月
				         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来九个月
				         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来十个月
				         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来十一个月
				         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来十二个月
				         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.1') ");
				        
				        
				           //未来一个月
				         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来两个月
				         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来三个月
				         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来四个月
				         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来五个月
				         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来六个月
				         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来七个月
				         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来八个月
				         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来九个月
				         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来十个月
				         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来十一个月
				         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来十二个月
				         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.2') ");
				        
				        
				      //未来一个月
				         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来两个月
				         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来三个月
				         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来四个月
				         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来五个月
				         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来六个月
				         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来七个月
				         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来八个月
				         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来九个月
				         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来十个月
				         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来十一个月
				         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来十二个月
				         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.3') ");
				        
				        //未来一个月
				         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来两个月
				         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来三个月
				         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来四个月
				         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来五个月
				         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来六个月
				         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来七个月
				         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来八个月
				         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来九个月
				         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来十个月
				         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来十一个月
				         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来十二个月
				         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.3') ");
				        
				        
				      //未来一个月
				         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来两个月
				         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来三个月
				         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来四个月
				         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来五个月
				         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来六个月
				         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来七个月
				         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来八个月
				         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来九个月
				         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来十个月
				         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来十一个月
				         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来十二个月
				         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.3') ");
				        
				        //未来一个月
				         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来两个月
				         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来三个月
				         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来四个月
				         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来五个月
				         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来六个月
				         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来七个月
				         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来八个月
				         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来九个月
				         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来十个月
				         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来十一个月
				         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来十二个月
				         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.1') ");
				   
				        //未来一个月
				         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来两个月
				         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来三个月
				         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来四个月
				         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来五个月
				         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来六个月
				         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来七个月
				         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来八个月
				         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来九个月
				         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来十个月
				         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来十一个月
				         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来十二个月
				         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.2') ");
				   
					 
				      //未来一个月
				         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来两个月
				         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来三个月
				         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来四个月
				         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来五个月
				         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来六个月
				         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来七个月
				         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来八个月
				         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来九个月
				         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来十个月
				         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来十一个月
				         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来十二个月
				         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.3') ");
				   
					

				        //未来一个月
				         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来两个月
				         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来三个月
				         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来四个月
				         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来五个月
				         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来六个月
				         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来七个月
				         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来八个月
				         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来九个月
				         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来十个月
				         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来十一个月
				         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来十二个月
				         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.4') ");
				   
					
				        //未来一个月
				         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来两个月
				         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来三个月
				         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来四个月
				         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来五个月
				         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来六个月
				         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来七个月
				         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来八个月
				         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来九个月
				         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来十个月
				         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来十一个月
				         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来十二个月
				         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.5') ");
				   
					
				        //未来一个月
				         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来两个月
				         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来三个月
				         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来四个月
				         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来五个月
				         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来六个月
				         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来七个月
				         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来八个月
				         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来九个月
				         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来十个月
				         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来十一个月
				         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来十二个月
				         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.6') ");
				   
					

				        //未来一个月
				         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来两个月
				         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来三个月
				         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来四个月
				         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来五个月
				         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来六个月
				         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来七个月
				         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来八个月
				         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来九个月
				         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来十个月
				         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来十一个月
				         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来十二个月
				         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2.6') ");
				   
					


				        //未来一个月
				         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来两个月
				         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来三个月
				         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来四个月
				         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来五个月
				         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来六个月
				         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来七个月
				         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来八个月
				         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来九个月
				         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来十个月
				         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来十一个月
				         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来十二个月
				         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2.2') ");
				   
				        //未来一个月
				         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来两个月
				         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来三个月
				         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来四个月
				         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来五个月
				         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来六个月
				         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来七个月
				         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来八个月
				         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来九个月
				         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来十个月
				         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来十一个月
				         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来十二个月
				         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2') ");
			       
				        
				        
				        
				        
				        
				        System.out.println("UPDATE   "+tableName+"  SET ONE= (SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(ONE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
				        
				        DBSql.update("UPDATE   "+tableName+"  SET ONE= (SELECT SUM(ONE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(ONE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
				        DBSql.update("UPDATE   "+tableName+"  SET TWO= (SELECT SUM(TWO)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(TWO)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
				        DBSql.update("UPDATE   "+tableName+"  SET THREE= (SELECT SUM(THREE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(THREE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");    
				        DBSql.update("UPDATE   "+tableName+"  SET FOUR= (SELECT SUM(FOUR)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(FOUR)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
				        DBSql.update("UPDATE   "+tableName+"  SET FIVE= (SELECT SUM(FIVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(FIVE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
				        DBSql.update("UPDATE   "+tableName+"  SET SIX= (SELECT SUM(SIX)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(SIX)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
				        DBSql.update("UPDATE   "+tableName+"  SET SEVEN= (SELECT SUM(SEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(SEVEN)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
				        DBSql.update("UPDATE   "+tableName+"  SET EIGHT= (SELECT SUM(EIGHT)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(EIGHT)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
				        DBSql.update("UPDATE   "+tableName+"  SET NINE= (SELECT SUM(NINE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(NINE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
				        DBSql.update("UPDATE   "+tableName+"  SET TEN= (SELECT SUM(TEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(TEN)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
				        DBSql.update("UPDATE   "+tableName+"  SET ELEVEN= (SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(ELEVEN)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
				        DBSql.update("UPDATE   "+tableName+"  SET TWELVE= (SELECT SUM(TWELVE)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(TWELVE)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
				        
				        DBSql.update("UPDATE "+tableNameM+"  SET HJ = (SELECT HJ FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT HJ FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
				        DBSql.update("UPDATE "+tableNameM+"  SET ONE = (SELECT ONE FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT ONE FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
				        DBSql.update("UPDATE "+tableNameM+"  SET TWO = (SELECT TWO FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT TWO FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
				        DBSql.update("UPDATE "+tableNameM+"  SET THREE = (SELECT THREE FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT THREE FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
				        DBSql.update("UPDATE "+tableNameM+"  SET FOUR = (SELECT FOUR FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT FOUR FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
				        DBSql.update("UPDATE "+tableNameM+"  SET FIVE = (SELECT FIVE FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT FIVE FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
				        DBSql.update("UPDATE "+tableNameM+"  SET SIX = (SELECT SIX FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT SIX FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
				        DBSql.update("UPDATE "+tableNameM+"  SET SEVEN = (SELECT SEVEN FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT SEVEN FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
				        DBSql.update("UPDATE "+tableNameM+"  SET EIGHT = (SELECT EIGHT FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT EIGHT FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
				        DBSql.update("UPDATE "+tableNameM+"  SET NINE = (SELECT NINE FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT NINE FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
				        DBSql.update("UPDATE "+tableNameM+"  SET TEN = (SELECT TEN FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT TEN FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
				        DBSql.update("UPDATE "+tableNameM+"  SET ELEVEN = (SELECT ELEVEN FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT ELEVEN FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
				        DBSql.update("UPDATE "+tableNameM+"  SET TWELVE = (SELECT TWELVE FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT TWELVE FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
				        DBSql.update("update "+tableNameM+" set  HJ=ONE+TWO+THREE+FOUR+FIVE+SIX+SEVEN+EIGHT+NINE+TEN+ELEVEN+TWELVE  where  BINDID='"+bindId+"'");

			      

		                DBSql.update("UPDATE   "+tableNameM+"  SET ONE= (SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(ONE)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
						DBSql.update("UPDATE   "+tableNameM+"  SET TWO= (SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(TWO)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
						DBSql.update("UPDATE   "+tableNameM+"  SET THREE= (SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(THREE)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");    
						DBSql.update("UPDATE   "+tableNameM+"  SET FOUR= (SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
						DBSql.update("UPDATE   "+tableNameM+"  SET FIVE= (SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
						DBSql.update("UPDATE   "+tableNameM+"  SET SIX= (SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(SIX)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
						DBSql.update("UPDATE   "+tableNameM+"  SET SEVEN= (SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
						DBSql.update("UPDATE   "+tableNameM+"  SET EIGHT= (SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
						DBSql.update("UPDATE   "+tableNameM+"  SET NINE= (SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(NINE)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
						DBSql.update("UPDATE   "+tableNameM+"  SET TEN= (SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(TEN)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
						DBSql.update("UPDATE   "+tableNameM+"  SET ELEVEN= (SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
						DBSql.update("UPDATE   "+tableNameM+"  SET TWELVE= (SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
						
			        
			        DBSql.update("UPDATE "+tableNameM+"  SET HJM = (SELECT HJM FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT HJM FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableNameM+"  SET ONE = (SELECT ONE FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT ONE FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableNameM+"  SET TWO = (SELECT TWO FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT TWO FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableNameM+"  SET THREE = (SELECT THREE FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT THREE FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableNameM+"  SET FOUR = (SELECT FOUR FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT FOUR FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableNameM+"  SET FIVE = (SELECT FIVE FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT FIVE FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableNameM+"  SET SIX = (SELECT SIX FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT SIX FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableNameM+"  SET SEVEN = (SELECT SEVEN FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT SEVEN FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableNameM+"  SET EIGHT = (SELECT EIGHT FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT EIGHT FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableNameM+"  SET NINE = (SELECT NINE FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT NINE FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableNameM+"  SET TEN = (SELECT TEN FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT TEN FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableNameM+"  SET ELEVEN = (SELECT ELEVEN FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT ELEVEN FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableNameM+"  SET TWELVE = (SELECT TWELVE FROM "+tableNameM+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT TWELVE FROM "+tableNameM+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");

			        
			        DBSql.update("UPDATE   "+tableNameM+"  SET ONE= (SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(ONE)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
					DBSql.update("UPDATE   "+tableNameM+"  SET TWO= (SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(TWO)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
					DBSql.update("UPDATE   "+tableNameM+"  SET THREE= (SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(THREE)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");    
					DBSql.update("UPDATE   "+tableNameM+"  SET FOUR= (SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
					DBSql.update("UPDATE   "+tableNameM+"  SET FIVE= (SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
					DBSql.update("UPDATE   "+tableNameM+"  SET SIX= (SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(SIX)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
					DBSql.update("UPDATE   "+tableNameM+"  SET SEVEN= (SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
					DBSql.update("UPDATE   "+tableNameM+"  SET EIGHT= (SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
					DBSql.update("UPDATE   "+tableNameM+"  SET NINE= (SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(NINE)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
					DBSql.update("UPDATE   "+tableNameM+"  SET TEN= (SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(TEN)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
					DBSql.update("UPDATE   "+tableNameM+"  SET ELEVEN= (SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
					DBSql.update("UPDATE   "+tableNameM+"  SET TWELVE= (SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
					
				      //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
			        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('3.11') ");
		        
			        //未来一个月
			         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
			        //未来两个月
			         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
			        //未来三个月
			         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
			        //未来四个月
			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
			        //未来五个月
			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
			        //未来六个月
			         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
			        //未来七个月
			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
			        //未来八个月
			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
			        //未来九个月
			         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
			        //未来十个月
			         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
			        //未来十一个月
			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
			        //未来十二个月
			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
			        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('3.13') ");
		        
			        
			                    DBSql.update("UPDATE   "+tableNameM+"  SET ONE= (SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(ONE)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
			    				DBSql.update("UPDATE   "+tableNameM+"  SET TWO= (SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(TWO)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
			    				DBSql.update("UPDATE   "+tableNameM+"  SET THREE= (SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(THREE)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");    
			    				DBSql.update("UPDATE   "+tableNameM+"  SET FOUR= (SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
			    				DBSql.update("UPDATE   "+tableNameM+"  SET FIVE= (SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
			    				DBSql.update("UPDATE   "+tableNameM+"  SET SIX= (SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(SIX)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
			    				DBSql.update("UPDATE   "+tableNameM+"  SET SEVEN= (SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
			    				DBSql.update("UPDATE   "+tableNameM+"  SET EIGHT= (SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
			    				DBSql.update("UPDATE   "+tableNameM+"  SET NINE= (SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(NINE)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
			    				DBSql.update("UPDATE   "+tableNameM+"  SET TEN= (SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(TEN)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
			    				DBSql.update("UPDATE   "+tableNameM+"  SET ELEVEN= (SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
			    				DBSql.update("UPDATE   "+tableNameM+"  SET TWELVE= (SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
			    				
			    			    DBSql.update("UPDATE   "+tableNameM+"  SET ONE= (SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(ONE)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
			    				DBSql.update("UPDATE   "+tableNameM+"  SET TWO= (SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(TWO)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
			    				DBSql.update("UPDATE   "+tableNameM+"  SET THREE= (SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(THREE)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");    
			    				DBSql.update("UPDATE   "+tableNameM+"  SET FOUR= (SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
			    				DBSql.update("UPDATE   "+tableNameM+"  SET FIVE= (SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
			    				DBSql.update("UPDATE   "+tableNameM+"  SET SIX= (SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(SIX)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
			    				DBSql.update("UPDATE   "+tableNameM+"  SET SEVEN= (SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
			    				DBSql.update("UPDATE   "+tableNameM+"  SET EIGHT= (SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
			    				DBSql.update("UPDATE   "+tableNameM+"  SET NINE= (SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(NINE)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
			    				DBSql.update("UPDATE   "+tableNameM+"  SET TEN= (SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(TEN)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
			    				DBSql.update("UPDATE   "+tableNameM+"  SET ELEVEN= (SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
			    				DBSql.update("UPDATE   "+tableNameM+"  SET TWELVE= (SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
			    				
				    
				    
				    
				    
				    
				    DBSql.update("update "+tableNameM+" set  ONE='0',TWO='0',THREE='0',FOUR='0',FIVE='0',SIX='0',SEVEN='0',EIGHT='0',NINE='0',TEN='0',ELEVEN='0',TWELVE='0',HJ='0' where  BINDID='"+bindId+"' and BM in ('2','1','3','4') ");
				        
				        
			        DBSql.update("update "+tableNameM+" set  HJ=ONE+TWO+THREE+FOUR+FIVE+SIX+SEVEN+EIGHT+NINE+TEN+ELEVEN+TWELVE  where  BINDID='"+bindId+"'");
				        
				        
//				        //未来一个月
//				         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
//				        //未来两个月
//				         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
//				        //未来三个月
//				         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
//				        //未来四个月
//				         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
//				        //未来五个月
//				         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
//				        //未来六个月
//				         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
//				        //未来七个月
//				         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
//				        //未来八个月
//				         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
//				        //未来九个月
//				         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
//				        //未来十个月
//				         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
//				        //未来十一个月
//				         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
//				        //未来十二个月
//				         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
//				        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2') ");
//				   
				        
			   
//			   
//			        DBSql.update("update "+tableNameM+" set  HJ=ONE+TWO+THREE+FOUR+FIVE+SIX+SEVEN+EIGHT+NINE+TEN+ELEVEN+TWELVE  where  BINDID='"+bindId+"'");
//				    String HJywjh =DBSql.getString("SELECT sum(HJ)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('1.1','1.2')");
//				    DBSql.update("update "+tableNameM+" set  HJ='"+HJywjh+"'  where  BINDID='"+bindId+"' AND BM ='1'");
//				    String HJzjjh =DBSql.getString("SELECT sum(HJ)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3')");
//				    DBSql.update("update "+tableNameM+" set  HJ='"+HJzjjh+"'  where  BINDID='"+bindId+"' AND BM ='2'");					        
		 }
	 
	 
	 
}
