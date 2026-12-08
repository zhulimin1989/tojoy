package com.tojoy.apps.fundingplan.event;

import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListenerInterface;
import com.tojoy.apps.fundingplan.util.baseUtil;
import com.tojoy.apps.fundingplan.util.publicBaseUtil;

public class YWXNDJYSaveAfter_CWGTX extends ExecuteListener implements ExecuteListenerInterface {
    @Override
    public String getDescription() {
        return "预算执行财务官计算环节";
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
        
     
        
        //publicBaseUtil.saveAfterZX(bindId,"BO_EU_YSZX_YWXTB_Z");      
      //  baseUtil.saveAfterZXHX(bindId,"BO_EU_YSZX_YWXTB_Z");  
        
        baseUtil.saveAfterZXHX(bindId,"BO_EU_YSZX_YWXTB_Z");
		publicBaseUtil.saveAfterZX(bindId,"BO_EU_YSZX_YWXTB_Z");
     
       
    }
    
}
