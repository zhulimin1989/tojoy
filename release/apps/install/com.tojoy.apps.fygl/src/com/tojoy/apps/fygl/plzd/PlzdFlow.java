package com.tojoy.apps.fygl.plzd;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.UtilDate;
import com.actionsoft.exception.BPMNError;

/**
 * 批量制单统一引擎（模板方法）。
 *
 * 处理步骤：
 * 1. 组织校验 -> 2. 加载待制单数据（按法人单位分组）-> 3. 员工往来等前置校验
 * -> 4. 汇总计算并生成全部主表/明细（此阶段完成所有主数据查询，任一数据缺失即报错，不产生半成品）
 * -> 5. 逐组创建流程、业务数据、更新状态、完成首环节 -> 6. 迁移台账并删除待制单数据。
 */
public abstract class PlzdFlow {

	protected static final String PAY_DEF_ID = "obj_fd6a8933299e4d4481e7dbd75ed0dadc";
	protected static final String DEFAULT_XMMC = "无";
	protected static final String DEFAULT_XMMC_PK = "XM180010001";
	protected static final BigDecimal NEG_ONE = new BigDecimal("-1");
	protected static final String SEP = "\u0001";
	/** 批量 IN 更新分块大小，避免 Oracle IN 条件超过 1000 项 */
	private static final int IN_UPDATE_CHUNK_SIZE = 500;

	protected final PlzdGateway gw;
	private final Map<String, Object> cache = new HashMap<String, Object>();

	protected PlzdFlow(PlzdGateway gw) {
		this.gw = gw;
	}

	// ------------------------------------------------------------------
	// 子类配置
	// ------------------------------------------------------------------

	/** 流程定义ID */
	protected abstract String processDefId();

	/** 主业务对象表名，如 BO_TJ_GZCB */
	protected abstract String mainTable();

	/** 台账表名，如 BO_TJ_GZCB_TZ */
	protected abstract String tzTable();

	/** 字段前缀，如 GZCB_FLD */
	protected abstract String fieldPrefix();

	/** 制单状态字段序号，如 GZCB_FLD24 对应 24 */
	protected abstract int statusFld();

	/** 制单成功提示语 */
	protected abstract String successMessage();

	/** 员工往来导入表，无此表返回 null */
	protected String ygwlTable() {
		return null;
	}

	/** 员工往来台账表，无此表返回 null */
	protected String ygwlTzTable() {
		return null;
	}

	/** 加载当前用户待制单行（已按法人单位排序） */
	protected abstract List<RowMap> loadRows(String uid);

	/** 组织校验，默认不校验 */
	protected void checkOrg(String uid, String dept) {
	}

	/** 制单前校验（如员工往来数据是否导入），默认不校验 */
	protected void validateBeforeStart(String uid, List<RowMap> rows) {
	}

	/** 重复导入判定的业务键字段序号（法人单位、中心、二级部门、所属月份、年度、兼任身份部门、备注等） */
	protected abstract int[] dupKeyFlds();

	/** 业务键中按数值规范化的字段序号（如月份 "09" 与 "9"、年度） */
	protected abstract int[] dupNumericFlds();

	/** 重复导入内容比对字段序号（金额类字段，用于判断是否与已制单归档数据完全一致） */
	protected abstract int[] dupContentFlds();

	/** 汇总单行数据 */
	protected abstract void accumulate(RowMap row, GroupState st);

	/** 完成一组（同一法人单位）的明细/主表构建与校验，不产生写操作 */
	protected abstract PreparedGroup prepare(String uid, GroupState st);

	// ------------------------------------------------------------------
	// 模板方法
	// ------------------------------------------------------------------

	public final String run(String uid, String dept, Object uc) {
		checkOrg(uid, dept);
		List<RowMap> rows = loadRows(uid);
		if (rows == null || rows.isEmpty()) {
			return successMessage();
		}
		validateRows(rows);
		validateBeforeStart(uid, rows);
		checkDuplicateImport(uid, rows);
		List<GroupState> states = accumulateAll(rows);
		List<PreparedGroup> prepared = new ArrayList<PreparedGroup>();
		for (GroupState st : states) {
			prepared.add(prepare(uid, st));
		}
		for (PreparedGroup pg : prepared) {
			if (write(uid, uc, pg)) {
				// 按分组即时归档：避免后续分组失败导致已成功分组的制单数据未写入归档台账
				archive(pg);
			}
		}
		return successMessage();
	}

	/** 基础数据边界校验：唯一标识、法人单位、同一法人单位仅允许一个规范月份 */
	private void validateRows(List<RowMap> rows) {
		LinkedHashSet<String> bindIds = new LinkedHashSet<String>();
		Map<String, String> monthByFrdw = new LinkedHashMap<String, String>();
		for (RowMap r : rows) {
			String bindId = r.getString("BINDID");
			if (blank(bindId)) {
				throw new BPMNError("fygl", "待制单数据缺少唯一标识(BINDID)，无法制单");
			}
			bindId = bindId.trim();
			if (!bindIds.add(bindId)) {
				throw new BPMNError("fygl", "待制单数据唯一标识(BINDID)重复，无法制单: " + bindId);
			}
			String frdw = r.getString(fld(1));
			if (blank(frdw)) {
				throw new BPMNError("fygl", "待制单数据法人单位不能为空");
			}
			String mk = monthKey(r.getString(fld(5)));
			String prev = monthByFrdw.get(frdw);
			if (prev == null) {
				monthByFrdw.put(frdw, mk);
			} else if (!prev.equals(mk)) {
				throw new BPMNError("fygl", "同一法人单位[" + frdw + "]存在多个所属月份[" + prev + "/" + mk + "]，请按月份分别导入制单");
			}
		}
	}

	private List<GroupState> accumulateAll(List<RowMap> rows) {
		Map<String, GroupState> byFrdw = new LinkedHashMap<String, GroupState>();
		for (RowMap row : rows) {
			String frdw = row.getString(fld(1));
			GroupState cur = byFrdw.get(frdw);
			if (cur == null) {
				cur = new GroupState();
				cur.frdw = frdw;
				cur.ssyf = row.getString(fld(5));
				cur.firstRow = row;
				byFrdw.put(frdw, cur);
			}
			cur.rows.add(row);
			accumulate(row, cur);
		}
		return new ArrayList<GroupState>(byFrdw.values());
	}

	/**
	 * 写入一组制单数据，返回是否实际写入。
	 * 幂等：先用带状态条件的 UPDATE 原子占用（0 待制单 -> 2 制单中），并发/重复提交只有一个请求能占用成功；
	 * 流程创建前失败回滚占用状态，流程创建后失败保留 2(制单中) 防止重跑重复建流程，由人工核对处理。
	 */
	private boolean write(String uid, Object uc, PreparedGroup pg) {
		int claimed = gw.update("update " + mainTable() + " set " + fld(statusFld()) + "=2 where " + fld(statusFld()) + "=0 and CREATEUSER=? and " + fld(1) + "=?",
				uid, pg.frdw);
		if (claimed == 0) {
			return false;
		}
		boolean ygwlClaimed = false;
		if (!pg.ygwls.isEmpty() && ygwlTable() != null) {
			// 按每条员工往来明细的唯一 BINDID 原子占用，分批 IN 更新避免逐条 SQL 往返
			if (pg.ygwlBindIds.isEmpty()) {
				rollbackClaim(uid, pg, false);
				return false;
			}
			List<String> claimedYgwl = new ArrayList<String>();
			List<String> failedChunk = null;
			boolean allClaimed = true;
			for (int from = 0; from < pg.ygwlBindIds.size(); from += IN_UPDATE_CHUNK_SIZE) {
				int to = Math.min(pg.ygwlBindIds.size(), from + IN_UPDATE_CHUNK_SIZE);
				List<String> chunk = new ArrayList<String>(pg.ygwlBindIds.subList(from, to));
				List<Object> prefix = new ArrayList<Object>(1);
				prefix.add(uid);
				int yn = gw.updateIn("update " + ygwlTable() + " set YGWL_FLD6=2 where YGWL_FLD6=0 and CREATEUSER=?", prefix, "BINDID", chunk);
				if (yn != chunk.size()) {
					allClaimed = false;
					failedChunk = yn > 0 ? chunk : null;
					break;
				}
				claimedYgwl.addAll(chunk);
			}
			if (!allClaimed) {
				updateYgwlState(uid, claimedYgwl, 2, 0);
				updateYgwlState(uid, failedChunk, 2, 0);
				rollbackClaim(uid, pg, false);
				return false;
			}
			ygwlClaimed = true;
		}
		Object handle = null;
		try {
			handle = gw.startProcess(pg.defId, uid, pg.jzbmId, pg.title);
			gw.createBoByProcess("BO_TJ_YC_FKBX_M", pg.main, handle, uc);
			if (!pg.fks.isEmpty()) {
				gw.createBoListByProcess("BO_TJ_YC_FK_S", pg.fks, handle, uc);
			}
			if (!pg.bxs.isEmpty()) {
				gw.createBoListByProcess("BO_TJ_YC_BX_S", pg.bxs, handle, uc);
			}
			if (!pg.ygwls.isEmpty()) {
				gw.createBoListByProcess("BO_TJ_YGWLMX", pg.ygwls, handle, uc);
			}
			gw.update("update " + mainTable() + " set " + fld(statusFld()) + "=1 where " + fld(statusFld()) + "=2 and CREATEUSER=? and " + fld(1) + "=?",
					uid, pg.frdw);
			if (ygwlClaimed) {
				updateYgwlState(uid, pg.ygwlBindIds, 2, 1);
			}
			gw.completeTask(handle, uid);
			return true;
		} catch (RuntimeException ex) {
			if (handle == null) {
				rollbackClaim(uid, pg, ygwlClaimed);
			}
			throw ex;
		}
	}

	/** 分批 IN 更新员工往来状态，单批最多 IN_UPDATE_CHUNK_SIZE 条 */
	private void updateYgwlState(String uid, List<String> bindIds, int fromState, int toState) {
		if (ygwlTable() == null || bindIds == null || bindIds.isEmpty()) {
			return;
		}
		for (int from = 0; from < bindIds.size(); from += IN_UPDATE_CHUNK_SIZE) {
			int to = Math.min(bindIds.size(), from + IN_UPDATE_CHUNK_SIZE);
			List<String> chunk = new ArrayList<String>(bindIds.subList(from, to));
			List<Object> prefix = new ArrayList<Object>(1);
			prefix.add(uid);
			gw.updateIn("update " + ygwlTable() + " set YGWL_FLD6=" + toState + " where YGWL_FLD6=" + fromState + " and CREATEUSER=?", prefix, "BINDID", chunk);
		}
	}

	private void rollbackClaim(String uid, PreparedGroup pg, boolean ygwlClaimed) {
		gw.update("update " + mainTable() + " set " + fld(statusFld()) + "=0 where " + fld(statusFld()) + "=2 and CREATEUSER=? and " + fld(1) + "=?",
				uid, pg.frdw);
		if (ygwlClaimed && ygwlTable() != null) {
			updateYgwlState(uid, pg.ygwlBindIds, 2, 0);
		}
	}

	private void archive(PreparedGroup pg) {
		if (!pg.zbBindIds.isEmpty()) {
			gw.archiveAndRemoveBatch(mainTable(), tzTable(), new ArrayList<String>(pg.zbBindIds));
		}
		if (ygwlTable() != null && ygwlTzTable() != null && !pg.ygwlBindIds.isEmpty()) {
			gw.archiveAndRemoveBatch(ygwlTable(), ygwlTzTable(), new ArrayList<String>(pg.ygwlBindIds));
		}
	}

	// ------------------------------------------------------------------
	// 重复导入 / 重复制单校验
	// ------------------------------------------------------------------

	/** 业务键/内容字段取值，数值类字段按规范值比较（"09" 与 "9"、"2024.0" 与 "2024"、"9月" 与 "9" 视为相同） */
	private String fieldVal(RowMap row, int n, boolean numeric) {
		String v = row.getString(fld(n));
		if (v == null) {
			return "";
		}
		v = v.trim();
		if (v.isEmpty()) {
			return "";
		}
		if (numeric) {
			try {
				String nv = n == 5 ? stripMonthSuffix(v) : v;
				return dec(nv).stripTrailingZeros().toPlainString();
			} catch (RuntimeException ignore) {
				return v;
			}
		}
		return v;
	}

	/** 历史脏数据中月份可能带“月”后缀（如 "9月"），明确为单一数字时归一为数字文本；"7-8" 等区间不猜测 */
	private static String stripMonthSuffix(String s) {
		if (s != null && s.length() > 1 && s.endsWith("月")) {
			String t = s.substring(0, s.length() - 1).trim();
			if (t.matches("[+-]?\\d+(\\.\\d+)?")) {
				return t;
			}
		}
		return s;
	}

	private boolean isNumericKeyFld(int n, int[] numericFlds) {
		for (int f : numericFlds) {
			if (f == n) {
				return true;
			}
		}
		return false;
	}

	private String dupKey(RowMap row, int[] keyFlds) {
		StringBuilder sb = new StringBuilder();
		for (int i = 0; i < keyFlds.length; i++) {
			if (i > 0) {
				sb.append(SEP);
			}
			sb.append(fieldVal(row, keyFlds[i], isNumericKeyFld(keyFlds[i], dupNumericFlds())));
		}
		return sb.toString();
	}

	private String rowSignature(RowMap row, int[] keyFlds, int[] contentFlds) {
		StringBuilder sb = new StringBuilder(dupKey(row, keyFlds));
		for (int n : contentFlds) {
			sb.append(SEP).append(dec(row, fld(n)).stripTrailingZeros().toPlainString());
		}
		return sb.toString();
	}

	private String dupDesc(RowMap row, int[] keyFlds) {
		StringBuilder sb = new StringBuilder();
		for (int n : keyFlds) {
			String v = row.getString(fld(n));
			if (blank(v)) {
				continue;
			}
			if (sb.length() > 0) {
				sb.append("/");
			}
			sb.append(v.trim());
		}
		return sb.toString();
	}

	private static String fmtDate(Object v) {
		if (v == null) {
			return "";
		}
		if (v instanceof java.util.Date) {
			return new java.text.SimpleDateFormat("yyyy-MM-dd").format((java.util.Date) v);
		}
		String s = String.valueOf(v);
		return s.length() > 10 ? s.substring(0, 10) : s;
	}

	/**
	 * 重复导入/重复制单校验（任何写操作之前执行）：
	 * 1) 同一批待制单数据业务键重复（同一文件重复导入）；
	 * 2) 与其他用户的待制单数据业务键重复；
	 * 3) 与已制单归档台账业务键和金额完全相同（重复导入已制单月份的数据）；
	 * 4) 员工往来明细在同一批内重复或与归档台账完全相同。
	 */
	protected void checkDuplicateImport(String uid, List<RowMap> rows) {
		int[] keyFlds = dupKeyFlds();
		Map<String, List<RowMap>> byKey = new LinkedHashMap<String, List<RowMap>>();
		for (RowMap r : rows) {
			String k = dupKey(r, keyFlds);
			List<RowMap> l = byKey.get(k);
			if (l == null) {
				l = new ArrayList<RowMap>();
				byKey.put(k, l);
			}
			l.add(r);
		}
		for (List<RowMap> l : byKey.values()) {
			if (l.size() > 1) {
				throw new BPMNError("fygl", "检测到重复导入数据：" + dupDesc(l.get(0), keyFlds) + " 共" + l.size() + "条，请删除重复记录后再制单");
			}
		}

		// 2) 其他用户的未归档数据（含待制单0/制单中2/已制单未归档1，避免并发/中断期间跨用户重复制单）
		Map<String, List<RowMap>> othersByFrdw = new HashMap<String, List<RowMap>>();
		for (RowMap r : rows) {
			String frdw = r.getString(fld(1));
			if (blank(frdw)) {
				continue;
			}
			List<RowMap> others = othersByFrdw.get(frdw);
			if (others == null) {
				StringBuilder cols = new StringBuilder("CREATEUSER");
				for (int n : keyFlds) {
					cols.append(",").append(fld(n));
				}
				others = gw.queryMaps("select " + cols + " from " + mainTable() + " where " + fld(1) + "=? and CREATEUSER<>?", frdw, uid);
				othersByFrdw.put(frdw, others);
			}
			String k = dupKey(r, keyFlds);
			for (RowMap o : others) {
				if (k.equals(dupKey(o, keyFlds))) {
					throw new BPMNError("fygl", "检测到重复导入数据：" + dupDesc(r, keyFlds) + " 与用户[" + o.getString("CREATEUSER") + "]的待制单数据重复，请核实后再制单");
				}
			}
		}

		// 3) 已制单归档台账
		Map<String, Map<String, RowMap>> tzSigByFrdw = new HashMap<String, Map<String, RowMap>>();
		int[] contentFlds = dupContentFlds();
		for (RowMap r : rows) {
			String frdw = r.getString(fld(1));
			if (blank(frdw)) {
				continue;
			}
			Map<String, RowMap> tzSigs = tzSigByFrdw.get(frdw);
			if (tzSigs == null) {
				List<RowMap> tzRows = loadTzRows(frdw, keyFlds, contentFlds);
				tzSigs = new LinkedHashMap<String, RowMap>();
				for (RowMap tz : tzRows) {
					tzSigs.put(rowSignature(tz, keyFlds, contentFlds), tz);
				}
				tzSigByFrdw.put(frdw, tzSigs);
			}
			RowMap hit = tzSigs.get(rowSignature(r, keyFlds, contentFlds));
			if (hit != null) {
				throw new BPMNError("fygl", "检测到重复制单数据：" + dupDesc(r, keyFlds) + " 已于[" + fmtDate(hit.get("CREATEDATE")) + "]由[" + hit.getString("CREATEUSER")
						+ "]制单归档，请勿重复导入或制单");
			}
		}

		// 4) 员工往来重复
		checkYgwlDuplicate(uid, rows);
	}

	private List<RowMap> loadTzRows(String frdw, int[] keyFlds, int[] contentFlds) {
		StringBuilder cols = new StringBuilder("CREATEUSER,CREATEDATE");
		LinkedHashSet<Integer> all = new LinkedHashSet<Integer>();
		for (int n : keyFlds) {
			all.add(n);
		}
		for (int n : contentFlds) {
			all.add(n);
		}
		for (Integer n : all) {
			cols.append(",").append(fld(n));
		}
		return gw.queryMaps("select " + cols + " from " + tzTable() + " where " + fld(1) + "=?", frdw);
	}

	/** 月份规范化："09"/"9"/"9.0"/"9月" 都归一为 "9"；区间/非数值月份（如 "7-8"）保留原文本 */
	protected static String monthKey(String v) {
		if (v == null) {
			return "";
		}
		String s = stripMonthSuffix(v.trim());
		if (s.isEmpty()) {
			return "";
		}
		try {
			return dec(s).stripTrailingZeros().toPlainString();
		} catch (RuntimeException ignore) {
			return s;
		}
	}

	private String ygwlSig(RowMap r) {
		String m = monthKey(r.getString("YGWL_FLD2"));
		String no = r.getString("YGWL_FLD3");
		String name = r.getString("YGWL_FLD4");
		return (no == null ? "" : no.trim()) + SEP + (name == null ? "" : name.trim()) + SEP + m + SEP + dec(r, "YGWL_FLD5").stripTrailingZeros().toPlainString();
	}

	private String ygwlDesc(RowMap r) {
		String month = r.getString("YGWL_FLD2");
		return r.getString("YGWL_FLD1") + "/" + (month == null ? "" : month.trim()) + "/" + r.getString("YGWL_FLD3") + "/" + r.getString("YGWL_FLD4") + "/"
				+ dec(r, "YGWL_FLD5").stripTrailingZeros().toPlainString();
	}

	/** 查询当前用户某法人单位、某月份(规范化比较)的待制单员工往来明细，兼容 "09"/"9"/"9月" 等月份格式差异 */
	protected List<RowMap> loadPendingYgwl(String uid, String frdw, String month) {
		List<RowMap> out = new ArrayList<RowMap>();
		if (ygwlTable() == null) {
			return out;
		}
		List<RowMap> all = gw.queryMaps("select BINDID,YGWL_FLD1,YGWL_FLD2,YGWL_FLD3,YGWL_FLD4,YGWL_FLD5 from " + ygwlTable()
				+ " where YGWL_FLD6=0 and CREATEUSER=? and YGWL_FLD1=?", uid, frdw);
		String want = monthKey(month);
		for (RowMap r : all) {
			if (want.equals(monthKey(r.getString("YGWL_FLD2")))) {
				out.add(r);
			}
		}
		return out;
	}

	private void checkYgwlDuplicate(String uid, List<RowMap> rows) {
		String yt = ygwlTable();
		if (yt == null) {
			return;
		}
		// 仅校验本次待处理 (法人单位, 月份) 对应的员工往来数据（月份按规范值比较）
		Map<String, String[]> pairs = new LinkedHashMap<String, String[]>();
		for (RowMap r : rows) {
			String frdw = r.getString(fld(1));
			String month = monthKey(r.getString(fld(5)));
			pairs.put((frdw == null ? "" : frdw) + SEP + month, new String[] { frdw, month });
		}
		String ytz = ygwlTzTable();
		for (String[] p : pairs.values()) {
			String frdw = p[0];
			String month = p[1];
			if (blank(frdw)) {
				continue;
			}
			List<RowMap> pending = loadPendingYgwl(uid, frdw, month);
			Map<String, List<RowMap>> bySig = new LinkedHashMap<String, List<RowMap>>();
			for (RowMap yr : pending) {
				String sig = ygwlSig(yr);
				List<RowMap> l = bySig.get(sig);
				if (l == null) {
					l = new ArrayList<RowMap>();
					bySig.put(sig, l);
				}
				l.add(yr);
			}
			for (List<RowMap> l : bySig.values()) {
				if (l.size() > 1) {
					throw new BPMNError("fygl", "检测到重复导入的员工往来数据：" + ygwlDesc(l.get(0)) + " 共" + l.size() + "条，请删除重复记录后再制单");
				}
			}
			if (pending.isEmpty()) {
				continue;
			}
			// 其他用户未归档的员工往来数据重复（同法人单位+同规范月份+同人员/金额）
			List<RowMap> others = gw.queryMaps("select CREATEUSER,YGWL_FLD1,YGWL_FLD2,YGWL_FLD3,YGWL_FLD4,YGWL_FLD5 from " + yt
					+ " where YGWL_FLD1=? and CREATEUSER<>?", frdw, uid);
			for (RowMap o : others) {
				if (!month.equals(monthKey(o.getString("YGWL_FLD2")))) {
					continue;
				}
				String sig = ygwlSig(o);
				if (bySig.containsKey(sig)) {
					throw new BPMNError("fygl", "检测到重复导入的员工往来数据：" + ygwlDesc(bySig.get(sig).get(0)) + " 与用户[" + o.getString("CREATEUSER")
							+ "]的待制单数据重复，请核实后再制单");
				}
			}
			if (ytz == null) {
				continue;
			}
			List<RowMap> tzRows = gw.queryMaps("select CREATEUSER,CREATEDATE,YGWL_FLD1,YGWL_FLD2,YGWL_FLD3,YGWL_FLD4,YGWL_FLD5 from " + ytz + " where YGWL_FLD1=?", frdw);
			Map<String, RowMap> tzBySig = new HashMap<String, RowMap>();
			for (RowMap tz : tzRows) {
				tzBySig.put(ygwlSig(tz), tz);
			}
			for (String sig : bySig.keySet()) {
				RowMap hit = tzBySig.get(sig);
				if (hit != null) {
					throw new BPMNError("fygl", "检测到重复制单的员工往来数据：" + ygwlDesc(bySig.get(sig).get(0)) + " 已于[" + fmtDate(hit.get("CREATEDATE")) + "]由["
							+ hit.getString("CREATEUSER") + "]制单归档，请勿重复导入或制单");
				}
			}
		}
	}

	// ------------------------------------------------------------------
	// 数据结构
	// ------------------------------------------------------------------

	/** 一个法人单位分组内的汇总数据 */
	protected static final class GroupState {
		String frdw;
		String ssyf;
		RowMap firstRow;
		final List<RowMap> rows = new ArrayList<RowMap>();
		/** 逐行生成的报销明细（如工资应发、社保单位部分） */
		final List<BO> rowBxs = new ArrayList<BO>();
		/** 命名累计值（代扣代缴各项等） */
		final Map<String, BigDecimal> nums = new HashMap<String, BigDecimal>();
		BigDecimal fkjehj = BigDecimal.ZERO;
		BigDecimal bxjehj = BigDecimal.ZERO;

		BigDecimal num(String key) {
			BigDecimal v = nums.get(key);
			return v == null ? BigDecimal.ZERO : v;
		}

		void add(String key, BigDecimal v) {
			nums.put(key, num(key).add(v));
		}
	}

	/** 一组待写入的数据 */
	protected static final class PreparedGroup {
		String frdw;
		String ssyf;
		String title;
		String defId;
		String jzbmId;
		BO main;
		final List<BO> bxs = new ArrayList<BO>();
		final List<BO> fks = new ArrayList<BO>();
		final List<BO> ygwls = new ArrayList<BO>();
		final List<String> zbBindIds = new ArrayList<String>();
		final List<String> ygwlBindIds = new ArrayList<String>();
	}

	// ------------------------------------------------------------------
	// 字段/金额工具
	// ------------------------------------------------------------------

	protected String fld(int n) {
		return fieldPrefix() + n;
	}

	protected static boolean blank(String s) {
		return s == null || s.trim().isEmpty();
	}

	protected static boolean eq(String a, String b) {
		return a == null ? b == null : a.equals(b);
	}

	protected static String esc(String s) {
		return s == null ? "" : s.replace("'", "''");
	}

	/** 与数据库金额列 NUMBER(16,2) 一致的最大/最小值 */
	protected static final BigDecimal MAX_AMOUNT = new BigDecimal("99999999999999.99");

	/**
	 * 金额解析：严格校验千分位格式（避免 "1,23" 被静默变成 123），
	 * 统一按数据库金额列 NUMBER(16,2) 口径四舍五入(HALF_UP)到2位小数，并校验范围，
	 * 所有后续加减汇总均使用 BigDecimal，避免浮点误差及精度/溢出问题。
	 */
	protected static BigDecimal dec(Object v) {
		if (v == null) {
			return BigDecimal.ZERO;
		}
		if (v instanceof BigDecimal) {
			BigDecimal bd = (BigDecimal) v;
			bd = bd.setScale(2, RoundingMode.HALF_UP);
			checkAmountRange(bd, bd.toPlainString());
			return bd;
		}
		String s = String.valueOf(v).trim();
		if (s.isEmpty()) {
			return BigDecimal.ZERO;
		}
		String num = s;
		if (s.indexOf(',') >= 0) {
			if (!s.matches("[+-]?\\d{1,3}(,\\d{3})+(\\.\\d+)?")) {
				throw new BPMNError("fygl", "金额格式错误:[" + s + "]");
			}
			num = s.replace(",", "");
		}
		try {
			BigDecimal bd = new BigDecimal(num).setScale(2, RoundingMode.HALF_UP);
			checkAmountRange(bd, s);
			return bd;
		} catch (NumberFormatException ex) {
			throw new BPMNError("fygl", "金额格式错误:[" + s + "]");
		}
	}

	/** 汇总后的金额也必须是 NUMBER(16,2) 可存储范围，且精度不超过2位 */
	protected static BigDecimal checkAmountRange(BigDecimal v, String label) {
		if (v == null) {
			return BigDecimal.ZERO;
		}
		v = v.setScale(2, RoundingMode.HALF_UP);
		if (v.compareTo(MAX_AMOUNT) > 0 || v.compareTo(MAX_AMOUNT.negate()) < 0) {
			throw new BPMNError("fygl", "金额超出范围[" + label + "]:[" + v.toPlainString() + "]");
		}
		return v;
	}

	protected static BigDecimal dec(RowMap row, String col) {
		return dec(row.get(col));
	}

	protected static int intOf(RowMap row, String col) {
		String s = row.getString(col);
		if (blank(s)) {
			return 0;
		}
		try {
			return new BigDecimal(s.trim()).intValue();
		} catch (NumberFormatException ex) {
			return 0;
		}
	}

	/** 当前社保年度：每年1月仍按上一年度处理（与月结口径一致） */
	protected static int currentSsnd() {
		return currentSsnd(new Date());
	}

	/** 指定日期对应的社保年度（便于单测 1 月跨年逻辑） */
	protected static int currentSsnd(Date now) {
		int year = UtilDate.getYear(now);
		if ("01".equals(UtilDate.monthFormat(now))) {
			year = year - 1;
		}
		return year;
	}

	// ------------------------------------------------------------------
	// BO 构建
	// ------------------------------------------------------------------

	/** 报销明细行；accDept 为 null 时不写核算部门字段（人力成本核算制单无核算部门） */
	protected static BO newBx(String fzlrmxxm, String pk, String xmmc, String xmmcPk, BigDecimal amount, String accDept, String accDeptPk) {
		BO bo = new BO();
		bo.set("FZLRMXXM", fzlrmxxm);
		bo.set("FZLRMXXM_PK", pk);
		bo.set("XMMC", xmmc);
		bo.set("XMMC_PK", xmmcPk);
		bo.set("BXMXJE", checkAmountRange(amount, "BXMXJE"));
		if (accDept != null) {
			bo.set("ACCOUNT_DEPARTMENT", accDept);
			bo.set("ACCOUNT_DEPARTMENT_PK", accDeptPk);
		}
		return bo;
	}

	/** 付款明细行 */
	protected static BO newFk(String fkyt, String xjlmxxm, String xjlmxxmPk, String fkytPk, BigDecimal amount) {
		BO bo = new BO();
		bo.set("FKYT", fkyt);
		bo.set("XJLMXXM", xjlmxxm);
		bo.set("XMMC", DEFAULT_XMMC);
		bo.set("FKMXJE", checkAmountRange(amount, "FKMXJE"));
		bo.set("FKYT_PK", fkytPk);
		bo.set("XJLMXXM_PK", xjlmxxmPk);
		bo.set("XMMC_PK", DEFAULT_XMMC_PK);
		return bo;
	}

	/** 查询本组待使用的员工往来明细并转为 YGWLMX 行，同时收集其 BINDID（用于迁移台账） */
	protected List<BO> loadYgwlItems(String uid, GroupState st, BigDecimal sign, List<String> bindIds) {
		List<RowMap> list = loadPendingYgwl(uid, st.frdw, st.ssyf);
		List<BO> items = new ArrayList<BO>();
		for (RowMap rm : list) {
			String b = rm.getString("BINDID");
			if (blank(b)) {
				throw new BPMNError("fygl", "员工往来明细缺少唯一标识(BINDID)，无法制单: " + ygwlDesc(rm));
			}
			b = b.trim();
			if (bindIds.contains(b)) {
				throw new BPMNError("fygl", "员工往来明细唯一标识(BINDID)重复，无法制单: " + b);
			}
			bindIds.add(b);
			BO bo = new BO();
			bo.set("YGBH", rm.getString("YGWL_FLD3"));
			bo.set("YGXM", rm.getString("YGWL_FLD4"));
			bo.set("MXJE", dec(rm, "YGWL_FLD5").multiply(sign));
			bo.set("SFZCD", sfzcd(rm.getString("YGWL_FLD3")));
			items.add(bo);
		}
		return items;
	}

	protected List<String> rowBindIds(GroupState st) {
		LinkedHashSet<String> set = new LinkedHashSet<String>();
		for (RowMap r : st.rows) {
			String b = r.getString("BINDID");
			if (!blank(b)) {
				set.add(b);
			}
		}
		return new ArrayList<String>(set);
	}

	// ------------------------------------------------------------------
	// 主数据查询（带缓存；缺失时抛出明确的业务异常）
	// ------------------------------------------------------------------

	protected String jbrbm(String userId) {
		String key = "jbrbm:" + userId;
		if (!cache.containsKey(key)) {
			String deptId = gw.queryString("SELECT DEPARTMENTID FROM ORGUSER WHERE USERID=?", userId);
			if (blank(deptId)) {
				throw new BPMNError("fygl", "经办人[" + userId + "]在ORGUSER中不存在或未维护部门");
			}
			cache.put(key, gw.departmentPathName(deptId));
		}
		return (String) cache.get(key);
	}

	protected RowMap supplier(String skdw) {
		String key = "gys:" + skdw;
		if (!cache.containsKey(key)) {
			RowMap rm = blank(skdw) ? null : gw.queryMap("select UNIFIED_CD,GYSACCTNO from BO_TJ_GYS_DA where GYSNM=? and rownum=1", skdw);
			if (rm == null) {
				throw new BPMNError("fygl", "收款单位[" + skdw + "]未在供应商档案(BO_TJ_GYS_DA)中维护");
			}
			cache.put(key, rm);
		}
		return (RowMap) cache.get(key);
	}

	protected String fkdwPk(String frdw) {
		String key = "fkdwpk:" + frdw;
		if (!cache.containsKey(key)) {
			String pk = gw.queryString("select DISTINCT UNIFIED_CD from BO_TJ_TJFRDW_DA where DEPARTMENTNAME=? and rownum=1", frdw);
			if (blank(pk)) {
				throw new BPMNError("fygl", "法人单位[" + frdw + "]未在BO_TJ_TJFRDW_DA中维护");
			}
			cache.put(key, pk);
		}
		return (String) cache.get(key);
	}

	/** 代扣代缴核算部门（ZHB999） */
	protected RowMap rmBxHsbm(String frdw) {
		String key = "bxhsbm:" + frdw;
		if (!cache.containsKey(key)) {
			RowMap rm = gw.queryMap("select BM.UNIFIED_CD,BM.DEPARTMENTNAME from BO_TJ_TJFRDW_DA DW,BO_TJ_TJFRBM_DA BM "
					+ "where DW.UNIFIED_CD=BM.PK_ORG and DW.DEPARTMENTNAME=? and BM.UNIFIED_CD like '%_ZHB999' group by BM.UNIFIED_CD,BM.DEPARTMENTNAME", frdw);
			if (rm == null) {
				throw new BPMNError("fygl", "法人单位[" + frdw + "]未维护代扣代缴核算部门(ZHB999)");
			}
			cache.put(key, rm);
		}
		return (RowMap) cache.get(key);
	}

	/** 核算部门（按法人单位PK取ZHB999），人力成本核算制单使用 */
	protected RowMap hsbmZh(String fkdwPk) {
		String key = "hszh:" + fkdwPk;
		if (!cache.containsKey(key)) {
			RowMap rm = gw.queryMap("select UNIFIED_CD,DEPARTMENTNAME from BO_TJ_TJFRBM_DA where INSTR(UNIFIED_CD,'ZHB999')>0 and PK_ORG=? and ROWNUM=1", fkdwPk);
			if (rm == null) {
				throw new BPMNError("fygl", "法人单位(PK=" + fkdwPk + ")未维护核算部门(ZHB999)");
			}
			cache.put(key, rm);
		}
		return (RowMap) cache.get(key);
	}

	/** 费用归集部门PK，未维护时返回 null（与历史行为一致） */
	protected String accDeptPk(String frdw, String deptName) {
		String key = "accdept:" + frdw + SEP + deptName;
		if (!cache.containsKey(key)) {
			String pk = null;
			if (!blank(deptName)) {
				pk = gw.queryString("select UNIFIED_CD from (select BM.UNIFIED_CD from BO_TJ_TJFRDW_DA DW,BO_TJ_TJFRBM_DA BM "
						+ "where DW.UNIFIED_CD=BM.PK_ORG and DW.DEPARTMENTNAME=? and BM.DEPARTMENTNAME=? group by BM.UNIFIED_CD) where rownum=1", frdw, deptName);
			}
			cache.put(key, pk);
		}
		return (String) cache.get(key);
	}

	/** 项目名称（三级）查项目字典 */
	protected RowMap xmm(String lv1, String lv2, String lv3) {
		String key = "xmm:" + lv1 + SEP + lv2 + SEP + lv3;
		if (!cache.containsKey(key)) {
			RowMap rm = gw.queryMap("select XM_LV3_NM,XM_LV3_PK from BO_TJ_JTXM_DA where XM_LV1_NM=? and XM_LV2_NM=? and XM_LV3_NM=? and rownum=1", lv1, lv2, lv3);
			if (rm == null) {
				throw new BPMNError("fygl", "项目名称未维护: " + lv1 + "/" + lv2 + "/" + lv3);
			}
			cache.put(key, rm);
		}
		return (RowMap) cache.get(key);
	}

	protected String sfzcd(String userNo) {
		String key = "sfzcd:" + userNo;
		if (!cache.containsKey(key)) {
			String v = blank(userNo) ? null : gw.queryString("select EXT4 from ORGUSER where USERNO=? and rownum=1", userNo);
			cache.put(key, v == null ? "" : v);
		}
		return (String) cache.get(key);
	}

	protected String htsqId(String conNo) {
		String key = "ht:" + conNo;
		if (!cache.containsKey(key)) {
			RowMap rm = gw.queryMap("select ID from BO_TJ_HTSQJL where CON_NO=? and rownum=1", conNo);
			if (rm == null) {
				throw new BPMNError("fygl", "合同号[" + conNo + "]在合同申请记录(BO_TJ_HTSQJL)中不存在");
			}
			cache.put(key, rm.getString("ID"));
		}
		return (String) cache.get(key);
	}

	protected String jzbmId(String strBm, String uid) {
		if (blank(strBm)) {
			return null;
		}
		String key = "jzbm:" + strBm;
		if (!cache.containsKey(key)) {
			cache.put(key, gw.getJzbmidByBmqlj(strBm, uid));
		}
		return (String) cache.get(key);
	}

	// ------------------------------------------------------------------
	// 组织校验 / 员工往来校验（公共实现）
	// ------------------------------------------------------------------

	/** 总部/平台/网科集团只能为非上市法人制单，其余组织只能为上市法人制单 */
	protected void checkOrgByDept(String uid, String dept, String table, String fld1Col, String statusCol) {
		String sql0 = "select " + fld1Col + " FROM " + table + " WHERE " + statusCol + "=0 AND CREATEUSER='" + esc(uid) + "' ";
		String sql = "";
		if (!blank(dept)) {
			if (dept.indexOf("企服总部") > -1 || dept.indexOf("平台集团") > -1 || dept.indexOf("网科集团") > -1) {
				sql = "and " + fld1Col + " in (select DEPARTMENTNAME from BO_TJ_TJFRDW_DA where JTNM <>'企服总部' and JTNM <>'平台集团' and JTNM <>'网科集团' and JTNM <>'开发集团' and JTNM <>'孵化集团')";
			} else {
				sql = "and " + fld1Col + " in (select DEPARTMENTNAME from BO_TJ_TJFRDW_DA where JTNM ='企服总部' or JTNM ='平台集团' or JTNM ='网科集团' or JTNM ='开发集团' or JTNM ='孵化集团')";
			}
		}
		String frdw = gw.sqlSet(sql0 + sql);
		if (!blank(frdw)) {
			throw new BPMNError("fygl", "不允许发起非本组织制单！！！！");
		}
	}

	/** 按(法人单位,规范月份)汇总指定字段 */
	protected Map<String, BigDecimal> sumByGroupMonth(List<RowMap> rows, int amtFld) {
		Map<String, BigDecimal> sums = new LinkedHashMap<String, BigDecimal>();
		for (RowMap r : rows) {
			String key = r.getString(fld(1)) + SEP + monthKey(r.getString(fld(5)));
			BigDecimal cur = sums.get(key);
			BigDecimal v = dec(r, fld(amtFld));
			sums.put(key, cur == null ? v : cur.add(v));
		}
		return sums;
	}

	/** 其他扣款合计必须等于已导入的员工往来金额合计（工资成本口径） */
	protected void checkYgwlCompare(String uid, List<RowMap> rows, int amtFld) {
		for (Map.Entry<String, BigDecimal> e : sumByGroupMonth(rows, amtFld).entrySet()) {
			String[] parts = e.getKey().split(SEP, -1);
			String frdw = parts[0];
			String month = parts[1];
			BigDecimal ygwl = BigDecimal.ZERO;
			for (RowMap r : loadPendingYgwl(uid, frdw, month)) {
				ygwl = ygwl.add(dec(r, "YGWL_FLD5"));
			}
			if (e.getValue().compareTo(ygwl) != 0) {
				throw new BPMNError("fygl", frdw + "的员工往来金额合计不等于其他扣款合计");
			}
		}
	}

	/** 其他扣款/其他应收合计大于0时，要求已导入员工往来数据（社保/公积金口径） */
	protected void checkYgwlRequired(String uid, List<RowMap> rows, int amtFld) {
		for (Map.Entry<String, BigDecimal> e : sumByGroupMonth(rows, amtFld).entrySet()) {
			if (e.getValue().compareTo(BigDecimal.ZERO) <= 0) {
				continue;
			}
			String[] parts = e.getKey().split(SEP, -1);
			String frdw = parts[0];
			String month = parts[1];
			if (loadPendingYgwl(uid, frdw, month).isEmpty()) {
				throw new BPMNError("fygl", frdw + "的员工往来数据未导入，导入后再制单");
			}
		}
	}

	private static int intOf(String s) {
		if (blank(s)) {
			return 0;
		}
		try {
			return new BigDecimal(s.trim()).intValue();
		} catch (NumberFormatException ex) {
			return 0;
		}
	}
}
