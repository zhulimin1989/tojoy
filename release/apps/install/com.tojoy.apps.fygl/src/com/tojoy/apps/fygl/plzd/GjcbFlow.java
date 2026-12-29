package com.tojoy.apps.fygl.plzd;

import java.math.BigDecimal;
import java.util.List;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.database.RowMap;

/**
 * 公积金成本（BO_TJ_GJCB）批量制单。
 */
public class GjcbFlow extends PlzdFlow {

	public GjcbFlow(PlzdGateway gw) {
		super(gw);
	}

	@Override
	protected String processDefId() {
		return PAY_DEF_ID;
	}

	@Override
	protected String mainTable() {
		return "BO_TJ_GJCB";
	}

	@Override
	protected String tzTable() {
		return "BO_TJ_GJCB_TZ";
	}

	@Override
	protected String fieldPrefix() {
		return "GJCB_FLD";
	}

	@Override
	protected int statusFld() {
		return 16;
	}

	@Override
	protected String ygwlTable() {
		return "BO_TJ_GJCB_YGWL";
	}

	@Override
	protected String ygwlTzTable() {
		return "BO_TJ_GJCB_YGWL_TZ";
	}

	@Override
	protected String successMessage() {
		return "公积金报销批量制单成功";
	}

	@Override
	protected void checkOrg(String uid, String dept) {
		checkOrgByDept(uid, dept, mainTable(), "GJCB_FLD1", "GJCB_FLD16");
	}

	@Override
	protected List<RowMap> loadRows(String uid) {
		String sql = "select BINDID,CREATEUSER,GJCB_FLD1,GJCB_FLD2,GJCB_FLD3,GJCB_FLD4,GJCB_FLD5,"
				+ "GJCB_FLD7,GJCB_FLD8,GJCB_FLD9,GJCB_FLD10,GJCB_FLD11,GJCB_FLD12,GJCB_FLD13,GJCB_FLD14,GJCB_FLD15,GJCB_FLD16,GJCB_FLD17,GJCB_FLD18,GJCB_FLD19 "
				+ "from BO_TJ_GJCB where GJCB_FLD16=0 and CREATEUSER=? ORDER BY GJCB_FLD1";
		return gw.queryMaps(sql, uid);
	}

	@Override
	protected void validateBeforeStart(String uid, List<RowMap> rows) {
		checkYgwlRequired(uid, rows, 10);
	}

	@Override
	protected int[] dupKeyFlds() {
		// 法人单位/中心/二级部门/所属月份/兼任身份部门/所属年度/缴纳年度
		return new int[] { 1, 2, 3, 5, 17, 18, 19 };
	}

	@Override
	protected int[] dupNumericFlds() {
		return new int[] { 5, 18, 19 };
	}

	@Override
	protected int[] dupContentFlds() {
		return new int[] { 7, 8, 9, 10, 11, 12 };
	}

	@Override
	protected void accumulate(RowMap row, GroupState st) {
		BigDecimal qy = dec(row, fld(8));
		if (qy.signum() > 0) {
			String accDept = row.getString(fld(3));
			st.rowBxs.add(newBx("住房公积金", "LC3212", DEFAULT_XMMC, DEFAULT_XMMC_PK, qy, accDept, accDeptPk(st.frdw, accDept)));
			st.bxjehj = st.bxjehj.add(qy);
		}
		st.add("gjgr", dec(row, fld(9)));
		st.add("qtys", dec(row, fld(10)));
		st.add("hj", dec(row, fld(11)));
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

		BigDecimal gjgr = st.num("gjgr");
		BigDecimal qtys = st.num("qtys");
		BigDecimal hj = st.num("hj");

		boolean needGroupRoot = gjgr.signum() > 0 || qtys.signum() > 0;
		RowMap groupRoot = needGroupRoot ? groupRootByFrdw(st.frdw) : null;
		String hsbmName = groupRoot == null ? null : groupRoot.getString("DEPARTMENTNAME");
		String hsbmPk = groupRoot == null ? null : groupRoot.getString("ID");

		if (gjgr.signum() > 0) {
			pg.bxs.add(newBx("职工薪酬代扣代缴-个人公积金", "SZ0414", DEFAULT_XMMC, DEFAULT_XMMC_PK, gjgr, hsbmName, hsbmPk));
			bx = bx.add(gjgr);
		}
		// 员工往来金额取其他应收（GJCB_FLD10），原代码误用公积金个人金额
		if (qtys.signum() > 0) {
			pg.bxs.add(newBx("员工往来", "LC040514", DEFAULT_XMMC, DEFAULT_XMMC_PK, qtys, hsbmName, hsbmPk));
			bx = bx.add(qtys);
			pg.ygwls.addAll(loadYgwlItems(uid, st, BigDecimal.ONE, pg.ygwlBindIds));
		}
		if (hj.signum() > 0) {
			pg.fks.add(newFk("缴纳住房公积金", "住房公积金", "LC3212", "YT-LC3212-01", hj));
			fk = fk.add(hj);
		}

		BO main = new BO();
		String createUser = first.getString("CREATEUSER");
		main.set("JBR", createUser);
		main.set("JBRBM", jbrbm(createUser));
		main.set("JSFS", first.getString(fld(13)));
		main.set("DJBH", gw.nextDjb());
		String skdw = first.getString(fld(14));
		main.set("SKDW", skdw);
		RowMap gys = supplier(skdw);
		main.set("SKDW_PK", gys.getString("UNIFIED_CD"));
		main.set("SKYGZH", gys.getString("GYSACCTNO"));
		if ("公积金扣款专户".equals(skdw)) {
			main.set("SKDWZH", "GJJKKZH");
		}
		main.set("FKDW", st.frdw);
		main.set("FKDW_PK", fkdwPk(st.frdw));
		main.set("FKTYPE", "1");
		main.set("YFTYPE", "1");
		main.set("FKSY", "住房公积金");
		main.set("FKJEHJ", checkAmountRange(fk, "FKJEHJ"));
		main.set("BXJEHJ", checkAmountRange(bx, "BXJEHJ"));
		pg.main = main;
		pg.title = "公积金报销批量制单-" + st.frdw;
		pg.jzbmId = jzbmId(first.getString(fld(17)), uid);
		pg.zbBindIds.addAll(rowBindIds(st));
		return pg;
	}
}
