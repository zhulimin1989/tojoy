package com.tojoy.apps.fygl.event;

import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;

import com.tojoy.apps.fygl.util.ValueUtils;
import com.tojoy.apps.fygl.util.fyglUtil;

public class myThread implements Runnable {
	private final String filePathNm;
	private final String barCode;
	private final CountDownLatch done = new CountDownLatch(1);
	private volatile boolean isStop;
	private volatile boolean success;
	private volatile Throwable error;

	public myThread(String fileNm, String barCode) {
		this.filePathNm = fileNm;
		this.barCode = barCode;
	}

	@Override
	public void run() {
		try {
			// 单次应用防伪条码，避免循环重复向同一PDF叠加条码
			if (!isStop && !ValueUtils.blank(this.barCode) && !ValueUtils.blank(this.filePathNm)) {
				fyglUtil.addSecurityFlg(this.barCode, this.filePathNm);
				success = true;
			}
		} catch (Throwable ex) {
			error = ex;
		} finally {
			done.countDown();
		}
	}

	/** 等待条码应用完成，超时返回false */
	public boolean awaitDone(long timeout, TimeUnit unit) throws InterruptedException {
		return done.await(timeout, unit);
	}

	public boolean isSuccess() {
		return success;
	}

	public Throwable getError() {
		return error;
	}

	public void stopThread(boolean isStop) {
		this.isStop = isStop;
	}
}
