package com.tojoy.apps.fundingplan.job;

import java.util.Calendar;
import java.util.List;

import net.sf.json.JSONObject;

import org.joda.time.YearMonth;
import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.ProcessInstance;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.TaskInstance;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.commons.mvc.view.ResponseObject;
import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;
import com.tojoy.apps.fundingplan.util.publicBaseUtil;

public class TpushDataJob implements IJob {
	public void execute(JobExecutionContext arg0) throws JobExecutionException {
		
		
        // 当前年月
        YearMonth currentMonth = YearMonth.now();
        System.out.println("当前年月: " + currentMonth);

        // 获取下个月的年月
        YearMonth nextMonth = currentMonth.plusMonths(1);
        System.out.println("下个月的年月: " + nextMonth);
        String  SSYF=nextMonth+""; 
//        String  SSYF="2025-07"; 
		
        
        
        DBSql.update("delete  from  BO_EU_ZJJHYWXTB_M");
        DBSql.update("INSERT INTO BO_EU_ZJJHYWXTB_M  SELECT * FROM BO_EU_YWXTB_M");
        DBSql.update("update  BO_EU_ZJJHYWXTB_M   set SSJT='d07454c6-2f05-4e53-ba3b-9f7f88e25d2e'     where   TBZX='战略合作中心'  and   SSJT='3fae933b-adcf-4c07-b810-666e79bc937b' ");
        
		
		//获取需要推送的 资金计划数据
		
		String sql="SELECT * from  BO_EU_YWXTB_M   WHERE bindid in (SELECT ID from  WFC_PROCESS  where  CONTROLSTATE='end'  AND  PROCESSGROUPID='obj_a97ea04475e347ca8f0c22ab469aa6fd')  and   SSYF='"+SSYF+"'";
		
		
		System.out.println(" 资金计划:"+sql);
        List<RowMap> dataList = DBSql.getMaps(sql);
        if  (dataList != null && dataList.size() > 0) {
			 for (RowMap rowMap : dataList) {
				 String bindid=rowMap.getString("BINDID");
//				 zxhtordjChange(bindid);
				
			 }
		}
        //获取需要推送的 资金计划数据
        
        String sqlJT="SELECT DISTINCT SSJT from  BO_EU_YWXWH    ";
        

        System.out.println(" 资金计划:"+sqlJT);
        dataList = DBSql.getMaps(sqlJT);
        if  (dataList != null && dataList.size() > 0) {
        	for (RowMap rowMap : dataList) {
        		String SSJT=rowMap.getString("SSJT");
        		String bind="(select  bindid  from  BO_EU_ZJJHYWXTB_M   where  SSYF ='"+SSYF+"' and SSJT='"+SSJT+"'  ORDER BY CREATEDATE DESC)";
        		try {
					htordjChange(  bind ,  SSYF ,  SSJT );
				} catch (Exception e) {
					// TODO Auto-generated catch block
					e.printStackTrace();
				}
        	}
        }
	}
	
	  //生成数据表

    public void zxhtordjChange(String BindId) {
	   String strAccount ="admin";
//	   Calendar cal = Calendar.getInstance();  // 获取当前时间的Calendar实例
//	   int SSYF = cal.get(Calendar.MONTH)+1;  // 获取月份
//	   String sql="SELECT COUNT(*) FROM BO_EU_ZXJTB_M WHERE EXTRACT(YEAR FROM CREATEDATE) = EXTRACT(YEAR FROM SYSDATE)"+
//"AND EXTRACT(MONTH FROM CREATEDATE) = EXTRACT(MONTH FROM SYSDATE) and SSYF='"+SSYF+"' and CREATEUSER='"+strAccount+"' and LCZT<>'2'";
//		String  state=DBSql.getString(sql);
//		
//		System.out.println("com.awspaas.user.apps.fundingplan.zxtbhz_sql:"+sql);
//		if(!state.equals("0")){
//			 ro.err("本月已经提过中心提报，如需重新提交请作废该提报方可重新发起本月提报。");
//        	 return ro.toString();
//		}
		
		
	   String strTitle =  "业务线提报数据表";
    String strProcessdefid = "obj_acdfb41453874e2fbdfb2440e0fd64c4";
    ProcessInstance processInst = SDK.getProcessAPI().createProcessInstance(strProcessdefid, strAccount,
             strTitle);
     TaskInstance taskInst = (TaskInstance) SDK.getProcessAPI().start(processInst).fetchActiveTasks().get(0);
     SDK.getTaskAPI().setTrash(taskInst.getId(), false);
     SDK.getProcessAPI().setTrash(processInst.getId(), false);
     
     SDK.getBOAPI().query("BO_EU_ZJJHYWXTB_M").bindId(BindId).copyTo("BO_EU_YWXTB_M", processInst.getId()).exec();
     SDK.getBOAPI().query("BO_EU_YWXTB_Z").bindId(BindId).copyTo("BO_EU_YWXTB_Z", processInst.getId()).exec();
     // DBSql.update("UPDATE   BO_EU_YWXTB_Z  SET bindid='"+processInst.getId()+"'  where bindid='"+BindId+"'  ");  
     
     try {
		OneData( BindId, processInst.getId());
	} catch (Exception e) {
		// TODO Auto-generated catch block
		e.printStackTrace();
	}
   
   }
    public String htordjChange( String bind , String SSYF , String SSJT )  throws Exception{
		
		   String strTitle = "业务线集团提报数据表";
        String strProcessdefid = "obj_c00edeba24aa4540acf86560bc796f93";
        String strAccount ="admin";
        UserContext  me=UserContext.fromUID("admin");
        
		   ResponseObject ro = ResponseObject.newOkResponse();
//		   String sql="SELECT COUNT(*) FROM BO_EU_JTTB_M WHERE SSYF like '"+SSYF+"%'  and SSJT='"+SSJT+"' and LCZT<>'2' and SFYS='0'";
//			String  state=DBSql.getString(sql);
//			if(!state.equals("0")){
//				 ro.err("本月已经提过集团提报，如需重新提交请作废该提报方可重新发起提报。");
//	        	 return ro.toString();
//			}
        
	        ProcessInstance processInst = SDK.getProcessAPI().createProcessInstance(strProcessdefid, strAccount,
                 strTitle);
         TaskInstance taskInst = (TaskInstance) SDK.getProcessAPI().start(processInst).fetchActiveTasks().get(0);
         SDK.getTaskAPI().setTrash(taskInst.getId(), false);
         SDK.getProcessAPI().setTrash(processInst.getId(), false);
         
         

         
         
         String  BindId=DBSql.getString("select bindid  from  BO_EU_TBFJMB where JTTBMB='0' ORDER BY CREATEDATE DESC ");
         SDK.getBOAPI().query("BO_EU_TBMBMX").bindId(BindId).copyTo("BO_EU_JTTB_Z", processInst.getId()).exec();
	    	//获取bindId 
	        String bindId = processInst.getId();
	        
	        
	        DBSql.update("update BO_EU_JTTB_M    set SSYF='"+SSYF+"'  where   bindid='"+bindId+"'  ");
	        DBSql.update("update BO_EU_JTTB_M    set SSJT='"+SSJT+"'  where   bindid='"+bindId+"'  ");
	        DBSql.update("update BO_EU_JTTB_M    set SFYS='0'  where   bindid='"+bindId+"'  ");
	        BO boFkbxm = new BO();
	        boFkbxm.set("SSYF", SSYF); // 所属月份
	        boFkbxm.set("SSJT", SSJT); // 所属月份
//         SDK.getBOAPI().create("BO_EU_JTTB_M", boFkbxm, bindId, "");
         SDK.getBOAPI().create("BO_EU_JTTB_M", boFkbxm, processInst, me);
	        
	        DBSql.update("update BO_EU_JTTB_Z tgt   set ONE=(select NVL(sum(ONE), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in "+bind+" and BM<>'0')  where bindid='"+bindId+"' and BM<>'0' ");
	        DBSql.update("update BO_EU_JTTB_Z tgt   set TWO=(select NVL(sum(TWO), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in "+bind+" and BM<>'0')  where bindid='"+bindId+"' and BM<>'0' ");
	        DBSql.update("update BO_EU_JTTB_Z tgt   set THREE=(select NVL(sum(THREE), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in "+bind+" and BM<>'0')  where bindid='"+bindId+"' and BM<>'0' ");
	        DBSql.update("update BO_EU_JTTB_Z tgt   set FOUR=(select NVL(sum(FOUR), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in "+bind+" and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
	        DBSql.update("update BO_EU_JTTB_Z tgt   set FIVE=(select NVL(sum(FIVE), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in "+bind+" and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
	        
	        DBSql.update("update BO_EU_JTTB_Z tgt   set SIX=(select NVL(sum(SIX), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in "+bind+" and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
	        DBSql.update("update BO_EU_JTTB_Z tgt   set SEVEN=(select NVL(sum(SEVEN), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in "+bind+" and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
	        DBSql.update("update BO_EU_JTTB_Z tgt   set EIGHT=(select NVL(sum(EIGHT), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in "+bind+" and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
	        DBSql.update("update BO_EU_JTTB_Z tgt   set NINE=(select NVL(sum(NINE), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in "+bind+" and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
	        DBSql.update("update BO_EU_JTTB_Z tgt   set TEN=(select NVL(sum(TEN), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in "+bind+" and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
	        DBSql.update("update BO_EU_JTTB_Z tgt   set ELEVEN=(select NVL(sum(ELEVEN), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in "+bind+" and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
	        DBSql.update("update BO_EU_JTTB_Z tgt   set TWELVE=(select NVL(sum(TWELVE), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in "+bind+" and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
	        
	       
	        DBSql.update("update BO_EU_JTTB_Z set  HJ=ONE+TWO+THREE+FOUR+FIVE+SIX+SEVEN+EIGHT+NINE+TEN+ELEVEN+TWELVE  where  BINDID='"+bindId+"'");

	    	System.out.println("com.tojoy.apps.fundingplan.event.jtYsHzSTaskAfterComplete_EIGHT:"+"update BO_EU_JTTB_Z tgt   set EIGHT=(select NVL(sum(EIGHT), 0) from BO_EU_YWXTB_Z  where  tgt.BM=BO_EU_YWXTB_Z.BM  and  bindid in "+bind+" and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
	        
	        
//		        String HJywjh =DBSql.getString("SELECT sum(HJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1','1.2')");
//		        DBSql.update("update BO_EU_JTTB_Z set  HJ='"+HJywjh+"'  where  BINDID='"+bindId+"' AND BM ='1'");
//		        
//		        String HJzjjh =DBSql.getString("SELECT sum(HJ)   from   BO_EU_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3')");
//		        DBSql.update("update BO_EU_JTTB_Z set  HJ='"+HJzjjh+"'  where  BINDID='"+bindId+"' AND BM ='2'");
//	        
	        String strFormUrl = SDK.getFormAPI().getFormURL("", me.getSessionId(), processInst.getId(), taskInst.getId(),
                 1, "", "", "");
	        JSONObject joUrl = new JSONObject();
         joUrl.put("formUrl", strFormUrl);
         ro.ok("集团提报发起成功!");
         ro.setData(joUrl);
		   
//         
//         SDK.getProcessAPI().cancelById(processInst.getId(), "admin");
         
      
         return ro.toString();
	   }
	   
    public void OneData(String bindId,String NbindId) throws Exception {
    	
      	 //获取bindId 
        String  BindId=DBSql.getString("select bindid  from  BO_EU_TBFJMB where JTTBMB='1' ORDER BY CREATEDATE DESC ");
        String  s=DBSql.getString("select count(*) from  BO_EU_YWXTB_Z where bindid='"+NbindId+"'"); 
        if(s.equals("0")){
        SDK.getBOAPI().query("BO_EU_TBMBMX").bindId(BindId).copyTo("BO_EU_YWXTB_Z", NbindId).exec();
        
        }
        
      	 //收支类型
         String  SZLX=DBSql.getString("select SZLX  from  BO_EU_YWXTB_M  where  bindid='"+NbindId+"'  ");
         String BM="";
         if(SZLX.equals("到款")){
        	 BM="2.1";
         }else{
        	 BM="2.2";
        	 
         }
         String yf=mounthP();
     	String sql="SELECT DISTINCT  ZBMC from  BO_EU_ZJYWTB_S   WHERE BINDID ='"+bindId+"' ";
		
		
        List<RowMap> dataList = DBSql.getMaps(sql);
        
        if  (dataList != null && dataList.size() > 0) {
			 for (RowMap rowMap : dataList) {
				 String ZBMC=rowMap.getString("ZBMC"); 
				 String  upSql="update   BO_EU_YWXTB_Z z  set "+yf+"=(select   SUM(JE)  from  BO_EU_ZJYWTB_S s where  s.ZBMC='"+ZBMC+"' and  s.bindid='"+bindId+"' )  where  z.bindid='"+NbindId+"' and  z.BM  like '"+BM+"%'  and   z.ZBMC='"+ZBMC+"'"  ;
                    DBSql.update(upSql);
     
			 }
        }	 
      
      publicBaseUtil.saveAfterZX(NbindId,"BO_EU_YWXTB_Z");
    	
    	
     
    }
    
	//需要回写的月份
	public static String mounthP(){
		  
		Calendar cal = Calendar.getInstance();
		int month = cal.get(Calendar.MONTH) + 2; // Calendar.MONTH返回的值是从0开始计数的，所以需要加1
		System.out.println(month);
		String  Lname="";
		if(month==1){
			Lname="ONE";
		}
		
		if(month==2){
			Lname="TWO";
		}
		
		if(month==3){
			Lname="THREE";
		}
		
		if(month==4){
			Lname="FOUR";
		}
		
		if(month==5){
			Lname="FIVE";
		}
		
		if(month==6){
			Lname="SIX";
		}
		
		if(month==7){
			Lname="SEVEN";
		}
		
		if(month==8){
			Lname="EIGHT";
		}
		
		if(month==9){
			Lname="NINE";
		}
		
		if(month==10){
			Lname="TEN";
		}
		if(month==11){
			Lname="ELEVEN";
		}
		if(month==12){
			Lname="TWELVE";
		}
		Lname="SEVEN";
		return Lname;
	}
	
}