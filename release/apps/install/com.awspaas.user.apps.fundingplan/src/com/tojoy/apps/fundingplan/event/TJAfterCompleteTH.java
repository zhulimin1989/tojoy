package com.tojoy.apps.fundingplan.event;

import java.util.List;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListenerInterface;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.tojoy.apps.fundingplan.util.baseUtil;

public class TJAfterCompleteTH extends ExecuteListener implements ExecuteListenerInterface {
    @Override
    public String getDescription() {
        return "预算抵消申请单";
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
        
        String strState = ctx.getProcessInstance().getControlState();
        if ("end".equals(strState)) {
        	
        	baseUtil.dxSum(bindId);
          	
        }

    }
    
	
    
}
