package com.tojoy.apps.fygl.plzd;

import java.math.BigDecimal;
import java.util.List;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.exception.BPMNError;

/**
 * 工资成本（BO_TJ_GZCB）批量制单 -> 付款与报销流程（BO_TJ_YC_FKBX_M / BO_TJ_YC_FK_S / BO_TJ_YC_BX_S）。
 */
public class GzcbFlow extends PlzdFlow {

	public GzcbFlow(PlzdGateway gw) {
		super(gw);
	}

	@Override
	protected String processDefId() {
		return PAY_DEF_ID;
	}

	@Override
	protected String mainTable() {
		return "BO_TJ_GZCB";
	}

	@Override
	protected String tzTable() {
		return "BO_TJ_GZCB_TZ";
	}

	@Override
	protected String fieldPrefix() {
		return "GZCB_FLD";
	}

	@Override
	protected int statusFld() {
		return 24;
	}

	@Override
	protected String ygwlTable() {
		return "BO_TJ_GZCB_YGWL";
	}

	@Override
	protected String ygwlTzTable() {
		return "BO_TJ_GZCB_YGWL_TZ";
	}

	@Override
	protected String successMessage() {
		return "工资报销批量制单成功";
	}

	@Override
	protected void checkOrg(String uid, String dept) {
		checkOrgByDept(uid, dept, mainTable(), "GZCB_FLD1", "GZCB_FLD24");
	}

	@Override
	protected List<RowMap> loadRows(String uid) {
		String sql = "select BINDID,CREATEUSER,GZCB_FLD1,GZCB_FLD2,GZCB_FLD3,GZCB_FLD4,GZCB_FLD5,"
				+ "GZCB_FLD7,GZCB_FLD8,GZCB_FLD9,GZCB_FLD10,GZCB_FLD11,GZCB_FLD12,GZCB_FLD13,GZCB_FLD14,GZCB_FLD15,GZCB_FLD16,GZCB_FLD17,GZCB_FLD18,GZCB_FLD19,"
				+ "GZCB_FLD20,GZCB_FLD21,GZCB_FLD22,GZCB_FLD23,GZCB_FLD24,GZCB_FLD25,GZCB_FLD26,GZCB_FLD27,GZCB_FLD28,GZCB_FLD29 "
				+ "from BO_TJ_GZCB where GZCB_FLD24=0 and CREATEUSER=? ORDER BY GZCB_FLD1,GZCB_FLD4,GZCB_FLD2,GZCB_FLD3,GZCB_FLD26";
		return gw.queryMaps(sql, uid);
	}

	@Override
	protected void validateBeforeStart(String uid, List<RowMap> rows) {
		for (RowMap row : rows) {
			String remark = row.getString(fld(28));
			String t = remark == null ? "" : remark.trim();
			if (!"工资".equals(t) && !"年终奖".equals(t)) {
				throw new BPMNError("fygl", "工资成本备注(GZCB_FLD28)必须为[工资]或[年终奖]:[" + remark + "]");
			}
		}
		checkYgwlCompare(uid, rows, 19);
	}

	@Override
	protected int[] dupKeyFlds() {
		// 法人单位/中心/二级部门/所属月份/所属年度/兼任身份部门/备注(工资|年终奖)/发放年度
		return new int[] { 1, 2, 3, 5, 26, 27, 28, 29 };
	}

	@Override
	protected int[] dupNumericFlds() {
		return new int[] { 5, 26, 29 };
	}

	@Override
	protected int[] dupContentFlds() {
		return new int[] { 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 25 };
	}

	@Override
	protected void accumulate(RowMap row, GroupState st) {
		boolean isCur = currentSsnd() == intOf(row, fld(26));
		String fld28 = row.getString(fld(28));
		boolean isGz = fld28 != null && "工资".equals(fld28.trim());

		// 应发工资（仅本年度计入报销明细）
		if (!blank(row.getString(fld(9))) && isCur) {
			BigDecimal amount = dec(row, fld(9));
			if (amount.signum() != 0) {
				String accDept = row.getString(fld(3));
				BO bo = newBx(isGz ? "工资" : "年终奖", isGz ? "LC3201" : "LC3202", DEFAULT_XMMC, DEFAULT_XMMC_PK, amount,
						accDept, accDeptPk(st.frdw, accDept));
				st.rowBxs.add(bo);
				st.bxjehj = st.bxjehj.add(amount);
			}
		}

		// 实发工资
		if (!blank(row.getString(fld(20)))) {
			BigDecimal sf = dec(row, fld(20));
			if (isCur) {
				st.add(isGz ? "tzn.yg" : "tzn.jj", sf);
			} else {
				st.add(isGz ? "yzn.yg" : "yzn.jj", sf);
			}
			st.fkjehj = st.fkjehj.add(sf);
		}

		// 代扣代缴项目
		st.add("db", dec(row, fld(10)));
		st.add("yl", dec(row, fld(11)));
		st.add("sy", dec(row, fld(12)));
		st.add("qt", dec(row, fld(13)));
		st.add("gjj", dec(row, fld(14)));
		st.add("sds", dec(row, fld(17)));
		st.add("ygwl", dec(row, fld(19)));
	}

	@Override
	protected PreparedGroup prepare(String uid, GroupState st) {
		PreparedGroup pg = new PreparedGroup();
		pg.frdw = st.frdw;
		pg.ssyf = st.ssyf;
		pg.defId = processDefId();
		RowMap first = st.firstRow;
		pg.bxs.addAll(st.rowBxs);
		BigDecimal fk = st.fkjehj;
		BigDecimal bx = st.bxjehj;

		BigDecimal db = st.num("db");
		BigDecimal yl = st.num("yl");
		BigDecimal sy = st.num("sy");
		BigDecimal qt = st.num("qt");
		BigDecimal gjj = st.num("gjj");
		BigDecimal sds = st.num("sds");
		BigDecimal ygwl = st.num("ygwl");

		boolean needGroupRoot = db.signum() > 0 || yl.signum() > 0 || sy.signum() > 0 || qt.signum() > 0 || gjj.signum() > 0 || sds.signum() > 0 || ygwl.signum() != 0;
		RowMap groupRoot = needGroupRoot ? groupRootByFrdw(st.frdw) : null;
		String hsbmName = groupRoot == null ? null : groupRoot.getString("DEPARTMENTNAME");
		String hsbmPk = groupRoot == null ? null : groupRoot.getString("ID");

		// 代扣代缴（负数冲减报销金额）
		if (db.signum() > 0) {
			pg.bxs.add(newBx("职工薪酬代扣代缴-个人医疗保险", "SZ0411", DEFAULT_XMMC, DEFAULT_XMMC_PK, db.multiply(NEG_ONE), hsbmName, hsbmPk));
			bx = bx.subtract(db);
		}
		if (yl.signum() > 0) {
			pg.bxs.add(newBx("职工薪酬代扣代缴-个人养老保险", "SZ0410", DEFAULT_XMMC, DEFAULT_XMMC_PK, yl.multiply(NEG_ONE), hsbmName, hsbmPk));
			bx = bx.subtract(yl);
		}
		if (sy.signum() > 0) {
			pg.bxs.add(newBx("职工薪酬代扣代缴-个人失业保险", "SZ0412", DEFAULT_XMMC, DEFAULT_XMMC_PK, sy.multiply(NEG_ONE), hsbmName, hsbmPk));
			bx = bx.subtract(sy);
		}
		if (qt.signum() > 0) {
			pg.bxs.add(newBx("职工薪酬代扣代缴-个人其他社保", "SZ0413", DEFAULT_XMMC, DEFAULT_XMMC_PK, qt.multiply(NEG_ONE), hsbmName, hsbmPk));
			bx = bx.subtract(qt);
		}
		if (gjj.signum() > 0) {
			pg.bxs.add(newBx("职工薪酬代扣代缴-个人公积金", "SZ0414", DEFAULT_XMMC, DEFAULT_XMMC_PK, gjj.multiply(NEG_ONE), hsbmName, hsbmPk));
			bx = bx.subtract(gjj);
		}
		if (sds.signum() > 0) {
			pg.bxs.add(newBx("职工薪酬代扣代缴-工资个人所得税", "SZ0415", DEFAULT_XMMC, DEFAULT_XMMC_PK, sds.multiply(NEG_ONE), hsbmName, hsbmPk));
			bx = bx.subtract(sds);
		}
		// 其他扣款：员工往来（统一为 LC040514，原中途 flush 误写为 员工往来-备用金/SZ0401）
		if (ygwl.signum() != 0) {
			pg.bxs.add(newBx("员工往来", "LC040514", DEFAULT_XMMC, DEFAULT_XMMC_PK, ygwl.multiply(NEG_ONE), hsbmName, hsbmPk));
			bx = bx.subtract(ygwl);
			pg.ygwls.addAll(loadYgwlItems(uid, st, NEG_ONE, pg.ygwlBindIds));
		}

		// 付款明细
		BigDecimal tznYg = st.num("tzn.yg");
		BigDecimal yznYg = st.num("yzn.yg");
		BigDecimal tznJj = st.num("tzn.jj");
		BigDecimal yznJj = st.num("yzn.jj");
		if (tznYg.signum() > 0) {
			pg.fks.add(newFk("发放工资", "工资", "LC3201", "YT-LC3201-01", tznYg));
		}
		if (yznYg.signum() > 0) {
			pg.fks.add(newFk("发放工资", "工资", "LC3201", "YT-LC3201-01", yznYg));
		}
		if (tznJj.signum() > 0) {
			pg.fks.add(newFk("发放工资", "年终奖", "LC3202", "YT-LC3201-01", tznJj));
		}
		if (yznJj.signum() > 0) {
			pg.fks.add(newFk("发放工资", "年终奖", "LC3202", "YT-LC3201-01", yznJj));
		}

		// 付款业务主表
		BO main = new BO();
		String createUser = first.getString("CREATEUSER");
		main.set("JBR", createUser);
		main.set("JBRBM", jbrbm(createUser));
		main.set("JSFS", fk.signum() == 0 ? "冲销" : first.getString(fld(21)));
		String htdh = first.getString(fld(23));
		main.set("DJBH", gw.nextDjb());
		if (!blank(htdh)) {
			main.set("HTDH", htdh);
			main.set("HTSQID", htsqId(htdh));
		}
		String skdw = first.getString(fld(22));
		main.set("SKDW", skdw);
		RowMap gys = supplier(skdw);
		main.set("SKDW_PK", gys.getString("UNIFIED_CD"));
		main.set("SKYGZH", gys.getString("GYSACCTNO"));
		if ("工资奖金代发户".equals(skdw)) {
			main.set("SKDWZH", "GZJJDFH");
		}
		main.set("FKDW", st.frdw);
		main.set("FKDW_PK", fkdwPk(st.frdw));
		main.set("FKTYPE", fk.signum() == 0 ? null : "1");
		main.set("YFTYPE", bx.signum() == 0 ? null : "1");
		main.set("FKSY", "工资");
		main.set("FKJEHJ", checkAmountRange(fk, "FKJEHJ"));
		main.set("BXJEHJ", checkAmountRange(bx, "BXJEHJ"));
		pg.main = main;
		pg.title = "工资报销批量制单-" + st.frdw;
		pg.jzbmId = jzbmId(first.getString(fld(27)), uid);
		pg.zbBindIds.addAll(rowBindIds(st));
		return pg;
	}
}
