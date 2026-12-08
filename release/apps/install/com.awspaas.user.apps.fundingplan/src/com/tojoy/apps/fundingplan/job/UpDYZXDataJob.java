package com.tojoy.apps.fundingplan.job;

import java.time.LocalDate;
import java.util.Calendar;

import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;

import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.bpms.util.DBSql;

public class UpDYZXDataJob implements IJob {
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
		
		
		 //资金计划BINDID
	     String  ONEBINDID="update  BO_EU_NDJY_S  set  DYZX="+Lname+"  where  bindid in ( select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  )";		
	     //资金集团计划BINDID
	     String  TWOBINDID="update  BO_EU_NDJYHZ_JT  set  DYZX="+Lname+"  where  bindid in  (select  bindid  from  BO_EU_1769762790931  where  SSYF='"+result+"' )";
	     
	     //天九集团计划BINDID
	     String  THREEBINDID="update  BO_EU_NDJYHZS_TJJT  set  DYZX="+Lname+"  where  bindid  in (select  bindid  from  BO_EU_NDJYHZM_TJJT  where  SSYF='"+result+"' )";
	    
		DBSql.update(ONEBINDID);
		DBSql.update(TWOBINDID);
		DBSql.update(THREEBINDID);
     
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
	
	
	public static void main(String[] args) {
		//System.out.println(mounthP());
	}
}