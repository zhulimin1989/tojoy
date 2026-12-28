package com.awspaas.user.apps.tjapmgt.controller;

import com.actionsoft.bpms.org.model.DepartmentModel;
import com.actionsoft.sdk.local.api.ORGAPI;

import java.util.ArrayList;
import java.util.Collections;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;

/**
 * 核算部门末级校验公共逻辑。
 */
final class AccountDeptPKValidateSupport {

    private AccountDeptPKValidateSupport() {
    }

    /**
     * 校验所选核算部门是否均为末级部门（没有未停用的下级部门）。
     *
     * @param orgAPI              组织接口
     * @param accountDepartmentPks 核算部门ID集合
     * @return 校验结果
     */
    static Result validateLeaf(ORGAPI orgAPI, List<String> accountDepartmentPks) {
        Result result = new Result();
        List<String> pkList = normalize(accountDepartmentPks);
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
            DepartmentModel dept = null;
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
     * 规整前端传入的部门ID（支持集合、逗号/中文逗号/分号分隔的字符串）。
     */
    static List<String> normalize(List<String> accountDepartmentPks) {
        if (accountDepartmentPks == null || accountDepartmentPks.isEmpty()) {
            return Collections.emptyList();
        }
        Set<String> ids = new LinkedHashSet<String>();
        for (String item : accountDepartmentPks) {
            if (item == null) {
                continue;
            }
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
        return new ArrayList<String>(ids);
    }

    private static boolean hasOpenSubDepartment(ORGAPI orgAPI, DepartmentModel dept) {
        String deptId = dept.getId();
        String companyId = dept.getCompanyId();
        List<DepartmentModel> children;
        try {
            children = orgAPI.getSubDepartments(deptId);
        } catch (Exception e) {
            return true;
        }
        if (children == null) {
            return false;
        }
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

    private static String buildMessage(Result result) {
        StringBuilder message = new StringBuilder();
        if (!result.notLeafPks.isEmpty()) {
            message.append("核算部门【").append(join(result.notLeafNames, "、"))
                    .append("】不是末级部门，请选择末级部门！");
        }
        if (!result.invalidPks.isEmpty()) {
            if (message.length() > 0) {
                message.append(" ");
            }
            message.append("核算部门【").append(join(result.invalidPks, "、"))
                    .append("】不存在或已停用，请选择有效的末级部门！");
        }
        return message.toString();
    }

    private static String join(List<String> values, String separator) {
        if (values == null || values.isEmpty()) {
            return "";
        }
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < values.size(); i++) {
            if (i > 0) {
                sb.append(separator);
            }
            String value = values.get(i);
            sb.append(value == null ? "" : value);
        }
        return sb.toString();
    }

    static final class Result {
        boolean valid;
        String message = "";
        final List<String> notLeafPks = new ArrayList<String>();
        final List<String> notLeafNames = new ArrayList<String>();
        final List<String> invalidPks = new ArrayList<String>();
    }
}
