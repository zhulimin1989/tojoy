package com.tojoy.apps.fundingplan.event;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.ProcessInstance;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.TaskInstance;
import com.actionsoft.bpms.commons.mvc.view.ResponseObject;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;
import com.tojoy.apps.fundingplan.util.baseUtil;

public class YSApplyCompletedAfterTH extends ExecuteListener
{
  public String getDescription()
  {
    return "预算提报结束后触发流程";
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
    System.out.println("void com.awspaas.user.apps.tjapmgt.event.dgApplyCompletedAfterT.execute:"+strState);
    String  bindId =ctx.getProcessInstance().getId();
	//获取对公付款主表信息
    if ("end".equals(strState)) {
        //获取bindId 
   	 BO boHtzb = ctx.getBO("BO_EU_YWXTB_MYT");
   	   
   	 
           String strTitle = boHtzb.getString("JBR") +"发起的业务线 ："+boHtzb.getString("TBZX")+ " "+boHtzb.getString("SSYF")+"年度经营预算";
		   String strProcessdefid = "obj_fbada9f5ea1743f18af1f1e0748f1244";
		   String strAccount = ctx.getProcessDef().getCreateUser();
		   
		   
		   ResponseObject ro = ResponseObject.newOkResponse();
		   ProcessInstance processInst = SDK.getProcessAPI().createProcessInstance(strProcessdefid, strAccount,
				   strTitle);
		   TaskInstance taskInst = (TaskInstance) SDK.getProcessAPI().start(processInst).fetchActiveTasks().get(0);
		   SDK.getTaskAPI().setTrash(taskInst.getId(), false);
		   SDK.getProcessAPI().setTrash(processInst.getId(), false);
		   
		   
		   SDK.getBOAPI().query("BO_EU_YWXTB_MYT").bindId(bindId).copyTo("BO_EU_NDJY_M", processInst).exec();
		   SDK.getBOAPI().query("BO_EU_ZJYWTB_SYT").bindId(bindId).copyTo("BO_EU_NDJY_S", processInst).exec();
		   
		   SDK.getTaskAPI().completeTask(taskInst.getId(),  ctx.getProcessDef().getCreateUser());
		   
		   
		   DBSql.update("UPDATE BO_EU_NDJY_S  SET JEW = (SELECT  SUM(JEW) FROM BO_EU_NDJY_S  WHERE  BINDID='"+processInst.getId()+"' AND  BM like '2.8.%' ) WHERE BM='2.8' and bindid='"+processInst.getId()+"'");
		   DBSql.update("UPDATE BO_EU_NDJY_S  SET JEW = (SELECT  SUM(JEW) FROM BO_EU_NDJY_S  WHERE  BINDID='"+processInst.getId()+"' AND  BM in ('2.1','2.2','2.3','2.4','2.9','2.10') ) -  (SELECT  SUM(JEW) FROM BO_EU_NDJY_S  WHERE  BINDID='"+processInst.getId()+"' AND  BM in ('2.5','2.6','2.7','2.8','2.11') )  WHERE BM='2.12' and bindid='"+processInst.getId()+"'");
		   DBSql.update("UPDATE BO_EU_NDJY_S  SET JEW = NVL((SELECT  SUM(JEW) FROM BO_EU_NDJY_S  WHERE  BINDID='"+processInst.getId()+"' AND  BM in ('3.1') ) , 0) * 0.3  WHERE BM='2.2' and bindid='"+processInst.getId()+"'");
		   DBSql.update("UPDATE BO_EU_NDJY_S  SET NDYSHJ = NVL(JEW, 0) + NVL(YSTZJ, 0) WHERE (JEW IS NOT NULL OR YSTZJ IS NOT NULL) and bindid='"+processInst.getId()+"'");
//		   DBSql.update("update  BO_EU_YSZX_NDJY_S ns   set  ns.NDYS=(select yt.JEW  from  BO_EU_ZJYWTB_SYT yt where yt.ZBMC=ns.ZBMC and yt.bindid='"+processInst.getId()+"')  where  ns.bindid='"+bindId+"'  ");
//		   DBSql.update("update  BO_EU_YSZX_NDJY_S ns   set  ns.NDYS=(select yt.JEW  from  BO_EU_ZJYWTB_SYT yt where yt.ZBMC='经营到款' and yt.bindid='"+processInst.getId()+"')  where  ns.bindid='"+bindId+"'  and ns.ZBMC='经营收入' ");
//		   DBSql.update("update  BO_EU_YSZX_NDJY_S ns   set  ns.NDYS=(select sum(yt.JEW)  from  BO_EU_YSZX_NDJY_S yt where yt.BM like  '%2.7.%' and yt.bindid='"+processInst.getId()+"')  where  ns.bindid='"+processInst.getId()+"'  and ns.ZBMC='经营费用' ");
//         
		   baseUtil.hxzxsSum(processInst.getId(), "BO_EU_NDJY_S", "JEW");
		   baseUtil.hxzxsSum(processInst.getId(), "BO_EU_NDJY_S", "NDYSHJ");
    
    }
  }
  
  
}