package com.tojoy.apps.fygl.plzd;

import java.math.BigDecimal;
import java.util.List;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.exception.BPMNError;

/**
 * 人力成本核算批量制单（rlcbHsPlzd），按 zdType 区分：
 * 1-工资成本(GZCB) 2-社保成本(SBCB) 3-公积金成本(GJCB) 4-工资计提(GZJT)。
 *
 * 与费用类制单的差异：明细行不带核算部门(ACCOUNT_DEPARTMENT)，项目名称取项目字典；
 * 主表带核算部门 HSBM/HSBM_PK、收款账户映射支持三个专户。
 */
public class RlcbFlow extends PlzdFlow {

	private final String zdType;

	public RlcbFlow(PlzdGateway gw, String zdType) {
		super(gw);
		this.zdType = zdType;
	}

	private int type() {
		if ("1".equals(zdType)) {
			return 1;
		}
		if ("2".equals(zdType)) {
			return 2;
		}
		if ("3".equals(zdType)) {
			return 3;
		}
		if ("4".equals(zdType)) {
			return 4;
		}
		throw new BPMNError("fygl", "人力成本核算制单类型[" + zdType + "]不支持");
	}

	@Override
	protected String processDefId() {
		return PAY_DEF_ID;
	}

	@Override
	protected String mainTable() {
		switch (type()) {
		case 1:
			return "BO_TJ_GZCB";
		case 2:
			return "BO_TJ_SBCB";
		case 3:
			return "BO_TJ_GJCB";
		default:
			return "BO_TJ_GZJT";
		}
	}

	@Override
	protected String tzTable() {
		return mainTable() + "_TZ";
	}

	@Override
	protected String fieldPrefix() {
		switch (type()) {
		case 1:
			return "GZCB_FLD";
		case 2:
			return "SBCB_FLD";
		case 3:
			return "GJCB_FLD";
		default:
			return "GZJT_FLD";
		}
	}

	@Override
	protected int statusFld() {
		switch (type()) {
		case 1:
			return 24;
		case 2:
			return 25;
		case 3:
			return 16;
		default:
			return 19;
		}
	}

	@Override
	protected String ygwlTable() {
		switch (type()) {
		case 1:
			return "BO_TJ_GZCB_YGWL";
		case 2:
			return "BO_TJ_SBCB_YGWL";
		case 3:
			return "BO_TJ_GJCB_YGWL";
		default:
			return null;
		}
	}

	@Override
	protected String ygwlTzTable() {
		String t = ygwlTable();
		return t == null ? null : t + "_TZ";
	}

	@Override
	protected String successMessage() {
		return "人力成本核算批量制单处理成功";
	}

	@Override
	protected void checkOrg(String uid, String dept) {
		type(); // 先校验 zdType 合法性
		String table = mainTable();
		String fld1 = fld(1);
		String status = fld(statusFld());
		String cond = "";
		String ts = "";
		if (!blank(dept)) {
			if (dept.indexOf("企服总部") > -1 || dept.indexOf("平台集团") > -1 || dept.indexOf("网科集团") > -1) {
				cond = "and " + fld1 + " in (select DEPARTMENTNAME from BO_TJ_TJFRDW_DA where JTNM <>'企服总部' and JTNM <>'平台集团' and JTNM <>'网科集团' and JTNM <>'开发集团' and JTNM <>'孵化集团')";
				ts = "为非上市法人单位";
			} else {
				cond = "and " + fld1 + " in (select DEPARTMENTNAME from BO_TJ_TJFRDW_DA where JTNM ='企服总部' or JTNM ='平台集团' or JTNM ='网科集团' or JTNM ='开发集团' or JTNM ='孵化集团')";
				ts = "为上市法人单位";
			}
		}
		String sql0 = "select " + fld1 + " from " + table + " where " + status + "=0 and CREATEUSER='" + esc(uid) + "' ";
		String frdw = gw.sqlSet(sql0 + cond);
		if (!blank(frdw)) {
			// 主数据可能存在重复行，sqlSet 会以 | 拼接相同法人单位，提示前去重；不删除待制单数据(修复原代码误删 BO_TJ_GZCB)
			java.util.LinkedHashSet<String> distinct = new java.util.LinkedHashSet<String>();
			for (String p : frdw.split("\\|")) {
				if (!blank(p)) {
					distinct.add(p.trim());
				}
			}
			StringBuilder names = new StringBuilder();
			for (String p : distinct) {
				if (names.length() > 0) {
					names.append(",");
				}
				names.append(p);
			}
			String tail = blank(ts) ? " " : " " + ts;
			throw new BPMNError("fygl", "法人单位为：" + names + tail + "请删除后再次制单！！！！");
		}
	}

	@Override
	protected List<RowMap> loadRows(String uid) {
		String sql;
		switch (type()) {
		case 1:
			sql = "select BINDID,CREATEUSER,GZCB_FLD1,GZCB_FLD2,GZCB_FLD3,GZCB_FLD4,GZCB_FLD5,"
					+ "GZCB_FLD7,GZCB_FLD8,GZCB_FLD9,GZCB_FLD10,GZCB_FLD11,GZCB_FLD12,GZCB_FLD13,GZCB_FLD14,GZCB_FLD15,GZCB_FLD16,GZCB_FLD17,GZCB_FLD18,GZCB_FLD19,"
					+ "GZCB_FLD20,GZCB_FLD21,GZCB_FLD22,GZCB_FLD24,GZCB_FLD25,GZCB_FLD26,GZCB_FLD27,GZCB_FLD28,GZCB_FLD29 "
					+ "from BO_TJ_GZCB where GZCB_FLD24=0 and CREATEUSER=? ORDER BY GZCB_FLD1";
			break;
		case 2:
			sql = "select BINDID,CREATEUSER,SBCB_FLD1,SBCB_FLD2,SBCB_FLD3,SBCB_FLD4,SBCB_FLD5,"
					+ "SBCB_FLD7,SBCB_FLD8,SBCB_FLD9,SBCB_FLD10,SBCB_FLD11,SBCB_FLD12,SBCB_FLD13,SBCB_FLD14,SBCB_FLD15,SBCB_FLD16,SBCB_FLD17,"
					+ "SBCB_FLD18,SBCB_FLD19,SBCB_FLD20,SBCB_FLD21,SBCB_FLD22,SBCB_FLD23,SBCB_FLD25,SBCB_FLD26,SBCB_FLD27,SBCB_FLD28 "
					+ "from BO_TJ_SBCB where SBCB_FLD25=0 and CREATEUSER=? ORDER BY SBCB_FLD1";
			break;
		case 3:
			sql = "select BINDID,CREATEUSER,GJCB_FLD1,GJCB_FLD2,GJCB_FLD3,GJCB_FLD4,GJCB_FLD5,"
					+ "GJCB_FLD7,GJCB_FLD8,GJCB_FLD9,GJCB_FLD10,GJCB_FLD11,GJCB_FLD12,GJCB_FLD13,GJCB_FLD14,GJCB_FLD16,GJCB_FLD17,GJCB_FLD18,GJCB_FLD19 "
					+ "from BO_TJ_GJCB where GJCB_FLD16=0 and CREATEUSER=? ORDER BY GJCB_FLD1";
			break;
		default:
			sql = "select BINDID,CREATEUSER,GZJT_FLD1,GZJT_FLD2,GZJT_FLD3,GZJT_FLD4,GZJT_FLD5,"
					+ "GZJT_FLD6,GZJT_FLD7,GZJT_FLD8,GZJT_FLD9,GZJT_FLD10,GZJT_FLD11,GZJT_FLD12,GZJT_FLD13,GZJT_FLD14,GZJT_FLD15,GZJT_FLD16,GZJT_FLD17,GZJT_FLD19,GZJT_FLD20 "
					+ "from BO_TJ_GZJT where GZJT_FLD19=0 and CREATEUSER=? ORDER BY GZJT_FLD1";
			break;
		}
		return gw.queryMaps(sql, uid);
	}

	@Override
	protected void validateBeforeStart(String uid, List<RowMap> rows) {
		switch (type()) {
		case 1:
			checkYgwlCompare(uid, rows, 19);
			break;
		case 2:
			checkYgwlRequired(uid, rows, 17);
			break;
		case 3:
			checkYgwlRequired(uid, rows, 10);
			break;
		default:
			break;
		}
	}

	@Override
	protected int[] dupKeyFlds() {
		switch (type()) {
		case 1:
			return new int[] { 1, 2, 3, 5, 26, 27, 28, 29 };
		case 2:
			return new int[] { 1, 2, 3, 5, 26, 27, 28 };
		case 3:
			return new int[] { 1, 2, 3, 5, 17, 18, 19 };
		default:
			return new int[] { 1, 2, 3, 5, 20 };
		}
	}

	@Override
	protected int[] dupNumericFlds() {
		switch (type()) {
		case 1:
			return new int[] { 5, 26, 29 };
		case 2:
			return new int[] { 5, 27, 28 };
		case 3:
			return new int[] { 5, 18, 19 };
		default:
			return new int[] { 5 };
		}
	}

	@Override
	protected int[] dupContentFlds() {
		switch (type()) {
		case 1:
			return new int[] { 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 25 };
		case 2:
			return new int[] { 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21 };
		case 3:
			return new int[] { 7, 8, 9, 10, 11, 12 };
		default:
			return new int[] { 6, 7, 8, 9, 10, 11, 12, 13, 14, 15 };
		}
	}

	/** 按项目字典生成带项目名称的报销明细行（人力成本核算制单不带核算部门） */
	private void addXmmBx(GroupState st, RowMap row, String name, String pk, BigDecimal amount) {
		RowMap xm = xmm(row.getString(fld(4)), row.getString(fld(2)), row.getString(fld(3)));
		st.rowBxs.add(newBx(name, pk, xm.getString("XM_LV3_NM"), xm.getString("XM_LV3_PK"), amount, null, null));
		st.bxjehj = st.bxjehj.add(amount);
	}

	@Override
	protected void accumulate(RowMap row, GroupState st) {
		switch (type()) {
		case 1: {
			if (!blank(row.getString(fld(9)))) {
				BigDecimal amount = dec(row, fld(9));
				if (amount.signum() > 0) {
					addXmmBx(st, row, "工资", "LC3201", amount);
				}
			}
			st.add("db", dec(row, fld(10)));
			st.add("yl", dec(row, fld(11)));
			st.add("sy", dec(row, fld(12)));
			st.add("qt", dec(row, fld(13)));
			st.add("gjj", dec(row, fld(14)));
			st.add("sds", dec(row, fld(17)));
			st.add("ygwl", dec(row, fld(19)));
			if (!blank(row.getString(fld(20)))) {
				st.add("sf", dec(row, fld(20)));
			}
			break;
		}
		case 2: {
			int[] flds = { 8, 10, 12, 13, 15 };
			String[] names = { "养老保险", "失业保险", "工伤保险", "医疗保险", "其他社保" };
			String[] pks = { "LC3206", "LC3208", "LC3209", "LC3207", "LC3211" };
			for (int i = 0; i < flds.length; i++) {
				BigDecimal amount = dec(row, fld(flds[i]));
				if (amount.signum() > 0) {
					addXmmBx(st, row, names[i], pks[i], amount);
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
			break;
		}
		case 3: {
			BigDecimal qy = dec(row, fld(8));
			if (qy.signum() > 0) {
				addXmmBx(st, row, "住房公积金", "LC3212", qy);
			}
			st.add("gjgr", dec(row, fld(9)));
			st.add("qtys", dec(row, fld(10)));
			st.add("hj", dec(row, fld(11)));
			break;
		}
		default: {
			int[] flds = { 9, 10, 11, 12, 13, 14 };
			String[] names = { "工资", "养老保险", "失业保险", "工伤保险", "医疗保险", "住房公积金" };
			String[] pks = { "LC3201", "LC3206", "LC3208", "LC3209", "LC3207", "LC3212" };
			for (int i = 0; i < flds.length; i++) {
				BigDecimal amount = dec(row, fld(flds[i]));
				if (amount.signum() > 0) {
					addXmmBx(st, row, names[i], pks[i], amount);
				}
			}
			break;
		}
		}
	}

	/** 主表公共尾部：付款单位、核算部门、摘要、金额合计 */
	private void fillMainTail(GroupState st, BO main, boolean hasFkType, BigDecimal fk, BigDecimal bx) {
		main.set("FKDW", st.frdw);
		String fkdwPk = fkdwPk(st.frdw);
		main.set("FKDW_PK", fkdwPk);
		if (hasFkType) {
			main.set("FKTYPE", "1");
		}
		main.set("YFTYPE", "1");
		RowMap hz = groupRootByFrdw(st.frdw);
		main.set("HSBM", hz.getString("DEPARTMENTNAME"));
		main.set("HSBM_PK", hz.getString("ID"));
		if (hasFkType) {
			main.set("FKJEHJ", checkAmountRange(fk, "FKJEHJ"));
		}
		main.set("BXJEHJ", checkAmountRange(bx, "BXJEHJ"));
	}

	private void fillSkdw(GroupState st, BO main, String skdw) {
		main.set("SKDW", skdw);
		RowMap gys = supplier(skdw);
		main.set("SKDW_PK", gys.getString("UNIFIED_CD"));
		main.set("SKYGZH", gys.getString("GYSACCTNO"));
		if ("工资奖金代发户".equals(skdw)) {
			main.set("SKDWZH", "GZJJDFH");
		} else if ("社保扣款专户".equals(skdw)) {
			main.set("SKDWZH", "SBKKZH");
		} else if ("公积金扣款专户".equals(skdw)) {
			main.set("SKDWZH", "GJJKKZH");
		}
	}

	private BO mainHead(GroupState st, int jsfsFld) {
		RowMap first = st.firstRow;
		BO main = new BO();
		String createUser = first.getString("CREATEUSER");
		main.set("JBR", createUser);
		main.set("JBRBM", jbrbm(createUser));
		main.set("JSFS", first.getString(fld(jsfsFld)));
		main.set("DJBH", gw.nextDjb());
		return main;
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
		BO main;
		switch (type()) {
		case 1: {
			BigDecimal db = st.num("db");
			BigDecimal yl = st.num("yl");
			BigDecimal sy = st.num("sy");
			BigDecimal qt = st.num("qt");
			BigDecimal gjj = st.num("gjj");
			BigDecimal sds = st.num("sds");
			BigDecimal ygwl = st.num("ygwl");
			if (db.signum() > 0) {
				pg.bxs.add(newBx("职工薪酬代扣代缴-个人医疗保险", "SZ0411", DEFAULT_XMMC, DEFAULT_XMMC_PK, db.multiply(NEG_ONE), null, null));
				bx = bx.subtract(db);
			}
			if (yl.signum() > 0) {
				pg.bxs.add(newBx("职工薪酬代扣代缴-个人养老保险", "SZ0410", DEFAULT_XMMC, DEFAULT_XMMC_PK, yl.multiply(NEG_ONE), null, null));
				bx = bx.subtract(yl);
			}
			if (sy.signum() > 0) {
				pg.bxs.add(newBx("职工薪酬代扣代缴-个人失业保险", "SZ0412", DEFAULT_XMMC, DEFAULT_XMMC_PK, sy.multiply(NEG_ONE), null, null));
				bx = bx.subtract(sy);
			}
			if (qt.signum() > 0) {
				pg.bxs.add(newBx("职工薪酬代扣代缴-个人其他社保", "SZ0413", DEFAULT_XMMC, DEFAULT_XMMC_PK, qt.multiply(NEG_ONE), null, null));
				bx = bx.subtract(qt);
			}
			if (gjj.signum() > 0) {
				pg.bxs.add(newBx("职工薪酬代扣代缴-个人公积金", "SZ0414", DEFAULT_XMMC, DEFAULT_XMMC_PK, gjj.multiply(NEG_ONE), null, null));
				bx = bx.subtract(gjj);
			}
			if (sds.signum() > 0) {
				pg.bxs.add(newBx("职工薪酬代扣代缴-工资个人所得税", "SZ0415", DEFAULT_XMMC, DEFAULT_XMMC_PK, sds.multiply(NEG_ONE), null, null));
				bx = bx.subtract(sds);
			}
			if (ygwl.signum() > 0) {
				pg.bxs.add(newBx("员工往来", "LC040514", DEFAULT_XMMC, DEFAULT_XMMC_PK, ygwl.multiply(NEG_ONE), null, null));
				bx = bx.subtract(ygwl);
				pg.ygwls.addAll(loadYgwlItems(uid, st, NEG_ONE, pg.ygwlBindIds));
			}
			BigDecimal sf = st.num("sf");
			if (sf.signum() > 0) {
				pg.fks.add(newFk("发放工资", "工资", "LC3201", "YT-LC3201-01", sf));
				fk = fk.add(sf);
			}
			main = mainHead(st, 21);
			fillSkdw(st, main, first.getString(fld(22)));
			fillMainTail(st, main, true, fk, bx);
			main.set("FKSY", "工资");
			pg.title = "工资报销批量制单-" + st.frdw;
			pg.jzbmId = jzbmId(first.getString(fld(27)), uid);
			break;
		}
		case 2: {
			BigDecimal ylgr = st.num("ylgr");
			BigDecimal sygr = st.num("sygr");
			BigDecimal mtgr = st.num("mtgr");
			BigDecimal qtgr = st.num("qtgr");
			BigDecimal qtys = st.num("qtys");
			if (ylgr.signum() > 0) {
				pg.bxs.add(newBx("职工薪酬代扣代缴-个人养老保险", "SZ0410", DEFAULT_XMMC, DEFAULT_XMMC_PK, ylgr, null, null));
				bx = bx.add(ylgr);
			}
			if (sygr.signum() > 0) {
				pg.bxs.add(newBx("职工薪酬代扣代缴-个人失业保险", "SZ0412", DEFAULT_XMMC, DEFAULT_XMMC_PK, sygr, null, null));
				bx = bx.add(sygr);
			}
			if (mtgr.signum() > 0) {
				pg.bxs.add(newBx("职工薪酬代扣代缴-个人医疗保险", "SZ0411", DEFAULT_XMMC, DEFAULT_XMMC_PK, mtgr, null, null));
				bx = bx.add(mtgr);
			}
			if (qtgr.signum() > 0) {
				pg.bxs.add(newBx("职工薪酬代扣代缴-个人其他社保", "SZ0413", DEFAULT_XMMC, DEFAULT_XMMC_PK, qtgr, null, null));
				bx = bx.add(qtgr);
			}
			if (qtys.signum() > 0) {
				pg.bxs.add(newBx("员工往来", "LC040514", DEFAULT_XMMC, DEFAULT_XMMC_PK, qtys, null, null));
				bx = bx.add(qtys);
				pg.ygwls.addAll(loadYgwlItems(uid, st, BigDecimal.ONE, pg.ygwlBindIds));
			}
			BigDecimal yl = ylgr.add(st.num("yldw"));
			BigDecimal sy = sygr.add(st.num("sydw"));
			BigDecimal gsdw = st.num("gsdw");
			BigDecimal mt = mtgr.add(st.num("mtdw"));
			BigDecimal qt = qtgr.add(st.num("qtdw"));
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
			main = mainHead(st, 22);
			fillSkdw(st, main, first.getString(fld(23)));
			fillMainTail(st, main, true, fk, bx);
			main.set("FKSY", "保险费");
			pg.title = "社保报销批量制单-" + st.frdw;
			pg.jzbmId = jzbmId(first.getString(fld(26)), uid);
			break;
		}
		case 3: {
			BigDecimal gjgr = st.num("gjgr");
			BigDecimal qtys = st.num("qtys");
			BigDecimal hj = st.num("hj");
			if (gjgr.signum() > 0) {
				pg.bxs.add(newBx("职工薪酬代扣代缴-个人公积金", "SZ0414", DEFAULT_XMMC, DEFAULT_XMMC_PK, gjgr, null, null));
				bx = bx.add(gjgr);
			}
			// 员工往来金额取其他应收（GJCB_FLD10），原代码误用公积金个人金额
			if (qtys.signum() > 0) {
				pg.bxs.add(newBx("员工往来", "LC040514", DEFAULT_XMMC, DEFAULT_XMMC_PK, qtys, null, null));
				bx = bx.add(qtys);
				pg.ygwls.addAll(loadYgwlItems(uid, st, BigDecimal.ONE, pg.ygwlBindIds));
			}
			if (hj.signum() > 0) {
				pg.fks.add(newFk("缴纳住房公积金", "住房公积金", "LC3212", "YT-LC3212-01", hj));
				fk = fk.add(hj);
			}
			main = mainHead(st, 13);
			fillSkdw(st, main, first.getString(fld(14)));
			fillMainTail(st, main, true, fk, bx);
			main.set("FKSY", "住房公积金");
			pg.title = "公积金报销批量制单-" + st.frdw;
			pg.jzbmId = jzbmId(first.getString(fld(17)), uid);
			break;
		}
		default: {
			main = mainHead(st, 16);
			fillSkdw(st, main, first.getString(fld(17)));
			fillMainTail(st, main, false, fk, bx);
			main.set("FKSY", "工资");
			pg.title = "工资计提批量制单" + st.frdw;
			pg.jzbmId = jzbmId(first.getString(fld(20)), uid);
			break;
		}
		}
		main.set("BXJEHJ", checkAmountRange(bx, "BXJEHJ"));
		pg.main = main;
		pg.zbBindIds.addAll(rowBindIds(st));
		return pg;
	}
}
