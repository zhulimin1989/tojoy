package com.tojoy.apps.fygl.plzd;

import java.math.BigDecimal;
import java.util.List;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.database.RowMap;

/**
 * 社保成本（BO_TJ_SBCB）批量制单。
 */
public class SbcbFlow extends PlzdFlow {

	public SbcbFlow(PlzdGateway gw) {
		super(gw);
	}

	@Override
	protected String processDefId() {
		return PAY_DEF_ID;
	}

	@Override
	protected String mainTable() {
		return "BO_TJ_SBCB";
	}

	@Override
	protected String tzTable() {
		return "BO_TJ_SBCB_TZ";
	}

	@Override
	protected String fieldPrefix() {
		return "SBCB_FLD";
	}

	@Override
	protected int statusFld() {
		return 25;
	}

	@Override
	protected String ygwlTable() {
		return "BO_TJ_SBCB_YGWL";
	}

	@Override
	protected String ygwlTzTable() {
		return "BO_TJ_SBCB_YGWL_TZ";
	}

	@Override
	protected String successMessage() {
		return "社保报销批量制单成功";
	}

	@Override
	protected void checkOrg(String uid, String dept) {
		checkOrgByDept(uid, dept, mainTable(), "SBCB_FLD1", "SBCB_FLD25");
	}

	@Override
	protected List<RowMap> loadRows(String uid) {
		String sql = "select BINDID,CREATEUSER,SBCB_FLD1,SBCB_FLD2,SBCB_FLD3,SBCB_FLD4,SBCB_FLD5,"
				+ "SBCB_FLD7,SBCB_FLD8,SBCB_FLD9,SBCB_FLD10,SBCB_FLD11,SBCB_FLD12,SBCB_FLD13,SBCB_FLD14,SBCB_FLD15,SBCB_FLD16,SBCB_FLD17,"
				+ "SBCB_FLD18,SBCB_FLD19,SBCB_FLD20,SBCB_FLD21,SBCB_FLD22,SBCB_FLD23,SBCB_FLD24,SBCB_FLD25,SBCB_FLD26,SBCB_FLD27,SBCB_FLD28 "
				+ "from BO_TJ_SBCB where SBCB_FLD25=0 and CREATEUSER=? ORDER BY SBCB_FLD1";
		return gw.queryMaps(sql, uid);
	}

	@Override
	protected void validateBeforeStart(String uid, List<RowMap> rows) {
		checkYgwlRequired(uid, rows, 17);
	}

	@Override
	protected int[] dupKeyFlds() {
		// 法人单位/中心/二级部门/所属月份/兼任身份部门/所属年度/缴纳年度
		return new int[] { 1, 2, 3, 5, 26, 27, 28 };
	}

	@Override
	protected int[] dupNumericFlds() {
		return new int[] { 5, 27, 28 };
	}

	@Override
	protected int[] dupContentFlds() {
		return new int[] { 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21 };
	}

	@Override
	protected void accumulate(RowMap row, GroupState st) {
		String frdw = st.frdw;
		String accDept = row.getString(fld(3));
		String accPk = null;
		boolean accResolved = false;

		// 单位部分逐行生成报销明细
		int[] unitFlds = { 8, 10, 12, 13, 15 };
		String[] unitNames = { "养老保险", "失业保险", "工伤保险", "医疗保险", "其他社保" };
		String[] unitPks = { "LC3206", "LC3208", "LC3209", "LC3207", "LC3211" };
		for (int i = 0; i < unitFlds.length; i++) {
			BigDecimal amount = dec(row, fld(unitFlds[i]));
			if (amount.signum() > 0) {
				if (!accResolved) {
					accPk = accDeptPk(frdw, accDept);
					accResolved = true;
				}
				st.rowBxs.add(newBx(unitNames[i], unitPks[i], DEFAULT_XMMC, DEFAULT_XMMC_PK, amount, accDept, accPk));
				st.bxjehj = st.bxjehj.add(amount);
			}
		}

		st.add("ylgr", dec(row, fld(9)));
		st.add("sygr", dec(row, fld(11)));
		st.add("mtgr", dec(row, fld(14)));
		st.add("qtgr", dec(row, fld(16)));
		st.add("qtys", dec(row, fld(17)));
		st.add("yldw", dec(row, fld(8)));
		st.add("sydw", dec(row, fld(10)));
		st.add("gsdw", dec(row, fld(12)));
		st.add("mtdw", dec(row, fld(13)));
		st.add("qtdw", dec(row, fld(15)));
	}

	@Override
	protected PreparedGroup prepare(String uid, GroupState st) {
		PreparedGroup pg = new PreparedGroup();
		pg.frdw = st.frdw;
		pg.ssyf = st.ssyf;
		pg.defId = processDefId();
		RowMap first = st.firstRow;
		pg.bxs.addAll(st.rowBxs);
		BigDecimal bx = st.bxjehj;
		BigDecimal fk = st.fkjehj;

		BigDecimal ylgr = st.num("ylgr");
		BigDecimal sygr = st.num("sygr");
		BigDecimal mtgr = st.num("mtgr");
		BigDecimal qtgr = st.num("qtgr");
		BigDecimal qtys = st.num("qtys");

		boolean needGroupRoot = ylgr.signum() > 0 || sygr.signum() > 0 || mtgr.signum() > 0 || qtgr.signum() > 0 || qtys.signum() > 0;
		RowMap groupRoot = needGroupRoot ? groupRootByFrdw(st.frdw) : null;
		String hsbmName = groupRoot == null ? null : groupRoot.getString("DEPARTMENTNAME");
		String hsbmPk = groupRoot == null ? null : groupRoot.getString("ID");

		if (ylgr.signum() > 0) {
			pg.bxs.add(newBx("职工薪酬代扣代缴-个人养老保险", "SZ0410", DEFAULT_XMMC, DEFAULT_XMMC_PK, ylgr, hsbmName, hsbmPk));
			bx = bx.add(ylgr);
		}
		if (sygr.signum() > 0) {
			pg.bxs.add(newBx("职工薪酬代扣代缴-个人失业保险", "SZ0412", DEFAULT_XMMC, DEFAULT_XMMC_PK, sygr, hsbmName, hsbmPk));
			bx = bx.add(sygr);
		}
		if (mtgr.signum() > 0) {
			pg.bxs.add(newBx("职工薪酬代扣代缴-个人医疗保险", "SZ0411", DEFAULT_XMMC, DEFAULT_XMMC_PK, mtgr, hsbmName, hsbmPk));
			bx = bx.add(mtgr);
		}
		if (qtgr.signum() > 0) {
			pg.bxs.add(newBx("职工薪酬代扣代缴-个人其他社保", "SZ0413", DEFAULT_XMMC, DEFAULT_XMMC_PK, qtgr, hsbmName, hsbmPk));
			bx = bx.add(qtgr);
		}
		if (qtys.signum() > 0) {
			pg.bxs.add(newBx("员工往来", "LC040514", DEFAULT_XMMC, DEFAULT_XMMC_PK, qtys, hsbmName, hsbmPk));
			bx = bx.add(qtys);
			pg.ygwls.addAll(loadYgwlItems(uid, st, BigDecimal.ONE, pg.ygwlBindIds));
		}

		BigDecimal yldw = st.num("yldw");
		BigDecimal sydw = st.num("sydw");
		BigDecimal gsdw = st.num("gsdw");
		BigDecimal mtdw = st.num("mtdw");
		BigDecimal qtdw = st.num("qtdw");
		BigDecimal yl = ylgr.add(yldw);
		BigDecimal sy = sygr.add(sydw);
		BigDecimal mt = mtgr.add(mtdw);
		BigDecimal qt = qtgr.add(qtdw);
		if (yl.signum() > 0) {
			pg.fks.add(newFk("缴纳养老保险", "养老保险", "LC3206", "YT-LC3206-01", yl));
			fk = fk.add(yl);
		}
		if (sy.signum() > 0) {
			pg.fks.add(newFk("缴纳失业保险", "失业保险", "LC3208", "YT-LC3208-01", sy));
			fk = fk.add(sy);
		}
		if (gsdw.signum() > 0) {
			pg.fks.add(newFk("缴纳工伤保险", "工伤保险", "LC3209", "YT-LC3209-01", gsdw));
			fk = fk.add(gsdw);
		}
		if (mt.signum() > 0) {
			pg.fks.add(newFk("缴纳医疗保险", "医疗保险", "LC3207", "YT-LC3207-01", mt));
			fk = fk.add(mt);
		}
		if (qt.signum() > 0) {
			pg.fks.add(newFk("缴纳社保其他保险费用", "其他社保", "LC3211", "YT-LC040517-01", qt));
			fk = fk.add(qt);
		}

		BO main = new BO();
		String createUser = first.getString("CREATEUSER");
		main.set("JBR", createUser);
		main.set("JBRBM", jbrbm(createUser));
		main.set("JSFS", first.getString(fld(22)));
		main.set("HTDH", first.getString(fld(24)));
		main.set("DJBH", gw.nextDjb());
		String skdw = first.getString(fld(23));
		main.set("SKDW", skdw);
		RowMap gys = supplier(skdw);
		main.set("SKDW_PK", gys.getString("UNIFIED_CD"));
		main.set("SKYGZH", gys.getString("GYSACCTNO"));
		if ("社保扣款专户".equals(skdw)) {
			main.set("SKDWZH", "SBKKZH");
		}
		main.set("FKDW", st.frdw);
		main.set("FKDW_PK", fkdwPk(st.frdw));
		main.set("FKTYPE", "1");
		main.set("YFTYPE", "1");
		main.set("FKSY", "保险费");
		main.set("FKJEHJ", checkAmountRange(fk, "FKJEHJ"));
		main.set("BXJEHJ", checkAmountRange(bx, "BXJEHJ"));
		pg.main = main;
		pg.title = "社保报销批量制单-" + st.frdw;
		pg.jzbmId = jzbmId(first.getString(fld(26)), uid);
		pg.zbBindIds.addAll(rowBindIds(st));
		return pg;
	}
}
