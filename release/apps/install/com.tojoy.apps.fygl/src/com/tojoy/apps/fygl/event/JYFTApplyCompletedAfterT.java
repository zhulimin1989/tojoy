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

public class JYFTApplyCompletedAfterT extends ExecuteListener
{
  public String getDescription()
  {
    return "经营分摊回写执行数";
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
	    String strState = ctx.getProcessInstance().getControlState();
	    System.out.println("com.tojoy.apps.fygl.event.JYFTApplyCompletedAfterT:"+strState);
	    
	    if ("end".equals(strState)){
	        //准备回写执行数
	        
	    	//遍历付款
	        BO  boFkbhxM = ctx.getBO("BO_TJ_FTJS_M");
	        String  BINDID =ctx.getProcessInstance().getId();
	        baseUtil.hxzxsDG(BINDID, boFkbhxM);
	        DBSql.update("update  BO_TJ_FTJS_M  set  ENDDATE=SYSDATE  where bindid='"+BINDID+"'");
	    }
    

  }
}