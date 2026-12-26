package com.tojoy.apps.fygl.util;

import java.util.List;

import com.actionsoft.bpms.commons.database.RowMap;

/**
 * 统一 SQL 查询抽象，便于公共工具类在平台 DBSql 与测试网关之间复用。
 */
public interface SqlQuery {

	/** 查询多行，支持 ? 占位符 */
	List<RowMap> queryMaps(String sql, Object... params);

	/** 查询单行（取首行），无数据返回 null */
	RowMap queryMap(String sql, Object... params);

	/** 查询单值（首行首列），无数据返回 null */
	String queryString(String sql, Object... params);
}
