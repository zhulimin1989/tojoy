package com.tojoy.apps.fundingplan.job;

import java.time.LocalDate;
import java.util.Calendar;
import java.util.List;

import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;

import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.bpms.util.DBSql;

public class UpToYwxDataJob implements IJob {
	public void execute(JobExecutionContext arg0) throws JobExecutionException {
		
		// 获取当前日期
		LocalDate currentDate = LocalDate.now();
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
    	
		String Lname=mounthP();
		
          //控股总部服务费结算方案
        
        String sqlZBFW="SELECT  *  FROM BO_EU_NDJY_S ";
        List<RowMap> dataListZBFW = DBSql.getMaps(sqlZBFW);
        if  (dataListZBFW != null && dataListZBFW.size() > 0) {
     	   for (RowMap rowMapZBFW : dataListZBFW) {
     		   String BINDID=rowMapZBFW.getString("BINDID");
     		   
    		   DBSql.update("UPDATE BO_EU_NDJY_S  SET JEW = (SELECT  SUM(JEW) FROM BO_EU_NDJY_S  WHERE  BINDID='"+BINDID+"' AND  BM like '2.8.%' ) WHERE BM='2.8' and bindid='"+BINDID+"'");
    		   DBSql.update("UPDATE BO_EU_NDJY_S  SET JEW = (SELECT  SUM(JEW) FROM BO_EU_NDJY_S  WHERE  BINDID='"+BINDID+"' AND  BM in ('2.1','2.2','2.3','2.4','2.9','2.10') ) -  (SELECT  SUM(JEW) FROM BO_EU_NDJYHZS_TJJT  WHERE  BINDID='"+BINDID+"' AND  BM in ('2.5','2.6','2.7','2.8','2.11') )  WHERE BM='2.12' and bindid='"+BINDID+"'");
     	   }
        }
		

     
    }
    
	//需要回写的月份
	public static String mounthP(){
		  
		Calendar cal = Calendar.getInstance();
		int month = cal.get(Calendar.MONTH) ; // Calendar.MONTH返回的值是从0开始计数的，所以需要加1
		//System.out.println(month);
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