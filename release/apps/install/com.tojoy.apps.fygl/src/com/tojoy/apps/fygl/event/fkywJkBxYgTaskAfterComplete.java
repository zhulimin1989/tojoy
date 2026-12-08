package com.tojoy.apps.fygl.event;

import java.math.BigDecimal;
import java.util.List;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListenerInterface;
import com.actionsoft.sdk.local.SDK;

public class fkywJkBxYgTaskAfterComplete extends ExecuteListener implements ExecuteListenerInterface{
	@Override
	public String getDescription() {
		return "借款与报销单提交数据后，合算付款金额合计";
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
		String strNodeId = ctx.getTaskInstance().getActivityDefId();
		// 经办人节点
		if ("obj_ca0decc9a4f00001e9853d6016301279".equals(strNodeId)) {
			ctx.setVariable("fysqBranch", "1");
			BO boFkbx = ctx.getBO("BO_TJ_YC_FKBX_M");
			String strJsfs = boFkbx.getString("JSFS");
			List<BO> lsboFk = ctx.getBOQuery("BO_TJ_YC_FK_S").list();
			if (!"冲销".equals(strJsfs)) {
				BigDecimal bdFkmx = new BigDecimal("0.00");
				for (BO boFk : lsboFk) {
					if (boFk.get("FKMXJE") != null) {
						bdFkmx = bdFkmx.add(new BigDecimal(boFk.getString("FKMXJE")));
					}
				}
				// 付款金额合计
				SDK.getBOAPI().updateByBindId("BO_TJ_YC_FKBX_M", strBindId, "FKJEHJ", bdFkmx);
			} else {
				if (lsboFk.size() > 0) {
					SDK.getBOAPI().removeByBindId("BO_TJ_YC_FK_S", strBindId);
					BO boUpd = new BO();
					boUpd.setBindId(strBindId);
					boUpd.set("FKTYPE", "");
					boUpd.set("FKJEHJ", "0");
					SDK.getBOAPI().updateByBindId("BO_TJ_YC_FKBX_M", boUpd);
				}
			}
		}
	}

}
