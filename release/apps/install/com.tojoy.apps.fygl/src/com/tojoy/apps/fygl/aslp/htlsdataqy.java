package com.tojoy.apps.fygl.aslp;

import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListenerInterface;

public class htlsdataqy extends ExecuteListener implements ExecuteListenerInterface{
	@Override
	public String getDescription() {
		return "将旧的合同管理模块中的合同申请数据迁移到费用管理模块中的合同功能模块中";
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
//		Map<String, Object> mapQyy = null;
//		String strQyySql = "select * from BO_EU_HTTZ_MAIN where IFLAST='1'";
//		List<RowMap> lsQyy = DBSql.getMaps(strQyySql, mapQyy);
	}

}
