package com.tojoy.apps.fygl.event;

import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.tojoy.apps.fygl.util.YsBaseUtil;
import com.tojoy.apps.fygl.util.baseUtil;
import com.tojoy.apps.fygl.util.publicBaseUtil;

public class SKApplyCompletedAfterT extends ExecuteListener
{
  public String getDescription()
  {
    return "收款回写执行数";
  }

  public String getProvider()
  {
    return "梁雪冬";
  }

  public String getVersion()
  {
    return "1.0";
  }

  public void execute(ProcessExecutionContext ctx) throws Exception{
    
    
    //准备回写执行数
    
	//遍历付款
    BO  boFkbhxM = ctx.getBO("BO_TJ_YC_SKYS_M");
    String  BINDID =ctx.getProcessInstance().getId();
	 //业务线
    String  YWX = boFkbhxM.getString("YWX");
    String  PAYMENT_UNIT = boFkbhxM.getString("SKDW");
    String  PAYMENT_TYPE="1";
   	if(YWX.equals("平台集团")||YWX.equals("企服总部")||YWX.equals("网科集团")||YWX.equals("开发板块")||YWX.equals("智慧企服")||(PAYMENT_UNIT.equals("海南天九叁号飞享管理咨询中心（有限合伙）")&&PAYMENT_TYPE.equals("1"))||(PAYMENT_UNIT.equals("海南天九二号飞享管理咨询中心（有限合伙）")&&PAYMENT_TYPE.equals("1"))||(PAYMENT_UNIT.equals("海南天九一号飞享管理咨询中心（有限合伙）")&&PAYMENT_TYPE.equals("1"))||(PAYMENT_UNIT.equals("海南天九五号飞享管理咨询中心（有限合伙）")&&PAYMENT_TYPE.equals("1"))){
       	System.out.println("企服暂时不回写！");
       }else{
    baseUtil.hxzxsSK(BINDID, boFkbhxM);
    }
    
    
    
  }
}