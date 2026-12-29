package com.tojoy.apps.fygl.plzd;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.exception.BPMNError;
import com.tojoy.apps.fygl.util.AmountUtils;
import com.tojoy.apps.fygl.util.ValueUtils;

/**
 * 费用查询/现金流支付台账同步（ReshFYTZH / ReshTZH / IsDgYgwl）。
 */
public class ZftzService {

	private static final String YWLX_LV3_SQL = "SELECT YWLX_LV3,FKJT,MAX(YWLX_LV1) AS YWLX_LV1,MAX(YWLX_LV2) AS YWLX_LV2,"
			+ "SUM(CASE WHEN FKRQ >= ? AND FKRQ < ? THEN MXJE END) AS ADDUP,"
			+ "SUM(CASE WHEN FKRQ >= ? AND FKRQ < ? THEN MXJE END) AS JSJE "
			+ "FROM BO_TJ_XJL_ZFTZ GROUP BY YWLX_LV3,FKJT";

	private static final String ZFTZ_SQL = "SELECT DISTINCT MX.ID,M.BINDID,M.PROCESSDEFID,M.CREATEDATE,M.JBR,M.JBRBM,"
			+ "M.HTDH,M.SKDW,M.SKYG,M.DJBH,M.JSFS,M.FKSY,M.FKDW,M.HSBM,M.HSBM_PK,"
			+ "M.FKJEHJ,M.FKTYPE,M.FKDW_PK,M.ZFRQ,MX.FKYT,MX.FKMXJE,MX.XJLMXXM,"
			+ "MX.XJLMXXM_PK,MX.XMMC,MX.XMMC_PK,M.YWX "
			+ "FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS WP,BO_TJ_YC_FK_S MX "
			+ "WHERE M.BINDID = WP.ID AND M.BINDID = MX.BINDID AND WP.CONTROLSTATE = 'end' AND (M.JSFS IS NULL OR M.JSFS <> '冲销') "
			+ "AND M.DJBH IS NOT NULL AND NOT EXISTS (SELECT 1 FROM BO_TJ_XJL_ZFTZ Z WHERE Z.DJBH = M.DJBH) "
			+ "UNION ALL "
			+ "SELECT DISTINCT MX.ID,M.BINDID,M.PROCESSDEFID,M.CREATEDATE,M.OPERATOR AS JBR,"
			+ "M.OPERATOR_DEPARTMENT AS JBRBM,M.CONTRACT_NUMBER AS HTDH,M.PAYEE AS SKDW,"
			+ "NULL AS SKYG,M.DOCUMENT_NUMBER AS DJBH,M.SETTLEMENT_METHOD AS JSFS,"
			+ "M.ABSTRACT AS FKSY,M.PAYMENT_UNIT AS FKDW,NULL AS HSBM,NULL AS HSBM_PK,"
			+ "M.TOTAL_PAYMENT AS FKJEHJ,M.PAYMENT_TYPE AS FKTYPE,M.PAYMENT_UNIT_PK AS FKDW_PK,"
			+ "M.PAYMENT_DATE AS ZFRQ,MX.PURPOSE AS FKYT,MX.DETAILED_AMOUNT AS FKMXJE,"
			+ "MX.BUSINESS_TYPE AS XJLMXXM,MX.BUSINESS_TYPE_PK AS XJLMXXM_PK,"
			+ "MX.ENTRY_NAME AS XMMC,MX.ENTRY_NAME_PK AS XMMC_PK,M.YWX "
			+ "FROM BO_EU_APMGT_DGM M,WFC_PROCESS WP,BO_EU_APMGT_DGPD MX "
			+ "WHERE M.BINDID = WP.ID AND M.BINDID = MX.BINDID AND WP.CONTROLSTATE = 'end' AND (M.SETTLEMENT_METHOD IS NULL OR M.SETTLEMENT_METHOD <> '冲销') "
			+ "AND M.DOCUMENT_NUMBER IS NOT NULL AND NOT EXISTS (SELECT 1 FROM BO_TJ_XJL_ZFTZ Z WHERE Z.DJBH = M.DOCUMENT_NUMBER) "
			+ "UNION ALL "
			+ "SELECT DISTINCT MX.ID,M.BINDID,M.PROCESSDEFID,M.CREATEDATE,M.OPERATOR AS JBR,"
			+ "M.OPERATOR_DEPARTMENT AS JBRBM,NULL AS HTDH,NULL AS SKDW,M.PAYEE AS SKYG,"
			+ "M.DOCUMENT_NUMBER AS DJBH,M.SETTLEMENT_METHOD AS JSFS,M.ABSTRACT AS FKSY,"
			+ "M.PAYMENT_UNIT AS FKDW,NULL AS HSBM,NULL AS HSBM_PK,M.TOTAL_PAYMENT AS FKJEHJ,"
			+ "M.PAYMENT_TYPE AS FKTYPE,M.PAYMENT_UNIT_PK AS FKDW_PK,M.PAYMENT_DATE AS ZFRQ,"
			+ "MX.PURPOSE AS FKYT,MX.DETAILED_AMOUNT AS FKMXJE,MX.BUSINESS_TYPE AS XJLMXXM,"
			+ "MX.BUSINESS_TYPE_PK AS XJLMXXM_PK,MX.ENTRY_NAME AS XMMC,MX.ENTRY_NAME_PK AS XMMC_PK,M.YWX "
			+ "FROM BO_EU_APMGT_YGM M,WFC_PROCESS WP,BO_EU_APMGT_YGPD MX "
			+ "WHERE M.BINDID = WP.ID AND M.BINDID = MX.BINDID AND WP.CONTROLSTATE = 'end' AND (M.SETTLEMENT_METHOD IS NULL OR M.SETTLEMENT_METHOD <> '冲销') "
			+ "AND M.DOCUMENT_NUMBER IS NOT NULL AND NOT EXISTS (SELECT 1 FROM BO_TJ_XJL_ZFTZ Z WHERE Z.DJBH = M.DOCUMENT_NUMBER)";

	/** 台账重建互斥锁键（生产实现走数据库锁，跨节点生效） */
	private static final String REBUILD_LOCK_KEY = "fygl:zftz:rebuild";
	private static final long REBUILD_LOCK_TIMEOUT_SECONDS = 30L;

	private final PlzdGateway gw;

	public ZftzService(PlzdGateway gw) {
		this.gw = gw;
	}

	private static boolean blank(String s) {
		return ValueUtils.blank(s);
	}

	private static BigDecimal dec(Object v) {
		return AmountUtils.dec(v);
	}

	/**
	 * 计算费用查询台账的窗口（可注入当前时间做边界测试）：
	 * 返回 [财年起始(4月1日), 本月起始(1日), 下月起始(1日)]，均为左闭右开区间。
	 * 1-3月属于上一财年。
	 */
	public static java.sql.Timestamp[] fytzhWindow(Calendar now) {
		int year = now.get(Calendar.YEAR);
		int month = now.get(Calendar.MONTH) + 1;
		Calendar monthStart = (Calendar) now.clone();
		monthStart.clear();
		monthStart.set(year, month - 1, 1);
		Calendar monthEnd = (Calendar) now.clone();
		monthEnd.clear();
		monthEnd.set(year, month - 1, 1);
		monthEnd.add(Calendar.MONTH, 1);
		Calendar fiscalStart = (Calendar) now.clone();
		fiscalStart.clear();
		fiscalStart.set(month >= 4 ? year : year - 1, Calendar.APRIL, 1);
		return new java.sql.Timestamp[] { new java.sql.Timestamp(fiscalStart.getTimeInMillis()), new java.sql.Timestamp(monthStart.getTimeInMillis()),
				new java.sql.Timestamp(monthEnd.getTimeInMillis()) };
	}

	// ------------------------------------------------------------------
	// 费用查询同步台账 BO_TJ_FYCX
	// ------------------------------------------------------------------

	/**
	 * 重建 BO_TJ_FYCX：
	 * 本月累计发生 = 当月支付金额合计；4-X月累计发生 = 当前财年4月1日至本月底的累计金额
	 * （原先写死 2024-03-31 ~ 2025-05-01）。先算好全部结果再清空重建，避免中途异常导致台账为空。
	 */
	private void runWithLock(Runnable action) {
		if (!gw.tryLock(REBUILD_LOCK_KEY, REBUILD_LOCK_TIMEOUT_SECONDS)) {
			throw new BPMNError("fygl", "费用查询/支付台账正在同步，请稍后重试");
		}
		try {
			action.run();
		} finally {
			gw.unlock(REBUILD_LOCK_KEY);
		}
	}

	public void reshFytzh() {
		runWithLock(new Runnable() {
			@Override
			public void run() {
				doReshFytzh();
			}
		});
	}

	private void doReshFytzh() {
		java.sql.Timestamp[] win = fytzhWindow(Calendar.getInstance());
		java.sql.Timestamp tsFiscalStart = win[0];
		java.sql.Timestamp tsMonthStart = win[1];
		java.sql.Timestamp tsMonthEnd = win[2];

		List<RowMap> rows = gw.queryMaps(YWLX_LV3_SQL, tsFiscalStart, tsMonthEnd, tsMonthStart, tsMonthEnd);
		Map<String, String> zxflCache = new HashMap<String, String>();
		List<BO> toCreate = new ArrayList<BO>();
		for (RowMap rm : rows) {
			String lv3 = rm.getString("YWLX_LV3");
			String zxfl = zxflCache.get(lv3);
			if (zxfl == null) {
				zxfl = gw.queryString("SELECT ZXFL from BO_TJ_XJLLXM_DA where XL_LV3_NM=? and rownum=1", lv3);
				if (blank(zxfl)) {
					zxfl = "4";
				}
				zxflCache.put(lv3, zxfl);
			}
			BO bo = new BO();
			bo.set("ZXFL", zxfl);
			bo.set("FTYWLX", rm.getString("YWLX_LV1"));
			bo.set("FTYWLX1", rm.getString("YWLX_LV2"));
			bo.set("FTYWLX2", lv3);
			bo.set("JSJE", rm.get("JSJE") == null ? null : dec(rm.get("JSJE")));
			bo.set("ADDUP", rm.get("ADDUP") == null ? null : dec(rm.get("ADDUP")));
			bo.set("FKJT", rm.getString("FKJT"));
			toCreate.add(bo);
		}
		// 清空与重建由网关在同一事务内完成，失败回滚保留原台账数据
		gw.replaceStandaloneData("BO_TJ_FYCX", "DELETE from BO_TJ_FYCX", new Object[] {}, toCreate, "", "admin");
	}

	// ------------------------------------------------------------------
	// 现金流支付台账同步 BO_TJ_XJL_ZFTZ
	// ------------------------------------------------------------------

	public void reshTzh() {
		runWithLock(new Runnable() {
			@Override
			public void run() {
				doReshTzh();
			}
		});
	}

	private void doReshTzh() {
		List<RowMap> rows = gw.queryMaps(ZFTZ_SQL);
		if (rows == null || rows.isEmpty()) {
			doReshFytzh();
			return;
		}

		// 批量预加载主数据字典，避免逐行查询
		Map<String, String> userNames = new HashMap<String, String>();
		for (RowMap rm : gw.queryMaps("SELECT USERID,USERNAME FROM ORGUSER")) {
			putIfAbsent(userNames, rm.getString("USERID"), rm.getString("USERNAME"));
		}
		Map<String, String> zxflByName = new HashMap<String, String>();
		Map<String, RowMap> xjByPk = new HashMap<String, RowMap>();
		for (RowMap rm : gw.queryMaps("SELECT XL_LV3_NM,ZXFL,XL_LV3_PK,XL_LV1_NM,XL_LV2_NM,CBXT FROM BO_TJ_XJLLXM_DA")) {
			putIfAbsent(zxflByName, rm.getString("XL_LV3_NM"), rm.getString("ZXFL"));
			putIfAbsentRow(xjByPk, rm.getString("XL_LV3_PK"), rm);
		}
		Map<String, String> jtByPk = new HashMap<String, String>();
		for (RowMap rm : gw.queryMaps("SELECT UNIFIED_CD,JTNM FROM BO_TJ_TJFRDW_DA")) {
			putIfAbsent(jtByPk, rm.getString("UNIFIED_CD"), rm.getString("JTNM"));
		}
		Map<String, RowMap> orgDeptById = new HashMap<String, RowMap>();
		for (RowMap rm : gw.queryMaps("SELECT ID,PARENTDEPARTMENTID,DEPARTMENTNAME FROM ORGDEPARTMENT")) {
			putIfAbsentRow(orgDeptById, rm.getString("ID"), rm);
		}
		Map<String, RowMap> xmByPk = new HashMap<String, RowMap>();

		List<BO> toCreate = new ArrayList<BO>();
		List<String> bindIds = new ArrayList<String>();
		List<String> djBhs = new ArrayList<String>();
		Map<String, List<Integer>> groups = new LinkedHashMap<String, List<Integer>>();
		for (RowMap rm : rows) {
			BO bo = new BO();
			String jbrId = rm.getString("JBR");
			bo.set("JBR_ID", jbrId);
			bo.set("JBR", userNames.get(jbrId));
			bo.set("JBRBM", rm.getString("JBRBM"));
			bo.set("YWX", rm.getString("YWX"));
			if (!blank(rm.getString("SKDW"))) {
				bo.set("DJLX", "对公付款");
				bo.set("HTBH", rm.getString("HTDH"));
				bo.set("SKDW", rm.getString("SKDW"));
			} else {
				bo.set("DJLX", "员工借款");
				bo.set("SKYG", rm.getString("SKYG"));
			}
			bo.set("DJRQ", rm.getString("CREATEDATE"));
			bo.set("DJBH", rm.getString("DJBH"));
			bo.set("JSFS", rm.getString("JSFS"));
			bo.set("ZFSY", rm.getString("FKSY"));
			bo.set("FKDW", rm.getString("FKDW"));
			bo.set("HSBM_LV3", rm.getString("HSBM"));

			RowMap hs3 = orgDeptById.get(rm.getString("HSBM_PK"));
			RowMap hs2 = hs3 == null ? null : orgDeptById.get(hs3.getString("PARENTDEPARTMENTID"));
			if (hs2 != null) {
				bo.set("HSBM_LV2", hs2.getString("DEPARTMENTNAME"));
				RowMap hs1 = orgDeptById.get(hs2.getString("PARENTDEPARTMENTID"));
				bo.set("HSBM_LV1", hs1 == null ? null : hs1.getString("DEPARTMENTNAME"));
			}
			bo.set("FKJT", jtByPk.get(rm.getString("FKDW_PK")));

			if ("1".equals(rm.getString("FKTYPE"))) {
				bo.set("FKLX", "付款");
				bo.set("MXJE", dec(rm.get("FKMXJE")));
				bo.set("FKJEHJ", dec(rm.get("FKJEHJ")));
			} else {
				bo.set("FKLX", "还款");
				bo.set("MXJE", dec(rm.get("FKMXJE")).multiply(PlzdFlow.NEG_ONE));
				bo.set("FKJEHJ", dec(rm.get("FKJEHJ")).multiply(PlzdFlow.NEG_ONE));
			}
			bo.set("FKRQ", rm.getString("ZFRQ"));
			bo.set("FKYT", rm.getString("FKYT"));
			bo.set("YWLX_LV3", rm.getString("XJLMXXM"));
			String zxfl = zxflByName.get(rm.getString("XJLMXXM"));
			bo.set("ZXFL", blank(zxfl) ? "4" : zxfl);
			RowMap lv = xjByPk.get(rm.getString("XJLMXXM_PK"));
			if (lv != null) {
				bo.set("YWLX_LV2", lv.getString("XL_LV2_NM"));
				bo.set("YWLX_LV1", lv.getString("XL_LV1_NM"));
				bo.set("CBXT", lv.getString("CBXT"));
			}
			bo.set("XMMC_LV3", rm.getString("XMMC"));
			String xmPk = rm.getString("XMMC_PK");
			RowMap xm = xmByPk.get(xmPk);
			if (xm == null && !xmByPk.containsKey(xmPk)) {
				xm = blank(xmPk) ? null
						: gw.queryMap("select PRJNM1,PRJNM2 from VIEW_TJ_FYXM_DA where PRJPK=? and rownum=1", xmPk);
				xmByPk.put(xmPk, xm);
			}
			if (xm != null) {
				bo.set("XMMC_LV2", xm.getString("PRJNM2"));
				bo.set("XMMC_LV1", xm.getString("PRJNM1"));
			}
			toCreate.add(bo);
			String bindId = rm.getString("BINDID");
			String djbh = rm.getString("DJBH");
			bindIds.add(bindId);
			djBhs.add(djbh);
			String gk = (bindId == null ? "" : bindId) + "\u0001" + (djbh == null ? "" : djbh);
			List<Integer> grp = groups.get(gk);
			if (grp == null) {
				grp = new ArrayList<Integer>();
				groups.put(gk, grp);
			}
			grp.add(toCreate.size() - 1);
		}
		List<List<BO>> groupData = new ArrayList<List<BO>>();
		List<String> groupBindIds = new ArrayList<String>();
		List<String> groupDjbhs = new ArrayList<String>();
		for (List<Integer> grp : groups.values()) {
			int first = grp.get(0);
			List<BO> groupBos = new ArrayList<BO>(grp.size());
			for (Integer idx : grp) {
				groupBos.add(toCreate.get(idx));
			}
			groupData.add(groupBos);
			groupBindIds.add(bindIds.get(first));
			groupDjbhs.add(djBhs.get(first));
		}
		try {
			// 全部分组在同一事务内创建，失败整体回滚
			gw.createStandaloneGroups("BO_TJ_XJL_ZFTZ", groupData, groupBindIds, "admin");
			doReshFytzh();
		} catch (RuntimeException ex) {
			// 兜底清理本次涉及的单据明细（事务已回滚时无数据可删）
			for (int i = 0; i < groupBindIds.size(); i++) {
				cleanupTzhGroup(groupBindIds.get(i), groupDjbhs.get(i));
			}
			throw ex;
		}
	}

	private void cleanupTzhGroup(String bindId, String djbh) {
		try {
			gw.update("DELETE from BO_TJ_XJL_ZFTZ where DJBH=? and BINDID=?", djbh, bindId);
		} catch (RuntimeException ignore) {
		}
	}

	/** 判断单据是否包含员工往来业务：包含返回 "1"，否则 ""0" */
	public String isDgYgwl(String djBindId) {
		String cnt = gw.queryString("select count(ID) AS YGWLCNT from BO_TJ_YC_BX_S where FZLRMXXM='员工往来' and BINDID=?", djBindId);
		if (cnt == null) {
			return "0";
		}
		try {
			return new BigDecimal(cnt.trim()).compareTo(BigDecimal.ZERO) > 0 ? "1" : "0";
		} catch (NumberFormatException ex) {
			// 历史行为：查询结果异常时保守认为包含员工往来，避免漏转台账
			return "1";
		}
	}

	private static void putIfAbsent(Map<String, String> map, String key, String value) {
		if (key != null && !map.containsKey(key)) {
			map.put(key, value);
		}
	}

	private static void putIfAbsentRow(Map<String, RowMap> map, String key, RowMap value) {
		if (key != null && !map.containsKey(key)) {
			map.put(key, value);
		}
	}
}
