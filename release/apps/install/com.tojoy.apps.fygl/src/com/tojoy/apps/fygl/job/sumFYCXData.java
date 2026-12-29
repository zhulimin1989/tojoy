package com.tojoy.apps.fygl.job;

import java.math.BigDecimal;
import java.sql.Connection;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;
import com.tojoy.apps.fygl.plzd.ZftzService;
import com.tojoy.apps.fygl.util.AmountUtils;
import com.tojoy.apps.fygl.util.ValueUtils;

public class sumFYCXData implements IJob {
	public String getDescription() {
		return "费用查询";
	}

	public String getProvider() {
		return "梁雪冬";
	}

	public String getVersion() {
		return "1.0";
	}

	private static BigDecimal decOrNull(Object value) {
		if (value == null) {
			return null;
		}
		try {
			return AmountUtils.dec(value);
		} catch (Exception ex) {
			return BigDecimal.ZERO;
		}
	}

	@Override
	public void execute(JobExecutionContext arg0) throws JobExecutionException {
		java.sql.Timestamp[] win = ZftzService.fytzhWindow(Calendar.getInstance());
		java.sql.Timestamp tsFiscalStart = win[0];
		java.sql.Timestamp tsMonthStart = win[1];
		java.sql.Timestamp tsMonthEnd = win[2];

		// 单次分组查询同时计算本月累计与财年累计，按付款集团分组避免不同集团被合并或覆盖
		String strMvSql = "SELECT YWLX_LV1,YWLX_LV2,YWLX_LV3,FKJT,"
				+ "SUM(CASE WHEN FKRQ >= ? AND FKRQ < ? THEN MXJE END) AS JSJE,"
				+ "SUM(CASE WHEN FKRQ >= ? AND FKRQ < ? THEN MXJE END) AS ADDUP "
				+ "FROM BO_TJ_XJL_ZFTZ GROUP BY YWLX_LV1,YWLX_LV2,YWLX_LV3,FKJT";
		List<RowMap> lsrmMv = DBSql.getMaps(strMvSql, new Object[]{tsMonthStart, tsMonthEnd, tsFiscalStart, tsMonthEnd});
		List<BO> lsFycx = new ArrayList<BO>();
		if (lsrmMv != null && !lsrmMv.isEmpty()) {
			Map<String, String> zxflCache = new HashMap<String, String>();
			for (RowMap rmMv : lsrmMv) {
				if (rmMv == null) {
					continue;
				}
				//业务类型一级
				String FTYWLX = rmMv.getString("YWLX_LV1");
				//业务类型二级
				String FTYWLX1 = rmMv.getString("YWLX_LV2");
				//业务类型三级
				String FTYWLX2 = rmMv.getString("YWLX_LV3");
				//付款集团
				String FKJT = rmMv.getString("FKJT");
				String ZXFL = zxflCache.get(FTYWLX2);
				if (ZXFL == null) {
					ZXFL = DBSql.getString("SELECT ZXFL from BO_TJ_XJLLXM_DA where XL_LV3_NM=? and rownum=1",
							new Object[]{FTYWLX2});
					if (ValueUtils.blank(ZXFL)) {
						ZXFL = "4";
					}
					zxflCache.put(FTYWLX2, ZXFL);
				}
				BO boXjl = new BO();
				boXjl.set("FTYWLX", FTYWLX);
				boXjl.set("FTYWLX1", FTYWLX1);
				boXjl.set("FTYWLX2", FTYWLX2);
				boXjl.set("JSJE", decOrNull(rmMv.get("JSJE")));
				boXjl.set("ADDUP", decOrNull(rmMv.get("ADDUP")));
				boXjl.set("FKJT", FKJT);
				boXjl.set("ZXFL", ZXFL);
				lsFycx.add(boXjl);
			}
		}

		// 清空与重建放在同一事务中，避免中途失败导致费用查询台账为空或残留半成品
		Connection conn = null;
		boolean oldAutoCommit = true;
		try {
			conn = DBSql.open();
			oldAutoCommit = conn.getAutoCommit();
			conn.setAutoCommit(false);
			DBSql.update(conn, "DELETE from BO_TJ_FYCX");
			for (BO boXjl : lsFycx) {
				SDK.getBOAPI().create("BO_TJ_FYCX", boXjl, "", "admin", conn);
			}
			conn.commit();
		} catch (Exception ex) {
			if (conn != null) {
				try {
					conn.rollback();
				} catch (Exception ignore) {
				}
			}
			throw new JobExecutionException("汇总费用查询台账失败: " + ex.getMessage(), ex);
		} finally {
			if (conn != null) {
				try {
					conn.setAutoCommit(oldAutoCommit);
				} catch (Exception ignore) {
				}
				try {
					DBSql.close(conn);
				} catch (Exception ignore) {
				}
			}
		}
	}

}
