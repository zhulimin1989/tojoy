package com.tojoy.apps.fygl.util;

import java.math.BigDecimal;
import java.math.RoundingMode;

import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.exception.BPMNError;

/** 金额/数值公共工具，统一 NUMBER(16,2) 精度、范围与解析口径。 */
public final class AmountUtils {

	public static final BigDecimal NEG_ONE = new BigDecimal("-1");
	/** 与数据库金额列 NUMBER(16,2) 一致的最大/最小值 */
	public static final BigDecimal MAX_AMOUNT = new BigDecimal("99999999999999.99");

	private AmountUtils() {
	}

	/**
	 * 金额解析：严格校验千分位格式（避免 "1,23" 被静默变成 123），
	 * 统一按数据库金额列 NUMBER(16,2) 口径四舍五入(HALF_UP)到2位小数，并校验范围，
	 * 所有后续加减汇总均使用 BigDecimal，避免浮点误差及精度/溢出问题。
	 */
	public static BigDecimal dec(Object v) {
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
	public static BigDecimal checkAmountRange(BigDecimal v, String label) {
		if (v == null) {
			return BigDecimal.ZERO;
		}
		v = v.setScale(2, RoundingMode.HALF_UP);
		if (v.compareTo(MAX_AMOUNT) > 0 || v.compareTo(MAX_AMOUNT.negate()) < 0) {
			throw new BPMNError("fygl", "金额超出范围[" + label + "]:[" + v.toPlainString() + "]");
		}
		return v;
	}

	public static BigDecimal dec(RowMap row, String col) {
		return dec(row.get(col));
	}

	public static int intOf(RowMap row, String col) {
		return intOf(row.getString(col));
	}

	public static int intOf(String s) {
		if (ValueUtils.blank(s)) {
			return 0;
		}
		try {
			return new BigDecimal(s.trim()).intValue();
		} catch (NumberFormatException ex) {
			return 0;
		}
	}
}
