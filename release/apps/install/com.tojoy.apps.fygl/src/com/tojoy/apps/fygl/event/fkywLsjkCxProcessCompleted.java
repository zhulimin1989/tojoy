package com.tojoy.apps.fygl.event;

import java.math.BigDecimal;
import java.util.List;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.BPMNError;
import com.actionsoft.sdk.local.SDK;
import com.tojoy.apps.fygl.util.AmountUtils;

import net.sf.json.JSONArray;
import net.sf.json.JSONObject;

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

	private static BigDecimal dec(Object v) {
		try {
			return AmountUtils.dec(v);
		} catch (RuntimeException ex) {
			return BigDecimal.ZERO;
		}
	}

	@Override
	public void execute(ProcessExecutionContext ctx) throws Exception {
		//同一流程重复触发时不再重复扣减
		Object applied = ctx.getVariable("lscxApplied");
		if (applied != null && "1".equals(applied.toString())) {
			return;
		}
		Object varCx = ctx.getVariable("lscxmx");
		if (varCx != null && !UtilString.isEmpty(varCx.toString())) {
			// 新流程：按发起时保存的逐笔借款冲销明细反写，每笔借款分别扣减
			JSONArray arr;
			try {
				arr = JSONArray.fromObject(varCx.toString());
			} catch (RuntimeException ex) {
				arr = null;
			}
			if (arr != null && !arr.isEmpty()) {
				for (int i = 0; i < arr.size(); i++) {
					Object elem = arr.get(i);
					if (!(elem instanceof JSONObject)) {
						continue;
					}
					JSONObject item = (JSONObject) elem;
					String djbh = item.optString("jkbh", "");
					if (djbh.trim().isEmpty()) {
						continue;
					}
					BigDecimal cxje = dec(item.get("cxje"));
					updateLoan(djbh.trim(), cxje);
				}
				ctx.setVariable("lscxApplied", "1");
				return;
			}
		}
		Object varDjbh = ctx.getVariable("lsdjbh");
		if (varDjbh == null || UtilString.isEmpty(varDjbh.toString())) {
			return;
		}
		String strLsdjbh = varDjbh.toString().trim();
		if (strLsdjbh.startsWith("[")) {
			// 兼容：lsdjbh 为全部历史借款编号数组，金额按报销冲账明细顺序对应
			JSONArray arr = JSONArray.fromObject(strLsdjbh);
			List<BO> bxList = ctx.getBOQuery("BO_TJ_YC_BX_S").list();
			for (int i = 0; i < arr.size(); i++) {
				String djbh = arr.optString(i, "");
				if (djbh == null || djbh.trim().isEmpty()) {
					continue;
				}
				BigDecimal cxje = BigDecimal.ZERO;
				if (bxList != null && i < bxList.size()) {
					cxje = dec(bxList.get(i).get("BXMXJE"));
				}
				updateLoan(djbh.trim(), cxje);
			}
			ctx.setVariable("lscxApplied", "1");
			return;
		}
		// 兼容历史流程：lsdjbh 为单个借款编号，冲销金额取主表合计
		BO boM = ctx.getBO("BO_TJ_YC_FKBX_M");
		BigDecimal bdCxje = boM == null ? BigDecimal.ZERO : dec(boM.getString("BXJEHJ"));
		updateLoan(strLsdjbh, bdCxje);
		ctx.setVariable("lscxApplied", "1");
	}

	private void updateLoan(String djbh, BigDecimal cxje) {
		BO boLs = SDK.getBOAPI().query("BO_TJ_DCLSJK").addQuery("DJBH=", djbh).detail();
		if (boLs == null || boLs.getId() == null) {
			return;
		}
		BigDecimal bdWcxje = dec(boLs.getString("WCYE"));
		BigDecimal bdCx = cxje == null ? BigDecimal.ZERO : cxje;
		//冲销金额不得超过该笔借款未冲余额
		if (bdCx.compareTo(bdWcxje) > 0) {
			throw new BPMNError("fygl", "借款[" + djbh + "]本次冲销金额" + bdCx + "超过未冲余额" + bdWcxje + "，不允许冲销！");
		}
		BigDecimal bdTmp = bdWcxje.subtract(bdCx);
		BO boLsData = new BO();
		boLsData.setId(boLs.getId());
		boLsData.set("WCYE", bdTmp);
		SDK.getBOAPI().update("BO_TJ_DCLSJK", boLsData);
	}

}
