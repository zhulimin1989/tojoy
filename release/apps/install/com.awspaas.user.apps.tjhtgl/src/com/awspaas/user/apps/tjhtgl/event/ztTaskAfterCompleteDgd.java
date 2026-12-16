package com.awspaas.user.apps.tjhtgl.event;

import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListenerInterface;
import com.actionsoft.sdk.local.SDK;

public class ztTaskAfterCompleteDgd extends ExecuteListener implements ExecuteListenerInterface {

    public ztTaskAfterCompleteDgd() {
    }

    public String getDescription() {
        return "印章管理员同意后，更新单据状态为待归档";
    }

    public String getProvider() {
        return "张志东";
    }

    public String getVersion() {
        return "1.0";
    }

    public void execute(ProcessExecutionContext ctx) throws Exception {
        String strBindid = ctx.getProcessInstance().getId();
        if (SDK.getTaskAPI().isChoiceActionMenu(ctx.getTaskInstance(), "同意")) {
            SDK.getBOAPI().updateByBindId("BO_EU_TJHTGLP_SPD", strBindid, "APV_ST", "待归档");
        }
    }


}
