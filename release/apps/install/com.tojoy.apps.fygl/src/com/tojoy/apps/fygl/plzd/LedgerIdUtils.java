package com.tojoy.apps.fygl.plzd;

import java.nio.charset.StandardCharsets;
import java.util.UUID;

/**
 * 现金流支付台账确定性行ID：同一来源类型 + 来源明细ID 始终生成同一个 36 位 UUID，
 * 用于复用 BO_TJ_XJL_ZFTZ.ID 唯一约束实现并发/重试幂等，无需新增表或字段。
 */
public final class LedgerIdUtils {

	public static final String SOURCE_YC = "YC";
	public static final String SOURCE_DG = "DG";
	public static final String SOURCE_YG = "YG";

	private LedgerIdUtils() {
	}

	public static String rowId(String sourceType, String sourceDetailId) {
		String type = sourceType == null ? "" : sourceType.trim();
		String detailId = sourceDetailId == null ? "" : sourceDetailId.trim();
		if (type.isEmpty() || detailId.isEmpty()) {
			throw new IllegalArgumentException("来源类型或来源明细ID为空，无法生成台账行ID");
		}
		return UUID.nameUUIDFromBytes((type + ":" + detailId).getBytes(StandardCharsets.UTF_8)).toString();
	}
}
