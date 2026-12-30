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
		if (lsboYss != null) {
			for (BO boYss : lsboYss) {
				if (boYss == null) {
					continue;
				}
				// 对款编号
				String strDkbh = boYss.getString("DKBH");
				// 金额
				BigDecimal bdYsje = reqDec(boYss.getString("YSJE"), "确认收入金额");
				if (bdYsje.compareTo(BigDecimal.ZERO) < 0) {
					throw new BPMNError("skywXtQrSrFormCompleteValidate02", strDkbh + "的确认收入金额不能为负数，请确认并修改后再提交！");
				}
				// 收款金额
				BigDecimal bdDkje = dec(boYss.getString("SKJE"));
				// 累计确认收入金额
				BigDecimal bdLjqrsrje = dec(boYss.getString("LJQRSRJE"));
				BigDecimal bdLjTmp;
				bdLjTmp = bdLjqrsrje.add(bdYsje);
				if (bdLjTmp.compareTo(bdDkje) > 0) {
					throw new BPMNError("skywXtQrSrFormCompleteValidate01", strDkbh + "的确认收入金额超出到款金额，请确认并修改后再提交！");
				}
			}
		}
		return true;
	}

	private BigDecimal dec(String str) {
		if (str == null || str.trim().isEmpty()) {
			return BigDecimal.ZERO;
		}
		return new BigDecimal(str.trim());
	}

	private BigDecimal reqDec(String str, String label) {
		if (str == null || str.trim().isEmpty()) {
			throw new BPMNError("金额[" + label + "]为空，请确认并修改后再提交！");
		}
		try {
			return new BigDecimal(str.trim());
		} catch (NumberFormatException e) {
			throw new BPMNError("金额[" + label + "]格式不正确：" + str);
		}
	}

}
