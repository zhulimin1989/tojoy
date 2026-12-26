package com.tojoy.apps.fygl.plzd;

import java.util.List;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.database.RowMap;

/**
 * 批量制单与费用台账同步所需的平台能力抽象。
 * 生产实现为 {@link SdkPlzdGateway}，测试时可替换为基于 JDBC/内存的实现。
 */
public interface PlzdGateway {

	/** 查询多行，支持 ? 占位符 */
	List<RowMap> queryMaps(String sql, Object... params);

	/** 查询单行（取首行），无数据返回 null */
	RowMap queryMap(String sql, Object... params);

	/** 查询单值（首行首列），无数据返回 null */
	String queryString(String sql, Object... params);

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
}
