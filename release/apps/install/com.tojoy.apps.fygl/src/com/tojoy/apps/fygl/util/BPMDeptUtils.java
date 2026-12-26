package com.tojoy.apps.fygl.util;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.IdentityHashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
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
 * 先按法人单位所属集团（BO_TJ_TJFRDW_DA.JTNM）对应 BPM 根部门下的部门名称匹配；
 * 集团下匹配不到时，仅当该部门名称在 BPM 有效部门中全局唯一才作为兜底。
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
	private static final Map<ORGAPI, Map<String, DeptCacheEntry>> DEPT_CACHE = new IdentityHashMap<ORGAPI, Map<String, DeptCacheEntry>>();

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
		if (query == null || ValueUtils.blank(frdw) || ValueUtils.blank(deptName)) {
			return null;
		}
		RowMap dept = findDeptByFrdw(query, orgAPI(query), frdw, deptName, false);
		return dept == null ? null : dept.getString("ID");
	}

	/** 按法人单位名称查询代扣代缴核算部门(BPM 综合部)，无数据返回 null */
	public static RowMap findZhb999ByFrdw(SqlQuery query, String frdw) {
		if (query == null || ValueUtils.blank(frdw)) {
			return null;
		}
		return findDeptByFrdw(query, orgAPI(query), frdw, ZHB_DEPT_NAME, false);
	}

	/** 按法人单位PK查询代扣代缴核算部门(BPM 综合部)，无数据返回 null */
	public static RowMap findZhb999ByFkdwPk(SqlQuery query, String fkdwPk) {
		if (query == null || ValueUtils.blank(fkdwPk)) {
			return null;
		}
		return findDeptByFkdwPk(query, orgAPI(query), fkdwPk, ZHB_DEPT_NAME, false);
	}

	/** 对公付款导入按HSBM匹配 BPM 核算部门，无数据返回 null */
	public static RowMap findByNameLike(SqlQuery query, String deptNameLike, String fkdwPk) {
		if (query == null || ValueUtils.blank(deptNameLike) || ValueUtils.blank(fkdwPk)) {
			return null;
		}
		return findDeptByFkdwPk(query, orgAPI(query), fkdwPk, deptNameLike, true);
	}

	/** 按法人单位PK + 部门名称查询 BPM 核算部门（供导入校验复用） */
	public static RowMap findDeptByFkdwPk(SqlQuery query, String fkdwPk, String deptName) {
		if (query == null || ValueUtils.blank(fkdwPk) || ValueUtils.blank(deptName)) {
			return null;
		}
		return findDeptByFkdwPk(query, orgAPI(query), fkdwPk, deptName, false);
	}

	private static RowMap findDeptByFrdw(SqlQuery query, ORGAPI orgAPI, String frdw, String deptExpression, boolean like) {
		RowMap legal = query.queryMap(SQL_LEGAL_BY_FRDW, frdw);
		if (!hasLegalEntity(legal)) {
			return null;
		}
		return resolveBpmDept(orgAPI, legal.getString("JTNM"), deptExpression, like);
	}

	private static RowMap findDeptByFkdwPk(SqlQuery query, ORGAPI orgAPI, String fkdwPk, String deptExpression, boolean like) {
		RowMap legal = query.queryMap(SQL_LEGAL_BY_FKDW_PK, fkdwPk);
		if (!hasLegalEntity(legal)) {
			return null;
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
	 * 通过 ORGAPI 在指定集团根部门下按名称查找部门；集团下未命中时按历史规则做全局唯一兜底。
	 */
	private static RowMap resolveBpmDept(ORGAPI orgAPI, String jtnm, String deptExpression, boolean like) {
		if (orgAPI == null || ValueUtils.blank(deptExpression)) {
			return null;
		}
		String cacheKey = (jtnm == null ? "" : jtnm.trim()) + "\u0001" + (like ? "1" : "0") + "\u0001" + deptExpression;
		long now = System.currentTimeMillis();
		DeptCacheEntry cached = getCachedDept(orgAPI, cacheKey, now);
		if (cached != null) {
			return cached.row;
		}
		RowMap resolved = resolveBpmDeptUncached(orgAPI, jtnm, deptExpression, like);
		putCachedDept(orgAPI, cacheKey, resolved, now);
		return resolved;
	}

	private static DeptCacheEntry getCachedDept(ORGAPI orgAPI, String key, long now) {
		synchronized (DEPT_CACHE) {
			Map<String, DeptCacheEntry> sub = DEPT_CACHE.get(orgAPI);
			if (sub == null) {
				return null;
			}
			DeptCacheEntry entry = sub.get(key);
			if (entry == null) {
				return null;
			}
			if (entry.expireAt < now) {
				sub.remove(key);
				return null;
			}
			return entry;
		}
	}

	private static void putCachedDept(ORGAPI orgAPI, String key, RowMap row, long now) {
		synchronized (DEPT_CACHE) {
			if (DEPT_CACHE.size() >= DEPT_CACHE_MAX_SIZE) {
				DEPT_CACHE.clear();
			}
			Map<String, DeptCacheEntry> sub = DEPT_CACHE.get(orgAPI);
			if (sub == null) {
				sub = new HashMap<String, DeptCacheEntry>();
				DEPT_CACHE.put(orgAPI, sub);
			}
			DeptCacheEntry entry = new DeptCacheEntry();
			entry.row = row;
			entry.expireAt = now + DEPT_CACHE_TTL_MS;
			sub.put(key, entry);
		}
	}

	private static final class DeptCacheEntry {
		RowMap row;
		long expireAt;
	}

	private static RowMap resolveBpmDeptUncached(ORGAPI orgAPI, String jtnm, String deptExpression, boolean like) {
		List<DepartmentModel> roots = loadRootDepartments(orgAPI);
		String groupName = jtnm == null ? "" : jtnm.trim();
		if (!groupName.isEmpty()) {
			List<DepartmentModel> groupRoots = new ArrayList<DepartmentModel>();
			for (DepartmentModel root : roots) {
				if (root != null && !root.isClosed() && groupName.equals(root.getName())) {
					groupRoots.add(root);
				}
			}
			if (!groupRoots.isEmpty()) {
				List<DeptMatch> scoped = findMatches(orgAPI, groupRoots, deptExpression, like);
				DepartmentModel picked = pickNearest(scoped);
				if (picked != null) {
					return toDeptRow(picked);
				}
			}
		}
		List<DeptMatch> globals = findMatches(orgAPI, roots, deptExpression, like);
		if (like) {
			DepartmentModel picked = pickByNameThenId(globals);
			return picked == null ? null : toDeptRow(picked);
		}
		DepartmentModel only = null;
		int count = 0;
		for (DeptMatch match : globals) {
			if (match != null && match.dept != null && !ValueUtils.blank(match.dept.getId())) {
				only = match.dept;
				count++;
			}
		}
		if (count != 1) {
			return null;
		}
		return toDeptRow(only);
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

	/** 集团内查找：按层级最近、部门ID升序取一条（同一集团下同名部门时结果稳定） */
	private static DepartmentModel pickNearest(List<DeptMatch> matches) {
		DeptMatch best = null;
		for (DeptMatch match : matches) {
			if (match == null || match.dept == null) {
				continue;
			}
			if (best == null || match.depth < best.depth
					|| (match.depth == best.depth && compareId(match.dept, best.dept) < 0)) {
				best = match;
			}
		}
		return best == null ? null : best.dept;
	}

	/** 全局模糊兜底：按部门名称、部门ID升序取一条 */
	private static DepartmentModel pickByNameThenId(List<DeptMatch> matches) {
		DeptMatch best = null;
		for (DeptMatch match : matches) {
			if (match == null || match.dept == null) {
				continue;
			}
			if (best == null || compareName(match.dept, best.dept) < 0
					|| (compareName(match.dept, best.dept) == 0 && compareId(match.dept, best.dept) < 0)) {
				best = match;
			}
		}
		return best == null ? null : best.dept;
	}

	private static int compareName(DepartmentModel left, DepartmentModel right) {
		String a = left == null || left.getName() == null ? "" : left.getName();
		String b = right == null || right.getName() == null ? "" : right.getName();
		return a.compareTo(b);
	}

	private static int compareId(DepartmentModel left, DepartmentModel right) {
		String a = left == null || left.getId() == null ? "" : left.getId();
		String b = right == null || right.getId() == null ? "" : right.getId();
		return a.compareTo(b);
	}

	private static RowMap toDeptRow(DepartmentModel dept) {
		Map<String, Object> data = new HashMap<String, Object>();
		data.put("ID", dept.getId());
		data.put("DEPARTMENTNAME", dept.getName());
		return new RowMap(data);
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
