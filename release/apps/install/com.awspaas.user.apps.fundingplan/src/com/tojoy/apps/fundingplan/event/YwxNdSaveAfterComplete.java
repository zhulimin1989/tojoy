package com.tojoy.apps.fundingplan.event;

import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListenerInterface;
import com.tojoy.apps.fundingplan.util.baseUtil;

public class YwxNdSaveAfterComplete extends ExecuteListener implements ExecuteListenerInterface {
    @Override
    public String getDescription() {
        return "业务线年度经营预算";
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
        
           baseUtil.hxzxsSum(bindId, "BO_EU_NDJY_S", "JEW");
		   baseUtil.hxzxsSum(bindId, "BO_EU_NDJY_S", "NDYSHJ");
       
    }
}
