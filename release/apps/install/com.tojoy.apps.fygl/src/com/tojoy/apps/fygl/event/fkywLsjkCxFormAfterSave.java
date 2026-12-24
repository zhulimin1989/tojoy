package com.tojoy.apps.fygl.event;

import java.math.BigDecimal;
import java.util.List;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.sdk.local.SDK;

public class fkywLsjkCxFormAfterSave extends ExecuteListener{

	@Override
	public String getDescription() {
		return "历史借款冲销单点击保存按钮保存数据后，合算报销金额合计";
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
		List<BO> lsboBx = ctx.getBOQuery("BO_TJ_YC_BX_S").list();
		BigDecimal bdBxmx = new BigDecimal("0.00");
		for (BO boBx : lsboBx) {
			BigDecimal bdBxmxje = new BigDecimal(boBx.getString("BXMXJE"));
			bdBxmx = bdBxmx.add(bdBxmxje);
		}
		// BO_TJ_YC_FKBX_M
		BO boFkBxm = new BO();
		BO boM = ctx.getBO("BO_TJ_YC_FKBX_M");
		boFkBxm.set("BXJEHJ", bdBxmx);
		boFkBxm.setId(boM.getId());
		SDK.getBOAPI().update("BO_TJ_YC_FKBX_M", boFkBxm);
	}

}
