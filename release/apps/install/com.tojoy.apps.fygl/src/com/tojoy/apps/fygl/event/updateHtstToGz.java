package com.tojoy.apps.fygl.event;

import java.util.concurrent.TimeUnit;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListenerInterface;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;
import com.actionsoft.sdk.local.api.LogAPI;
import com.tojoy.apps.fygl.Const.fyglConst;
import com.tojoy.apps.fygl.util.ValueUtils;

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
		if (ctx == null || ctx.getProcessInstance() == null) {
			return;
		}
		String strBindId = ctx.getProcessInstance().getId();
		SDK.getBOAPI().updateByBindId("BO_TJ_HTSQJL", strBindId, "APV_ST", "待盖章");

		BO boHt = ctx.getBO("BO_TJ_HTSQJL");
		if (boHt == null) {
			LogAPI.getLogger(this.getClass()).error("更新合同待盖章状态后未找到合同申请记录，流程实例ID=" + strBindId);
			return;
		}
		String strConNo = boHt.getString("CON_NO");
		String strFileId = boHt.getString("ORIG_FILE");
		String strId = boHt.getString("ID");
		if (ValueUtils.blank(strId) || ValueUtils.blank(strFileId) || ValueUtils.blank(strConNo)) {
			LogAPI.getLogger(this.getClass()).warn("合同申请缺少合同编号/原始文件/主键，跳过添加防伪条码，流程实例ID=" + strBindId);
			return;
		}

		String strWfcSql = "select ID from WFC_FORMFILES WHERE BOID=?";
		String strWfcFileId = DBSql.getString(strWfcSql, new Object[]{strId});
		if (ValueUtils.blank(strWfcFileId) || strWfcFileId.length() < 3) {
			LogAPI.getLogger(this.getClass()).warn("未找到合同对应的表单文件记录，跳过添加防伪条码，合同申请ID=" + strId);
			return;
		}

		String strFilePath = fyglConst.FYGL_FILE_PATH + "/" + strWfcFileId.substring(strWfcFileId.length() - 3) + "/"
				+ strWfcFileId + "/ILE/ORIG_FILE/" + strFileId;
		String strClPath = strFilePath.replace("/", "\\");

		// 自定义电子合同添加防伪条码：只执行一次，通过CountDownLatch等待完成并设置超时清理
		myThread runnable = new myThread(strClPath, strConNo);
		Thread thread = new Thread(runnable, "电子合同添加防伪条码子线程");
		thread.setDaemon(true);
		thread.start();
		try {
			if (!runnable.awaitDone(15, TimeUnit.SECONDS)) {
				runnable.stopThread(true);
				thread.interrupt();
				thread.join(1000);
				LogAPI.getLogger(this.getClass()).error("电子合同添加防伪条码超时，合同编号=" + strConNo + "，文件=" + strClPath);
			} else if (runnable.getError() != null) {
				LogAPI.getLogger(this.getClass()).error("电子合同添加防伪条码失败，合同编号=" + strConNo + "，" + runnable.getError().getMessage(), runnable.getError());
			}
		} catch (InterruptedException ex) {
			runnable.stopThread(true);
			thread.interrupt();
			Thread.currentThread().interrupt();
			throw ex;
		} finally {
			if (thread.isAlive()) {
				runnable.stopThread(true);
				thread.interrupt();
				try {
					thread.join(1000);
				} catch (InterruptedException ignore) {
					Thread.currentThread().interrupt();
				}
			}
		}
	}
}
