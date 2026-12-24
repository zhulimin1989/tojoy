package com.tojoy.apps.fygl.event;

import java.math.BigDecimal;
import java.util.List;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListener;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListenerInterface;
import com.actionsoft.exception.BPMNError;
import com.actionsoft.sdk.local.SDK;

public class fkywJkBxYgFormCompleteValidate extends InterruptListener implements InterruptListenerInterface {

	@Override
	public String getDescription() {
		return "借款与报销单在经办人提交时，进行流程表单办理前校验";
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
	public boolean execute(ProcessExecutionContext ctx) throws Exception {
		String strNodeId = ctx.getTaskInstance().getActivityDefId();
		boolean bChoice = SDK.getTaskAPI().isChoiceActionMenu(ctx.getTaskInstance(), "同意");
		// 财务官节点
		if ("obj_ca0e3298f6a00001adcf270516009950".equals(strNodeId) && bChoice) {
			BO boFkbx = ctx.getBO("BO_TJ_YC_FKBX_M");
			BigDecimal bdFkjehj = new BigDecimal(boFkbx.getString("FKJEHJ"));
			BigDecimal bdBxjehj = new BigDecimal(boFkbx.getString("BXJEHJ"));
			List<BO> lsboFk = ctx.getBOQuery("BO_TJ_YC_FK_S").list();
			BigDecimal bdFkmx = new BigDecimal("0.00");
			for (BO boFk : lsboFk) {
				if (boFk.get("FKMXJE") != null) {
					bdFkmx = bdFkmx.add(new BigDecimal(boFk.getString("FKMXJE")));
					if (boFk.get("XJLMXXM") == null) {
						throw new BPMNError("fkywJkBxYgFormCompleteValidate01", "付款信息的明细数据的业务类型未录入！");
					}
					if (boFk.get("XMMC") == null) {
						throw new BPMNError("fkywJkBxYgFormCompleteValidate01", "付款信息的明细数据的项目名称未录入！");
					}
				}
			}
			if (bdFkjehj.compareTo(bdFkmx) != 0) {
				throw new BPMNError("fkywJkBxYgFormCompleteValidate01", "表体录入的付款明细金额合计不等于付款金额合计，请确认并修改后再提交！");
			}

			List<BO> lsboBx = ctx.getBOQuery("BO_TJ_YC_BX_S").list();
			BigDecimal bdBxmx = new BigDecimal("0.00");
			for (BO boBx : lsboBx) {
				if (boBx.get("BXMXJE") != null) {
					bdBxmx = bdBxmx.add(new BigDecimal(boBx.getString("BXMXJE")));
					if ((boBx.get("FZLRMXXM") == null) || (boBx.get("XMMC") == null)) {
						throw new BPMNError("fkywJkBxYgFormCompleteValidate01", "报销冲账明细的明细数据的业务类型未录入！");
					}
				}
			}
			if (bdBxjehj.compareTo(bdBxmx) != 0) {
				throw new BPMNError("fkywJkBxYgFormCompleteValidate01", "表体录入的报销明细金额不等于报销金额合计，请确认并修改后再提交！");
			}
		}
		return true;
	}

}
