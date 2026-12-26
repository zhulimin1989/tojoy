package com.tojoy.apps.fygl.util;

import java.util.List;

import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;
import com.actionsoft.sdk.local.api.ORGAPI;

/** {@link SqlQuery} 的生产环境 DBSql 实现。 */
public final class DBSqlQuery implements SqlQuery, OrgApiProvider {

	public static final DBSqlQuery INSTANCE = new DBSqlQuery();

	private DBSqlQuery() {
	}

	@Override
	public ORGAPI getOrgAPI() {
		return SDK.getORGAPI();
	}

	@Override
	public List<RowMap> queryMaps(String sql, Object... params) {
		return DBSql.getMaps(sql, params);
	}

	@Override
	public RowMap queryMap(String sql, Object... params) {
		return DBSql.getMap(sql, params);
	}

	@Override
	public String queryString(String sql, Object... params) {
		return DBSql.getString(sql, params);
	}
}
