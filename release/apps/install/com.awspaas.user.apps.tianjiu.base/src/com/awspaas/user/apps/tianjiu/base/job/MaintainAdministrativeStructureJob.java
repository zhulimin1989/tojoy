package com.awspaas.user.apps.tianjiu.base.job;

import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.org.model.CompanyModel;
import com.actionsoft.bpms.org.model.UserMapModel;
import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.sdk.local.SDK;
import com.actionsoft.sdk.local.api.LogAPI;
import com.actionsoft.sdk.local.api.ORGAPI;
import com.alibaba.fastjson.JSON;
import com.alibaba.fastjson.JSONObject;
import com.awspaas.user.apps.tianjiu.base.po.concurrentPost;
import com.awspaas.user.apps.tianjiu.base.po.orgDept;
import com.awspaas.user.apps.tianjiu.base.po.orgUser;
import com.awspaas.user.apps.tianjiu.base.po.psnJobs;
import com.awspaas.user.apps.tianjiu.base.util.tianjiuBaseConst;
import okhttp3.MediaType;
import okhttp3.OkHttpClient;
import okhttp3.Request;
import okhttp3.RequestBody;
import okhttp3.Response;
import okhttp3.ResponseBody;
import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;

import java.io.IOException;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Collections;
import java.util.Comparator;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.TimeUnit;

/**
 * 行政架构同步。
 * 部门按 parentId 先父后子写入，dept_hierarchy_level_id 写入 ORGDEPARTMENT.EXT3 和 EXT4。
 * 人员挂到主岗部门；同一批账号里的汇报上级先入库。
 */
public class MaintainAdministrativeStructureJob implements IJob {
    private static final int PAGE_SIZE = 300;
    private static final int MAX_PAGE = 500;
    private static final String IDM_AUTH = "Basic aWRtdXNlcjoqJjI4MmpAMzQ=";
    // 测试环境对应地址为 https://4a.tjos.com:8091/idmQuery/...
    private static final String IDM_ORG_URL = "https://tjsso.tjos.com:8091/idmQuery/queryOrgInfo";
    private static final String IDM_USER_URL = "https://tjsso.tjos.com:8091/idmQuery/queryUserAccountInfo";
    private static final String IDM_CONCURRENT_URL = "https://tjsso.tjos.com:8091/idmQuery/queryEmpConcurrently";
    /**
     * 外部合作机构/知服科技，落到国际集团-知服科技
     */
    private static final String OUTER_PARTNER_DEPT_NO = "2363782556123595362";
    private static final String ZFKJ_DEPT_NO = "ZFKJ";
    /**
     * 兼岗生效中
     */
    private static final String CONCURRENT_STATUS_ACTIVE = "2";
    /**
     * 人员状态：离职
     */
    private static final String PSN_STATUS_LEFT = "1";
    private static final String DEPT_STATUS_ACTIVE = "1";
    private static final String CLOSED_YES = "1";
    private static final String CLOSED_NO = "0";
    private static final int DEPT_SKIP = 0;
    private static final int DEPT_DONE = 1;
    private static final int DEPT_DEFER = 2;

    private String resolvedCompanyId;
    private String resolvedEmployeeRoleId;

    private static final OkHttpClient HTTP_CLIENT = new OkHttpClient.Builder()
            .connectTimeout(30, TimeUnit.SECONDS)
            .readTimeout(120, TimeUnit.SECONDS)
            .writeTimeout(30, TimeUnit.SECONDS)
            .build();
    private static final MediaType JSON_MEDIA = MediaType.parse("application/json");

    private static final Comparator<orgDept> HIERARCHY_LEVEL_ORDER = new Comparator<orgDept>() {
        /**
         * 同级部门按 dept_hierarchy_level_id 升序，层级相同再按部门 ID 排序。
         */
        @Override
        public int compare(orgDept left, orgDept right) {
            int levelCompare = Integer.compare(hierarchyLevelSortKey(left), hierarchyLevelSortKey(right));
            if (levelCompare != 0) {
                return levelCompare;
            }
            return emptyIfNull(left.getId()).compareTo(emptyIfNull(right.getId()));
        }
    };

    /**
     * 定时入口：按时间窗同步部门、人员、兼职。
     * 有 BO_EU_START 用手工区间（全量把区间写成 1990～2030）；否则前天 00:00:00 到当天 02:20:00。
     */
    @Override
    public void execute(JobExecutionContext arg0) throws JobExecutionException {
        SimpleDateFormat dayStart = new SimpleDateFormat("yyyy-MM-dd 00:00:00");
        SimpleDateFormat dayEnd = new SimpleDateFormat("yyyy-MM-dd 02:20:00");
        String beginDate = "";
        String endDate = "";

        Map<String, Object> mapDate = DBSql.getMap("select BEGIN_DATE,END_DATE FROM BO_EU_START", new Object[]{});
        if (mapDate != null) {
            beginDate = (String) mapDate.get("BEGIN_DATE");
            endDate = (String) mapDate.get("END_DATE");
        } else {
            Calendar nowDate = Calendar.getInstance();
            Date nDate = nowDate.getTime();
            endDate = dayEnd.format(nDate);
            nowDate.add(Calendar.DATE, -2);
            beginDate = dayStart.format(nowDate.getTime());
        }

        try {
            System.err.println("行政架构人员数据同步服务========开始");
            System.err.println("同步开始时间:" + beginDate);
            System.err.println("同步结束时间:" + endDate);
            syncDepartments(indexDepartments(getTimeMethodAddCompanyInfoData(beginDate, endDate)));
            syncUsers(beginDate, endDate);
            syncConcurrentPosts(beginDate, endDate);
            System.err.println("行政架构人员数据同步服务========结束");
        } catch (Exception e) {
            LogAPI.getLogger(this.getClass()).error("行政架构人员数据同步服务异常", e);
        }
    }

    /**
     * 按时间窗分页拉取 IDM 组织部门数据。
     */
    public static List<orgDept> getTimeMethodAddCompanyInfoData(String beginDate, String endDate) throws IOException {
        return fetchIdmPages(IDM_ORG_URL, pageBody(beginDate, endDate, false), orgDept.class);
    }

    /**
     * 按时间窗分页拉取 IDM 账号数据，请求体带 ClientID=YHBPM。
     */
    public static List<orgUser> getTimeMethodAddUserInfoData(String beginDate, String endDate) throws IOException {
        return fetchIdmPages(IDM_USER_URL, pageBody(beginDate, endDate, true), orgUser.class);
    }

    /**
     * 按时间窗分页拉取 IDM 兼岗数据。
     */
    public static List<concurrentPost> getSystemConcurrentPostData(String beginDate, String endDate) throws IOException {
        return fetchIdmPages(IDM_CONCURRENT_URL, pageBody(beginDate, endDate, false), concurrentPost.class);
    }

    /**
     * 按 parentId 先父后子同步整批部门；上级尚未入库的部门延后处理。
     * 接口 dept_hierarchy_level_id 同时写入 ORGDEPARTMENT.EXT3 和 EXT4。
     */
    private void syncDepartments(Map<String, orgDept> deptById) {
        if (deptById.isEmpty()) {
            return;
        }
        List<orgDept> pending = orderByParentId(deptById);
        ORGAPI orgApi = SDK.getORGAPI();
        int done = 0;
        int skipped = 0;
        int missingLevel = 0;
        int maxRound = pending.size();
        for (int round = 0; round < maxRound && !pending.isEmpty(); round++) {
            List<orgDept> deferred = new ArrayList<orgDept>();
            boolean progressed = false;
            for (int i = 0; i < pending.size(); i++) {
                orgDept dept = pending.get(i);
                try {
                    int result = syncOneDepartment(orgApi, dept);
                    if (result == DEPT_DEFER) {
                        deferred.add(dept);
                    } else {
                        progressed = true;
                        if (result == DEPT_DONE) {
                            done++;
                        } else {
                            skipped++;
                        }
                    }
                } catch (Exception e) {
                    progressed = true;
                    skipped++;
                    logError("同步部门失败, id=" + dept.getId() + ", name=" + dept.getName(), e);
                }
            }
            if (deferred.isEmpty() || !progressed) {
                for (int i = 0; i < deferred.size(); i++) {
                    orgDept dept = deferred.get(i);
                    skipped++;
                    logError("上级部门不存在，跳过部门同步。deptId=" + dept.getId()
                            + ", parentId=" + dept.getParentId()
                            + ", hierarchyLevelId=" + dept.getDept_hierarchy_level_id(), null);
                }
                break;
            }
            pending = deferred;
        }
        for (orgDept dept : deptById.values()) {
            if (UtilString.isEmpty(dept.getDept_hierarchy_level_id())) {
                missingLevel++;
            }
        }
        System.err.println("组织同步完成, 成功=" + done + ", 跳过=" + skipped
                + ", 未提供dept_hierarchy_level_id=" + missingLevel);
    }

    /**
     * 同步单个部门：新建、启用/注销、改名、改负责人、改层级、迁移上级。
     *
     * @return {@link #DEPT_DONE} 已处理，{@link #DEPT_SKIP} 无需处理，{@link #DEPT_DEFER} 上级尚未入库，下一轮再试
     */
    private int syncOneDepartment(ORGAPI orgApi, orgDept dept) {
        if (dept == null || UtilString.isEmpty(dept.getId())) {
            return DEPT_SKIP;
        }
        String companyId = companyId(orgApi);
        String parentNo = emptyIfNull(dept.getParentId());
        boolean rootUnderCompany = isCompanyRootParent(parentNo);
        String bpmParentId = resolveBpmParentId(parentNo);
        String hierarchyLevelId = hierarchyLevelId(dept);
        String departmentName = emptyIfNull(dept.getName());
        String principal = normalizePrincipal(dept.getPrincipal());
        String updateTime = dept.getUpdateTime();
        boolean active = DEPT_STATUS_ACTIVE.equals(dept.getStatus());

        RowMap existing = DBSql.getMap(
                "select ID,EXT1,EXT2,EXT3,EXT4,DEPARTMENTNAME,CLOSED from ORGDEPARTMENT"
                        + " where COMPANYID='" + sqlValue(companyId)
                        + "' and DEPARTMENTNO='" + sqlValue(dept.getId()) + "'",
                new Object[]{});
        if (existing == null) {
            if (!active) {
                return DEPT_SKIP;
            }
            if (!rootUnderCompany && UtilString.isEmpty(bpmParentId)) {
                return DEPT_DEFER;
            }
            orgApi.createDepartment(companyId, departmentName, dept.getId(), "",
                    emptyIfNull(bpmParentId), parentNo, principal, hierarchyLevelId, hierarchyLevelId, "", "0", "",
                    emptyIfNull(updateTime), "");
            return DEPT_DONE;
        }

        String departmentId = existing.getString("ID");
        String closed = existing.getString("CLOSED");
        if (!active) {
            if (CLOSED_NO.equals(closed)) {
                orgApi.closeDepartment(departmentId);
            }
            return DEPT_DONE;
        }
        if (CLOSED_YES.equals(closed)) {
            orgApi.activeDepartment(departmentId);
        }

        boolean ext1Changed = !sameText(existing.getString("EXT1"), parentNo);
        boolean parentMissing = !rootUnderCompany && UtilString.isEmpty(bpmParentId);
        if (ext1Changed && parentMissing) {
            updateDepartmentFields(orgApi, departmentId, departmentName, "NOUPDATE", principal,
                    hierarchyLevelId, rootUnderCompany, updateTime);
            return DEPT_DEFER;
        }
        if (ext1Changed && UtilString.isNotEmpty(bpmParentId) && !sameText(departmentId, bpmParentId)) {
            orgApi.moveDepartmentToDepartment(departmentId, bpmParentId);
        }
        if (ext1Changed || departmentChanged(existing, departmentName, principal, hierarchyLevelId)) {
            updateDepartmentFields(orgApi, departmentId, departmentName,
                    ext1Changed ? parentNo : "NOUPDATE",
                    principal, hierarchyLevelId, rootUnderCompany, updateTime);
        }
        return DEPT_DONE;
    }

    /**
     * 判断已有部门的名称、层级（EXT3/EXT4）或负责人（EXT2）是否相对接口数据有变化。
     */
    private boolean departmentChanged(RowMap existing, String departmentName, String principal,
                                      String hierarchyLevelId) {
        if (!sameText(existing.getString("DEPARTMENTNAME"), departmentName)) {
            return true;
        }
        if (!sameText(existing.getString("EXT3"), hierarchyLevelId)) {
            return true;
        }
        if (!sameText(existing.getString("EXT4"), hierarchyLevelId)) {
            return true;
        }
        return UtilString.isNotEmpty(principal) && !sameText(existing.getString("EXT2"), principal);
    }

    /**
     * 更新部门字段：名称、上级编号 EXT1、负责人 EXT2、层级 EXT3/EXT4、更新时间。
     * 挂在单位下的根部门把 PARENTDEPARTMENTID 写成 0。
     */
    private void updateDepartmentFields(ORGAPI orgApi, String departmentId, String departmentName, String ext1,
                                        String principal, String hierarchyLevelId, boolean rootUnderCompany, String updateTime) {
        orgApi.updateDepartment(departmentId, departmentName, "NOUPDATE", "NOUPDATE",
                ext1,
                UtilString.isNotEmpty(principal) ? principal : "NOUPDATE",
                hierarchyLevelId,
                hierarchyLevelId,
                "NOUPDATE",
                rootUnderCompany ? "0" : "NOUPDATE",
                "NOUPDATE",
                "NOUPDATE",
                UtilString.isNotEmpty(updateTime) ? updateTime : "NOUPDATE");
    }

    /**
     * 父节点不在本批数据里的部门先处理，其余按 parentId 广度优先，保证父部门先入库。
     * 同级按 dept_hierarchy_level_id 排序。
     */
    private List<orgDept> orderByParentId(Map<String, orgDept> deptById) {
        Map<String, List<orgDept>> childrenByParent = new HashMap<String, List<orgDept>>();
        List<orgDept> roots = new ArrayList<orgDept>();
        for (orgDept dept : deptById.values()) {
            String parentId = dept.getParentId();
            boolean parentInBatch = UtilString.isNotEmpty(parentId)
                    && deptById.containsKey(parentId)
                    && !parentId.equals(dept.getId());
            if (!parentInBatch) {
                roots.add(dept);
                continue;
            }
            List<orgDept> children = childrenByParent.get(parentId);
            if (children == null) {
                children = new ArrayList<orgDept>();
                childrenByParent.put(parentId, children);
            }
            children.add(dept);
        }
        Collections.sort(roots, HIERARCHY_LEVEL_ORDER);
        List<orgDept> ordered = new ArrayList<orgDept>();
        List<orgDept> queue = new ArrayList<orgDept>(roots);
        Set<String> visited = new HashSet<String>();
        int cursor = 0;
        while (cursor < queue.size()) {
            orgDept current = queue.get(cursor);
            cursor++;
            if (!visited.add(current.getId())) {
                continue;
            }
            ordered.add(current);
            List<orgDept> children = childrenByParent.get(current.getId());
            if (children == null) {
                continue;
            }
            Collections.sort(children, HIERARCHY_LEVEL_ORDER);
            queue.addAll(children);
        }
        for (orgDept dept : deptById.values()) {
            if (!visited.contains(dept.getId())) {
                ordered.add(dept);
            }
        }
        return ordered;
    }

    /**
     * 兼容原入口名，内部转发到人员同步。
     */
    public void executeSystemUserInfoJob(String beginDate, String endDate) throws IOException {
        syncUsers(beginDate, endDate);
    }

    /**
     * 拉取并同步人员：先按汇报上级排序，跳过 BO_EU_YWCW 中的财务人员，再逐条落主岗。
     */
    private void syncUsers(String beginDate, String endDate) throws IOException {
        List<orgUser> users = getTimeMethodAddUserInfoData(beginDate, endDate);
        if (UtilString.isEmpty(users)) {
            return;
        }
        ORGAPI orgApi = SDK.getORGAPI();
        String defaultPassword = "123";
        List<orgUser> orderedUsers = orderUsersByReportLeader(users);
        boolean financeUserTableExists = DBSql.isExists("BO_EU_YWCW", "USERID");
        if (!financeUserTableExists) {
            System.err.println("财务人员表 BO_EU_YWCW 不存在或为空，跳过财务人员过滤");
        }
        int done = 0;
        int skipped = 0;
        for (int i = 0; i < orderedUsers.size(); i++) {
            orgUser user = orderedUsers.get(i);
            if (user == null || UtilString.isEmpty(user.getAccountNo())) {
                skipped++;
                continue;
            }
            // 通航、锦上、康旅财务主职在总部财务管理中心，财务系统需要把她们留在业务集团，审批流不经过张总
            if (financeUserTableExists) {
                RowMap financeUser = DBSql.getMap(
                        "select userid from BO_EU_YWCW where userid='" + sqlValue(user.getAccountNo()) + "'",
                        new Object[]{});
                if (financeUser != null) {
                    skipped++;
                    continue;
                }
            }
            try {
                if (syncOneUser(orgApi, user, defaultPassword)) {
                    done++;
                } else {
                    skipped++;
                }
            } catch (Exception e) {
                skipped++;
                logError("同步账号失败, account=" + user.getAccountNo(), e);
            }
        }
        System.err.println("人员同步完成, 成功=" + done + ", 跳过=" + skipped);
    }

    /**
     * 同步单个账号：已存在则更新主岗并按在职/离职启用或禁用；不存在且在职则创建。
     * 知服科技外部合作机构编号会映射到 ZFKJ。
     */
    private boolean syncOneUser(ORGAPI orgApi, orgUser user, String defaultPassword) {
        String pkDept = remapSpecialDept(user.getPk_dept());
        String departmentId = findDepartmentId(pkDept);
        RowMap existing = DBSql.getMap(
                "SELECT USERID,CLOSED FROM ORGUSER WHERE USERID='" + sqlValue(user.getAccountNo()) + "'",
                new Object[]{});
        boolean left = PSN_STATUS_LEFT.equals(user.getPsn_status());
        if (existing != null) {
            String uid = existing.getString("USERID");
            if (UtilString.isNotEmpty(departmentId)) {
                orgApi.updateUser(uid, buildUserMap(user, pkDept, departmentId));
                replaceEmployeePartTimeJobs(orgApi, user);
            }
            if (left) {
                orgApi.disabledUser(uid);
            } else {
                if (CLOSED_YES.equals(existing.getString("CLOSED"))) {
                    orgApi.activateUser(uid);
                }
                // createUser 默认 ACTIVE=0（未登录激活）；activateUser 只改 CLOSED，这里补激活才能登录
                unfreezeAccount(orgApi, uid);
            }
            return true;
        }
        if (left || UtilString.isEmpty(departmentId)) {
            return false;
        }
        orgApi.createUser(departmentId, user.getAccountNo(), user.getAccountName(),
                employeeRoleId(orgApi), user.getNewWorkNo(), defaultPassword, false,
                user.getEmail(), "", "", "", "", "", "", findUserIdByWorkNo(user.getReport_leader_workno()),
                user.getPk_psndoc(), pkDept, user.getWeChatId(),
                user.getCarId(), user.getBankCardNumber(), "");
        unfreezeAccount(orgApi, user.getAccountNo());
        replaceEmployeePartTimeJobs(orgApi, user);
        return true;
    }

    /**
     * 把账户 ACTIVE 置为 1。平台 createUser 默认未激活，activateUser 只恢复 CLOSED=0。
     * 许可证活跃用户配额用尽时记日志，不中断其余人同步。
     */
    private void unfreezeAccount(ORGAPI orgApi, String uid) {
        if (UtilString.isEmpty(uid)) {
            return;
        }
        try {
            orgApi.unfreezeUser(uid);
        } catch (Exception e) {
            logError("激活账户失败, uid=" + uid, e);
        }
    }

    /**
     * 组装 updateUser 入参：部门、邮箱、证件/银行卡扩展字段、姓名工号、直接上级。
     */
    private Map<String, Object> buildUserMap(orgUser user, String pkDept, String departmentId) {
        Map<String, Object> mapUser = new HashMap<String, Object>();
        mapUser.put("departmentId", departmentId);
        mapUser.put("email", user.getEmail());
        mapUser.put("ext1", user.getPk_psndoc());
        mapUser.put("ext2", pkDept);
        mapUser.put("ext3", user.getWeChatId());
        mapUser.put("ext4", user.getCarId());
        mapUser.put("ext5", user.getBankCardNumber());
        mapUser.put("userName", user.getAccountName());
        mapUser.put("userNo", user.getNewWorkNo());
        String leaderId = findUserIdByWorkNo(user.getReport_leader_workno());
        if (UtilString.isNotEmpty(leaderId)) {
            mapUser.put("reportto", leaderId);
        }
        return mapUser;
    }

    /**
     * 账号接口里的兼职只重建角色为员工的兼任。兼职主管待 4A 返回后再写入。
     * 列表为空时不删除现有兼任，避免接口没带回兼职时把兼岗清掉。
     */
    private void replaceEmployeePartTimeJobs(ORGAPI orgApi, orgUser user) {
        List<psnJobs> jobs = user.getPsnjobs();
        if (jobs == null || jobs.isEmpty()) {
            return;
        }
        List<UserMapModel> userMaps = orgApi.getUserMaps(user.getAccountNo());
        if (userMaps != null) {
            for (int i = 0; i < userMaps.size(); i++) {
                UserMapModel userMap = userMaps.get(i);
                if (isEmployeeSyncRole(orgApi, userMap.getRoleId())) {
                    orgApi.removeUserMap(userMap.getId());
                }
            }
        }
        for (int i = 0; i < jobs.size(); i++) {
            psnJobs job = jobs.get(i);
            if (job == null || "Y".equals(job.getIsmainjob()) || UtilString.isEmpty(job.getPk_dept())) {
                continue;
            }
            String departmentId = findDepartmentId(job.getPk_dept());
            if (UtilString.isEmpty(departmentId)) {
                continue;
            }
            orgApi.createUserMap(user.getAccountNo(), departmentId, employeeRoleId(orgApi),
                    "", false, true, 1);
        }
    }

    /**
     * 解析员工角色 ID：优先用配置常量，本地不存在则按角色名“普通员工”或含“员工”的角色查找。
     */
    private String employeeRoleId(ORGAPI orgApi) {
        if (resolvedEmployeeRoleId != null) {
            return resolvedEmployeeRoleId;
        }
        String configuredRoleId = tianjiuBaseConst.ROLE_EMPLOYEE;
        RowMap configured = DBSql.getMap(
                "SELECT ID FROM ORGROLE WHERE ID='" + sqlValue(configuredRoleId) + "'", new Object[]{});
        if (configured != null) {
            resolvedEmployeeRoleId = configuredRoleId;
            return resolvedEmployeeRoleId;
        }
        String roleId = DBSql.getString("SELECT ID FROM ORGROLE WHERE ROLENAME='普通员工'");
        if (UtilString.isEmpty(roleId)) {
            roleId = DBSql.getString(
                    "SELECT ID FROM ORGROLE WHERE ROLENAME LIKE '%员工%' AND ROLENAME NOT LIKE '%管理员%'");
        }
        if (UtilString.isEmpty(roleId)) {
            throw new IllegalStateException("未找到员工角色，请检查 ORGROLE 数据");
        }
        resolvedEmployeeRoleId = roleId;
        System.err.println("员工角色ID不存在，使用当前环境角色: " + roleId);
        return resolvedEmployeeRoleId;
    }

    /**
     * 是否为兼岗同步使用的员工类角色（生产「员工」或本地曾回退的「普通员工」）。
     */
    private boolean isEmployeeSyncRole(ORGAPI orgApi, String roleId) {
        if (UtilString.isEmpty(roleId)) {
            return false;
        }
        if (employeeRoleId(orgApi).equals(roleId) || tianjiuBaseConst.ROLE_EMPLOYEE.equals(roleId)) {
            return true;
        }
        String roleName = emptyIfNull(DBSql.getString(
                "SELECT ROLENAME FROM ORGROLE WHERE ID='" + sqlValue(roleId) + "'"));
        return "员工".equals(roleName) || "普通员工".equals(roleName);
    }

    /**
     * 同一批账号按汇报链排序，保证上级先入库，下级的 reportto 能写上。
     */
    private List<orgUser> orderUsersByReportLeader(List<orgUser> users) {
        Map<String, Integer> firstIndexByWorkNo = new HashMap<String, Integer>();
        for (int i = 0; i < users.size(); i++) {
            orgUser user = users.get(i);
            if (user == null || UtilString.isEmpty(user.getNewWorkNo()) || firstIndexByWorkNo.containsKey(user.getNewWorkNo())) {
                continue;
            }
            firstIndexByWorkNo.put(user.getNewWorkNo(), Integer.valueOf(i));
        }
        List<orgUser> ordered = new ArrayList<orgUser>();
        boolean[] visited = new boolean[users.size()];
        boolean[] visiting = new boolean[users.size()];
        for (int i = 0; i < users.size(); i++) {
            appendUserAfterLeader(users, i, firstIndexByWorkNo, ordered, visited, visiting);
        }
        return ordered;
    }

    /**
     * 深度优先把当前账号的汇报上级插入结果列表后再追加自己，遇到环则跳过上级。
     */
    private void appendUserAfterLeader(List<orgUser> users, int index, Map<String, Integer> firstIndexByWorkNo,
                                       List<orgUser> ordered, boolean[] visited, boolean[] visiting) {
        if (index < 0 || visited[index] || visiting[index]) {
            return;
        }
        visiting[index] = true;
        orgUser user = users.get(index);
        if (user != null && UtilString.isNotEmpty(user.getReport_leader_workno())) {
            Integer leaderIndex = firstIndexByWorkNo.get(user.getReport_leader_workno());
            if (leaderIndex != null && leaderIndex.intValue() != index) {
                appendUserAfterLeader(users, leaderIndex.intValue(), firstIndexByWorkNo, ordered, visited, visiting);
            }
        }
        visiting[index] = false;
        visited[index] = true;
        if (user != null) {
            ordered.add(user);
        }
    }

    /**
     * 按时间窗拉取并逐条同步兼岗。失败单条记日志，不影响其余记录。
     */
    private void syncConcurrentPosts(String beginDate, String endDate) throws IOException {
        List<concurrentPost> posts = getSystemConcurrentPostData(beginDate, endDate);
        if (UtilString.isEmpty(posts)) {
            return;
        }
        ORGAPI orgApi = SDK.getORGAPI();
        int done = 0;
        int skipped = 0;
        int ended = 0;
        for (int i = 0; i < posts.size(); i++) {
            concurrentPost post = posts.get(i);
            if (post == null || UtilString.isEmpty(post.getConcurrent_post_id())) {
                skipped++;
                continue;
            }
            try {
                int result = syncOneConcurrentPost(orgApi, post);
                if (result == DEPT_SKIP) {
                    ended++;
                } else {
                    done++;
                }
            } catch (Exception e) {
                skipped++;
                logError("同步兼职失败, postId=" + post.getConcurrent_post_id()
                        + ", userNo=" + post.getPersonnumber()
                        + ", deptNo=" + post.getConcurrent_post_department_id(), e);
            }
        }
        System.err.println("兼职同步完成, 成功=" + done + ", 结束态处理=" + ended + ", 跳过=" + skipped);
    }

    /**
     * 同步单条兼岗。生效中：同一人同一部门只保留一条兼任，已有则更新 EXT1/汇报上级，避免「兼任已存在」。
     * 非生效：按兼岗 ID 删除已有映射。
     *
     * @return {@link #DEPT_DONE} 已写入或更新，{@link #DEPT_SKIP} 非生效已处理
     */
    private int syncOneConcurrentPost(ORGAPI orgApi, concurrentPost post) {
        String postId = post.getConcurrent_post_id();
        boolean active = CONCURRENT_STATUS_ACTIVE.equals(post.getConcurrent_post_post_status());
        RowMap existingByPostId = findUserMapByExt1(postId);
        if (!active) {
            if (existingByPostId != null) {
                orgApi.removeUserMap(existingByPostId.getString("ID"));
            }
            return DEPT_SKIP;
        }
        String uid = findUserIdByWorkNo(post.getPersonnumber());
        if (UtilString.isEmpty(uid)) {
            uid = findUserIdByAccount(post.getPersonnumber());
        }
        String departmentId = findDepartmentId(post.getConcurrent_post_department_id());
        if (UtilString.isEmpty(uid) || UtilString.isEmpty(departmentId)) {
            throw new IllegalStateException("兼职人员或部门不存在, userNo=" + post.getPersonnumber()
                    + ", deptNo=" + post.getConcurrent_post_department_id());
        }
        String leaderId = findUserIdByWorkNo(post.getConcurrent_post_report_leader_id());
        String employeeRole = employeeRoleId(orgApi);
        RowMap existing = existingByPostId;
        if (existing == null) {
            existing = findUserMapByUserAndDept(uid, departmentId);
        }
        if (existing != null) {
            if (sameText(existing.getString("ROLEID"), employeeRole)) {
                updateUserMapExt(existing.getString("ID"), postId, leaderId);
                return DEPT_DONE;
            }
            orgApi.removeUserMap(existing.getString("ID"));
        }
        String userMapId;
        try {
            userMapId = orgApi.createUserMap(uid, departmentId, employeeRoleId(orgApi), leaderId,
                    false, true, 1);
        } catch (Exception e) {
            if (!isConcurrentExistsError(e)) {
                throw (e instanceof RuntimeException) ? (RuntimeException) e : new RuntimeException(e);
            }
            RowMap conflict = findUserMapByUserAndDept(uid, departmentId);
            if (conflict == null) {
                throw (e instanceof RuntimeException) ? (RuntimeException) e : new RuntimeException(e);
            }
            if (!sameText(conflict.getString("ROLEID"), employeeRole)) {
                orgApi.removeUserMap(conflict.getString("ID"));
                userMapId = orgApi.createUserMap(uid, departmentId, employeeRole, leaderId,
                        false, true, 1);
                if (UtilString.isNotEmpty(userMapId)) {
                    updateUserMapExt(userMapId, postId, leaderId);
                }
                return DEPT_DONE;
            }
            updateUserMapExt(conflict.getString("ID"), postId, leaderId);
            return DEPT_DONE;
        }
        if (UtilString.isNotEmpty(userMapId)) {
            updateUserMapExt(userMapId, postId, leaderId);
        }
        return DEPT_DONE;
    }

    /**
     * 按兼岗 ID（EXT1）查找已有兼任。
     */
    private RowMap findUserMapByExt1(String postId) {
        if (UtilString.isEmpty(postId)) {
            return null;
        }
        return DBSql.getMap(
                "SELECT ID,USERID,DEPARTMENTID,EXT1,ROLEID FROM ORGUSERMAP WHERE EXT1='" + sqlValue(postId) + "'",
                new Object[]{});
    }

    /**
     * 按账号+部门查找已有兼任。AWS 同一人同一部门只能有一条。
     */
    private RowMap findUserMapByUserAndDept(String uid, String departmentId) {
        if (UtilString.isEmpty(uid) || UtilString.isEmpty(departmentId)) {
            return null;
        }
        return DBSql.getMap(
                "SELECT ID,USERID,DEPARTMENTID,EXT1,ROLEID FROM ORGUSERMAP WHERE USERID='" + sqlValue(uid)
                        + "' AND DEPARTMENTID='" + sqlValue(departmentId) + "'",
                new Object[]{});
    }

    /**
     * 把兼岗 ID 和汇报上级写到已有兼任记录上。
     */
    private void updateUserMapExt(String userMapId, String postId, String leaderId) {
        if (UtilString.isEmpty(userMapId)) {
            return;
        }
        DBSql.update("update orgusermap set ext1='" + sqlValue(postId)
                + "', reportto='" + sqlValue(emptyIfNull(leaderId))
                + "' where id='" + sqlValue(userMapId) + "'");
    }

    /**
     * 是否为「同一人同一部门兼任已存在」这类平台拒绝。
     */
    private static boolean isConcurrentExistsError(Exception exception) {
        if (exception == null || exception.getMessage() == null) {
            return false;
        }
        return exception.getMessage().contains("兼任已存在");
    }

    /**
     * 按当前单位和部门编号查 BPM 部门 ID，查不到返回空串。
     */
    private String findDepartmentId(String departmentNo) {
        if (UtilString.isEmpty(departmentNo)) {
            return "";
        }
        String departmentId = DBSql.getString(
                "SELECT ID FROM ORGDEPARTMENT WHERE COMPANYID='" + sqlValue(companyId(SDK.getORGAPI()))
                        + "' AND DEPARTMENTNO='" + sqlValue(departmentNo) + "'");
        return emptyIfNull(departmentId);
    }

    /**
     * 解析当前要写入的单位 ID：优先匹配单位编码 COMPANYNO_TOJOY 或名称含“天九共享控股集团”，
     * 单单位环境用唯一单位，都找不到再回退配置常量。
     */
    private String companyId(ORGAPI orgApi) {
        if (resolvedCompanyId != null) {
            return resolvedCompanyId;
        }
        String matched = "";
        List<CompanyModel> companies = orgApi.getCompanys();
        if (companies != null && !companies.isEmpty()) {
            for (int i = 0; i < companies.size(); i++) {
                CompanyModel company = companies.get(i);
                if (company == null) {
                    continue;
                }
                String companyName = emptyIfNull(company.getName());
                if (tianjiuBaseConst.COMPANYNO_TOJOY.equals(company.getNo())
                        || companyName.contains("天九共享控股集团")) {
                    matched = emptyIfNull(company.getId());
                    break;
                }
            }
            if (UtilString.isEmpty(matched) && companies.size() == 1 && companies.get(0) != null) {
                matched = emptyIfNull(companies.get(0).getId());
                System.err.println("未找到单位编号 " + tianjiuBaseConst.COMPANYNO_TOJOY
                        + "，单单位环境使用实际单位ID=" + matched);
            }
        }
        if (UtilString.isEmpty(matched)) {
            matched = tianjiuBaseConst.COMPANYID_TOJOY;
            logError("未找到天九公司单位，回退使用配置ID=" + matched
                    + "，如创建部门仍失败请检查 BPM 单位数据", null);
        }
        resolvedCompanyId = matched;
        return resolvedCompanyId;
    }

    /**
     * 按工号查 BPM 用户 ID，查不到返回空串。
     */
    private String findUserIdByWorkNo(String workNo) {
        if (UtilString.isEmpty(workNo)) {
            return "";
        }
        return emptyIfNull(DBSql.getString(
                "SELECT USERID FROM ORGUSER WHERE USERNO='" + sqlValue(workNo) + "'"));
    }

    /**
     * 按登录账号查 BPM 用户 ID，兼岗接口偶发把账号放在人员编号里时使用。
     */
    private String findUserIdByAccount(String accountNo) {
        if (UtilString.isEmpty(accountNo)) {
            return "";
        }
        return emptyIfNull(DBSql.getString(
                "SELECT USERID FROM ORGUSER WHERE USERID='" + sqlValue(accountNo) + "'"));
    }

    /**
     * 把人力上级编号转成 BPM 父部门 ID；单位根返回 0。
     */
    private String resolveBpmParentId(String parentNo) {
        if (isCompanyRootParent(parentNo)) {
            return "0";
        }
        return findDepartmentId(parentNo);
    }

    /**
     * 判断上级是否视为挂在单位下：0、-1 或天九单位编码。
     */
    private static boolean isCompanyRootParent(String parentNo) {
        return "0".equals(parentNo) || "-1".equals(parentNo)
                || tianjiuBaseConst.COMPANYNO_TOJOY.equals(parentNo);
    }

    /**
     * 外部合作机构/知服科技部门编号映射到国际集团-知服科技（ZFKJ）。
     */
    private static String remapSpecialDept(String departmentNo) {
        if (OUTER_PARTNER_DEPT_NO.equals(departmentNo)) {
            return ZFKJ_DEPT_NO;
        }
        return departmentNo;
    }

    /**
     * 负责人工号按原同步规则取前 8 位，写入 EXT2。不足 8 位时保留原值。
     */
    private static String normalizePrincipal(String principal) {
        if (UtilString.isEmpty(principal)) {
            return "";
        }
        String value = principal.trim();
        if (value.length() >= 8) {
            return value.substring(0, 8);
        }
        return value;
    }

    /**
     * 人力部门层级。空值按 0 写入 EXT3 和 EXT4。
     */
    private static String hierarchyLevelId(orgDept dept) {
        if (dept == null || UtilString.isEmpty(dept.getDept_hierarchy_level_id())) {
            return "0";
        }
        String value = dept.getDept_hierarchy_level_id().trim();
        try {
            return String.valueOf(Integer.parseInt(value));
        } catch (NumberFormatException ex) {
            return value;
        }
    }

    /**
     * 同级排序用的层级数字；空值或非数字排到最后。
     */
    private static int hierarchyLevelSortKey(orgDept dept) {
        if (dept == null || UtilString.isEmpty(dept.getDept_hierarchy_level_id())) {
            return Integer.MAX_VALUE;
        }
        try {
            return Integer.parseInt(dept.getDept_hierarchy_level_id().trim());
        } catch (NumberFormatException ex) {
            return Integer.MAX_VALUE;
        }
    }

    /**
     * 按部门 ID 去重建索引，后出现的同 ID 覆盖前面的。
     */
    private static Map<String, orgDept> indexDepartments(List<orgDept> departments) {
        Map<String, orgDept> deptById = new LinkedHashMap<String, orgDept>();
        if (departments == null) {
            return deptById;
        }
        for (int i = 0; i < departments.size(); i++) {
            orgDept dept = departments.get(i);
            if (dept != null && UtilString.isNotEmpty(dept.getId())) {
                deptById.put(dept.getId(), dept);
            }
        }
        return deptById;
    }

    /**
     * 构造 IDM 分页请求体；账号接口额外带 ClientID。
     */
    private static IdmPageQuery pageBody(final String beginDate, final String endDate, final boolean withClientId) {
        return new IdmPageQuery() {
            /**
             * 拼当前页 JSON：时间窗、页码、页大小，账号接口带 ClientID。
             */
            @Override
            public String body(int pageIndex) {
                StringBuilder body = new StringBuilder();
                body.append("{");
                if (withClientId) {
                    body.append("\"ClientID\":\"YHBPM\",");
                }
                body.append("\"StartTime\":\"").append(beginDate).append("\",");
                body.append("\"StopTime\":\"").append(endDate).append("\",");
                body.append("\"PageIndex\":").append(pageIndex).append(",");
                body.append("\"PageSize\":").append(PAGE_SIZE);
                body.append("}");
                return body.toString();
            }
        };
    }

    /**
     * IDM 分页请求体生成器。
     */
    private interface IdmPageQuery {
        /**
         * 生成指定页的 JSON 请求体。
         */
        String body(int pageIndex);
    }

    /**
     * 分页拉取 IDM 接口直到取完或达到最大页数；非 200 或空页则停止。
     */
    private static <T> List<T> fetchIdmPages(String url, IdmPageQuery query, Class<T> clazz) throws IOException {
        List<T> all = new ArrayList<T>();
        int fetched = 0;
        for (int pageIndex = 1; pageIndex <= MAX_PAGE; pageIndex++) {
            JSONObject result = postIdm(url, query.body(pageIndex));
            if (result == null) {
                break;
            }
            String code = result.getString("Code");
            String totalText = result.getString("Total");
            if (!"200".equals(code)) {
                System.err.println("IDM接口返回非200, url=" + url + ", page=" + pageIndex + ", code=" + code);
                break;
            }
            int total = parseTotal(totalText);
            if (total == 0) {
                break;
            }
            Object data = result.get("Data");
            List<T> page = data == null ? null : JSON.parseArray(JSON.toJSONString(data), clazz);
            int size = page == null ? 0 : page.size();
            System.out.println(url + " page=" + pageIndex + ", total=" + totalText + ", size=" + size);
            if (size == 0) {
                break;
            }
            all.addAll(page);
            fetched += size;
            if (size < PAGE_SIZE || (total > 0 && fetched >= total)) {
                break;
            }
        }
        return all;
    }

    /**
     * 解析 IDM 返回的 Total，空或非法返回 -1。
     */
    private static int parseTotal(String totalText) {
        if (UtilString.isEmpty(totalText)) {
            return -1;
        }
        try {
            return Integer.parseInt(totalText.trim());
        } catch (NumberFormatException ex) {
            return -1;
        }
    }

    /**
     * 向 IDM 发 POST，解析 JSON；响应体为空返回 null。
     */
    private static JSONObject postIdm(String url, String jsonBody) throws IOException {
        RequestBody body = RequestBody.create(JSON_MEDIA, jsonBody);
        Request request = new Request.Builder()
                .url(url)
                .post(body)
                .addHeader("Content-Type", "application/json")
                .addHeader("Authorization", IDM_AUTH)
                .addHeader("cache-control", "no-cache")
                .build();
        Response response = HTTP_CLIENT.newCall(request).execute();
        ResponseBody responseBody = response.body();
        try {
            if (responseBody == null) {
                return null;
            }
            String jsonData = responseBody.string();
            if (UtilString.isEmpty(jsonData)) {
                return null;
            }
            return JSONObject.parseObject(jsonData);
        } finally {
            if (responseBody != null) {
                responseBody.close();
            }
        }
    }

    /**
     * SQL 字符串转义，把单引号加倍，null 当空串。
     */
    private static String sqlValue(String value) {
        if (value == null) {
            return "";
        }
        return value.replace("'", "''");
    }

    /**
     * null 转空串，避免比较和拼接时空指针。
     */
    private static String emptyIfNull(String value) {
        return value == null ? "" : value;
    }

    /**
     * 两边都按空串处理后比较是否相等。
     */
    private static boolean sameText(String left, String right) {
        return emptyIfNull(left).equals(emptyIfNull(right));
    }

    /**
     * 同时打控制台和 AWS 日志；exception 为空只记消息。
     */
    private void logError(String message, Exception exception) {
        System.err.println(message);
        if (exception == null) {
            LogAPI.getLogger(this.getClass()).error(message);
        } else {
            LogAPI.getLogger(this.getClass()).error(message, exception);
        }
    }

    /**
     * 按部门 EXT2 负责人工号同步直属领导和单位负责人。定时入口当前未调用。
     * 注意：新代码 EXT3 存的是 dept_hierarchy_level_id，不再是原 dept_level。
     */
    private void executeDeptLeadInfoJob() {
        Map<String, Object> mapData = new HashMap<String, Object>();
        String strOrgSql = "select ID,DEPARTMENTNO,EXT2,EXT3,CLOSED from ORGDEPARTMENT " + " where COMPANYID='"
                + sqlValue(companyId(SDK.getORGAPI()))
                + "' AND PARENTDEPARTMENTID!='0' and EXT2 IS NOT NULL ORDER BY EXT3";
        List<RowMap> lsData = DBSql.getMaps(strOrgSql, mapData);
        for (RowMap rmData : lsData) {
            String strDepId = rmData.getString("ID");
            String strDepNo = rmData.getString("DEPARTMENTNO");
            String strLeadGh = rmData.getString("EXT2");
            String strDepLv = rmData.getString("EXT3");
            if (UtilString.isNotEmpty(strLeadGh)) {
                if ("4".equals(strDepLv)) {
                    syncDwfzr(strDepId, strLeadGh);
                } else {
                    syncZjLead(strDepId, strDepNo, strLeadGh);
                }
            }
        }
    }

    /**
     * 同步部门直属领导：负责人就在本部门则设部门管理者，否则用兼任映射挂管理者。
     */
    private void syncZjLead(String depId, String depNo, String leadGh) {
        String strSyncSql = "select OD.DEPARTMENTNO AS DEPARTMENTNO,OU.USERID AS USERID from ORGUSER OU,ORGDEPARTMENT OD "
                + " where OU.DEPARTMENTID=OD.ID and OU.USERNO='" + leadGh + "'";
        Map<String, Object> mapGhData = DBSql.getMap(strSyncSql, new Object[]{});
        if (null != mapGhData) {
            String strGhDepNo = mapGhData.get("DEPARTMENTNO").toString();
            String strGhUserId = mapGhData.get("USERID").toString();
            if (depNo.equals(strGhDepNo)) {
                String strXzLeadSql = "select USERID from ORGUSER where DEPARTMENTID='" + depId + "' and ISMANAGER='1'";
                String strXzLead = DBSql.getString(strXzLeadSql);
                if (UtilString.isNotEmpty(strXzLead)) {
                    if (!strXzLead.equals(strGhUserId)) {
                        SDK.getORGAPI().cancelDepartmentManager(depId, strXzLead);
                        SDK.getORGAPI().assertDepartmentManager(depId, strGhUserId);
                    }
                } else {
                    SDK.getORGAPI().assertDepartmentManager(depId, strGhUserId);
                }
            } else {
                String strXzLeadSql = "select ID,USERID from ORGUSERMAP where DEPARTMENTID='" + depId
                        + "' and ISMANAGER='1'";
                Map<String, Object> mapXzlead = DBSql.getMap(strXzLeadSql, new Object[]{});
                if (null != mapXzlead) {
                    String strXzLeadId = mapXzlead.get("ID").toString();
                    SDK.getORGAPI().removeUserMap(strXzLeadId);
                    SDK.getORGAPI().createUserMap(strGhUserId, depId, employeeRoleId(SDK.getORGAPI()), true, false);
                } else {
                    SDK.getORGAPI().createUserMap(strGhUserId, depId, employeeRoleId(SDK.getORGAPI()), true, false);
                }
            }
        }
    }

    /**
     * 同步单位负责人角色映射（ROLEID=ab2d12cd-...），已有且不是同一人则先删再建。
     */
    private void syncDwfzr(String depId, String leadGh) {
        String strSyncSql = "select USERID from ORGUSER where USERNO='" + leadGh + "'";
        String strGhUserId = DBSql.getString(strSyncSql);
        if (UtilString.isNotEmpty(strGhUserId)) {
            String strXzDwfzSql = "select ID,USERID from ORGUSERMAP where DEPARTMENTID='" + depId
                    + "' and ROLEID='ab2d12cd-6f5d-4e66-8cce-5bdfc4c1c94c'";
            Map<String, Object> mapXzDwfzr = DBSql.getMap(strXzDwfzSql, new Object[]{});
            if (null != mapXzDwfzr) {
                String strXzDwfzId = mapXzDwfzr.get("ID").toString();
                String strXzDwfzr = mapXzDwfzr.get("USERID").toString();
                if (!strXzDwfzr.equals(strGhUserId)) {
                    SDK.getORGAPI().removeUserMap(strXzDwfzId);
                    SDK.getORGAPI().createUserMap(strGhUserId, depId, "ab2d12cd-6f5d-4e66-8cce-5bdfc4c1c94c", true,
                            false);
                }
            } else {
                SDK.getORGAPI().createUserMap(strGhUserId, depId, "ab2d12cd-6f5d-4e66-8cce-5bdfc4c1c94c", true, false);
            }
        }
    }
}
