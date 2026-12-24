package com.tojoy.apps.fygl.event;

import java.math.BigDecimal;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.sdk.local.SDK;

public class fkywLsjkCxProcessCompleted extends ExecuteListener {

	@Override
	public String getDescription() {
		return "将审批通过后的本次冲销的金额反写到待冲历史借款数据，控制后续的冲销";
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
		String strLsdjbh = ctx.getVariable("lsdjbh").toString();
		BO boM = ctx.getBO("BO_TJ_YC_FKBX_M");
		BO boLs = SDK.getBOAPI().query("BO_TJ_DCLSJK").addQuery("DJBH=", strLsdjbh).detail();
		BigDecimal bdCxje = new BigDecimal(boM.getString("BXJEHJ"));
		BigDecimal bdWcxje = new BigDecimal(boLs.getString("WCYE"));
		BigDecimal bdTmp = new BigDecimal("0.00");
		bdTmp = bdWcxje.subtract(bdCxje);
		BO boLsData = new BO();
		boLsData.setId(boLs.getId());
		boLsData.set("WCYE", bdTmp);
		SDK.getBOAPI().update("BO_TJ_DCLSJK", boLsData);
	}

}
