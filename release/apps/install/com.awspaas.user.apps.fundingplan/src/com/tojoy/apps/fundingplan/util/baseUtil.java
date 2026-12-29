package com.tojoy.apps.fundingplan.util;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.text.DecimalFormat;
import java.time.LocalDate;
import java.time.YearMonth;
import java.time.format.DateTimeFormatter;
import java.util.Calendar;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.quartz.JobExecutionException;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;

public class baseUtil {
	  public static void main(String[] args) {
		  //System.out.println( convertYearMonthToEnglish("202605"));

	}
	  

		//回写本月执行数
		public static  void  DYZXSum(){
			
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
	    	
			String Lname=DYZXmounthP();
			
			
			 //资金计划BINDID
		     String  ONEBINDID="update  BO_EU_NDJY_S  set  DYZX="+Lname+"  where  bindid in (select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'   )";		
		     //资金集团计划BINDID
		     String  TWOBINDID="update  BO_EU_NDJYHZ_JT  set  DYZX="+Lname+"  where  bindid in  (select  bindid  from  BO_EU_1769762790931  where  SSYF='"+result+"'  )";
		     
		     //天九集团计划BINDID
		     String  THREEBINDID="update  BO_EU_NDJYHZS_TJJT  set  DYZX="+Lname+"  where  bindid  in (select  bindid  from  BO_EU_NDJYHZM_TJJT  where  SSYF='"+result+"' )";
		    
		     
		     //System.out.println("ONEBINDID - com.tojoy.apps.fundingplan.job.UpDYZXDataJob.execute"+ONEBINDID);
		     //System.out.println("TWOBINDID - com.tojoy.apps.fundingplan.job.UpDYZXDataJob.execute"+TWOBINDID);
		     //System.out.println("THREEBINDID - com.tojoy.apps.fundingplan.job.UpDYZXDataJob.execute"+THREEBINDID);
		 
		     
		     
			DBSql.update(ONEBINDID);
			DBSql.update(TWOBINDID);
//			DBSql.update(THREEBINDID);
		  
		}
		
		
		
		
		//需要回写的月份
		public static String DYZXmounthP(){
			  
			Calendar cal = Calendar.getInstance();
			int month = cal.get(Calendar.MONTH) + 1; // Calendar.MONTH从0开始，需要加1
			String  Lname=monthColumn(month);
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
		//回写人力成本及成本费用支出通用执行数	
		public static  void  hxzxsSum(String bindid,String table,String zname){
			
//			//System.out.println("baseUtil.hxzxsSum:bindid_"+bindid+"_table_"+table+"_zname_"+zname);
//			//System.out.println("baseUtil.hxzxsSum_2.8"+"update  "+table+"  set  "+zname+"=(select sum("+zname+") from "+table+"  where BINDID='"+bindid+"' and BM  like '%2.8.%' )   where BM='2.8' and BINDID='"+bindid+"' ");
//			//System.out.println("baseUtil.hxzxsSum_2.12"+"update  "+table+"  set  "+zname+"=(select sum("+zname+") from "+table+"  where BINDID='"+bindid+"' and BM  in ('2.1','2.2','2.3','2.4','2.9','2.10'))-(select sum("+zname+") from "+table+"  where BINDID='"+bindid+"' and BM  in ('2.5','2.6','2.7','2.8','2.11'))   where BM='2.12' and BINDID='"+bindid+"' ");
			
			DBSql.update("update  "+table+"  set  "+zname+"=(select NVL("+zname+",0)*0.3 from "+table+"  where BINDID='"+bindid+"' and BM ='3.1' )   where BM='2.2' and BINDID='"+bindid+"' ");
			DBSql.update("update  "+table+"  set  "+zname+"=(select NVL(sum("+zname+"),0) from "+table+"  where BINDID='"+bindid+"' and BM  in ('2.1','2.2','2.3','2.4','2.9','2.10'))-(select sum("+zname+") from "+table+"  where BINDID='"+bindid+"' and BM  in ('2.5','2.6','2.7','2.8','2.11'))   where BM='2.12' and BINDID='"+bindid+"' ");
			DBSql.update("update  "+table+"  set  "+zname+"=(select NVL(sum("+zname+"),0) from "+table+"  where BINDID='"+bindid+"' and BM  in ('2.12','4.3'))-(select NVL(sum("+zname+"),0) from "+table+"  where BINDID='"+bindid+"' and BM  in ('4.2'))   where BM='4.4' and BINDID='"+bindid+"' ");
			
			
		   
			
		}
		//回写抵消
		public static  void  dxSum(String bindId){
		    	
		        
		        	
		          	String SSYF =  DBSql.getString(" select  SSYF from   BO_EU_YSDXD_M  where bindid='"+bindId+"'  ");
		          	String SSJT =  DBSql.getString(" select  SSJT from   BO_EU_YSDXD_M  where bindid='"+bindId+"'  ");
		          	String YSLX =  DBSql.getString(" select  YSLX from   BO_EU_YSDXD_M  where bindid='"+bindId+"'  ");
		          	String SPDH =  DBSql.getString(" select  SPDH from   BO_EU_YSDXD_M  where bindid='"+bindId+"'  ");
		          	SSYF = (SSYF == null) ? "" : SSYF;
		          	SSJT = (SSJT == null) ? "" : SSJT;
		          	YSLX = (YSLX == null) ? "" : YSLX;
		          	SPDH = (SPDH == null) ? "" : SPDH;
		          	
		            String dictSql = "select * from BO_EU_YSDXD_S where bindid='"+bindId+"'";
		            List<RowMap> dictRowMaps = DBSql.getMaps(dictSql);
		    		// 收款信息
		            if  (dictRowMaps != null && dictRowMaps.size() > 0) {
		            	   for (RowMap boData : dictRowMaps) {
		            		   String BUSINESS_TYPE=boData.getString("YWLX");
		            		   String JE=boData.getString("JE");
		            		   String YF=boData.getString("YF");
		            		 //业务类型二级
		            		   String YSZJKM=boData.getString("BUSINESS_TYPE");
		            		   BUSINESS_TYPE = (BUSINESS_TYPE == null) ? "" : BUSINESS_TYPE;
		            		   YSZJKM = (YSZJKM == null) ? "" : YSZJKM;
		            		   YF = (YF == null) ? "" : YF;
		            		   
		            			 //天九集团计划BINDID
		        		       String  THREEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJYHZM_TJJT  where  SSYF='"+SSYF+"'  ORDER BY CREATEDATE DESC");
		        			
		        		       String   yf= baseUtil.convertYearMonthToEnglish(YF);
		            		   //预算类型0:预算 1:执行
		            		       
		            		       if(YSZJKM.equals("经营到款")){
		            		    	   YSZJKM="经营收入"; 
		            		       }
		            		       
		            		       if(YSZJKM.equals("内部结算到款")){
		            		    	   YSZJKM="内部结算收入"; 
		            		       }
		            		       if(YSZJKM.equals("战略项目到款")){
		            		    	   YSZJKM="战略项目净到款V3"; 
		            		       }
		            		       if(BUSINESS_TYPE.equals("代收代付款-外籍人员增值税")){
		            		    	   YSZJKM="咨询服务费用"; 
		            		       }
		            		       
		            		       if(BUSINESS_TYPE.equals("代收代付款-外籍人员企业所得税")){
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
		            		       if(YSLX.equals("0")){
		            			  	   
		            			  	 
		            			  	   
		            		    	   DBSql.update("update BO_EU_NDJYHZS_TJJT SET NDHD=NVL(NDHD,0)+"+JE+"   where  bindid='"+THREEBINDID+"'  and   ZBMC='"+YSZJKM+"'");
		            			  	   DBSql.update("update BO_EU_NDJYHZS_TJJT SET JEW= NVL(JEW,0) + "+JE+"  where  bindid='"+THREEBINDID+"'   and   ZBMC='"+YSZJKM+"'");

		            			  	   baseUtil.hxzxsSum(THREEBINDID,"BO_EU_NDJYHZS_TJJT","NDHD"); 
//		            			  	   baseUtil.hxzxsSum(THREEBINDID,"BO_EU_NDJYHZS_TJJT","NDYSHJ"); 
//		            			  	   baseUtil.hxzxsSum(THREEBINDID,"BO_EU_NDJYHZS_TJJT","JEW"); 
		            			  	   baseUtil.hxzxsSum(THREEBINDID,"BO_EU_NDJYHZS_TJJT","YSTZJ"); 
		            			  	   DBSql.update("update BO_EU_NDJYHZS_TJJT SET NDYSHJ= NVL(JEW,0) +NVL(YSTZJ,0) where  bindid='"+THREEBINDID+"'");
		            			  	  
		            			  	 BO boFkbxm = new BO();
		    		    	 		 boFkbxm.set("YWX", "抵消"); // 业务线
		    		    	 		 boFkbxm.set("SSJT", SSJT); // 业务集团
		    		    	 		 boFkbxm.set("JE", JE); // 金额
		    		    	 		 boFkbxm.set("SSMK", "回写抵消执行数"); // 所属月份
		    		    	 		 boFkbxm.set("YSZJKM", YSZJKM); //业务类型二级
		    		    	 		 boFkbxm.set("SSYF", YF); //业务类型二级
		    		    	 		 
		    		    	 		 boFkbxm.set("ZXLX", "0"); //业务类型二级
		    		    	 		 boFkbxm.set("SPDH", SPDH); //业务类型二级
		    		    	 		 SDK.getBOAPI().createDataBO("BO_EU_ZXS_GC", boFkbxm, null);
		            				   
		            			   }
		            		       if(YSLX.equals("1")){
		            		    	   DBSql.update("update BO_EU_NDJYHZS_TJJT SET LYNDHD=NVL(LYNDHD,0)+"+JE+"   where  bindid='"+THREEBINDID+"'  and   ZBMC='"+YSZJKM+"'");
		            		    	   DBSql.update("update BO_EU_NDJYHZS_TJJT SET LYSJZX= NVL(LYSJZX,0) + "+JE+"  where  bindid='"+THREEBINDID+"'   and   ZBMC='"+YSZJKM+"'");
//		            		    	   baseUtil.hxzxsSum(THREEBINDID,"BO_EU_NDJYHZS_TJJT","LYNDHD"); 
		            			  	   baseUtil.hxzxsSum(THREEBINDID,"BO_EU_NDJYHZS_TJJT","LYSJZX"); 
		            		    	   
		            			  	   DBSql.update("update  BO_EU_NDJYHZS_TJJT  set "+yf+" =NVL(" +yf+", 0) +"+JE +" where bindid='"+THREEBINDID+"' and ZBMC='"+YSZJKM+"'");
		            			    	 BO boFkbxm = new BO();
			    		    	 		 boFkbxm.set("YWX", "执行"); // 业务线
			    		    	 		 boFkbxm.set("SSJT", SSJT); // 业务集团
			    		    	 		 boFkbxm.set("JE", JE); // 金额
			    		    	 		 boFkbxm.set("SSMK", "回写抵消执行数"); // 所属月份
			    		    	 		 boFkbxm.set("YSZJKM", YSZJKM); //业务类型二级
			    		    	 		 boFkbxm.set("SSYF", YF); //业务类型二级
			    		    	 		 
			    		    	 		 boFkbxm.set("ZXLX", "0"); //业务类型二级
			    		    	 		 boFkbxm.set("SPDH", SPDH); //业务类型二级
			    		    	 		 SDK.getBOAPI().createDataBO("BO_EU_ZXS_GC", boFkbxm, null);
		            		       }
		            		    	//资金集团计划BINDID
		            			  	String  TWOBINDID=DBSql.getString("select  bindid  from  BO_EU_1769762790931  where  SSYF='"+SSYF+"'  and  SSJT='"+SSJT+"'  ORDER BY CREATEDATE DESC");
		            			  	 DBSql.update(" update BO_EU_NDJYHZ_JT  set LYSJZX= NVL(ONEM, 0)+NVL(TWOM, 0)+NVL(THREEM, 0)+NVL(FOURM, 0)+NVL(FIVEM, 0)+NVL(SIXM, 0)+NVL(SEVENM, 0)+NVL(EIGHTM, 0)+NVL(NINEM, 0)+NVL(TENM, 0)+NVL(ELEVENM, 0)+NVL(TWELVEM, 0)  where  bindid='"+TWOBINDID+"'");
		            			      
		            		       //天九集团
		                		   if(!SSJT.equals("7bb50718-fa9f-48d0-bf49-4acb76aaadf8")){
		                			   
		                			   if(YSLX.equals("0")){
		                			  	   
		                  			  	 
		                			  	   
		                		    	   DBSql.update("update BO_EU_NDJYHZ_JT SET NDHD=NVL(NDHD,0)+"+JE+"   where  bindid='"+TWOBINDID+"'  and   ZBMC='"+YSZJKM+"'");
		                		    	   DBSql.update("update BO_EU_NDJYHZ_JT SET JEW=NVL(JEW,0)+"+JE+"   where  bindid='"+TWOBINDID+"'  and   ZBMC='"+YSZJKM+"'");

		                		    	 baseUtil.hxzxsSum(TWOBINDID,"BO_EU_NDJYHZ_JT","JEW"); 
		                			  	 baseUtil.hxzxsSum(TWOBINDID,"BO_EU_NDJYHZ_JT","NDHD"); 
		              			  	     baseUtil.hxzxsSum(TWOBINDID,"BO_EU_NDJYHZ_JT","NDYSHJ"); 
		              			     	 baseUtil.hxzxsSum(TWOBINDID,"BO_EU_NDJYHZ_JT","YSTZJ"); 
		              			  	     DBSql.update("update BO_EU_NDJYHZ_JT SET NDYSHJ= NVL(JEW,0) +NVL(YSTZJ,0) where  bindid='"+TWOBINDID+"' ");
		                			   }
		                		       if(YSLX.equals("1")){
		                		    	   
		                		    	   DBSql.update("update BO_EU_NDJYHZ_JT SET LYNDHD=NVL(LYNDHD,0)+"+JE+"   where  bindid='"+TWOBINDID+"'  and   ZBMC='"+YSZJKM+"'");
		                		    	   DBSql.update("update BO_EU_NDJYHZ_JT SET LYSJZX= NVL(LYSJZX,0) + "+JE+"  where  bindid='"+TWOBINDID+"'   and   ZBMC='"+YSZJKM+"'");
		                		    	  	 baseUtil.hxzxsSum(TWOBINDID,"BO_EU_NDJYHZ_JT","LYNDHD"); 
		                  			  	     baseUtil.hxzxsSum(TWOBINDID,"BO_EU_NDJYHZ_JT","LYSJZX"); 
		                  			  	     
		                  			  	   DBSql.update("update  BO_EU_NDJYHZ_JT  set "+yf+" =NVL(" +yf+", 0) +"+JE +" where bindid='"+TWOBINDID+"' and ZBMC='"+YSZJKM+"'");

		                		       }
		                		   }
		            		   
		            		   
		            		   
		            	   }
		          	
		          	//本月执行回写
		            baseUtil.DYZXSum();
		          	
		        }

		    
		    
			
			
		}
		
		
		
		//回写人力成本及成本费用支出通用执行数	
		public static  void  hxzxsSumNDDCL(String bindId,String table,String yf){
			
			 //System.out.println("apps.fundingplan.util.baseUtil.hxzxsSumNDDCL:"+"开始！！！！！！！！！！！！！ ");
		        //System.out.println("capps.fundingplan.util.baseUtil.hxzxsSumNDDCL_CWGTX——bindId:"+bindId);
		    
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
				        
				        baseUtil.hxzxsSum(bindId,table,"YSTZJ"); 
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
				        
				        
				        
				        DBSql.update("update  "+table+"  set  LYSJZX=NVL(ONEM, 0) + NVL(TWOM, 0) + NVL(THREEM, 0) + NVL(FOURM, 0) + NVL(FIVEM, 0) + NVL(SIXM, 0) + NVL(SEVENM, 0) + NVL(EIGHTM, 0) + NVL(NINEM, 0) + NVL(TENM, 0) + NVL(ELEVENM, 0) + NVL(TWELVEM, 0) where  BINDID='"+bindId+"' ");
				        DBSql.update("update  "+table+"  set  LYSJZX=(select sum(LYSJZX) from "+table+" where BINDID='"+bindId+"' and BM  like '%2.8.%' )   where BM='2.8' and BINDID='"+bindId+"' ");
				        
				        DBSql.update("update  "+table+"  set  LYSJZX=(select sum(LYSJZX) from "+table+" where BINDID='"+bindId+"' and BM  in ('2.1','2.2','2.3','2.4','2.9','2.10'))-(select sum(LYSJZX) from "+table+" where BINDID='"+bindId+"' and BM  in ('2.5','2.6','2.7','2.8','2.11'))   where BM='2.12' and BINDID='"+bindId+"' ");
				        baseUtil.hxzxsSum(bindId,table,"LYSJZX"); 
				       
				        String ETSql="select  NVL(LYSJZX, 0) AS LYSJZX, NVL(NDYSHJ, 0) AS NDYSHJ from  "+table+"  where bindid='"+bindId+"' ";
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
				    	 	            //System.out.println(NDYSHJ + " 大于 0");
				    	 	           NDYSDC=LYSJZX.divide(NDYSHJ, 6, RoundingMode.HALF_UP);
				    	 	           NDYSDC=NDYSDC.multiply(new BigDecimal("100")).setScale(6, RoundingMode.HALF_UP);
				    	 	            
				    	 	        } else if (result == 0) {
				    	 	        	 NDYSDC=new BigDecimal("0");
				    	 	        } else {
				    	 	            //System.out.println(NDYSHJ + " 小于 0");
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
		public static  void  hxzxsDR(String ETSql,String yf){
//		     String ETSql="select * from  BO_TJ_RLCBDR_TY  where ZT ='0'  ";
		     
		     List<RowMap> dataLists = DBSql.getMaps(ETSql);
		     if  (dataLists != null && dataLists.size() > 0) {
					 for (RowMap rowMaps : dataLists) {
		
			 //业务线
			 String  YWX = rowMaps.getString("SYX");
			 //付款日期
//			 String  FKRQ = rowMaps.getString("FKRQ");
			 
			 
//	          yf=JavaDateParse(FKRQ);
//	          yf=mounthP();
			 
			 String  ID=rowMaps.getString("ID");
			
//			 if(YWX.equals("平台集团")||YWX.equals("企服总部")||YWX.equals("网科集团")||YWX.equals("开发板块")||YWX.equals("智慧企服")||(PAYMENT_UNIT.equals("海南天九叁号飞享管理咨询中心（有限合伙）")&&PAYMENT_TYPE.equals("1"))||(PAYMENT_UNIT.equals("海南天九二号飞享管理咨询中心（有限合伙）")&&PAYMENT_TYPE.equals("1"))||(PAYMENT_UNIT.equals("海南天九一号飞享管理咨询中心（有限合伙）")&&PAYMENT_TYPE.equals("1"))||(PAYMENT_UNIT.equals("海南天九五号飞享管理咨询中心（有限合伙）")&&PAYMENT_TYPE.equals("1"))){
//			    	//System.out.println("企服暂时不回写！");
//			    }else{
			 //集团
			 String  SSJT = DBSql.getString("SELECT  SSJT  FROM  BO_EU_YWXWH  WHERE  YWX='"+YWX+"'  ");
//			 if(YWX.equals("平台集团")||YWX.equals("企服总部")||YWX.equals("网科集团")||YWX.equals("开发板块")||YWX.equals("智慧企服")){
//				 YWX="集团事务";
//				 SSJT="d07454c6-2f05-4e53-ba3b-9f7f88e25d2e";
//			 }
			 
		     // 获取当前日期
		     LocalDate currentDate = LocalDate.now();
		     
		     // 定义格式化模式为 "yyyy-MM"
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
		     String  ONEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"'  ORDER BY CREATEDATE DESC");
		     //资金集团计划BINDID
		     String  TWOBINDID=DBSql.getString("select  bindid  from  BO_EU_1769762790931  where  SSYF='"+result+"'    and  SSJT='"+SSJT+"'   ORDER BY CREATEDATE DESC");
		     
		     //天九集团计划BINDID
		     String  THREEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJYHZM_TJJT  where  SSYF='"+result+"'   ORDER BY CREATEDATE DESC");
		     
             if(ONEBINDID.equals("")||TWOBINDID.equals("")||THREEBINDID.equals("")){
		    	 
		    	 //System.out.println("回写人力成本及成本费用支出通用执行数_ID:"+ID);
		    	 continue;
		       }
		     
		     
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
		    				
		    				if(BUSINESS_TYPE.equals("利息补偿")){
								YSZJKM="财务费用"; 
							}
		    				if(BUSINESS_TYPE.equals("合伙人服务费")){
		    					YSZJKM="合伙人权益兑付成本"; 
		    				}
		    				if(BUSINESS_TYPE.equals("内部商品收入")||BUSINESS_TYPE.equals("内部服务收入")||BUSINESS_TYPE.equals("内部利息收入")){
		    					YSZJKM="内部结算收入"; 
		    				}
		    	        	  LYSJZXsql="update  BO_EU_NDJY_S  set LYSJZX =" +" NVL(LYSJZX, 0)+"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid  in  "+"(select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"')"+"  and ZBMC='"+YSZJKM+"'";
		    	        	  DYZXsql="update  BO_EU_NDJY_S  set DYZX =" +" NVL(DYZX, 0)+"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid  in  "+"(select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"')"+"  and ZBMC='"+YSZJKM+"'";
		    	        	  yfsql="update  BO_EU_NDJY_S  set "+yf+" =NVL(" +yf+", 0) +"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid  in  "+"(select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"')"+"  and ZBMC='"+YSZJKM+"'";
		    	         
		    	        	
		    	  	      
//		    	         //System.out.println("com.tojoy.apps.fygl.util.baseUtil.hxzxsDR.LYSJZXsql:"+LYSJZXsql);   
//		    	 		 //System.out.println("com.tojoy.apps.fygl.util.baseUtil.hxzxsDR.DYZXsql:"+DYZXsql);   
//		    	 		 //System.out.println("com.tojoy.apps.fygl.util.baseUtil.hxzxsDR.yfsql:"+yfsql); 
 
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
		    	 		 boFkbxm.set("ZXLX", "0"); //业务类型二级
		    	 		 boFkbxm.set("SPDH", ID); //业务类型二级
		    	 		 SDK.getBOAPI().createDataBO("BO_EU_ZXS_GC", boFkbxm, null);
		    	 		 DBSql.update(LYSJZXsql);
		    	 		 // DBSql.update(DYZXSql);
		    	 		 DBSql.update(yfsql);
			   String bind=DBSql.getString("select  BIND   from  BO_EU_1769762790931  where bindid ='"+TWOBINDID+"' ");
			   //更新集团数据
			   DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt.LYSJZX=(select NVL(sum(LYSJZX), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
			   DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt.DYZX=(select NVL(sum(DYZX), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
			   DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt."+yf+" =(select NVL(sum("+yf+" ), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
			  
			   
//			   bind=DBSql.getString("select  BID   from  BO_EU_NDJYHZM_TJJT  where bindid ='"+THREEBINDID+"' ");
//			   DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt.LYSJZX=(select NVL(sum(LYSJZX), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+THREEBINDID+"' ");
//			   DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt.LYSJZX=(select NVL(sum(LYSJZX), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+THREEBINDID+"' ");
//			   DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt."+yf+" =(select NVL(sum("+yf+" ), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+THREEBINDID+"' ");
//			  
			   hxzxsSumNDDCL(ONEBINDID,"BO_EU_NDJY_S",yf);
			   hxzxsSumNDDCL(TWOBINDID,"BO_EU_NDJYHZ_JT",yf);
//			   hxzxsSumNDDCL(THREEBINDID,"BO_EU_NDJYHZS_TJJT",yf); 
			   DBSql.update("update BO_TJ_RLCBDR_TY     set zt='1' where  ID='"+ID+"' ");
				}	
					 }
		     }
		
		
		//回写收款执行数	
		public static  void  hxzxsSK(String BINDID){
			
			 //业务线
			 String  YWX = DBSql.getString("select JRYWX from  BO_TJ_FTJS_M  where  bindid='"+BINDID+"'");
			 //所属集团
			 String  SSJT = DBSql.getString("select SSJT from  BO_TJ_FTJS_M  where  bindid='"+BINDID+"'");
			 if(YWX.equals("平台集团")||YWX.equals("企服总部")||YWX.equals("网科集团")||YWX.equals("开发板块")||YWX.equals("智慧企服")){
				 YWX="集团事务";
				 SSJT="d07454c6-2f05-4e53-ba3b-9f7f88e25d2e";
			 }
			 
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
		     
		     
		     
		     DBSql.update("UPDATE BO_TJ_YC_SK_S t2  set   t2.XL_LV2_NM = ( SELECT t1.XL_LV2_NM FROM BO_TJ_XJLLXM_DA t1 WHERE t1.XL_LV3_NM = t2.XJLMXXM) WHERE t2.BINDID = '"+BINDID+"' ");
		     String ETSql="select * from  BO_TJ_YC_SK_S  where bindid='"+BINDID+"'  ";
		     //资金计划BINDID
		     String  ONEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"'  ORDER BY CREATEDATE DESC");
		     //资金集团计划BINDID
		     String  TWOBINDID=DBSql.getString("select  bindid  from  BO_EU_1769762790931  where  SSYF='"+result+"'   and  SSJT='"+SSJT+"'  ORDER BY CREATEDATE DESC");
		     
		     //天九集团计划BINDID
		     String  THREEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJYHZM_TJJT  where  SSYF='"+result+"'  ORDER BY CREATEDATE DESC");
		     String yf=mounthP();
		     
		     
		     if(ONEBINDID.equals("")||TWOBINDID.equals("")||THREEBINDID.equals("")){
		    	 
		    	 //System.out.println("回写收款执行数_FALSE_BINDID:"+BINDID);
		    	   return ;
		       }
		       
		     
		     
		     List<RowMap> dataLists = DBSql.getMaps(ETSql);
		     if  (dataLists != null && dataLists.size() > 0) {
					 for (RowMap rowMaps : dataLists) {
						 //业务类型二级
						 String YSZJKM=rowMaps.getString("XL_LV2_NM");
						 //明细人民币金额
						 String DETAILED_AMOUNT=rowMaps.getString("SKJE");
						 
						  if(YSZJKM.equals("经营到款")){
		    	        	  YSZJKM="经营收入"; 
		    	          }
		    	          
		    	          if(YSZJKM.equals("内部结算收入")){
		    	        	  YSZJKM="内部结算收入"; 
		    	          }
		    	          if(YSZJKM.equals("战略项目到款")){
		    	        	  YSZJKM="战略项目净到款V3"; 
		    	          }
		    	          
		    	          
		    	          String BUSINESS_TYPE=rowMaps.getString("XJLMXXM");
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
		    				
		    				if(BUSINESS_TYPE.equals("个税代扣代缴-利息、股息、红利所得")){
		    					YSZJKM="财务费用"; 
		    				}
		    				if(BUSINESS_TYPE.equals("利息补偿")){
								YSZJKM="财务费用"; 
							}
		    				if(BUSINESS_TYPE.equals("合伙人服务费")){
		    					YSZJKM="合伙人权益兑付成本"; 
		    				}
		    	          DBSql.update("update  BO_EU_NDJY_S  set LYSJZX =" +" NVL(LYSJZX, 0)+"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid  in  "+"(select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"')"+"  and ZBMC='"+YSZJKM+"'");
		    	          DBSql.update("update  BO_EU_NDJY_S  set DYZX =" +"NVL( DYZX, 0)+"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid  in  "+"(select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"')"+"  and ZBMC='"+YSZJKM+"'");
		    	          DBSql.update("update  BO_EU_NDJY_S  set "+yf+" =NVL(" +yf+", 0) +"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid  in  "+"(select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"')"+"  and ZBMC='"+YSZJKM+"'");
		    	        
		        }	 				    
		    }  
			   
			   String bind=DBSql.getString("select  BIND   from  BO_EU_1769762790931  where bindid ='"+ONEBINDID+"' ");
			   //更新集团数据
			   DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt.LYSJZX=(select NVL(sum(LYSJZX), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
			   DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt.DYZX=(select NVL(sum(DYZX), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
			   DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt."+yf+" =(select NVL(sum("+yf+" ), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
//			   bind=DBSql.getString("select  BID   from  BO_EU_NDJYHZM_TJJT  where bindid ='"+THREEBINDID+"' ");
//			   DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt.LYSJZX=(select NVL(sum(LYSJZX), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+THREEBINDID+"' ");
//			   DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt.LYSJZX=(select NVL(sum(LYSJZX), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+THREEBINDID+"' ");
//			   DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt."+yf+" =(select NVL(sum("+yf+" ), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+THREEBINDID+"' ");
//			
			   hxzxsSum(ONEBINDID,"BO_EU_NDJY_S","LYSJZX");
			   hxzxsSum(ONEBINDID,"BO_EU_NDJY_S",yf); 
			   hxzxsSum(TWOBINDID,"BO_EU_NDJYHZ_JT","LYSJZX");
			   hxzxsSum(TWOBINDID,"BO_EU_NDJYHZ_JT",yf); 
//			   hxzxsSum(THREEBINDID,"BO_EU_NDJYHZS_TJJT","LYSJZX");
//	           hxzxsSum(THREEBINDID,"BO_EU_NDJYHZS_TJJT",yf); 
		}	
		
		//回写经营分摊结算	
		public static  void  hxzxsjyft(String BINDID,String yf){
			
			
			 String result;
				
				// 获取当前日期
				LocalDate currentDate = LocalDate.now();
				
				// 定义格式化模式为 "yyyy-MM"
				DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM");
				
				// 格式化当前日期为年月格式
				String formattedDate = currentDate.format(formatter);
				
				int currentYear = currentDate.getYear();
				int currentMonth = currentDate.getMonthValue();
				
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
				
				//业务线
				String  YWX = DBSql.getString("select JRYWX from  BO_TJ_FTJS_M  where  bindid='"+BINDID+"'");
				if(YWX.equals(YWX)){
				
				
				
				
				//结入方业务类型
				String  JRYWLX = DBSql.getString("select JRYWLX from  BO_TJ_FTJS_M  where  bindid='"+BINDID+"'");
				
				//集团
				String  SSJT = DBSql.getString("select SSJT from   BO_EU_YWXWH  where YWX='"+YWX+"'");
				
				//资金计划BINDID
				String  JRONEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"'  ORDER BY CREATEDATE DESC");
				//资金集团计划BINDID
				String  JRTWOBINDID=DBSql.getString("select  bindid  from  BO_EU_1769762790931  where  SSYF='"+result+"'   and  SSJT='"+SSJT+"'  ORDER BY CREATEDATE DESC");
				
				//天九集团计划BINDID
				String  JRTHREEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJYHZM_TJJT  where  SSYF='"+result+"'  ORDER BY CREATEDATE DESC");
				
				
				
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
				String DETAILED_AMOUNT=DBSql.getString("select JSJEHJ from  BO_TJ_FTJS_M  where  bindid='"+BINDID+"'");;
				
				
				String LYSJZXsql="";
				String DYZXsql="";
				String yfsql="";
				
//				 if(JRYWLX.indexOf("内部")!=-1){
//			     YSZJKM="内部结算收入";
////			     if(YWX.equals("平台集团")||YWX.equals("企服总部")||YWX.equals("网科集团")||YWX.equals("开发板块")||YWX.equals("智慧企服")){
////			    	 YWX="智慧企服";
////					 SSJT="7e004371-dbf1-4129-a685-140d50924720";
////				    }
//			     //资金计划BINDID
//			       JRONEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"'");
//			     //资金集团计划BINDID
//			       JRTWOBINDID=DBSql.getString("select  bindid  from  BO_EU_1769762790931  where  SSYF='"+result+"'    and  SSJT='"+SSJT+"'");
//			     
//			     //天九集团计划BINDID
//			       JRTHREEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJYHZM_TJJT  where  SSYF='"+result+"'");
//			     
//			       
//			       if(JRONEBINDID.equals("")||JRTWOBINDID.equals("")||JRTHREEBINDID.equals("")){
//				    	 
//				    	 //System.out.println("回写经营分摊结算_FALSE_BINDID:"+BINDID);
//				    	   return ;
//				       }
//			       
//			     LYSJZXsql="update  BO_EU_NDJY_S  set LYSJZX =" +" NVL( LYSJZX, 0)+"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid='"+JRONEBINDID+"  and ZBMC='"+YSZJKM+"'";
//			     DYZXsql="update  BO_EU_NDJY_S  set DYZX =" +" NVL( DYZX, 0)+"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid='"+JRONEBINDID+"  and ZBMC='"+YSZJKM+"'";
//			     yfsql="update  BO_EU_NDJY_S  set "+yf+" = NVL(" +yf+", 0) +"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid='"+JRONEBINDID+"  and ZBMC='"+YSZJKM+"'";
//				 } 
//				 if(JRYWLX.indexOf("战略项目企服结算")!=-1){
//					 YSZJKM="战略项目企服结算";	 
//					 if(YWX.equals("平台集团")||YWX.equals("企服总部")||YWX.equals("网科集团")||YWX.equals("开发板块")||YWX.equals("智慧企服")){
//						 YWX="智慧企服";
//						 SSJT="7e004371-dbf1-4129-a685-140d50924720";
//					    }
//					    //资金计划BINDID
//				       JRONEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"'");
//				     //资金集团计划BINDID
//				       JRTWOBINDID=DBSql.getString("select  bindid  from  BO_EU_1769762790931  where  SSYF='"+result+"'    and  SSJT='"+SSJT+"'");
//				     
//				     //天九集团计划BINDID
//				       JRTHREEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJYHZM_TJJT  where  SSYF='"+result+"'");
//				  
//					 LYSJZXsql="update  BO_EU_NDJY_S  set LYSJZX =" +"  NVL(LYSJZX, 0)-"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid='"+JRONEBINDID+"  and ZBMC='"+YSZJKM+"'";
//					 DYZXsql="update  BO_EU_NDJY_S  set DYZX =" +" NVL( DYZX, 0)-"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid='"+JRONEBINDID+"  and ZBMC='"+YSZJKM+"'";
//					 yfsql="update  BO_EU_NDJY_S  set "+yf+" = NVL(" +yf+", 0) -"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid='"+JRONEBINDID+"  and ZBMC='"+YSZJKM+"'";
//				 } 
				
				if(JRYWLX.indexOf("内部")==-1&&JRYWLX.indexOf("战略项目企服结算")==-1){
					
					
					if(YWX.equals("平台集团")||YWX.equals("企服总部")||YWX.equals("网科集团")||YWX.equals("开发板块")||YWX.equals("智慧企服")){
						YWX="集团事务";
						SSJT="d07454c6-2f05-4e53-ba3b-9f7f88e25d2e";
					}
					//资金计划BINDID
					JRONEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"'  ORDER BY CREATEDATE DESC");
					//资金集团计划BINDID
					JRTWOBINDID=DBSql.getString("select  bindid  from  BO_EU_1769762790931  where  SSYF='"+result+"'     and  SSJT='"+SSJT+"'  ORDER BY CREATEDATE DESC");
					
					//天九集团计划BINDID
					JRTHREEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJYHZM_TJJT  where  SSYF='"+result+"'  ORDER BY CREATEDATE DESC");
					
					if(JRONEBINDID.equals("")||JRTWOBINDID.equals("")||JRTHREEBINDID.equals("")){
						
						//System.out.println("回写经营分摊结算_FALSE_BINDID:"+BINDID);
						
					}else{
						LYSJZXsql="update  BO_EU_NDJY_S  set LYSJZX =" +" NVL(LYSJZX, 0)-"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid in (select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"')  and ZBMC='"+YSZJKM+"'";
						DYZXsql="update  BO_EU_NDJY_S  set DYZX =" +" NVL(DYZX, 0)-"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid in (select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"')  and ZBMC='"+YSZJKM+"'";
						yfsql="update  BO_EU_NDJY_S  set "+yf+" =NVL(" +yf+", 0) -"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid in (select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"')   and ZBMC='"+YSZJKM+"'";
						
						
						//System.out.println("hxzxsjyftYWX.baseUtil.LYSJZXsql:"+LYSJZXsql);   
						//System.out.println("hxzxsjyftYWX.baseUtil.DYZXsql:"+DYZXsql);   
						//System.out.println("hxzxsjyftYWX.util.baseUtil.yfsql:"+yfsql);   
						
						DBSql.update(LYSJZXsql);
						DBSql.update(yfsql);
						
						
						hxzxsSumNDDCL(JRONEBINDID,"BO_EU_NDJY_S",yf); 
						hxzxsSumNDDCL(JRTWOBINDID,"BO_EU_NDJYHZ_JT",yf); 
						hxzxsSumNDDCL(JRTHREEBINDID,"BO_EU_NDJYHZS_TJJT",yf); 
						
						String  SPDH = DBSql.getString("select DJBH from  BO_TJ_FTJS_M  where  bindid='"+BINDID+"'");
						
						BO boFkbxm = new BO();
						boFkbxm.set("YWX", YWX); // 业务线
						boFkbxm.set("SSJT", SSJT); // 业务集团
						boFkbxm.set("JE", "-"+StringDivideBy10000(DETAILED_AMOUNT)); // 金额
						boFkbxm.set("SSMK", "经营分摊结入执行数"); // 所属月份
						boFkbxm.set("YSZJKM", YSZJKM); //业务类型二级
						boFkbxm.set("SSYF", result); //业务类型二级
						boFkbxm.set("LYSJZXsql", LYSJZXsql); //业务类型二级
						boFkbxm.set("DYZXsql", DYZXsql); //业务类型二级
						boFkbxm.set("yfsql", yfsql); //业务类型二级
						boFkbxm.set("ZXLX", "0"); //业务类型二级
						boFkbxm.set("SPDH", SPDH); //业务类型二级
						SDK.getBOAPI().createDataBO("BO_EU_ZXS_GC", boFkbxm, null);
						

						
		
						// DBSql.update(DYZXSql);
					
						String bind=DBSql.getString("select  BIND   from  BO_EU_1769762790931  where bindid ='"+JRTWOBINDID+"' ");
						//更新集团数据
						DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt.LYSJZX=(select NVL(sum(LYSJZX), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+JRTWOBINDID+"' ");
						DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt.DYZX=(select NVL(sum(DYZX), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+JRTWOBINDID+"' ");
						DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt."+yf+" =(select NVL(sum("+yf+" ), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+JRTWOBINDID+"' ");
//						bind=DBSql.getString("select  BID   from  BO_EU_NDJYHZM_TJJT  where bindid ='"+JRTHREEBINDID+"' ");
//						DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt.LYSJZX=(select NVL(sum(LYSJZX), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+JRTHREEBINDID+"' ");
//						DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt.LYSJZX=(select NVL(sum(LYSJZX), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+JRTHREEBINDID+"' ");
//						DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt."+yf+" =(select NVL(sum("+yf+" ), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+JRTHREEBINDID+"' ");
//						
//						
//			     DBSql.update("UPDATE BO_TJ_FTJS_MX t2  set   t2.XL_LV2_NM = ( SELECT t1.XL_LV2_NM FROM BO_TJ_XJLLXM_DA t1 WHERE t1.XL_LV3_NM = t2.FTYWLX) WHERE t2.BINDID = '"+BINDID+"' ");
						
					}		       
				  } 
				
				}	
				String ETSql="select * from  BO_TJ_FTJS_MX  where bindid='"+BINDID+"' ";
				//System.out.println("com.tojoy.apps.fygl.util.baseUtil.hxzxsDG:"+ETSql);         
				List<RowMap> dataLists = DBSql.getMaps(ETSql);
				if  (dataLists != null && dataLists.size() > 0) {
					for (RowMap rowMaps : dataLists) {
						//业务类型二级
					 String	YSZJKM=rowMaps.getString("FTYWLX2");
						
						//结出方业务线
						String	  JRYWX=rowMaps.getString("JRYWX");
						//结出方业务类型
						String	  FTYWLX=rowMaps.getString("FTYWLX");
						//明细人民币金额
						String DETAILED_AMOUNT=rowMaps.getString("JSJE");
						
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
						
						if(BUSINESS_TYPE.equals("个税代扣代缴-利息、股息、红利所得")){
							YSZJKM="财务费用"; 
						}
						if(BUSINESS_TYPE.equals("利息补偿")){
							YSZJKM="财务费用"; 
						}
						
						if(BUSINESS_TYPE.equals("合伙人服务费")){
							YSZJKM="合伙人权益兑付成本"; 
						}
						
						//资金计划BINDID
						String  ONEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+JRYWX+"'  ORDER BY CREATEDATE DESC");		
						//资金集团计划BINDID
						String  TWOBINDID=DBSql.getString("select  bindid  from  BO_EU_1769762790931  where  SSYF='"+result+"'   and  SSJT='"+DBSql.getString("select  SSJT  from  BO_EU_YWXWH  where YWX='"+JRYWX+"'")+"'  ORDER BY CREATEDATE DESC");
						
						//天九集团计划BINDID
						String  THREEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJYHZM_TJJT  where  SSYF='"+result+"'  ORDER BY CREATEDATE DESC");
						
						
						
						
						
//			    				 if(FTYWLX.indexOf("内部")!=-1){
//				    				 //System.out.println("com.tojoy.apps.fygl.util.baseUtil.LYSJZXsql_Ss: 内部"); 
//			    					 if(JRYWX.equals("平台集团")||JRYWX.equals("企服总部")||JRYWX.equals("网科集团")||JRYWX.equals("开发板块")||JRYWX.equals("智慧企服")){
//			    						 JRYWX="智慧企服";
//			    						 SSJT="7e004371-dbf1-4129-a685-140d50924720";
//			    					    }
//			    					 //资金计划BINDID
//				    			       ONEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+JRYWX+"'");		
//				    			     //资金集团计划BINDID
//				    			       TWOBINDID=DBSql.getString("select  bindid  from  BO_EU_1769762790931  where  SSYF='"+result+"'    and  SSJT='"+DBSql.getString("select  SSJT  from  BO_EU_YWXWH  where YWX='"+JRYWX+"'")+"'");
//				    			     
//				    			     //天九集团计划BINDID
//				    			       THREEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJYHZM_TJJT  where  SSYF='"+result+"'");
//				    			     
//			    				     YSZJKM="内部采购";	 
//			    				     LYSJZXsql="update  BO_EU_NDJY_S  set LYSJZX =" +" NVL(LYSJZX, 0)+"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid  in  "+"(select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"')"+"  and ZBMC='"+YSZJKM+"'";
//			    				     DYZXsql="update  BO_EU_NDJY_S  set DYZX =" +" NVL(DYZX, 0)+"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid  in  "+"(select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"')"+"  and ZBMC='"+YSZJKM+"'";
//			    				     yfsql="update  BO_EU_NDJY_S  set "+yf+" =NVL(" +yf+", 0) -"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid  in  "+"(select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"')"+"  and ZBMC='"+YSZJKM+"'";
//			    					 } 
//			    					 if(FTYWLX.indexOf("战略项目企服结算")!=-1){
//			    						 //System.out.println("com.tojoy.apps.fygl.util.baseUtil.LYSJZXsql_Ss: 战略项目企服结算"); 
//			    						 if(JRYWX.equals("平台集团")||JRYWX.equals("企服总部")||JRYWX.equals("网科集团")||JRYWX.equals("开发板块")||JRYWX.equals("智慧企服")){
//			    							 JRYWX="智慧企服";
//				    						 SSJT="7e004371-dbf1-4129-a685-140d50924720";
//				    					    }
	//
//				    					 //资金计划BINDID
//					    			       ONEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+JRYWX+"'");		
//					    			     //资金集团计划BINDID
//					    			       TWOBINDID=DBSql.getString("select  bindid  from  BO_EU_1769762790931  where  SSYF='"+result+"'    and  SSJT='"+DBSql.getString("select  SSJT  from  BO_EU_YWXWH  where YWX='"+JRYWX+"'")+"'");
//					    			     
//					    			     //天九集团计划BINDID
//					    			       THREEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJYHZM_TJJT  where  SSYF='"+result+"'");
//					    			     
//			    						 YSZJKM="战略项目企服结算";	 
//			    						 LYSJZXsql="update  BO_EU_NDJY_S  set LYSJZX =" +" NVL(LYSJZX, 0)-"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid  in  "+"(select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"')"+"  and ZBMC='"+YSZJKM+"'";
//			    						 DYZXsql="update  BO_EU_NDJY_S  set DYZX =" +" NVL(DYZX, 0)-"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid  in  "+"(select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"')"+"  and ZBMC='"+YSZJKM+"'";
//			    						 yfsql="update  BO_EU_NDJY_S  set "+yf+" =NVL(" +yf+", 0) -"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid  in  "+"(select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"')"+"  and ZBMC='"+YSZJKM+"'";
//			    					 } 
						
						if(FTYWLX.indexOf("内部")==-1&&FTYWLX.indexOf("战略项目企服结算")==-1){
							//System.out.println("com.tojoy.apps.fygl.util.baseUtil.LYSJZXsql_Ss:不是内部也不是 战略项目企服结算"); 
							if(JRYWX.equals("平台集团")||JRYWX.equals("企服总部")||JRYWX.equals("网科集团")||JRYWX.equals("开发板块")||JRYWX.equals("智慧企服")){
								JRYWX="集团事务";
						      String SSJT="d07454c6-2f05-4e53-ba3b-9f7f88e25d2e";
							}
							//资金计划BINDID
							ONEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+JRYWX+"'  ORDER BY CREATEDATE DESC");		
							//资金集团计划BINDID 
							TWOBINDID=DBSql.getString("select  bindid  from  BO_EU_1769762790931  where  SSYF='"+result+"'    and  SSJT='"+DBSql.getString("select  SSJT  from  BO_EU_YWXWH  where YWX='"+JRYWX+"'")+"'   ORDER BY CREATEDATE DESC");
							
							//天九集团计划BINDID
							THREEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJYHZM_TJJT  where  SSYF='"+result+"'   ORDER BY CREATEDATE DESC");
							
							if(ONEBINDID.equals("")||TWOBINDID.equals("")||THREEBINDID.equals("")){
								
								//System.out.println("回写结出执行数_FALSE_BINDID:"+BINDID);
								
								
							}else{
								String	LYSJZXsql="update  BO_EU_NDJY_S  set LYSJZX =" +" NVL(LYSJZX, 0)+"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid  in  "+"(select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+JRYWX+"')"+"  and ZBMC='"+YSZJKM+"'";
								String	 DYZXsql="update  BO_EU_NDJY_S  set DYZX =" +" NVL(DYZX, 0)+"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid  in  "+"(select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+JRYWX+"')"+"  and ZBMC='"+YSZJKM+"'";
								String   yfsql="update  BO_EU_NDJY_S  set "+yf+" =NVL(" +yf+", 0) +"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid  in  "+"(select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+JRYWX+"')"+"  and ZBMC='"+YSZJKM+"'";
								
								
								String    bind=DBSql.getString("select  BIND   from  BO_EU_1769762790931  where bindid ='"+TWOBINDID+"' ");
								
								String  SPDH=generateRandom32Char();
								BO boFkbxm = new BO();
								boFkbxm.set("YWX", JRYWX); // 业务线
								boFkbxm.set("SSJT", JRYWX); // 业务集团
								boFkbxm.set("JE", StringDivideBy10000(DETAILED_AMOUNT)); // 金额
								boFkbxm.set("SSMK", "经营分摊结出执行数-结入"); // 所属月份
								boFkbxm.set("YSZJKM", YSZJKM); //业务类型二级
								boFkbxm.set("SSYF", result); //业务类型二级
								
								boFkbxm.set("SPDH", SPDH+DBSql.getString("select DJBH from  BO_TJ_FTJS_M  where  bindid='"+BINDID+"'")); //业务类型二级
								boFkbxm.set("LYSJZXsql", LYSJZXsql); //业务类型二级
								boFkbxm.set("DYZXsql", DYZXsql); //业务类型二级
								boFkbxm.set("yfsql", yfsql); //业务类型二级
								boFkbxm.set("ZXLX", "0"); //业务类型二级
								SDK.getBOAPI().createDataBO("BO_EU_ZXS_GC", boFkbxm, null);
								
								//System.out.println("com.tojoy.apps.fygl.util.baseUtil.LYSJZXsql_Ss:"+LYSJZXsql);   
								//System.out.println("com.tojoy.apps.fygl.util.baseUtil.DYZXsql_Ss:"+DYZXsql);   
								//System.out.println("com.tojoy.apps.fygl.util.baseUtil.yfsql_Ss:"+yfsql);   
								DBSql.update(LYSJZXsql);
								// DBSql.update(DYZXSql);
								DBSql.update(yfsql); 
								//System.out.println("com.tojoy.apps.fygl.util.baseUtil.hxzxsDG_bind:"+bind);
								//System.out.println("com.tojoy.apps.fygl.util.baseUtil.hxzxsDG_ONEBINDID:"+ONEBINDID+"  sql:"+"update BO_EU_NDJYHZ_JT tgt   set tgt.LYSJZX=(select NVL(sum(LYSJZX), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
								//System.out.println("com.tojoy.apps.fygl.util.baseUtil.hxzxsDG_TWOBINDID:"+TWOBINDID+"  sql:"+"update BO_EU_NDJYHZ_JT tgt   set tgt.DYZX=(select NVL(sum(DYZX), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
								//System.out.println("com.tojoy.apps.fygl.util.baseUtil.hxzxsDG_THREEBINDID:"+TWOBINDID+"  sql:"+"update BO_EU_NDJYHZ_JT tgt   set tgt."+yf+" =(select NVL(sum("+yf+" ), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
								//更新集团数据
								DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt.LYSJZX=(select NVL(sum(LYSJZX), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
								DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt.DYZX=(select NVL(sum(DYZX), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
								DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt."+yf+" =(select NVL(sum("+yf+" ), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
//								bind=DBSql.getString("select  BID   from  BO_EU_NDJYHZM_TJJT  where bindid ='"+THREEBINDID+"' ");
//								DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt.LYSJZX=(select NVL(sum(LYSJZX), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+THREEBINDID+"' ");
//								DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt.LYSJZX=(select NVL(sum(LYSJZX), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+THREEBINDID+"' ");
//								DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt."+yf+" =(select NVL(sum("+yf+" ), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+THREEBINDID+"' ");
//								
								
								hxzxsSumNDDCL(ONEBINDID,"BO_EU_NDJY_S",yf); 
								hxzxsSumNDDCL(TWOBINDID,"BO_EU_NDJYHZ_JT",yf); 
//								hxzxsSumNDDCL(THREEBINDID,"BO_EU_NDJYHZS_TJJT",yf); 
							}
						}	
					}        
				}	
		      } 				    
		//回写经营分摊结算	
		public static  void  hxzxsjyftYWX(String BINDID,String yf,String ywx){
			String result;
			
			// 获取当前日期
			LocalDate currentDate = LocalDate.now();
			
			// 定义格式化模式为 "yyyy-MM"
			DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM");
			
			// 格式化当前日期为年月格式
			String formattedDate = currentDate.format(formatter);
			
			int currentYear = currentDate.getYear();
			int currentMonth = currentDate.getMonthValue();
			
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
			
			//业务线
			String  YWX = DBSql.getString("select JRYWX from  BO_TJ_FTJS_M  where  bindid='"+BINDID+"'");
			if(YWX.equals(ywx)){
			
			
			
			
			//结入方业务类型
			String  JRYWLX = DBSql.getString("select JRYWLX from  BO_TJ_FTJS_M  where  bindid='"+BINDID+"'");
			
			//集团
			String  SSJT = DBSql.getString("select SSJT from   BO_EU_YWXWH  where YWX='"+YWX+"'");
			
			//资金计划BINDID
			String  JRONEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"'  ORDER BY CREATEDATE DESC" );
			//资金集团计划BINDID
			String  JRTWOBINDID=DBSql.getString("select  bindid  from  BO_EU_1769762790931  where  SSYF='"+result+"'     and  SSJT='"+SSJT+"'  ORDER BY CREATEDATE DESC");
			
			//天九集团计划BINDID
			String  JRTHREEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJYHZM_TJJT  where  SSYF='"+result+"'  ORDER BY CREATEDATE DESC");
			
			
			
			String  YSZJKM=DBSql.getString(" SELECT XL_LV2_NM from  BO_TJ_XJLLXM_DA WHERE XL_LV3_NM='"+JRYWLX+"' ");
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
			String DETAILED_AMOUNT=DBSql.getString("select JSJEHJ from  BO_TJ_FTJS_M  where  bindid='"+BINDID+"'");;
			
			
			String LYSJZXsql="";
			String DYZXsql="";
			String yfsql="";
			
//			 if(JRYWLX.indexOf("内部")!=-1){
//		     YSZJKM="内部结算收入";
////		     if(YWX.equals("平台集团")||YWX.equals("企服总部")||YWX.equals("网科集团")||YWX.equals("开发板块")||YWX.equals("智慧企服")){
////		    	 YWX="智慧企服";
////				 SSJT="7e004371-dbf1-4129-a685-140d50924720";
////			    }
//		     //资金计划BINDID
//		       JRONEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"'");
//		     //资金集团计划BINDID
//		       JRTWOBINDID=DBSql.getString("select  bindid  from  BO_EU_1769762790931  where  SSYF='"+result+"'    and  SSJT='"+SSJT+"'");
//		     
//		     //天九集团计划BINDID
//		       JRTHREEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJYHZM_TJJT  where  SSYF='"+result+"'");
//		     
//		       
//		       if(JRONEBINDID.equals("")||JRTWOBINDID.equals("")||JRTHREEBINDID.equals("")){
//			    	 
//			    	 //System.out.println("回写经营分摊结算_FALSE_BINDID:"+BINDID);
//			    	   return ;
//			       }
//		       
//		     LYSJZXsql="update  BO_EU_NDJY_S  set LYSJZX =" +" NVL( LYSJZX, 0)+"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid='"+JRONEBINDID+"  and ZBMC='"+YSZJKM+"'";
//		     DYZXsql="update  BO_EU_NDJY_S  set DYZX =" +" NVL( DYZX, 0)+"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid='"+JRONEBINDID+"  and ZBMC='"+YSZJKM+"'";
//		     yfsql="update  BO_EU_NDJY_S  set "+yf+" = NVL(" +yf+", 0) +"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid='"+JRONEBINDID+"  and ZBMC='"+YSZJKM+"'";
//			 } 
//			 if(JRYWLX.indexOf("战略项目企服结算")!=-1){
//				 YSZJKM="战略项目企服结算";	 
//				 if(YWX.equals("平台集团")||YWX.equals("企服总部")||YWX.equals("网科集团")||YWX.equals("开发板块")||YWX.equals("智慧企服")){
//					 YWX="智慧企服";
//					 SSJT="7e004371-dbf1-4129-a685-140d50924720";
//				    }
//				    //资金计划BINDID
//			       JRONEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"'");
//			     //资金集团计划BINDID
//			       JRTWOBINDID=DBSql.getString("select  bindid  from  BO_EU_1769762790931  where  SSYF='"+result+"'    and  SSJT='"+SSJT+"'");
//			     
//			     //天九集团计划BINDID
//			       JRTHREEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJYHZM_TJJT  where  SSYF='"+result+"'");
//			  
//				 LYSJZXsql="update  BO_EU_NDJY_S  set LYSJZX =" +"  NVL(LYSJZX, 0)-"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid='"+JRONEBINDID+"  and ZBMC='"+YSZJKM+"'";
//				 DYZXsql="update  BO_EU_NDJY_S  set DYZX =" +" NVL( DYZX, 0)-"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid='"+JRONEBINDID+"  and ZBMC='"+YSZJKM+"'";
//				 yfsql="update  BO_EU_NDJY_S  set "+yf+" = NVL(" +yf+", 0) -"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid='"+JRONEBINDID+"  and ZBMC='"+YSZJKM+"'";
//			 } 
			
			if(JRYWLX.indexOf("内部")==-1&&JRYWLX.indexOf("战略项目企服结算")==-1){
				
				
				if(YWX.equals("平台集团")||YWX.equals("企服总部")||YWX.equals("网科集团")||YWX.equals("开发板块")||YWX.equals("智慧企服")){
					YWX="集团事务";
					SSJT="d07454c6-2f05-4e53-ba3b-9f7f88e25d2e";
				}
				//资金计划BINDID
				JRONEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"' ORDER BY CREATEDATE DESC ");
				//资金集团计划BINDID
				JRTWOBINDID=DBSql.getString("select  bindid  from  BO_EU_1769762790931  where  SSYF='"+result+"'     and  SSJT='"+SSJT+"' ORDER BY CREATEDATE DESC ");
				
				//天九集团计划BINDID
				JRTHREEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJYHZM_TJJT  where  SSYF='"+result+"'  ORDER BY CREATEDATE DESC ");
				
				if(JRONEBINDID.equals("")||JRTWOBINDID.equals("")||JRTHREEBINDID.equals("")){
					
					//System.out.println("回写经营分摊结算_FALSE_BINDID:"+BINDID);
					
				}else{
					LYSJZXsql="update  BO_EU_NDJY_S  set LYSJZX =" +" NVL(LYSJZX, 0)-"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid in (select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"')  and ZBMC='"+YSZJKM+"'";
					DYZXsql="update  BO_EU_NDJY_S  set DYZX =" +" NVL(DYZX, 0)-"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid in (select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"')  and ZBMC='"+YSZJKM+"'";
					yfsql="update  BO_EU_NDJY_S  set "+yf+" =NVL(" +yf+", 0) -"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid in (select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"')   and ZBMC='"+YSZJKM+"'";
					
					
					//System.out.println("hxzxsjyftYWX.baseUtil.LYSJZXsql:"+LYSJZXsql);   
					//System.out.println("hxzxsjyftYWX.baseUtil.DYZXsql:"+DYZXsql);   
					//System.out.println("hxzxsjyftYWX.util.baseUtil.yfsql:"+yfsql);   
					
					DBSql.update(LYSJZXsql);
					DBSql.update(yfsql);
					
					
					hxzxsSumNDDCL(JRONEBINDID,"BO_EU_NDJY_S",yf); 
					hxzxsSumNDDCL(JRTWOBINDID,"BO_EU_NDJYHZ_JT",yf); 
					hxzxsSumNDDCL(JRTHREEBINDID,"BO_EU_NDJYHZS_TJJT",yf); 
					
					String  SPDH = DBSql.getString("select DJBH from  BO_TJ_FTJS_M  where  bindid='"+BINDID+"'");
					
					BO boFkbxm = new BO();
					boFkbxm.set("YWX", YWX); // 业务线
					boFkbxm.set("SSJT", SSJT); // 业务集团
					boFkbxm.set("JE", "-"+StringDivideBy10000(DETAILED_AMOUNT)); // 金额
					boFkbxm.set("SSMK", "经营分摊结入执行数"); // 所属月份
					boFkbxm.set("YSZJKM", YSZJKM); //业务类型二级
					boFkbxm.set("SSYF", result); //业务类型二级
					boFkbxm.set("LYSJZXsql", LYSJZXsql); //业务类型二级
					boFkbxm.set("DYZXsql", DYZXsql); //业务类型二级
					boFkbxm.set("yfsql", yfsql); //业务类型二级
					boFkbxm.set("ZXLX", "0"); //业务类型二级
					boFkbxm.set("SPDH", SPDH); //业务类型二级
					SDK.getBOAPI().createDataBO("BO_EU_ZXS_GC", boFkbxm, null);
					

					
	
					// DBSql.update(DYZXSql);
				
					String bind=DBSql.getString("select  BIND   from  BO_EU_1769762790931  where bindid ='"+JRTWOBINDID+"' ");
					//更新集团数据
					DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt.LYSJZX=(select NVL(sum(LYSJZX), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+JRTWOBINDID+"' ");
					DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt.DYZX=(select NVL(sum(DYZX), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+JRTWOBINDID+"' ");
					DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt."+yf+" =(select NVL(sum("+yf+" ), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+JRTWOBINDID+"' ");
//					bind=DBSql.getString("select  BID   from  BO_EU_NDJYHZM_TJJT  where bindid ='"+JRTHREEBINDID+"' ");
//					DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt.LYSJZX=(select NVL(sum(LYSJZX), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+JRTHREEBINDID+"' ");
//					DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt.LYSJZX=(select NVL(sum(LYSJZX), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+JRTHREEBINDID+"' ");
//					DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt."+yf+" =(select NVL(sum("+yf+" ), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+JRTHREEBINDID+"' ");
//					
//					
//		     DBSql.update("UPDATE BO_TJ_FTJS_MX t2  set   t2.XL_LV2_NM = ( SELECT t1.XL_LV2_NM FROM BO_TJ_XJLLXM_DA t1 WHERE t1.XL_LV3_NM = t2.FTYWLX) WHERE t2.BINDID = '"+BINDID+"' ");
					
				}		       
			  } 
			
			}	
			String ETSql="select * from  BO_TJ_FTJS_MX  where bindid='"+BINDID+"'  and  JRYWX='"+ywx+"'";
			//System.out.println("com.tojoy.apps.fygl.util.baseUtil.hxzxsDG:"+ETSql);         
			List<RowMap> dataLists = DBSql.getMaps(ETSql);
			if  (dataLists != null && dataLists.size() > 0) {
				for (RowMap rowMaps : dataLists) {
					//业务类型二级
				 String	YSZJKM=rowMaps.getString("FTYWLX2");
					
					//结出方业务线
					String	  JRYWX=rowMaps.getString("JRYWX");
					//结出方业务类型
					String	  FTYWLX=rowMaps.getString("FTYWLX");
					//明细人民币金额
					String DETAILED_AMOUNT=rowMaps.getString("JSJE");
					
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
					
					if(BUSINESS_TYPE.equals("个税代扣代缴-利息、股息、红利所得")){
						YSZJKM="财务费用"; 
					}
					if(BUSINESS_TYPE.equals("利息补偿")){
						YSZJKM="财务费用"; 
					}
					
					if(BUSINESS_TYPE.equals("合伙人服务费")){
						YSZJKM="合伙人权益兑付成本"; 
					}
					
					//资金计划BINDID
					String  ONEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+JRYWX+"'   ORDER BY CREATEDATE DESC");		
					//资金集团计划BINDID
					String  TWOBINDID=DBSql.getString("select  bindid  from  BO_EU_1769762790931  where  SSYF='"+result+"'    and  SSJT='"+DBSql.getString("select  SSJT  from  BO_EU_YWXWH  where YWX='"+JRYWX+"'")+"'   ORDER BY CREATEDATE DESC");
					
					//天九集团计划BINDID
					String  THREEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJYHZM_TJJT  where  SSYF='"+result+"'  ORDER BY CREATEDATE DESC");
					
					
					
					
					
//		    				 if(FTYWLX.indexOf("内部")!=-1){
//			    				 //System.out.println("com.tojoy.apps.fygl.util.baseUtil.LYSJZXsql_Ss: 内部"); 
//		    					 if(JRYWX.equals("平台集团")||JRYWX.equals("企服总部")||JRYWX.equals("网科集团")||JRYWX.equals("开发板块")||JRYWX.equals("智慧企服")){
//		    						 JRYWX="智慧企服";
//		    						 SSJT="7e004371-dbf1-4129-a685-140d50924720";
//		    					    }
//		    					 //资金计划BINDID
//			    			       ONEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+JRYWX+"'");		
//			    			     //资金集团计划BINDID
//			    			       TWOBINDID=DBSql.getString("select  bindid  from  BO_EU_1769762790931  where  SSYF='"+result+"'    and  SSJT='"+DBSql.getString("select  SSJT  from  BO_EU_YWXWH  where YWX='"+JRYWX+"'")+"'");
//			    			     
//			    			     //天九集团计划BINDID
//			    			       THREEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJYHZM_TJJT  where  SSYF='"+result+"'");
//			    			     
//		    				     YSZJKM="内部采购";	 
//		    				     LYSJZXsql="update  BO_EU_NDJY_S  set LYSJZX =" +" NVL(LYSJZX, 0)+"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid  in  "+"(select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"')"+"  and ZBMC='"+YSZJKM+"'";
//		    				     DYZXsql="update  BO_EU_NDJY_S  set DYZX =" +" NVL(DYZX, 0)+"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid  in  "+"(select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"')"+"  and ZBMC='"+YSZJKM+"'";
//		    				     yfsql="update  BO_EU_NDJY_S  set "+yf+" =NVL(" +yf+", 0) -"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid  in  "+"(select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"')"+"  and ZBMC='"+YSZJKM+"'";
//		    					 } 
//		    					 if(FTYWLX.indexOf("战略项目企服结算")!=-1){
//		    						 //System.out.println("com.tojoy.apps.fygl.util.baseUtil.LYSJZXsql_Ss: 战略项目企服结算"); 
//		    						 if(JRYWX.equals("平台集团")||JRYWX.equals("企服总部")||JRYWX.equals("网科集团")||JRYWX.equals("开发板块")||JRYWX.equals("智慧企服")){
//		    							 JRYWX="智慧企服";
//			    						 SSJT="7e004371-dbf1-4129-a685-140d50924720";
//			    					    }
//
//			    					 //资金计划BINDID
//				    			       ONEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+JRYWX+"'");		
//				    			     //资金集团计划BINDID
//				    			       TWOBINDID=DBSql.getString("select  bindid  from  BO_EU_1769762790931  where  SSYF='"+result+"'    and  SSJT='"+DBSql.getString("select  SSJT  from  BO_EU_YWXWH  where YWX='"+JRYWX+"'")+"'");
//				    			     
//				    			     //天九集团计划BINDID
//				    			       THREEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJYHZM_TJJT  where  SSYF='"+result+"'");
//				    			     
//		    						 YSZJKM="战略项目企服结算";	 
//		    						 LYSJZXsql="update  BO_EU_NDJY_S  set LYSJZX =" +" NVL(LYSJZX, 0)-"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid  in  "+"(select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"')"+"  and ZBMC='"+YSZJKM+"'";
//		    						 DYZXsql="update  BO_EU_NDJY_S  set DYZX =" +" NVL(DYZX, 0)-"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid  in  "+"(select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"')"+"  and ZBMC='"+YSZJKM+"'";
//		    						 yfsql="update  BO_EU_NDJY_S  set "+yf+" =NVL(" +yf+", 0) -"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid  in  "+"(select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"')"+"  and ZBMC='"+YSZJKM+"'";
//		    					 } 
					
					if(FTYWLX.indexOf("内部")==-1&&FTYWLX.indexOf("战略项目企服结算")==-1){
						//System.out.println("com.tojoy.apps.fygl.util.baseUtil.LYSJZXsql_Ss:不是内部也不是 战略项目企服结算"); 
						if(JRYWX.equals("平台集团")||JRYWX.equals("企服总部")||JRYWX.equals("网科集团")||JRYWX.equals("开发板块")||JRYWX.equals("智慧企服")){
							JRYWX="集团事务";
					      String SSJT="d07454c6-2f05-4e53-ba3b-9f7f88e25d2e";
						}
						//资金计划BINDID
						ONEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+JRYWX+"'  ORDER BY CREATEDATE DESC");		
						//资金集团计划BINDID
						TWOBINDID=DBSql.getString("select  bindid  from  BO_EU_1769762790931  where  SSYF='"+result+"'     and  SSJT='"+DBSql.getString("select  SSJT  from  BO_EU_YWXWH  where YWX='"+JRYWX+"'")+"'  ORDER BY CREATEDATE DESC");
						
						//天九集团计划BINDID
						THREEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJYHZM_TJJT  where  SSYF='"+result+"'  ORDER BY CREATEDATE DESC");
						
						if(ONEBINDID.equals("")||TWOBINDID.equals("")||THREEBINDID.equals("")){
							
							//System.out.println("回写结出执行数_FALSE_BINDID:"+BINDID);
							
							
						}else{
							String	LYSJZXsql="update  BO_EU_NDJY_S  set LYSJZX =" +" NVL(LYSJZX, 0)+"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid  in  "+"(select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+JRYWX+"')"+"  and ZBMC='"+YSZJKM+"'";
							String	 DYZXsql="update  BO_EU_NDJY_S  set DYZX =" +" NVL(DYZX, 0)+"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid  in  "+"(select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+JRYWX+"')"+"  and ZBMC='"+YSZJKM+"'";
							String   yfsql="update  BO_EU_NDJY_S  set "+yf+" =NVL(" +yf+", 0) +"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid  in  "+"(select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+JRYWX+"')"+"  and ZBMC='"+YSZJKM+"'";
							
							
							String    bind=DBSql.getString("select  BIND   from  BO_EU_1769762790931  where bindid ='"+TWOBINDID+"' ");
							
							String  SPDH=generateRandom32Char();
							BO boFkbxm = new BO();
							boFkbxm.set("YWX", JRYWX); // 业务线
							boFkbxm.set("SSJT", JRYWX); // 业务集团
							boFkbxm.set("JE", StringDivideBy10000(DETAILED_AMOUNT)); // 金额
							boFkbxm.set("SSMK", "经营分摊结出执行数-结入"); // 所属月份
							boFkbxm.set("YSZJKM", YSZJKM); //业务类型二级
							boFkbxm.set("SSYF", result); //业务类型二级
							
							boFkbxm.set("SPDH", SPDH+DBSql.getString("select DJBH from  BO_TJ_FTJS_M  where  bindid='"+BINDID+"'")); //业务类型二级
							boFkbxm.set("LYSJZXsql", LYSJZXsql); //业务类型二级
							boFkbxm.set("DYZXsql", DYZXsql); //业务类型二级
							boFkbxm.set("yfsql", yfsql); //业务类型二级
							boFkbxm.set("ZXLX", "0"); //业务类型二级
							SDK.getBOAPI().createDataBO("BO_EU_ZXS_GC", boFkbxm, null);
							
							//System.out.println("com.tojoy.apps.fygl.util.baseUtil.LYSJZXsql_Ss:"+LYSJZXsql);   
							//System.out.println("com.tojoy.apps.fygl.util.baseUtil.DYZXsql_Ss:"+DYZXsql);   
							//System.out.println("com.tojoy.apps.fygl.util.baseUtil.yfsql_Ss:"+yfsql);   
							DBSql.update(LYSJZXsql);
							// DBSql.update(DYZXSql);
							DBSql.update(yfsql); 
							//System.out.println("com.tojoy.apps.fygl.util.baseUtil.hxzxsDG_bind:"+bind);
							//System.out.println("com.tojoy.apps.fygl.util.baseUtil.hxzxsDG_ONEBINDID:"+ONEBINDID+"  sql:"+"update BO_EU_NDJYHZ_JT tgt   set tgt.LYSJZX=(select NVL(sum(LYSJZX), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
							//System.out.println("com.tojoy.apps.fygl.util.baseUtil.hxzxsDG_TWOBINDID:"+TWOBINDID+"  sql:"+"update BO_EU_NDJYHZ_JT tgt   set tgt.DYZX=(select NVL(sum(DYZX), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
							//System.out.println("com.tojoy.apps.fygl.util.baseUtil.hxzxsDG_THREEBINDID:"+TWOBINDID+"  sql:"+"update BO_EU_NDJYHZ_JT tgt   set tgt."+yf+" =(select NVL(sum("+yf+" ), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
							//更新集团数据
							DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt.LYSJZX=(select NVL(sum(LYSJZX), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
							DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt.DYZX=(select NVL(sum(DYZX), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
							DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt."+yf+" =(select NVL(sum("+yf+" ), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
//							bind=DBSql.getString("select  BID   from  BO_EU_NDJYHZM_TJJT  where bindid ='"+THREEBINDID+"' ");
//							DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt.LYSJZX=(select NVL(sum(LYSJZX), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+THREEBINDID+"' ");
//							DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt.LYSJZX=(select NVL(sum(LYSJZX), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+THREEBINDID+"' ");
//							DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt."+yf+" =(select NVL(sum("+yf+" ), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+THREEBINDID+"' ");
//							
							
							hxzxsSumNDDCL(ONEBINDID,"BO_EU_NDJY_S",yf); 
							hxzxsSumNDDCL(TWOBINDID,"BO_EU_NDJYHZ_JT",yf); 
//							hxzxsSumNDDCL(THREEBINDID,"BO_EU_NDJYHZS_TJJT",yf); 
						}
					}	
				}        
			}	
		} 				    
			    
	  
	  
	//回写对公执行数	
	  public static  void  hxzxsDG(String BINDID ,String yf){
	  	//付款类型： 1付款   2还款
	  	 String  PAYMENT_TYPE =  DBSql.getString("select PAYMENT_TYPE from  BO_EU_APMGT_DGM  where  bindid='"+BINDID+"'");
	  	 //业务线
	  	 String  YWX = DBSql.getString("select YWX from  BO_EU_APMGT_DGM  where  bindid='"+BINDID+"'");
	  	 //付款单位
	  	 String  PAYMENT_UNIT = DBSql.getString("select PAYMENT_UNIT from  BO_EU_APMGT_DGM  where  bindid='"+BINDID+"'");
	  	 //收款单位
	  	 String  PAYEE = DBSql.getString("select PAYEE from  BO_EU_APMGT_DGM  where  bindid='"+BINDID+"'");
	  	 
	  	  PAYMENT_UNIT = (PAYMENT_UNIT == null) ? "" : PAYMENT_UNIT;
	      PAYEE = (PAYEE == null) ? "" : PAYEE;
	  	 

	   // 修改后的代码
	      if (
	          ("海南天九叁号飞享管理咨询中心（有限合伙）".equals(PAYMENT_UNIT) && "1".equals(PAYMENT_TYPE)) ||
	          ("海南天九二号飞享管理咨询中心（有限合伙）".equals(PAYMENT_UNIT) && "1".equals(PAYMENT_TYPE)) ||
	          ("海南天九一号飞享管理咨询中心（有限合伙）".equals(PAYMENT_UNIT) && "1".equals(PAYMENT_TYPE)) ||
	          ("海南天九五号飞享管理咨询中心（有限合伙）".equals(PAYMENT_UNIT) && "1".equals(PAYMENT_TYPE))
	      ) {
	          return;
	      }


	  // 修改后的代码
	  	if (
	  	    ("海南天九叁号飞享管理咨询中心（有限合伙）".equals(PAYEE) && "2".equals(PAYMENT_TYPE)) ||
	  	    ("海南天九二号飞享管理咨询中心（有限合伙）".equals(PAYEE) && "2".equals(PAYMENT_TYPE)) ||
	  	    ("海南天九一号飞享管理咨询中心（有限合伙）".equals(PAYEE) && "2".equals(PAYMENT_TYPE)) ||
	  	    ("海南天九五号飞享管理咨询中心（有限合伙）".equals(PAYEE) && "2".equals(PAYMENT_TYPE))
	  	) {
	  	    return;
	  	}

	  	 

	  	
	  	 //集团
	  	 String  SSJT = DBSql.getString("SELECT SSJT from BO_EU_YWXWH  where  ywx='"+YWX+"'");
	  	 String  SPDH = DBSql.getString("select DOCUMENT_NUMBER from  BO_EU_APMGT_DGM  where  bindid='"+BINDID+"'");
	  	 
	       // 获取当前日期
	       LocalDate currentDate = LocalDate.now();
	       
	       // 定义格式化模式为 "yyyy-MM"
	       DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyyMM");
	       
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
	       
	       
	       DBSql.update("UPDATE BO_EU_APMGT_DGPD t2  set   t2.XL_LV2_NM = ( SELECT t1.XL_LV2_NM FROM BO_TJ_XJLLXM_DA t1 WHERE t1.XL_LV3_NM = t2.BUSINESS_TYPE) WHERE t2.BINDID = '"+BINDID+"' ");
	       String ETSql="select BUSINESS_TYPE,DETAILED_AMOUNT,XL_LV2_NM from  BO_EU_APMGT_DGPD  where bindid='"+BINDID+"'  and   BUSINESS_TYPE not in (select YWLX  from  BO_EU_ZXSBQ)   and PURPOSE <> '计入阿米巴人力成本'";
	       //资金计划BINDID
	       String  ONEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"'  ORDER BY CREATEDATE DESC");
	       //资金集团计划BINDID
	       String  TWOBINDID=DBSql.getString("select  bindid  from  BO_EU_1769762790931  where  SSYF='"+result+"'    and  SSJT='"+SSJT+"'  ORDER BY CREATEDATE DESC");
	       
	       //天九集团计划BINDID
	       String  THREEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJYHZM_TJJT  where  SSYF='"+result+"'   ORDER BY CREATEDATE DESC");
//	       String yf=mounthP();
	       
	       if(ONEBINDID.equals("")||TWOBINDID.equals("")||THREEBINDID.equals("")){
		    	 
		    	 //System.out.println("回写对公执行数_FALSE_BINDID:"+BINDID);
		    	   return ;
		       }
	       
	       List<RowMap> dataLists = DBSql.getMaps(ETSql);
	       if  (dataLists != null && dataLists.size() > 0) {
	  			 for (RowMap rowMaps : dataLists) {
	  				 //业务类型二级
	  				 String YSZJKM=rowMaps.getString("XL_LV2_NM");
	  				 //明细人民币金额
	  				 String DETAILED_AMOUNT=rowMaps.getString("DETAILED_AMOUNT");
	  				 
	  				  if(YSZJKM.equals("经营到款")){
	      	        	  YSZJKM="经营收入"; 
	      	          }
	      	          
	      	          if(YSZJKM.equals("内部结算到款")){
	      	        	  YSZJKM="内部结算收入"; 
	      	          }
	      	          if(YSZJKM.equals("战略项目到款")){
	      	        	  YSZJKM="战略项目净到款V3"; 
	      	          }
	      	          
	      	          
	      	          String BUSINESS_TYPE=rowMaps.getString("BUSINESS_TYPE");
	      				if(BUSINESS_TYPE.equals("代收代付款-外籍人员增值税")){
	      					YSZJKM="咨询服务费用"; 
	      				}
	      				
	      				if(BUSINESS_TYPE.equals("代收代付款-外籍人员企业所得税")){
	      					YSZJKM="咨询服务费用"; 
	      				}
	      				
	      				if(BUSINESS_TYPE.equals("个税代扣代缴-劳务报酬所得")){
	      					YSZJKM="劳务费"; 
	      				}
	      				if(BUSINESS_TYPE.equals("个税代扣代缴-离职补偿")){
	      					YSZJKM="招聘解聘费"; 
	      				}
	      				
	      				if(BUSINESS_TYPE.equals("个税代扣代缴-利息、股息、红利所得")){
	      					YSZJKM="财务费用"; 
	      				}
	      				
	      				if(BUSINESS_TYPE.equals("利息补偿")){
							YSZJKM="财务费用"; 
						}
	      				
	      				if(BUSINESS_TYPE.equals("合伙人服务费")){
	    					YSZJKM="合伙人权益兑付成本"; 
	    				}
	      				
	      			  String LYSJZXSql="";	
	      			  String DYZXSql="";	
	      			  String yfSql="";	
	      			 BO boFkbxm = new BO();
	      			   if(PAYMENT_TYPE.equals("1")){
	      		        	  LYSJZXSql="update  BO_EU_NDJY_S  set LYSJZX =" +"NVL( LYSJZX, 0) +"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid  in  "+"(select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"')"+"  and ZBMC='"+YSZJKM+"'";
	      		        	  DYZXSql="update  BO_EU_NDJY_S  set DYZX =" +" NVL( DYZX, 0)+"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid  in  "+"(select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"')"+"  and ZBMC='"+YSZJKM+"'";
	      		        	  yfSql="update  BO_EU_NDJY_S  set "+yf+" =NVL(" +yf+", 0) +"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid  in  "+"(select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"')"+"  and ZBMC='"+YSZJKM+"'";
	      		        	  boFkbxm.set("JE", StringDivideBy10000(DETAILED_AMOUNT)); // 金额
	      			   }else{
	      		        	  LYSJZXSql="update  BO_EU_NDJY_S  set LYSJZX =" +" NVL( LYSJZX, 0)-"+StringDivideBy10000(DETAILED_AMOUNT)  +" where bindid  in  "+"(select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"')"+"  and ZBMC='"+YSZJKM+"'";
	      		        	  DYZXSql="update  BO_EU_NDJY_S  set DYZX =" +" NVL( DYZX, 0)-"+StringDivideBy10000(DETAILED_AMOUNT)  +" where bindid  in  "+"(select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"')"+"  and ZBMC='"+YSZJKM+"'";
	      		        	  yfSql="update  BO_EU_NDJY_S  set "+yf+" =NVL(" +yf+", 0) -"+StringDivideBy10000(DETAILED_AMOUNT)  +" where bindid  in  "+"(select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"')"+"  and ZBMC='"+YSZJKM+"'";
	      		        	  boFkbxm.set("JE", "-"+StringDivideBy10000(DETAILED_AMOUNT)); // 金额 
	      			   }
	      	          
	      	          //System.out.println("com.awspaas.user.apps.fundingplan.util.baseUtil.hxzxsDG_LYSJZXSql:"+LYSJZXSql);
	      	          //System.out.println("com.awspaas.user.apps.fundingplan.util.baseUtil.hxzxsDG_DYZXSql:"+DYZXSql);
	      	          //System.out.println("com.awspaas.user.apps.fundingplan.util.baseUtil.hxzxsDG_yfSql:"+yfSql);
	      	          
	      	          
	     	 		
	    	 		 boFkbxm.set("YWX", YWX); // 业务线
	    	 		 boFkbxm.set("SSJT", SSJT); // 业务集团
	    	 		 
	    	 		 boFkbxm.set("SSMK", "回写对公执行数"); // 所属月份
	    	 		 boFkbxm.set("YSZJKM", YSZJKM); //业务类型二级
	    	 		 boFkbxm.set("SSYF", result); //业务类型二级
	    	 		 boFkbxm.set("LYSJZXsql", LYSJZXSql); //业务类型二级
	    	 		 boFkbxm.set("DYZXsql", DYZXSql); //业务类型二级
	    	 		 boFkbxm.set("yfsql", yfSql); //业务类型二级
	    	 		 boFkbxm.set("ZXLX", "0"); //业务类型二级
	    	 		 boFkbxm.set("SPDH", SPDH); //审批单号
	    	 		 SDK.getBOAPI().createDataBO("BO_EU_ZXS_GC", boFkbxm, null);
	      	          
	      	          DBSql.update(LYSJZXSql);
	      	          // DBSql.update(DYZXSql);
	      	          DBSql.update(yfSql);
	          }	 				    
	      }  
	  	   
	  	   String bind=DBSql.getString("select  BIND   from  BO_EU_1769762790931  where bindid ='"+TWOBINDID+"' ");
	  	   //更新集团数据
	  	   DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt.LYSJZX=(select NVL(sum(LYSJZX), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
	  	   DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt.DYZX=(select NVL(sum(DYZX), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
	  	   DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt."+yf+" =(select NVL(sum("+yf+" ), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
//	  	   bind=DBSql.getString("select  BID   from  BO_EU_NDJYHZM_TJJT  where bindid ='"+THREEBINDID+"' ");
//	  	   DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt.LYSJZX=(select NVL(sum(LYSJZX), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+THREEBINDID+"' ");
//	  	   DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt.LYSJZX=(select NVL(sum(LYSJZX), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+THREEBINDID+"' ");
//	  	   DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt."+yf+" =(select NVL(sum("+yf+" ), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+THREEBINDID+"' ");
	       hxzxsSumNDDCL(ONEBINDID,"BO_EU_NDJY_S",yf); 
	  	   hxzxsSumNDDCL(TWOBINDID,"BO_EU_NDJYHZ_JT",yf); 
//	  	   hxzxsSumNDDCL(THREEBINDID,"BO_EU_NDJYHZS_TJJT",yf); 
	  
	  }

	  //回写员工执行数	
	  public static  void  hxzxsYG(String BINDID ,String yf){
	  	//付款类型： 1付款   2还款
	  	String  PAYMENT_TYPE = DBSql.getString("select PAYMENT_TYPE from  BO_EU_APMGT_YGM  where  bindid='"+BINDID+"'");
	  	//业务线
	  	String  YWX = DBSql.getString("select YWX from  BO_EU_APMGT_YGM  where  bindid='"+BINDID+"'");
	  	 //业务线
	  	//集团
	  	String  SSJT = DBSql.getString("select SSJT from  BO_EU_APMGT_YGM  where  bindid='"+BINDID+"'");
	  	
	  	
	  	 //付款单位
	  	 String  PAYMENT_UNIT =  DBSql.getString("select PAYMENT_UNIT from  BO_EU_APMGT_YGM  where  bindid='"+BINDID+"'");
	  	 //收款单位
	  	 String  PAYEE = DBSql.getString("select PAYEE from  BO_EU_APMGT_YGM  where  bindid='"+BINDID+"'");
	  	 
		  PAYMENT_UNIT = (PAYMENT_UNIT == null) ? "" : PAYMENT_UNIT;
	      PAYEE = (PAYEE == null) ? "" : PAYEE;
	  	 
	  	 if((PAYMENT_UNIT.equals("海南天九叁号飞享管理咨询中心（有限合伙）")&&PAYMENT_TYPE.equals("1"))||(PAYMENT_UNIT.equals("海南天九二号飞享管理咨询中心（有限合伙）")&&PAYMENT_TYPE.equals("1"))||(PAYMENT_UNIT.equals("海南天九一号飞享管理咨询中心（有限合伙）")&&PAYMENT_TYPE.equals("1"))||(PAYMENT_UNIT.equals("海南天九五号飞享管理咨询中心（有限合伙）")&&PAYMENT_TYPE.equals("1"))){
	  	 
	  		 return;
	  	 }
	  	 if((PAYEE.equals("海南天九叁号飞享管理咨询中心（有限合伙）")&&PAYMENT_TYPE.equals("2"))||(PAYEE.equals("海南天九二号飞享管理咨询中心（有限合伙）")&&PAYMENT_TYPE.equals("2"))||(PAYEE.equals("海南天九一号飞享管理咨询中心（有限合伙）")&&PAYMENT_TYPE.equals("2"))||(PAYEE.equals("海南天九五号飞享管理咨询中心（有限合伙）")&&PAYMENT_TYPE.equals("2"))){
	  		 
	  		 return;
	  	 }
	  	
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
	  	
	  	String LV2_NM="UPDATE BO_EU_APMGT_YGPD t2  set   t2.XL_LV2_NM = ( SELECT t1.XL_LV2_NM FROM BO_TJ_XJLLXM_DA t1 WHERE t1.XL_LV3_NM = t2.BUSINESS_TYPE) WHERE t2.BINDID = '"+BINDID+"' ";
	  	DBSql.update(LV2_NM);
	  	
	  	//System.out.println("com.awspaas.user.apps.fundingplan.util.baseUtil.hxzxsYG:"+LV2_NM);
	  	String ETSql="select BUSINESS_TYPE,DETAILED_AMOUNT,XL_LV2_NM from  BO_EU_APMGT_YGPD  where bindid='"+BINDID+"'  and  BUSINESS_TYPE not in (select YWLX  from  BO_EU_ZXSBQ)  and PURPOSE <> '计入阿米巴人力成本'";
	  	//资金计划BINDID
	  	String  ONEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"'  ORDER BY CREATEDATE DESC");
	  	//资金集团计划BINDID
	  	String  TWOBINDID=DBSql.getString("select  bindid  from  BO_EU_1769762790931  where  SSYF='"+result+"'    and  SSJT='"+SSJT+"'  ORDER BY CREATEDATE DESC");
	  	
	  	//天九集团计划BINDID
	  	String  THREEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJYHZM_TJJT  where  SSYF='"+result+"'  ORDER BY CREATEDATE DESC");
//	  	 String yf=mounthP();
	  	 
	  	 if(ONEBINDID.equals("")||TWOBINDID.equals("")||THREEBINDID.equals("")){
	    	 
	    	 //System.out.println("回写员工执行数_FALSE_BINDID:"+BINDID);
	    	   return ;
	       }
	       
	  	 
	  	List<RowMap> dataLists = DBSql.getMaps(ETSql);
	  	if  (dataLists != null && dataLists.size() > 0) {
	  		for (RowMap rowMaps : dataLists) {
	  			//业务类型二级
	  			String YSZJKM=rowMaps.getString("XL_LV2_NM");
	  			//明细人民币金额
	  			String DETAILED_AMOUNT=rowMaps.getString("DETAILED_AMOUNT");
	  			
	  			if(YSZJKM.equals("经营到款")){
	  				YSZJKM="经营收入"; 
	  			}
	  			
	  			if(YSZJKM.equals("内部结算到款")){
	  				YSZJKM="内部结算收入"; 
	  			}
	  			if(YSZJKM.equals("战略项目到款")){
	  				YSZJKM="战略项目净到款V3"; 
	  			}
	  			String BUSINESS_TYPE=rowMaps.getString("BUSINESS_TYPE");
	  			if(BUSINESS_TYPE.equals("代收代付款-外籍人员增值税")){
	  				YSZJKM="咨询服务费用"; 
	  			}
	  			
	  			if(BUSINESS_TYPE.equals("代收代付款-外籍人员企业所得税")){
	  				YSZJKM="咨询服务费用"; 
	  			}
	  			
	  			if(BUSINESS_TYPE.equals("个税代扣代缴-劳务报酬所得")){
	  				YSZJKM="劳务费"; 
	  			}
	  			if(BUSINESS_TYPE.equals("个税代扣代缴-离职补偿")){
	  				YSZJKM="招聘解聘费"; 
	  			}
	  			
	  			if(BUSINESS_TYPE.equals("个税代扣代缴-利息、股息、红利所得")){
	  				YSZJKM="财务费用"; 
	  			}
	  			if(BUSINESS_TYPE.equals("利息补偿")){
					YSZJKM="财务费用"; 
				}
	  		     
	  			if(BUSINESS_TYPE.equals("合伙人服务费")){
					YSZJKM="合伙人权益兑付成本"; 
				}
	  			  String LYSJZXSql="";	
	  			  String DYZXSql="";	
	  			  String yfSql="";	
	  			 BO boFkbxm = new BO();
	  	          if(PAYMENT_TYPE.equals("1")){
	  	        	  LYSJZXSql="update  BO_EU_NDJY_S  set LYSJZX =" +"NVL( LYSJZX, 0) +"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid  in  "+"(select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"')"+"  and ZBMC='"+YSZJKM+"'";
	  	        	  DYZXSql="update  BO_EU_NDJY_S  set DYZX =" +" NVL( DYZX, 0)+"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid  in  "+"(select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"')"+"  and ZBMC='"+YSZJKM+"'";
	  	        	  yfSql="update  BO_EU_NDJY_S  set "+yf+" =NVL(" +yf+", 0) +"+StringDivideBy10000(DETAILED_AMOUNT) +" where bindid  in  "+"(select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"')"+"  and ZBMC='"+YSZJKM+"'";
	  	        	 boFkbxm.set("JE", StringDivideBy10000(DETAILED_AMOUNT)); // 金额
	  	          }else{
	  	        	  LYSJZXSql="update  BO_EU_NDJY_S  set LYSJZX =" +" NVL( LYSJZX, 0)-"+StringDivideBy10000(DETAILED_AMOUNT)  +" where bindid  in  "+"(select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"')"+"  and ZBMC='"+YSZJKM+"'";
	  	        	  DYZXSql="update  BO_EU_NDJY_S  set DYZX =" +" NVL( DYZX, 0)-"+StringDivideBy10000(DETAILED_AMOUNT)  +" where bindid  in  "+"(select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"')"+"  and ZBMC='"+YSZJKM+"'";
	  	        	  yfSql="update  BO_EU_NDJY_S  set "+yf+" =NVL(" +yf+", 0) -"+StringDivideBy10000(DETAILED_AMOUNT)  +" where bindid  in  "+"(select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"')"+"  and ZBMC='"+YSZJKM+"'";
	  	        	 boFkbxm.set("JE", "-"+StringDivideBy10000(DETAILED_AMOUNT)); // 金额
	  	             
	  	          }
	  	          
	  	          //System.out.println("com.awspaas.user.apps.fundingplan.util.baseUtil.hxzxsYG_LYSJZXSql:"+LYSJZXSql);
	  	          //System.out.println("com.awspaas.user.apps.fundingplan.util.baseUtil.hxzxsYG_DYZXSql:"+DYZXSql);
	  	          //System.out.println("com.awspaas.user.apps.fundingplan.util.baseUtil.hxzxsYG_yfSql:"+yfSql);
	  	          
	  	          
	  	          
	  		  	 String  SPDH = DBSql.getString("select DOCUMENT_NUMBER from  BO_EU_APMGT_YGM  where  bindid='"+BINDID+"'");
		
	    	 		 boFkbxm.set("YWX", YWX); // 业务线
	    	 		 boFkbxm.set("SSJT", SSJT); // 业务集团
	    	 		
	    	 		 boFkbxm.set("SSMK", "回写员工执行数"); // 所属月份
	    	 		 boFkbxm.set("YSZJKM", YSZJKM); //业务类型二级
	    	 		 boFkbxm.set("SSYF", result); //业务类型二级
	    	 		 boFkbxm.set("JE", StringDivideBy10000(DETAILED_AMOUNT)); //金额
	    	 		 boFkbxm.set("LYSJZXsql", LYSJZXSql); //业务类型二级
	    	 		 boFkbxm.set("DYZXsql", DYZXSql); //业务类型二级
	    	 		 boFkbxm.set("yfsql", yfSql); //业务类型二级
	    	 		 boFkbxm.set("ZXLX", "0"); //业务类型二级
	    	 		 boFkbxm.set("SPDH", SPDH); //业务类型二级
	    	 		 SDK.getBOAPI().createDataBO("BO_EU_ZXS_GC", boFkbxm, null);
	  	          
	  	          
	  	          DBSql.update(LYSJZXSql);
	  	          // DBSql.update(DYZXSql);
	  	          DBSql.update(yfSql);
	  		}	 				    
	  	}  
	  	
	  	
	  	
	  	
	  	
	  	String bind=DBSql.getString("select  BIND   from  BO_EU_1769762790931  where bindid ='"+TWOBINDID+"' ");
	  	//更新集团数据
	  	DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt.LYSJZX=(select NVL(sum(LYSJZX), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
	  	DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt.DYZX=(select NVL(sum(DYZX), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
	  	DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt.LYSJZX=(select NVL(sum(LYSJZX), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
	  	//更新天九数据
//	  	DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt.LYSJZX=(select NVL(sum(LYSJZX), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+THREEBINDID+"' ");
//	  	DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt.DYZX=(select NVL(sum(DYZX), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+THREEBINDID+"' ");
//	  	DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt."+yf+" =(select NVL(sum("+yf+" ), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+THREEBINDID+"' ");
//	    
	    	hxzxsSumNDDCL(ONEBINDID,"BO_EU_NDJY_S",yf); 
		   hxzxsSumNDDCL(TWOBINDID,"BO_EU_NDJYHZ_JT",yf); 
//		   hxzxsSumNDDCL(THREEBINDID,"BO_EU_NDJYHZS_TJJT",yf); 
	  }	

     
	    /**
	     * 控股总部服务费结算方案
	     */
	    public static  void  hxzxsZBFW(String BINDID ){ 
	    	
	    	

	        //获取bindId 
	   	 String  JSYF=DBSql.getString("select JSYF from  BO_EU_KGJS_M  where bindid='"+BINDID+"' ");
	 	 String ETSql="select * from  BO_EU_KJGJS_S  where bindid='"+BINDID+"' ";
	 	 String yf= baseUtil.extractMonth(JSYF); 
	 	
	 	String result;
	 	result=DBSql.getString("select SSYF from  BO_EU_KGJS_M  where bindid='"+BINDID+"' ");
//	 	// 获取当前日期
//	 	LocalDate currentDate = LocalDate.now();
//	 	int currentYear = currentDate.getYear();
//	 	int currentMonth = currentDate.getMonthValue(); 
//		if (currentMonth < 3) {
//			// 如果当前月份小于3，输出（当前年-1）'03'-'当前年' '02'
//			String startYear = String.valueOf(currentYear - 1);
//			result = startYear + "03-" + currentYear + "02";
//		} else {
//			// 如果当前月份大于3，输出'2026' '03'-'2027' '02'
//			String startYear = String.valueOf(currentYear);
//			String endYear = String.valueOf(currentYear + 1);
//			result = startYear + "03-" + endYear + "02";
//		}
	 	 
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
	 			String  TWOBINDID=DBSql.getString("select  bindid  from  BO_EU_1769762790931  where  SSYF='"+result+"'    and  SSJT='"+SSJT+"'  ORDER BY CREATEDATE DESC");
	 			
	 			//天九集团计划BINDID
	 			String  THREEBINDID=DBSql.getString("select  bindid  from  BO_EU_NDJYHZM_TJJT  where  SSYF='"+result+"'  ORDER BY CREATEDATE DESC");
	 	
	 			String YSZJKM="总部管理费分摊";
	 		     if(YWX.endsWith("集团事务")){
	 		    	LYSJZXsql="update  BO_EU_NDJY_S  set LYSJZX =" +"  NVL(LYSJZX, 0)-"+DETAILED_AMOUNT +" where bindid  in  "+"(select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"')"+"  and ZBMC='"+YSZJKM+"'";
	 		    	DYZXsql="update  BO_EU_NDJY_S  set DYZX =" +"  NVL(DYZX, 0)-"+DETAILED_AMOUNT  +" where bindid  in  "+"(select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"')"+"  and ZBMC='"+YSZJKM+"'";
	 		    	yfsql="update  BO_EU_NDJY_S  set "+yf+" = NVL(" +yf+", 0) -"+DETAILED_AMOUNT  +" where bindid  in  "+"(select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"')"+"  and ZBMC='"+YSZJKM+"'";
		   	         
	 		     }else{
	 		    	LYSJZXsql="update  BO_EU_NDJY_S  set LYSJZX =" +" NVL( LYSJZX, 0)+"+DETAILED_AMOUNT +" where bindid  in  "+"(select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"')"+"  and ZBMC='"+YSZJKM+"'";
	 		    	 DYZXsql="update  BO_EU_NDJY_S  set DYZX =" +"  NVL(DYZX, 0)+"+DETAILED_AMOUNT +" where bindid  in  "+"(select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"')"+"  and ZBMC='"+YSZJKM+"'";
	 		    	yfsql="update  BO_EU_NDJY_S  set "+yf+" = NVL(" +yf+", 0) +"+DETAILED_AMOUNT +" where bindid  in  "+"(select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"')"+"  and ZBMC='"+YSZJKM+"'";
	  	   	         
	 		     }
	 		     
	 		    //System.out.println("com.tojoy.apps.fundingplan.event.KGJSApplyCompletedAfterTH.LYSJZXsql:"+LYSJZXsql);   
	 			 //System.out.println("com.tojoy.apps.fundingplan.event.KGJSApplyCompletedAfterTH.DYZXsql:"+DYZXsql);   
	 			 //System.out.println("com.tojoy.apps.fundingplan.event.KGJSApplyCompletedAfterTHl.yfsql:"+yfsql);   
	 			 //System.out.println("com.tojoy.apps.fundingplan.event.KGJSApplyCompletedAfterTHl.ONEBINDID:"+ONEBINDID);   
	 			 //System.out.println("com.tojoy.apps.fundingplan.event.KGJSApplyCompletedAfterTHl.ONEBINDIDsql:"+"select  bindid  from  BO_EU_NDJY_M  where  SSYF='"+result+"'  and  TBZX='"+YWX+"'  ORDER BY CREATEDATE DESC");   
	 			 //System.out.println("com.tojoy.apps.fundingplan.event.KGJSApplyCompletedAfterTHl.TWOBINDID:"+TWOBINDID);   
	 			 //System.out.println("com.tojoy.apps.fundingplan.event.KGJSApplyCompletedAfterTHl.TWOBINDIDsql:"+"select  bindid  from  BO_EU_1769762790931  where  SSYF='"+result+"'     and  SSJT='"+SSJT+"'   ORDER BY CREATEDATE DESC");   
	 			 //System.out.println("com.tojoy.apps.fundingplan.event.KGJSApplyCompletedAfterTHl.THREEBINDID:"+THREEBINDID);   
	 			 //System.out.println("com.tojoy.apps.fundingplan.event.KGJSApplyCompletedAfterTHl.THREEBINDIDsql:"+"select  bindid  from  BO_EU_NDJYHZM_TJJT  where  SSYF='"+result+"'  ORDER BY CREATEDATE DESC");   
	 			 DBSql.update(LYSJZXsql);
	 			 DBSql.update(DYZXsql);
	 			 DBSql.update(yfsql);
	 		     
	 			String bind=DBSql.getString("select  BIND   from  BO_EU_1769762790931  where bindid ='"+TWOBINDID+"' ");
	 			//更新集团数据
	 			DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt.LYSJZX=(select NVL(sum(LYSJZX), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
	 			DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt.DYZX=(select NVL(sum(DYZX), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
	 			DBSql.update("update BO_EU_NDJYHZ_JT tgt   set tgt.LYSJZX=(select NVL(sum(LYSJZX), 0) from BO_EU_NDJY_S ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+TWOBINDID+"' ");
	 			//更新天九数据
//	 			DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt.LYSJZX=(select NVL(sum(LYSJZX), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+THREEBINDID+"' ");
//	 			DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt.DYZX=(select NVL(sum(DYZX), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+THREEBINDID+"' ");
//	 			DBSql.update("update BO_EU_NDJYHZS_TJJT  tgt   set tgt."+yf+" =(select NVL(sum("+yf+" ), 0) from BO_EU_NDJYHZ_JT ys  where  tgt.ZBMC=ys.ZBMC  and  ys.bindid in "+bind+" )  where tgt.bindid='"+THREEBINDID+"' ");
//	 		 
	 		}
	 	}
	    
	    
	    
	    }
	  
	  
	    /**
	     * 根据年月字符串查询当月数据
	     * @param yearMonthStr 格式为 yyyyMM 的字符串，如 "202603"
	     */
	    public static String  queryDataByMonth(String yearMonthStr,String d,String table) {
	        // 1. 参数校验与解析
	    	if (yearMonthStr == null || yearMonthStr.length() != 6) {
	            System.err.println("输入格式错误，请输入6位年月字符串，例如：202603");
	            return "输入格式错误，请输入6位年月字符串，例如：202603";
	        }
	    	// 使用 YearMonth 解析，自动处理合法性检查（如13月等）
            YearMonth ym = YearMonth.parse(yearMonthStr, java.time.format.DateTimeFormatter.ofPattern("yyyyMM"));
            
            // 2. 计算当月的起始日和结束日
            LocalDate startDate = ym.atDay(1);
            LocalDate endDate = ym.atEndOfMonth();

            //System.out.println("正在查询 " + ym + " 的数据，范围: " + startDate + " 至 " + endDate);
            // 3. 构建 SQL 并使用 PreparedStatement 防止注入
            // 假设表名为 A，日期字段为 d
            String yearMonthStrsql = "SELECT * FROM "+table+" WHERE " +d +" >= TO_DATE('"+startDate+"', 'YYYY-MM-DD')  AND " +d +" <= TO_DATE('"+endDate+"  23:59:59', 'YYYY-MM-DD HH24:MI:SS')  ";
            
            return  yearMonthStrsql;
	    
	    }
	    /**
	     * 根据年月字符串查询当月数据
	     * @param yearMonthStr 格式为 yyyyMM 的字符串，如 "202603"
	     */
	    public static String  queryDataByMonthDR(String yearMonthStr,String d,String table) {
	    	// 1. 参数校验与解析
	    	if (yearMonthStr == null || yearMonthStr.length() != 6) {
	    		System.err.println("输入格式错误，请输入6位年月字符串，例如：202603");
	    		return "输入格式错误，请输入6位年月字符串，例如：202603";
	    	}
	    	// 使用 YearMonth 解析，自动处理合法性检查（如13月等）
	    	YearMonth ym = YearMonth.parse(yearMonthStr, java.time.format.DateTimeFormatter.ofPattern("yyyyMM"));
	    	
	    	// 2. 计算当月的起始日和结束日
	    	LocalDate startDate = ym.atDay(1);
	    	LocalDate endDate = ym.atEndOfMonth();
	    	
	    	//System.out.println("正在查询 " + ym + " 的数据，范围: " + startDate + " 至 " + endDate);
	    	// 3. 构建 SQL 并使用 PreparedStatement 防止注入
	    	// 假设表名为 A，日期字段为 d
	    	String yearMonthStrsql = "SELECT * FROM "+table+" WHERE TO_DATE(" +d +", 'YYYY-MM-DD') >= TO_DATE('"+startDate+"', 'YYYY-MM-DD')  AND TO_DATE(" +d +", 'YYYY-MM-DD') <= TO_DATE('"+endDate+"  23:59:59', 'YYYY-MM-DD HH24:MI:SS') ";
	    	
	    	return  yearMonthStrsql;
	    	
	    }
	  
	  
	    public static String extractMonth(String dateStr) {
	        if (dateStr == null || dateStr.length() < 6) {
	            throw new IllegalArgumentException("输入必须是至少6位的字符串");
	        }
	        // 截取最后两位作为月份
	        String monthStr = dateStr.substring(dateStr.length() - 2);
	        int month=0;
	        try {
	            // 转换为整数，自动去除前导零
	        	month= Integer.parseInt(monthStr);
	        } catch (NumberFormatException e) {
	            throw new IllegalArgumentException("月份部分不是有效的数字");
	        }
	        
	      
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
	//获取需要回写的月份
	   public static String GetMounthP(String date) {
	        if (date == null || date.length() < 7) {
	        	return "";
	        }
	        int month = 0;
	        try {
	        	month = Integer.parseInt(date.substring(5, 7)); // 从索引 5 开始，取 2 个字符
	        } catch (NumberFormatException e) {
	        	return "";
	        }
	        //System.out.println(month); // 输出：03
	      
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
		
		
		//需要回写的月份
		public static void UpdateData(String bindId,String table){
			

	        
	        DBSql.update("update  "+table+"  set  LYSJZX=NVL(ONEM, 0) + NVL(TWOM, 0) + NVL(THREEM, 0) + NVL(FOURM, 0) + NVL(FIVEM, 0) + NVL(SIXM, 0) + NVL(SEVENM, 0) + NVL(EIGHTM, 0) + NVL(NINEM, 0) + NVL(TENM, 0) + NVL(ELEVENM, 0) + NVL(TWELVEM, 0) where  BINDID='"+bindId+"' ");
	        DBSql.update("update  "+table+"  set  LYSJZX=(select sum(LYSJZX) from "+table+" where BINDID='"+bindId+"' and BM  like '%2.8.%' )   where BM='2.8' and BINDID='"+bindId+"' ");
	        
	        DBSql.update("update  "+table+"  set  LYSJZX=(select sum(LYSJZX) from "+table+" where BINDID='"+bindId+"' and BM  in ('2.1','2.2','2.3','2.4','2.9','2.10'))-(select sum(LYSJZX) from "+table+" where BINDID='"+bindId+"' and BM  in ('2.5','2.6','2.7','2.8','2.11'))   where BM='2.12' and BINDID='"+bindId+"' ");
	       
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
	    	
	      

	        String ETSql="select  NVL(LYSJZX, 0) AS LYSJZX, NVL(NDYSHJ, 0) AS NDYSHJ from  "+table+"  where bindid='"+bindId+"' ";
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
	    	 	            //System.out.println(NDYSHJ + " 大于 0");
	    	 	           NDYSDC=LYSJZX.divide(NDYSHJ, 6, RoundingMode.HALF_UP);
	    	 	           NDYSDC=NDYSDC.multiply(new BigDecimal("100")).setScale(6, RoundingMode.HALF_UP);
	    	 	            
	    	 	        } else if (result == 0) {
	    	 	        	 NDYSDC=new BigDecimal("0");
	    	 	        } else {
	    	 	            //System.out.println(NDYSHJ + " 小于 0");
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
	         
	    
		}
		
		
		
		
		

		 public static void saveAfterZXHX( String bindId,String tableName) throws Exception {
		        
		      
		       
			 
			 //未来一个月
		        String ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来两个月
		        String TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来三个月
		        String THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来四个月
		        String FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来五个月
		        String FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来六个月
		        String SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来七个月
		        String SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来八个月
		        String EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来九个月
		        String NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来十个月
		        String TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来十一个月
		        String ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        //未来十二个月
		        String TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.3.1')");
		        DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1.3' ");
		        

		 
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
		        DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1.4' ");
		        
		       

		        //未来一个月
		    	         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来两个月
		    	         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来三个月
		    	         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来四个月
		    	         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来五个月
		    	         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来六个月
		    	         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来七个月
		    	         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来八个月
		    	         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来九个月
		    	         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来十个月
		    	         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来十一个月
		    	         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        //未来十二个月
		    	         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.5.1','2.1.5.2')");
		    	        DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1.5' "); 
		                
		    	        //未来一个月
		   	         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来两个月
		   	         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来三个月
		   	         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来四个月
		   	         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来五个月
		   	         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来六个月
		   	         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来七个月
		   	         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来八个月
		   	         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来九个月
		   	         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来十个月
		   	         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来十一个月
		   	         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        //未来十二个月
		   	         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
		   	        DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1.6' ");
		   	
		   	     //未来一个月
			         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来两个月
			         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来三个月
			         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来四个月
			         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来五个月
			         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来六个月
			         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来七个月
			         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来八个月
			         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来九个月
			         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来十个月
			         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来十一个月
			         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        //未来十二个月
			         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
			        DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1.7' ");
			
			        
			        
			        //未来一个月
			         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来两个月
			         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来三个月
			         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来四个月
			         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来五个月
			         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来六个月
			         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来七个月
			         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来八个月
			         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来九个月
			         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来十个月
			         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来十一个月
			         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        //未来十二个月
			         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
			        DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1.8.1' ");
			        
	      //未来一个月
	      ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	     //未来两个月
	      TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	     //未来三个月
	      THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	     //未来四个月
	      FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	     //未来五个月
	      FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	     //未来六个月
	      SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	     //未来七个月
	      SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	     //未来八个月
	      EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	     //未来九个月
	      NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	     //未来十个月
	      TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	     //未来十一个月
	      ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	     //未来十二个月
	      TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
	     DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1.8.2' ");
	     
			 //未来一个月
			 ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
			//未来两个月
			 TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
			//未来三个月
			 THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
			//未来四个月
			 FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
			//未来五个月
			 FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
			//未来六个月
			 SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
			//未来七个月
			 SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
			//未来八个月
			 EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
			//未来九个月
			 NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
			//未来十个月
			 TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
			//未来十一个月
			 ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
			//未来十二个月
			 TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3')");
			DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1.8.3' ");
			 
			
			        //未来一个月
			 ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来两个月
			 TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来三个月
			 THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来四个月
			 FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来五个月
			 FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来六个月
			 SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来七个月
			 SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来八个月
			 EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来九个月
			 NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来十个月
			 TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来十一个月
			 ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			//未来十二个月
			 TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.4.1')");
			DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1.8.4' ");
	      
			        //未来一个月
			 ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来两个月
			 TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来三个月
			 THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来四个月
			 FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来五个月
			 FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来六个月
			 SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来七个月
			 SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来八个月
			 EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来九个月
			 NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来十个月
			 TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来十一个月
			 ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			//未来十二个月
			 TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
			DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1.8.5' ");

			
			        //未来一个月
			 ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来两个月
			 TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来三个月
			 THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来四个月
			 FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来五个月
			 FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来六个月
			 SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来七个月
			 SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来八个月
			 EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来九个月
			 NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来十个月
			 TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来十一个月
			 ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			//未来十二个月
			 TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
			DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1.8.6' ");
	     
			
			        //未来一个月
			    ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来两个月
			    TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来三个月
			    THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来四个月
			    FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来五个月
			    FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来六个月
			    SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来七个月
			    SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来八个月
			    EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来九个月
			    NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来十个月
			    TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来十一个月
			    ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   //未来十二个月
			    TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
			   DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1.8' ");
			   
			   
			           //未来一个月
			    ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9','2.1.7','2.1.8','2.1.9')");
			   //未来两个月
			    TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   //未来三个月
			    THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   //未来四个月
			    FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   //未来五个月
			    FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   //未来六个月
			    SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   //未来七个月
			    SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   //未来八个月
			    EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   //未来九个月
			    NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   //未来十个月
			    TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   //未来十一个月
			    ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   //未来十二个月
			    TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
			   DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.1' ");
			   
		         //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
		        DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.2.1.1' ");
		       
		           //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
				        DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM ='2.2.1.2' ");
				        
				        
				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1.1')");
				        DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.1') ");
				        
				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
				        DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.2') ");
				        
				        
				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
				        DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.3') ");
				        
				        
	                 //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
		        DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.4') ");
		        
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
		        DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.5') ");

	            
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
		        DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1.6') ");
		         
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
		        DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.1') ");
		        
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1.1')");
		        DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.2.1') ");
		        
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
		        DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.2.2') ");
		        
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
		        DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.2.3') ");
		        
		        
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
		        DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.2.4') ");
		        
		        
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
		        DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.2') ");
		        
		      //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
		        DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.1') ");
		        
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.2.1')");
		        DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.2') ");
		        
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
		        DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.3') ");
		        
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.4.1')");
		        
		         DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.4') ");
		        
		      //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
		        DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.5') ");
		      
		         
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
		        DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.6') ");
		        
		        
		      //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
		        DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.7') ");
		        
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
		        DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.8') ");
		        
		        
		      //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
		        DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.9') ");
		        
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
		        DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.10') ");
		        
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
		        DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.11') ");
		        
		      //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
		        DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.12') ");
		        
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
		        DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3.13') ");
		        
		        
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
		        DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.3') ");
		        
		        
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
		        DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.4.1') ");
		        
		        
		      //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
		        DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.4.2') ");
		        
		        
						        
					            //未来一个月
					     ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来两个月
					     TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来三个月
					     THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来四个月
					     FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来五个月
					     FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来六个月
					     SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来七个月
					     SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来八个月
					     EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来九个月
					     NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来十个月
					     TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来十一个月
					     ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    //未来十二个月
					     TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
					    DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.4.3') ");
					    
					    
					    
					  //未来一个月
					    ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来两个月
					    TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来三个月
					    THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来四个月
					    FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来五个月
					    FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来六个月
					    SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来七个月
					    SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来八个月
					    EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来九个月
					    NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来十个月
					    TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来十一个月
					    ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   //未来十二个月
					    TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
					   DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3.4') ");
					   
					 //未来一个月
					   ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来两个月
					   TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来三个月
					   THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来四个月
					   FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来五个月
					   FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来六个月
					   SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来七个月
					   SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来八个月
					   EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来九个月
					   NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来十个月
					   TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来十一个月
					   ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  //未来十二个月
					   TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
					  DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1.3') ");
					  
					  //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
				        DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.1') ");
				        
				        
				           //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
				        DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.2') ");
				        
				        
				      //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
				        DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.3') ");
				        
				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.4.1','2.2.4.2')");
				        DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.4') ");
				        
				        
				      //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.5.1','2.2.5.2','2.2.5.3','2.2.5.4','2.2.5.5')");
				        DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.5') ");
				        
				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
				        DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.1') ");
				   
				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
				        DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.2') ");
				   
					 
				      //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
				        DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.3') ");
				   
					

				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
				        DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.4') ");
				   
					
				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
				        DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.5') ");
				   
					
				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
				        DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.6.6') ");
				   
					

				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
				        DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2.6') ");
				   
					


				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
				        DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2.2') ");
				   
				        //未来一个月
				         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来两个月
				         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来三个月
				         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来四个月
				         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来五个月
				         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来六个月
				         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来七个月
				         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来八个月
				         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来九个月
				         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来十个月
				         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来十一个月
				         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        //未来十二个月
				         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
				        DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('2') ");
			            
				        
				        
				        
		                DBSql.update("UPDATE   "+tableName+"  SET ONEM= (SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(ONEM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
						DBSql.update("UPDATE   "+tableName+"  SET TWOM= (SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(TWOM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
						DBSql.update("UPDATE   "+tableName+"  SET THREEM= (SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(THREEM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");    
						DBSql.update("UPDATE   "+tableName+"  SET FOURM= (SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(FOURM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
						DBSql.update("UPDATE   "+tableName+"  SET FIVEM= (SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(FIVEM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
						DBSql.update("UPDATE   "+tableName+"  SET SIXM= (SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(SIXM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
						DBSql.update("UPDATE   "+tableName+"  SET SEVENM= (SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(SEVENM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
						DBSql.update("UPDATE   "+tableName+"  SET EIGHTM= (SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
						DBSql.update("UPDATE   "+tableName+"  SET NINEM= (SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(NINEM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
						DBSql.update("UPDATE   "+tableName+"  SET TENM= (SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(TENM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
						DBSql.update("UPDATE   "+tableName+"  SET ELEVENM= (SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
						DBSql.update("UPDATE   "+tableName+"  SET TWELVEM= (SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
						
			        
			        DBSql.update("UPDATE "+tableName+"  SET HJM = (SELECT HJM FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT HJM FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableName+"  SET ONEM = (SELECT ONEM FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT ONEM FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableName+"  SET TWOM = (SELECT TWOM FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT TWOM FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableName+"  SET THREEM = (SELECT THREEM FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT THREEM FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableName+"  SET FOURM = (SELECT FOURM FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT FOURM FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableName+"  SET FIVEM = (SELECT FIVEM FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT FIVEM FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableName+"  SET SIXM = (SELECT SIXM FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT SIXM FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableName+"  SET SEVENM = (SELECT SEVENM FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT SEVENM FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableName+"  SET EIGHTM = (SELECT EIGHTM FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT EIGHTM FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableName+"  SET NINEM = (SELECT NINEM FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT NINEM FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableName+"  SET TENM = (SELECT TENM FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT TENM FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableName+"  SET ELEVENM = (SELECT ELEVENM FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT ELEVENM FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableName+"  SET TWELVEM = (SELECT TWELVEM FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT TWELVEM FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
                    
			        
			        
			        
 //System.out.println("UPDATE   "+tableName+"  SET ONEM= (SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(ONEM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
			        
			        DBSql.update("UPDATE   "+tableName+"  SET ONEM= (SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(ONEM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
			        DBSql.update("UPDATE   "+tableName+"  SET TWOM= (SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(TWOM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
			        DBSql.update("UPDATE   "+tableName+"  SET THREEM= (SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(THREEM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");    
			        DBSql.update("UPDATE   "+tableName+"  SET FOURM= (SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(FOURM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
			        DBSql.update("UPDATE   "+tableName+"  SET FIVEM= (SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(FIVEM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
			        DBSql.update("UPDATE   "+tableName+"  SET SIXM= (SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(SIXM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
			        DBSql.update("UPDATE   "+tableName+"  SET SEVENM= (SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(SEVENM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
			        DBSql.update("UPDATE   "+tableName+"  SET EIGHTM= (SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
			        DBSql.update("UPDATE   "+tableName+"  SET NINEM= (SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(NINEM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
			        DBSql.update("UPDATE   "+tableName+"  SET TENM= (SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(TENM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
			        DBSql.update("UPDATE   "+tableName+"  SET ELEVENM= (SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
			        DBSql.update("UPDATE   "+tableName+"  SET TWELVEM= (SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
			        
			        DBSql.update("UPDATE "+tableName+"  SET HJ = (SELECT HJ FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT HJ FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableName+"  SET ONEM = (SELECT ONEM FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT ONEM FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableName+"  SET TWOM = (SELECT TWOM FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT TWOM FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableName+"  SET THREEM = (SELECT THREEM FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT THREEM FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableName+"  SET FOURM = (SELECT FOURM FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT FOURM FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableName+"  SET FIVEM = (SELECT FIVEM FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT FIVEM FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableName+"  SET SIXM = (SELECT SIXM FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT SIXM FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableName+"  SET SEVENM = (SELECT SEVENM FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT SEVENM FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableName+"  SET EIGHTM = (SELECT EIGHTM FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT EIGHTM FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableName+"  SET NINEM = (SELECT NINEM FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT NINEM FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableName+"  SET TENM = (SELECT TENM FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT TENM FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableName+"  SET ELEVENM = (SELECT ELEVENM FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT ELEVENM FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("UPDATE "+tableName+"  SET TWELVEM = (SELECT TWELVEM FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT TWELVEM FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
			        DBSql.update("update "+tableName+" set  HJ=NVL(ONEM, 0) + NVL(TWOM, 0) + NVL(THREEM, 0) + NVL(FOURM, 0) + NVL(FIVEM, 0) + NVL(SIXM, 0) + NVL(SEVENM, 0) + NVL(EIGHTM, 0) + NVL(NINEM, 0) + NVL(TENM, 0) + NVL(ELEVENM, 0) + NVL(TWELVEM, 0)  where  BINDID='"+bindId+"'");

		      

	                DBSql.update("UPDATE   "+tableName+"  SET ONEM= (SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(ONEM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
					DBSql.update("UPDATE   "+tableName+"  SET TWOM= (SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(TWOM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
					DBSql.update("UPDATE   "+tableName+"  SET THREEM= (SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(THREEM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");    
					DBSql.update("UPDATE   "+tableName+"  SET FOURM= (SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(FOURM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
					DBSql.update("UPDATE   "+tableName+"  SET FIVEM= (SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(FIVEM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
					DBSql.update("UPDATE   "+tableName+"  SET SIXM= (SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(SIXM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
					DBSql.update("UPDATE   "+tableName+"  SET SEVENM= (SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(SEVENM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
					DBSql.update("UPDATE   "+tableName+"  SET EIGHTM= (SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
					DBSql.update("UPDATE   "+tableName+"  SET NINEM= (SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(NINEM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
					DBSql.update("UPDATE   "+tableName+"  SET TENM= (SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(TENM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
					DBSql.update("UPDATE   "+tableName+"  SET ELEVENM= (SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
					DBSql.update("UPDATE   "+tableName+"  SET TWELVEM= (SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.2.1.3','2.2.6.6','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='3.4'");
					
		        
		        DBSql.update("UPDATE "+tableName+"  SET HJM = (SELECT HJM FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT HJM FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE "+tableName+"  SET ONEM = (SELECT ONEM FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT ONEM FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE "+tableName+"  SET TWOM = (SELECT TWOM FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT TWOM FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE "+tableName+"  SET THREEM = (SELECT THREEM FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT THREEM FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE "+tableName+"  SET FOURM = (SELECT FOURM FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT FOURM FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE "+tableName+"  SET FIVEM = (SELECT FIVEM FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT FIVEM FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE "+tableName+"  SET SIXM = (SELECT SIXM FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT SIXM FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE "+tableName+"  SET SEVENM = (SELECT SEVENM FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT SEVENM FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE "+tableName+"  SET EIGHTM = (SELECT EIGHTM FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT EIGHTM FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE "+tableName+"  SET NINEM = (SELECT NINEM FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT NINEM FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE "+tableName+"  SET TENM = (SELECT TENM FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT TENM FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE "+tableName+"  SET ELEVENM = (SELECT ELEVENM FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT ELEVENM FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");
		        DBSql.update("UPDATE "+tableName+"  SET TWELVEM = (SELECT TWELVEM FROM "+tableName+" WHERE BM = '2.1'  and  BINDID='"+bindId+"') - (SELECT TWELVEM FROM "+tableName+" WHERE BM = '2.2'  and  BINDID='"+bindId+"') WHERE   BINDID='"+bindId+"' and BM in ('2.3')");

		        
		        DBSql.update("UPDATE   "+tableName+"  SET ONEM= (SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(ONEM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
				DBSql.update("UPDATE   "+tableName+"  SET TWOM= (SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(TWOM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
				DBSql.update("UPDATE   "+tableName+"  SET THREEM= (SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(THREEM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");    
				DBSql.update("UPDATE   "+tableName+"  SET FOURM= (SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(FOURM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
				DBSql.update("UPDATE   "+tableName+"  SET FIVEM= (SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(FIVEM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
				DBSql.update("UPDATE   "+tableName+"  SET SIXM= (SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(SIXM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
				DBSql.update("UPDATE   "+tableName+"  SET SEVENM= (SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(SEVENM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
				DBSql.update("UPDATE   "+tableName+"  SET EIGHTM= (SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
				DBSql.update("UPDATE   "+tableName+"  SET NINEM= (SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(NINEM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
				DBSql.update("UPDATE   "+tableName+"  SET TENM= (SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(TENM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
				DBSql.update("UPDATE   "+tableName+"  SET ELEVENM= (SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
				DBSql.update("UPDATE   "+tableName+"  SET TWELVEM= (SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='"+bindId+"' AND BM='3.10'");
				
			      //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.1.3'");
		        DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('3.11') ");
	        
		        //未来一个月
		         ONEM=DBSql.getString("SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
		        //未来两个月
		         TWOM=DBSql.getString("SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
		        //未来三个月
		         THREEM=DBSql.getString("SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
		        //未来四个月
		         FOURM=DBSql.getString("SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
		        //未来五个月
		         FIVEM=DBSql.getString("SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
		        //未来六个月
		         SIXM=DBSql.getString("SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
		        //未来七个月
		         SEVENM=DBSql.getString("SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
		        //未来八个月
		         EIGHTM=DBSql.getString("SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
		        //未来九个月
		         NINEM=DBSql.getString("SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
		        //未来十个月
		         TENM=DBSql.getString("SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
		        //未来十一个月
		         ELEVENM=DBSql.getString("SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
		        //未来十二个月
		         TWELVEM=DBSql.getString("SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM ='2.2.2'");
		        DBSql.update("update "+tableName+" set  ONEM='"+ONEM+"',TWOM='"+TWOM+"',THREEM='"+THREEM+"',FOURM='"+FOURM+"',FIVEM='"+FIVEM+"',SIXM='"+SIXM+"',SEVENM='"+SEVENM+"',EIGHTM='"+EIGHTM+"',NINEM='"+NINEM+"',TENM='"+TENM+"',ELEVENM='"+ELEVENM+"',TWELVEM='"+TWELVEM+"' where  BINDID='"+bindId+"' and BM in ('3.13') ");
	        
		        
				
				
				
		                    DBSql.update("UPDATE   "+tableName+"  SET ONEM= (SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(ONEM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
		    				DBSql.update("UPDATE   "+tableName+"  SET TWOM= (SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(TWOM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
		    				DBSql.update("UPDATE   "+tableName+"  SET THREEM= (SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(THREEM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");    
		    				DBSql.update("UPDATE   "+tableName+"  SET FOURM= (SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(FOURM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
		    				DBSql.update("UPDATE   "+tableName+"  SET FIVEM= (SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(FIVEM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
		    				DBSql.update("UPDATE   "+tableName+"  SET SIXM= (SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(SIXM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
		    				DBSql.update("UPDATE   "+tableName+"  SET SEVENM= (SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(SEVENM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
		    				DBSql.update("UPDATE   "+tableName+"  SET EIGHTM= (SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
		    				DBSql.update("UPDATE   "+tableName+"  SET NINEM= (SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(NINEM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
		    				DBSql.update("UPDATE   "+tableName+"  SET TENM= (SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(TENM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
		    				DBSql.update("UPDATE   "+tableName+"  SET ELEVENM= (SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
		    				DBSql.update("UPDATE   "+tableName+"  SET TWELVEM= (SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('3.13','3.14'))   where  BINDID='"+bindId+"' AND BM='3.15'");
		    				
		    			    DBSql.update("UPDATE   "+tableName+"  SET ONEM= (SELECT SUM(ONEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(ONEM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
		    				DBSql.update("UPDATE   "+tableName+"  SET TWOM= (SELECT SUM(TWOM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(TWOM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
		    				DBSql.update("UPDATE   "+tableName+"  SET THREEM= (SELECT SUM(THREEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(THREEM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");    
		    				DBSql.update("UPDATE   "+tableName+"  SET FOURM= (SELECT SUM(FOURM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(FOURM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
		    				DBSql.update("UPDATE   "+tableName+"  SET FIVEM= (SELECT SUM(FIVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(FIVEM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
		    				DBSql.update("UPDATE   "+tableName+"  SET SIXM= (SELECT SUM(SIXM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(SIXM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
		    				DBSql.update("UPDATE   "+tableName+"  SET SEVENM= (SELECT SUM(SEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(SEVENM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
		    				DBSql.update("UPDATE   "+tableName+"  SET EIGHTM= (SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(EIGHTM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
		    				DBSql.update("UPDATE   "+tableName+"  SET NINEM= (SELECT SUM(NINEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(NINEM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
		    				DBSql.update("UPDATE   "+tableName+"  SET TENM= (SELECT SUM(TENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(TENM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
		    				DBSql.update("UPDATE   "+tableName+"  SET ELEVENM= (SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(ELEVENM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
		    				DBSql.update("UPDATE   "+tableName+"  SET TWELVEM= (SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('3.15','4.1'))-(SELECT SUM(TWELVEM)   from   "+tableName+"  WHERE BINDID='"+bindId+"' AND BM in ('4.2','4.3'))   where  BINDID='"+bindId+"' AND BM='4.4'");
		    				
			        DBSql.update("update "+tableName+" set  HJM=NVL(ONEM, 0) + NVL(TWOM, 0) + NVL(THREEM, 0) + NVL(FOURM, 0) + NVL(FIVEM, 0) + NVL(SIXM, 0) + NVL(SEVENM, 0) + NVL(EIGHTM, 0) + NVL(NINEM, 0) + NVL(TENM, 0) + NVL(ELEVENM, 0) + NVL(TWELVEM, 0)  where  BINDID='"+bindId+"'");
			        DBSql.update("update "+tableName+" set  ONEM='0',TWOM='0',THREEM='0',FOURM='0',FIVEM='0',SIXM='0',SEVENM='0',EIGHTM='0',NINEM='0',TENM='0',ELEVENM='0',TWELVEM='0',HJM='0' where  BINDID='"+bindId+"' and BM in ('2','1','3','4') ");
			        
//				    String HJywjh =DBSql.getString("SELECT sum(HJ)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('1.1','1.2')");
//				    DBSql.update("update "+tableName+" set  HJ='"+HJywjh+"'  where  BINDID='"+bindId+"' AND BM ='1'");
//				    String HJzjjh =DBSql.getString("SELECT sum(HJ)   from   "+tableName+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3')");
//				    DBSql.update("update "+tableName+" set  HJ='"+HJzjjh+"'  where  BINDID='"+bindId+"' AND BM ='2'");
				    	   	 															        
				    	   	 															     
			     //   YsBaseUtil.sumYSJt(); 	   	 															        
				    	   	 															        
		      }
              
			//计算
			public static String sumYSJt(){
				String sql=" SELECT * from  BO_EU_JTTB_M  WHERE ISEND='1' ";
			    List<RowMap> dataList1 = DBSql.getMaps(sql);
			    
			    if  (dataList1 != null && dataList1.size() > 0) {
					 for (RowMap rowMap1 : dataList1) {
						 
						 String jhid=rowMap1.getString("SSJT");
						 //明细金额
						 String SSYF=rowMap1.getString("SSYF");
				String bindId=DBSql.getString("select bindid from  BO_EU_JTTB_M where SSJT='"+jhid+"' and SSYF='"+SSYF+"' and ISEND='1' ");
				  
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
					 }
				}
		        return "";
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
	        
	       
	        DBSql.update("update BO_EU_JTTB_Z set  HJM=NVL(ONEM, 0) + NVL(TWOM, 0) + NVL(THREEM, 0) + NVL(FOURM, 0) + NVL(FIVEM, 0) + NVL(SIXM, 0) + NVL(SEVENM, 0) + NVL(EIGHTM, 0) + NVL(NINEM, 0) + NVL(TENM, 0) + NVL(ELEVENM, 0) + NVL(TWELVEM, 0)  where  BINDID='"+bindId+"'");
				 }
			}
	        return "";
		}
		
		
		
		
		
		
		
		
		public void YSDGywx(String  SSYF) throws JobExecutionException   {
			
		  
		    List<RowMap> dataList=null;
				   
				   //System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:"+"预算对公业务线回写补偿开始");
				 
				   //对公业务线回写补偿
				    String dDg="select  * from  BO_EU_APMGT_DGM  where  YWX is not null and bindid in (SELECT ID from  WFC_PROCESS where  CONTROLSTATE='end') and TO_CHAR(PAYMENT_DATE, 'YYYY-MM') = '"+SSYF+"'";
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
				    	bm="2.1%";
				    	zf="-";
				    }
				    String  BINDID =processInstId;
				    String  bindid=DBSql.getString("select  bindid from  BO_EU_YWXTB_M where TBZX='"+YWX+"' and SSYF='"+SSYF+"' and isend='1' ");
					String sql="SELECT * from  BO_EU_APMGT_DGPD   WHERE BINDID ='"+BINDID+"' and BUSINESS_TYPE in (select ZBMC  from   BO_EU_TBMBMX)  or   BUSINESS_TYPE = '内部利息收支'   ";
				    List<RowMap> dataList1 = DBSql.getMaps(sql);
				    
				    //收款
				    String PAYEE_PK=boFkbhxM.getString("PAYEE_PK");
				    //付款
				    String PAYMENT_UNIT_PK=boFkbhxM.getString("PAYMENT_UNIT_PK");
				    String  YF=baseUtil.mounthP();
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
									 String skbid=DBSql.getString("select  bindid from  BO_EU_YWXTB_M where TBZX='"+sk_ywx+"' and SSYF='"+SSYF+"' and LCZT='1' ");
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
									 String fkbid=DBSql.getString("select  bindid from  BO_EU_YWXTB_M where TBZX='"+fk_ywx+"' and SSYF='"+SSYF+"' and LCZT='1' ");
									 if(zbmc.equals("内部借款")){
								     DBSql.update("update  BO_EU_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+fkbid+"' and BM='"+FKZBMC+"'");	 
									 }else {
									 DBSql.update("update  BO_EU_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+fkbid+"' and ZBMC='"+FKZBMC+"'");
									 }
//									 String jtbid=DBSql.getString("select bindid from  BO_EU_JTTB_M where SSJT='"+SK_UNIFIED_CD+"' and SSYF='"+SSYF+"' and LCZT='1' ");
//									 DBSql.update("update  BO_EU_JTTB_Z  set  "+YF+"='"+YF+"+"+DETAILED_AMOUNT+"'   where bindid='"+jtbid+"' and ZBMC='"+FKZBMC+"'");
									
									 
								 }
							 
							 }else{
								 
								 
							 String  zb=DBSql.getString("select count(*) from  BO_EU_TBMBMX  where  ZBMC='"+zbmc+"' and BM like '2.%'"); 
							 String  updateSql="";
							 if(!zb.equals("0")){
								 
						       updateSql="update   BO_EU_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+" where ZBMC='"+zbmc+"' and bindid='"+bindid+"' and  BM like '"+bm+"'";
							 }else{
							   updateSql="update   BO_EU_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+" where ZBMC='"+zbmc+"' and bindid='"+bindid+"'";
							 }
							 //System.out.println(updateSql);
							 DBSql.update(updateSql);
							 
						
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
								baseUtil.saveAfterZXHX(fkbid,"");
							} catch (Exception e) {
								// TODO Auto-generated catch block
								e.printStackTrace();
							}
					            }
					          }
					    //System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:"+"对公业务线汇总计算回写补偿结束"); 
		  }	
		
		public void YSDGZXywx(String  bid) throws JobExecutionException   {
			
			  
		    List<RowMap> dataList=null;
				   
				   //System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:"+"预算对公业务线回写补偿开始");
				 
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
//									 String jtbid=DBSql.getString("select bindid from  BO_EU_JTTB_M where SSJT='"+SK_UNIFIED_CD+"' and bindid='"+bindid+"' and LCZT='1' ");
//									 DBSql.update("update  BO_EU_JTTB_Z  set  "+YF+"='"+YF+"+"+DETAILED_AMOUNT+"'   where bindid='"+jtbid+"' and ZBMC='"+FKZBMC+"'");
									
									 
								 }
							 
							 }else{
								 
								 
							 String  zb=DBSql.getString("select count(*) from  BO_EU_TBMBMX  where  ZBMC='"+zbmc+"' and BM like '2.%'"); 
							 String  updateSql="";
							 if(!zb.equals("0")){
								 
						       updateSql="update   BO_EU_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+" where ZBMC='"+zbmc+"' and bindid='"+bindid+"' and  BM like '"+bm+"'";
							 }else{
							   updateSql="update   BO_EU_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+" where ZBMC='"+zbmc+"' and bindid='"+bindid+"'";
							 }
							 //System.out.println(updateSql);
							 DBSql.update(updateSql);
							 
						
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
								baseUtil.saveAfterZXHX(fkbid,"");
							} catch (Exception e) {
								// TODO Auto-generated catch block
								e.printStackTrace();
							}
					            }
					          }
					    //System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:"+"对公业务线汇总计算回写补偿结束"); 
		  }	
		
		
		
		
		
		public static void YSDGyZXwx(String  bid) throws JobExecutionException   {
			
			  
		    List<RowMap> dataList=null;
				   
				   //System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:"+"预算对公业务线回写补偿开始");
				 
				   //对公业务线回写补偿
				    String dDg="select  * from  BO_EU_APMGT_DGM  where  YWX is not null and bindid = '"+bid+"'";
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
				    String PAYMENT_DATE=boFkbhxM.getString("PAYMENT_DATE");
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
				    String  YF=baseUtil.GetMounthP(PAYMENT_DATE);
				    
				    
				    
				    if  (dataList1 != null && dataList1.size() > 0) {
						 for (RowMap rowMap1 : dataList1) {
							 
							 //明细金额
							 String DETAILED_AMOUNT=rowMap1.getString("DETAILED_AMOUNT");
							 
							 
							 String  SK_UNIFIED_CD=SDK.getRuleAPI().executeAtScript("@sqlValue(select id from ORGDEPARTMENT where  DEPARTMENTNAME=(select   JTNM  from  BO_TJ_TJFRDW_DA  where UNIFIED_CD='"+PAYEE_PK+"'  and JTNM is not null  and  CLOSED='0' GROUP BY JTNM) )");
							// String  FK_UNIFIED_CD=SDK.getRuleAPI().executeAtScript("@sqlValue(select id from ORGDEPARTMENT where  DEPARTMENTNAME=(select JTNM  from  BO_TJ_TJFRDW_DA  where UNIFIED_CD='"+PAYMENT_UNIT_PK+"'  and JTNM is not null  and  CLOSED='0' GROUP BY JTNM) )");
						     
							 
							 //指标名称
							 String zbmc=rowMap1.getString("BUSINESS_TYPE");
							 
							 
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
//								 if(zbmc.equals("内部利息收支")){
//									 SKZBMC="内部利息收入";
//									 FKZBMC="内部利息支出";
//								 }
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
//									 String jtbid=DBSql.getString("select bindid from  BO_EU_JTTB_M where SSJT='"+SK_UNIFIED_CD+"' and bindid='"+bindid+"'  ");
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
		
		
		
		public static void YsSK( String  bid) throws JobExecutionException   {
			
			
		    List<RowMap> dataList=null;
					    //System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:"+"收款业务线回写补偿开始"); 
						    
						    
						    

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
							    String  YF=baseUtil.mounthP();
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
//											 if(zbmc.equals("内部利息收支")){
//												 SKZBMC="内部利息收入";
//												 FKZBMC="内部利息支出";
//											 }
											 if(zbmc.equals("内部借款")){
//												 SKZBMC="2.1.5.1";
//												 FKZBMC="2.2.4.1";
											 }
										
											 //System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YsSK_SKZBMC:"+SKZBMC); 
											 //System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YsSK_FKZBMC:"+FKZBMC); 
											 //System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YsSK_PAYEE_PK:"+PAYEE_PK); 
											 //System.out.println("com.tojoy.apps.fundingplan.util.YsBaseUtil.YsSK_PAYMENT_UNIT_PK:"+PAYMENT_UNIT_PK); 
											 
											 String  SK_UNIFIED_CD=SDK.getRuleAPI().executeAtScript("@sqlValue(select id from ORGDEPARTMENT where  DEPARTMENTNAME=(select   JTNM  from  BO_TJ_TJFRDW_DA  where UNIFIED_CD='"+PAYEE_PK+"'  and JTNM is not null  and  CLOSED='0' GROUP BY JTNM) )");
											 String  FK_UNIFIED_CD=SDK.getRuleAPI().executeAtScript("@sqlValue(select id from ORGDEPARTMENT where  DEPARTMENTNAME=(select JTNM  from  BO_TJ_TJFRDW_DA  where UNIFIED_CD='"+PAYMENT_UNIT_PK+"'  and JTNM is not null  and  CLOSED='0' GROUP BY JTNM) )");
										    
//											 String  sk_ywx="";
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
//												 String jtbid=DBSql.getString("select bindid from  BO_EU_JTTB_M where SSJT='"+SK_UNIFIED_CD+"' and bindid='"+bindid+"'  ");
//												 DBSql.update("update  BO_EU_JTTB_Z  set  "+YF+"='"+YF+"+"+DETAILED_AMOUNT+"'   where bindid='"+jtbid+"' and ZBMC='"+FKZBMC+"'");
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
		
		
public static void YSyg( String  bid) throws JobExecutionException   {
			
		    List<RowMap> dataList=null;
					 //System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:"+"员工业务线回写补偿开始"); 
				 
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
						    
						    //System.out.println("BO_EU_APMGT_YGPD_BINDID:"+BINDID); 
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
//											 SKZBMC="2.1.5.1";
//											 FKZBMC="2.2.4.1";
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


public static void YSyy( String  bid) throws Exception   {
	
	//System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:"+"经营结算回写补偿开始");
	List<RowMap> dataList=null;
	
	//经营结算回写补偿
	String Yg="select  * from  BO_TJ_FTJS_M  where  JRYWX is not null and bindid = '"+bid+"'" ;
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
			 String  YF=baseUtil.mounthP();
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
     
     
     
     private static final Map<String, String> MONTH_MAP = new HashMap<>();

     static {
         MONTH_MAP.put("01", "ONEM");
         MONTH_MAP.put("02", "TWOM");
         MONTH_MAP.put("03", "THREEM");
         MONTH_MAP.put("04", "FOURM");
         MONTH_MAP.put("05", "FIVEM");
         MONTH_MAP.put("06", "SIXM");
         MONTH_MAP.put("07", "SEVENM");
         MONTH_MAP.put("08", "EIGHTM");
         MONTH_MAP.put("09", "NINEM");
         MONTH_MAP.put("10", "TENM");
         MONTH_MAP.put("11", "ELEVENM");
         MONTH_MAP.put("12", "TWELVEM");
     }
     
     /**
      * 空值/非法数值安全解析，返回默认值
      */
     public static double parseDoubleSafe(String value, double defaultValue) {
         if (value == null || value.trim().isEmpty()) {
             return defaultValue;
         }
         try {
             return Double.parseDouble(value.trim());
         } catch (NumberFormatException e) {
             return defaultValue;
         }
     }

     /**
      * 数值字符串安全规范化，空值/非法值返回 "0"
      */
     public static String normalizeNumber(String value) {
         if (value == null || value.trim().isEmpty()) {
             return "0";
         }
         try {
             return new BigDecimal(value.trim()).toPlainString();
         } catch (NumberFormatException e) {
             return "0";
         }
     }

     /**
      * 金额(元)转万元并四舍五入
      */
     public static int toWanYuan(String value) {
         return (int) Math.round(parseDoubleSafe(value, 0d) / 10000.0);
     }

     /**
      * 日历月份(1-12)转英文月份列名，非法月份返回空串
      */
     public static String monthColumn(int month) {
         if (month < 1 || month > 12) {
             return "";
         }
         return MONTH_MAP.get(month < 10 ? "0" + month : String.valueOf(month));
     }

     /**
      * 根据 yyyyMM 计算所属预算年度区间，如 202603 -> 202603-202702
      */
     public static String getFiscalPeriod(String yearMonthStr) {
         if (yearMonthStr == null || yearMonthStr.length() < 6) {
             return currentFiscalPeriod();
         }
         try {
             int year = Integer.parseInt(yearMonthStr.substring(0, 4));
             int month = Integer.parseInt(yearMonthStr.substring(4, 6));
             if (month < 3) {
                 return (year - 1) + "03-" + year + "02";
             }
             return year + "03-" + (year + 1) + "02";
         } catch (NumberFormatException e) {
             return currentFiscalPeriod();
         }
     }

     /**
      * 当前预算年度区间
      */
     public static String currentFiscalPeriod() {
         LocalDate currentDate = LocalDate.now();
         int currentYear = currentDate.getYear();
         if (currentDate.getMonthValue() < 3) {
             return (currentYear - 1) + "03-" + currentYear + "02";
         }
         return currentYear + "03-" + (currentYear + 1) + "02";
     }

     /**
      * 将 yyyyMM 格式的字符串转换为 "英文月份大写 + M" 的格式
      * @param yearMonthStr 输入字符串，如 "202603"
      * @return 转换后的字符串，如 "THREEM"
      */
     public static String convertYearMonthToEnglish(String yearMonthStr) {
    	    if (yearMonthStr == null || yearMonthStr.length() != 6) {
                throw new IllegalArgumentException("输入格式错误，应为6位年月字符串");
            }
            
            String monthPart = yearMonthStr.substring(4, 6);
            String result = MONTH_MAP.get(monthPart);
            if (result == null) {
                throw new IllegalArgumentException("无效的月份: " + monthPart);
            }
            return result;
     }
     
	   // 生成32位随机字符串示例
  private static String generateRandom32Char() {
      return java.util.UUID.randomUUID().toString().replace("-", "");
  }
   
}
