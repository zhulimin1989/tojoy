package com.awspaas.user.apps.tjapmgt.filter;

import com.actionsoft.bpms.org.model.CompanyModel;
import com.actionsoft.bpms.org.model.DepartmentModel;
import com.actionsoft.bpms.org.model.UserMapModel;
import com.actionsoft.bpms.org.model.UserModel;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;
import com.actionsoft.sdk.local.api.LogAPI;
import com.actionsoft.sdk.local.api.ORGAPI;
import com.alibaba.fastjson.JSONArray;
import com.alibaba.fastjson.JSONObject;

import java.util.ArrayList;
import java.util.HashSet;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Locale;
import java.util.Set;

/**
 * 核算部门地址簿数据过滤公共实现。
 *
 * <p>可见范围：优先取地址簿配置中当前值（字段默认值 @departmentId(process,@processId)，
 * 即发起页所选身份部门）所属的一级集团（单位）；配置中取不到有效部门时回退为
 * 当前用户主职部门所属的一级集团（单位），加上 ORGUSERMAP 中可见（isShow=true）
 * 兼职部门所属的一级集团（单位）。允许范围内集团的全部未注销部门均允许查询，
 * 其他集团及单位的数据不会返回。</p>
 *
 * <p>特殊账号（应用参数 special_account 中配置的账号，如 libin03dai）仍按原逻辑：
 * 仅以指定单位（COMPANYNO=TOJYO00001）为根节点展示其下完整数据。</p>
 */
public final class AddressUIDataFilter {

    private static final String SPECIAL_ACCOUNT_PARAM = "special_account";
    private static final String CONFIG_VALUE = "value";
    private static final String CONFIG_FORM_DATA = "formData";
    private static final String FORM_DATA_ACCOUNT_DEPT_ID = "ACCOUNT_DEPARTMENT_PK";
    /**
     * 特殊账号仅以该单位（ORGCOMPANY.COMPANYNO）为根节点展示其下完整数据
     */
    private static final String SPECIAL_ACCOUNT_ROOT_COMPANY_NO = "TOJYO00001";
    private static final String TYPE_COMPANY = "company";
    private static final String TYPE_DEPT = "dept";
    private static final String ROOT_PARENT_ID = "0";
    private static final int DEFAULT_SEARCH_LIMIT = 12;
    private static final int MAX_TREE_DEPTH = 64;
    /**
     * 兼容旧核算部门编码（如 0400104_0103，带下划线，不在 BPM 组织中）：
     * 从部门档案表 BO_TJ_TJFRBM_DA 按统一编码（UNIFIED_CD）取未停用部门（CLOSED = 0）的部门名称（DEPARTMENTNAME）。
     */
    private static final String LEGACY_DEPT_NAME_SQL = "SELECT DEPARTMENTNAME FROM BO_TJ_TJFRBM_DA WHERE CLOSED = 0 AND UNIFIED_CD = ? AND ROWNUM = 1";

    private AddressUIDataFilter() {
    }

    public static JSONArray getOrgTreeData(String appId, JSONObject config, UserContext userContext) {
        JSONArray result = new JSONArray();
        try {
            ORGAPI orgAPI = SDK.getORGAPI();
            if (orgAPI == null || userContext == null) {
                return result;
            }
            String uid = trimToNull(userContext.getUID());
            UserModel user = getActiveUser(orgAPI, uid);
            if (user == null) {
                return result;
            }
            Set<String> allowedCompanyIds = isSpecialAccount(appId, userContext)
                    ? resolveSpecialRootCompanyIds(orgAPI)
                    : resolveAllowedCompanyIds(orgAPI, resolveAllowedGroupIds(orgAPI, config, user, uid));
            if (allowedCompanyIds.isEmpty()) {
                return result;
            }
            String currentCompanyId = resolveCurrentCompanyId(orgAPI, userContext, uid);
            for (CompanyModel company : orderedAllowedCompanies(orgAPI, allowedCompanyIds)) {
                result.add(toCompanyNode(company, currentCompanyId));
            }
        } catch (Exception e) {
            warn("组织树查询", e);
        }
        return result;
    }

    public static JSONArray getSubJsonData(String appId, JSONObject config, UserContext userContext, String pid, String pType) {
        JSONArray result = new JSONArray();
        try {
            ORGAPI orgAPI = SDK.getORGAPI();
            if (orgAPI == null || userContext == null) {
                return result;
            }
            String parentId = trimToNull(pid);
            if (parentId == null) {
                return result;
            }
            String uid = trimToNull(userContext.getUID());
            UserModel user = getActiveUser(orgAPI, uid);
            if (user == null) {
                return result;
            }
            boolean specialAccount = isSpecialAccount(appId, userContext);
            Set<String> allowedGroupIds = specialAccount ? null : resolveAllowedGroupIds(orgAPI, config, user, uid);
            Set<String> allowedCompanyIds = specialAccount
                    ? resolveSpecialRootCompanyIds(orgAPI) : resolveAllowedCompanyIds(orgAPI, allowedGroupIds);
            if (allowedCompanyIds.isEmpty()) {
                return result;
            }
            String type = trimToNull(pType);
            if (TYPE_COMPANY.equals(type)) {
                if (!allowedCompanyIds.contains(parentId)) {
                    return result;
                }
                CompanyModel company = orgAPI.getCompanyById(parentId);
                if (company == null || company.isClosed()) {
                    return result;
                }
                List<DepartmentModel> firstLayerDepts = orgAPI.getDepartmentsByCompanyId(1, parentId);
                appendOpenChildDepts(result, orgAPI, firstLayerDepts, parentId, company, allowedGroupIds);
            } else if (TYPE_DEPT.equals(type)) {
                DepartmentModel parentDept = orgAPI.getDepartmentById(parentId);
                if (parentDept == null || parentDept.isClosed()) {
                    return result;
                }
                String companyId = trimToNull(parentDept.getCompanyId());
                if (companyId == null || !allowedCompanyIds.contains(companyId)) {
                    return result;
                }
                CompanyModel company = orgAPI.getCompanyById(companyId);
                if (company == null || company.isClosed()) {
                    return result;
                }
                if (!specialAccount && !isDeptUnderAllowedGroup(orgAPI, parentDept, allowedGroupIds)) {
                    return result;
                }
                appendOpenChildDepts(result, orgAPI, orgAPI.getSubDepartments(parentId),
                        parentId, company, null);
            }
        } catch (Exception e) {
            warn("子部门查询", e);
        }
        return result;
    }

    public static JSONObject search(String appId, JSONObject config, UserContext userContext,
                                    String sourceField, String type, String keyWord, int limit, int offset) {
        JSONObject result = new JSONObject(true);
        JSONArray pageList = new JSONArray();
        result.put("list", pageList);
        result.put("totalPageNum", 0);
        try {
            ORGAPI orgAPI = SDK.getORGAPI();
            if (orgAPI == null || userContext == null) {
                return result;
            }
            String uid = trimToNull(userContext.getUID());
            UserModel user = getActiveUser(orgAPI, uid);
            if (user == null) {
                return result;
            }
            boolean specialAccount = isSpecialAccount(appId, userContext);
            Set<String> allowedGroupIds = specialAccount ? null : resolveAllowedGroupIds(orgAPI, config, user, uid);
            Set<String> allowedCompanyIds = specialAccount
                    ? resolveSpecialRootCompanyIds(orgAPI) : resolveAllowedCompanyIds(orgAPI, allowedGroupIds);
            if (allowedCompanyIds.isEmpty()) {
                return result;
            }

            int safeLimit = limit <= 0 ? DEFAULT_SEARCH_LIMIT : limit;
            int safeOffset = Math.max(offset, 0);
            String searchType = trimToNull(type);
            if (searchType == null && config != null) {
                searchType = trimToNull(config.getString("leafType"));
            }
            if (searchType == null) {
                searchType = TYPE_DEPT;
            }
            String keyword = normalizeKeyword(keyWord);

            List<CompanyModel> companies = orderedAllowedCompanies(orgAPI, allowedCompanyIds);
            List<JSONObject> matches = new ArrayList<JSONObject>();
            if (TYPE_COMPANY.equals(searchType)) {
                String currentCompanyId = resolveCurrentCompanyId(orgAPI, userContext, uid);
                for (CompanyModel company : companies) {
                    if (matchesCompany(company, keyword)) {
                        matches.add(toCompanySearchItem(company, currentCompanyId));
                    }
                }
            } else if (TYPE_DEPT.equals(searchType)) {
                List<DeptWithCompany> depts = new ArrayList<DeptWithCompany>();
                Set<String> visitedDeptIds = new HashSet<String>();
                for (CompanyModel company : companies) {
                    collectOpenDeptsForSearch(orgAPI, company, allowedGroupIds, visitedDeptIds, depts);
                }
                for (DeptWithCompany item : depts) {
                    if (matchesDept(item.dept, keyword)) {
                        matches.add(toDeptSearchItem(item.dept, item.company));
                    }
                }
            } else {
                return result;
            }

            int total = matches.size();
            result.put("totalPageNum", total);
            int from = Math.min(safeOffset, total);
            int to = Math.min(total, from + safeLimit);
            for (int i = from; i < to; i++) {
                pageList.add(matches.get(i));
            }
        } catch (Exception e) {
            warn("搜索查询", e);
        }
        return result;
    }

    public static JSONObject addressDisplayValue(String appId, JSONObject config, UserContext userContext, String value) {
        String rawValue = trimToEmpty(value);
        try {
            ORGAPI orgAPI = SDK.getORGAPI();
            if (orgAPI != null && !rawValue.isEmpty()) {
                String lookupId = rawValue;
                DepartmentModel dept = orgAPI.getDepartmentById(lookupId);
                if (dept == null && rawValue.indexOf('/') >= 0) {
                    lookupId = rawValue.substring(rawValue.lastIndexOf('/') + 1);
                    dept = orgAPI.getDepartmentById(lookupId);
                }
                if (dept != null) {
                    CompanyModel company = orgAPI.getCompanyById(dept.getCompanyId());
                    JSONObject node = toDeptBase(dept, company);
                    node.put("text", node.getString("name"));
                    node.put("showtextsuffix", firstNonEmpty(dept.getPathNameOfCache(), dept.getPathNameI18NOfCache(), dept.getName()));
                    return node;
                }

                CompanyModel company = orgAPI.getCompanyById(rawValue);
                if (company == null && rawValue.indexOf('/') >= 0) {
                    company = orgAPI.getCompanyById(rawValue.substring(rawValue.lastIndexOf('/') + 1));
                }
                if (company != null) {
                    JSONObject node = toCompanyNode(company, "");
                    node.put("text", node.getString("name"));
                    node.put("showtextsuffix", nullToEmpty(company.getNo()));
                    return node;
                }
            }
        } catch (Exception e) {
            warn("显示值查询", e);
        }
        try {
            String legacyDeptName = resolveLegacyDeptName(rawValue);
            if (legacyDeptName != null) {
                return legacyDeptDisplay(rawValue, legacyDeptName);
            }
        } catch (Exception e) {
            warn("旧核算部门显示值查询", e);
        }
        return fallbackDisplay(rawValue);
    }

    public static JSONObject getParentTreeNode(String appId, JSONObject config, UserContext userContext, String id, String type) {
        try {
            ORGAPI orgAPI = SDK.getORGAPI();
            if (orgAPI == null || userContext == null) {
                return null;
            }
            String nodeId = trimToNull(id);
            if (nodeId == null) {
                return null;
            }
            String nodeType = trimToNull(type);
            if (TYPE_COMPANY.equals(nodeType)) {
                return null;
            }
            if (nodeType != null && !TYPE_DEPT.equals(nodeType)) {
                return null;
            }
            String uid = trimToNull(userContext.getUID());
            UserModel user = getActiveUser(orgAPI, uid);
            if (user == null) {
                return null;
            }
            DepartmentModel dept = orgAPI.getDepartmentById(nodeId);
            if (dept == null) {
                return null;
            }
            String companyId = trimToNull(dept.getCompanyId());
            if (companyId == null) {
                return null;
            }
            boolean specialAccount = isSpecialAccount(appId, userContext);
            Set<String> allowedGroupIds = null;
            if (specialAccount) {
                // 特殊账号只允许指定单位（TOJYO00001）下的部门
                if (!resolveSpecialRootCompanyIds(orgAPI).contains(companyId)) {
                    return null;
                }
            } else {
                allowedGroupIds = resolveAllowedGroupIds(orgAPI, config, user, uid);
                if (!isDeptUnderAllowedGroup(orgAPI, dept, allowedGroupIds)) {
                    return null;
                }
            }
            CompanyModel company = orgAPI.getCompanyById(companyId);
            if (company == null || company.isClosed()) {
                return null;
            }

            String parentDeptId = trimToNull(dept.getParentDepartmentId());
            DepartmentModel parentDept = null;
            if (parentDeptId != null
                    && !ROOT_PARENT_ID.equals(parentDeptId)
                    && !parentDeptId.equals(companyId)
                    && !parentDeptId.equals(dept.getId())) {
                parentDept = orgAPI.getDepartmentById(parentDeptId);
                if (parentDept != null
                        && (!companyId.equals(parentDept.getCompanyId())
                        || parentDept.isClosed()
                        || (!specialAccount && !isDeptUnderAllowedGroup(orgAPI, parentDept, allowedGroupIds)))) {
                    parentDept = null;
                }
            }
            if (parentDept != null) {
                String grandParentId = trimToNull(parentDept.getParentDepartmentId());
                String parentNodePid = companyId;
                if (grandParentId != null
                        && !ROOT_PARENT_ID.equals(grandParentId)
                        && !grandParentId.equals(companyId)
                        && !grandParentId.equals(parentDept.getId())) {
                    parentNodePid = grandParentId;
                }
                boolean leaf = isLeafDepartment(orgAPI, parentDept, parentDept.getId());
                return toTreeDeptNode(orgAPI, parentDept, company, parentNodePid, leaf);
            }

            String currentCompanyId = resolveCurrentCompanyId(orgAPI, userContext, uid);
            return toCompanyNode(company, currentCompanyId);
        } catch (Exception e) {
            warn("父节点查询", e);
            return null;
        }
    }

    private static void appendOpenChildDepts(JSONArray result, ORGAPI orgAPI, List<DepartmentModel> children, String parentId, CompanyModel company, Set<String> allowedChildIds) {
        if (children == null || children.isEmpty()) return;
        String companyId = trimToEmpty(company.getId());
        Set<String> seenIds = new HashSet<String>();
        for (DepartmentModel child : children) {
            if (child == null || child.isClosed()) {
                continue;
            }
            String childId = trimToNull(child.getId());
            if (childId == null || !seenIds.add(childId)) {
                continue;
            }
            if (allowedChildIds != null && !allowedChildIds.contains(childId)) {
                continue;
            }
            String childCompanyId = trimToNull(child.getCompanyId());
            if (childCompanyId != null && !childCompanyId.equals(companyId)) {
                continue;
            }
            boolean leaf = isLeafDepartment(orgAPI, child, childId);
            result.add(toTreeDeptNode(orgAPI, child, company, parentId, leaf));
        }
    }

    private static boolean isLeafDepartment(ORGAPI orgAPI, DepartmentModel dept, String deptId) {
        if (deptId == null) return true;
        // 组织缓存已维护“是否存在未注销子部门”标记，避免逐部门调用 getSubDepartments 造成 N+1 查询。
        if (dept != null) {
            return !dept.isExistSubModelOfCacheNotClose();
        }
        List<DepartmentModel> subDepts = orgAPI.getSubDepartments(deptId);
        if (subDepts == null) return true;
        for (DepartmentModel sub : subDepts) {
            if (sub != null && !sub.isClosed()) {
                String subId = trimToNull(sub.getId());
                if (subId != null && !subId.equals(deptId)) {
                    return false;
                }
            }
        }
        return true;
    }

    private static void collectOpenDeptsForSearch(ORGAPI orgAPI, CompanyModel company,
                                                  Set<String> allowedGroupIds,
                                                  Set<String> visitedDeptIds, List<DeptWithCompany> result) {
        String companyId = trimToEmpty(company.getId());
        if (companyId.isEmpty()) return;
        // 一次按层加载单位内全部部门；层为空说明树已结束，不再继续查询后续层级。
        List<DepartmentModel> allDepts = new ArrayList<>();
        for (int layer = 1; layer <= MAX_TREE_DEPTH; layer++) {
            List<DepartmentModel> layerDepts = orgAPI.getDepartmentsByCompanyId(layer, companyId);
            if (layerDepts == null || layerDepts.isEmpty()) {
                break;
            }
            for (DepartmentModel dept : layerDepts) {
                if (dept != null) {
                    allDepts.add(dept);
                }
            }
        }
        if (allDepts.isEmpty()) {
            return;
        }
        // 在内存中按父子关系计算允许集团下的全部部门（含已注销中间节点，保持原递归口径），
        // 避免对每个部门递归调用 getSubDepartments 的 N+1 查询。
        Set<String> allowedDeptIds = new HashSet<>();
        if (allowedGroupIds == null) {
            // 特殊账号不受集团范围限制：单位内全部部门均可查
            for (DepartmentModel dept : allDepts) {
                String deptId = trimToNull(dept.getId());
                if (deptId != null) {
                    allowedDeptIds.add(deptId);
                }
            }
        } else {
            for (DepartmentModel dept : allDepts) {
                String deptId = trimToNull(dept.getId());
                if (deptId != null && allowedGroupIds.contains(deptId)) {
                    allowedDeptIds.add(deptId);
                }
            }
            boolean changed = true;
            for (int pass = 0; changed && pass < MAX_TREE_DEPTH; pass++) {
                changed = false;
                for (DepartmentModel dept : allDepts) {
                    String deptId = trimToNull(dept.getId());
                    if (deptId == null || allowedDeptIds.contains(deptId)) {
                        continue;
                    }
                    String parentId = trimToNull(dept.getParentDepartmentId());
                    if (parentId != null && allowedDeptIds.contains(parentId)) {
                        allowedDeptIds.add(deptId);
                        changed = true;
                    }
                }
            }
        }
        // 按原层级顺序返回未注销且非直属的允许部门
        for (DepartmentModel dept : allDepts) {
            if (dept.isClosed() || dept.isDirectDepartment()) {
                continue;
            }
            String deptId = trimToNull(dept.getId());
            if (deptId == null || !allowedDeptIds.contains(deptId) || !visitedDeptIds.add(deptId)) {
                continue;
            }
            String deptCompanyId = trimToNull(dept.getCompanyId());
            if (deptCompanyId != null && !deptCompanyId.equals(companyId)) {
                continue;
            }
            result.add(new DeptWithCompany(dept, company));
        }
    }

    private static boolean isDeptUnderAllowedGroup(ORGAPI orgAPI, DepartmentModel dept, Set<String> allowedGroupIds) {
        if (dept == null || allowedGroupIds == null || allowedGroupIds.isEmpty()) {
            return false;
        }
        DepartmentModel current = dept;
        String companyId = trimToNull(dept.getCompanyId());
        Set<String> visited = new HashSet<>();
        for (int depth = 0; depth < MAX_TREE_DEPTH; depth++) {
            String id = trimToNull(current.getId());
            if (id == null || !visited.add(id)) {
                return false;
            }
            if (allowedGroupIds.contains(id)) {
                return true;
            }
            String parentId = trimToNull(current.getParentDepartmentId());
            if (parentId == null
                    || ROOT_PARENT_ID.equals(parentId)
                    || parentId.equals(companyId)
                    || parentId.equals(id)) {
                return false;
            }
            DepartmentModel parent = orgAPI.getDepartmentById(parentId);
            if (parent == null) {
                return false;
            }
            String parentCompanyId = trimToNull(parent.getCompanyId());
            if (companyId != null && parentCompanyId != null && !companyId.equals(parentCompanyId)) {
                return false;
            }
            current = parent;
        }
        return false;
    }

    /**
     * 应用参数 special_account 中配置的账号为特殊账号：仅以指定单位（COMPANYNO=TOJYO00001）为根节点，
     * 展示该单位下的完整数据（不受集团/部门范围过滤）。
     * 参数值支持英文逗号、中文逗号、分号、顿号、空白（含全角空格）分隔多个账号，
     * 如 "libin03dai"、"libin03dai,zhangsan"、"libin03dai,  zhangsan"、"libin03dai，张三"、"libin03dai, zhangsan, lisi"。
     * 同时兼容配置用户UID或用户中文姓名（如 "libin03dai，张三"）。
     */
    private static boolean isSpecialAccount(String appId, UserContext userContext) {
        if (userContext == null) {
            return false;
        }
        String accounts;
        try {
            accounts = SDK.getAppAPI().getProperty(appId, SPECIAL_ACCOUNT_PARAM);
        } catch (Exception e) {
            warn("特殊账号参数读取", e);
            return false;
        }
        if (accounts == null || accounts.trim().isEmpty()) {
            return false;
        }
        return matchesSpecialAccount(accounts, userContext.getUID()) || matchesSpecialAccount(accounts, userContext.getUserName());
    }

    /**
     * 判断账号/姓名是否在 special_account 配置列表中（按分隔符拆分后逐个比较，忽略各项前后空白）
     */
    static boolean matchesSpecialAccount(String accounts, String accountOrName) {
        String target = trimToNull(accountOrName);
        if (accounts == null || target == null) {
            return false;
        }
        String[] parts = accounts.split("[,，;；、\\s\\u3000]+");
        for (String part : parts) {
            if (target.equals(part.trim())) {
                return true;
            }
        }
        return false;
    }

    /**
     * 特殊账号的根节点范围：COMPANYNO 为 SPECIAL_ACCOUNT_ROOT_COMPANY_NO 的未注销单位
     */
    private static Set<String> resolveSpecialRootCompanyIds(ORGAPI orgAPI) {
        Set<String> companyIds = new LinkedHashSet<>();
        List<CompanyModel> companies = orgAPI.getCompanys();
        if (companies != null) {
            for (CompanyModel company : companies) {
                if (company == null || company.isClosed()) {
                    continue;
                }
                String no = trimToNull(company.getNo());
                if (SPECIAL_ACCOUNT_ROOT_COMPANY_NO.equals(no)) {
                    String id = trimToNull(company.getId());
                    if (id != null) {
                        companyIds.add(id);
                    }
                }
            }
        }
        return companyIds;
    }

    /**
     * 允许的集团范围：优先取地址簿配置中当前值（发起时由 @departmentId(process,@processId) 默认带出，
     * 即发起页所选身份部门）所属的一级集团；配置中取不到有效部门时回退原有按用户主职/兼职部门计算的逻辑。
     */
    private static Set<String> resolveAllowedGroupIds(ORGAPI orgAPI, JSONObject config, UserModel user, String uid) {
        Set<String> valueGroupIds = resolveAllowedGroupIdsByValue(orgAPI, config);
        if (valueGroupIds != null) {
            return valueGroupIds;
        }
        return resolveAllowedGroupIds(orgAPI, user, uid);
    }

    private static Set<String> resolveAllowedGroupIdsByValue(ORGAPI orgAPI, JSONObject config) {
        String value = resolveAnchorValue(config);
        if (value == null) {
            return null;
        }
        DepartmentModel dept = orgAPI.getDepartmentById(value);
        if (dept == null && value.indexOf('/') >= 0) {
            dept = orgAPI.getDepartmentById(value.substring(value.lastIndexOf('/') + 1));
        }
        if (dept == null) {
            // 取不到部门（如空值、公司ID等）时回退原有逻辑
            return null;
        }
        String topGroupId = resolveTopGroupId(orgAPI, dept);
        if (topGroupId == null) {
            return null;
        }
        DepartmentModel topGroup = orgAPI.getDepartmentById(topGroupId);
        if (topGroup == null || topGroup.isClosed()) {
            return null;
        }
        String companyId = trimToNull(topGroup.getCompanyId());
        if (companyId == null) {
            return null;
        }
        CompanyModel company = orgAPI.getCompanyById(companyId);
        if (company == null || company.isClosed()) {
            return null;
        }
        Set<String> allowedGroupIds = new LinkedHashSet<>();
        allowedGroupIds.add(topGroupId);
        return allowedGroupIds;
    }

    /**
     * 地址簿配置中的当前字段值；优先取 config.value，为空时取 config.formData 中的核算部门字段
     */
    private static String resolveAnchorValue(JSONObject config) {
        if (config == null) {
            return null;
        }
        String value = trimToNull(config.getString(CONFIG_VALUE));
        if (value != null) {
            return value;
        }
        Object rawFormData = config.get(CONFIG_FORM_DATA);
        if (rawFormData == null) {
            return null;
        }
        JSONObject formData = null;
        if (rawFormData instanceof JSONObject) {
            formData = (JSONObject) rawFormData;
        } else {
            String formDataText = trimToNull(String.valueOf(rawFormData));
            if (formDataText != null && formDataText.startsWith("{")) {
                try {
                    formData = JSONObject.parseObject(formDataText);
                } catch (Exception ignore) {
                    formData = null;
                }
            }
        }
        return formData == null ? null : trimToNull(formData.getString(FORM_DATA_ACCOUNT_DEPT_ID));
    }

    private static Set<String> resolveAllowedGroupIds(ORGAPI orgAPI, UserModel user, String uid) {
        Set<String> allowedGroupIds = new LinkedHashSet<>();
        if (user != null) {
            addAllowedGroupByDept(orgAPI, allowedGroupIds, user.getDepartmentId(), false);
        }
        List<UserMapModel> userMaps = orgAPI.getUserMaps(uid);
        if (userMaps != null) {
            for (UserMapModel userMap : userMaps) {
                if (userMap == null || !userMap.isShow()) {
                    continue;
                }
                addAllowedGroupByDept(orgAPI, allowedGroupIds, userMap.getDepartmentId(), true);
            }
        }
        return allowedGroupIds;
    }

    private static void addAllowedGroupByDept(ORGAPI orgAPI, Set<String> allowedGroupIds, String deptId, boolean requireDeptOpen) {
        String id = trimToNull(deptId);
        if (id == null) return;
        DepartmentModel dept = orgAPI.getDepartmentById(id);
        if (dept == null || (requireDeptOpen && dept.isClosed())) {
            return;
        }
        String topGroupId = resolveTopGroupId(orgAPI, dept);
        if (topGroupId == null) {
            return;
        }
        DepartmentModel topGroup = orgAPI.getDepartmentById(topGroupId);
        if (topGroup == null || topGroup.isClosed()) {
            return;
        }
        String companyId = trimToNull(topGroup.getCompanyId());
        if (companyId == null) {
            return;
        }
        CompanyModel company = orgAPI.getCompanyById(companyId);
        if (company != null && !company.isClosed()) {
            allowedGroupIds.add(topGroupId);
        }
    }

    private static String resolveTopGroupId(ORGAPI orgAPI, DepartmentModel dept) {
        DepartmentModel current = dept;
        Set<String> visited = new HashSet<>();
        for (int depth = 0; current != null && depth < MAX_TREE_DEPTH; depth++) {
            String id = trimToNull(current.getId());
            if (id == null || !visited.add(id)) return id;
            String companyId = trimToNull(current.getCompanyId());
            String parentId = trimToNull(current.getParentDepartmentId());
            if (parentId == null
                    || ROOT_PARENT_ID.equals(parentId)
                    || parentId.equals(companyId)
                    || parentId.equals(id)) {
                return id;
            }
            DepartmentModel parent = orgAPI.getDepartmentById(parentId);
            if (parent == null) {
                return id;
            }
            String parentCompanyId = trimToNull(parent.getCompanyId());
            if (companyId != null && parentCompanyId != null && !companyId.equals(parentCompanyId)) {
                return id;
            }
            current = parent;
        }
        return current == null ? null : trimToNull(current.getId());
    }

    private static Set<String> resolveAllowedCompanyIds(ORGAPI orgAPI, Set<String> allowedGroupIds) {
        Set<String> allowedCompanyIds = new LinkedHashSet<>();
        for (String groupId : allowedGroupIds) {
            DepartmentModel group = orgAPI.getDepartmentById(groupId);
            if (group == null || group.isClosed()) continue;
            String companyId = trimToNull(group.getCompanyId());
            if (companyId == null) continue;
            CompanyModel company = orgAPI.getCompanyById(companyId);
            if (company != null && !company.isClosed()) {
                allowedCompanyIds.add(companyId);
            }
        }
        return allowedCompanyIds;
    }

    private static List<CompanyModel> orderedAllowedCompanies(ORGAPI orgAPI, Set<String> allowedCompanyIds) {
        List<CompanyModel> companies = new ArrayList<>();
        Set<String> seenIds = new HashSet<>();
        List<CompanyModel> allCompanies = orgAPI.getCompanys();
        if (allCompanies != null) {
            for (CompanyModel company : allCompanies) {
                if (company == null || company.isClosed()) {
                    continue;
                }
                String id = trimToNull(company.getId());
                if (id != null && allowedCompanyIds.contains(id) && seenIds.add(id)) {
                    companies.add(company);
                }
            }
        }
        for (String companyId : allowedCompanyIds) {
            if (!seenIds.contains(companyId)) {
                CompanyModel company = orgAPI.getCompanyById(companyId);
                if (company != null && !company.isClosed() && seenIds.add(companyId)) {
                    companies.add(company);
                }
            }
        }
        return companies;
    }

    private static String resolveCurrentCompanyId(ORGAPI orgAPI, UserContext userContext, String uid) {
        try {
            CompanyModel contextCompany = userContext == null ? null : userContext.getCompanyModel();
            if (contextCompany != null) {
                String id = trimToNull(contextCompany.getId());
                if (id != null) {
                    CompanyModel checked = orgAPI.getCompanyById(id);
                    if (checked != null && !checked.isClosed()) {
                        return id;
                    }
                }
            }
        } catch (Exception ignore) {
            // 回退到主职单位
        }
        CompanyModel primaryCompany = orgAPI.getCompanyByUser(uid);
        if (primaryCompany != null && !primaryCompany.isClosed()) {
            return trimToEmpty(primaryCompany.getId());
        }
        return "";
    }

    private static UserModel getActiveUser(ORGAPI orgAPI, String uid) {
        if (uid == null) return null;
        UserModel user = orgAPI.getUser(uid);
        if (user == null || user.isClosed()) return null;
        return user;
    }

    private static JSONObject toCompanyNode(CompanyModel company, String currentCompanyId) {
        JSONObject node = new JSONObject(true);
        String companyId = trimToEmpty(company.getId());
        String displayName = firstNonEmpty(company.getNameI18N(), company.getName(), companyId);
        node.put("id", companyId);
        node.put("sourceId", companyId);
        node.put("value", companyId);
        node.put("name", displayName);
        node.put("fullPathName", displayName);
        node.put("iconCls", TYPE_COMPANY);
        node.put("iconFont", "&#xe6ff;");
        node.put("open", companyId.equals(currentCompanyId));
        node.put("nocheck", Boolean.FALSE);
        node.put("type", TYPE_COMPANY);
        node.put("COMPANYNAME", firstNonEmpty(company.getName(), displayName));
        node.put("COMPANYID", companyId);
        node.put("COMPANYNO", nullToEmpty(company.getNo()));
        return node;
    }

    private static JSONObject toCompanySearchItem(CompanyModel company, String currentCompanyId) {
        JSONObject item = toCompanyNode(company, currentCompanyId);
        item.put("text", item.getString("name"));
        item.put("showtextsuffix", nullToEmpty(company.getNo()));
        return item;
    }

    private static JSONObject toDeptBase(DepartmentModel dept, CompanyModel company) {
        JSONObject node = new JSONObject(true);
        String deptId = trimToEmpty(dept.getId());
        String deptName = firstNonEmpty(dept.getNameI18N(), dept.getName(), deptId);
        String fullPathName = firstNonEmpty(dept.getPathNameI18NOfCache(),
                dept.getPathNameOfCache(), deptName);
        String fullPathId = firstNonEmpty(dept.getPathIdOfCache(), deptId);
        String companyId = trimToEmpty(dept.getCompanyId());
        String companyName = company == null
                ? companyId : firstNonEmpty(company.getName(), company.getNameI18N(), companyId);
        String companyNo = company == null ? "" : nullToEmpty(company.getNo());
        node.put("sourceId", deptId);
        node.put("value", deptId);
        node.put("sourceName", deptName);
        node.put("id", deptId);
        node.put("name", deptName);
        node.put("type", TYPE_DEPT);
        node.put("iconCls", TYPE_DEPT);
        node.put("iconFont", "&#59318;");
        node.put("fullPathName", fullPathName);
        node.put("COMPANYNAME", companyName);
        node.put("COMPANYID", companyId);
        node.put("COMPANYNO", companyNo);
        node.put("FULLDEPTNAME", fullPathName);
        node.put("FULLDEPTID", fullPathId);
        node.put("DEPTNAME", deptName);
        node.put("DEPTID", deptId);
        node.put("DEPTFULLPATHID", fullPathId);
        node.put("DEPTFULLPATHNAME", fullPathName);
        node.put("DEPTNO", nullToEmpty(dept.getNo()));
        node.put("DEPTZONE", nullToEmpty(dept.getZone()));
        node.put("DEPTTYPE", nullToEmpty(dept.getType()));
        node.put("EXT1", nullToEmpty(dept.getExt1()));
        node.put("EXT2", nullToEmpty(dept.getExt2()));
        node.put("EXT3", nullToEmpty(dept.getExt3()));
        node.put("EXT4", nullToEmpty(dept.getExt4()));
        node.put("EXT5", nullToEmpty(dept.getExt5()));
        return node;
    }

    private static JSONObject toTreeDeptNode(ORGAPI orgAPI, DepartmentModel dept, CompanyModel company, String parentId, boolean leaf) {
        JSONObject node = new JSONObject(true);
        String deptId = trimToEmpty(dept.getId());
        node.put("pid", trimToEmpty(parentId));
        node.put("type", TYPE_DEPT);
        node.put("leaf", leaf);
        node.put("open", Boolean.FALSE);
        node.put("layer", dept.getLayer());
        node.put("size", safeUserCount(orgAPI, deptId));
        node.putAll(toDeptBase(dept, company));
        return node;
    }

    private static JSONObject toDeptSearchItem(DepartmentModel dept, CompanyModel company) {
        JSONObject item = new JSONObject(true);
        String deptId = trimToEmpty(dept.getId());
        item.put("id", deptId);
        item.put("text", firstNonEmpty(dept.getNameI18N(), dept.getName(), deptId));
        item.put("showtextsuffix", firstNonEmpty(dept.getPathNameOfCache(), dept.getPathNameI18NOfCache(), dept.getName()));
        item.putAll(toDeptBase(dept, company));
        return item;
    }

    private static int safeUserCount(ORGAPI orgAPI, String deptId) {
        try {
            return orgAPI.getUserCountsByDepartment(deptId, false);
        } catch (Exception e) {
            return 0;
        }
    }

    private static boolean matchesCompany(CompanyModel company, String keyword) {
        if (keyword.isEmpty()) return true;
        return containsIgnoreCase(company.getNameI18N(), keyword)
                || containsIgnoreCase(company.getName(), keyword)
                || containsIgnoreCase(company.getNo(), keyword)
                || containsIgnoreCase(company.getId(), keyword);
    }

    private static boolean matchesDept(DepartmentModel dept, String keyword) {
        if (keyword.isEmpty()) {
            return true;
        }
        return containsIgnoreCase(dept.getNameI18N(), keyword)
                || containsIgnoreCase(dept.getName(), keyword)
                || containsIgnoreCase(dept.getNo(), keyword)
                || containsIgnoreCase(dept.getId(), keyword);
    }

    private static boolean containsIgnoreCase(String source, String lowerKeyword) {
        return source != null && source.toLowerCase(Locale.ROOT).contains(lowerKeyword);
    }

    private static String normalizeKeyword(String keyWord) {
        String keyword = trimToNull(keyWord);
        return keyword == null ? "" : keyword.toLowerCase(Locale.ROOT);
    }

    private static String resolveLegacyDeptName(String rawValue) {
        if (rawValue == null || rawValue.indexOf('_') < 0) {
            return null;
        }
        return trimToNull(DBSql.getString(LEGACY_DEPT_NAME_SQL, new Object[]{rawValue}));
    }

    private static JSONObject legacyDeptDisplay(String rawValue, String deptName) {
        JSONObject node = fallbackDisplay(rawValue);
        node.put("name", deptName);
        node.put("text", deptName);
        node.put("sourceName", deptName);
        node.put("DEPTNAME", deptName);
        node.put("showtextsuffix", deptName);
        node.put("type", TYPE_DEPT);
        return node;
    }

    private static JSONObject fallbackDisplay(String value) {
        JSONObject node = new JSONObject(true);
        String raw = trimToEmpty(value);
        node.put("id", raw);
        node.put("sourceId", raw);
        node.put("value", raw);
        node.put("name", raw);
        node.put("text", raw);
        node.put("showtextsuffix", "");
        node.put("type", "");
        return node;
    }

    private static void warn(String action, Exception e) {
        try {
            String message = e == null ? "" : e.getMessage();
            LogAPI.getLogger(AddressUIDataFilter.class).warn(
                    "部门地址簿数据过滤[" + action + "]异常: " + message);
        } catch (Exception ignore) {
            // 日志异常不影响地址簿主流程
        }
    }

    private static String firstNonEmpty(String... values) {
        if (values != null) {
            for (String value : values) {
                if (value != null && !value.trim().isEmpty()) {
                    return value;
                }
            }
        }
        return "";
    }

    private static String trimToNull(String value) {
        if (value == null) return null;
        String trimmed = value.trim();
        return trimmed.isEmpty() ? null : trimmed;
    }

    private static String trimToEmpty(String value) {
        return value == null ? "" : value.trim();
    }

    private static String nullToEmpty(String value) {
        return value == null ? "" : value;
    }

    private static final class DeptWithCompany {
        private final DepartmentModel dept;
        private final CompanyModel company;

        private DeptWithCompany(DepartmentModel dept, CompanyModel company) {
            this.dept = dept;
            this.company = company;
        }
    }

}
