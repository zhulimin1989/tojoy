package com.tojoy.apps.fygl.plzd;

import java.util.List;

import com.actionsoft.bpms.bo.engine.BO;
import com.tojoy.apps.fygl.util.SqlQuery;

/**
 * 批量制单与费用台账同步所需的平台能力抽象。
 * 生产实现为 {@link SdkPlzdGateway}，测试时可替换为基于 JDBC/内存的实现。
 */
public interface PlzdGateway extends SqlQuery {
	/** 执行增删改，支持 ? 占位符 */
	int update(String sql, Object... params);

	/** 执行带 IN 条件的批量更新：sqlPrefix 末尾追加 " and <inColumn> in (?,...)"，返回影响行数 */
	int updateIn(String sqlPrefix, List<Object> prefixParams, String inColumn, List<String> inValues);

	/** 执行规则表达式 @sqlSet(sql,|)，返回结果拼接串 */
	String sqlSet(String sql);

	/** 执行规则表达式 @departmentPathName(org,deptId) */
	String departmentPathName(String deptId);

	/** 生成单据编号 @strAdd(ZF,@year(),@month(),@dayOfMonth(),@sequence(@date,4,0)) */
	String nextDjb();

	/** 解析兼职部门路径为 AWS 组织部门ID，找不到时抛出业务异常 */
	String getJzbmidByBmqlj(String strBm, String uid);

	/** 创建流程实例并启动、取消回收站标记，返回流程句柄（由实现定义的不透明对象） */
	Object startProcess(String defId, String uid, String jzbmId, String title);

	/** 完成首环节任务 */
	void completeTask(Object processHandle, String userId);

	void setProcessVariable(Object processHandle, String name, String value);

	String getFormUrl(Object processHandle, String sid);

	/** 查询 BO 详情（历史借款单据） */
	BO queryBoDetail(String boName, String field, String value);

	/** 以流程实例为归属创建业务数据 */
	void createBoByProcess(String boName, BO bo, Object processHandle, Object uc);

	void createBoListByProcess(String boName, List<BO> list, Object processHandle, Object uc);

	/** 以 bindId 创建业务数据（admin 维护的同步表） */
	void createStandaloneBo(String boName, BO bo, String bindId, String user);

	/** 批量以同一 bindId 创建业务数据（admin 维护的同步表） */
	void createStandaloneBoList(String boName, List<BO> list, String bindId, String user);

	/** 将源表 bindId 对应数据复制到台账表并删除源数据 */
	void archiveAndRemove(String boName, String tzName, String bindId);

	/** 批量将源表多个 bindId 对应数据复制到台账表并删除源数据（同一事务内完成） */
	void archiveAndRemoveBatch(String boName, String tzName, List<String> bindIds);

	/** 获取跨节点互斥锁（默认单JVM兜底，生产实现使用数据库锁），超时返回false */
	default boolean tryLock(String key, long timeoutSeconds) {
		return PlzdLocalLock.tryLock(key, timeoutSeconds);
	}

	/** 释放互斥锁 */
	default void unlock(String key) {
		PlzdLocalLock.unlock(key);
	}

	/** 清理流程创建后已落库的流程数据及流程实例，清理成功返回true；默认实现无外部流程资源 */
	default boolean cleanupProcess(Object processHandle, String userId) {
		return true;
	}

	/**
	 * 在事务内先执行删除再批量创建独立数据（如费用查询台账整体重建）。
	 * 默认实现按先删后建顺序执行，失败时尽力清空半成品数据。
	 */
	default void replaceStandaloneData(String boName, String deleteSql, Object[] deleteParams, List<BO> list,
			String bindId, String user) {
		try {
			update(deleteSql, deleteParams);
			createStandaloneBoList(boName, list, bindId, user);
		} catch (RuntimeException ex) {
			try {
				update(deleteSql, deleteParams);
			} catch (RuntimeException ignore) {
			}
			throw ex;
		}
	}

	/**
	 * 批量创建多组独立数据（每组使用各自bindId），默认按组依次创建。
	 * 生产实现应在同一事务内完成，失败整体回滚。
	 */
	default void createStandaloneGroups(String boName, List<List<BO>> groups, List<String> bindIds, String user) {
		if (groups == null) {
			return;
		}
		for (int i = 0; i < groups.size(); i++) {
			String bindId = bindIds != null && i < bindIds.size() ? bindIds.get(i) : "";
			createStandaloneBoList(boName, groups.get(i), bindId, user);
		}
	}
}
