package com.tojoy.apps.fygl.event;

import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListenerInterface;
import com.actionsoft.sdk.local.SDK;

public class fysqYqzlTaskAfterComplete extends ExecuteListener implements ExecuteListenerInterface {
	@Override
	public String getDescription() {
		return "费用申请流程银企直连付款失败，设置驳回的意见记录";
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
		String strBranch = SDK.getProcessAPI().getVariable(ctx.getProcessInstance().getId(), "fysqBranch").toString();
		if ("2".equals(strBranch)) {
			String strBackMsg = SDK.getProcessAPI().getVariable(ctx.getProcessInstance().getId(), "fysqBackMsg")
					.toString();
			SDK.getTaskAPI().commitComment(ctx.getTaskInstance().getId(), "admin", "不同意", strBackMsg, true);
		}
	}

}
