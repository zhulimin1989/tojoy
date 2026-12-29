package com.tojoy.apps.fygl.plzd;

import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.locks.ReentrantLock;

/**
 * 单JVM内的按键可重入锁，供轻量/测试网关作为分布式锁不可用时的兜底实现。
 */
final class PlzdLocalLock {

	private static final ConcurrentHashMap<String, ReentrantLock> LOCKS = new ConcurrentHashMap<String, ReentrantLock>();

	private PlzdLocalLock() {
	}

	static boolean tryLock(String key, long timeoutSeconds) {
		if (key == null) {
			return true;
		}
		ReentrantLock lock = LOCKS.get(key);
		if (lock == null) {
			ReentrantLock created = new ReentrantLock();
			ReentrantLock prev = LOCKS.putIfAbsent(key, created);
			lock = prev == null ? created : prev;
		}
		try {
			return lock.tryLock(Math.max(0L, timeoutSeconds), TimeUnit.SECONDS);
		} catch (InterruptedException ex) {
			Thread.currentThread().interrupt();
			return false;
		}
	}

	static void unlock(String key) {
		if (key == null) {
			return;
		}
		ReentrantLock lock = LOCKS.get(key);
		if (lock != null && lock.isHeldByCurrentThread()) {
			lock.unlock();
		}
	}
}
