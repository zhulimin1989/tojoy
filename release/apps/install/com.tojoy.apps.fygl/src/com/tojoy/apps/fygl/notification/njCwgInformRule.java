package com.tojoy.apps.fygl.notification;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ValueListener;
import com.actionsoft.bpms.util.DBSql;

public class njCwgInformRule extends ValueListener {

	/**
	 * 内部结算单据审批完成后知会结入方财务官
	 */
	@Override
	public String execute(ProcessExecutionContext ctx) throws Exception {
		BO boNj = ctx.getBO("BO_TJ_FTJS_M");
		// 结入方
		String strFrdw = boNj.getString("JRFDW_PK");
		String strNjCwgSql = "select CWBP from BO_TJ_REVIEWER_FR where FRDW_PK='" + strFrdw + "'";
		String strCwg = DBSql.getString(strNjCwgSql);
		return strCwg;
	}
}
