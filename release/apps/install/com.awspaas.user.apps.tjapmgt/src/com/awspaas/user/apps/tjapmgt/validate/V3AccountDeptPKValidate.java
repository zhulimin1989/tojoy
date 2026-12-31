package com.awspaas.user.apps.tjapmgt.validate;

import com.actionsoft.bpms.org.model.DepartmentModel;
import com.actionsoft.sdk.local.api.ORGAPI;

import java.util.ArrayList;
import java.util.Collections;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;

/**
 * 核算部门末级校验公共逻辑。
 * 功能作用于对公付款与报销流程V3.0 和 员工借款与报销流程V3.0
 */
public final class V3AccountDeptPKValidate {

    private V3AccountDeptPKValidate() {
    }

    /**
     * 校验所选核算部门是否均为末级部门（没有未停用的下级部门）。
     *
     * @param orgAPI               组织接口
     * @param accountDepartmentPks 核算部门ID集合
     * @return 校验结果
     */
    public static Result validateLeaf(ORGAPI orgAPI, List<String> accountDepartmentPks) {
        Result result = new Result();
        List<String> pkList = filterLegacyDeptCodes(normalize(accountDepartmentPks));
        if (pkList.isEmpty()) {
            result.valid = true;
            result.message = "";
            return result;
        }
        if (orgAPI == null) {
            result.valid = false;
            result.message = "组织服务不可用，无法校验核算部门是否为末级部门，请稍后重试！";
            return result;
        }
        for (String pk : pkList) {
            DepartmentModel dept;
            try {
                dept = orgAPI.getDepartmentById(pk);
            } catch (Exception e) {
                result.invalidPks.add(pk);
                continue;
            }
            if (dept == null || dept.isClosed() || dept.isDirectDepartment()) {
                result.invalidPks.add(pk);
                continue;
            }
            if (hasOpenSubDepartment(orgAPI, dept)) {
                result.notLeafPks.add(pk);
                result.notLeafNames.add(displayName(dept, pk));
            }
        }
        result.valid = result.notLeafPks.isEmpty() && result.invalidPks.isEmpty();
        if (!result.valid) {
            result.message = buildMessage(result);
        }
        return result;
    }

    /**
     * 兼容旧核算部门编码（如 0400104_0103）：旧编码带下划线，不是 BPM 部门ID，跳过末级部门校验。
     */
    private static List<String> filterLegacyDeptCodes(List<String> pkList) {
        if (pkList == null || pkList.isEmpty()) {
            return Collections.emptyList();
        }
        List<String> result = new ArrayList<>();
        for (String pk : pkList) {
            if (isLegacyDeptCode(pk)) {
                continue;
            }
            result.add(pk);
        }
        return result;
    }

    /**
     * 判断是否为旧核算部门编码（带下划线，如 0400104_0103）。
     */
    public static boolean isLegacyDeptCode(String pk) {
        return pk != null && pk.indexOf('_') >= 0;
    }

    /**
     * 规整前端传入的部门ID（支持集合、逗号/中文逗号/分号分隔的字符串）。
     */
    public static List<String> normalize(List<String> accountDepartmentPks) {
        if (accountDepartmentPks == null || accountDepartmentPks.isEmpty()) {
            return Collections.emptyList();
        }
        Set<String> ids = new LinkedHashSet<>();
        for (String item : accountDepartmentPks) {
            if (item == null) continue;
            String[] parts = item.split("[,，;；]");
            for (String part : parts) {
                if (part == null) {
                    continue;
                }
                String id = part.trim();
                if (!id.isEmpty()) {
                    ids.add(id);
                }
            }
        }
        if (ids.isEmpty()) {
            return Collections.emptyList();
        }
        return new ArrayList<>(ids);
    }

    public static boolean hasOpenSubDepartment(ORGAPI orgAPI, DepartmentModel dept) {
        String deptId = dept.getId();
        String companyId = dept.getCompanyId();
        List<DepartmentModel> children;
        try {
            children = orgAPI.getSubDepartments(deptId);
        } catch (Exception e) {
            return true;
        }
        if (children == null) return false;
        for (DepartmentModel child : children) {
            if (child == null || child.getId() == null || child.getId().equals(deptId)) {
                continue;
            }
            if (child.isClosed() || child.isDirectDepartment()) {
                continue;
            }
            if (companyId != null && child.getCompanyId() != null && !companyId.equals(child.getCompanyId())) {
                continue;
            }
            return true;
        }
        return false;
    }

    private static String displayName(DepartmentModel dept, String fallback) {
        String name = dept.getNameI18N();
        if (name == null || name.trim().isEmpty()) {
            name = dept.getName();
        }
        if (name == null || name.trim().isEmpty()) {
            name = fallback;
        }
        return name;
    }

    public static String buildMessage(Result result) {
        StringBuilder message = new StringBuilder();
        if (!result.notLeafPks.isEmpty()) {
            message.append("核算部门【").append(join(result.notLeafNames)).append("】不是末级部门，请选择末级部门！");
        }
        if (!result.invalidPks.isEmpty()) {
            if (message.length() > 0) {
                message.append(" ");
            }
            message.append("核算部门【").append(join(result.invalidPks)).append("】不存在或已停用，请选择有效的末级部门！");
        }
        return message.toString();
    }

    private static String join(List<String> values) {
        if (values == null || values.isEmpty()) {
            return "";
        }
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < values.size(); i++) {
            if (i > 0) {
                sb.append("、");
            }
            String value = values.get(i);
            sb.append(value == null ? "" : value);
        }
        return sb.toString();
    }

    public static final class Result {
        public boolean valid;
        public String message = "";
        public final List<String> notLeafPks = new ArrayList<>();
        public final List<String> notLeafNames = new ArrayList<>();
        public final List<String> invalidPks = new ArrayList<>();
    }

}
