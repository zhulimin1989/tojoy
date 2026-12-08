package com.tojoy.apps.fygl.event;

import java.math.BigDecimal;
import java.util.List;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListener;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListenerInterface;
import com.actionsoft.exception.BPMNError;

public class skywSgQrSrFormCompleteValidate extends InterruptListener implements InterruptListenerInterface{
	@Override
	public String getDescription() {
		return "应收制单在经办人提交时，进行流程表单办理前校验";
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
		List<BO> lsboYss = ctx.getBOQuery("BO_TJ_YC_YS_S").list();
		for (BO boYss : lsboYss) {
			String strDkbh = boYss.getString("DKBH"); // 对款编号
			BigDecimal bdYsje = new BigDecimal(boYss.getString("YSJE")); // 金额
			BigDecimal bdDkje = new BigDecimal(boYss.getString("SKJE")); // 收款金额
			BigDecimal bdLjqrsrje = new BigDecimal(boYss.getString("LJQRSRJE")); // 累计确认收入金额
			BigDecimal bdLjTmp = new BigDecimal("0.00");
			bdLjTmp = bdLjqrsrje.add(bdYsje);
			if (bdLjTmp.compareTo(bdDkje) > 0) {
				throw new BPMNError("skywXtQrSrFormCompleteValidate01", strDkbh + "的确认收入金额超出到款金额，请确认并修改后再提交！");
			}
		}
		return true;
	}

}
