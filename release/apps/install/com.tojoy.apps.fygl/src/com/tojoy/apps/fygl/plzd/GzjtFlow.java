package com.tojoy.apps.fygl.plzd;

import java.math.BigDecimal;
import java.util.List;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.database.RowMap;

/**
 * 工资计提（BO_TJ_GZJT）批量制单。仅生成报销明细，无付款明细。
 */
public class GzjtFlow extends PlzdFlow {

	public GzjtFlow(PlzdGateway gw) {
		super(gw);
	}

	@Override
	protected String processDefId() {
		return PAY_DEF_ID;
	}

	@Override
	protected String mainTable() {
		return "BO_TJ_GZJT";
	}

	@Override
	protected String tzTable() {
		return "BO_TJ_GZJT_TZ";
	}

	@Override
	protected String fieldPrefix() {
		return "GZJT_FLD";
	}

	@Override
	protected int[] dupKeyFlds() {
		// 法人单位/中心/二级部门/所属月份/兼任身份部门
		return new int[] { 1, 2, 3, 5, 20 };
	}

	@Override
	protected int[] dupNumericFlds() {
		return new int[] { 5 };
	}

	@Override
	protected int[] dupContentFlds() {
		return new int[] { 6, 7, 8, 9, 10, 11, 12, 13, 14, 15 };
	}

	@Override
	protected int statusFld() {
		return 19;
	}

	@Override
	protected String successMessage() {
		return "工资计提批量制单成功";
	}

	@Override
	protected List<RowMap> loadRows(String uid) {
		String sql = "select BINDID,CREATEUSER,GZJT_FLD1,GZJT_FLD2,GZJT_FLD3,GZJT_FLD4,GZJT_FLD5,"
				+ "GZJT_FLD6,GZJT_FLD7,GZJT_FLD8,GZJT_FLD9,GZJT_FLD10,GZJT_FLD11,GZJT_FLD12,GZJT_FLD13,GZJT_FLD14,GZJT_FLD15,GZJT_FLD16,GZJT_FLD17,GZJT_FLD19,GZJT_FLD20 "
				+ "from BO_TJ_GZJT where GZJT_FLD19=0 and CREATEUSER=? ORDER BY GZJT_FLD1";
		return gw.queryMaps(sql, uid);
	}

	@Override
	protected void accumulate(RowMap row, GroupState st) {
		String accDept = row.getString(fld(3));
		String accPk = null;
		boolean accResolved = false;
		int[] flds = { 9, 10, 11, 12, 13, 14 };
		String[] names = { "工资", "养老保险", "失业保险", "工伤保险", "医疗保险", "住房公积金" };
		String[] pks = { "LC3201", "LC3206", "LC3208", "LC3209", "LC3207", "LC3212" };
		for (int i = 0; i < flds.length; i++) {
			BigDecimal amount = dec(row, fld(flds[i]));
			if (amount.signum() > 0) {
				if (!accResolved) {
					accPk = accDeptPk(st.frdw, accDept);
					accResolved = true;
				}
				st.rowBxs.add(newBx(names[i], pks[i], DEFAULT_XMMC, DEFAULT_XMMC_PK, amount, accDept, accPk));
				st.bxjehj = st.bxjehj.add(amount);
			}
		}
	}

	@Override
	protected PreparedGroup prepare(String uid, GroupState st) {
		PreparedGroup pg = new PreparedGroup();
		pg.frdw = st.frdw;
		pg.ssyf = st.ssyf;
		pg.defId = processDefId();
		RowMap first = st.firstRow;
		pg.bxs.addAll(st.rowBxs);

		BO main = new BO();
		String createUser = first.getString("CREATEUSER");
		main.set("JBR", createUser);
		main.set("JBRBM", jbrbm(createUser));
		main.set("JSFS", first.getString(fld(16)));
		main.set("DJBH", gw.nextDjb());
		String skdw = first.getString(fld(17));
		main.set("SKDW", skdw);
		RowMap gys = supplier(skdw);
		main.set("SKDW_PK", gys.getString("UNIFIED_CD"));
		main.set("SKYGZH", gys.getString("GYSACCTNO"));
		main.set("FKDW", st.frdw);
		main.set("FKDW_PK", fkdwPk(st.frdw));
		RowMap groupRoot = groupRootByFrdw(st.frdw);
		main.set("HSBM", groupRoot.getString("DEPARTMENTNAME"));
		main.set("HSBM_PK", groupRoot.getString("ID"));
		main.set("YFTYPE", "1");
		main.set("FKSY", "工资");
		main.set("BXJEHJ", checkAmountRange(st.bxjehj, "BXJEHJ"));
		pg.main = main;
		pg.title = "工资计提批量制单" + st.frdw;
		// 兼职部门路径按每个法人单位分组取首行
		pg.jzbmId = jzbmId(first.getString(fld(20)), uid);
		pg.zbBindIds.addAll(rowBindIds(st));
		return pg;
	}
}
