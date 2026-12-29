package com.tojoy.apps.fygl.plzd;

/**
 * 台账同步任务互斥锁被其它节点/任务占用，等待超时。
 * 锁与业务写入在同一数据库事务内，事务提交/回滚/连接断开时由数据库自动释放。
 */
public class JobLockBusyException extends RuntimeException {

	private static final long serialVersionUID = 1L;

	private final String lockKey;

	public JobLockBusyException(String lockKey) {
		super("任务锁[" + lockKey + "]正被其它任务占用");
		this.lockKey = lockKey;
	}

	public String getLockKey() {
		return lockKey;
	}
}
