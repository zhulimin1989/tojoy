package com.tojoy.apps.fygl.util;

import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.HashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.sdk.local.SDK;
import com.actionsoft.sdk.local.api.ORGAPI;

/**
 * BPM 部门（ORGDEPARTMENT）查询公共工具类。
 *
 * <p>核算部门统一按 BPM 组织架构（ORGDEPARTMENT.ID）取值：
 * 先按导入的法人单位（名称或 UNIFIED_CD）在 BO_TJ_TJFRDW_DA 中取所属集团 JTNM，
 * 再到组织架构根级节点（PARENTDEPARTMENTID='0' 且 EXT1=天九共享控股集团有限公司NO、CLOSED=0）
 * 中按集团名称唯一匹配集团根节点；最后在集团根节点下按核算部门名称唯一匹配有效部门。
 * JTNM 为空、集团根节点找不到/找到多个、核算部门找不到/找到多个时均返回具体提示，不做跨集团兜底。
 * 同一法人单位存在多个不同 JTNM 时，按（JTNM 集团 + 核算部门名称）联合查找，唯一命中才有效。</p>
 *
 * <p>代扣代缴、员工往来等归属集团统一核算的科目直接取所属集团根节点
 * （{@link #findGroupRootResultByFrdw(SqlQuery, String)}）。</p>
 *
 * <p>业务表中 ACCOUNT_DEPARTMENT_PK / HSBM_PK 存 BPM 部门ID（ORGDEPARTMENT.ID），
 * ACCOUNT_DEPARTMENT / HSBM 存 BPM 部门名称（ORGDEPARTMENT.DEPARTMENTNAME）。</p>
 */
public final class BPMDeptUtils {

	/** 核算部门名称字段 */
	public static final String FIELD_ACCOUNT_DEPARTMENT = "ACCOUNT_DEPARTMENT";
	/** 核算部门主键字段（BPM ORGDEPARTMENT.ID） */
	public static final String FIELD_ACCOUNT_DEPARTMENT_PK = "ACCOUNT_DEPARTMENT_PK";

	/** 集团根节点范围：天九共享控股集团有限公司NO（与 tianjiuBaseConst.COMPANYNO_TOJOY 一致）对应的 ORGDEPARTMENT.EXT1 */
	private static final String GROUP_ROOT_EXT1 = "0001A810000000000H9Q";

	/** 按法人单位名称取所属集团（JTNM）候选值 */
	private static final String SQL_LEGAL_JTNMS_BY_FRDW = "select trim(JTNM) JTNM from BO_TJ_TJFRDW_DA where DEPARTMENTNAME=?";
	/** 按法人单位PK取所属集团（JTNM）候选值 */
	private static final String SQL_LEGAL_JTNMS_BY_FKDW_PK = "select trim(JTNM) JTNM from BO_TJ_TJFRDW_DA where UNIFIED_CD=?";
	/** 集团根节点：组织架构根级节点范围内按集团名称匹配有效节点 */
	private static final String SQL_GROUP_ROOT_BY_NAME = "select ID,DEPARTMENTNAME from ORGDEPARTMENT "
			+ "where PARENTDEPARTMENTID='0' and EXT1=? and DEPARTMENTNAME=? and CLOSED=0";
	/** 集团根节点下按部门名称唯一匹配有效部门（含根节点本身，不进入关闭部门及其下级） */
	private static final String SQL_DEPT_UNDER_ROOT = "select ID,DEPARTMENTNAME from ("
			+ "select ID,DEPARTMENTNAME,CLOSED from ORGDEPARTMENT "
			+ "start with ID=? and CLOSED=0 "
			+ "connect by NOCYCLE prior ID=PARENTDEPARTMENTID and CLOSED=0"
			+ ") where DEPARTMENTNAME=? and CLOSED=0";

	/** 组织架构查询结果短时缓存（60秒），避免批量导入每行重复查询 */
	private static final long DEPT_CACHE_TTL_MS = 60000L;
	private static final int DEPT_CACHE_MAX_SIZE = 2000;
	/** 超过上限清理后回落到该大小，避免持续超限时每次写入都触发清理 */
	private static final int DEPT_CACHE_TRIM_SIZE = 1800;
	/**
	 * 全局缓存：key 为查找维度（法人单位 + 部门名称 / 集团根节点等），不包含 ORGAPI 实例
	 * （SDK.getORGAPI() 每次返回新实例，带实例身份会导致缓存永不命中）。
	 * 并发安全依赖 ConcurrentHashMap：读与 TTL 懒过期无锁；仅当写入后条目数超过上限时，
	 * 由写入线程清理过期项并按 expireAt 淘汰最旧条目。
	 */
	private static final ConcurrentHashMap<String, DeptCacheEntry> DEPT_CACHE = new ConcurrentHashMap<String, DeptCacheEntry>();

	private BPMDeptUtils() {
	}

	/**
	 * 获取 ORGAPI：查询实现类若提供 {@link OrgApiProvider} 则优先使用，否则使用平台 SDK。
	 */
	public static ORGAPI orgAPI(SqlQuery query) {
		if (query == null) {
			return null;
		}
		if (query instanceof OrgApiProvider) {
			ORGAPI api = ((OrgApiProvider) query).getOrgAPI();
			if (api != null) {
				return api;
			}
		}
		return SDK.getORGAPI();
	}

	/**
	 * 设置报销明细行的核算部门字段。
	 * {@code departmentName == null} 时不写字段（人力成本核算制单明细行不带核算部门）；
	 * 否则同时写入名称和PK（PK 为 BPM 部门ID，允许为空）。
	 */
	public static void setAccountDepartment(BO bo, String departmentName, String departmentPk) {
		if (bo == null || departmentName == null) {
			return;
		}
		bo.set(FIELD_ACCOUNT_DEPARTMENT, departmentName);
		bo.set(FIELD_ACCOUNT_DEPARTMENT_PK, departmentPk);
	}

	/**
	 * 从 BPM 部门查询结果行设置核算部门字段。查询无数据时按历史逻辑写入空字符串，避免空指针。
	 * 查询结果行需包含 ORGDEPARTMENT 的 ID、DEPARTMENTNAME。
	 */
	public static void setAccountDepartment(BO bo, RowMap deptRow) {
		if (bo == null) {
			return;
		}
		if (deptRow == null) {
			bo.set(FIELD_ACCOUNT_DEPARTMENT, "");
			bo.set(FIELD_ACCOUNT_DEPARTMENT_PK, "");
			return;
		}
		bo.set(FIELD_ACCOUNT_DEPARTMENT, deptRow.getString("DEPARTMENTNAME"));
		bo.set(FIELD_ACCOUNT_DEPARTMENT_PK, deptRow.getString("ID"));
	}

	/** 按法人单位名称 + 费用归集部门名称查询 BPM 部门PK（ORGDEPARTMENT.ID），部门名为空时返回 null */
	public static String findAccDeptPk(SqlQuery query, String frdw, String deptName) {
		DeptLookupResult result = findDeptResultByFrdw(query, frdw, deptName);
		return result.isFound() ? result.getRow().getString("ID") : null;
	}

	/** 按法人单位名称 + 核算部门名称查找 BPM 部门，失败时返回具体提示 */
	public static DeptLookupResult findDeptResultByFrdw(SqlQuery query, String frdw, String deptName) {
		String dept = normalize(deptName);
		if (dept.isEmpty()) {
			return DeptLookupResult.fail("核算部门为空，无法匹配！");
		}
		if (query == null || ValueUtils.blank(frdw)) {
			return DeptLookupResult.fail("法人单位为空，无法匹配核算部门[" + dept + "]！");
		}
		String frdwKey = frdw.trim();
		String key = "dept\u0001frdw\u0001" + frdwKey + "\u0001" + dept;
		long now = System.currentTimeMillis();
		DeptCacheEntry cached = getCachedDept(key, now);
		if (cached != null) {
			return cached.result;
		}
		DeptLookupResult resolved;
		LegalJtnmLookup legal = loadLegalJtnms(query, SQL_LEGAL_JTNMS_BY_FRDW, frdwKey,
				"法人单位[" + frdwKey + "]", "无法匹配核算部门[" + dept + "]");
		if (legal.error != null) {
			resolved = DeptLookupResult.fail(legal.error);
		} else {
			resolved = resolveDeptByJtnms(query, legal.jtnms, dept);
		}
		putCachedDept(key, resolved, now);
		return resolved;
	}

	/** 按法人单位名称查询所属集团根节点（代扣代缴、员工往来等集团统一核算科目使用），无数据返回 null */
	public static RowMap findGroupRootByFrdw(SqlQuery query, String frdw) {
		return findGroupRootResultByFrdw(query, frdw).getRow();
	}

	/**
	 * 按法人单位名称判断是否维护了多个不同的所属集团(JTNM)。
	 * 导入校验在存在多个 JTNM 时走（JTNM 集团 + 核算部门名称）联合唯一匹配，避免仅按集团根节点预判直接报错。
	 */
	public static boolean hasMultipleJtnmsByFrdw(SqlQuery query, String frdw) {
		if (query == null || ValueUtils.blank(frdw)) {
			return false;
		}
		LegalJtnmLookup legal = loadLegalJtnms(query, SQL_LEGAL_JTNMS_BY_FRDW, frdw.trim(),
				"法人单位[" + frdw.trim() + "]", "无法匹配核算部门");
		return legal.error == null && legal.jtnms != null && legal.jtnms.size() > 1;
	}

	/** 按法人单位名称查询所属集团根节点，失败时返回具体提示 */
	public static DeptLookupResult findGroupRootResultByFrdw(SqlQuery query, String frdw) {
		if (query == null || ValueUtils.blank(frdw)) {
			return DeptLookupResult.fail("法人单位为空，无法确定所属集团根节点！");
		}
		String frdwKey = frdw.trim();
		String key = "root\u0001frdw\u0001" + frdwKey;
		long now = System.currentTimeMillis();
		DeptCacheEntry cached = getCachedDept(key, now);
		if (cached != null) {
			return cached.result;
		}
		LegalJtnmLookup legal = loadLegalJtnms(query, SQL_LEGAL_JTNMS_BY_FRDW, frdwKey,
				"法人单位[" + frdwKey + "]", "无法确定所属集团根节点");
		DeptLookupResult resolved = resolveGroupRootByLegal(query, legal);
		putCachedDept(key, resolved, now);
		return resolved;
	}

	/** 按法人单位PK查询所属集团根节点，无数据返回 null */
	public static RowMap findGroupRootByFkdwPk(SqlQuery query, String fkdwPk) {
		return findGroupRootResultByFkdwPk(query, fkdwPk).getRow();
	}

	/** 按法人单位PK查询所属集团根节点，失败时返回具体提示 */
	public static DeptLookupResult findGroupRootResultByFkdwPk(SqlQuery query, String fkdwPk) {
		if (query == null || ValueUtils.blank(fkdwPk)) {
			return DeptLookupResult.fail("法人单位为空，无法确定所属集团根节点！");
		}
		String pk = fkdwPk.trim();
		String key = "root\u0001fkdw\u0001" + pk;
		long now = System.currentTimeMillis();
		DeptCacheEntry cached = getCachedDept(key, now);
		if (cached != null) {
			return cached.result;
		}
		LegalJtnmLookup legal = loadLegalJtnms(query, SQL_LEGAL_JTNMS_BY_FKDW_PK, pk,
				"法人单位[" + pk + "]", "无法确定所属集团根节点");
		DeptLookupResult resolved = resolveGroupRootByLegal(query, legal);
		putCachedDept(key, resolved, now);
		return resolved;
	}

	/** 按法人单位PK + 部门名称查询 BPM 核算部门（供导入校验复用） */
	public static RowMap findDeptByFkdwPk(SqlQuery query, String fkdwPk, String deptName) {
		return findDeptResultByFkdwPk(query, fkdwPk, deptName).getRow();
	}

	/** 按法人单位PK + 部门名称查找 BPM 核算部门，失败时返回具体提示 */
	public static DeptLookupResult findDeptResultByFkdwPk(SqlQuery query, String fkdwPk, String deptName) {
		String dept = normalize(deptName);
		if (dept.isEmpty()) {
			return DeptLookupResult.fail("核算部门为空，无法匹配！");
		}
		if (query == null || ValueUtils.blank(fkdwPk)) {
			return DeptLookupResult.fail("法人单位为空，无法匹配核算部门[" + dept + "]！");
		}
		String pk = fkdwPk.trim();
		String key = "dept\u0001fkdw\u0001" + pk + "\u0001" + dept;
		long now = System.currentTimeMillis();
		DeptCacheEntry cached = getCachedDept(key, now);
		if (cached != null) {
			return cached.result;
		}
		DeptLookupResult resolved;
		LegalJtnmLookup legal = loadLegalJtnms(query, SQL_LEGAL_JTNMS_BY_FKDW_PK, pk,
				"法人单位[" + pk + "]", "无法匹配核算部门[" + dept + "]");
		if (legal.error != null) {
			resolved = DeptLookupResult.fail(legal.error);
		} else {
			resolved = resolveDeptByJtnms(query, legal.jtnms, dept);
		}
		putCachedDept(key, resolved, now);
		return resolved;
	}

	/**
	 * 按法人单位（名称/UNIFIED_CD）取 JTNM 候选集合；返回在档案中不存在或 JTNM 为空时的具体提示。
	 * purpose 用于拼接失败提示，如 "无法匹配核算部门[财务部]"。
	 */
	private static LegalJtnmLookup loadLegalJtnms(SqlQuery query, String sql, String legalKey, String legalDesc,
			String purpose) {
		List<RowMap> rows = query.queryMaps(sql, legalKey);
		if (rows == null || rows.isEmpty()) {
			return LegalJtnmLookup.error(legalDesc + "在法人档案中不存在，" + purpose + "！");
		}
		Set<String> jtnms = new LinkedHashSet<String>();
		for (RowMap row : rows) {
			if (row == null) {
				continue;
			}
			String jtnm = normalize(row.getString("JTNM"));
			if (!jtnm.isEmpty()) {
				jtnms.add(jtnm);
			}
		}
		if (jtnms.isEmpty()) {
			return LegalJtnmLookup.error(legalDesc + "未维护所属集团(JTNM)，" + purpose + "！");
		}
		return LegalJtnmLookup.ok(new ArrayList<String>(jtnms));
	}

	/** 在同一法人单位的多个 JTNM 候选集团下联合查找核算部门，唯一命中才有效 */
	private static DeptLookupResult resolveDeptByJtnms(SqlQuery query, List<String> jtnms, String dept) {
		if (jtnms.size() == 1) {
			return resolveDeptUnderGroup(query, jtnms.get(0), dept);
		}
		List<RowMap> candidates = new ArrayList<RowMap>();
		List<String> details = new ArrayList<String>();
		for (String jtnm : jtnms) {
			DeptLookupResult one = resolveDeptUnderGroup(query, jtnm, dept);
			if (one.isFound()) {
				candidates.add(one.getRow());
			} else {
				details.add(one.getErrorMessage());
			}
		}
		String groups = join(jtnms, "、");
		if (candidates.size() == 1) {
			return DeptLookupResult.found(candidates.get(0));
		}
		if (candidates.size() > 1) {
			return DeptLookupResult.fail("法人单位维护了多个所属集团(" + groups + ")，核算部门[" + dept
					+ "]在多个集团下均能匹配，无法唯一确定！");
		}
		return DeptLookupResult.fail("法人单位维护了多个所属集团(" + groups + ")，按所属集团与核算部门[" + dept
				+ "]均无法匹配：" + join(details, "；"));
	}

	/** 在指定集团（JTNM）下按名称唯一匹配有效核算部门 */
	private static DeptLookupResult resolveDeptUnderGroup(SqlQuery query, String jtnm, String dept) {
		DeptLookupResult rootResult = resolveGroupRoot(query, jtnm, "，无法匹配核算部门[" + dept + "]");
		if (!rootResult.isFound()) {
			return rootResult;
		}
		List<RowMap> depts = toDeptRows(query.queryMaps(SQL_DEPT_UNDER_ROOT,
				rootResult.getRow().getString("ID"), dept));
		if (depts.isEmpty()) {
			return DeptLookupResult.fail("核算部门[" + dept + "]在集团[" + jtnm + "]下不存在！");
		}
		if (depts.size() > 1) {
			return DeptLookupResult.fail("核算部门[" + dept + "]在集团[" + jtnm + "]下存在多个匹配部门("
					+ depts.size() + "个)，无法唯一匹配！");
		}
		return DeptLookupResult.found(depts.get(0));
	}

	/** 在同一法人单位的多个 JTNM 候选集团下联合查找集团根节点，唯一命中才有效 */
	private static DeptLookupResult resolveGroupRootByLegal(SqlQuery query, LegalJtnmLookup legal) {
		if (legal.error != null) {
			return DeptLookupResult.fail(legal.error);
		}
		List<String> jtnms = legal.jtnms;
		if (jtnms.size() == 1) {
			return resolveGroupRoot(query, jtnms.get(0), "");
		}
		List<RowMap> candidates = new ArrayList<RowMap>();
		List<String> details = new ArrayList<String>();
		for (String jtnm : jtnms) {
			DeptLookupResult one = resolveGroupRoot(query, jtnm, "");
			if (one.isFound()) {
				candidates.add(one.getRow());
			} else {
				details.add(one.getErrorMessage());
			}
		}
		String groups = join(jtnms, "、");
		if (candidates.size() == 1) {
			return DeptLookupResult.found(candidates.get(0));
		}
		if (candidates.size() > 1) {
			return DeptLookupResult.fail("法人单位维护了多个所属集团(" + groups
					+ ")，存在多个集团根节点，无法唯一确定！");
		}
		return DeptLookupResult.fail("法人单位维护了多个所属集团(" + groups + ")，均无法确定集团根节点："
				+ join(details, "；"));
	}

	/**
	 * 按 JTNM 在根级节点范围（PARENTDEPARTMENTID='0' 且 EXT1=天九共享控股集团有限公司NO、CLOSED=0）
	 * 中唯一匹配集团根节点；找不到或找到多个均返回错误提示，suffix 用于补充失败原因。
	 */
	private static DeptLookupResult resolveGroupRoot(SqlQuery query, String jtnm, String suffix) {
		List<RowMap> roots = toDeptRows(query.queryMaps(SQL_GROUP_ROOT_BY_NAME, GROUP_ROOT_EXT1, jtnm));
		if (roots.isEmpty()) {
			return DeptLookupResult.fail("所属集团[" + jtnm + "]对应的集团根节点在组织架构中不存在" + suffix + "！");
		}
		if (roots.size() > 1) {
			return DeptLookupResult.fail("所属集团[" + jtnm + "]对应的集团根节点在组织架构中存在多个("
					+ roots.size() + "个)，无法唯一确定" + suffix + "！");
		}
		return DeptLookupResult.found(roots.get(0));
	}

	private static List<RowMap> toDeptRows(List<RowMap> rows) {
		List<RowMap> out = new ArrayList<RowMap>();
		if (rows == null) {
			return out;
		}
		for (RowMap row : rows) {
			if (row == null || ValueUtils.blank(row.getString("ID"))) {
				continue;
			}
			out.add(toDeptRow(row));
		}
		return out;
	}

	private static RowMap toDeptRow(RowMap row) {
		Map<String, Object> data = new HashMap<String, Object>();
		data.put("ID", row.getString("ID"));
		data.put("DEPARTMENTNAME", row.getString("DEPARTMENTNAME"));
		return new RowMap(data);
	}

	private static DeptCacheEntry getCachedDept(String key, long now) {
		DeptCacheEntry entry = DEPT_CACHE.get(key);
		if (entry == null) {
			return null;
		}
		if (entry.expireAt < now) {
			// 两参 remove：只删除读到的那条，避免误删并发写入的新条目
			DEPT_CACHE.remove(key, entry);
			return null;
		}
		return entry;
	}

	private static void putCachedDept(String key, DeptLookupResult result, long now) {
		if (result == null) {
			return;
		}
		DEPT_CACHE.put(key, new DeptCacheEntry(result, now + DEPT_CACHE_TTL_MS));
		if (DEPT_CACHE.size() > DEPT_CACHE_MAX_SIZE) {
			cleanupCache(now);
		}
	}

	/**
	 * 清理过期条目；清理后仍超过上限时，按 expireAt 淘汰最旧条目
	 * （TTL 固定，expireAt 顺序即写入顺序）。多个线程并发清理是安全的：
	 * ConcurrentHashMap 的迭代器是弱一致性的，删除用两参 remove，只删读到的那个值。
	 */
	private static void cleanupCache(long now) {
		for (Map.Entry<String, DeptCacheEntry> entry : DEPT_CACHE.entrySet()) {
			DeptCacheEntry value = entry.getValue();
			if (value != null && value.expireAt < now) {
				DEPT_CACHE.remove(entry.getKey(), value);
			}
		}
		if (DEPT_CACHE.size() <= DEPT_CACHE_MAX_SIZE) {
			return;
		}
		List<Map.Entry<String, DeptCacheEntry>> snapshot = new ArrayList<Map.Entry<String, DeptCacheEntry>>();
		for (Map.Entry<String, DeptCacheEntry> entry : DEPT_CACHE.entrySet()) {
			if (entry.getValue() != null) {
				snapshot.add(entry);
			}
		}
		Collections.sort(snapshot, new Comparator<Map.Entry<String, DeptCacheEntry>>() {
			@Override
			public int compare(Map.Entry<String, DeptCacheEntry> a, Map.Entry<String, DeptCacheEntry> b) {
				return Long.compare(a.getValue().expireAt, b.getValue().expireAt);
			}
		});
		int removeCount = snapshot.size() - DEPT_CACHE_TRIM_SIZE;
		for (int i = 0; i < removeCount; i++) {
			Map.Entry<String, DeptCacheEntry> entry = snapshot.get(i);
			DEPT_CACHE.remove(entry.getKey(), entry.getValue());
		}
	}

	private static final class DeptCacheEntry {
		final DeptLookupResult result;
		final long expireAt;

		DeptCacheEntry(DeptLookupResult result, long expireAt) {
			this.result = result;
			this.expireAt = expireAt;
		}
	}

	/** 法人单位 JTNM 候选查询结果：jtnms 与 error 二选一 */
	private static final class LegalJtnmLookup {
		final List<String> jtnms;
		final String error;

		private LegalJtnmLookup(List<String> jtnms, String error) {
			this.jtnms = jtnms;
			this.error = error;
		}

		static LegalJtnmLookup ok(List<String> jtnms) {
			return new LegalJtnmLookup(jtnms, null);
		}

		static LegalJtnmLookup error(String error) {
			return new LegalJtnmLookup(null, error);
		}
	}

	private static String normalize(String value) {
		return value == null ? "" : value.trim();
	}

	private static String join(List<String> items, String sep) {
		StringBuilder sb = new StringBuilder();
		for (String item : items) {
			if (item == null) {
				continue;
			}
			if (sb.length() > 0) {
				sb.append(sep);
			}
			sb.append(item);
		}
		return sb.toString();
	}

	/** BPM 部门查找结果：成功时包含部门行，失败时包含给用户的错误提示 */
	public static final class DeptLookupResult {
		private final RowMap row;
		private final String errorMessage;

		private DeptLookupResult(RowMap row, String errorMessage) {
			this.row = row;
			this.errorMessage = errorMessage;
		}

		public static DeptLookupResult found(RowMap row) {
			return new DeptLookupResult(row, null);
		}

		public static DeptLookupResult fail(String errorMessage) {
			return new DeptLookupResult(null, errorMessage == null ? "核算部门在部门档案中不存在！" : errorMessage);
		}

		public boolean isFound() {
			return row != null;
		}

		public RowMap getRow() {
			return row;
		}

		public String getErrorMessage() {
			return errorMessage;
		}
	}

	/** 按法人单位名称 + 费用归集部门名称查询 BPM 核算部门PK（DBSql 实现） */
	public static String findAccDeptPk(String frdw, String deptName) {
		return findAccDeptPk(DBSqlQuery.INSTANCE, frdw, deptName);
	}

	/** 按法人单位名称 + 核算部门名称查找 BPM 部门（DBSql 实现），失败时返回具体提示 */
	public static DeptLookupResult findDeptResultByFrdw(String frdw, String deptName) {
		return findDeptResultByFrdw(DBSqlQuery.INSTANCE, frdw, deptName);
	}

	/** 按法人单位PK + 核算部门名称查找 BPM 部门（DBSql 实现），失败时返回具体提示 */
	public static DeptLookupResult findDeptResultByFkdwPk(String fkdwPk, String deptName) {
		return findDeptResultByFkdwPk(DBSqlQuery.INSTANCE, fkdwPk, deptName);
	}

	/** 按法人单位名称查询所属集团根节点（DBSql 实现），无数据返回 null */
	public static RowMap findGroupRootByFrdw(String frdw) {
		return findGroupRootByFrdw(DBSqlQuery.INSTANCE, frdw);
	}

	/** 按法人单位名称查询所属集团根节点（DBSql 实现），失败时返回具体提示 */
	public static DeptLookupResult findGroupRootResultByFrdw(String frdw) {
		return findGroupRootResultByFrdw(DBSqlQuery.INSTANCE, frdw);
	}

	/** 按法人单位PK查询所属集团根节点（DBSql 实现），无数据返回 null */
	public static RowMap findGroupRootByFkdwPk(String fkdwPk) {
		return findGroupRootByFkdwPk(DBSqlQuery.INSTANCE, fkdwPk);
	}

	/** 按法人单位PK查询所属集团根节点（DBSql 实现），失败时返回具体提示 */
	public static DeptLookupResult findGroupRootResultByFkdwPk(String fkdwPk) {
		return findGroupRootResultByFkdwPk(DBSqlQuery.INSTANCE, fkdwPk);
	}
}
