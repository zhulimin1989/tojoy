package com.tojoy.apps.fygl.util;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.org.model.DepartmentModel;
import com.actionsoft.sdk.local.SDK;
import com.actionsoft.sdk.local.api.ORGAPI;

/** BPM 部门（ORGDEPARTMENT/ORGAPI）存在性与核算部门层级查询公共方法。 */
public final class DeptArchiveUtils {

	/**
	 * 部门费用属性 ORGDEPARTMENT.EXT6：当前部门优先，否则沿上级逐级继承最近的非空值。
	 * 平台 DepartmentModel 未暴露 EXT6，因此仅此处保留 SQL 查询。
	 */
	private static final String SQL_EXPENSE_ATTR_BY_DEPT_ID = "select EXT6 from ("
			+ "select O.EXT6 as EXT6,LEVEL as LV from ORGDEPARTMENT O "
			+ "start with O.ID=? and O.CLOSED=0 "
			+ "connect by NOCYCLE prior O.PARENTDEPARTMENTID=O.ID and O.CLOSED=0 "
			+ "order by LV) where EXT6 is not null and trim(EXT6) is not null and rownum=1";

	private DeptArchiveUtils() {
	}

	/** 核算部门在指定法人单位所属集团下是否存在有效 BPM 部门 */
	public static boolean existsActiveDept(SqlQuery query, String pkOrg, String deptName) {
		return findActiveDept(query, pkOrg, deptName).isFound();
	}

	/** 核算部门在指定法人单位所属集团下查找结果，失败时包含给用户的提示 */
	public static BPMDeptUtils.DeptLookupResult findActiveDept(SqlQuery query, String pkOrg, String deptName) {
		return BPMDeptUtils.findDeptResultByFkdwPk(query, pkOrg, deptName);
	}

	/** 使用平台 DBSql 查询核算部门是否存在 */
	public static boolean existsActiveDept(String pkOrg, String deptName) {
		return existsActiveDept(DBSqlQuery.INSTANCE, pkOrg, deptName);
	}

	/**
	 * 根据核算部门 BPM 部门ID（ORGDEPARTMENT.ID）填充上级核算部门名称：
	 * HSBM_LV2 = 当前核算部门的上级部门名称，HSBM_LV1 = 再上一级部门名称。
	 * 调用方负责先写入 HSBM_LV3。
	 */
	public static void fillHsbmLevels(SqlQuery query, BO bo, String hsbmPk) {
		fillHsbmLevels(BPMDeptUtils.orgAPI(query), bo, hsbmPk);
	}

	/** 通过 ORGAPI 查询部门层级并填充 HSBM_LV2 / HSBM_LV1 */
	public static void fillHsbmLevels(ORGAPI orgAPI, BO bo, String hsbmPk) {
		if (orgAPI == null || bo == null || ValueUtils.blank(hsbmPk)) {
			return;
		}
		DepartmentModel current = orgAPI.getDepartmentById(hsbmPk.trim());
		if (current == null) {
			return;
		}
		String pid = trimToNull(current.getParentDepartmentId());
		if (pid == null) {
			return;
		}
		DepartmentModel parent = orgAPI.getDepartmentById(pid);
		if (parent == null) {
			return;
		}
		bo.set("HSBM_LV2", parent.getName());
		String pid1 = trimToNull(parent.getParentDepartmentId());
		DepartmentModel grandParent = pid1 == null ? null : orgAPI.getDepartmentById(pid1);
		bo.set("HSBM_LV1", grandParent == null ? null : grandParent.getName());
	}

	/** 使用平台 ORGAPI 填充 HSBM_LV2 / HSBM_LV1 */
	public static void fillHsbmLevels(BO bo, String hsbmPk) {
		fillHsbmLevels(SDK.getORGAPI(), bo, hsbmPk);
	}

	/**
	 * 查询 BPM 部门的部门费用属性（ORGDEPARTMENT.EXT6）。
	 * 当前部门有值取当前部门，否则沿上级部门逐级继承最近的非空值；无值时返回空串。
	 */
	public static String findDeptExpenseAttribute(SqlQuery query, String deptPk) {
		if (query == null || ValueUtils.blank(deptPk)) {
			return "";
		}
		String attr = query.queryString(SQL_EXPENSE_ATTR_BY_DEPT_ID, deptPk.trim());
		return attr == null ? "" : attr.trim();
	}

	/** 使用平台 DBSql 查询部门费用属性 */
	public static String findDeptExpenseAttribute(String deptPk) {
		return findDeptExpenseAttribute(DBSqlQuery.INSTANCE, deptPk);
	}

	private static String trimToNull(String value) {
		if (value == null) {
			return null;
		}
		String trimmed = value.trim();
		return trimmed.isEmpty() ? null : trimmed;
	}
}
