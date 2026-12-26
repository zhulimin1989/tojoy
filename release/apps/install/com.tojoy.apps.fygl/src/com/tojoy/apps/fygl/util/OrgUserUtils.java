package com.tojoy.apps.fygl.util;

import com.actionsoft.sdk.local.SDK;

/** ORGUSER 用户/经办人信息查询公共方法。 */
public final class OrgUserUtils {

	private static final String SQL_DEPT_ID_BY_USER_ID = "SELECT DEPARTMENTID FROM ORGUSER WHERE USERID=?";
	private static final String SQL_USER_NAME_BY_USER_ID = "select USERNAME from ORGUSER where USERID=?";
	private static final String SQL_ID_CARD_BY_USER_NO = "select EXT4 from ORGUSER where USERNO=? and rownum=1";

	/** 部门路径解析器，便于流程网关在测试中替换平台规则表达式 */
	public interface DeptPathResolver {
		String resolve(String deptId);
	}

	private static final DeptPathResolver DEFAULT_DEPT_PATH_RESOLVER = new DeptPathResolver() {
		public String resolve(String deptId) {
			return SDK.getRuleAPI().executeAtScript("@departmentPathName(org," + deptId + ")");
		}
	};

	private OrgUserUtils() {
	}

	public static String findDeptId(SqlQuery query, String userId) {
		if (query == null) {
			return null;
		}
		return query.queryString(SQL_DEPT_ID_BY_USER_ID, userId);
	}

	public static String findDeptId(String userId) {
		return findDeptId(DBSqlQuery.INSTANCE, userId);
	}

	public static String findDeptPath(SqlQuery query, String userId, DeptPathResolver resolver) {
		if (resolver == null) {
			return null;
		}
		return resolver.resolve(findDeptId(query, userId));
	}

	public static String findDeptPath(String userId) {
		return findDeptPath(DBSqlQuery.INSTANCE, userId, DEFAULT_DEPT_PATH_RESOLVER);
	}

	public static String findUserName(SqlQuery query, String userId) {
		if (query == null) {
			return null;
		}
		return query.queryString(SQL_USER_NAME_BY_USER_ID, userId);
	}

	public static String findUserName(String userId) {
		return findUserName(DBSqlQuery.INSTANCE, userId);
	}

	/** 按工号查询身份证号；工号为空时返回 null */
	public static String findIdCardByUserNo(SqlQuery query, String userNo) {
		if (query == null || ValueUtils.blank(userNo)) {
			return null;
		}
		return query.queryString(SQL_ID_CARD_BY_USER_NO, userNo);
	}

	public static String findIdCardByUserNo(String userNo) {
		return findIdCardByUserNo(DBSqlQuery.INSTANCE, userNo);
	}
}
