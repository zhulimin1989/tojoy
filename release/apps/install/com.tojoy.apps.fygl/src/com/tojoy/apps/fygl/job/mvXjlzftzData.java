package com.tojoy.apps.fygl.job;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.api.LogAPI;
import com.tojoy.apps.fygl.plzd.SdkPlzdGateway;
import com.tojoy.apps.fygl.util.AmountUtils;
import com.tojoy.apps.fygl.util.DeptArchiveUtils;
import com.tojoy.apps.fygl.util.OrgUserUtils;
import com.tojoy.apps.fygl.util.ValueUtils;

public class mvXjlzftzData implements IJob {

	private static final String LOCK_KEY = "fygl:mvXjlzftzData";
	private static final long LOCK_TIMEOUT_SECONDS = 30L;
	private static final BigDecimal NEG_ONE = new BigDecimal("-1");
	private static final String MV_SQL = "SELECT * FROM ("
			+ "SELECT DISTINCT MX.ID,M.BINDID,M.PROCESSDEFID,M.CREATEDATE,M.JBR,M.JBRBM,"
			+ "M.HTDH,M.SKDW,M.SKYG,M.DJBH,M.JSFS,M.FKSY,M.FKDW,M.HSBM,M.HSBM_PK,"
			+ "M.FKJEHJ,M.FKTYPE,M.FKDW_PK,M.ZFRQ,MX.FKYT,MX.FKMXJE,MX.XJLMXXM,"
			+ "MX.XJLMXXM_PK,MX.XMMC,MX.XMMC_PK,M.YWX "
			+ "FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS WP,BO_TJ_YC_FK_S MX "
			+ "WHERE M.BINDID = WP.ID AND M.BINDID = MX.BINDID AND WP.CONTROLSTATE = 'end' "
			+ "AND (M.PROCESSDEFID IN ('obj_fd6a8933299e4d4481e7dbd75ed0dadc',"
			+ "'obj_e01618d9927f4978a5d03501f43ab0fa','obj_96282a6b77f04fb79ad725dd04f43b3a',"
			+ "'obj_e51d4f13cde74312abada482104e0c27','obj_865d8b46b8ac483c9c4d7020db7d8e86',"
			+ "'obj_38af3ac728c4486a984d1f07b21f7be9','obj_6078c19f550143a19e936e40ca95f464')) "
			+ "AND (M.JSFS IS NULL OR M.JSFS <> '冲销') AND M.DJBH IS NOT NULL "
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
			+ "WHERE M.BINDID = WP.ID AND M.BINDID = MX.BINDID AND WP.CONTROLSTATE = 'end' "
			+ "AND (M.SETTLEMENT_METHOD IS NULL OR M.SETTLEMENT_METHOD <> '冲销') "
			+ "AND M.DOCUMENT_NUMBER IS NOT NULL "
			+ "UNION ALL "
			+ "SELECT DISTINCT MX.ID,M.BINDID,M.PROCESSDEFID,M.CREATEDATE,M.OPERATOR AS JBR,"
			+ "M.OPERATOR_DEPARTMENT AS JBRBM,NULL AS HTDH,NULL AS SKDW,M.PAYEE AS SKYG,"
			+ "M.DOCUMENT_NUMBER AS DJBH,M.SETTLEMENT_METHOD AS JSFS,M.ABSTRACT AS FKSY,"
			+ "M.PAYMENT_UNIT AS FKDW,NULL AS HSBM,NULL AS HSBM_PK,M.TOTAL_PAYMENT AS FKJEHJ,"
			+ "M.PAYMENT_TYPE AS FKTYPE,M.PAYMENT_UNIT_PK AS FKDW_PK,M.PAYMENT_DATE AS ZFRQ,"
			+ "MX.PURPOSE AS FKYT,MX.DETAILED_AMOUNT AS FKMXJE,MX.BUSINESS_TYPE AS XJLMXXM,"
			+ "MX.BUSINESS_TYPE_PK AS XJLMXXM_PK,MX.ENTRY_NAME AS XMMC,MX.ENTRY_NAME_PK AS XMMC_PK,M.YWX "
			+ "FROM BO_EU_APMGT_YGM M,WFC_PROCESS WP,BO_EU_APMGT_YGPD MX "
			+ "WHERE M.BINDID = WP.ID AND M.BINDID = MX.BINDID AND WP.CONTROLSTATE = 'end' "
			+ "AND (M.SETTLEMENT_METHOD IS NULL OR M.SETTLEMENT_METHOD <> '冲销') "
			+ "AND M.DOCUMENT_NUMBER IS NOT NULL"
			+ ") T WHERE T.DJBH IS NOT NULL AND NOT EXISTS (SELECT 1 FROM BO_TJ_XJL_ZFTZ Z WHERE Z.DJBH = T.DJBH)";

	public String getDescription() {
		return "将流程已完结的付款数据生成现金流支付台账数据";
	}

	public String getProvider() {
		return "张志东";
	}

	public String getVersion() {
		return "1.0";
	}

	@Override
	public void execute(JobExecutionContext arg0) throws JobExecutionException {
		SdkPlzdGateway gw = new SdkPlzdGateway();
		if (!gw.tryLock(LOCK_KEY, LOCK_TIMEOUT_SECONDS)) {
			LogAPI.getLogger(this.getClass()).warn("现金流支付台账同步任务正在其它节点执行，跳过本次执行");
			return;
		}
		Map<String, List<BO>> groups = new LinkedHashMap<String, List<BO>>();
		Map<String, String> groupBindIds = new HashMap<String, String>();
		Map<String, String> groupDjbhs = new HashMap<String, String>();
		try {
			List<RowMap> lsrmMv = DBSql.getMaps(MV_SQL, new Object[] {});
			if (lsrmMv == null || lsrmMv.isEmpty()) {
				return;
			}

			// 预加载字典，避免逐行 N+1 查询
			Map<String, String> userNames = new HashMap<String, String>();
			List<RowMap> users = DBSql.getMaps("SELECT USERID,USERNAME FROM ORGUSER", new Object[] {});
			if (users != null) {
				for (RowMap rm : users) {
					if (rm != null) {
						putIfAbsent(userNames, rm.getString("USERID"), rm.getString("USERNAME"));
					}
				}
			}
			Map<String, String> zxflByName = new HashMap<String, String>();
			Map<String, RowMap> xjByPk = new HashMap<String, RowMap>();
			List<RowMap> xjList = DBSql.getMaps("SELECT XL_LV3_NM,ZXFL,XL_LV3_PK,XL_LV1_NM,XL_LV2_NM,CBXT FROM BO_TJ_XJLLXM_DA", new Object[] {});
			if (xjList != null) {
				for (RowMap rm : xjList) {
					if (rm != null) {
						putIfAbsent(zxflByName, rm.getString("XL_LV3_NM"), rm.getString("ZXFL"));
						putIfAbsentRow(xjByPk, rm.getString("XL_LV3_PK"), rm);
					}
				}
			}
			Map<String, String> jtByPk = new HashMap<String, String>();
			List<RowMap> jtList = DBSql.getMaps("SELECT UNIFIED_CD,JTNM FROM BO_TJ_TJFRDW_DA", new Object[] {});
			if (jtList != null) {
				for (RowMap rm : jtList) {
					if (rm != null) {
						putIfAbsent(jtByPk, rm.getString("UNIFIED_CD"), rm.getString("JTNM"));
					}
				}
			}
			Map<String, RowMap> xmByPk = new HashMap<String, RowMap>();

			for (RowMap rmMv : lsrmMv) {
				if (rmMv == null) {
					continue;
				}
				String strBindId = rmMv.getString("BINDID");
				String strDjbh = rmMv.getString("DJBH");
				if (ValueUtils.blank(strBindId) || ValueUtils.blank(strDjbh)) {
					continue;
				}
				BO boXjl = new BO();
				// 经办人账号
				String strJbrId = rmMv.getString("JBR");
				boXjl.set("JBR_ID", strJbrId);
				// 经办人
				String strJbr = userNames.get(strJbrId);
				if (strJbr == null && !ValueUtils.blank(strJbrId)) {
					strJbr = OrgUserUtils.findUserName(strJbrId);
					userNames.put(strJbrId, strJbr);
				}
				boXjl.set("JBR", strJbr);
				// 经办人部门
				boXjl.set("JBRBM", rmMv.getString("JBRBM"));
				// 业务线
				boXjl.set("YWX", rmMv.getString("YWX"));

				if (!ValueUtils.blank(rmMv.getString("SKDW"))) {
					// 单据类型
					boXjl.set("DJLX", "对公付款");
					// 合同单号
					boXjl.set("HTBH", rmMv.getString("HTDH"));
					// 收款单位
					boXjl.set("SKDW", rmMv.getString("SKDW"));
				} else {
					boXjl.set("DJLX", "员工借款");
					// 收款员工
					boXjl.set("SKYG", rmMv.getString("SKYG"));
				}
				// 单据日期
				boXjl.set("DJRQ", rmMv.getString("CREATEDATE"));
				// 单据编号
				boXjl.set("DJBH", strDjbh);
				// 结算方式
				boXjl.set("JSFS", rmMv.getString("JSFS"));
				// 事由
				boXjl.set("ZFSY", rmMv.getString("FKSY"));
				// 付款单位
				boXjl.set("FKDW", rmMv.getString("FKDW"));

				// 核算部门三级
				boXjl.set("HSBM_LV3", rmMv.getString("HSBM"));
				// 核算部门二级、一级
				DeptArchiveUtils.fillHsbmLevels(boXjl, rmMv.getString("HSBM_PK"));

				// 付款集团
				boXjl.set("FKJT", jtByPk.get(rmMv.getString("FKDW_PK")));

				// 付款类型
				BigDecimal bdMxje;
				BigDecimal bdFkjehj;
				if ("1".equals(rmMv.getString("FKTYPE"))) {
					boXjl.set("FKLX", "付款");
					bdMxje = AmountUtils.dec(rmMv.get("FKMXJE"));
					bdFkjehj = AmountUtils.dec(rmMv.get("FKJEHJ"));
				} else {
					boXjl.set("FKLX", "还款");
					bdMxje = AmountUtils.dec(rmMv.get("FKMXJE")).multiply(NEG_ONE);
					bdFkjehj = AmountUtils.dec(rmMv.get("FKJEHJ")).multiply(NEG_ONE);
				}
				// 明细金额
				boXjl.set("MXJE", bdMxje);
				// 付款金额合计
				boXjl.set("FKJEHJ", bdFkjehj);
				// 付款日期
				boXjl.set("FKRQ", rmMv.getString("ZFRQ"));

				// 用途
				boXjl.set("FKYT", rmMv.getString("FKYT"));

				// 业务类型三级
				String strYwlx = rmMv.getString("XJLMXXM");
				boXjl.set("YWLX_LV3", strYwlx);
				String zxfl = zxflByName.get(strYwlx);
				// ZXFL="4" 其他专项
				if (ValueUtils.blank(zxfl)) {
					zxfl = "4";
				}
				boXjl.set("ZXFL", zxfl);

				RowMap rmLvYw = xjByPk.get(rmMv.getString("XJLMXXM_PK"));
				if (rmLvYw != null) {
					// 业务类型二级
					boXjl.set("YWLX_LV2", rmLvYw.getString("XL_LV2_NM"));
					// 业务类型一级
					boXjl.set("YWLX_LV1", rmLvYw.getString("XL_LV1_NM"));
					// 成本性态
					boXjl.set("CBXT", rmLvYw.getString("CBXT"));
				}

				// 项目名称三级
				boXjl.set("XMMC_LV3", rmMv.getString("XMMC"));
				String strXmLv3Pk = rmMv.getString("XMMC_PK");
				RowMap rmLvXm = xmByPk.get(strXmLv3Pk);
				if (rmLvXm == null && !xmByPk.containsKey(strXmLv3Pk)) {
					rmLvXm = ValueUtils.blank(strXmLv3Pk) ? null
							: DBSql.getMap("select PRJNM1,PRJNM2 from VIEW_TJ_FYXM_DA where PRJPK=? and rownum=1",
									new Object[] { strXmLv3Pk });
					xmByPk.put(strXmLv3Pk, rmLvXm);
				}
				if (rmLvXm != null) {
					// 项目名称二级
					boXjl.set("XMMC_LV2", rmLvXm.getString("PRJNM2"));
					// 项目名称一级
					boXjl.set("XMMC_LV1", rmLvXm.getString("PRJNM1"));
				}

				String strGroupKey = strBindId + "\u0001" + strDjbh;
				List<BO> grp = groups.get(strGroupKey);
				if (grp == null) {
					grp = new ArrayList<BO>();
					groups.put(strGroupKey, grp);
					groupBindIds.put(strGroupKey, strBindId);
					groupDjbhs.put(strGroupKey, strDjbh);
				}
				grp.add(boXjl);
			}

			if (groups.isEmpty()) {
				return;
			}
			List<List<BO>> groupData = new ArrayList<List<BO>>(groups.size());
			List<String> bindIds = new ArrayList<String>(groups.size());
			List<String> djBhs = new ArrayList<String>(groups.size());
			for (Map.Entry<String, List<BO>> entry : groups.entrySet()) {
				groupData.add(entry.getValue());
				bindIds.add(groupBindIds.get(entry.getKey()));
				djBhs.add(groupDjbhs.get(entry.getKey()));
			}
			try {
				// 同一事务内写入全部台账明细，失败整体回滚
				gw.createStandaloneGroups("BO_TJ_XJL_ZFTZ", groupData, bindIds, "admin");
			} catch (RuntimeException ex) {
				for (int i = 0; i < bindIds.size(); i++) {
					try {
						DBSql.update("DELETE from BO_TJ_XJL_ZFTZ where DJBH=? and BINDID=?",
								new Object[] { djBhs.get(i), bindIds.get(i) });
					} catch (Exception ignore) {
					}
				}
				throw ex;
			}
		} catch (RuntimeException ex) {
			throw new JobExecutionException("生成现金流支付台账失败: " + ex.getMessage(), ex);
		} finally {
			gw.unlock(LOCK_KEY);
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
