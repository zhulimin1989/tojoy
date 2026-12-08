package com.tojoy.apps.fygl.event;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListenerInterface;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.sdk.local.SDK;

public class htSprSaveTaskAfterComplete extends ExecuteListener implements ExecuteListenerInterface {
	@Override
	public String getDescription() {
		return "为了方便后续查询，将流程的审批人账号拼接保存到合同审批人账号字段";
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
		String strTarget = ctx.getTaskInstance().getTarget();
		String strSpr = "";
		BO boHtsqData = ctx.getBO("BO_TJ_HTSQJL");
		if (boHtsqData.get("HTSPRS") == null) {
			strSpr = strTarget;
		} else {
			String strSprs = boHtsqData.getString("HTSPRS");
			if (strSprs.indexOf(strTarget) == -1) {
				strSpr = strSprs + ",";
				strSpr = strSpr + strTarget;
			}
		}
		if (UtilString.isNotEmpty(strSpr)) {
			SDK.getBOAPI().updateByBindId("BO_TJ_HTSQJL", ctx.getProcessInstance().getId(), "HTSPRS", strSpr);
		}
	}

}
