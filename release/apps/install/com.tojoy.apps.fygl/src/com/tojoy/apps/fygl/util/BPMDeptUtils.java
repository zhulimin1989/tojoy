package com.tojoy.apps.fygl.util;

import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;
import java.util.regex.Pattern;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.org.model.CompanyModel;
import com.actionsoft.bpms.org.model.DepartmentModel;
import com.actionsoft.sdk.local.SDK;
import com.actionsoft.sdk.local.api.ORGAPI;

/**
 * BPM 部门（ORGAPI）查询公共工具类。
 *
 * <p>核算部门统一按 BPM 组织架构（ORGDEPARTMENT.ID）取值：
 * 先按法人单位所属集团（BO_TJ_TJFRDW_DA.JTNM）对应 BPM 根部门，并仅在该集团根部门下按部门名称匹配；
 * 集团下匹配不到或 JTNM 为空时返回 null，不跨集团兜底。
 * 部门层级、名称、上下级关系均通过 {@link ORGAPI} 获取，不再查询旧部门档案，
 * 也不再直接 SQL 查询 ORGDEPARTMENT。</p>
 *
 * <p>业务表中 ACCOUNT_DEPARTMENT_PK / HSBM_PK 存 BPM 部门ID（ORGDEPARTMENT.ID），
 * ACCOUNT_DEPARTMENT / HSBM 存 BPM 部门名称（ORGDEPARTMENT.DEPARTMENTNAME）。</p>
 */
public final class BPMDeptUtils {

	/** 核算部门名称字段 */
	public static final String FIELD_ACCOUNT_DEPARTMENT = "ACCOUNT_DEPARTMENT";
	/** 核算部门主键字段（BPM ORGDEPARTMENT.ID） */
	public static final String FIELD_ACCOUNT_DEPARTMENT_PK = "ACCOUNT_DEPARTMENT_PK";

	/** 代扣代缴/员工往来核算部门(BPM)名称 */
	private static final String ZHB_DEPT_NAME = "综合部";

	/** 平台组织根部门的层级 */
	private static final int ORG_ROOT_LAYER = 1;

	/** 按法人单位名称取所属集团（JTNM），同时返回是否维护了法人单位 */
	private static final String SQL_LEGAL_BY_FRDW = "select count(*) CNT,max(JTNM) JTNM from BO_TJ_TJFRDW_DA where DEPARTMENTNAME=?";

	/** 按法人单位PK取所属集团（JTNM），同时返回是否维护了法人单位 */
	private static final String SQL_LEGAL_BY_FKDW_PK = "select count(*) CNT,max(JTNM) JTNM from BO_TJ_TJFRDW_DA where UNIFIED_CD=?";

	/** 组织架构查询结果短时缓存（60秒），避免批量导入每行重复全量遍历组织树 */
	private static final long DEPT_CACHE_TTL_MS = 60000L;
	private static final int DEPT_CACHE_MAX_SIZE = 2000;
	/** 超过上限清理后回落到该大小，避免持续超限时每次写入都触发清理 */
	private static final int DEPT_CACHE_TRIM_SIZE = 1800;
	/**
	 * 全局缓存：key 只取集团名、匹配方式、部门名称，不包含 ORGAPI 实例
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
		if (ValueUtils.blank(deptName)) {
			return DeptLookupResult.fail("核算部门为空，无法匹配！");
		}
		if (query == null || ValueUtils.blank(frdw)) {
			return DeptLookupResult.fail("法人单位为空，无法匹配核算部门[" + deptName.trim() + "]！");
		}
		return findDeptResultByFrdw(query, orgAPI(query), frdw, deptName, false);
	}

	/** 按法人单位名称查询代扣代缴核算部门(BPM 综合部)，无数据返回 null */
	public static RowMap findZhb999ByFrdw(SqlQuery query, String frdw) {
		return findZhb999ResultByFrdw(query, frdw).getRow();
	}

	/** 按法人单位名称查询代扣代缴核算部门(BPM 综合部)，失败时返回具体提示 */
	public static DeptLookupResult findZhb999ResultByFrdw(SqlQuery query, String frdw) {
		return findDeptResultByFrdw(query, frdw, ZHB_DEPT_NAME);
	}

	/** 按法人单位PK查询代扣代缴核算部门(BPM 综合部)，无数据返回 null */
	public static RowMap findZhb999ByFkdwPk(SqlQuery query, String fkdwPk) {
		return findZhb999ResultByFkdwPk(query, fkdwPk).getRow();
	}

	/** 按法人单位PK查询代扣代缴核算部门(BPM 综合部)，失败时返回具体提示 */
	public static DeptLookupResult findZhb999ResultByFkdwPk(SqlQuery query, String fkdwPk) {
		return findDeptResultByFkdwPk(query, fkdwPk, ZHB_DEPT_NAME);
	}

	/** 对公付款导入按HSBM匹配 BPM 核算部门，无数据返回 null */
	public static RowMap findByNameLike(SqlQuery query, String deptNameLike, String fkdwPk) {
		if (query == null || ValueUtils.blank(deptNameLike) || ValueUtils.blank(fkdwPk)) {
			return null;
		}
		return findDeptResultByFkdwPk(query, orgAPI(query), fkdwPk, deptNameLike, true).getRow();
	}

	/** 按法人单位PK + 部门名称查询 BPM 核算部门（供导入校验复用） */
	public static RowMap findDeptByFkdwPk(SqlQuery query, String fkdwPk, String deptName) {
		return findDeptResultByFkdwPk(query, fkdwPk, deptName).getRow();
	}

	/** 按法人单位PK + 部门名称查找 BPM 核算部门，失败时返回具体提示 */
	public static DeptLookupResult findDeptResultByFkdwPk(SqlQuery query, String fkdwPk, String deptName) {
		if (ValueUtils.blank(deptName)) {
			return DeptLookupResult.fail("核算部门为空，无法匹配！");
		}
		if (query == null || ValueUtils.blank(fkdwPk)) {
			return DeptLookupResult.fail("法人单位为空，无法匹配核算部门[" + deptName.trim() + "]！");
		}
		return findDeptResultByFkdwPk(query, orgAPI(query), fkdwPk, deptName, false);
	}

	private static DeptLookupResult findDeptResultByFrdw(SqlQuery query, ORGAPI orgAPI, String frdw, String deptExpression, boolean like) {
		if (orgAPI == null) {
			return DeptLookupResult.fail("组织架构服务不可用，无法匹配核算部门[" + deptExpression.trim() + "]！");
		}
		RowMap legal = query.queryMap(SQL_LEGAL_BY_FRDW, frdw);
		if (!hasLegalEntity(legal)) {
			return DeptLookupResult.fail("法人单位[" + frdw + "]在档案中不存在，无法匹配核算部门["
					+ deptExpression.trim() + "]！");
		}
		return resolveBpmDept(orgAPI, legal.getString("JTNM"), deptExpression, like);
	}

	private static DeptLookupResult findDeptResultByFkdwPk(SqlQuery query, ORGAPI orgAPI, String fkdwPk,
			String deptExpression, boolean like) {
		if (orgAPI == null) {
			return DeptLookupResult.fail("组织架构服务不可用，无法匹配核算部门[" + deptExpression.trim() + "]！");
		}
		RowMap legal = query.queryMap(SQL_LEGAL_BY_FKDW_PK, fkdwPk);
		if (!hasLegalEntity(legal)) {
			return DeptLookupResult.fail("法人单位[" + fkdwPk + "]在档案中不存在，无法匹配核算部门["
					+ deptExpression.trim() + "]！");
		}
		return resolveBpmDept(orgAPI, legal.getString("JTNM"), deptExpression, like);
	}

	private static boolean hasLegalEntity(RowMap legal) {
		if (legal == null) {
			return false;
		}
		return AmountUtils.intOf(legal, "CNT") > 0 || !ValueUtils.blank(legal.getString("JTNM"));
	}

	/**
	 * 通过 ORGAPI 在指定集团根部门下按名称查找部门；仅限该集团内查找，不跨集团兜底。
	 */
	private static DeptLookupResult resolveBpmDept(ORGAPI orgAPI, String jtnm, String deptExpression, boolean like) {
		if (orgAPI == null) {
			return DeptLookupResult.fail("组织架构服务不可用，无法匹配核算部门[" + deptExpression.trim() + "]！");
		}
		if (ValueUtils.blank(deptExpression)) {
			return DeptLookupResult.fail("核算部门为空，无法匹配！");
		}
		String cacheKey = (jtnm == null ? "" : jtnm.trim()) + "\u0001" + (like ? "1" : "0") + "\u0001" + deptExpression;
		long now = System.currentTimeMillis();
		DeptCacheEntry cached = getCachedDept(cacheKey, now);
		if (cached != null) {
			return cached.result;
		}
		DeptLookupResult resolved = resolveBpmDeptUncached(orgAPI, jtnm, deptExpression, like);
		putCachedDept(cacheKey, resolved, now);
		return resolved;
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

	private static DeptLookupResult resolveBpmDeptUncached(ORGAPI orgAPI, String jtnm, String deptExpression,
			boolean like) {
		String groupName = jtnm == null ? "" : jtnm.trim();
		if (groupName.isEmpty()) {
			return DeptLookupResult.fail("所选核算法人单位未维护所属集团(JTNM)，无法匹配核算部门[" + deptExpression + "]！");
		}
		List<DepartmentModel> roots = loadRootDepartments(orgAPI);
		List<DepartmentModel> groupRoots = new ArrayList<DepartmentModel>();
		for (DepartmentModel root : roots) {
			if (root != null && !root.isClosed() && groupName.equals(root.getName())) {
				groupRoots.add(root);
			}
		}
		if (groupRoots.isEmpty()) {
			return DeptLookupResult.fail("所属集团[" + groupName + "]在组织架构中不存在，无法匹配核算部门["
					+ deptExpression + "]！");
		}
		List<DeptMatch> scoped = findMatches(orgAPI, groupRoots, deptExpression, like);
		if (scoped.isEmpty()) {
			return DeptLookupResult.fail("核算部门[" + deptExpression + "]在集团[" + groupName + "]下不存在！");
		}
		// 集团内命中时必须在最近层级唯一，存在歧义则返回null，避免误选其他部门
		DepartmentModel picked = pickNearest(scoped);
		if (picked == null) {
			return DeptLookupResult.fail("核算部门[" + deptExpression + "]在集团[" + groupName
					+ "]下存在多个同名部门，无法唯一匹配！");
		}
		return DeptLookupResult.found(toDeptRow(picked));
	}

	/**
	 * 通过 ORGAPI 获取所有公司的一级部门（PARENTDEPARTMENTID='0'）。
	 */
	private static List<DepartmentModel> loadRootDepartments(ORGAPI orgAPI) {
		List<DepartmentModel> roots = new ArrayList<DepartmentModel>();
		List<CompanyModel> companies = orgAPI.getCompanys();
		if (companies == null) {
			return roots;
		}
		Set<String> seenIds = new HashSet<String>();
		for (CompanyModel company : companies) {
			if (company == null || ValueUtils.blank(company.getId())) {
				continue;
			}
			List<DepartmentModel> list = orgAPI.getDepartmentsByCompanyId(ORG_ROOT_LAYER, company.getId());
			if (list == null) {
				continue;
			}
			for (DepartmentModel dept : list) {
				if (dept == null) {
					continue;
				}
				String id = dept.getId();
				if (!ValueUtils.blank(id) && seenIds.add(id)) {
					roots.add(dept);
				}
			}
		}
		return roots;
	}

	/**
	 * 从给定根部门开始按层级遍历 INACTIVE/ACTIVE 部门，收集名称匹配的有效部门。
	 */
	private static List<DeptMatch> findMatches(ORGAPI orgAPI, List<DepartmentModel> roots, String expression, boolean like) {
		List<DeptMatch> matches = new ArrayList<DeptMatch>();
		if (roots == null || roots.isEmpty()) {
			return matches;
		}
		Pattern likePattern = like ? toLikePattern(expression) : null;
		Set<String> visited = new HashSet<String>();
		List<DeptMatch> queue = new ArrayList<DeptMatch>();
		for (DepartmentModel root : roots) {
			enqueue(queue, visited, root, 1);
		}
		for (int i = 0; i < queue.size(); i++) {
			DeptMatch current = queue.get(i);
			DepartmentModel dept = current.dept;
			if (matchesDeptName(dept.getName(), expression, like, likePattern)) {
				matches.add(current);
			}
			List<DepartmentModel> children = orgAPI.getSubDepartments(dept.getId());
			if (children == null) {
				continue;
			}
			for (DepartmentModel child : children) {
				enqueue(queue, visited, child, current.depth + 1);
			}
		}
		return matches;
	}

	private static void enqueue(List<DeptMatch> queue, Set<String> visited, DepartmentModel dept, int depth) {
		if (dept == null || dept.isClosed()) {
			return;
		}
		String id = dept.getId();
		if (ValueUtils.blank(id) || !visited.add(id)) {
			return;
		}
		queue.add(new DeptMatch(dept, depth));
	}

	private static boolean matchesDeptName(String deptName, String expression, boolean like, Pattern likePattern) {
		if (deptName == null) {
			return false;
		}
		if (like) {
			return likePattern.matcher(deptName).matches();
		}
		return expression.equals(deptName);
	}

	/** 集团内查找：取层级最近的唯一部门；同层级存在多个匹配时返回null（歧义） */
	private static DepartmentModel pickNearest(List<DeptMatch> matches) {
		int minDepth = Integer.MAX_VALUE;
		DepartmentModel best = null;
		int bestCount = 0;
		for (DeptMatch match : matches) {
			if (!isValidMatch(match)) {
				continue;
			}
			if (match.depth < minDepth) {
				minDepth = match.depth;
				best = match.dept;
				bestCount = 1;
			} else if (match.depth == minDepth) {
				bestCount++;
			}
		}
		return bestCount == 1 ? best : null;
	}

	private static boolean isValidMatch(DeptMatch match) {
		return match != null && match.dept != null && !ValueUtils.blank(match.dept.getId());
	}

	private static RowMap toDeptRow(DepartmentModel dept) {
		Map<String, Object> data = new HashMap<String, Object>();
		data.put("ID", dept.getId());
		data.put("DEPARTMENTNAME", dept.getName());
		return new RowMap(data);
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

	/** SQL LIKE 通配符（% 任意字符、_ 单字符）转为正则，用于部门名称模糊匹配 */
	private static Pattern toLikePattern(String like) {
		StringBuilder regex = new StringBuilder("^");
		for (int i = 0; i < like.length(); i++) {
			char c = like.charAt(i);
			if (c == '%') {
				regex.append(".*");
			} else if (c == '_') {
				regex.append('.');
			} else {
				if (c == '\\' || ".[]{}()*+?^$|".indexOf(c) >= 0) {
					regex.append('\\');
				}
				regex.append(c);
			}
		}
		regex.append('$');
		return Pattern.compile(regex.toString(), Pattern.DOTALL);
	}

	private static final class DeptMatch {
		final DepartmentModel dept;
		final int depth;

		DeptMatch(DepartmentModel dept, int depth) {
			this.dept = dept;
			this.depth = depth;
		}
	}

	/** 按法人单位名称 + 费用归集部门名称查询 BPM 核算部门PK（DBSql 实现） */
	public static String findAccDeptPk(String frdw, String deptName) {
		return findAccDeptPk(DBSqlQuery.INSTANCE, frdw, deptName);
	}

	/** 按法人单位名称查询代扣代缴核算部门(BPM 综合部)（DBSql 实现） */
	public static RowMap findZhb999ByFrdw(String frdw) {
		return findZhb999ByFrdw(DBSqlQuery.INSTANCE, frdw);
	}

	/** 按法人单位PK查询代扣代缴核算部门(BPM 综合部)（DBSql 实现） */
	public static RowMap findZhb999ByFkdwPk(String fkdwPk) {
		return findZhb999ByFkdwPk(DBSqlQuery.INSTANCE, fkdwPk);
	}

	/** 对公付款导入按HSBM匹配 BPM 核算部门（DBSql 实现） */
	public static RowMap findByNameLike(String deptNameLike, String fkdwPk) {
		return findByNameLike(DBSqlQuery.INSTANCE, deptNameLike, fkdwPk);
	}
}
