package com.tojoy.apps.fundingplan.conutroller;


import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Date;
import java.util.List;

import net.sf.json.JSONObject;

import org.quartz.JobExecutionException;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.ProcessInstance;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.TaskInstance;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.commons.mvc.view.ResponseObject;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.server.bind.annotation.Controller;
import com.actionsoft.bpms.server.bind.annotation.Mapping;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.exception.BPMNError;
import com.actionsoft.sdk.local.SDK;
import com.tojoy.apps.fundingplan.util.YsBaseUtil;
import com.tojoy.apps.fundingplan.util.publicBaseUtil;
import com.tojoy.apps.fundingplan.util.baseUtil;

@Controller
public class fundingplanDataController {
       
	     
	 //驳回功能
	   @Mapping("com.awspaas.user.apps.fundingplan.tbreject")
	    public String reject(UserContext me ,String bind ) {
	
  	/**
	 * 流程复活，重新激活已结束的流程实例
	 * ·
	 * @param processInst 流程实例对象
	 * @param targetActivityId 激活的目标节点，如果指定为null或空串，流程重新执行
	 * @param isClearHistory 是否清空历史处理过程
	 * @param uid 操作者，一个合法的AWS账户名
	 * @param targetUID 如果目标节点是人工任务，需指定任务的参与者
	 * @param reactivateReason 激活流程的原因
	 * @return 复活的任务实例对象
	 * @see ProcessReactivateCompensationListener
	 * @throws AWSAPIException 系统异常
	 * @throws BPMNError 业务异常**/
        SDK.getProcessAPI().reactivateById(bind, "", false, "", "", "中心提报被财务官驳回");
		return bind;
	   }

	   //中心提报
	   @Mapping("com.awspaas.user.apps.fundingplan.zxtbhz")
	    public String zxhtordjChange(UserContext me ) {
		   String strAccount = me.getUID();
		   ResponseObject ro = ResponseObject.newOkResponse();
//		   Calendar cal = Calendar.getInstance();  // 获取当前时间的Calendar实例
//		   int SSYF = cal.get(Calendar.MONTH)+1;  // 获取月份
//		   String sql="SELECT COUNT(*) FROM BO_EU_ZXJTB_M WHERE EXTRACT(YEAR FROM CREATEDATE) = EXTRACT(YEAR FROM SYSDATE)"+
//"AND EXTRACT(MONTH FROM CREATEDATE) = EXTRACT(MONTH FROM SYSDATE) and SSYF='"+SSYF+"' and CREATEUSER='"+strAccount+"' and LCZT<>'2'";
//			String  state=DBSql.getString(sql);
//			
//			System.out.println("com.awspaas.user.apps.fundingplan.zxtbhz_sql:"+sql);
//			if(!state.equals("0")){
//				 ro.err("本月已经提过中心提报，如需重新提交请作废该提报方可重新发起本月提报。");
//	        	 return ro.toString();
//			}
			
			
		   String strTitle = me.getUserName() + "发起的提报流程";
        String strProcessdefid = "obj_acdfb41453874e2fbdfb2440e0fd64c4";
	    ProcessInstance processInst = SDK.getProcessAPI().createProcessInstance(strProcessdefid, strAccount,
                 strTitle);
         TaskInstance taskInst = (TaskInstance) SDK.getProcessAPI().start(processInst).fetchActiveTasks().get(0);
         SDK.getTaskAPI().setTrash(taskInst.getId(), false);
         SDK.getProcessAPI().setTrash(processInst.getId(), false);
         
         String  BindId=DBSql.getString("select bindid  from  BO_EU_TBFJMB where JTTBMB='1' ORDER BY CREATEDATE DESC ");
         SDK.getBOAPI().query("BO_EU_TBMBMX").bindId(BindId).copyTo("BO_EU_YWXTB_Z", processInst).exec();
        
	        
	        String strFormUrl = SDK.getFormAPI().getFormURL("", me.getSessionId(), processInst.getId(), taskInst.getId(),
                 1, "", "", "");
	        JSONObject joUrl = new JSONObject();
         joUrl.put("formUrl", strFormUrl);
         ro.ok("中心提报发起成功!");
         ro.setData(joUrl);
         
		   
         return ro.toString();
	   }
	
	
	
	   //集团预算提报
	   @Mapping("com.awspaas.user.apps.fundingplan.jtYSZXtbhz_S")
	   public String htordjYSZXChangeS(UserContext me,String bindId) {
		   
		   String strTitle = me.getUserName() + "发起的天九集团预算執行汇总流程";
		   String strProcessdefid = "obj_ca07cea40ac04782a7c6f9f64917ba8e";
		   String strAccount = me.getUID();
		   
		   
		   ResponseObject ro = ResponseObject.newOkResponse();
		   ProcessInstance processInst = SDK.getProcessAPI().createProcessInstance(strProcessdefid, strAccount,
				   strTitle);
		   TaskInstance taskInst = (TaskInstance) SDK.getProcessAPI().start(processInst).fetchActiveTasks().get(0);
		   SDK.getTaskAPI().setTrash(taskInst.getId(), false);
		   SDK.getProcessAPI().setTrash(processInst.getId(), false);
		   
		   
		   SDK.getBOAPI().query("BO_EU_YS_YWXTB_M").bindId(bindId).copyTo("BO_EU_YSZX_YWXTB_M", processInst).exec();
		   SDK.getBOAPI().query("BO_EU_YS_YWXTB_Z").bindId(bindId).copyTo("BO_EU_YSZX_YWXTB_Z", processInst).exec();
           DBSql.update("update   BO_EU_YSZX_YWXTB_M  set BID='"+bindId+"'   where  bindid='"+processInst.getId()+"'");
//		        
//		        String HJywjh =DBSql.getString("SELECT sum(HJ)   from   BO_EU_YS_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1','1.2')");
//		        DBSql.update("update BO_EU_YS_JTTB_Z set  HJ='"+HJywjh+"'  where  BINDID='"+bindId+"' AND BM ='1'");
//		        
//		        String HJzjjh =DBSql.getString("SELECT sum(HJ)   from   BO_EU_YS_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3')");
//		        DBSql.update("update BO_EU_YS_JTTB_Z set  HJ='"+HJzjjh+"'  where  BINDID='"+bindId+"' AND BM ='2'");
//	        
		   String strFormUrl = SDK.getFormAPI().getFormURL("", me.getSessionId(), processInst.getId(), taskInst.getId(),
				   1, "", "", "");
		   JSONObject joUrl = new JSONObject();
		   joUrl.put("formUrl", strFormUrl);
		   ro.ok("天九集团预算執行汇总发起成功!");
		   ro.setData(joUrl);
		   
		   return ro.toString();
	   }

	
	   //集团提报
	   @Mapping("com.awspaas.user.apps.fundingplan.jttbhz")
	    public String htordjChange(UserContext me, String bind , String SSYF , String SSJT ) {
			
		   String strTitle = me.getUserName() + "发起的提报流程";
           String strProcessdefid = "obj_c00edeba24aa4540acf86560bc796f93";
           String strAccount = me.getUID();
           
           
		   ResponseObject ro = ResponseObject.newOkResponse();
		   String sql="SELECT COUNT(*) FROM BO_EU_JTTB_M WHERE SSYF like '"+SSYF+"%'  and SSJT='"+SSJT+"' and LCZT<>'2' and SFYS='0'";
			String  state=DBSql.getString(sql);
			if(!state.equals("0")){
				 ro.err("本月已经提过集团提报，如需重新提交请作废该提报方可重新发起提报。");
	        	 return ro.toString();
			}
           
           bind=bind.replaceAll("&#39;", "'");
	        ProcessInstance processInst = SDK.getProcessAPI().createProcessInstance(strProcessdefid, strAccount,
                    strTitle);
            TaskInstance taskInst = (TaskInstance) SDK.getProcessAPI().start(processInst).fetchActiveTasks().get(0);
            SDK.getTaskAPI().setTrash(taskInst.getId(), false);
            SDK.getProcessAPI().setTrash(processInst.getId(), false);
            
            
            String  BindId=DBSql.getString("select bindid  from  BO_EU_TBFJMB where JTTBMB='0' ORDER BY CREATEDATE DESC ");
            SDK.getBOAPI().query("BO_EU_TBMBMX").bindId(BindId).copyTo("BO_EU_JTTB_Z", processInst).exec();
	    	//获取bindId 
	        String bindId = processInst.getId();
	        
	        
	        DBSql.update("update BO_EU_JTTB_M    set SSYF='"+SSYF+"'  where   bindid='"+bindId+"'  ");
	        DBSql.update("update BO_EU_JTTB_M    set SSJT='"+SSJT+"'  where   bindid='"+bindId+"'  ");
	        DBSql.update("update BO_EU_JTTB_M    set SFYS='0'  where   bindid='"+bindId+"'  ");
	        BO boFkbxm = new BO();
	        boFkbxm.set("SSYF", SSYF); // 所属月份
	        boFkbxm.set("SSJT", SSJT); // 所属月份
//            SDK.getBOAPI().create("BO_EU_JTTB_M", boFkbxm, bindId, "");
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
//		        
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
		   
            return ro.toString();
	   }
	   
	   //集团预算提报
	   @Mapping("com.awspaas.user.apps.fundingplan.jtYStbhz")
	   public String htordjYSChange(UserContext me, String bind , String SSYF , String SSJT ) {
		   
		   String strTitle = me.getUserName() + "发起的提报流程";
		   String strProcessdefid = "obj_7ba2ba36619c4598906413a2678ef285";
		   String strAccount = me.getUID();
		   
		   
		   ResponseObject ro = ResponseObject.newOkResponse();
		   String sql="SELECT COUNT(*) FROM BO_EU_YS_JTTB_M WHERE SSYF like '"+SSYF+"%'  and SSJT='"+SSJT+"' and LCZT<>'2' and SFYS='1'";
		   String  state=DBSql.getString(sql);
		   if(!state.equals("0")){
			   ro.err("本月已经提过集团预算提报，如需重新提交请作废该提报方可重新发起提报。");
			   return ro.toString();
		   }
		   
		   bind=bind.replaceAll("&#39;", "'");
		   ProcessInstance processInst = SDK.getProcessAPI().createProcessInstance(strProcessdefid, strAccount,
				   strTitle);
		   TaskInstance taskInst = (TaskInstance) SDK.getProcessAPI().start(processInst).fetchActiveTasks().get(0);
		   SDK.getTaskAPI().setTrash(taskInst.getId(), false);
		   SDK.getProcessAPI().setTrash(processInst.getId(), false);
		   
		   
		   String  BindId=DBSql.getString("select bindid  from  BO_EU_TBFJMB where JTTBMB='0' ORDER BY CREATEDATE DESC ");
		   SDK.getBOAPI().query("BO_EU_TBMBMX").bindId(BindId).copyTo("BO_EU_YS_JTTB_Z", processInst).exec();
		   //获取bindId 
		   String bindId = processInst.getId();
		   
		   
		   DBSql.update("update BO_EU_YS_JTTB_M    set SSYF='"+SSYF+"'  where   bindid='"+bindId+"'  ");
		   DBSql.update("update BO_EU_YS_JTTB_M    set SSJT='"+SSJT+"'  where   bindid='"+bindId+"'  ");
		   DBSql.update("update BO_EU_YS_JTTB_M    set SFYS='1'  where   bindid='"+bindId+"'  ");
		   BO boFkbxm = new BO();
		   boFkbxm.set("SSYF", SSYF); // 所属月份
		   boFkbxm.set("SSJT", SSJT); // 所属月份
//            SDK.getBOAPI().create("BO_EU_YS_JTTB_M", boFkbxm, bindId, "");
		   SDK.getBOAPI().create("BO_EU_YS_JTTB_M", boFkbxm, processInst, me);
		   
		   DBSql.update("update BO_EU_YS_JTTB_Z tgt   set ONE=(select NVL(sum(ONE), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in "+bind+" and BM<>'0')  where bindid='"+bindId+"' and BM<>'0' ");
		   DBSql.update("update BO_EU_YS_JTTB_Z tgt   set TWO=(select NVL(sum(TWO), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in "+bind+" and BM<>'0')  where bindid='"+bindId+"' and BM<>'0' ");
		   DBSql.update("update BO_EU_YS_JTTB_Z tgt   set THREE=(select NVL(sum(THREE), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in "+bind+" and BM<>'0')  where bindid='"+bindId+"' and BM<>'0' ");
		   DBSql.update("update BO_EU_YS_JTTB_Z tgt   set FOUR=(select NVL(sum(FOUR), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in "+bind+" and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
		   DBSql.update("update BO_EU_YS_JTTB_Z tgt   set FIVE=(select NVL(sum(FIVE), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in "+bind+" and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
		   
		   DBSql.update("update BO_EU_YS_JTTB_Z tgt   set SIX=(select NVL(sum(SIX), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in "+bind+" and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
		   DBSql.update("update BO_EU_YS_JTTB_Z tgt   set SEVEN=(select NVL(sum(SEVEN), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in "+bind+" and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
		   DBSql.update("update BO_EU_YS_JTTB_Z tgt   set EIGHT=(select NVL(sum(EIGHT), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in "+bind+" and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
		   DBSql.update("update BO_EU_YS_JTTB_Z tgt   set NINE=(select NVL(sum(NINE), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in "+bind+" and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
		   DBSql.update("update BO_EU_YS_JTTB_Z tgt   set TEN=(select NVL(sum(TEN), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in "+bind+" and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
		   DBSql.update("update BO_EU_YS_JTTB_Z tgt   set ELEVEN=(select NVL(sum(ELEVEN), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in "+bind+" and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
		   DBSql.update("update BO_EU_YS_JTTB_Z tgt   set TWELVE=(select NVL(sum(TWELVE), 0) from BO_EU_YS_YWXTB_Z  where  tgt.BM=BO_EU_YS_YWXTB_Z.BM  and  bindid in "+bind+" and BM<>'0')  where bindid='"+bindId+"'  and BM<>'0'");
		   
		   
		   DBSql.update("update BO_EU_YS_JTTB_Z set  HJ=ONE+TWO+THREE+FOUR+FIVE+SIX+SEVEN+EIGHT+NINE+TEN+ELEVEN+TWELVE  where  BINDID='"+bindId+"'");
//		        
//		        String HJywjh =DBSql.getString("SELECT sum(HJ)   from   BO_EU_YS_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1','1.2')");
//		        DBSql.update("update BO_EU_YS_JTTB_Z set  HJ='"+HJywjh+"'  where  BINDID='"+bindId+"' AND BM ='1'");
//		        
//		        String HJzjjh =DBSql.getString("SELECT sum(HJ)   from   BO_EU_YS_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3')");
//		        DBSql.update("update BO_EU_YS_JTTB_Z set  HJ='"+HJzjjh+"'  where  BINDID='"+bindId+"' AND BM ='2'");
//	        
		   String strFormUrl = SDK.getFormAPI().getFormURL("", me.getSessionId(), processInst.getId(), taskInst.getId(),
				   1, "", "", "");
		   JSONObject joUrl = new JSONObject();
		   joUrl.put("formUrl", strFormUrl);
		   ro.ok("集团预算提报发起成功!");
		   ro.setData(joUrl);
		   
		   return ro.toString();
	   }
	   //集团预算提报
	   @Mapping("com.awspaas.user.apps.fundingplan.jtYStbhz_S")
	   public String htordjYSChangeS(UserContext me ) {
		   
		   String strTitle = me.getUserName() + "发起的集团预算提报";
		   //天九集团预算汇总
		   String strProcessdefid = "obj_424883df987041ed8127b9d4e5a1c02d";
		   String strAccount = me.getUID();
		   
		   
		   ResponseObject ro = ResponseObject.newOkResponse();
		   ProcessInstance processInst = SDK.getProcessAPI().createProcessInstance(strProcessdefid, strAccount,
				   strTitle);
		   TaskInstance taskInst = (TaskInstance) SDK.getProcessAPI().start(processInst).fetchActiveTasks().get(0);
		   SDK.getTaskAPI().setTrash(taskInst.getId(), false);
		   SDK.getProcessAPI().setTrash(processInst.getId(), false);
		   
		   
		   String  BindId=DBSql.getString("select bindid  from  BO_EU_ZJJHJT_HZ ORDER BY CREATEDATE DESC ");
		   SDK.getBOAPI().query("BO_EU_ZJJHJT_HZ").addQuery("TATUE=", "3").copyTo("BO_EU_TJJTYS_HZ", processInst).exec();
		   SDK.getBOAPI().query("BO_EU_ZJJHJT_HZ").addQuery("TATUE=", "3").copyTo("BO_EU_TJJTYS_HZ_S", processInst).exec();

//		        
//		        String HJywjh =DBSql.getString("SELECT sum(HJ)   from   BO_EU_YS_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1','1.2')");
//		        DBSql.update("update BO_EU_YS_JTTB_Z set  HJ='"+HJywjh+"'  where  BINDID='"+bindId+"' AND BM ='1'");
//		        
//		        String HJzjjh =DBSql.getString("SELECT sum(HJ)   from   BO_EU_YS_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3')");
//		        DBSql.update("update BO_EU_YS_JTTB_Z set  HJ='"+HJzjjh+"'  where  BINDID='"+bindId+"' AND BM ='2'");
//	        
		   String strFormUrl = SDK.getFormAPI().getFormURL("", me.getSessionId(), processInst.getId(), taskInst.getId(),
				   1, "", "", "");
		   JSONObject joUrl = new JSONObject();
		   joUrl.put("formUrl", strFormUrl);
		   ro.ok("天九集团预算汇总发起成功!");
		   ro.setData(joUrl); 
		   
//		  	  // 获取当前时间
//	        Date currentDate = new Date();
//	        // 定义日期格式
//	        SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd");
//	        // 格式化日期获取上一个月时间
//	        String formattedDate = mounthP(sdf.format(currentDate));
//	        String M=YsBaseUtil.mounthPS(formattedDate);
		   DBSql.update(" update  BO_EU_TJJTYS_HZ_S A set TJHJ=(select  DISTINCT B.TJHJ from  BO_EU_TJJTYS_HZ B WHERE A.bindid = B.bindid  AND A.BM = B.BM    AND  B.bindid ='"+processInst.getId()+"') where A.bindid ='"+processInst.getId()+"' ");
		   return ro.toString();
	   }
	   //集团月度预算执行提报小表
	   @Mapping("com.awspaas.user.apps.fundingplan.jtYStbhz_YDSS")
	   public String htordjYS_YDSChangeS(UserContext me,String bindid ) {
		   
		   String strTitle = me.getUserName() + "发起的业务集团月度执行数审批流";
		   String strProcessdefid = "obj_652b443245de44e29f26829b444eec59";
		   String strAccount = me.getUID();
		   
		   // 获取当前时间
		   Date currentDate = new Date();
		   // 定义日期格式
		   SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd");
		   // 格式化日期获取上一个月时间
		   String formattedDate = mounthP(sdf.format(currentDate));
		   String M=YsBaseUtil.mounthPS(formattedDate);
		   
		   ResponseObject ro = ResponseObject.newOkResponse();
		   ProcessInstance processInst = SDK.getProcessAPI().createProcessInstance(strProcessdefid, strAccount,
				   strTitle);
		   TaskInstance taskInst = (TaskInstance) SDK.getProcessAPI().start(processInst).fetchActiveTasks().get(0);
		   SDK.getTaskAPI().setTrash(taskInst.getId(), false);
		   SDK.getProcessAPI().setTrash(processInst.getId(), false);
		   SDK.getBOAPI().query("BO_EU_YS_JTTB_M").bindId(bindid).copyTo("BO_EU_YS_JTTB_M", processInst).addNewData("YSZXY", YsBaseUtil.mounthPY(sdf.format(currentDate))).addNewData("ZXORYS", "1").addNewData("JBR", strAccount).addNewData("SPDH", SDK.getRuleAPI().executeAtScript("@getyyyymmdd()@sequence(@year@month@date()BO_EU_TJJTYS_HZ_M,5,0,1)")).exec();
		   SDK.getBOAPI().query("BO_EU_YS_JTTB_Z").bindId(bindid).copyTo("BO_EU_YS_JTTB_Z", processInst).exec();
		   SDK.getBOAPI().query("BO_EU_YS_JTTB_Z").bindId(bindid).copyTo("BO_EU_YS_JTTB_S", processInst).exec();
		   
		   DBSql.update("delete  from  BO_EU_YS_JTTB_S  where  BM not in ('1','1.1','1.2','3','3.1','3.2','3.3','3.4','3.5','3.6','3.7','3.8','3.9','3.10','3.11','3.12','3.13','3.14','3.15','4','4.1','4.2','4.3','4.4')  and BINDID='"+processInst.getId()+"'   ");
	        
	        
	        String  SBSQL="  update BO_EU_YS_JTTB_S A set  A.ZXHJ=(select B."+M+"  from   BO_EU_YS_JTTB_Z B  where  A.BINDID=B.BINDID AND  B.BM=A.BM AND B.BINDID='"+processInst.getId()+"' ) where A.BINDID='"+processInst.getId()+"' ";
	        System.out.println("com.tojoy.apps.fundingplan.event.jtYsHzSTaskAfterComplete_sql:"+SBSQL);
           DBSql.update(SBSQL);
		   String  bindId=processInst.getId();
   		//万元补偿事件
   		
			String sql="SELECT * from  BO_EU_YS_JTTB_S   WHERE BINDID ='"+bindId+"' and  HJ is not null";
			
			System.out.println("com.tojoy.apps.fundingplan.event.jtYsHzSTaskAfterComplete_sql:"+sql);
			
			System.out.println("指标名称:"+sql);
	        List<RowMap> dataList = DBSql.getMaps(sql);
	        if  (dataList != null && dataList.size() > 0) {
				 for (RowMap rowMap : dataList) {
					 String TJHJ=rowMap.getString("ZXHJ");
					 String BM=rowMap.getString("BM");
					 
					 int wanYuan = baseUtil.toWanYuan(TJHJ); // 转换为万元并四舍五入
					 System.out.println("com.tojoy.apps.fundingplan.event.jtYsHzSTaskAfterComplete:"+"update   BO_EU_TJJTYS_HZ_S    SET TJHJW='"+wanYuan+"'  where BM='"+BM+"' and BINDID ='"+bindId+"'");
					 DBSql.update("update   BO_EU_YS_JTTB_S    SET ZXTJHJW='"+wanYuan+"'  where BM='"+BM+"' and BINDID ='"+bindId+"'");
				 }
}
           
           
		   //		        
//		        String HJywjh =DBSql.getString("SELECT sum(HJ)   from   BO_EU_YS_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1','1.2')");
//		        DBSql.update("update BO_EU_YS_JTTB_Z set  HJ='"+HJywjh+"'  where  BINDID='"+bindId+"' AND BM ='1'");
//		        
//		        String HJzjjh =DBSql.getString("SELECT sum(HJ)   from   BO_EU_YS_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3')");
//		        DBSql.update("update BO_EU_YS_JTTB_Z set  HJ='"+HJzjjh+"'  where  BINDID='"+bindId+"' AND BM ='2'");
//	        
		   String strFormUrl = SDK.getFormAPI().getFormURL("", me.getSessionId(), processInst.getId(), taskInst.getId(),
				   1, "", "", "");
		   JSONObject joUrl = new JSONObject();
		   joUrl.put("formUrl", strFormUrl);
		   ro.ok("天九集团预算月度汇总小表发起成功!");
		   ro.setData(joUrl);
		   
		   return ro.toString();
	   }




	     //集团月度预算执行提报小表
	   @Mapping("com.awspaas.user.apps.fundingplan.jtYStbhz_YDALL")
	   public String htordjYS_YDALLChangeS(UserContext me,String bindid ) {
		   String   SPDH= SDK.getRuleAPI().executeAtScript("@getyyyymmdd()@sequence(@year@month@date()BO_EU_TJJTYS_HZ_M,5,0,1)");
		   String strTitle = me.getUserName() + "发起的天九集团月度执行数审批流审批单号："+SPDH;
		   String strProcessdefid = "obj_aa9fde910a5a46dfa24de3f6e4c9bf6e";
		   String strAccount = me.getUID();
		   
		   // 获取当前时间
		   Date currentDate = new Date();
		   // 定义日期格式
		   SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd");
		   // 格式化日期获取上一个月时间
		   String formattedDate = mounthP(sdf.format(currentDate));
		   String M=YsBaseUtil.mounthPS(formattedDate);
		   
		   ResponseObject ro = ResponseObject.newOkResponse();
		   ProcessInstance processInst = SDK.getProcessAPI().createProcessInstance(strProcessdefid, strAccount,
				   strTitle);
		   TaskInstance taskInst = (TaskInstance) SDK.getProcessAPI().start(processInst).fetchActiveTasks().get(0);
		   String  bindId=processInst.getId();
		   SDK.getTaskAPI().setTrash(taskInst.getId(), false);
		   SDK.getProcessAPI().setTrash(processInst.getId(), false);
		   
		   
		   //SDK.getBOAPI().query("BO_EU_TJJTYS_HZ_M").bindId(bindid).copyTo("BO_EU_TJJTYS_HZ_M", processInst).addNewData("YSZXY", YsBaseUtil.mounthPY(sdf.format(currentDate))).exec();
		   
		   BO boJnyhsjl = new BO();
			boJnyhsjl.set("YSZXY", YsBaseUtil.mounthPY(sdf.format(currentDate))); // 我方单位
			boJnyhsjl.set("SPDH", SPDH); // 我方单位
			SDK.getBOAPI().create("BO_EU_TJJTYS_HZ_M", boJnyhsjl, processInst, me);
		    String  BindId=DBSql.getString("select bindid  from  BO_EU_TBFJMB where JTTBMB='1' ORDER BY CREATEDATE DESC ");
            SDK.getBOAPI().query("BO_EU_TBMBMX").bindId(BindId).copyTo("BO_EU_TJJTZX_HZ_S", bindId).exec();
            DBSql.update("update BO_EU_TJJTZX_HZ_S zz set  ZXHJ= (select  sum("+M+")  from  BO_EU_YS_YWXTB_Z jz,BO_EU_YS_YWXTB_M jm where  jz.bindid=jm.bindid  and jm.LCZT='1'  and zz.BM=jz.bm  and  jz.bm<>'0'  )  where zz.bm<>'0'  and zz.bindid='"+bindId+"' ");
            DBSql.update("update BO_EU_TJJTYS_HZ_M  set YSZXY='"+YsBaseUtil.mounthPY(sdf.format(currentDate))+"' where BINDID ='"+bindId+"'");
		   
		   DBSql.update("delete  from  BO_EU_TJJTZX_HZ_S  where  BM not in ('1','1.1','1.2','3','3.1','3.2','3.3','3.4','3.5','3.6','3.7','3.8','3.9','3.10','3.11','3.12','3.13','3.14','3.15','4','4.1','4.2','4.3','4.4')  and BINDID='"+bindId+"'   ");
	        
	        
	    
   		//万元补偿事件
   		
			String sql="SELECT * from  BO_EU_TJJTZX_HZ_S   WHERE BINDID ='"+bindId+"' and  ZXHJ is not null";
			
			System.out.println("com.tojoy.apps.fundingplan.event.jtYsHzSTaskAfterComplete_sql:"+sql);
			
			System.out.println("指标名称:"+sql);
	        List<RowMap> dataList = DBSql.getMaps(sql);
	        if  (dataList != null && dataList.size() > 0) {
				 for (RowMap rowMap : dataList) {
					 String TJHJ=rowMap.getString("ZXHJ");
					 String BM=rowMap.getString("BM");
					 
					 int wanYuan = baseUtil.toWanYuan(TJHJ); // 转换为万元并四舍五入
					 System.out.println("com.tojoy.apps.fundingplan.event.jtYsHzSTaskAfterComplete:"+"update   BO_EU_TJJTZX_HZ_S    SET ZXTJHJW='"+wanYuan+"'  where BM='"+BM+"' and BINDID ='"+bindId+"'");
					 DBSql.update("update   BO_EU_TJJTZX_HZ_S    SET ZXTJHJW='"+wanYuan+"'  where BM='"+BM+"' and BINDID ='"+bindId+"'");
				 }
}
           
           
		   //		        
//		        String HJywjh =DBSql.getString("SELECT sum(HJ)   from   BO_EU_YS_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('1.1','1.2')");
//		        DBSql.update("update BO_EU_YS_JTTB_Z set  HJ='"+HJywjh+"'  where  BINDID='"+bindId+"' AND BM ='1'");
//		        
//		        String HJzjjh =DBSql.getString("SELECT sum(HJ)   from   BO_EU_YS_JTTB_Z  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3')");
//		        DBSql.update("update BO_EU_YS_JTTB_Z set  HJ='"+HJzjjh+"'  where  BINDID='"+bindId+"' AND BM ='2'");
//	        
		   String strFormUrl = SDK.getFormAPI().getFormURL("", me.getSessionId(), processInst.getId(), taskInst.getId(),
				   1, "", "", "");
		   JSONObject joUrl = new JSONObject();
		   joUrl.put("formUrl", strFormUrl);
		   ro.ok("天九集团预算汇总小表发起成功!");
		   ro.setData(joUrl);
		   
		   return ro.toString();
	   }

	   //回写指定月份的数据
	   @Mapping("com.awspaas.user.apps.fundingplan.yshxzxs")
	    public String hxbc(UserContext me ) throws JobExecutionException {
		   ResponseObject ro = ResponseObject.newOkResponse();
		   String strGzjfSql = "select * from BO_EU_ZXSHX_YSZX where STATU='0'";
           RowMap rmGzjf = DBSql.getMap(strGzjfSql, new Object[]{});
           if (rmGzjf != null) {
           
               String SSYF = rmGzjf.getString("ZXSJ"); // 执行时间
               String  bindid= rmGzjf.getString("BINDID"); // 执行时间
               boolean hxSuccess = true;
               try {
               //预算对公开始
               System.out.println("预算回写对公开始！！！！");
               YsBaseUtil.YSDGywx(SSYF);
               YsBaseUtil.YSDGywxOld(SSYF);
               System.out.println("预算回写对公结束！！！！");
               System.out.println("预算回写员工开始！！！！");
               YsBaseUtil.YsSK(SSYF);
               System.out.println("预算回写员工结束！！！！");
               System.out.println("预算回写收款开始！！！！");
               YsBaseUtil.YSyg(SSYF);
               System.out.println("预算回写收款结束！！！！");
               System.out.println("预算经营分摊开始！！！！");
				YsBaseUtil.YSyy(SSYF);
			} catch (Exception e) {
				hxSuccess = false;
				e.printStackTrace();
			}
               System.out.println("预算经营分摊收款结束！！！！");
               
               YsBaseUtil.sumYSJt();
           	String sql=" SELECT * from  BO_EU_YS_YWXTB_M  WHERE ISEND='1' ";
		    List<RowMap> dataList1 = DBSql.getMaps(sql);
		    
		    if  (dataList1 != null && dataList1.size() > 0) {
				 for (RowMap rowMap1 : dataList1) {
					 String bid=rowMap1.getString("BINDID"); 
					 
					 try {
						publicBaseUtil.saveAfterZX(bid,"BO_EU_YS_YWXTB_Z");
					} catch (Exception e) {
						hxSuccess = false;
						e.printStackTrace();
					}
				    }
				 }
               
               if (hxSuccess) {
                   DBSql.update(" update BO_EU_ZXSHX_YSZX   set STATU='1'  where bindid='"+bindid+"'");
               } else {
                   throw new BPMNError("hxbc","执行回写失败，请检查日志！");
               }
               
     
           } else {
               ro.ok("当前没有待回写的数据！");
               return ro.toString();
           }
		   
		   
    	   JSONObject joUrl = new JSONObject();
		   ro.ok("执行回写功能发起成功!");
		   ro.setData(joUrl);
		   
		   return ro.toString();
		   
		   
	   }
	   
	   
	   
	   //回写指定月份的数据
	   @Mapping("com.awspaas.user.apps.fundingplan.jtYStbhz_zjwjh")
	    public String zjwjh(UserContext me,String strProcessdefid ,String sid ) throws JobExecutionException {
           
		   
		   String  SPDH=SDK.getRuleAPI().executeAtScript("@getyyyymmdd()@sequence(@year@month@date()YDZJJHWC,5,0,1)");
		   String strTitle = me.getUserName() +"("+me.getUID()+ ")发起的月度资金计划外支出申请审批流 审批单号："+SPDH;
           String strAccount = me.getUID();
           String strFormUrl = "";
           
           String  jz=DBSql.getString("SELECT COUNT(1) from  VIEW_EU_JZST  where userid='"+strAccount+"'");
           ResponseObject ro = ResponseObject.newOkResponse();
           if(jz.equals("1")){
           
	        ProcessInstance processInst = SDK.getProcessAPI().createProcessInstance(strProcessdefid, strAccount,
                    strTitle);
            TaskInstance taskInst = (TaskInstance) SDK.getProcessAPI().start(processInst).fetchActiveTasks().get(0);
            SDK.getTaskAPI().setTrash(taskInst.getId(), false);
            SDK.getProcessAPI().setTrash(processInst.getId(), false);
	        
	        BO boFkbxm = new BO();
	        boFkbxm.set("SQSJ", SDK.getRuleAPI().executeAtScript("@date()")); // 申请时间
	        boFkbxm.set("FYCDBM", SDK.getRuleAPI().executeAtScript("@departmentName")); // 经办人部门
	        boFkbxm.set("BMA", SDK.getRuleAPI().executeAtScript("@departmentPathName")); //经办人部门全路径
	        boFkbxm.set("SPDH",SPDH ); // 审批单号
	        boFkbxm.set("JBR",SDK.getRuleAPI().executeAtScript("@userName") ); // 经办人
	        boFkbxm.set("SSJT",SDK.getRuleAPI().executeAtScript("@getRLJT(@departmentPathId())") ); // 所属集团
//            SDK.getBOAPI().create("BO_EU_JTTB_M", boFkbxm, bindId, "");
            SDK.getBOAPI().create("BO_EU_YDZJJHWC_M", boFkbxm, processInst, me);
	     
	         strFormUrl = SDK.getFormAPI().getFormURL("", me.getSessionId(), processInst.getId(), taskInst.getId(),
                    1, "", "", "");
	         
           }else{
        	   strFormUrl="http://bpm.tjos.com:8088/r/w?sid="+sid+"&cmd=CLIENT_BPM_WORKLIST_PROCESSINST_CREATE_PREPARE&processGroupId=obj_d55a5cc7b5a043bf8315b0d422856b50&processDefId=obj_f8550f8797d34b558a11b1383abf3d94&isAjax=true&extParam=%7B%22navFunctionName%22%3A%22com.awspaas.user.apps.fundingplan%2F%E6%9C%88%E5%BA%A6%E8%B5%84%E9%87%91%E8%AE%A1%E5%88%92%E5%A4%96%E6%94%AF%E5%87%BA%E7%94%B3%E8%AF%B7%22%7D";   
           }
	        JSONObject joUrl = new JSONObject();
            joUrl.put("formUrl", strFormUrl);
            ro.ok("集团提报发起成功!");
            ro.setData(joUrl);
		   
            return ro.toString();
		   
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
			          // 使用 split() 方法分割字符串
			          String[] parts = newDateString.split("-");

			          // 获取月份部分（索引为 1 的部分）
			           newDateString = parts[1];
			      } catch (Exception e) {
			          e.printStackTrace();
			      }
			return newDateString;
		}
		
}

