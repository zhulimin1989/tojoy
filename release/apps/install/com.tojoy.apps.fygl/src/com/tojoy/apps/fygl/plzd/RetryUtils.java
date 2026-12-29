package com.tojoy.apps.fygl.plzd;

import java.sql.SQLException;
import java.sql.SQLRecoverableException;
import java.sql.SQLTransientException;

import com.actionsoft.sdk.local.api.LogAPI;

/**
 * 进程内短重试：只重试网络断开/连接异常/死锁等临时性错误，
 * 业务约束、语法错误、锁被占用（JobLockBusyException）不重试。
 */
public final class RetryUtils {

	public static final int DEFAULT_MAX_ATTEMPTS = 3;
	private static final long[] RETRY_DELAYS_MS = { 200L, 500L, 1000L };

	private RetryUtils() {
	}

	public static void run(String actionName, Runnable action) {
		run(actionName, DEFAULT_MAX_ATTEMPTS, action);
	}

	public static void run(String actionName, int maxAttempts, Runnable action) {
		if (action == null) {
			return;
		}
		int attempts = Math.max(1, maxAttempts);
		for (int attempt = 1;; attempt++) {
			try {
				action.run();
				return;
			} catch (RuntimeException ex) {
				if (attempt >= attempts || !isRetryable(ex)) {
					throw ex;
				}
				long delay = delayForAttempt(attempt);
				LogAPI.getLogger(RetryUtils.class).warn("任务[" + actionName + "]第" + attempt + "次执行失败，"
						+ delay + "ms后进行第" + (attempt + 1) + "次重试: " + messageOf(ex));
				sleep(delay);
			}
		}
	}

	public static boolean isRetryable(Throwable ex) {
		if (ex == null) {
			return false;
		}
		Throwable cur = ex;
		while (cur != null) {
			if (cur instanceof JobLockBusyException) {
				return false;
			}
			if (cur instanceof SQLRecoverableException || cur instanceof SQLTransientException) {
				return true;
			}
			if (cur instanceof SQLException) {
				SQLException sqlEx = (SQLException) cur;
				for (SQLException one = sqlEx; one != null; one = one.getNextException()) {
					int code = one.getErrorCode();
					if (isRetryableOracleCode(code)) {
						return true;
					}
					String state = one.getSQLState();
					if (state != null && state.startsWith("08")) {
						return true;
					}
				}
			}
			cur = cur.getCause();
		}
		return false;
	}

	private static boolean isRetryableOracleCode(int code) {
		// 60: deadlock, 3113/3114: end-of-file/not connected, 12170/12541/12545/12547/12571: network
		// 17002/17008/17410: Oracle JDBC connection closed/reset
		return code == 60 || code == 3113 || code == 3114 || code == 12170 || code == 12541 || code == 12545
				|| code == 12547 || code == 12571 || code == 17002 || code == 17008 || code == 17410;
	}

	public static long delayForAttempt(int attempt) {
		int idx = Math.max(0, attempt - 1);
		if (idx >= RETRY_DELAYS_MS.length) {
			return RETRY_DELAYS_MS[RETRY_DELAYS_MS.length - 1];
		}
		return RETRY_DELAYS_MS[idx];
	}

	private static void sleep(long millis) {
		try {
			Thread.sleep(millis);
		} catch (InterruptedException ex) {
			Thread.currentThread().interrupt();
			throw new RuntimeException("重试等待被中断", ex);
		}
	}

	private static String messageOf(Throwable ex) {
		String msg = ex == null ? null : ex.getMessage();
		return msg == null ? String.valueOf(ex) : msg;
	}
}
