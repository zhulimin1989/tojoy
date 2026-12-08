package com.tojoy.apps.fygl.event;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListenerInterface;
import com.actionsoft.bpms.util.DBSql;

public class htyhsCwgTaskcomplete extends ExecuteListener implements ExecuteListenerInterface {
	@Override
	public String getDescription() {
		return "财务官提交合同印花税申请任务后，更新是否已交印花税";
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
		BO boHtyhs = ctx.getBO("BO_TJ_JNYHSJL");
		String strId = boHtyhs.getString("YHSGX_ID");
		String strUpdSql = "update BO_TJ_HTQYF set IS_YIJIAO=1 where id='" + strId + "'";
		DBSql.update(strUpdSql);
//		List<BO> lsBoHtyhs = ctx.getBOQuery("BO_TJ_JNYHS_HT").list();
//		for (BO boData : lsBoHtyhs) {
//			String strId = boData.get("YHSGX_ID").toString();
//			String strUpdSql = "update BO_TJ_HTQYF set IS_YIJIAO=1 where id='" + strId + "'";
//			DBSql.update(strUpdSql);
//		}
	}

}
