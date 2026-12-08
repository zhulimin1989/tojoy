package com.tojoy.apps.fygl.event;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListenerInterface;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;
import com.tojoy.apps.fygl.Const.fyglConst;

public class updateHtstToGz extends ExecuteListener implements ExecuteListenerInterface {
	@Override
	public String getDescription() {
		return "更新合同审批状态到待盖章";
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
		String strBindId = ctx.getProcessInstance().getId();
		SDK.getBOAPI().updateByBindId("BO_TJ_HTSQJL", strBindId, "APV_ST", "待盖章");

		BO boHt = ctx.getBO("BO_TJ_HTSQJL");
		String strConNo = boHt.getString("CON_NO");
		String strFileId = boHt.getString("ORIG_FILE");
		String strId = boHt.getString("ID");

		String strWfcSql = "select ID from WFC_FORMFILES WHERE BOID='" + strId + "'";
		String strWfcFileId = DBSql.getString(strWfcSql);

		String strFilePath = fyglConst.FYGL_FILE_PATH + "/" + strWfcFileId.substring(strWfcFileId.length() - 3) + "/"
				+ strWfcFileId + "/ILE/ORIG_FILE/" + strFileId;
		String strClPath = strFilePath.replaceAll("/", "\\\\");

		// 自定义电子合同添加防伪条码线程
		myThread runnable = new myThread(strClPath, strConNo);
		Thread thread = new Thread(runnable, "电子合同添加防伪条码子线程");
		thread.start();
		// 睡9秒
		Thread.sleep(5000);
		// 停止线程
		runnable.stopThread(true);
	}
}
