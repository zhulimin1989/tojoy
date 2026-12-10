package com.awspaas.user.apps.tjapmgt.event;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListenerInterface;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;

public class dgSendMassage extends ExecuteListener implements ExecuteListenerInterface {
    @Override
    public String getDescription() {
        return "发送任务通知";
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
       //获取任务ID
        String TaskId = ctx.getTaskInstance().getId();
        //获取办理人
        String uid=ctx.getTaskInstance().getTarget();
        
        
        SDK.getTaskAPI().completeTask(TaskId, uid);
    }
    
    
}
