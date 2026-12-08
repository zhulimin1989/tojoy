package com.tojoy.apps.fygl.event;

import com.actionsoft.exception.BPMNError;
import com.tojoy.apps.fygl.util.fyglUtil;

public class myThread implements Runnable {
	private volatile boolean isStop;
	private String filePathNm = "";
	private String barCode = "";

	public myThread(String fileNm, String barCode) {
		this.filePathNm = fileNm;
		this.barCode = barCode;
	}

	@Override
	public void run() {
		while (!isStop) {
			synchronized (myThread.class) {
				try {
					Thread.sleep(1000);
					// 右上角添加条码
					fyglUtil.addSecurityFlg(this.barCode, this.filePathNm);
				} catch (Exception ex) {
					throw new BPMNError("addSecurityFlg001", ex.toString());
				}
			}
		}
	}

	public void stopThread(boolean isStop) {
		this.isStop = isStop;
	}
}
