package com.awspaas.user.apps.tjhtgl.event;

import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListenerInterface;
import com.actionsoft.sdk.local.SDK;

public class ztActivAfLvForDgz extends ExecuteListener implements ExecuteListenerInterface {
    @Override
    public String getDescription() {
        return "添加防伪标识后，更新单据状态为待盖章";
    }

    @Override
    public String getProvider() {
        return "张志东";
    }

    @Override
    public String getVersion() {
        return "1.0";
    }

    public void execute(ProcessExecutionContext ctx) throws Exception {
        String strBindid = ctx.getProcessInstance().getId();
        SDK.getBOAPI().updateByBindId("BO_EU_TJHTGLP_SPD", strBindid, "APV_ST", "待盖章");
    }
}
