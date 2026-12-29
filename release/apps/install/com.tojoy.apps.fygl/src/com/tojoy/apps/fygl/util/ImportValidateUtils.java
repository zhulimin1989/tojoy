package com.tojoy.apps.fygl.util;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.UtilString;

/**
 * 费用数据导入前置校验公共方法：法人单位、核算部门、兼任身份部门路径。
 * 统一保留原导入校验事件的字段名与提示文案。
 */
public final class ImportValidateUtils {

	private static final String SQL_LEGAL_ENTITY = "select UNIFIED_CD from BO_TJ_TJFRDW_DA "
			+ "where DEPARTMENTNAME=? group by UNIFIED_CD";
	private static final String SQL_ROOT_DEPT_BY_NAME = "SELECT ID FROM ORGDEPARTMENT "
			+ "WHERE DEPARTMENTNAME=? AND PARENTDEPARTMENTID='0' AND CLOSED=0";
	private static final String SQL_DEPT_BY_NAME_AND_PARENT = "SELECT ID,PARENTDEPARTMENTID FROM ORGDEPARTMENT "
			+ "WHERE DEPARTMENTNAME=? AND PARENTDEPARTMENTID=? AND CLOSED=0";
	private static final String SQL_USER_IN_DEPT_COUNT = "SELECT COUNT(ID) FROM ORGUSERMAP WHERE DEPARTMENTID=? AND USERID=?";

	private ImportValidateUtils() {
	}

	/** 校验法人单位存在，成功返回 UNIFIED_CD，失败写入 errorMsg 并返回空串 */
	public static String checkLegalEntity(SqlQuery query, BO bo, String field, Map<String, String> errorMsg) {
		if (UtilString.isEmpty(bo.get(field))) {
			errorMsg.put(field, "核算法人单位在档案中不存在！");
			return "";
		}
		String unifiedCd = query == null ? null : query.queryString(SQL_LEGAL_ENTITY, bo.getString(field));
		if (UtilString.isEmpty(unifiedCd)) {
			errorMsg.put(field, "核算法人单位在档案中不存在！");
			return "";
		}
		return unifiedCd;
	}

	public static String checkLegalEntity(BO bo, String field, Map<String, String> errorMsg) {
		return checkLegalEntity(DBSqlQuery.INSTANCE, bo, field, errorMsg);
	}

	/** 校验核算部门在指定法人单位下存在，失败写入 errorMsg 并返回 false */
	public static boolean checkAccountingDept(SqlQuery query, BO bo, String field, String unifiedCd,
			Map<String, String> errorMsg) {
		if (UtilString.isEmpty(bo.get(field))) {
			errorMsg.put(field, "核算部门在部门档案中不存在！");
			return false;
		}
		BPMDeptUtils.DeptLookupResult result = DeptArchiveUtils.findActiveDept(query, unifiedCd, bo.getString(field));
		if (!result.isFound()) {
			errorMsg.put(field, result.getErrorMessage());
			return false;
		}
		return true;
	}

	public static boolean checkAccountingDept(BO bo, String field, String unifiedCd, Map<String, String> errorMsg) {
		return checkAccountingDept(DBSqlQuery.INSTANCE, bo, field, unifiedCd, errorMsg);
	}

	/**
	 * 先校验法人单位，再校验所属集团(JTNM)与集团根节点，最后在集团根节点下校验核算部门。
	 * JTNM 为空、集团根节点找不到或找到多个时错误写入法人单位字段；核算部门找不到或找到多个时写入核算部门字段。
	 */
	public static void checkFrdwAndDept(SqlQuery query, BO bo, String frdwField, String deptField,
			Map<String, String> errorMsg) {
		String unifiedCd = checkLegalEntity(query, bo, frdwField, errorMsg);
		if (UtilString.isEmpty(unifiedCd)) {
			return;
		}
		String frdw = bo.getString(frdwField);
		if (BPMDeptUtils.hasMultipleJtnmsByFrdw(query, frdw)) {
			// 同一法人维护多个不同 JTNM：按（JTNM 集团 + 核算部门名称）联合唯一匹配，错误提示挂核算部门字段
			if (UtilString.isEmpty(bo.get(deptField))) {
				errorMsg.put(deptField, "核算部门在部门档案中不存在！");
				return;
			}
			BPMDeptUtils.DeptLookupResult deptResult = BPMDeptUtils.findDeptResultByFrdw(query, frdw, bo.getString(deptField));
			if (!deptResult.isFound()) {
				errorMsg.put(deptField, deptResult.getErrorMessage());
			}
			return;
		}
		BPMDeptUtils.DeptLookupResult rootResult = BPMDeptUtils.findGroupRootResultByFrdw(query, frdw);
		if (!rootResult.isFound()) {
			errorMsg.put(frdwField, rootResult.getErrorMessage());
			return;
		}
		if (UtilString.isEmpty(bo.get(deptField))) {
			errorMsg.put(deptField, "核算部门在部门档案中不存在！");
			return;
		}
		BPMDeptUtils.DeptLookupResult deptResult = BPMDeptUtils.findDeptResultByFrdw(query, frdw, bo.getString(deptField));
		if (!deptResult.isFound()) {
			errorMsg.put(deptField, deptResult.getErrorMessage());
		}
	}

	public static void checkFrdwAndDept(BO bo, String frdwField, String deptField, Map<String, String> errorMsg) {
		checkFrdwAndDept(DBSqlQuery.INSTANCE, bo, frdwField, deptField, errorMsg);
	}

	/**
	 * 校验兼任身份部门路径，并校验当前用户属于最终部门。
	 * 字段为空时视为无兼任身份，不校验。
	 */
	public static boolean checkPartTimeDept(SqlQuery query, String uid, BO bo, String field,
			Map<String, String> errorMsg) {
		String raw = bo.get(field) == null ? null : bo.getString(field);
		if (raw == null || raw.trim().isEmpty()) {
			return true;
		}
		String[] arrBms = raw.split("/", -1);
		List<String> parts = new ArrayList<String>();
		for (String strTmpBm : arrBms) {
			parts.add(strTmpBm == null ? "" : strTmpBm.trim());
		}
		while (!parts.isEmpty() && parts.get(parts.size() - 1).isEmpty()) {
			parts.remove(parts.size() - 1);
		}
		if (parts.size() < 2) {
			errorMsg.put(field, "兼任身份部门不存在！");
			return false;
		}
		for (String part : parts) {
			if (part.isEmpty()) {
				errorMsg.put(field, "兼任身份部门不存在！");
				return false;
			}
		}

		// 路径首段必须是有效的一级部门（PARENTDEPARTMENTID='0' 且未关闭）。
		String strPid = query == null ? null : query.queryString(SQL_ROOT_DEPT_BY_NAME, parts.get(0));
		if (ValueUtils.blank(strPid)) {
			errorMsg.put(field, "兼任身份部门不存在！");
			return false;
		}
		String strJzbmid = strPid;
		for (int i = 1; i < parts.size(); i++) {
			RowMap rmBmData = query == null ? null : query.queryMap(SQL_DEPT_BY_NAME_AND_PARENT, parts.get(i), strPid);
			if (rmBmData == null || ValueUtils.blank(rmBmData.getString("ID"))) {
				errorMsg.put(field, "兼任身份部门不存在！");
				return false;
			}
			strJzbmid = rmBmData.getString("ID");
			strPid = strJzbmid;
		}
		String strJzCnt = query == null ? null : query.queryString(SQL_USER_IN_DEPT_COUNT, strJzbmid, uid);
		int iJzCnt;
		try {
			iJzCnt = ValueUtils.blank(strJzCnt) ? 0 : Integer.parseInt(strJzCnt.trim());
		} catch (NumberFormatException ex) {
			iJzCnt = 0;
		}
		if (iJzCnt == 0) {
			errorMsg.put(field, "兼任身份部门不存在！");
			return false;
		}
		return true;
	}

	public static boolean checkPartTimeDept(String uid, BO bo, String field, Map<String, String> errorMsg) {
		return checkPartTimeDept(DBSqlQuery.INSTANCE, uid, bo, field, errorMsg);
	}

	public static final String AMOUNT_FORMAT_ERROR = "金额格式不正确，请输入有效数字！";
	public static final String AMOUNT_SCALE_ERROR = "金额最多保留2位小数！";
	public static final String AMOUNT_NEGATIVE_ERROR = "金额不能为负数！";
	public static final String AMOUNT_RANGE_ERROR = "金额超出有效范围（最大99999999999999.99）！";

	/**
	 * 导入金额统一解析：与数据库 NUMBER(16,2) 及 AmountUtils.dec 口径对齐。
	 * null/空白视为 0；支持合法千分位与科学计数法；拒绝非法格式、超过2位小数、负数、超出金额上限。
	 * 解析失败写入字段级 errorMsg 并返回 null。
	 */
	public static BigDecimal parseAmount(BO bo, String field, Map<String, String> errorMsg) {
		Object rawObj = bo.get(field);
		if (rawObj == null) {
			return AmountUtils.dec("0.00");
		}
		String raw = bo.getString(field);
		String value = raw == null ? "" : raw.trim();
		if (value.isEmpty()) {
			return AmountUtils.dec("0.00");
		}
		String num = value;
		if (num.indexOf(',') >= 0) {
			if (!num.matches("[+-]?\\d{1,3}(,\\d{3})+(\\.\\d+)?")) {
				errorMsg.put(field, AMOUNT_FORMAT_ERROR);
				return null;
			}
			num = num.replace(",", "");
		}
		try {
			BigDecimal bd = new BigDecimal(num);
			if (bd.stripTrailingZeros().scale() > 2) {
				errorMsg.put(field, AMOUNT_SCALE_ERROR);
				return null;
			}
			BigDecimal normalized = bd.setScale(2, RoundingMode.HALF_UP);
			if (normalized.signum() < 0) {
				errorMsg.put(field, AMOUNT_NEGATIVE_ERROR);
				return null;
			}
			if (normalized.compareTo(AmountUtils.MAX_AMOUNT) > 0) {
				errorMsg.put(field, AMOUNT_RANGE_ERROR);
				return null;
			}
			return normalized;
		} catch (NumberFormatException ex) {
			errorMsg.put(field, AMOUNT_FORMAT_ERROR);
			return null;
		}
	}
}
