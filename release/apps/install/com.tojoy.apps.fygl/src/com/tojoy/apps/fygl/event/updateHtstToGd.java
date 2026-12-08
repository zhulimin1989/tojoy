package com.tojoy.apps.fygl.event;

import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListenerInterface;
import com.actionsoft.sdk.local.SDK;

public class updateHtstToGd extends ExecuteListener implements ExecuteListenerInterface{
	@Override
	public String getDescription() {
		return "更新合同审批状态到待归档";
	}

	@Override
	public String getProvider() {
		return "张志东";
	}

	@Override
	public String getVersion() {
		return "1.0";
	}

	@Override
	public void execute(ProcessExecutionContext ctx) throws Exception {
		String strBindId = ctx.getProcessInstance().getId();
		SDK.getBOAPI().updateByBindId("BO_TJ_HTSQJL", strBindId, "APV_ST", "待归档");
	}

}
