package com.tojoy.apps.fygl.util;

import java.text.SimpleDateFormat;
import java.util.Date;

/** 字符串与展示值公共工具方法。 */
public final class ValueUtils {

	private ValueUtils() {
	}

	/** null 或纯空白视为空 */
	public static boolean blank(String s) {
		return s == null || s.trim().isEmpty();
	}

	/** null 安全的字符串相等判断 */
	public static boolean eq(String a, String b) {
		return a == null ? b == null : a.equals(b);
	}

	/** SQL 字符串字面量转义：单引号双写，null 返回空串 */
	public static String esc(String s) {
		return s == null ? "" : s.replace("'", "''");
	}

	/** 日期展示为 yyyy-MM-dd；非日期值截取前 10 位 */
	public static String fmtDate(Object v) {
		if (v == null) {
			return "";
		}
		if (v instanceof Date) {
			return new SimpleDateFormat("yyyy-MM-dd").format((Date) v);
		}
		String s = String.valueOf(v);
		return s.length() > 10 ? s.substring(0, 10) : s;
	}
}
