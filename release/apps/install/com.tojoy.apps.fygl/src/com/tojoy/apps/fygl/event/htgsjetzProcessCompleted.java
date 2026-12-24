package com.tojoy.apps.fygl.event;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.util.DBSql;

public class htgsjetzProcessCompleted extends ExecuteListener {

	@Override
	public String getDescription() {
		return "将审批通过后的调整后金额反映到最新的合同申请记录的合同金额中，控制后续的付款履约";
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
		BO boHtgsjetz = ctx.getBO("BO_TJ_HTGSJETZ");
		String strTzhje = boHtgsjetz.getString("ADJUSTED_AMT");
		String strId = boHtgsjetz.getString("TZJLID");
		String strGxSql = "update BO_TJ_HTSQJL set CON_AMT=" + strTzhje + " where ID='" + strId + "'";
		DBSql.update(strGxSql);
	}

}
