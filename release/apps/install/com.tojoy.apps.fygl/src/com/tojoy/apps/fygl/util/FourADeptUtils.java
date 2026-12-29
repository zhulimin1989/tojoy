package com.tojoy.apps.fygl.util;

import com.actionsoft.bpms.commons.database.RowCallbackHandler;
import com.actionsoft.bpms.org.model.DepartmentModel;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;
import com.actionsoft.sdk.local.api.LogAPI;
import com.actionsoft.sdk.local.api.ORGAPI;
import com.tojoy.apps.fygl.pojo.TJFourADeptPojo;

import java.util.ArrayList;
import java.util.Collections;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;

/**
 * 4A系统中的部门工具类。
 */
public final class FourADeptUtils {

    /**
     * 平台根部门的父级标识。
     */
    private static final String ROOT_PARENT_ID = "0";

    /**
     * 防止异常数据导致死循环的最大向上查找层级。
     */
    private static final int MAX_DEPT_DEPTH = 30;

    private FourADeptUtils() {
    }

    /**
     * 根据 BPM 部门ID（ORGDEPARTMENT.ID）查询当前部门、父级、父级的父级……直到根部门，
     * 按“当前部门 -> 父级 -> ... -> 根部门”的顺序封装成 4A 部门列表。
     *
     * <p>平台部门数据通过 ORGAPI 获取，默认走组织缓存，避免逐级查询数据库。</p>
     *
     * @param accountDepartmentPk BPM 部门ID，即 ORGDEPARTMENT.ID
     * @return 4A 部门层级列表（只读，可跨行共享）；入参为空或部门不存在时返回空集合
     */
    public static List<TJFourADeptPojo> getFourADeptListByBpmDeptId(String accountDepartmentPk) {
        String deptId = trimToNull(accountDepartmentPk);
        if (deptId == null) {
            return Collections.emptyList();
        }
        ORGAPI orgAPI = SDK.getORGAPI();
        if (orgAPI == null) {
            LogAPI.getLogger(FourADeptUtils.class).warn(
                    "FourADeptUtils 无法获取 ORGAPI，BPM部门ID=" + deptId + "，返回空部门层级");
            return Collections.emptyList();
        }
        DepartmentModel current = orgAPI.getDepartmentById(deptId);
        if (current == null) {
            LogAPI.getLogger(FourADeptUtils.class).warn(
                    "FourADeptUtils 未找到 BPM 部门，ACCOUNT_DEPARTMENT_PK=" + deptId + "，返回空部门层级");
            return Collections.emptyList();
        }

        List<TJFourADeptPojo> path = new ArrayList<>(8);
        List<String> pathDeptIds = new ArrayList<>(8);
        Set<String> visitedDeptIds = new HashSet<>(16);
        String currentDeptId = deptId;
        for (int depth = 0; current != null && depth < MAX_DEPT_DEPTH; depth++) {
            if (!isValidDeptId(currentDeptId) || !visitedDeptIds.add(currentDeptId)) {
                break;
            }
            if (trimToNull(current.getNo()) == null) {
                LogAPI.getLogger(FourADeptUtils.class).warn(
                        "FourADeptUtils BPM 部门未配置 4A 部门编码(ORGDEPARTMENT.DEPARTMENTNO)，部门ID=" + currentDeptId
                                + "，部门名称=" + trimToEmpty(current.getName()));
            }
            // 上一轮查到的 parent 直接作为本轮 current，每个部门只查一次 ORGAPI
            String parentDeptId = trimToNull(current.getParentDepartmentId());
            DepartmentModel parent = null;
            if (isValidDeptId(parentDeptId)
                    && !parentDeptId.equals(currentDeptId)
                    && !visitedDeptIds.contains(parentDeptId)) {
                parent = orgAPI.getDepartmentById(parentDeptId);
                if (parent == null) {
                    LogAPI.getLogger(FourADeptUtils.class).warn(
                            "FourADeptUtils 未找到 BPM 上级部门，当前部门ID=" + currentDeptId
                                    + "，上级部门ID=" + parentDeptId + "，部门层级链提前结束");
                }
            }

            path.add(toFourADeptVo(current, parent));
            pathDeptIds.add(currentDeptId);
            current = parent;
            currentDeptId = parentDeptId;
        }

        fillDeptExpenseAttributes(path, pathDeptIds, loadDeptExpenseAttributes(pathDeptIds));
        return Collections.unmodifiableList(path);
    }

    /**
     * 获取部门层级，并在调用方提供的单次请求缓存中按部门ID复用。
     * 返回的列表为只读列表，同一次同步的多行可安全共享，调用方不要修改列表或其中 VO 的属性。
     * cache 必须是方法内局部变量，不能跨请求或跨线程共享；传 null 时不缓存。
     */
    public static List<TJFourADeptPojo> getFourADeptListByBpmDeptId(String accountDepartmentPk,
                                                                    Map<String, List<TJFourADeptPojo>> cache) {
        String normalizedDeptId = trimToEmpty(accountDepartmentPk);
        if (cache == null) {
            return getFourADeptListByBpmDeptId(normalizedDeptId);
        }
        List<TJFourADeptPojo> path = cache.get(normalizedDeptId);
        if (path == null) {
            path = getFourADeptListByBpmDeptId(normalizedDeptId);
            cache.put(normalizedDeptId, path);
        }
        return path;
    }

    /**
     * 获取部门路径中的当前部门（列表第一项）；路径为空时返回 null。
     */
    public static TJFourADeptPojo getCurrentDept(List<TJFourADeptPojo> path) {
        return path == null || path.isEmpty() ? null : path.get(0);
    }

    /**
     * 获取当前部门的4A部门ID；当前部门不存在或 4A 部门编码为空时返回 ""，保证输出字段始终存在。
     */
    public static String getCurrentFourADeptId(List<TJFourADeptPojo> path) {
        TJFourADeptPojo current = getCurrentDept(path);
        return current == null ? "" : trimToEmpty(current.getFourADeptId());
    }

    /**
     * 获取当前部门的部门费用属性（已向根部门逐级追溯继承）；无值时返回 ""。
     */
    public static String getCurrentDeptExpenseAttribute(List<TJFourADeptPojo> path) {
        TJFourADeptPojo current = getCurrentDept(path);
        return current == null ? "" : trimToEmpty(current.getDeptExpenseAttribute());
    }

    /**
     * 从根部门向下计算每一级的部门费用属性：
     * 当前部门自身有值用自身的，没有则继承最近的上级部门的值。
     */
    private static void fillDeptExpenseAttributes(List<TJFourADeptPojo> path, List<String> pathDeptIds,
                                                  Map<String, String> ownAttributes) {
        String inherited = "";
        for (int i = path.size() - 1; i >= 0; i--) {
            String own = ownAttributes == null ? null : trimToNull(ownAttributes.get(pathDeptIds.get(i)));
            if (own != null) {
                inherited = own;
            }
            path.get(i).setDeptExpenseAttribute(inherited);
        }
    }

    /**
     * 一次 SQL 批量读取整条部门层级链的部门费用属性（ORGDEPARTMENT.EXT6），
     * 避免逐级查询数据库。
     */
    private static Map<String, String> loadDeptExpenseAttributes(List<String> deptIds) {
        if (deptIds == null || deptIds.isEmpty()) return Collections.emptyMap();
        StringBuilder sql = new StringBuilder("SELECT ID, EXT6 FROM ORGDEPARTMENT WHERE ID IN (");
        for (int i = 0; i < deptIds.size(); i++) {
            if (i > 0) {
                sql.append(',');
            }
            sql.append('?');
        }
        sql.append(')');

        Map<String, String> attributes = new ConcurrentHashMap<>(16);
        try {
            DBSql.query(sql.toString(), (RowCallbackHandler) rs -> {
                String id = trimToNull(rs.getString(1));
                if (id != null) {
                    attributes.put(id, trimToEmpty(rs.getString(2)));
                }
            }, deptIds.toArray());
        } catch (Exception e) {
            LogAPI.getLogger(FourADeptUtils.class).error("读取 ORGDEPARTMENT.EXT6 部门费用属性失败", e);
            throw new IllegalStateException("读取 ORGDEPARTMENT.EXT6 部门费用属性失败", e);
        }
        return attributes;
    }

    /**
     * 组装单个部门及其直接父级的 4A 信息。
     */
    private static TJFourADeptPojo toFourADeptVo(DepartmentModel current, DepartmentModel parent) {
        TJFourADeptPojo vo = new TJFourADeptPojo();
        vo.setFourADeptId(trimToEmpty(current.getNo()));
        vo.setFourADeptName(trimToEmpty(current.getName()));
        vo.setFourADeptPid(parent == null ? "" : trimToEmpty(parent.getNo()));
        vo.setFourADeptPName(parent == null ? "" : trimToEmpty(parent.getName()));
        vo.setDeptExpenseAttribute("");
        return vo;
    }

    private static boolean isValidDeptId(String deptId) {
        return deptId != null && !ROOT_PARENT_ID.equals(deptId);
    }

    private static String trimToEmpty(String value) {
        return value == null ? "" : value.trim();
    }

    private static String trimToNull(String value) {
        if (value == null) return null;
        String trimmed = value.trim();
        return trimmed.isEmpty() ? null : trimmed;
    }

}
