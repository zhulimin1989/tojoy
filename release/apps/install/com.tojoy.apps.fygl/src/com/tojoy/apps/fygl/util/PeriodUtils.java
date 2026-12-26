package com.tojoy.apps.fygl.util;

import java.util.Date;

import com.actionsoft.bpms.util.UtilDate;

/** 月份规范化与社保年度等期间公共方法。 */
public final class PeriodUtils {

	private PeriodUtils() {
	}

	/** 月份规范化："09"/"9"/"9.0"/"9月" 都归一为 "9"；区间/非数值月份（如 "7-8"）保留原文本 */
	public static String monthKey(String v) {
		if (v == null) {
			return "";
		}
		String s = stripMonthSuffix(v.trim());
		if (s.isEmpty()) {
			return "";
		}
		try {
			return AmountUtils.dec(s).stripTrailingZeros().toPlainString();
		} catch (RuntimeException ignore) {
			return s;
		}
	}

	/** 历史脏数据中月份可能带“月”后缀（如 "9月"），明确为单一数字时归一为数字文本；"7-8" 等区间不猜测 */
	public static String stripMonthSuffix(String s) {
		if (s != null && s.length() > 1 && s.endsWith("月")) {
			String t = s.substring(0, s.length() - 1).trim();
			if (t.matches("[+-]?\\d+(\\.\\d+)?")) {
				return t;
			}
		}
		return s;
	}

	/** 当前社保年度：每年1月仍按上一年度处理（与月结口径一致） */
	public static int currentSsnd() {
		return currentSsnd(new Date());
	}

	/** 指定日期对应的社保年度（便于单测 1 月跨年逻辑） */
	public static int currentSsnd(Date now) {
		int year = UtilDate.getYear(now);
		if ("01".equals(UtilDate.monthFormat(now))) {
			year = year - 1;
		}
		return year;
	}
}
