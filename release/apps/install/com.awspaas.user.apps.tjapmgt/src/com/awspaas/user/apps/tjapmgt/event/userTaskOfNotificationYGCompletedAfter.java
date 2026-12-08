package com.awspaas.user.apps.tjapmgt.event;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListener;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListenerInterface;
import com.actionsoft.sdk.local.SDK;

public class userTaskOfNotificationYGCompletedAfter  extends InterruptListener implements InterruptListenerInterface
{
  public String getDescription()
  {
    return "员工通知类任务";
  }

  public String getProvider()
  {
    return "梁雪冬";
  }

  public String getVersion()
  {
    return "1.0";
  }

  public boolean execute(ProcessExecutionContext ctx) throws Exception{
    String strState = ctx.getProcessInstance().getControlState();
    System.out.println("void com.awspaas.user.apps.tjapmgt.event.userTaskOfNotificationYGCompletedAfter.execute:"+strState);
    
	//获取员工付款主表信息
    BO boFkbxM = ctx.getBO("BO_EU_APMGT_YGM");
    //付款类型
    String  PAYMENT_TYPE=boFkbxM.getString("PAYMENT_TYPE");
    if ("end".equals(strState)&&PAYMENT_TYPE.equals("1")) {
    	
    	String title=SDK.getRuleAPI().executeAtScript("您提交的@form(BO_EU_APMGT_YGM,DOCUMENT_NUMBER)单号，金额@form(BO_EU_APMGT_YGM,TOTAL_PAYMENT)的票据已支付，请在收款帐户查询。");
    	 BO boFkbx = ctx.getBO("BO_EU_APMGT_YGM");
    	 String participant=boFkbx.getString("OPERATO");
    	SDK.getTaskAPI().createUserNotifyTaskInstance(ctx.getProcessInstance().getId(), ctx.getTaskInstance().getId(), "admin", participant, title);
    }
	return true;
      
      
  }
}