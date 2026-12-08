 package com.tojoy.apps.fundingplan.util;

import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Date;
import java.util.List;

import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;

public class YsBaseUtil {
	//根据所传的字符串转化为日期 月份减1
	public static String mounthPA(String dateString){
		  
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
		          //System.out.println("新的日期字符串: " + newDateString);
		          // 使用 split() 方法分割字符串
		          String[] parts = newDateString.split("-");

		          // 获取月份部分（索引为 1 的部分）
		           newDateString = parts[1];
		      } catch (Exception e) {
		          e.printStackTrace();
		      }
		return mounthPS(newDateString);
	}
	
	//需要回写的月份
		public static String mounthP(){
			  
			Calendar cal = Calendar.getInstance();
			int month = cal.get(Calendar.MONTH) + 1; // Calendar.MONTH返回的值是从0开始计数的，所以需要加1
			//System.out.println(month);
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
		public static String mounthPS(String M){
			  int month=0;
			if(M.isEmpty()||M==null){
				return "";
			}else{
			  month=Integer.parseInt(M);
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
		
		
	    
		//根据所传的字符串转化为日期 月份减1
		public static String mounthPY(String dateString){
			  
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
			          //System.out.println("新的日期字符串: " + newDateString);
			     
			      } catch (Exception e) {
			          e.printStackTrace();
			      }
			return newDateString;
		}

		 public static void saveYSAfterZXHX( String bindId) throws Exception {
		        
		      
		       
			 
			 //未来一个月
		        String ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来两个月
		        String TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来三个月
		        String THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来四个月
		        String FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来五个月
		        String FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来六个月
		        String SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来七个月
		        String SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来八个月
		        String EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来九个月
		        String NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来十个月
		        String TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来十一个月
		        String ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来十二个月
		        String TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1.3' ");
		        

		 
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1.4' ");
		        
		       

		        //未来一个月
		    	         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来两个月
		    	         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来三个月
		    	         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来四个月
		    	         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来五个月
		    	         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来六个月
		    	         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来七个月
		    	         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来八个月
		    	         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来九个月
		    	         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来十个月
		    	         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来十一个月
		    	         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来十二个月
		    	         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1.5' "); 
		                
		    	        //未来一个月
		   	         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来两个月
		   	         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来三个月
		   	         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来四个月
		   	         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来五个月
		   	         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来六个月
		   	         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来七个月
		   	         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来八个月
		   	         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来九个月
		   	         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来十个月
		   	         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来十一个月
		   	         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来十二个月
		   	         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1.6' ");
		   	
		   	     //未来一个月
			         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来两个月
			         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来三个月
			         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来四个月
			         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来五个月
			         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来六个月
			         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来七个月
			         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来八个月
			         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来九个月
			         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来十个月
			         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来十一个月
			         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来十二个月
			         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1.7' ");
			
			        
			        
			        //未来一个月
			         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来两个月
			         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来三个月
			         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来四个月
			         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来五个月
			         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来六个月
			         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来七个月
			         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来八个月
			         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来九个月
			         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来十个月
			         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来十一个月
			         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来十二个月
			         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1.8.1' ");
			        
	      //未来一个月
	      ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	     //未来两个月
	      TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	     //未来三个月
	      THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	     //未来四个月
	      FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	     //未来五个月
	      FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	     //未来六个月
	      SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	     //未来七个月
	      SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	     //未来八个月
	      EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	     //未来九个月
	      NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	     //未来十个月
	      TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	     //未来十一个月
	      ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	     //未来十二个月
	      TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	     DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1.8.2' ");
	     
			 //未来一个月
			 ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
			//未来两个月
			 TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
			//未来三个月
			 THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
			//未来四个月
			 FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
			//未来五个月
			 FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
			//未来六个月
			 SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
			//未来七个月
			 SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
			//未来八个月
			 EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
			//未来九个月
			 NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
			//未来十个月
			 TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
			//未来十一个月
			 ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
			//未来十二个月
			 TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
			DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1.8.3' ");
			 
			
			        //未来一个月
			 ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来两个月
			 TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来三个月
			 THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来四个月
			 FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来五个月
			 FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来六个月
			 SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来七个月
			 SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来八个月
			 EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来九个月
			 NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来十个月
			 TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来十一个月
			 ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来十二个月
			 TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1.8.4' ");
	      
			        //未来一个月
			 ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来两个月
			 TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来三个月
			 THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来四个月
			 FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来五个月
			 FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来六个月
			 SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来七个月
			 SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来八个月
			 EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来九个月
			 NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来十个月
			 TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来十一个月
			 ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来十二个月
			 TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1.8.5' ");

			
			        //未来一个月
			 ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来两个月
			 TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来三个月
			 THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来四个月
			 FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来五个月
			 FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来六个月
			 SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来七个月
			 SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来八个月
			 EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来九个月
			 NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来十个月
			 TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来十一个月
			 ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来十二个月
			 TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1.8.6' ");
	     
			
			        //未来一个月
			    ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来两个月
			    TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来三个月
			    THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来四个月
			    FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来五个月
			    FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来六个月
			    SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来七个月
			    SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来八个月
			    EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来九个月
			    NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来十个月
			    TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来十一个月
			    ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来十二个月
			    TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1.8' ");
			   
			   
			           //未来一个月
			    ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9','2.1.7','2.1.8','2.1.9')");
			   //未来两个月
			    TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   //未来三个月
			    THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   //未来四个月
			    FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   //未来五个月
			    FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   //未来六个月
			    SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   //未来七个月
			    SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   //未来八个月
			    EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   //未来九个月
			    NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   //未来十个月
			    TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   //未来十一个月
			    ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   //未来十二个月
			    TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1' ");
			   
		         //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.2.1.1' ");
		       
		           //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.2.1.2' ");
				        
				        
				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.1') ");
				        
				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.2') ");
				        
				        
				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.3') ");
				        
				        
	                 //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.4') ");
		        
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.5') ");

	            
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
		        DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.6') ");
		         
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1') ");
		        
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.2.1') ");
		        
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.2.2') ");
		        
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.2.3') ");
		        
		        
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.2.4') ");
		        
		        
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.2') ");
		        
		      //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.1') ");
		        
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.2') ");
		        
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.3') ");
		        
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        
		         DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.4') ");
		        
		      //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.5') ");
		      
		         
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.6') ");
		        
		        
		      //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.7') ");
		        
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.8') ");
		        
		        
		      //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.9') ");
		        
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.10') ");
		        
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.11') ");
		        
		      //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.12') ");
		        
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.13') ");
		        
		        
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
		        DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3') ");
		        
		        
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.4.1') ");
		        
		        
		      //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.4.2') ");
		        
		        
						        
					            //未来一个月
					     ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来两个月
					     TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来三个月
					     THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来四个月
					     FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来五个月
					     FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来六个月
					     SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来七个月
					     SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来八个月
					     EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来九个月
					     NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来十个月
					     TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来十一个月
					     ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来十二个月
					     TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.4.3') ");
					    
					    
					    
					  //未来一个月
					    ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来两个月
					    TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来三个月
					    THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来四个月
					    FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来五个月
					    FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来六个月
					    SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来七个月
					    SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来八个月
					    EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来九个月
					    NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来十个月
					    TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来十一个月
					    ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来十二个月
					    TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.4') ");
					   
					 //未来一个月
					   ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来两个月
					   TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来三个月
					   THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来四个月
					   FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来五个月
					   FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来六个月
					   SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来七个月
					   SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来八个月
					   EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来九个月
					   NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来十个月
					   TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来十一个月
					   ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来十二个月
					   TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3') ");
					  
					  //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1') ");
				        
				        
				           //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.2') ");
				        
				        
				      //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.3') ");
				        
				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
				        DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.4') ");
				        
				        
				      //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
				        DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.5') ");
				        
				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.1') ");
				   
				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.2') ");
				   
					 
				      //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.3') ");
				   
					

				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.4') ");
				   
					
				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.5') ");
				   
					
				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.6') ");
				   
					

				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.6') ");
				   
					


				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2') ");
				   
				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2') ");
			        
		                DBSql.update("UPDATE   BO_EU_YS_YWXTB_Z  SET ONEM= (SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(ONEM)   from   BO_EU_YS_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
						DBSql.update("UPDATE   BO_EU_YS_YWXTB_Z  SET TWOM= (SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(TWOM)   from   BO_EU_YS_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
						DBSql.update("UPDATE   BO_EU_YS_YWXTB_Z  SET THREEM= (SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(THREEM)   from   BO_EU_YS_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");    
						DBSql.update("UPDATE   BO_EU_YS_YWXTB_Z  SET FOURM= (SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(FOURM)   from   BO_EU_YS_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
						DBSql.update("UPDATE   BO_EU_YS_YWXTB_Z  SET FIVEM= (SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(FIVEM)   from   BO_EU_YS_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
						DBSql.update("UPDATE   BO_EU_YS_YWXTB_Z  SET SIXM= (SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(SIXM)   from   BO_EU_YS_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
						DBSql.update("UPDATE   BO_EU_YS_YWXTB_Z  SET SEVENM= (SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(SEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
						DBSql.update("UPDATE   BO_EU_YS_YWXTB_Z  SET EIGHTM= (SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(EIGHTM)   from   BO_EU_YS_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
						DBSql.update("UPDATE   BO_EU_YS_YWXTB_Z  SET NINEM= (SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(NINEM)   from   BO_EU_YS_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
						DBSql.update("UPDATE   BO_EU_YS_YWXTB_Z  SET TENM= (SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(TENM)   from   BO_EU_YS_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
						DBSql.update("UPDATE   BO_EU_YS_YWXTB_Z  SET ELEVENM= (SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(ELEVENM)   from   BO_EU_YS_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
						DBSql.update("UPDATE   BO_EU_YS_YWXTB_Z  SET TWELVEM= (SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(TWELVEM)   from   BO_EU_YS_YWXTB_Z  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
						
			        
			        DBSql.update("UPDATE BO_EU_YS_YWXTB_Z  SET HJM = (SELECT HJM FROM BO_EU_YS_YWXTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT HJM FROM BO_EU_YS_YWXTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE BO_EU_YS_YWXTB_Z  SET ONEM = (SELECT ONEM FROM BO_EU_YS_YWXTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT ONEM FROM BO_EU_YS_YWXTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE BO_EU_YS_YWXTB_Z  SET TWOM = (SELECT TWOM FROM BO_EU_YS_YWXTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT TWOM FROM BO_EU_YS_YWXTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE BO_EU_YS_YWXTB_Z  SET THREEM = (SELECT THREEM FROM BO_EU_YS_YWXTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT THREEM FROM BO_EU_YS_YWXTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE BO_EU_YS_YWXTB_Z  SET FOURM = (SELECT FOURM FROM BO_EU_YS_YWXTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT FOURM FROM BO_EU_YS_YWXTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE BO_EU_YS_YWXTB_Z  SET FIVEM = (SELECT FIVEM FROM BO_EU_YS_YWXTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT FIVEM FROM BO_EU_YS_YWXTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE BO_EU_YS_YWXTB_Z  SET SIXM = (SELECT SIXM FROM BO_EU_YS_YWXTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT SIXM FROM BO_EU_YS_YWXTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE BO_EU_YS_YWXTB_Z  SET SEVENM = (SELECT SEVENM FROM BO_EU_YS_YWXTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT SEVENM FROM BO_EU_YS_YWXTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE BO_EU_YS_YWXTB_Z  SET EIGHTM = (SELECT EIGHTM FROM BO_EU_YS_YWXTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT EIGHTM FROM BO_EU_YS_YWXTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE BO_EU_YS_YWXTB_Z  SET NINEM = (SELECT NINEM FROM BO_EU_YS_YWXTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT NINEM FROM BO_EU_YS_YWXTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE BO_EU_YS_YWXTB_Z  SET TENM = (SELECT TENM FROM BO_EU_YS_YWXTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT TENM FROM BO_EU_YS_YWXTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE BO_EU_YS_YWXTB_Z  SET ELEVENM = (SELECT ELEVENM FROM BO_EU_YS_YWXTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT ELEVENM FROM BO_EU_YS_YWXTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE BO_EU_YS_YWXTB_Z  SET TWELVEM = (SELECT TWELVEM FROM BO_EU_YS_YWXTB_Z WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT TWELVEM FROM BO_EU_YS_YWXTB_Z WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");

			        DBSql.update("update BO_EU_YS_YWXTB_Z set  HJM=NVL(ONEM, 0) + NVL(TWOM, 0) + NVL(THREEM, 0) + NVL(FOURM, 0) + NVL(FIVEM, 0) + NVL(SIXM, 0) + NVL(SEVENM, 0) + NVL(EIGHTM, 0) + NVL(NINEM, 0) + NVL(TENM, 0) + NVL(ELEVENM, 0) + NVL(TWELVEM, 0)  where  BINDID='"+bindId+"'");
			        DBSql.update("update BO_EU_YS_YWXTB_Z set  ONEM='0',TWOM='0',THREEM='0',FOURM='0',FIVEM='0',SIXM='0',SEVENM='0',EIGHTM='0',NINEM='0',TENM='0',ELEVENM='0',TWELVEM='0',HJM='0' where  BINDID='"+bindId+"' and BM in ('2','1','3','4') ");
			        
//				    String HJywjh =DBSql.getString("SELECT sum(HJ)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1','1.2')");
//				    DBSql.update("update BO_EU_YS_YWXTB_Z set  HJ='"+HJywjh+"'  where  BINDID='"+bindId+"' AND BM ='1'");
//				    String HJzjjh =DBSql.getString("SELECT sum(HJ)   from   BO_EU_YS_YWXTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3')");
//				    DBSql.update("update BO_EU_YS_YWXTB_Z set  HJ='"+HJzjjh+"'  where  BINDID='"+bindId+"' AND BM ='2'");
				    	   	 															        
				    	   	 															     
				    	   	 															        
				    	   	 															        
		      }
              
		    public static String getSSYF() {
		        // 获取当前年份和月份
		        Calendar calendar = Calendar.getInstance();
		        int currentYear = calendar.get(Calendar.YEAR);
		        int currentMonth = calendar.get(Calendar.MONTH) + 1; // 因为 Calendar.MONTH 返回的是从 0 开始的月份

		        // 计算起始日期和结束日期
		        int startYear = currentYear;
		        int startMonth = currentMonth >= 3 ? currentMonth : currentMonth + 12; // 如果当前月份小于3月，则起始月份为上一年的相应月份 +12       
		 if (startMonth > 12) {
		            startYear -= 1;
		            startMonth -= 12;
		        }
		        // 起始月份为 3 月，结束月份为次年的 2 月
		        int endYear = currentMonth <= 2 ? currentYear : currentYear + 1; // 如果当前月份在 2 月之前，则结束年份为当前年，否则为下一年

		        // 建字符串
		        String result = String.format("%04d%02d-%04d%02d", startYear, startMonth, endYear, 2); // 结束月份固定为 2 月
		        //System.out.println(result);
				return result;
		    }    
		
		//计算
		public static String sumYSJt(){
			String sql=" SELECT * from  BO_EU_YS_JTTB_M  WHERE ISEND='1' ";
		    List<RowMap> dataList1 = DBSql.getMaps(sql);
		    
		    if  (dataList1 != null && dataList1.size() > 0) {
				 for (RowMap rowMap1 : dataList1) {
					 
					 String jhid=rowMap1.getString("SSJT");
					 //明细金额
					 String SSYF="202503-202602";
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
	        
	       
	        DBSql.update("update BO_EU_YS_JTTB_Z set  HJM=NVL(ONEM, 0) + NVL(TWOM, 0) + NVL(THREEM, 0) + NVL(FOURM, 0) + NVL(FIVEM, 0) + NVL(SIXM, 0) + NVL(SEVENM, 0) + NVL(EIGHTM, 0) + NVL(NINEM, 0) + NVL(TENM, 0) + NVL(ELEVENM, 0) + NVL(TWELVEM, 0)  where  BINDID='"+bindId+"'");
				
//            DBSql.update("update BO_EU_YS_JTTB_Z tgt   set ONE=(select NVL(sum(ONE), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YS_YWXTB_M   WHERE SSJT ='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ) and BM<>'0')  where bindid='"+bindId+"' and BM<>'0' ");
//	        DBSql.update("update BO_EU_YS_JTTB_Z tgt   set TWO=(select NVL(sum(TWO), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YS_YWXTB_M   WHERE SSJT ='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ) and BM<>'0')  where bindid='"+bindId+"' and BM<>'0' ");
//	        DBSql.update("update BO_EU_YS_JTTB_Z tgt   set THREE=(select NVL(sum(THREE), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YS_YWXTB_M   WHERE SSJT ='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ) and BM<>'0')  where bindid='"+bindId+"' and BM<>'0' ");
//	        DBSql.update("update BO_EU_YS_JTTB_Z tgt   set FOUR=(select NVL(sum(FOUR), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YS_YWXTB_M   WHERE SSJT ='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ) and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
//	        DBSql.update("update BO_EU_YS_JTTB_Z tgt   set FIVE=(select NVL(sum(FIVE), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YS_YWXTB_M   WHERE SSJT ='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ) and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
//	        
//	        DBSql.update("update BO_EU_YS_JTTB_Z tgt   set SIX=(select NVL(sum(SIX), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YS_YWXTB_M   WHERE SSJT ='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ) and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
//	        DBSql.update("update BO_EU_YS_JTTB_Z tgt   set SEVEN=(select NVL(sum(SEVEN), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YS_YWXTB_M   WHERE SSJT ='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ) and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
//	        DBSql.update("update BO_EU_YS_JTTB_Z tgt   set EIGHT=(select NVL(sum(EIGHT), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YS_YWXTB_M   WHERE SSJT ='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ) and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
//	        DBSql.update("update BO_EU_YS_JTTB_Z tgt   set NINE=(select NVL(sum(NINE), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YS_YWXTB_M   WHERE SSJT ='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ) and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
//	        DBSql.update("update BO_EU_YS_JTTB_Z tgt   set TEN=(select NVL(sum(TEN), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YS_YWXTB_M   WHERE SSJT ='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ) and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
//	        DBSql.update("update BO_EU_YS_JTTB_Z tgt   set ELEVEN=(select NVL(sum(ELEVEN), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YS_YWXTB_M   WHERE SSJT ='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ) and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
//	        DBSql.update("update BO_EU_YS_JTTB_Z tgt   set TWELVE=(select NVL(sum(TWELVE), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in (SELECT bindid from  BO_EU_YS_YWXTB_M   WHERE SSJT ='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ) and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
//	        
//	       
//	        DBSql.update("update BO_EU_YS_JTTB_Z set  HJ=ONE+TWO+THREE+FOUR+FIVE+SIX+SEVEN+EIGHTM+NINE+TEN+ELEVEN+TWELVE  where  BINDID='"+bindId+"'");
//			 
				 
				 }
			}
	        return "";
		}
		
		
		
		
		
		
		
		
		public static void YSDGywx(String  SSYF,String SSJT) throws JobExecutionException   {
			
		  
		    List<RowMap> dataList=null;
				   
				   //System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:"+"预算对公业务线回写补偿开始");
				 
				   //对公业务线回写补偿
				    String dDg="select  * from  BO_EU_APMGT_DGM  where  YWX is not null and bindid in (SELECT ID from  WFC_PROCESS where  CONTROLSTATE='end') and TO_CHAR(PAYMENT_DATE, 'YYYY-MM') = '"+SSYF+"'  and  SSJT='"+SSJT+"' ";
				   // String dDg="select  * from  BO_EU_APMGT_DGM  where  DOCUMENT_NUMBER='ZF202502060062' or DOCUMENT_NUMBER='ZF202502210157'";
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
					String sql="SELECT * from  BO_EU_APMGT_DGPD   WHERE BINDID ='"+BINDID+"' ";
				    List<RowMap> dataList1 = DBSql.getMaps(sql);
				    //System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YSDGywx_bindid:"+bindid);
				    //System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YSDGywx_YWX:"+YWX);
				    //收款单位
				    String PAYEE_PK=boFkbhxM.getString("PAYEE_PK");
				    //收款单位
				    String PAYEE=boFkbhxM.getString("PAYEE");
				    //付款单位
				    String PAYMENT_UNIT_PK=boFkbhxM.getString("PAYMENT_UNIT_PK");
				    //付款
				    String PAYMENT_UNIT=boFkbhxM.getString("PAYMENT_UNIT");
				    String  YF=baseUtil.GetMounthP(SSYF);
				    
				    
				    
				    if  (dataList1 != null && dataList1.size() > 0) {
						 for (RowMap rowMap1 : dataList1) {
							 
							 //明细金额
							 String DETAILED_AMOUNT=rowMap1.getString("DETAILED_AMOUNT");
							 
							 
							 String  SK_UNIFIED_CD=SDK.getRuleAPI().executeAtScript("@sqlValue(select id from ORGDEPARTMENT where  DEPARTMENTNAME=(select   JTNM  from  BO_TJ_TJFRDW_DA  where UNIFIED_CD='"+PAYEE_PK+"'  and JTNM is not null  and  CLOSED='0' GROUP BY JTNM) )");
							// String  FK_UNIFIED_CD=SDK.getRuleAPI().executeAtScript("@sqlValue(select id from ORGDEPARTMENT where  DEPARTMENTNAME=(select JTNM  from  BO_TJ_TJFRDW_DA  where UNIFIED_CD='"+PAYMENT_UNIT_PK+"'  and JTNM is not null  and  CLOSED='0' GROUP BY JTNM) )");
						     
							 
							 //指标名称
							 String zbmc=rowMap1.getString("BUSINESS_TYPE");
						  	 if(zbmc.equals("调整费用款")){
								 zbmc="调整费用";
							 }
							 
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
								 }
								 if(zbmc.equals("内部结算款")){
									 SKZBMC="内部结算到款";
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
								 
								String  sk_ywx="";     if(zbmc.equals("其他收入款")){zbmc="其他收入";}
								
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
									 sk_ywx=DBSql.getString("select  DISTINCT   YWX  from  BO_TJ_TJFRDW_DA  where  DEPARTMENTNAME='"+PAYEE+"'  and  YWX is  not  null ");
									 
									 //System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.sk_ywx:"+"select  DISTINCT   YWX  from  BO_TJ_TJFRDW_DA  where  DEPARTMENTNAME='"+PAYEE+"' ");
									 String skbid=DBSql.getString("select bindid from  (select  bindid from  BO_EU_YS_YWXTB_M where TBZX='"+sk_ywx+"'   ORDER BY UPDATEDATE DESC) WHERE  ROWNUM = 1");
									
									 //System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YSDGywx_YWX:"+"select bindid from  (select  bindid from  BO_EU_YS_YWXTB_M where TBZX='"+sk_ywx+"'    ORDER BY UPDATEDATE DESC) WHERE  ROWNUM = 1");
									 //System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YSDGywx_skbid:"+skbid);
									 String updateSqlSK="";
		 if(PAYMENT_UNIT.indexOf("有限合伙")!=-1||zbmc.equals("本年工资")||zbmc.equals("以前年度工资")||zbmc.equals("本年年终奖")||zbmc.equals("以前年度年终奖")||zbmc.equals("奖金及补贴")||zbmc.equals("养老保险")||zbmc.equals("医疗保险")||zbmc.equals("失业保险")||zbmc.equals("工伤保险")||zbmc.equals("工伤保险")||zbmc.equals("生育保险")||zbmc.equals("其他社保")||zbmc.equals("住房公积金")){
						  				 
						  			 }else{
									 if(zbmc.equals("内部借款")){
										 updateSqlSK="update  BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid  in  (select  bindid from  BO_EU_YS_YWXTB_M where TBZX='"+sk_ywx+"'   ) and BM='"+SKZBMC+"'";	 
										 }else{
										 updateSqlSK="update  BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid  in (select  bindid from  BO_EU_YS_YWXTB_M where TBZX='"+sk_ywx+"'   ) and ZBMC='"+SKZBMC+"'";
										 }
									 DBSql.update(updateSqlSK);
						  			 }
									 //System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YSDGywx_updateSqlSK:"+updateSqlSK);
									 
									 
									 //天九总部
//									 if(FK_UNIFIED_CD.equals("d07454c6-2f05-4e53-ba3b-9f7f88e25d2e")){
//										 fk_ywx="财务管理中心";
//									 }else if(FK_UNIFIED_CD.equals("716ce3c2-a37c-432d-8de6-872220aed5da")){
//										 fk_ywx="康老板集团事务";
//									 }else if(FK_UNIFIED_CD.equals("3c53bcc2-4821-44bb-8573-8e637dbad404")){
//										 fk_ywx="康旅集团事务";
//									 }else if(FK_UNIFIED_CD.equals("e8a64bb4-4922-4016-92cc-87aa51f4e554")){
//										 fk_ywx="锦上集团事务";
//									 }else if(FK_UNIFIED_CD.equals("0f4276d2-c490-4fd0-9146-f3b0311fc98e")){
//										 fk_ywx="数科集团事务";
//									 }else if(FK_UNIFIED_CD.equals("bee10ab8-80c2-41d1-b1de-e2f2fdfbfebb")){
//										 fk_ywx="通航集团事务";
//									 }
									 String updateSqlFK="";
									 String fkbid=DBSql.getString("select bindid from  (select  bindid from  BO_EU_YS_YWXTB_M where TBZX='"+YWX+"'    ORDER BY UPDATEDATE DESC) WHERE  ROWNUM = 1");
									
									 //System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YSDGywx_YWX:"+"select bindid from  (select  bindid from  BO_EU_YS_YWXTB_M where TBZX='"+YWX+"'    ORDER BY UPDATEDATE DESC) WHERE  ROWNUM = 1");
									 //System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YSDGywx_fkbid:"+fkbid);
									
									 if(PAYMENT_UNIT.indexOf("有限合伙")!=-1||zbmc.equals("本年工资")||zbmc.equals("以前年度工资")||zbmc.equals("本年年终奖")||zbmc.equals("以前年度年终奖")||zbmc.equals("奖金及补贴")||zbmc.equals("养老保险")||zbmc.equals("医疗保险")||zbmc.equals("失业保险")||zbmc.equals("工伤保险")||zbmc.equals("工伤保险")||zbmc.equals("生育保险")||zbmc.equals("其他社保")||zbmc.equals("住房公积金")){
						  				 
						  			 }else{
									 if(zbmc.equals("内部借款")){
										 updateSqlFK="update  BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+fkbid+"' and BM='"+FKZBMC+"'";	 
									 }else {
										 updateSqlFK="update  BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+fkbid+"' and ZBMC='"+FKZBMC+"'";
									 }
									 DBSql.update(updateSqlFK);
						  			 }
//									 String jtbid=DBSql.getString("select bindid from  BO_EU_JTTB_M where SSJT='"+SK_UNIFIED_CD+"' and SSYF='"+SSYF+"'  ");
//									 DBSql.update("update  BO_EU_JTTB_Z  set  "+YF+"='"+YF+"+"+DETAILED_AMOUNT+"'   where bindid='"+jtbid+"' and ZBMC='"+FKZBMC+"'");
									 //System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YSDGywx_updateSqlFK:"+updateSqlFK);
									 
							 
							 }else{
								 
								 
							 String  zb=DBSql.getString("select count(*) from  BO_EU_TBMBMX  where  ZBMC='"+zbmc+"' and BM like '2.%'"); 
							 String  updateSql="";
							 if(PAYMENT_UNIT.indexOf("有限合伙")!=-1||zbmc.equals("本年工资")||zbmc.equals("以前年度工资")||zbmc.equals("本年年终奖")||zbmc.equals("以前年度年终奖")||zbmc.equals("奖金及补贴")||zbmc.equals("养老保险")||zbmc.equals("医疗保险")||zbmc.equals("失业保险")||zbmc.equals("工伤保险")||zbmc.equals("工伤保险")||zbmc.equals("生育保险")||zbmc.equals("其他社保")||zbmc.equals("住房公积金")){
				  				 
				  			 }else{
							 if(!zb.equals("0")){
								 
						       updateSql="update   BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+" where ZBMC='"+zbmc+"' and bindid='"+bindid+"' and  BM like '"+bm+"'";
							 }else{
							   updateSql="update   BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+" where ZBMC='"+zbmc+"' and bindid='"+bindid+"'";
							 }
							 //System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YSDGywx_updateSql:"+updateSql);
							 DBSql.update(updateSql);
				  			 } 
							 
						
							
							 }
						 }
					}
				    
					
		
		    }
				    
		    }

					 //System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:"+"对公业务线汇总计算回写补偿开始"); 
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
					    //System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:"+"对公业务线汇总计算回写补偿结束"); 
		  }	
		public static void YSDGywxOld(String  SSYF,String SSJT) throws JobExecutionException   {
			
			
			List<RowMap> dataList=null;
			
			//System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:"+"预算旧对公业务线回写补偿开始");
			
			//对公业务线回写补偿
			String dDg="select  * from  BO_TJ_YC_FKBX_M  where  YWX is not null and bindid in (SELECT ID from  WFC_PROCESS where  CONTROLSTATE='end') and TO_CHAR(ZFRQ, 'YYYY-MM') = '"+SSYF+"'  and  SSJT like  '%"+SSJT+"%'";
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
					//System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YSDGywx_bindid:"+bindid);
					//System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YSDGywx_YWX:"+YWX);
					//收款
					String PAYEE_PK=boFkbhxM.getString("SKDW_PK");
					String PAYEE=boFkbhxM.getString("SKDW");
					String PAYMENT_UNIT_PK=boFkbhxM.getString("PAYMENT_UNIT_PK");
					//付款
				    String PAYMENT_UNIT=boFkbhxM.getString("FKDW");
					String  YF=baseUtil.GetMounthP(SSYF);
					
					
					
					if  (dataList1 != null && dataList1.size() > 0) {
						for (RowMap rowMap1 : dataList1) {
							
							//明细金额
							String DETAILED_AMOUNT=rowMap1.getString("FKMXJE");
							
							
							String  SK_UNIFIED_CD=SDK.getRuleAPI().executeAtScript("@sqlValue(select id from ORGDEPARTMENT where  DEPARTMENTNAME=(select   JTNM  from  BO_TJ_TJFRDW_DA  where UNIFIED_CD='"+PAYEE_PK+"'  and JTNM is not null  and  CLOSED='0' GROUP BY JTNM) )");
							// String  FK_UNIFIED_CD=SDK.getRuleAPI().executeAtScript("@sqlValue(select id from ORGDEPARTMENT where  DEPARTMENTNAME=(select JTNM  from  BO_TJ_TJFRDW_DA  where UNIFIED_CD='"+PAYMENT_UNIT_PK+"'  and JTNM is not null  and  CLOSED='0' GROUP BY JTNM) )");
							
							
							//指标名称
							String zbmc=rowMap1.getString("XJLMXXM");
							 if(zbmc.equals("调整费用款")){
								 zbmc="调整费用";
							 }
							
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
									SKZBMC="内部结算到款";
									FKZBMC="内部结算支出";
								}
								 }	
								 if(zbmc.equals("内部结算款")){
									 SKZBMC="内部结算到款";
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
								
								 sk_ywx=DBSql.getString("select  DISTINCT   YWX  from  BO_TJ_TJFRDW_DA  where  DEPARTMENTNAME='"+PAYEE+"'   and  YWX is  not  null");
								String skbid=DBSql.getString("select bindid from  (select  bindid from  BO_EU_YS_YWXTB_M where TBZX='"+sk_ywx+"'   ORDER BY UPDATEDATE DESC) WHERE  ROWNUM = 1");
								
								//System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YSDGywx_YWX:"+"select bindid from  (select  bindid from  BO_EU_YS_YWXTB_M where TBZX='"+sk_ywx+"'    ORDER BY UPDATEDATE DESC) WHERE  ROWNUM = 1");
								//System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YSDGywx_skbid:"+skbid);
								String updateSqlSK="";
								 if(PAYMENT_UNIT.indexOf("有限合伙")!=-1||zbmc.equals("本年工资")||zbmc.equals("以前年度工资")||zbmc.equals("本年年终奖")||zbmc.equals("以前年度年终奖")||zbmc.equals("奖金及补贴")||zbmc.equals("养老保险")||zbmc.equals("医疗保险")||zbmc.equals("失业保险")||zbmc.equals("工伤保险")||zbmc.equals("工伤保险")||zbmc.equals("生育保险")||zbmc.equals("其他社保")||zbmc.equals("住房公积金")){
					  				 
					  			 }else{
								if(zbmc.equals("内部借款")){
									updateSqlSK="update  BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid in  (select  bindid from  BO_EU_YS_YWXTB_M where TBZX='"+sk_ywx+"'   )  and BM='"+SKZBMC+"'";	 
								}else{
									updateSqlSK="update  BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid in  (select  bindid from  BO_EU_YS_YWXTB_M where TBZX='"+sk_ywx+"'   )  and ZBMC='"+SKZBMC+"'";
								}
								DBSql.update(updateSqlSK);
								//System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YSDGywx_updateSqlSK:"+updateSqlSK);
					  		}	
								
								//天九总部
//									 if(FK_UNIFIED_CD.equals("d07454c6-2f05-4e53-ba3b-9f7f88e25d2e")){
//										 fk_ywx="财务管理中心";
//									 }else if(FK_UNIFIED_CD.equals("716ce3c2-a37c-432d-8de6-872220aed5da")){
//										 fk_ywx="康老板集团事务";
//									 }else if(FK_UNIFIED_CD.equals("3c53bcc2-4821-44bb-8573-8e637dbad404")){
//										 fk_ywx="康旅集团事务";
//									 }else if(FK_UNIFIED_CD.equals("e8a64bb4-4922-4016-92cc-87aa51f4e554")){
//										 fk_ywx="锦上集团事务";
//									 }else if(FK_UNIFIED_CD.equals("0f4276d2-c490-4fd0-9146-f3b0311fc98e")){
//										 fk_ywx="数科集团事务";
//									 }else if(FK_UNIFIED_CD.equals("bee10ab8-80c2-41d1-b1de-e2f2fdfbfebb")){
//										 fk_ywx="通航集团事务";
//									 }
								String updateSqlFK="";
								String fkbid=DBSql.getString("select bindid from  (select  bindid from  BO_EU_YS_YWXTB_M where TBZX='"+YWX+"'    ORDER BY UPDATEDATE DESC) WHERE  ROWNUM = 1");
								
								//System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YSDGywx_YWX:"+"select bindid from  (select  bindid from  BO_EU_YS_YWXTB_M where TBZX='"+YWX+"'    ORDER BY UPDATEDATE DESC) WHERE  ROWNUM = 1");
								//System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YSDGywx_fkbid:"+fkbid);
 if(PAYMENT_UNIT.indexOf("有限合伙")!=-1||zbmc.equals("本年工资")||zbmc.equals("以前年度工资")||zbmc.equals("本年年终奖")||zbmc.equals("以前年度年终奖")||zbmc.equals("奖金及补贴")||zbmc.equals("养老保险")||zbmc.equals("医疗保险")||zbmc.equals("失业保险")||zbmc.equals("工伤保险")||zbmc.equals("工伤保险")||zbmc.equals("生育保险")||zbmc.equals("其他社保")||zbmc.equals("住房公积金")){
					  				 
					  			 }else{
								if(zbmc.equals("内部借款")){
									updateSqlFK="update  BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+fkbid+"' and BM='"+FKZBMC+"'";	 
								}else {
									updateSqlFK="update  BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+fkbid+"' and ZBMC='"+FKZBMC+"'";
								}
					  			 }
								DBSql.update(updateSqlFK);
//									 String jtbid=DBSql.getString("select bindid from  BO_EU_JTTB_M where SSJT='"+SK_UNIFIED_CD+"' and SSYF='"+SSYF+"'  ");
//									 DBSql.update("update  BO_EU_JTTB_Z  set  "+YF+"='"+YF+"+"+DETAILED_AMOUNT+"'   where bindid='"+jtbid+"' and ZBMC='"+FKZBMC+"'");
								//System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YSDGywx_updateSqlFK:"+updateSqlFK);
								
								
							}else{
								
								
								String  zb=DBSql.getString("select count(*) from  BO_EU_TBMBMX  where  ZBMC='"+zbmc+"' and BM like '2.%'"); 
								String  updateSql="";
								if(!zb.equals("0")){
									
									updateSql="update   BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+" where ZBMC='"+zbmc+"' and bindid='"+bindid+"' and  BM like '"+bm+"'";
								}else{
									updateSql="update   BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+" where ZBMC='"+zbmc+"' and bindid='"+bindid+"'";
								}
								//System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YSDGywx_updateSql:"+updateSql);
 if(PAYMENT_UNIT.indexOf("有限合伙")!=-1||zbmc.equals("本年工资")||zbmc.equals("以前年度工资")||zbmc.equals("本年年终奖")||zbmc.equals("以前年度年终奖")||zbmc.equals("奖金及补贴")||zbmc.equals("养老保险")||zbmc.equals("医疗保险")||zbmc.equals("失业保险")||zbmc.equals("工伤保险")||zbmc.equals("工伤保险")||zbmc.equals("生育保险")||zbmc.equals("其他社保")||zbmc.equals("住房公积金")){
					  				 
					  			 }else{
								DBSql.update(updateSql);
								
					  			 }
							}
						}
					}
					
					
					
				}
				
			}
			
		
			//System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:"+"旧对公业务线汇总计算回写补偿结束"); 
		}	
		
		
		

		public static void YsSK( String  SSYF,String  SSJT) throws JobExecutionException   {
			
	
		    List<RowMap> dataList=null;
					    //System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:"+"收款业务线回写补偿开始"); 
						    
						    
						    

							   //收款业务线回写补偿
							    String SK="select * from  (select  * from  BO_TJ_YC_SKYS_M  where  YWX is not null and bindid in (SELECT ID from  WFC_PROCESS where  CONTROLSTATE='end') and TO_CHAR(UPDATEDATE, 'YYYY-MM') = '"+SSYF+"'  and  SSJT='"+SSJT+"' ORDER BY UPDATEDATE DESC) ";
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
							    //付款
							    String PAYMENT_UNIT=boFkbhxM.getString("FKDW");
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
							    String  YF=baseUtil.GetMounthP(SSYF);
							    if  (dataList1 != null && dataList1.size() > 0) {
									 for (RowMap rowMap1 : dataList1) {
										 String BUSINESS_TYPE_PK=rowMap1.getString("XJLMXXM_PK");
										 //明细金额
										 String DETAILED_AMOUNT=rowMap1.getString("SKJE");
										 //指标名称
										 String zbmc=rowMap1.getString("XJLMXXM");
										 if(zbmc.equals("调整费用款")){
											 zbmc="调整费用";
										 }
										 
										   if(zbmc.equals("其他收入款")){zbmc="其他收入";}
										 
										 //System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YsSK_XJLMXXM:"+zbmc); 

										 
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
												 SKZBMC="内部结算到款";
												 FKZBMC="内部结算支出";
											 }
											 } 
											 if(zbmc.equals("内部利息收支")){
												 SKZBMC="内部利息收入";
												 FKZBMC="内部利息支出";
											 }
											 if(zbmc.equals("内部借款")){
												 SKZBMC="2.1.5.1";
												 FKZBMC="2.2.4.1";
											 }
										
											 //System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YsSK_SKZBMC:"+SKZBMC); 
											 //System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YsSK_FKZBMC:"+FKZBMC); 
											 //System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YsSK_PAYEE_PK:"+PAYEE_PK); 
											 //System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YsSK_PAYMENT_UNIT_PK:"+PAYMENT_UNIT_PK); 
											 
											 String  SK_UNIFIED_CD=SDK.getRuleAPI().executeAtScript("@sqlValue(select id from ORGDEPARTMENT where  DEPARTMENTNAME=(select   JTNM  from  BO_TJ_TJFRDW_DA  where UNIFIED_CD='"+PAYEE_PK+"'  and JTNM is not null  and  CLOSED='0' GROUP BY JTNM) )");
											 String  FK_UNIFIED_CD=SDK.getRuleAPI().executeAtScript("@sqlValue(select id from ORGDEPARTMENT where  DEPARTMENTNAME=(select JTNM  from  BO_TJ_TJFRDW_DA  where UNIFIED_CD='"+PAYMENT_UNIT_PK+"'  and JTNM is not null  and  CLOSED='0' GROUP BY JTNM) )");
										    
//											String  sk_ywx="";     if(zbmc.equals("其他收入款")){zbmc="其他收入";}
											 String  fk_ywx="";
											
												 //天九总部
//												 if(SK_UNIFIED_CD.equals("d07454c6-2f05-4e53-ba3b-9f7f88e25d2e")){
//													 sk_ywx="财务管理中心";
//												 }else if(SK_UNIFIED_CD.equals("716ce3c2-a37c-432d-8de6-872220aed5da")){
//													 sk_ywx="康老板集团事务";
//												 }else if(SK_UNIFIED_CD.equals("3c53bcc2-4821-44bb-8573-8e637dbad404")){
//													 sk_ywx="康旅集团事务";
//												 }else if(SK_UNIFIED_CD.equals("e8a64bb4-4922-4016-92cc-87aa51f4e554")){
//													 sk_ywx="锦上集团事务";
//												 }else if(SK_UNIFIED_CD.equals("0f4276d2-c490-4fd0-9146-f3b0311fc98e")){
//													 sk_ywx="数科集团事务";
//												 }
//												 //System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YsSK_sk_ywx:"+sk_ywx); 
												 String skbid=DBSql.getString("select  bindid from  BO_EU_YS_YWXTB_M where TBZX='"+YWX+"'   ");
												 String sqls="";
												 if(zbmc.equals("内部借款")){
													 sqls="update  BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+skbid+"' and BM='"+SKZBMC+"'";	 
													 }else{
													 sqls="update  BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+skbid+"' and ZBMC='"+SKZBMC+"'";
													 }
												 if(PAYMENT_UNIT.indexOf("有限合伙")!=-1||zbmc.equals("本年工资")||zbmc.equals("以前年度工资")||zbmc.equals("本年年终奖")||zbmc.equals("以前年度年终奖")||zbmc.equals("奖金及补贴")||zbmc.equals("养老保险")||zbmc.equals("医疗保险")||zbmc.equals("失业保险")||zbmc.equals("工伤保险")||zbmc.equals("工伤保险")||zbmc.equals("生育保险")||zbmc.equals("其他社保")||zbmc.equals("住房公积金")){
									  				 
									  			 }else{	 
												 DBSql.update(sqls);
									  			 
												 try {
													baseUtil.saveAfterZXHX(skbid,"BO_EU_YS_YWXTB_Z");
												} catch (Exception e) {
													// TODO Auto-generated catch block
													//System.out.println("SumYwxProcessPassJob_Exception:"+e.getMessage());
												 
											 }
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
												
												 //System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob_zbmc:"+zbmc); 
                                                 String  updateSql="";
												 if(zbmc.equals("内部借款")){
													 updateSql="update  BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+fkbid+"' and BM='"+FKZBMC+"'";	 
												 }else{
													 updateSql="update  BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+fkbid+"' and ZBMC='"+FKZBMC+"'";
													 }
												 if(PAYMENT_UNIT.indexOf("有限合伙")!=-1||zbmc.equals("本年工资")||zbmc.equals("以前年度工资")||zbmc.equals("本年年终奖")||zbmc.equals("以前年度年终奖")||zbmc.equals("奖金及补贴")||zbmc.equals("养老保险")||zbmc.equals("医疗保险")||zbmc.equals("失业保险")||zbmc.equals("工伤保险")||zbmc.equals("工伤保险")||zbmc.equals("生育保险")||zbmc.equals("其他社保")||zbmc.equals("住房公积金")){
									  				 
									  			 }else{ 
												 //System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob_updateSql:"+updateSql); 
											     DBSql.update(updateSql);
//												 String jtbid=DBSql.getString("select bindid from  BO_EU_JTTB_M where SSJT='"+SK_UNIFIED_CD+"' and SSYF='"+SSYF+"'  ");
//												 DBSql.update("update  BO_EU_JTTB_Z  set  "+YF+"='"+YF+"+"+DETAILED_AMOUNT+"'   where bindid='"+jtbid+"' and ZBMC='"+FKZBMC+"'");
									  			 }
										 
										 }else{
											 String  zb=DBSql.getString("select count(*) from  BO_EU_TBMBMX  where  ZBMC='"+zbmc+"' and BM like '2.%'"); 
											 String  updateSql="";
											 if(!zb.equals("0")){
												 
										       updateSql="update   BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+" where ZBMC='"+zbmc+"' and bindid='"+bindid+"' and  BM like '"+bm+"'";
											 }else{
											   updateSql="update   BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+" where ZBMC='"+zbmc+"' and bindid='"+bindid+"'";
											 }
											 //System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob_updateSql:"+updateSql); 
											 if(PAYMENT_UNIT.indexOf("有限合伙")!=-1||zbmc.equals("本年工资")||zbmc.equals("以前年度工资")||zbmc.equals("本年年终奖")||zbmc.equals("以前年度年终奖")||zbmc.equals("奖金及补贴")||zbmc.equals("养老保险")||zbmc.equals("医疗保险")||zbmc.equals("失业保险")||zbmc.equals("工伤保险")||zbmc.equals("工伤保险")||zbmc.equals("生育保险")||zbmc.equals("其他社保")||zbmc.equals("住房公积金")){
								  				 
								  			 }else{
											 DBSql.update(updateSql);
								  			 }
										 }
									 }
								}
							  
								
							}
					 
					 
					 }
							    
							    //System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:"+"收款业务线回写补偿结束"); 

		    
				    
		    }
		    

		public static void YSyg( String  SSYF,String SSJT) throws JobExecutionException   {
			
		    List<RowMap> dataList=null;
					 //System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:"+"员工业务线回写补偿开始"); 
				 
						   //员工业务线回写补偿
						    String Yg="select  * from  BO_EU_APMGT_YGM  where  YWX is not null and bindid in (SELECT ID from  WFC_PROCESS where  CONTROLSTATE='end') and TO_CHAR(PAYMENT_DATE, 'YYYY-MM') = '"+SSYF+"' and  SSJT='"+SSJT+"' ORDER BY PAYMENT_DATE DESC ";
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
						    //付款
						    String PAYMENT_UNIT=boFkbhxM.getString("PAYMENT_UNIT");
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
						    
						    //System.out.println("BO_EU_APMGT_YGPD_BINDID:"+BINDID); 
						    String  bindid=DBSql.getString("select  bindid from  BO_EU_YS_YWXTB_M where TBZX='"+YWX+"'  and isend='1'   ORDER BY UPDATEDATE DESC ");
							String sql="SELECT * from  BO_EU_APMGT_YGPD   WHERE BINDID ='"+BINDID+"' ";
						    List<RowMap> dataList1 = DBSql.getMaps(sql);
						    String  YF=baseUtil.GetMounthP(SSYF);
						    if  (dataList1 != null && dataList1.size() > 0) {
								 for (RowMap rowMap1 : dataList1) {
									 //明细金额
									 String DETAILED_AMOUNT=rowMap1.getString("DETAILED_AMOUNT");
									 //指标名称
									 String zbmc=rowMap1.getString("BUSINESS_TYPE");
									 //System.out.println("BUSINESS_TYPE:"+zbmc);
									 
									 if(zbmc.equals("商品销售收入")||zbmc.equals("提供服务收入")||zbmc.equals("提供租赁服务收入")||zbmc.equals("出行服务预存收")||zbmc.equals("代订机票收入")||zbmc.equals("代订火车票收入")||zbmc.equals("代订住宿收入")||zbmc.equals("代订用车收入")||zbmc.equals("代订服务收入")){
										zbmc="经营性净到款V5";
										 
									 }
									 if(zbmc.equals("资本金")||zbmc.equals("资本溢价")){
										 zbmc="战略项目净到款V5";
									 }
									 if(zbmc.equals("调整费用款")){
										 zbmc="调整费用";
									 }
									 //内部结算款   内部借款
									 if(zbmc.equals("内部结算款")||zbmc.equals("内部借款")){
										 
										 String SKZBMC="";
										 if(PAYEE_PK.equals("91460000MA5TX4AK06")||PAYEE_PK.equals("91110105335497258Y")||PAYMENT_UNIT_PK.equals("91460000MA5TX4AK06")){
										 if(zbmc.equals("内部结算款")){
											 SKZBMC="内部结算到款";
										 }else{
											 SKZBMC="内部利息收入";
										 }
										 } 
										 String FKZBMC="";
										 if(zbmc.equals("内部结算款")){
											 SKZBMC="内部结算到款";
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
										 
										 
										 String  SK_UNIFIED_CD=SDK.getRuleAPI().executeAtScript("@sqlValue(select id from ORGDEPARTMENT where  DEPARTMENTNAME=(select   JTNM  from  BO_TJ_TJFRDW_DA  where UNIFIED_CD='"+PAYEE_PK+"'  and JTNM is not null  and  CLOSED='0' GROUP BY JTNM))");
										 String  FK_UNIFIED_CD=SDK.getRuleAPI().executeAtScript("@sqlValue(select id from ORGDEPARTMENT where  DEPARTMENTNAME=(select JTNM  from  BO_TJ_TJFRDW_DA  where UNIFIED_CD='"+PAYMENT_UNIT_PK+"'  and JTNM is not null  and  CLOSED='0' GROUP BY JTNM) )");
									    
										String  sk_ywx="";     if(zbmc.equals("其他收入款")){zbmc="其他收入";}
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
											 if(PAYMENT_UNIT.indexOf("有限合伙")!=-1||zbmc.equals("本年工资")||zbmc.equals("以前年度工资")||zbmc.equals("本年年终奖")||zbmc.equals("以前年度年终奖")||zbmc.equals("奖金及补贴")||zbmc.equals("养老保险")||zbmc.equals("医疗保险")||zbmc.equals("失业保险")||zbmc.equals("工伤保险")||zbmc.equals("工伤保险")||zbmc.equals("生育保险")||zbmc.equals("其他社保")||zbmc.equals("住房公积金")){
								  				 
								  			 }else{
											 if(zbmc.equals("内部借款")){
												 //System.out.println("Open Declaration com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob_内部借款:"+"update  BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+skbid+"' and BM='"+SKZBMC+"'");
											     DBSql.update("update  BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+skbid+"' and BM='"+SKZBMC+"'");	 
												 }else{
												 DBSql.update("update  BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+skbid+"' and ZBMC='"+SKZBMC+"'");
												 }
											 try {
												baseUtil.saveAfterZXHX(skbid,"BO_EU_YS_YWXTB_Z");
											} catch (Exception e) {
												// TODO Auto-generated catch block
												//System.out.println("SumYwxProcessPassJob_Exception:"+e.getMessage());
											} 
											 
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
											 
											 if(PAYMENT_UNIT.indexOf("有限合伙")!=-1||zbmc.equals("本年工资")||zbmc.equals("以前年度工资")||zbmc.equals("本年年终奖")||zbmc.equals("以前年度年终奖")||zbmc.equals("奖金及补贴")||zbmc.equals("养老保险")||zbmc.equals("医疗保险")||zbmc.equals("失业保险")||zbmc.equals("工伤保险")||zbmc.equals("工伤保险")||zbmc.equals("生育保险")||zbmc.equals("其他社保")||zbmc.equals("住房公积金")){
								  				 
								  			 }else{
											 if(zbmc.equals("内部借款")){
											     DBSql.update("update  BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+fkbid+"' and BM='"+FKZBMC+"'");	 
												 
											     //System.out.println("内部借款:"+"update  BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+fkbid+"' and BM='"+FKZBMC+"'"); 
											 }else{
												 DBSql.update("update  BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+fkbid+"' and ZBMC='"+FKZBMC+"'");
												 //System.out.println("非内部借款:"+"update  BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+fkbid+"' and ZBMC='"+FKZBMC+"'"); 
												 }
								  			 }
									 
									 }else{
										 
										 String  zb=DBSql.getString("select count(*) from  BO_EU_TBMBMX  where  ZBMC='"+zbmc+"' and BM like '2.%'"); 
										 //System.out.println("zb:"+"select count(*) from  BO_EU_TBMBMX  where  ZBMC='"+zbmc+"' and BM like '2.%'"); 

										 
										 String  updateSql="";
										 if(!zb.equals("0")){
											 
									       updateSql="update   BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+" where ZBMC='"+zbmc+"' and bindid='"+bindid+"' and  BM like '"+bm+"'";
										 }else{
										   updateSql="update   BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+" where ZBMC='"+zbmc+"' and bindid='"+bindid+"'";
										 }
								     //System.out.println("updateSql:"+updateSql); 
								     if(PAYMENT_UNIT.indexOf("有限合伙")!=-1||zbmc.equals("本年工资")||zbmc.equals("以前年度工资")||zbmc.equals("本年年终奖")||zbmc.equals("以前年度年终奖")||zbmc.equals("奖金及补贴")||zbmc.equals("养老保险")||zbmc.equals("医疗保险")||zbmc.equals("失业保险")||zbmc.equals("工伤保险")||zbmc.equals("工伤保险")||zbmc.equals("生育保险")||zbmc.equals("其他社保")||zbmc.equals("住房公积金")){
						  				 
						  			 }else{
									 DBSql.update(updateSql);
						  			 }
								 }
							}
						   
						    }	
						}
				 
				 
				 }
						    
						    //System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:"+"员工业务线回写补偿结束"); 

		    
				    
		    }
		public static void YSyy( String  SSYF,String SSJTSS) throws Exception   {
			
			//System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:"+"经营结算回写补偿开始");
			List<RowMap> dataList=null;
			
			//经营结算流入回写补偿
			String Yg="select  * from  BO_TJ_FTJS_M  where   bindid in (SELECT ID from  WFC_PROCESS where  CONTROLSTATE='end') and TO_CHAR(UPDATEDATE, 'YYYY-MM') = '"+SSYF+"' and  JRYWX in (select YWX from  BO_EU_YWXWH where SSJT='"+SSJTSS+"')" ;
			dataList = DBSql.getMaps(Yg);
			String  YF=baseUtil.GetMounthP(SSYF);
			String PAYMENT_UNIT="";
			//准备经营结算回写执行数
			if  (dataList != null && dataList.size() > 0) {
				for (RowMap rowMap : dataList) {
					String processInstId=rowMap.getString("BINDID");
					//遍历付款
					BO  boFkbhxM = SDK.getBOAPI().getByProcess("BO_TJ_FTJS_M", processInstId);
					//业务线
					String YWX=boFkbhxM.getString("JRYWX");
					 PAYMENT_UNIT=boFkbhxM.getString("JRFBM");
					//结算金额合计
					String JSJEHJ=boFkbhxM.getString("JSJEHJ");
					String zf="+";
					 String  updateSql="";
					 String  bindid=DBSql.getString("select bindid from  (select  bindid from  BO_EU_YS_YWXTB_M where TBZX='"+YWX+"'  and isend='1'  ORDER BY UPDATEDATE DESC) WHERE  ROWNUM = 1 ");
					 if(!bindid.isEmpty()){
					 //System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob_YWX:"+YWX); 
					 updateSql="update   BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+"-"+JSJEHJ+" where ZBMC='调整费用' and bindid='"+bindid+"'";
					 DBSql.update(updateSql);
					 //System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob_updateSql_YSyy:"+updateSql); 
					 
					 }
				}
				
			}
			
			//经营结算流出回写补偿
			String sql="SELECT * from  BO_TJ_FTJS_MX   WHERE  bindid in (SELECT ID from  WFC_PROCESS where  CONTROLSTATE='end') and TO_CHAR(UPDATEDATE, 'YYYY-MM') = '"+SSYF+"' and  JRYWX in (select YWX from  BO_EU_YWXWH where SSJT='"+SSJTSS+"')" ;
			List<RowMap> dataList1 = DBSql.getMaps(sql);
			if  (dataList1 != null && dataList1.size() > 0) {
				for (RowMap rowMap1 : dataList1) {
					//明细金额
					double DETAILED_AMOUNT=Double.parseDouble(rowMap1.getString("JSJE"));
					//结出方业务线
					String JRYWX=rowMap1.getString("JRYWX");
					PAYMENT_UNIT=rowMap1.getString("JCFBM");
					String bindid=DBSql.getString("select bindid from  (select  bindid from  BO_EU_YS_YWXTB_M where TBZX='"+JRYWX+"'  and isend='1'  ORDER BY UPDATEDATE DESC) WHERE  ROWNUM = 1 ");
					if(!bindid.isEmpty()){
						//System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob_JRYWX:"+JRYWX); 
						//指标名称
						String zbmc="调整费用";
						double yf=DBSql.getDouble("select "+YF+" from  BO_EU_YS_YWXTB_Z  where ZBMC='"+zbmc+"' and bindid='"+bindid+"'", YF);
						//System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob_select_1:"+yf); 
						yf=yf+DETAILED_AMOUNT;
						//System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob_select_2:"+yf); 
						
						String updateSql="update   BO_EU_YS_YWXTB_Z  set  "+YF+"="+yf+" where ZBMC='"+zbmc+"' and bindid='"+bindid+"'";;
						//System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob_updateSql:"+updateSql); 
						DBSql.update(updateSql);
						
					}
				}
				
			}	
			//System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:"+"经营结算回写补偿结束"); 
			
			
		  }
		
		
		
		
		
		
		
		public static void YSDGywx(String  SSYF) throws JobExecutionException   {
			
			  
		    List<RowMap> dataList=null;
				   
				   //System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:"+"预算对公业务线回写补偿开始");
				 
				   //对公业务线回写补偿
				    String dDg="select  * from  BO_EU_APMGT_DGM  where  YWX is not null and bindid in (SELECT ID from  WFC_PROCESS where  CONTROLSTATE='end') and TO_CHAR(PAYMENT_DATE, 'YYYY-MM') = '"+SSYF+"'";
				   // String dDg="select  * from  BO_EU_APMGT_DGM  where  DOCUMENT_NUMBER='ZF202502060062' or DOCUMENT_NUMBER='ZF202502210157'";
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
					String sql="SELECT * from  BO_EU_APMGT_DGPD   WHERE BINDID ='"+BINDID+"' ";
				    List<RowMap> dataList1 = DBSql.getMaps(sql);
				    //System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YSDGywx_bindid:"+bindid);
				    //System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YSDGywx_YWX:"+YWX);
				    //收款单位
				    String PAYEE_PK=boFkbhxM.getString("PAYEE_PK");
				    //付款单位
				    String PAYMENT_UNIT_PK=boFkbhxM.getString("PAYMENT_UNIT_PK");
				    //付款
//				    String PAYMENT_UNIT_PK=boFkbhxM.getString("PAYMENT_UNIT_PK");
				    String  YF=baseUtil.GetMounthP(SSYF);
				    
				    
				    
				    if  (dataList1 != null && dataList1.size() > 0) {
						 for (RowMap rowMap1 : dataList1) {
							 
							 //明细金额
							 String DETAILED_AMOUNT=rowMap1.getString("DETAILED_AMOUNT");
							 
							 
							 String  SK_UNIFIED_CD=SDK.getRuleAPI().executeAtScript("@sqlValue(select id from ORGDEPARTMENT where  DEPARTMENTNAME=(select   JTNM  from  BO_TJ_TJFRDW_DA  where UNIFIED_CD='"+PAYEE_PK+"'  and JTNM is not null  and  CLOSED='0' GROUP BY JTNM) )");
							// String  FK_UNIFIED_CD=SDK.getRuleAPI().executeAtScript("@sqlValue(select id from ORGDEPARTMENT where  DEPARTMENTNAME=(select JTNM  from  BO_TJ_TJFRDW_DA  where UNIFIED_CD='"+PAYMENT_UNIT_PK+"'  and JTNM is not null  and  CLOSED='0' GROUP BY JTNM) )");
						     
							 
							 //指标名称
							 String zbmc=rowMap1.getString("BUSINESS_TYPE");
							 if(zbmc.equals("其他收入款")){
								 zbmc="其他收入";
							 }
							 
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
									 SKZBMC="内部结算到款";
									 FKZBMC="内部结算支出";
								 }
								 }
								 if(zbmc.equals("内部利息收支")){
									 SKZBMC="内部利息收入";
									 FKZBMC="内部利息支出";
								 }
								 if(zbmc.equals("内部借款")){
									 SKZBMC="";
									 FKZBMC="";
								 }
								 
								String  sk_ywx="";     if(zbmc.equals("其他收入款")){zbmc="其他收入";}
								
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
									
									 //System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YSDGywx_YWX:"+"select bindid from  (select  bindid from  BO_EU_YS_YWXTB_M where TBZX='"+sk_ywx+"'    ORDER BY UPDATEDATE DESC) WHERE  ROWNUM = 1");
									 //System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YSDGywx_skbid:"+skbid);
									 String updateSqlSK="";
									 if(zbmc.equals("内部借款")){
										 updateSqlSK="update  BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+skbid+"' and BM='"+SKZBMC+"'";	 
										 }else{
										 updateSqlSK="update  BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+skbid+"' and ZBMC='"+SKZBMC+"'";
										 }
									 DBSql.update(updateSqlSK);
									 //System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YSDGywx_updateSqlSK:"+updateSqlSK);
									 
									 
									 //天九总部
//									 if(FK_UNIFIED_CD.equals("d07454c6-2f05-4e53-ba3b-9f7f88e25d2e")){
//										 fk_ywx="财务管理中心";
//									 }else if(FK_UNIFIED_CD.equals("716ce3c2-a37c-432d-8de6-872220aed5da")){
//										 fk_ywx="康老板集团事务";
//									 }else if(FK_UNIFIED_CD.equals("3c53bcc2-4821-44bb-8573-8e637dbad404")){
//										 fk_ywx="康旅集团事务";
//									 }else if(FK_UNIFIED_CD.equals("e8a64bb4-4922-4016-92cc-87aa51f4e554")){
//										 fk_ywx="锦上集团事务";
//									 }else if(FK_UNIFIED_CD.equals("0f4276d2-c490-4fd0-9146-f3b0311fc98e")){
//										 fk_ywx="数科集团事务";
//									 }else if(FK_UNIFIED_CD.equals("bee10ab8-80c2-41d1-b1de-e2f2fdfbfebb")){
//										 fk_ywx="通航集团事务";
//									 }
									 String updateSqlFK="";
									 String fkbid=DBSql.getString("select bindid from  (select  bindid from  BO_EU_YS_YWXTB_M where TBZX='"+YWX+"'    ORDER BY UPDATEDATE DESC) WHERE  ROWNUM = 1");
									
									 //System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YSDGywx_YWX:"+"select bindid from  (select  bindid from  BO_EU_YS_YWXTB_M where TBZX='"+YWX+"'    ORDER BY UPDATEDATE DESC) WHERE  ROWNUM = 1");
									 //System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YSDGywx_fkbid:"+fkbid);
									 if(zbmc.equals("内部借款")){
										 updateSqlFK="update  BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+fkbid+"' and BM='"+FKZBMC+"'";	 
									 }else {
										 updateSqlFK="update  BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+fkbid+"' and ZBMC='"+FKZBMC+"'";
									 }
									 DBSql.update(updateSqlFK);
//									 String jtbid=DBSql.getString("select bindid from  BO_EU_JTTB_M where SSJT='"+SK_UNIFIED_CD+"' and SSYF='"+SSYF+"'  ");
//									 DBSql.update("update  BO_EU_JTTB_Z  set  "+YF+"='"+YF+"+"+DETAILED_AMOUNT+"'   where bindid='"+jtbid+"' and ZBMC='"+FKZBMC+"'");
									 //System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YSDGywx_updateSqlFK:"+updateSqlFK);
									 
							 
							 }else{
								 
								 
							 String  zb=DBSql.getString("select count(*) from  BO_EU_TBMBMX  where  ZBMC='"+zbmc+"' and BM like '2.%'"); 
							 String  updateSql="";
							 if(!zb.equals("0")){
								 
						       updateSql="update   BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+" where ZBMC='"+zbmc+"' and bindid='"+bindid+"' and  BM like '"+bm+"'";
							 }else{
							   updateSql="update   BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+" where ZBMC='"+zbmc+"' and bindid='"+bindid+"'";
							 }
							 //System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YSDGywx_updateSql:"+updateSql);
							 DBSql.update(updateSql);
							 
						
							
							 }
						 }
					}
				    
					
		
		    }
				    
		    }

					 //System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:"+"对公业务线汇总计算回写补偿开始"); 
//						String sql="select  bindid from  BO_EU_TJJTYS_HZ_M where  isend='1'  ";
//					    List<RowMap> dataList1 = DBSql.getMaps(sql);
//					    
//					    if  (dataList1 != null && dataList1.size() > 0) {
//					    	 for (RowMap rowMap1 : dataList1) {
//					    	 String fkbid=rowMap1.getString("bindid");
//					          try {
//								baseUtil.saveAfterZXHX(fkbid,"BO_EU_YS_YWXTB_Z");
//							} catch (Exception e) {
//								// TODO Auto-generated catch block
//								e.printStackTrace();
//							}
//					            }
//					          }
					    //System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:"+"对公业务线汇总计算回写补偿结束"); 
		  }	
		
		
		
	public static void YSDGywxOld(String  SSYF) throws JobExecutionException   {
			
			
			List<RowMap> dataList=null;
			
			//System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:"+"预算旧对公业务线回写补偿开始");
			
			//对公业务线回写补偿
			String dDg="select  * from  BO_TJ_YC_FKBX_M  where  YWX is not null and bindid in (SELECT ID from  WFC_PROCESS where  CONTROLSTATE='end') and TO_CHAR(ZFRQ, 'YYYY-MM') = '"+SSYF+"'";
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
					//System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YSDGywx_bindid:"+bindid);
					//System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YSDGywx_YWX:"+YWX);
					//收款
					String PAYEE_PK=boFkbhxM.getString("PAYEE_PK");
					String PAYMENT_UNIT_PK=boFkbhxM.getString("PAYMENT_UNIT_PK");
					//付款
//				    String PAYMENT_UNIT_PK=boFkbhxM.getString("PAYMENT_UNIT_PK");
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
									SKZBMC="内部结算到款";
									FKZBMC="内部结算支出";
								}
								 }	
								if(zbmc.equals("内部利息收支")){
									SKZBMC="内部利息收入";
									FKZBMC="内部利息支出";
								}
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
								
								//System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YSDGywx_YWX:"+"select bindid from  (select  bindid from  BO_EU_YS_YWXTB_M where TBZX='"+sk_ywx+"'    ORDER BY UPDATEDATE DESC) WHERE  ROWNUM = 1");
								//System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YSDGywx_skbid:"+skbid);
								String updateSqlSK="";
								if(zbmc.equals("内部借款")){
									updateSqlSK="update  BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+skbid+"' and BM='"+SKZBMC+"'";	 
								}else{
									updateSqlSK="update  BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+skbid+"' and ZBMC='"+SKZBMC+"'";
								}
								DBSql.update(updateSqlSK);
								//System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YSDGywx_updateSqlSK:"+updateSqlSK);
								
								
								//天九总部
//									 if(FK_UNIFIED_CD.equals("d07454c6-2f05-4e53-ba3b-9f7f88e25d2e")){
//										 fk_ywx="财务管理中心";
//									 }else if(FK_UNIFIED_CD.equals("716ce3c2-a37c-432d-8de6-872220aed5da")){
//										 fk_ywx="康老板集团事务";
//									 }else if(FK_UNIFIED_CD.equals("3c53bcc2-4821-44bb-8573-8e637dbad404")){
//										 fk_ywx="康旅集团事务";
//									 }else if(FK_UNIFIED_CD.equals("e8a64bb4-4922-4016-92cc-87aa51f4e554")){
//										 fk_ywx="锦上集团事务";
//									 }else if(FK_UNIFIED_CD.equals("0f4276d2-c490-4fd0-9146-f3b0311fc98e")){
//										 fk_ywx="数科集团事务";
//									 }else if(FK_UNIFIED_CD.equals("bee10ab8-80c2-41d1-b1de-e2f2fdfbfebb")){
//										 fk_ywx="通航集团事务";
//									 }
								String updateSqlFK="";
								String fkbid=DBSql.getString("select bindid from  (select  bindid from  BO_EU_YS_YWXTB_M where TBZX='"+YWX+"'    ORDER BY UPDATEDATE DESC) WHERE  ROWNUM = 1");
								
								//System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YSDGywx_YWX:"+"select bindid from  (select  bindid from  BO_EU_YS_YWXTB_M where TBZX='"+YWX+"'    ORDER BY UPDATEDATE DESC) WHERE  ROWNUM = 1");
								//System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YSDGywx_fkbid:"+fkbid);
								if(zbmc.equals("内部借款")){
									updateSqlFK="update  BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+fkbid+"' and BM='"+FKZBMC+"'";	 
								}else {
									updateSqlFK="update  BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+fkbid+"' and ZBMC='"+FKZBMC+"'";
								}
								DBSql.update(updateSqlFK);
//									 String jtbid=DBSql.getString("select bindid from  BO_EU_JTTB_M where SSJT='"+SK_UNIFIED_CD+"' and SSYF='"+SSYF+"'  ");
//									 DBSql.update("update  BO_EU_JTTB_Z  set  "+YF+"='"+YF+"+"+DETAILED_AMOUNT+"'   where bindid='"+jtbid+"' and ZBMC='"+FKZBMC+"'");
								//System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YSDGywx_updateSqlFK:"+updateSqlFK);
								
								
							}else{
								
								
								String  zb=DBSql.getString("select count(*) from  BO_EU_TBMBMX  where  ZBMC='"+zbmc+"' and BM like '2.%'"); 
								String  updateSql="";
								if(!zb.equals("0")){
									
									updateSql="update   BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+" where ZBMC='"+zbmc+"' and bindid='"+bindid+"' and  BM like '"+bm+"'";
								}else{
									updateSql="update   BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+" where ZBMC='"+zbmc+"' and bindid='"+bindid+"'";
								}
								//System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YSDGywx_updateSql:"+updateSql);
								DBSql.update(updateSql);
								
								
							}
						}
					}
					
					
					
				}
				
			}
			
			//System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:"+"对公业务线汇总计算回写补偿开始"); 
//			String sql="select  bindid from  BO_EU_TJJTYS_HZ_M where  isend='1'  ";
//			List<RowMap> dataList1 = DBSql.getMaps(sql);
//			
//			if  (dataList1 != null && dataList1.size() > 0) {
//				for (RowMap rowMap1 : dataList1) {
//					String fkbid=rowMap1.getString("bindid");
//					try {
//						baseUtil.saveAfterZXHX(fkbid,"BO_EU_YS_YWXTB_Z");
//					} catch (Exception e) {
//						// TODO Auto-generated catch block
//						e.printStackTrace();
//					}
//				}
//			}
			//System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:"+"旧对公业务线汇总计算回写补偿结束"); 
		}	
		
	public static void YsSK( String  SSYF) throws JobExecutionException   {
		
		
	    List<RowMap> dataList=null;
				    //System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:"+"收款业务线回写补偿开始"); 
					    
					    
					    

						   //收款业务线回写补偿
						    String SK="select * from  (select  * from  BO_TJ_YC_SKYS_M  where  YWX is not null and bindid in (SELECT ID from  WFC_PROCESS where  CONTROLSTATE='end') and TO_CHAR(UPDATEDATE, 'YYYY-MM') = '"+SSYF+"' ORDER BY UPDATEDATE DESC) ";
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
						    String  YF=baseUtil.GetMounthP(SSYF);
						    if  (dataList1 != null && dataList1.size() > 0) {
								 for (RowMap rowMap1 : dataList1) {
									 String BUSINESS_TYPE_PK=rowMap1.getString("XJLMXXM_PK");
									 //明细金额
									 String DETAILED_AMOUNT=rowMap1.getString("SKJE");
									 //指标名称
									 String zbmc=rowMap1.getString("XJLMXXM");
									 
									 //System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YsSK_XJLMXXM:"+zbmc); 

									 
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
											 SKZBMC="内部结算到款";
											 FKZBMC="内部结算支出";
										 }
										 } 
										 if(zbmc.equals("内部利息收支")){
											 SKZBMC="内部利息收入";
											 FKZBMC="内部利息支出";
										 }
										 if(zbmc.equals("内部借款")){
											 SKZBMC="2.1.5.1";
											 FKZBMC="2.2.4.1";
										 }
									
										 //System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YsSK_SKZBMC:"+SKZBMC); 
										 //System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YsSK_FKZBMC:"+FKZBMC); 
										 //System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YsSK_PAYEE_PK:"+PAYEE_PK); 
										 //System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YsSK_PAYMENT_UNIT_PK:"+PAYMENT_UNIT_PK); 
										 
										 String  SK_UNIFIED_CD=SDK.getRuleAPI().executeAtScript("@sqlValue(select id from ORGDEPARTMENT where  DEPARTMENTNAME=(select   JTNM  from  BO_TJ_TJFRDW_DA  where UNIFIED_CD='"+PAYEE_PK+"'  and JTNM is not null  and  CLOSED='0' GROUP BY JTNM) )");
										 String  FK_UNIFIED_CD=SDK.getRuleAPI().executeAtScript("@sqlValue(select id from ORGDEPARTMENT where  DEPARTMENTNAME=(select JTNM  from  BO_TJ_TJFRDW_DA  where UNIFIED_CD='"+PAYMENT_UNIT_PK+"'  and JTNM is not null  and  CLOSED='0' GROUP BY JTNM) )");
									    
//										String  sk_ywx="";     if(zbmc.equals("其他收入款")){zbmc="其他收入";}
										 String  fk_ywx="";
										
											 //天九总部
//											 if(SK_UNIFIED_CD.equals("d07454c6-2f05-4e53-ba3b-9f7f88e25d2e")){
//												 sk_ywx="财务管理中心";
//											 }else if(SK_UNIFIED_CD.equals("716ce3c2-a37c-432d-8de6-872220aed5da")){
//												 sk_ywx="康老板集团事务";
//											 }else if(SK_UNIFIED_CD.equals("3c53bcc2-4821-44bb-8573-8e637dbad404")){
//												 sk_ywx="康旅集团事务";
//											 }else if(SK_UNIFIED_CD.equals("e8a64bb4-4922-4016-92cc-87aa51f4e554")){
//												 sk_ywx="锦上集团事务";
//											 }else if(SK_UNIFIED_CD.equals("0f4276d2-c490-4fd0-9146-f3b0311fc98e")){
//												 sk_ywx="数科集团事务";
//											 }
//											 //System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YsSK_sk_ywx:"+sk_ywx); 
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
												//System.out.println("SumYwxProcessPassJob_Exception:"+e.getMessage());
											 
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
											
											 //System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob_zbmc:"+zbmc); 
                                             String  updateSql="";
											 if(zbmc.equals("内部借款")){
												 updateSql="update  BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+fkbid+"' and BM='"+FKZBMC+"'";	 
											 }else{
												 updateSql="update  BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+fkbid+"' and ZBMC='"+FKZBMC+"'";
												 }
											 
											 //System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob_updateSql:"+updateSql); 
										     DBSql.update(updateSql);
//											 String jtbid=DBSql.getString("select bindid from  BO_EU_JTTB_M where SSJT='"+SK_UNIFIED_CD+"' and SSYF='"+SSYF+"'  ");
//											 DBSql.update("update  BO_EU_JTTB_Z  set  "+YF+"='"+YF+"+"+DETAILED_AMOUNT+"'   where bindid='"+jtbid+"' and ZBMC='"+FKZBMC+"'");
											 try {
												baseUtil.saveAfterZXHX(fkbid,"BO_EU_YS_YWXTB_Z");
											} catch (Exception e) {
												// TODO Auto-generated catch block
												//System.out.println("SumYwxProcessPassJob_Exception:"+e.getMessage());
											} 
											
									 
									 }else{
										 String  zb=DBSql.getString("select count(*) from  BO_EU_TBMBMX  where  ZBMC='"+zbmc+"' and BM like '2.%'"); 
										 String  updateSql="";
										 if(!zb.equals("0")){
											 
									       updateSql="update   BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+" where ZBMC='"+zbmc+"' and bindid='"+bindid+"' and  BM like '"+bm+"'";
										 }else{
										   updateSql="update   BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+" where ZBMC='"+zbmc+"' and bindid='"+bindid+"'";
										 }
										 //System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob_updateSql:"+updateSql); 
									     DBSql.update(updateSql);
									   try {
											baseUtil.saveAfterZXHX(bindid,"BO_EU_YS_YWXTB_Z");
										} catch (Exception e) {
											// TODO Auto-generated catch block
											//System.out.println("SumYwxProcessPassJob_Exception:"+e.getMessage());
											
											
										} 
									 }
								 }
							}
						  
							
						}
				 
				 
				 }
						    
						    //System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:"+"收款业务线回写补偿结束"); 

	    
			    
	    }
	
	public static void YSyg( String  SSYF) throws JobExecutionException   {
		
	    List<RowMap> dataList=null;
				 //System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:"+"员工业务线回写补偿开始"); 
			 
					   //员工业务线回写补偿
					    String Yg="select  * from  BO_EU_APMGT_YGM  where  YWX is not null and bindid in (SELECT ID from  WFC_PROCESS where  CONTROLSTATE='end') and TO_CHAR(PAYMENT_DATE, 'YYYY-MM') = '"+SSYF+"' ORDER BY PAYMENT_DATE DESC ";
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
					    
					    //System.out.println("BO_EU_APMGT_YGPD_BINDID:"+BINDID); 
					    String  bindid=DBSql.getString("select  bindid from  BO_EU_YS_YWXTB_M where TBZX='"+YWX+"'  and isend='1'   ORDER BY UPDATEDATE DESC ");
						String sql="SELECT * from  BO_EU_APMGT_YGPD   WHERE BINDID ='"+BINDID+"' ";
					    List<RowMap> dataList1 = DBSql.getMaps(sql);
					    String  YF=baseUtil.GetMounthP(SSYF);
					    if  (dataList1 != null && dataList1.size() > 0) {
							 for (RowMap rowMap1 : dataList1) {
								 //明细金额
								 String DETAILED_AMOUNT=rowMap1.getString("DETAILED_AMOUNT");
								 //指标名称
								 String zbmc=rowMap1.getString("BUSINESS_TYPE");
								 //System.out.println("BUSINESS_TYPE:"+zbmc);
								 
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
										 SKZBMC="内部结算到款";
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
										 SKZBMC="2.1.5.1";
										 FKZBMC="2.2.4.1";
									 }
									 
									 
									 String  SK_UNIFIED_CD=SDK.getRuleAPI().executeAtScript("@sqlValue(select id from ORGDEPARTMENT where  DEPARTMENTNAME=(select   JTNM  from  BO_TJ_TJFRDW_DA  where UNIFIED_CD='"+PAYEE_PK+"'  and JTNM is not null  and  CLOSED='0' GROUP BY JTNM))");
									 String  FK_UNIFIED_CD=SDK.getRuleAPI().executeAtScript("@sqlValue(select id from ORGDEPARTMENT where  DEPARTMENTNAME=(select JTNM  from  BO_TJ_TJFRDW_DA  where UNIFIED_CD='"+PAYMENT_UNIT_PK+"'  and JTNM is not null  and  CLOSED='0' GROUP BY JTNM) )");
								    
									String  sk_ywx="";     if(zbmc.equals("其他收入款")){zbmc="其他收入";}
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
											 //System.out.println("Open Declaration com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob_内部借款:"+"update  BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+skbid+"' and BM='"+SKZBMC+"'");
										     DBSql.update("update  BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+skbid+"' and BM='"+SKZBMC+"'");	 
											 }else{
											 DBSql.update("update  BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+skbid+"' and ZBMC='"+SKZBMC+"'");
											 }
										 try {
											baseUtil.saveAfterZXHX(skbid,"BO_EU_YS_YWXTB_Z");
										} catch (Exception e) {
											// TODO Auto-generated catch block
											//System.out.println("SumYwxProcessPassJob_Exception:"+e.getMessage());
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
											 
										     //System.out.println("内部借款:"+"update  BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+fkbid+"' and BM='"+FKZBMC+"'"); 
										 }else{
											 DBSql.update("update  BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+fkbid+"' and ZBMC='"+FKZBMC+"'");
											 //System.out.println("非内部借款:"+"update  BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+fkbid+"' and ZBMC='"+FKZBMC+"'"); 
											 }
										 try {
											baseUtil.saveAfterZXHX(fkbid,"BO_EU_YS_YWXTB_Z");
										} catch (Exception e) {
											// TODO Auto-generated catch block
											//System.out.println("SumYwxProcessPassJob_Exception:"+e.getMessage());
										} 
										
								 
								 }else{
									 
									 String  zb=DBSql.getString("select count(*) from  BO_EU_TBMBMX  where  ZBMC='"+zbmc+"' and BM like '2.%'"); 
									 //System.out.println("zb:"+"select count(*) from  BO_EU_TBMBMX  where  ZBMC='"+zbmc+"' and BM like '2.%'"); 

									 
									 String  updateSql="";
									 if(!zb.equals("0")){
										 
								       updateSql="update   BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+" where ZBMC='"+zbmc+"' and bindid='"+bindid+"' and  BM like '"+bm+"'";
									 }else{
									   updateSql="update   BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+" where ZBMC='"+zbmc+"' and bindid='"+bindid+"'";
									 }
							     //System.out.println("updateSql:"+updateSql); 
								 DBSql.update(updateSql);
								  try {
										baseUtil.saveAfterZXHX(bindid,"BO_EU_YS_YWXTB_Z");
									} catch (Exception e) {
										// TODO Auto-generated catch block
										//System.out.println("SumYwxProcessPassJob_Exception:"+e.getMessage());
									} 
							 }
						}
					   
					    }	
					}
			 
			 
			 }
					    
					    //System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:"+"员工业务线回写补偿结束"); 

	    
			    
	    }
	public static void YSyy( String  SSYF) throws Exception   {
		
		//System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:"+"经营结算回写补偿开始");
		List<RowMap> dataList=null;
		
		//经营结算回写补偿
		String Yg="select  * from  BO_TJ_FTJS_M  where  JRYWX is not null and bindid in (SELECT ID from  WFC_PROCESS where  CONTROLSTATE='end') and TO_CHAR(UPDATEDATE, 'YYYY-MM') = '"+SSYF+"'" ;
		dataList = DBSql.getMaps(Yg);
		
		//准备经营结算回写执行数
		if  (dataList != null && dataList.size() > 0) {
			for (RowMap rowMap : dataList) {
				String processInstId=rowMap.getString("BINDID");
				//遍历付款
				BO  boFkbhxM = SDK.getBOAPI().getByProcess("BO_TJ_FTJS_M", processInstId);
				//业务线
				String YWX=boFkbhxM.getString("JRYWX");
				//结算金额合计
				String JSJEHJ=boFkbhxM.getString("JSJEHJ");
				String zf="+";
				 String  updateSql="";
				 String  YF=baseUtil.GetMounthP(SSYF);
				 String  bindid=DBSql.getString("select bindid from  (select  bindid from  BO_EU_YS_YWXTB_M where TBZX='"+YWX+"'  and isend='1'  ORDER BY UPDATEDATE DESC) WHERE  ROWNUM = 1 ");
				 if(!bindid.isEmpty()){
				 //System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob_YWX:"+YWX); 
				 updateSql="update   BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+"-"+JSJEHJ+" where ZBMC='调整费用' and bindid='"+bindid+"'";
				 DBSql.update(updateSql);
				 //System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob_updateSql_YSyy:"+updateSql); 
				 baseUtil.saveAfterZXHX(bindid,"BO_EU_YS_YWXTB_Z");
				 }
				String  BINDID =processInstId;
				String sql="SELECT * from  BO_TJ_FTJS_MX   WHERE BINDID ='"+BINDID+"'  ";
				List<RowMap> dataList1 = DBSql.getMaps(sql);
				if  (dataList1 != null && dataList1.size() > 0) {
					for (RowMap rowMap1 : dataList1) {
						//明细金额
						String DETAILED_AMOUNT=rowMap1.getString("JSJE");
						//结出方业务线
						String JRYWX=rowMap1.getString("JRYWX");
						  bindid=DBSql.getString("select bindid from  (select  bindid from  BO_EU_YS_YWXTB_M where TBZX='"+JRYWX+"'  and isend='1'  ORDER BY UPDATEDATE DESC) WHERE  ROWNUM = 1 ");
						 if(!bindid.isEmpty()){
							 //System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob_JRYWX:"+JRYWX); 
						  //指标名称
						     String zbmc="调整费用";
							    updateSql="update   BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+" where ZBMC='"+zbmc+"' and bindid='"+bindid+"'";
							   //System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob_updateSql:"+updateSql); 
							    DBSql.update(updateSql);
						   baseUtil.saveAfterZXHX(bindid,"BO_EU_YS_YWXTB_Z");
						 }
					}
					
				}	
			}
			
			
		}
		
		//System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:"+"经营结算回写补偿结束"); 
		
		
	  }
	
	
	
		
		}
		
