package com.tojoy.apps.fundingplan.event;

import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListenerInterface;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;

public class zxtb_ZJJH_taskComplete extends ExecuteListener implements ExecuteListenerInterface {
    @Override
    public String getDescription() {
        return "執行數回寫回填";
    }

    @Override
    public String getProvider() {
        return "梁雪冬";
    }

    @Override
    public String getVersion() {
        return "1.0";
    }

    public void execute(ProcessExecutionContext ctx) throws Exception {
    	
    	
   	 //获取bindId 
        String bindId = ctx.getProcessInstance().getId();                         
        String bid=DBSql.getString("select  BID  FROM  BO_EU_YSZX_YWXTB_M  WHERE  bindid='"+bindId+"'  ");
        DBSql.update("delete  from BO_EU_YS_YWXTB_Z  where   bindid='"+bid+"'  ");
        
		
  
    }
    
}
