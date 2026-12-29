package com.awspaas.user.apps.tjhtgl.webservice;

import com.actionsoft.apps.resource.plugin.profile.DCPluginProfile;
import com.actionsoft.bpms.api.common.ApiUtils;
import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.ProcessInstance;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.TaskInstance;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.org.model.CompanyModel;
import com.actionsoft.bpms.org.model.DepartmentModel;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.server.bind.annotation.Controller;
import com.actionsoft.bpms.server.bind.annotation.HandlerType;
import com.actionsoft.bpms.server.bind.annotation.Mapping;
import com.actionsoft.bpms.server.bind.annotation.Param;
import com.actionsoft.bpms.server.fs.DCContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;
import com.alibaba.fastjson.JSONArray;
import com.alibaba.fastjson.JSONObject;
import org.apache.commons.lang3.StringUtils;
import org.checkerframework.checker.nullness.qual.NonNull;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.Closeable;
import java.io.File;
import java.io.IOException;
import java.io.InputStream;
import java.io.RandomAccessFile;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.file.Files;
import java.text.ParsePosition;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/**
 * 老板对接(LBDJ)合同同步到 BPM：历史与实时共用一个 OpenAPI。
 * 新建/变更：每条独立建合同审批 v3.0 实例，填单后跳到结束事件，台账写成审批完成。
 * 合同状态只写 APPLY_TYPE（0新建/1变更合同/2终止/3变更单据），不用 CON_ST 区分。
 * SQLX 一律「新建」。不依赖 src_parent_id（对方可能不传）。
 * 同一合同历次事件 src_id 不同、合同号也可能不同：先按 src_id 幂等；
 * apply_type=0/1/3 且 src_id 未落库则新开流程；apply_type=2 按合同号定位已有台账，原地改 APPLY_TYPE=2。
 * 逐条提交，部分失败返回 code=206。主表不必落 BATCH_ID。
 * 另提供只读查询 queryContract：按 src_id（可附带 ma_con_no）查是否已落库，不建流程、不改表。
 */
@Controller(type = HandlerType.OPENAPI, apiName = "SyncContractToBpmApi",
        desc = "老板对接系统(LBDJ)合同同步到BPM合同台账，支持同步与按src_id查询是否落库")
public class SyncContractToBpmApi {

    /**
     * OpenAPI 调用方 access_key，须与连接中心发布的合作伙伴一致（当前为老板对接 LBDJ）。
     */
    private static final String PARTNER_ACCESS_KEY_LBDJ = "LBDJ";
    /**
     * OpenAPI 验签密钥，与连接中心该合作伙伴的 secret 一致。
     */
    private static final String PARTNER_SECRET = "xR07DhKH9sP2k7aGz8mQ5wE1rT6yU";
    /**
     * 合同审批 v3.0 流程定义 ID。
     */
    private static final String PROCESS_DEF_ID = "obj_ef8381b637db415cad05b08175cf0b92";
    /**
     * 合同审批 v3.0 结束事件定义 ID，同步完成后跳转到此节点。
     */
    private static final String END_EVENT_DEF_ID = "obj_63cb80eaf2904a58b101d8b5ce6ca3e6";
    /**
     * 合同业务主表 BO 表名。
     */
    private static final String BO_CONTRACT_P = "BO_EU_TJHTGLP_SPD";
    /**
     * 合同履约方子表 BO 表名。
     */
    private static final String BO_CONTRACT_LY_S = "BO_EU_TJHTGLS_QSF";
    /**
     * 合同业务主表 BO 模型定义 ID，写表单 DC 附件时使用。
     */
    private static final String CONTRACT_BO_P_DEF_ID = "0d354166-a43d-46c8-821b-33565e720dc5";
    /**
     * 合同管理应用 ID。
     */
    private static final String APP_ID = "com.awspaas.user.apps.tjhtgl";
    /**
     * 默认经办人账号：对方未传 operator 时使用。
     */
    private static final String DEFAULT_JBR = "contractor";
    /**
     * 默认业务线名称：对方未传 ywx 时使用。
     */
    private static final String DEFAULT_YWX = "老板对接";
    /**
     * 默认业务单位全称（企座）。
     */
    private static final String DEFAULT_REV_COMP = "北京企座数字科技集团有限公司";
    /**
     * 默认业务单位统一社会信用代码。
     */
    private static final String DEFAULT_REV_COMP_PK = "91110105335497258Y";
    /**
     * 默认业务单位简称。
     */
    private static final String DEFAULT_REV_COMP_JC = "数字科技";
    /**
     * 默认业务单位简称 ID。
     */
    private static final String DEFAULT_REV_COMP_JCID = "SZKJ";
    /**
     * 默认业务分类。
     */
    private static final String DEFAULT_CON_TYPE = "收款业务-数科收入（标准化）";
    /**
     * 台账来源系统标识，写入 SYSTEM，并作为 SRC_ID 幂等查询条件。
     */
    private static final String DEFAULT_SYSTEM = "LBDJ";
    /**
     * 同一 src_id 串行锁分段：避免并发重推穿越“查无记录→落库”窗口重复建单。
     * 单 JVM 内有效；生产库仍建议保留 SYSTEM+SRC_ID 唯一索引兜底跨节点并发。
     */
    private static final Object[] SRC_ID_LOCKS = initSrcIdLocks();
    /**
     * 老板对接事业部在 ORGDEPARTMENT 中的主键。
     * 经办部门路径、归属单位、所属集团都按该 ID 用 ORGAPI 解析，不写死部门名称。
     */
    private static final String DEFAULT_DEPT_ID = "df51a5cd-80de-43ef-a409-6e0e0db82b32";
    /**
     * 主表多附件文件名拼接分隔符。
     */
    private static final String FILE_NAME_SEPARATOR = "@@@@";
    /**
     * 主表 ORIG_FILE（合同文本）列最大字符数，对应 NVARCHAR2(256)。
     */
    private static final int FILE_LEN_ORIG = 256;
    /**
     * 主表 ARCHIVES_FILE（存档文件）列最大字符数，对应 NVARCHAR2(256)。
     */
    private static final int FILE_LEN_ARCHIVES = 256;
    /**
     * 主表 DJ_FILE（合同附件）列最大字符数，对应 NVARCHAR2(1000)。
     */
    private static final int FILE_LEN_DJ = 1000;
    /**
     * 主表 QZSPFJ（前置审批附件）列最大字符数，对应 NVARCHAR2(3000)。
     */
    private static final int FILE_LEN_QZSPFJ = 3000;
    /**
     * 主表 OTH_FILE（其他附件）列最大字符数，对应 NVARCHAR2(4000)。
     */
    private static final int FILE_LEN_OTH = 4000;
    /**
     * 单个附件允许的最大字节数：80MB，超出则拒绝。
     */
    private static final int FILE_MAX_BYTES = 80 * 1024 * 1024;
    /**
     * 请求 JSON 中合同文本/待签署文件字段的别名，写入 ORIG_FILE。
     */
    private static final String[] FILE_KEYS_ORIG = {
            "orig_files", "origFiles", "orig_file", "合同文本", "待签署文件"};
    /**
     * 请求 JSON 中存档/已签署文件字段的别名，写入 ARCHIVES_FILE。
     */
    private static final String[] FILE_KEYS_ARCHIVES = {
            "archives_files", "archivesFiles", "archives_file", "存档文件", "已签署文件"};
    /**
     * 请求 JSON 中前置审批附件字段的别名，写入 QZSPFJ。
     */
    private static final String[] FILE_KEYS_QZSPFJ = {
            "qzsp_files", "qzspFiles", "qzspfj", "前置审批附件"};
    /**
     * 请求 JSON 中合同附件字段的别名，写入 DJ_FILE。
     */
    private static final String[] FILE_KEYS_DJ = {
            "dj_files", "djFiles", "dj_file", "attachments", "合同附件", "附件"};
    /**
     * 请求 JSON 中其他附件字段的别名，写入 OTH_FILE。
     */
    private static final String[] FILE_KEYS_OTH = {
            "oth_files", "othFiles", "oth_file"};
    /**
     * 附件超过该大小（20MB）改走 HTTP Range 分片下载。
     */
    private static final long FILE_RANGE_THRESHOLD_BYTES = 20L * 1024 * 1024;

    /**
     * HTTP Range 分片大小：每片 8MB。
     */
    private static final int FILE_RANGE_CHUNK_BYTES = 8 * 1024 * 1024;
    /**
     * 单个分片下载失败后的最大重试次数。
     */
    private static final int FILE_RANGE_MAX_RETRY = 3;
    /**
     * 单次批量请求允许的最大合同条数。
     */
    private static final int MAX_BATCH_SIZE = 50;
    /**
     * 单次请求体最大 UTF-8 字节数：128MB（可容纳单个 80MB 附件的 Base64 约 107MB 及少量元数据）。
     * 请求体已整体作为 String 传入，限制解码前内存占用，避免超大报文导致 OOM。
     */
    private static final long MAX_REQUEST_BYTES = 128L * 1024 * 1024;

    private static final Logger log = LoggerFactory.getLogger(SyncContractToBpmApi.class);

    /**
     * 对外唯一入口：历史补数与实时增量都走这一条 OpenAPI。
     * 主要逻辑：
     * 1. 校验请求体大小、access_key / 签名；
     * 2. 解析 data（单条对象、contracts/list 数组、或带 batchId 的包装对象），单次只解析一次并复用；
     * 3. 校验单批条数不超过 MAX_BATCH_SIZE；
     * 4. 逐条调用 {@link #syncOne}，单条失败不影响其他条（不整批事务）；
     * 5. 按成功/失败条数及附件失败情况返回 200 / 206 / -1，并把对方 batchId 原样回写。
     *
     * @param data      合同 JSON：一条对象，或 {batchId, contracts:[...]}
     * @param accessKey 调用方标识，须为 LBDJ
     * @param timestamp 签名时间戳
     * @param sig       签名
     * @param sigMethod 签名算法
     * @param format    返回格式
     * @return JSON 字符串，含 code、message、batchId、total、successCount、failCount、attachFailCount、data
     */
    @Mapping(value = "SyncContractToBpmApi.syncContract")
    public String syncContract(@Param(value = "data", required = true) String data,
                               @Param(value = "access_key", required = true) String accessKey,
                               @Param(value = "timestamp", required = true) String timestamp,
                               @Param(value = "sig", required = true) String sig,
                               @Param(value = "sig_method", required = true) String sigMethod,
                               @Param(value = "format", required = true) String format) {
        try {
            log.info("SyncContractToBpmApi.syncContract 收到请求, dataLen={}", data == null ? 0 : data.length());
            // UTF-8 编码字节数必然不小于字符数，先用 O(1) 的 length 判断拦截超大报文，避免全量扫描/编码计算
            if (data != null && data.length() > MAX_REQUEST_BYTES) {
                log.warn("SyncContractToBpmApi.syncContract 请求体字符数过大 chars={} limit={}", data.length(), MAX_REQUEST_BYTES);
                return error("请求体超过" + (MAX_REQUEST_BYTES / 1024 / 1024) + "MB限制：" + data.length() + "字符");
            }
            long requestBytes = data == null ? 0L : utf8Length(data);
            if (requestBytes > MAX_REQUEST_BYTES) {
                log.warn("SyncContractToBpmApi.syncContract 请求体过大 bytes={} limit={}", requestBytes, MAX_REQUEST_BYTES);
                return error("请求体超过" + (MAX_REQUEST_BYTES / 1024 / 1024) + "MB限制：" + requestBytes + "字节");
            }
            Map<String, Object> args = new HashMap<String, Object>(7);
            args.put("accessKey", accessKey);
            args.put("timestamp", timestamp);
            args.put("sigMethod", sigMethod);
            args.put("format", format);
            args.put("sig", sig);
            args.put("cmd", "SyncContractToBpmApi.syncContract");
            args.put("data", data);
            if (!"true".equals(checkSign(args))) {
                return error("签名校验失败");
            }
            String batchId = "";
            Object parsed = JSONObject.parse(data);
            if (parsed instanceof JSONObject) {
                JSONObject root = (JSONObject) parsed;
                batchId = first(root, "batchId", "batch_id", "batchNo");
            }
            // 直接复用已解析的 JSON 对象，避免 extractContracts 重新 parse 大报文
            JSONArray contracts = extractContracts(parsed);
            if (contracts.isEmpty()) {
                return error("data 中没有合同：请传对象，或 contracts/list 数组");
            }
            if (contracts.size() > MAX_BATCH_SIZE) {
                log.warn("SyncContractToBpmApi.syncContract 单批条数超限 size={} limit={}",
                        contracts.size(), MAX_BATCH_SIZE);
                return error("单批合同数量不能超过" + MAX_BATCH_SIZE + "条，本次共"
                        + contracts.size() + "条");
            }
            List<Map<String, Object>> results = new ArrayList<>();
            int successCount = 0;
            int failCount = 0;
            int attachFailCount = 0;
            for (int i = 0; i < contracts.size(); i++) {
                Map<String, Object> item;
                JSONObject one = null;
                try {
                    // 取元素和类型判断也放在单条 try 内，避免 null/字符串等异常元素拖垮整批
                    Object element = contracts.get(i);
                    if (!(element instanceof JSONObject)) {
                        throw new Exception("第" + (i + 1) + "条数据不是JSON对象");
                    }
                    one = (JSONObject) element;
                    item = syncOne(one, i);
                } catch (Exception ex) {
                    log.error("SyncContractToBpmApi 第{}条失败", i, ex);
                    if (one != null) {
                        item = failItem(i,
                                first(one, "src_id", "srcId", "SRC_ID"),
                                first(one, "src_parent_id", "srcParentId", "SRC_PARENT_ID"),
                                first(one, "ma_con_no", "conNo", "合同号", "合同编号"),
                                ex.getMessage());
                    } else {
                        item = failItem(i, "", "", "", ex.getMessage());
                    }
                }
                results.add(item);
                if (Boolean.TRUE.equals(item.get("success"))) {
                    successCount++;
                    if (Boolean.FALSE.equals(item.get("attachOk"))) {
                        attachFailCount++;
                    }
                } else {
                    failCount++;
                }
            }
            return batchResult(batchId, contracts.size(), successCount, failCount, attachFailCount, results);
        } catch (Exception e) {
            log.error("SyncContractToBpmApi.syncContract 异常", e);
            return error("系统异常：" + e.getMessage());
        }
    }

    /**
     * 只读查询合同是否已同步到 BPM 台账。
     * 主要逻辑：
     * 1. 验签（access_key 须为 LBDJ），不建流程、不改表、不补附件；
     * 2. 解析 data 中的 src_ids / src_id，可附带 ma_con_no / ma_con_nos；只查 SYSTEM=LBDJ；
     * 3. 有 src_id 先按 SRC_ID 查，没有命中再用 ma_con_no；都没有则 found=false（未同步，不是入口失败）；
     * 4. 找到则回写 bindId、spdh、apply_type、APV_ST、流程是否结束、附件是否齐；
     * 5. 找到 + 审批完成 + 流程结束 + 附件齐 → syncOk=true；附件不齐则台账在、需重推附件。
     *
     * @param data      查询 JSON：{src_ids:[...]}，或 {src_id, ma_con_no}，或 items 数组
     * @param accessKey 调用方标识，须为 LBDJ
     * @param timestamp 签名时间戳
     * @param sig       签名
     * @param sigMethod 签名算法
     * @param format    返回格式
     * @return JSON，含 code、foundCount、notFoundCount、syncOkCount、data
     */
    @Mapping(value = "SyncContractToBpmApi.queryContract")
    public String queryContract(@Param(value = "data", required = true) String data,
                                @Param(value = "access_key", required = true) String accessKey,
                                @Param(value = "timestamp", required = true) String timestamp,
                                @Param(value = "sig", required = true) String sig,
                                @Param(value = "sig_method", required = true) String sigMethod,
                                @Param(value = "format", required = true) String format) {
        try {
            log.info("SyncContractToBpmApi.queryContract 收到请求, dataLen={}",
                    data == null ? 0 : data.length());
            Map<String, Object> args = new HashMap<String, Object>(7);
            args.put("accessKey", accessKey);
            args.put("timestamp", timestamp);
            args.put("sigMethod", sigMethod);
            args.put("format", format);
            args.put("sig", sig);
            args.put("cmd", "SyncContractToBpmApi.queryContract");
            args.put("data", data);
            if (!"true".equals(checkSign(args))) {
                return error("签名校验失败");
            }
            if (data == null || data.trim().isEmpty()) {
                return error("data 不能为空：请传 src_ids 或 ma_con_no");
            }
            Object parsed = JSONObject.parse(data);
            JSONArray items = extractQueryItems(parsed);
            if (items.isEmpty()) {
                return error("data 中没有查询条件：请传 src_ids / src_id，可附带 ma_con_no");
            }
            if (items.size() > MAX_BATCH_SIZE) {
                return error("单批查询数量不能超过" + MAX_BATCH_SIZE + "条，本次共" + items.size() + "条");
            }
            List<Map<String, Object>> results = new ArrayList<Map<String, Object>>();
            int foundCount = 0;
            int notFoundCount = 0;
            int syncOkCount = 0;
            for (int i = 0; i < items.size(); i++) {
                Map<String, Object> item;
                try {
                    Object element = items.get(i);
                    if (!(element instanceof JSONObject)) {
                        throw new Exception("第" + (i + 1) + "条查询条件不是JSON对象");
                    }
                    item = queryOne((JSONObject) element, i);
                } catch (Exception ex) {
                    log.error("SyncContractToBpmApi.queryContract 第{}条失败", i, ex);
                    item = queryMissItem(i, "", "", "查询失败：" + ex.getMessage());
                }
                results.add(item);
                if (Boolean.TRUE.equals(item.get("found"))) {
                    foundCount++;
                } else {
                    notFoundCount++;
                }
                if (Boolean.TRUE.equals(item.get("syncOk"))) {
                    syncOkCount++;
                }
            }
            return queryResult(items.size(), foundCount, notFoundCount, syncOkCount, results);
        } catch (Exception e) {
            log.error("SyncContractToBpmApi.queryContract 异常", e);
            return error("系统异常：" + e.getMessage());
        }
    }

    /**
     * 处理一条合同。
     * 主要逻辑：
     * 1. 校验 src_id、合同号；规范化申请类型；src_parent_id 可空，不参与是否终止/新建的判断；
     * 2. apply_type=2 终止：不建流程，按合同号（及可选 src_id）找已有台账改 APPLY_TYPE=2；
     * 3. 按 SRC_ID 查已有台账，命中则视为同一事件重推，校验流程是否结束并补附件，不因本次 apply_type 另开单；
     * 4. apply_type=0/1/3 且 src_id 未落库：一律新开流程。变更时若能按合同号或可选 src_parent_id 找到未终止原单，只回写 OLDBINDID，找不到也照样建单；
     * 5. 校验每个签署方 CUST_NM 非空；填主表/履约方默认值（经办人 contractor、业务线老板对接、电签、企座全称、READ_LABEL=1、SFBQ=F 等）；
     * 6. 创建合同审批 v3.0、启动、落 BO、传附件、跳到结束事件；跳转后必须 isEndById=true，否则按失败回滚，不当作成功；
     * 7. 跳转后回写审批完成、APPLY_TYPE、SQLX=新建及 SRC_ID；失败则回滚本条；唯一冲突视为并发重复。
     *
     * @param src   一条合同 JSON
     * @param index 在本批次中的下标，写入返回清单
     * @return 本条成功或失败明细
     */
    private Map<String, Object> syncOne(JSONObject src, int index) throws Exception {
        String srcId = checkRequired(src, new String[]{"src_id", "srcId", "SRC_ID"}, "外部系统数据主键src_id");
        // 同一 src_id 在单 JVM 内串行处理，避免并发重推在“查无记录→建流程/落库”窗口内重复建单
        synchronized (srcIdLock(srcId)) {
            return syncOneLocked(src, index, srcId);
        }
    }

    /**
     * 已按 src_id 加锁的单条同步实现，参数校验与幂等/新建逻辑见 syncOne。
     *
     * @param src   一条合同 JSON
     * @param index 在本批次中的下标
     * @param srcId 已校验的外部系统数据主键
     * @return 本条成功或失败明细
     */
    private Map<String, Object> syncOneLocked(JSONObject src, int index, String srcId) throws Exception {
        String maConNo = checkRequired(src, new String[]{"ma_con_no", "conNo", "合同号", "合同编号", "MA_CON_NO"}, "合同号");
        String applyType = normalizeApplyType(first(src, "apply_type", "applyType", "申请类型", "APPLY_TYPE"));
        String srcParentId = first(src, "src_parent_id", "srcParentId", "SRC_PARENT_ID");
        // 申请类型用 APPLY_TYPE 区分；创建类型 SQLX 固定「新建」（字典 tjhtgl.sqlx 按 SQLX 过滤）
        String sqlx = "新建";

        if ("2".equals(applyType)) {
            return terminateInPlace(index, srcId, srcParentId, maConNo);
        }

        RowMap existed = findBySrcId(srcId);
        if (existed != null) {
            return handleExisting(existed, src, index, srcId, maConNo, applyType);
        }

        // 变更不强制 src_parent_id：同一合同可能换合同号、换 src_id。能按合同号找到未终止原单则回写 OLDBINDID
        RowMap parent = null;
        if ("1".equals(applyType) || "3".equals(applyType)) {
            parent = findRelatedForChange(srcParentId, maConNo);
            if (parent != null) {
                if ("2".equals(nvl(parent.getString("APPLY_TYPE")))) {
                    throw new Exception("该合同号对应原合同已终止，不能再次发起变更 合同号=" + maConNo);
                }
                if (!"审批完成".equals(nvl(parent.getString("APV_ST")))) {
                    throw new Exception("该合同号对应原合同审批状态不是【审批完成】（当前="
                            + nvl(parent.getString("APV_ST")) + "），不能发起变更 合同号=" + maConNo);
                }
                if (StringUtils.isEmpty(srcParentId)) {
                    srcParentId = nvl(parent.getString("SRC_ID"));
                }
            }
        }

        String jbr = first(src, "operator", "jbr", "经办人");
        if (StringUtils.isEmpty(jbr)) {
            jbr = DEFAULT_JBR;
        }
        RowMap jbrMap = DBSql.getMap(
                "select userid,userno,username,departmentid from orguser where userid='" + sql(jbr) + "'",
                new Object[]{});
        if (jbrMap == null || jbrMap.isEmpty()) {
            throw new Exception("经办人【" + jbr + "】不存在");
        }
        DepartmentModel lbdjDept = loadLbdjDepartment();
        String deptPathId = orgPathId(lbdjDept);
        String deptPathName = orgPathName(lbdjDept);
        String ownership = orgCompanyId(lbdjDept);

        String ywx = first(src, "ywx", "业务线");
        if (StringUtils.isEmpty(ywx)) {
            ywx = DEFAULT_YWX;
        }
        RowMap ywxMap = DBSql.getMap(
                "SELECT YWX,SSJT,SSJTID from BO_EU_YWXWH where ywx='" + sql(ywx) + "'",
                new Object[]{});
        if (ywxMap == null || ywxMap.isEmpty()) {
            ywxMap = DBSql.getMap(
                    "SELECT YWX,SSJT,SSJTID from " + BO_CONTRACT_P
                            + " where YWX='" + sql(ywx)
                            + "' and SSJT is not null and rownum=1",
                    new Object[]{});
        }
        String ssjt = "";
        String ssjtid = "";
        if (ywxMap != null && !ywxMap.isEmpty()) {
            ssjt = nvl(ywxMap.getString("SSJT"));
            ssjtid = nvl(ywxMap.getString("SSJTID"));
        } else {
            log.warn("业务线字典无【{}】，仍按该名称回填，所属集团留空", ywx);
        }

        String conNm = first(src, "con_nm", "conNm", "合同名称");
        if (StringUtils.isEmpty(conNm)) {
            conNm = maConNo;
        }
        String conType = first(src, "con_type_nm", "conTypeNm", "业务分类");
        if (StringUtils.isEmpty(conType)) {
            conType = DEFAULT_CON_TYPE;
        }
        String sfqzsp = first(src, "sfqzsp", "是否符合");
        if (StringUtils.isEmpty(sfqzsp) || "0".equals(sfqzsp)) {
            sfqzsp = "否";
        } else if ("1".equals(sfqzsp)) {
            sfqzsp = "是";
        }
        String keyClauses = first(src, "key_clauses", "关键条款");
        if (StringUtils.isEmpty(keyClauses)) {
            keyClauses = "无";
        }
        String filingLocale = first(src, "filing_locale", "存档地点");
        if (StringUtils.isEmpty(filingLocale)) {
            filingLocale = "电签";
        }
        String sffhtjh = first(src, "sffhtjh", "有无合同");
        if (StringUtils.isEmpty(sffhtjh)) {
            sffhtjh = "0";
        }
        String isKaikou = first(src, "is_kaikou", "开口合同");
        if (StringUtils.isEmpty(isKaikou)) {
            isKaikou = "1";
        } else if ("是".equals(isKaikou)) {
            isKaikou = "1";
        } else if ("否".equals(isKaikou)) {
            isKaikou = "0";
        }
        String sig = first(src, "sig", "签章");
        if (StringUtils.isEmpty(sig) || "公章".equals(sig)) {
            sig = "0";
        } else if ("合同章".equals(sig)) {
            sig = "1";
        }
        String copies = first(src, "copies", "份数");
        if (StringUtils.isEmpty(copies)) {
            copies = "1";
        }
        String jsSt = first(src, "js_st", "是否交印花税");
        if (StringUtils.isEmpty(jsSt) || "否".equals(jsSt)) {
            jsSt = "0";
        } else if ("是".equals(jsSt)) {
            jsSt = "1";
        }
        String htqsfh = normalizeHtqsfh(first(src, "htqsfh", "签署方式"));

        BO boP = new BO();
        boP.set("OPERATOR", jbr);
        boP.set("JBRBMNM", deptPathName);
        boP.set("BMPATH", deptPathName);
        boP.set("RESP_DEPT", deptPathId);
        boP.set("YWX", ywx);
        // 所属集团写数科集团组织主键，不用业务线字典里的名称
        if (StringUtils.isNotEmpty(ownership)) {
            ssjt = ownership;
            ssjtid = ownership;
        }
        boP.set("SSJT", ssjt);
        boP.set("SSJTID", ssjtid);
        boP.set("REV_COMP", DEFAULT_REV_COMP);
        boP.set("REV_COMP_PK", DEFAULT_REV_COMP_PK);
        boP.set("REV_COMP_JC", DEFAULT_REV_COMP_JC);
        boP.set("REV_COMP_JCID", DEFAULT_REV_COMP_JCID);
        boP.set("APPLY_TYPE", applyType);
        boP.set("SQLX", sqlx);
        boP.set("SFFHTJH", sffhtjh);
        boP.set("MA_CON_NO", maConNo);
        boP.set("CON_NM", conNm);
        boP.set("CON_TYPE_NM", conType);
        boP.set("CON_CATEGORY", "1");
        boP.set("SFQZSP", "0");
        boP.set("KEY_CLAUSES", keyClauses);
        boP.set("FILING_LOCALE", filingLocale);
        boP.set("HTQSFH", htqsfh);
        boP.set("IS_KAIKOU", isKaikou);
        boP.set("SIG", sig);
        boP.set("COPIES", copies);
        boP.set("JS_ST", jsSt);
        boP.set("SYSTEM", DEFAULT_SYSTEM);
        // BO 必填项兜底：已阅标识固定 1（已阅），同步合同不按补签处理，是否补签固定 F（否）
        boP.set("READ_LABEL", "1");
        boP.set("SFBQ", "F");
        boP.set("SRC_ID", srcId);
        boP.set("SRC_PARENT_ID", srcParentId);
        boP.set("APV_ST", "审批完成");
        // CON_ST 仅作表单默认（有效），业务状态以 APPLY_TYPE 为准
        boP.set("CON_ST", "有效");
        fillProjectFields(boP, src);
        String conAmt = first(src, "con_amt", "conAmt", "合同金额");
        if (StringUtils.isNotEmpty(conAmt)) {
            boP.set("CON_AMT", conAmt);
        }
        Date signDt = parseDate(first(src, "sign_dt", "signDt", "签订日期", "签署日期"));
        Date effDt = parseDate(first(src, "eff_dt", "effDt", "生效日期"));
        if (signDt != null) {
            boP.set("SIGN_DT", signDt);
        }
        if (effDt != null) {
            boP.set("EFF_DT", effDt);
        }
        fillExpDt(boP, src, effDt);
        boP.set("DJCJRQ", new Date());
        if (StringUtils.isNotEmpty(ownership)) {
            boP.set("OWNERSHIP", ownership);
        }
        if (parent != null) {
            boP.set("OLDBINDID", parent.getString("BINDID"));
            boP.set("OLDID", parent.getString("ID"));
        }

        JSONArray signers = extractSigners(src);
        if (signers.isEmpty()) {
            JSONObject firstParty = new JSONObject();
            firstParty.put("cust_nm", DEFAULT_REV_COMP);
            firstParty.put("cust_code", DEFAULT_REV_COMP_PK);
            firstParty.put("role", "收款方");
            signers.add(firstParty);
        }
        List<BO> qsfList = new ArrayList<>();
        for (int i = 0; i < signers.size(); i++) {
            JSONObject s = signers.getJSONObject(i);
            BO qsf = new BO();
            String custNm = first(s, "cust_nm", "custNm", "name", "合同签署方", "签署方名称");
            // 履约方子表 CUST_NM 为 BO 必填项：任一行缺失时抛出异常，由外层按单条失败返回
            if (StringUtils.isEmpty(custNm)) {
                throw new Exception("第" + (i + 1) + "个签署方CUST_NM（合同签署方）不能为空");
            }
            String custCode = first(s, "cust_code", "custCode", "code", "编号", "统一社会信用代码", "身份证号");
            String role = first(s, "role", "f_qxdcq97k", "交易角色");
            if (StringUtils.isEmpty(role)) {
                role = i == 0 ? "收款方" : "付款方";
            }
            qsf.set("CUST_NM", custNm);
            qsf.set("CUST_CODE", custCode);
            qsf.set("F_QXDCQ97K", role);
            qsf.set("SIGNER", first(s, "signer", "签署人"));
            qsf.set("YWX", ywx);
            qsf.set("CON_TYPE_NM", conType);
            qsf.set("CON_NO", maConNo);
            String je = first(s, "je", "amount", "金额");
            if (StringUtils.isNotEmpty(je)) {
                qsf.set("JE", je);
            }
            String dkm = first(s, "dkm", "对款码");
            if (StringUtils.isNotEmpty(dkm)) {
                qsf.set("DKM", dkm);
            }
            qsfList.add(qsf);
        }
        // 主表签署方 CON_PTY = 子表 CUST_NM 用 | 拼接，与表单 !@sqlSet(...,|) 一致
        boP.set("CON_PTY", joinCustNm(qsfList));

        String spdh = nextSpdh();
        boP.set("SPDH", spdh);

        UserContext uc = UserContext.fromUID(jbr);
        String title = "【合同审批】" + conNm + " " + maConNo;
        String bindId = null;
        boolean mainBoCreated = false;
        boolean childBoCreated = false;
        List<DCContext> uploadedDcs = new ArrayList<>();
        boolean attachOk;
        int attachDeclared;
        int attachSuccess;
        int attachFail;
        try {
            // 流程创建也纳入统一 try，创建失败或后续步骤失败都走同一套回滚与错误处理
            ProcessInstance processInstance = SDK.getProcessAPI().createProcessInstance(
                    PROCESS_DEF_ID, jbr, title);
            if (processInstance == null || StringUtils.isEmpty(processInstance.getId())) {
                throw new Exception("创建合同审批流程实例失败：返回流程实例为空");
            }
            bindId = processInstance.getId();
            List<TaskInstance> activeTasks = SDK.getProcessAPI().start(processInstance).fetchActiveTasks();
            if (activeTasks == null || activeTasks.isEmpty() || activeTasks.get(0) == null
                    || StringUtils.isEmpty(activeTasks.get(0).getId())) {
                throw new Exception("启动合同审批流程后没有活动任务，无法继续提交 BINDID=" + bindId);
            }
            TaskInstance taskInst = activeTasks.get(0);
            SDK.getProcessAPI().setTrash(processInstance.getId(), false);
            SDK.getTaskAPI().setTrash(taskInst.getId(), false);
            SDK.getBOAPI().create(BO_CONTRACT_P, boP, processInstance, uc);
            mainBoCreated = true;
            if (!qsfList.isEmpty()) {
                SDK.getBOAPI().create(BO_CONTRACT_LY_S, qsfList, processInstance, uc);
                childBoCreated = true;
            }
            refreshConPty(bindId, joinCustNm(qsfList));
            UploadOutcome uploadOutcome = uploadAllFiles(src, processInstance, taskInst, boP, jbr, uploadedDcs);
            attachOk = uploadOutcome.attachOk;
            attachDeclared = uploadOutcome.declaredCount;
            attachSuccess = uploadOutcome.successCount;
            attachFail = uploadOutcome.failCount;
            SDK.getTaskAPI().commitComment(taskInst.getId(), jbr, "提交", "LBDJ同步自动结束", true);
            SDK.getTaskAPI().jumpActivity(taskInst.getId(), jbr, END_EVENT_DEF_ID);
            restoreAfterJump(bindId, srcId, srcParentId, maConNo, applyType, spdh, htqsfh);
            // 未落到 end 不能当成功：否则对方会按成功处理，重推又被 handleExisting 判失败
            if (!SDK.getProcessAPI().isEndById(bindId)) {
                throw new Exception("流程未落到end（BINDID=" + bindId + "），请检查结束事件跳转");
            }
        } catch (Exception ex) {
            List<String> rollbackErrors = rollbackCreated(bindId, jbr, uploadedDcs,
                    mainBoCreated, childBoCreated);
            if (isUniqueConflict(ex)) {
                RowMap raced = findBySrcId(srcId);
                if (raced != null) {
                    Map<String, Object> existing = handleExisting(raced, src, index, srcId, maConNo, applyType);
                    if (!rollbackErrors.isEmpty()) {
                        log.error("并发重复处理时本次回滚失败 srcId={} bindId={} errors={}",
                                srcId, bindId, rollbackErrors);
                        existing.put("message", nvl((String) existing.get("message"))
                                + "；本次并发流程回滚异常：" + joinMessages(rollbackErrors));
                    }
                    return existing;
                }
            }
            if (!rollbackErrors.isEmpty()) {
                log.error("SyncContractToBpmApi 回滚未完成 srcId={} bindId={} errors={}",
                        srcId, bindId, rollbackErrors, ex);
                throw new Exception(nvl(ex.getMessage()) + "；回滚未完成（bindId=" + nvl(bindId)
                        + "）：" + joinMessages(rollbackErrors), ex);
            }
            throw ex;
        }
        Map<String, Object> ok = successItem(index, srcId, srcParentId, maConNo, bindId, spdh, applyType, attachOk);
        if (!attachOk) {
            ok.put("message", "台账已落库，附件失败" + attachFail + "个（共声明" + attachDeclared
                    + "个，成功" + attachSuccess + "个）");
        }
        return ok;
    }

    /**
     * 幂等命中已存在的 LBDJ 台账时，校验该单是否真正处理完整，并尽量修复可修复项。
     * 主要逻辑：
     * 1. BINDID 为空、流程实例不存在或流程未结束：直接返回单条失败并说明原因，不当作成功；
     * 2. 流程已结束但 APV_ST 不是「审批完成」：按同步口径修复审批状态及关键字段；
     * 3. 校验履约方子表至少存在一条记录，缺失说明可能为回滚残留，返回失败要求人工核查；
     * 4. 按本次请求声明的附件核对主表附件字段：已存在的不重复上传，缺失的补传；补传后仍失败则 attachOk=false；
     * 5. 仅当流程结束、APV_ST 已为审批完成且附件完整时，才返回 attachOk=true。
     *
     * @param existed   已存在台账记录
     * @param src       本次请求的合同 JSON，用于核对和补传附件
     * @param index     批次下标
     * @param srcId     对方主键
     * @param maConNo   本次请求合同号
     * @param applyType 本次规范后的申请类型
     * @return 本条校验/修复后的结果明细
     */
    private Map<String, Object> handleExisting(RowMap existed, JSONObject src, int index,
                                               String srcId, String maConNo, String applyType) throws Exception {
        String bindId = nvl(existed.getString("BINDID"));
        String storedParentId = nvl(existed.getString("SRC_PARENT_ID"));
        String storedMaConNo = nvl(existed.getString("MA_CON_NO"));
        if (StringUtils.isEmpty(storedMaConNo)) {
            storedMaConNo = maConNo;
        }
        String storedApplyType = nvl(existed.getString("APPLY_TYPE"));
        String storedHtqsfh = normalizeHtqsfh(nvl(existed.getString("HTQSFH")));
        String spdh = nvl(existed.getString("SPDH"));
        String apvSt = nvl(existed.getString("APV_ST"));
        if (StringUtils.isEmpty(bindId)) {
            throw new Exception("已存在台账但BINDID为空，无法确认流程和附件状态，请人工核查：SRC_ID=" + srcId);
        }
        boolean ended;
        try {
            ended = SDK.getProcessAPI().isEndById(bindId);
        } catch (Exception e) {
            throw new Exception("已存在台账但查询流程状态失败（BINDID=" + bindId + "）：" + e.getMessage(), e);
        }
        if (!ended) {
            throw new Exception("已存在台账但流程未结束（APV_ST=" + apvSt + "，BINDID=" + bindId
                    + "），请人工检查流程实例后重试");
        }
        StringBuilder repairMsg = new StringBuilder();
        if (!"审批完成".equals(apvSt)) {
            restoreAfterJump(bindId, srcId, storedParentId, storedMaConNo, storedApplyType, spdh,
                    storedHtqsfh);
            repairMsg.append("审批状态已由【").append(apvSt).append("】修复为【审批完成】");
        }
        int childCount = DBSql.getInt("select count(1) CNT from " + BO_CONTRACT_LY_S
                + " where BINDID='" + sql(bindId) + "'", "CNT");
        if (childCount <= 0) {
            throw new Exception("已存在台账但履约方子表无数据（BINDID=" + bindId
                    + "），疑似回滚残留，请人工核查");
        }
        BO boP;
        try {
            boP = SDK.getBOAPI().query(BO_CONTRACT_P).detailByBindId(bindId);
        } catch (Exception e) {
            throw new Exception("已存在台账但读取主表BO失败（BINDID=" + bindId + "）：" + e.getMessage(), e);
        }
        if (boP == null) {
            throw new Exception("已存在台账但读取主表BO为空（BINDID=" + bindId + "）");
        }
        ProcessInstance processInstance;
        try {
            processInstance = SDK.getProcessAPI().getInstanceById(bindId);
        } catch (Exception e) {
            throw new Exception("已存在台账但读取流程实例失败（BINDID=" + bindId + "）：" + e.getMessage(), e);
        }
        if (processInstance == null) {
            throw new Exception("已存在台账但流程实例不存在（BINDID=" + bindId + "），请人工核查残留数据");
        }
        String jbr = nvl(existed.getString("OPERATOR"));
        if (StringUtils.isEmpty(jbr)) {
            jbr = first(src, "operator", "jbr", "经办人");
            if (StringUtils.isEmpty(jbr)) {
                jbr = DEFAULT_JBR;
            }
        }
        List<DCContext> repairedDcs = new ArrayList<DCContext>();
        UploadOutcome repair;
        try {
            repair = repairAllFiles(src, processInstance, boP, jbr, repairedDcs);
        } catch (Exception e) {
            List<String> cleanupErrors = cleanupUploadedDc(repairedDcs);
            if (!cleanupErrors.isEmpty()) {
                log.error("幂等补传失败后清理DC附件未完成 bindId={} errors={}", bindId, cleanupErrors, e);
            }
            throw e;
        }
        boolean attachOk = repair.attachOk;
        Map<String, Object> ok = successItem(index, srcId, storedParentId, storedMaConNo, bindId, spdh,
                StringUtils.isNotEmpty(storedApplyType) ? storedApplyType : applyType, attachOk);
        if (!attachOk) {
            ok.put("message", "已存在台账，补传附件失败" + repair.failCount + "个（共声明"
                    + repair.declaredCount + "个，成功" + repair.successCount + "个）"
                    + (repairMsg.length() > 0 ? "；" + repairMsg : ""));
        } else if (repair.uploadedCount > 0) {
            ok.put("message", "已存在，幂等返回（已补传附件" + repair.uploadedCount + "个"
                    + (repairMsg.length() > 0 ? "；" + repairMsg : "") + "）");
        } else if (repairMsg.length() > 0) {
            ok.put("message", "已存在，幂等返回（" + repairMsg + "）");
        } else {
            ok.put("message", "已存在，幂等校验通过");
        }
        return ok;
    }

    /**
     * 终止合同：不新开流程、不插新主表行，按已有台账把 APPLY_TYPE 改为 2。
     * 主要逻辑：
     * 1. 不依赖 src_parent_id。定位顺序：可选 src_parent_id → 本条 src_id → 本次合同号（SYSTEM=LBDJ）；
     * 2. 按合同号命中时，同一合同号下未终止的台账全部改为 2（变更若沿用旧号会有多行）；
     * 3. 已全部是 2 则幂等成功；更新后校验影响行数；
     * 4. 终止事件自己的 src_id 不覆盖原单 SRC_ID；SQLX 保持「新建」。
     * 合同号已换成新号时，对方必须传要停掉的那张单的合同号，否则按新号找不到旧号那一行。
     *
     * @param index       批次下标
     * @param srcId       终止事件主键，仅回写给对方
     * @param srcParentId 可选，有则优先按它定位
     * @param maConNo     本次合同号，无父 id 时用它定位
     * @return 本条结果，bindId/spdh 取被终止台账
     */
    private Map<String, Object> terminateInPlace(int index, String srcId,
                                                 String srcParentId, String maConNo) throws Exception {
        List<RowMap> targets = new ArrayList<RowMap>();
        if (StringUtils.isNotEmpty(srcParentId)) {
            RowMap byParent = findBySrcId(srcParentId);
            if (byParent != null) {
                targets.add(byParent);
            }
        }
        if (targets.isEmpty()) {
            RowMap bySrc = findBySrcId(srcId);
            if (bySrc != null) {
                targets.add(bySrc);
            }
        }
        if (targets.isEmpty()) {
            targets.addAll(findByMaConNo(maConNo));
        }
        if (targets.isEmpty()) {
            throw new Exception("终止失败：按src_id/合同号找不到已有台账 src_id=" + srcId
                    + "，合同号=" + maConNo);
        }
        int updatedTotal = 0;
        RowMap last = targets.get(0);
        for (RowMap target : targets) {
            String bindId = nvl(target.getString("BINDID"));
            if (StringUtils.isEmpty(bindId)) {
                throw new Exception("终止失败：原合同 BINDID 为空，合同号=" + maConNo);
            }
            if ("2".equals(nvl(target.getString("APPLY_TYPE")))) {
                last = target;
                continue;
            }
            int updated = DBSql.update("update " + BO_CONTRACT_P
                    + " set APPLY_TYPE='2', SQLX='新建'"
                    + " where BINDID='" + sql(bindId) + "'");
            if (updated <= 0) {
                throw new Exception("终止失败：更新原合同状态影响行数为" + updated
                        + "，BINDID=" + bindId + "，请核查原合同是否仍存在");
            }
            updatedTotal++;
            last = target;
        }
        Map<String, Object> ok = successItem(index, srcId, nvl(srcParentId),
                nvl(last.getString("MA_CON_NO")), last.getString("BINDID"),
                last.getString("SPDH"), "2", true);
        if (updatedTotal == 0) {
            ok.put("message", "原合同已终止，幂等返回");
        } else if (updatedTotal > 1) {
            ok.put("message", "原合同已终止（共" + updatedTotal + "条，合同号=" + maConNo + "）");
        } else {
            ok.put("message", "原合同已终止");
        }
        return ok;
    }

    /**
     * 流程跳到结束事件后，部分节点可能改写合同号、审批状态等，这里再刷回同步口径。
     * 主要逻辑：按 BINDID 更新主表，固定审批完成、APPLY_TYPE、SQLX=新建、SYSTEM=LBDJ，
     * 并写回 SRC_ID / SRC_PARENT_ID / 合同号 / 审批单号 / 电签默认值。不靠 CON_ST 表示业务状态。
     *
     * @param bindId      流程实例 ID
     * @param srcId       对方主键
     * @param srcParentId 可选父主键，无则写空
     * @param maConNo     对方合同号
     * @param applyType   0/1/3
     * @param spdh        本条审批单号
     * @param htqsfh      签署方式：0=线下，1=电签
     */
    private void restoreAfterJump(String bindId, String srcId, String srcParentId,
                                  String maConNo, String applyType, String spdh, String htqsfh) {
        String conPty = joinConPtyFromQsf(bindId);
        DBSql.update("UPDATE " + BO_CONTRACT_P
                + " SET MA_CON_NO='" + sql(maConNo)
                + "', APV_ST='审批完成'"
                + ", SYSTEM='" + sql(DEFAULT_SYSTEM) + "'"
                + ", SRC_ID='" + sql(srcId) + "'"
                + ", SRC_PARENT_ID='" + sql(nvl(srcParentId)) + "'"
                + ", APPLY_TYPE='" + sql(applyType) + "'"
                + ", SQLX='新建'"
                + ", HTQSFH='" + sql(normalizeHtqsfh(htqsfh)) + "'"
                + ", FILING_LOCALE='电签合同，无纸质合同存档'"
                + ", REV_COMP='" + sql(DEFAULT_REV_COMP) + "'"
                + ", REV_COMP_PK='" + sql(DEFAULT_REV_COMP_PK) + "'"
                + ", SPDH='" + sql(spdh) + "'"
                + ", CON_PTY='" + sql(conPty) + "'"
                + " WHERE BINDID='" + sql(bindId) + "'");
    }

    /**
     * 把履约方子表 CUST_NM 按 | 拼成主表 CON_PTY。
     * 主要逻辑：与表单默认 !@sqlSet(select CUST_NM from BO_EU_TJHTGLS_QSF where bindid=...,|) 以及
     * 经办人节点完成后的拼接规则一致，例如 A公司|B公司|C公司。
     *
     * @param qsfList 即将或已经写入的签署方行
     * @return 拼接串，无名称则空串
     */
    private static String joinCustNm(List<BO> qsfList) {
        StringBuilder pty = new StringBuilder();
        if (qsfList == null) {
            return "";
        }
        for (BO bo : qsfList) {
            String nm = nvl(bo.getString("CUST_NM")).trim();
            if (StringUtils.isEmpty(nm)) {
                continue;
            }
            if (pty.length() > 0) {
                pty.append("|");
            }
            pty.append(nm);
        }
        return pty.toString();
    }

    /**
     * 从已落库的履约方子表按 BINDID 读取 CUST_NM 并拼接 CON_PTY。
     *
     * @param bindId 流程实例 ID
     * @return 如 用友网络科技股份有限公司北京分公司|用友网络科技股份有限公司|天九共享控股集团有限公司
     */
    private String joinConPtyFromQsf(String bindId) {
        if (StringUtils.isEmpty(bindId)) {
            return "";
        }
        List<RowMap> rows = DBSql.getMaps(
                "select CUST_NM from " + BO_CONTRACT_LY_S
                        + " where BINDID='" + sql(bindId) + "'"
                        + " order by CREATEDATE, ID",
                new Object[]{});
        StringBuilder pty = new StringBuilder();
        if (rows == null) {
            return "";
        }
        for (RowMap row : rows) {
            String nm = nvl(row.getString("CUST_NM")).trim();
            if (StringUtils.isEmpty(nm)) {
                continue;
            }
            if (pty.length() > 0) {
                pty.append("|");
            }
            pty.append(nm);
        }
        return pty.toString();
    }

    /**
     * 子表落库后回写主表 CON_PTY。
     * 主要逻辑：优先用库里的 CUST_NM 拼接；查不到时用本次内存中的签署方名称，避免公式在子表写入前算空。
     *
     * @param bindId   流程实例 ID
     * @param fallback 子表尚未可读时的备用拼接串
     */
    private void refreshConPty(String bindId, String fallback) {
        String pty = joinConPtyFromQsf(bindId);
        if (StringUtils.isEmpty(pty)) {
            pty = nvl(fallback);
        }
        if (StringUtils.isEmpty(pty) || StringUtils.isEmpty(bindId)) {
            return;
        }
        DBSql.update("UPDATE " + BO_CONTRACT_P
                + " SET CON_PTY='" + sql(pty) + "'"
                + " WHERE BINDID='" + sql(bindId) + "'");
    }

    /**
     * 按字段分别上传本条合同的全部附件，并回写主表文件名。
     * 主要逻辑：
     * 合同文本→ORIG_FILE（未盖章），存档文件→ARCHIVES_FILE（盖章），
     * 前置审批→QZSPFJ（有则 SFQZSP=是），合同附件→DJ_FILE，其它→OTH_FILE。
     * 汇总各字段的声明数、成功数、失败数；只要有一个声明附件失败，attachOk 即为 false，台账仍保留。
     *
     * @return 附件上传汇总结果
     */
    private UploadOutcome uploadAllFiles(JSONObject src, ProcessInstance processInstance,
                                         TaskInstance taskInst, BO boP, String jbr,
                                         List<DCContext> uploadedDcs) {
        // 合同文本
        FieldUploadResult orig = uploadField(src, processInstance, taskInst, boP, jbr, "ORIG_FILE",
                FILE_KEYS_ORIG, uploadedDcs);
        // 存档文件
        FieldUploadResult arch = uploadField(src, processInstance, taskInst, boP, jbr, "ARCHIVES_FILE",
                FILE_KEYS_ARCHIVES, uploadedDcs);
        FieldUploadResult qz = uploadField(src, processInstance, taskInst, boP, jbr, "QZSPFJ",
                FILE_KEYS_QZSPFJ, uploadedDcs);
        FieldUploadResult dj = uploadField(src, processInstance, taskInst, boP, jbr, "DJ_FILE",
                FILE_KEYS_DJ, uploadedDcs);
        FieldUploadResult oth = uploadField(src, processInstance, taskInst, boP, jbr, "OTH_FILE",
                FILE_KEYS_OTH, uploadedDcs);
        int declared = orig.declaredCount + arch.declaredCount + qz.declaredCount
                + dj.declaredCount + oth.declaredCount;
        int success = orig.successCount + arch.successCount + qz.successCount
                + dj.successCount + oth.successCount;
        int fail = orig.failCount + arch.failCount + qz.failCount + dj.failCount + oth.failCount;
        int uploaded = orig.uploadedCount + arch.uploadedCount + qz.uploadedCount
                + dj.uploadedCount + oth.uploadedCount;
        boolean changed = false;
        if (StringUtils.isNotEmpty(orig.names)) {
            boP.set("ORIG_FILE", orig.names);
            changed = true;
        }
        if (StringUtils.isNotEmpty(arch.names)) {
            boP.set("ARCHIVES_FILE", arch.names);
            changed = true;
        }
        if (StringUtils.isNotEmpty(qz.names)) {
            boP.set("QZSPFJ", qz.names);
            if (StringUtils.isEmpty(boP.getString("SFQZSP")) || "否".equals(boP.getString("SFQZSP"))) {
                boP.set("SFQZSP", "是");
            }
            changed = true;
        }
        if (StringUtils.isNotEmpty(dj.names)) {
            boP.set("DJ_FILE", dj.names);
            changed = true;
        }
        if (StringUtils.isNotEmpty(oth.names)) {
            boP.set("OTH_FILE", oth.names);
            changed = true;
        }
        if (changed) {
            SDK.getBOAPI().update(BO_CONTRACT_P, boP);
        }
        return new UploadOutcome(fail == 0, declared, success, fail, uploaded);
    }

    /**
     * 幂等命中时按本次请求核对并补传附件。
     * 主要逻辑：
     * 1. 对五个附件字段分别比较主表已保存文件名与本次声明，已存在的同名附件不重复上传；
     * 2. 缺失的附件按新上传同样的规则校验容量、下载并写 DC，成功后追加到字段文件名后；
     * 3. 仅当本次声明的全部附件都已在主表存在或补传成功时，attachOk 才为 true。
     * 补传发生在流程已结束后：没有活动任务，写 DC 只用流程实例上的 startTaskInstId，
     * 不传 TaskInstance，也不去 fetchActiveTasks。
     *
     * @return 附件核对/补传汇总结果
     */
    private UploadOutcome repairAllFiles(JSONObject src, ProcessInstance processInstance,
                                         BO boP, String jbr, List<DCContext> uploadedDcs) {
        // 合同文本
        FieldUploadResult orig = repairField(src, processInstance, boP, jbr, "ORIG_FILE",
                FILE_KEYS_ORIG, uploadedDcs);
        // 存档文件
        FieldUploadResult arch = repairField(src, processInstance, boP, jbr, "ARCHIVES_FILE",
                FILE_KEYS_ARCHIVES, uploadedDcs);
        // 前置审批附件
        FieldUploadResult qz = repairField(src, processInstance, boP, jbr, "QZSPFJ",
                FILE_KEYS_QZSPFJ, uploadedDcs);
        FieldUploadResult dj = repairField(src, processInstance, boP, jbr, "DJ_FILE",
                FILE_KEYS_DJ, uploadedDcs);
        FieldUploadResult oth = repairField(src, processInstance, boP, jbr, "OTH_FILE",
                FILE_KEYS_OTH, uploadedDcs);
        int declared = orig.declaredCount + arch.declaredCount + qz.declaredCount
                + dj.declaredCount + oth.declaredCount;
        int success = orig.successCount + arch.successCount + qz.successCount
                + dj.successCount + oth.successCount;
        int fail = orig.failCount + arch.failCount + qz.failCount + dj.failCount + oth.failCount;
        int uploaded = orig.uploadedCount + arch.uploadedCount + qz.uploadedCount
                + dj.uploadedCount + oth.uploadedCount;
        boolean changed = false;
        if (StringUtils.isNotEmpty(orig.names)) {
            boP.set("ORIG_FILE", orig.names);
            changed = true;
        }
        if (StringUtils.isNotEmpty(arch.names)) {
            boP.set("ARCHIVES_FILE", arch.names);
            changed = true;
        }
        if (StringUtils.isNotEmpty(qz.names)) {
            boP.set("QZSPFJ", qz.names);
            String sfqz = boP.getString("SFQZSP");
            if (StringUtils.isEmpty(sfqz) || "否".equals(sfqz)) {
                boP.set("SFQZSP", "是");
            }
            changed = true;
        }
        if (StringUtils.isNotEmpty(dj.names)) {
            boP.set("DJ_FILE", dj.names);
            changed = true;
        }
        if (StringUtils.isNotEmpty(oth.names)) {
            boP.set("OTH_FILE", oth.names);
            changed = true;
        }
        if (changed) {
            SDK.getBOAPI().update(BO_CONTRACT_P, boP);
        }
        return new UploadOutcome(fail == 0, declared, success, fail, uploaded);
    }

    /**
     * 上传某一个 BO 附件字段下的文件列表。
     * 主要逻辑（对齐 BpmSyncYGApiDeclare）：
     * 1. 从 JSON 取出数组/对象/URL 字符串；
     * 2. 校验单个文件名及拼接后的总长度不超过字段实际容量，超限直接按该附件失败处理，不截断文件名、不写 DC；
     * 3. 优先 fileUrl 服务端下载，否则 fileStream Base64 解码；
     * 4. 写入表单 DC（!form-ui-file-），成功文件名用 @@@@ 完整拼接；
     * 5. 按声明文件数统计成功数和失败数，任何单个文件失败都计入 failCount。
     *
     * @param boItemName 主表附件字段名，如 ORIG_FILE
     * @param keys       对方 JSON 里可能的键名
     * @return 该字段的上传结果，names 为成功文件名完整拼接串
     */
    private FieldUploadResult uploadField(JSONObject src, ProcessInstance processInstance, TaskInstance taskInst,
                                          BO boP, String jbr, String boItemName, String[] keys,
                                          List<DCContext> uploadedDcs) {
        JSONArray files = extractFiles(src, keys);
        if (files == null || files.isEmpty()) {
            return new FieldUploadResult("", 0, 0, 0, 0);
        }
        StringBuilder names = new StringBuilder();
        int maxNameLength = fileFieldMaxLength(boItemName);
        int declared = files.size();
        int ok = 0;
        for (int i = 0; i < declared; i++) {
            String fileName = "";
            try {
                // 附件元素类型判断也放在单文件 try 内，单个坏元素只计为附件失败
                Object element = files.get(i);
                if (!(element instanceof JSONObject)) {
                    throw new Exception("第" + (i + 1) + "个附件不是JSON对象");
                }
                JSONObject attach = (JSONObject) element;
                fileName = resolveAttachmentName(attach, boItemName, i);
                // 不截断文件名：单个文件名超长或拼接后超过字段容量时，该附件计为失败且不写 DC
                checkFileNameCapacity(boItemName, fileName, names, maxNameLength);
                writeAttachmentToDC(attach, fileName, processInstance, taskInst, boP, jbr, boItemName,
                        uploadedDcs);
                if (names.length() > 0) {
                    names.append(FILE_NAME_SEPARATOR);
                }
                names.append(fileName);
                ok++;
            } catch (Exception e) {
                log.error("附件上传失败 field={} name={} index={}", boItemName, fileName, i, e);
            }
        }
        return new FieldUploadResult(ok > 0 ? names.toString() : "", declared, ok, declared - ok, ok);
    }

    /**
     * 幂等命中时核对并补传某一个 BO 附件字段下的文件。
     * 主要逻辑：
     * 1. 读取主表字段中已保存的文件名列表，同名附件按已上传处理，不重复下载和写 DC；
     * 2. 本次声明但字段中不存在的附件，按与首次上传相同的容量校验和下载/写 DC 规则补传；
     * 3. 补传成功的文件名按 @@@@ 追加到已有文件名之后，已有但本次未声明的保留不动；
     * 4. 返回旧的声明/成功/失败统计以及本次实际补传数量，names 仅在发生变化时返回完整新值。
     *
     * @param boItemName 主表附件字段名
     * @param keys       对方 JSON 里可能的键名
     * @return 该字段的核对/补传结果
     */
    private FieldUploadResult repairField(JSONObject src, ProcessInstance processInstance,
                                          BO boP, String jbr, String boItemName, String[] keys,
                                          List<DCContext> uploadedDcs) {
        JSONArray files = extractFiles(src, keys);
        if (files == null || files.isEmpty()) {
            return new FieldUploadResult("", 0, 0, 0, 0);
        }
        String existing = nvl(boP.getString(boItemName));
        StringBuilder names = new StringBuilder(existing);
        Map<String, Integer> remain = new HashMap<String, Integer>();
        for (String name : splitFileNames(existing)) {
            Integer count = remain.get(name);
            remain.put(name, count == null ? 1 : count + 1);
        }
        int maxNameLength = fileFieldMaxLength(boItemName);
        int declared = files.size();
        int ok = 0;
        int uploadedNow = 0;
        boolean changed = false;
        for (int i = 0; i < declared; i++) {
            String fileName = "";
            try {
                Object element = files.get(i);
                if (!(element instanceof JSONObject)) {
                    throw new Exception("第" + (i + 1) + "个附件不是JSON对象");
                }
                JSONObject attach = (JSONObject) element;
                fileName = resolveAttachmentName(attach, boItemName, i);
                Integer count = remain.get(fileName);
                if (count != null && count > 0) {
                    remain.put(fileName, count - 1);
                    ok++;
                    continue;
                }
                checkFileNameCapacity(boItemName, fileName, names, maxNameLength);
                writeAttachmentToDC(attach, fileName, processInstance, null, boP, jbr, boItemName,
                        uploadedDcs);
                if (names.length() > 0) {
                    names.append(FILE_NAME_SEPARATOR);
                }
                names.append(fileName);
                uploadedNow++;
                changed = true;
                ok++;
            } catch (Exception e) {
                log.error("附件补传失败 field={} name={} index={}", boItemName, fileName, i, e);
            }
        }
        return new FieldUploadResult(changed ? names.toString() : "", declared, ok, declared - ok, uploadedNow);
    }

    /**
     * 解析附件文件名：优先 fileName/file_name/name，缺省时从 fileUrl 路径截取或无地址则按字段名生成。
     */
    private String resolveAttachmentName(JSONObject attach, String boItemName, int i) {
        String fileName = first(attach, "fileName", "file_name", "name");
        if (StringUtils.isEmpty(fileName)) {
            fileName = guessFileName(first(attach, "fileUrl", "file_url", "url"), boItemName, i);
        }
        return fileName;
    }

    /**
     * 校验单个文件名以及用 @@@@ 追加到当前拼接串后的总长度不超过字段容量，不截断文件名。
     */
    private static void checkFileNameCapacity(String boItemName, String fileName, StringBuilder names,
                                              int maxNameLength) throws Exception {
        if (fileName.length() > maxNameLength) {
            throw new Exception("附件文件名长度" + fileName.length()
                    + "超过字段" + boItemName + "容量" + maxNameLength + "：" + fileName);
        }
        int separatorLength = names.length() > 0 ? FILE_NAME_SEPARATOR.length() : 0;
        if (names.length() + separatorLength + fileName.length() > maxNameLength) {
            throw new Exception("附件文件名拼接后超过字段" + boItemName + "容量"
                    + maxNameLength + "，无法继续保存：" + fileName);
        }
    }

    /**
     * 下载或解码单个附件并写入表单 DC，不负责文件名拼接和 BO 字段回写。
     */
    private void writeAttachmentToDC(JSONObject attach, String fileName, ProcessInstance processInstance,
                                     TaskInstance taskInst, BO boP, String jbr, String boItemName,
                                     List<DCContext> uploadedDcs) throws Exception {
        String fileUrl = first(attach, "fileUrl", "file_url", "url");
        String fileStream = attach.getString("fileStream");
        DownloadSource downloaded = null;
        try {
            if (StringUtils.isNotEmpty(fileUrl)) {
                downloaded = downloadUrl(fileUrl);
            } else if (StringUtils.isNotEmpty(fileStream)) {
                downloaded = DownloadSource.fromBytes(decodeBase64WithLimit(fileStream));
            } else {
                throw new Exception("附件缺少fileUrl/fileStream");
            }
            JSONObject groupValue = new JSONObject();
            groupValue.put("processInstId", processInstance.getId());
            String startTaskId = processInstance.getStartTaskInstId();
            if (StringUtils.isEmpty(startTaskId) && taskInst != null) {
                startTaskId = taskInst.getId();
            }
            groupValue.put("taskInstId", startTaskId);
            groupValue.put("boId", boP.getId());
            groupValue.put("formFileId", "");
            groupValue.put("boDefId", CONTRACT_BO_P_DEF_ID);
            groupValue.put("boItemName", boItemName);
            groupValue.put("remark", "LBDJ合同附件");
            DCPluginProfile dcProfile = SDK.getDCAPI().getDCProfile(APP_ID, "!form-ui-file-");
            DCContext dc = new DCContext(UserContext.fromUID(jbr), dcProfile, APP_ID,
                    groupValue.toString(), boItemName, fileName);
            InputStream in = downloaded.openStream();
            boolean written;
            try {
                written = SDK.getDCAPI().write(in, dc);
            } finally {
                closeQuietly(in);
            }
            if (!written) {
                throw new Exception("附件写入DC失败：" + fileName);
            }
            // 记录本次成功写入的 DC 上下文，流程后续步骤失败回滚时按此清理附件
            if (uploadedDcs != null) {
                uploadedDcs.add(dc);
            }
        } finally {
            if (downloaded != null) {
                downloaded.cleanup();
            }
        }
    }

    /**
     * 解码 Base64 附件内容，并执行与 URL 下载一致的 80MB 上限校验。
     * 主要逻辑：
     * 1. 解码前按有效 Base64 字符数（忽略空白换行）估算解码后字节数，超过 FILE_MAX_BYTES 直接拒绝，避免占用大堆内存；
     * 2. 解码后再按实际字节数复核不超过 FILE_MAX_BYTES。
     *
     * @param fileStream 附件 Base64 字符串
     * @return 解码后的文件字节
     */
    private static byte[] decodeBase64WithLimit(String fileStream) throws Exception {
        long effectiveChars = 0L;
        int padding = 0;
        for (int i = 0; i < fileStream.length(); i++) {
            char c = fileStream.charAt(i);
            if (c == '\r' || c == '\n' || c == ' ' || c == '\t') {
                continue;
            }
            effectiveChars++;
            if (c == '=' && padding < 2) {
                padding++;
            }
        }
        if (effectiveChars == 0) {
            throw new Exception("附件Base64内容为空");
        }
        // 每 4 个有效 Base64 字符最多解码为 3 字节；非 4 倍数按向上取整保守估算，再扣除尾部填充
        long groups = (effectiveChars + 3L) / 4L;
        long estimatedBytes = groups * 3L - padding;
        if (estimatedBytes > FILE_MAX_BYTES) {
            throw new Exception("附件Base64内容超过" + (FILE_MAX_BYTES / 1024 / 1024)
                    + "MB限制：估算" + estimatedBytes + "字节");
        }
        byte[] decoded = new sun.misc.BASE64Decoder().decodeBuffer(fileStream);
        if (decoded.length > FILE_MAX_BYTES) {
            throw new Exception("附件Base64解码后超过" + (FILE_MAX_BYTES / 1024 / 1024)
                    + "MB限制：" + decoded.length + "字节");
        }
        return decoded;
    }

    /**
     * 按 @@@@ 拆分 BO 附件字段中的文件名拼接串，忽略空段。
     */
    private static List<String> splitFileNames(String value) {
        List<String> names = new ArrayList<String>();
        if (StringUtils.isEmpty(value)) {
            return names;
        }
        int start = 0;
        int sepLen = FILE_NAME_SEPARATOR.length();
        while (start <= value.length()) {
            int idx = value.indexOf(FILE_NAME_SEPARATOR, start);
            String part = idx < 0 ? value.substring(start) : value.substring(start, idx);
            if (StringUtils.isNotEmpty(part)) {
                names.add(part);
            }
            if (idx < 0) {
                break;
            }
            start = idx + sepLen;
        }
        return names;
    }

    /**
     * 按 URL 下载附件，按文件大小选择下载方式。
     * 主要逻辑：
     * 1. 发起 GET 读取响应头，先做 80MB 上限校验；
     * 2. Content-Length 超过 20MB：断开探路连接，调用 {@link #downloadByRange} 分片下载到临时文件；
     * 3. 服务端不支持 Range 时，自动回退 {@link #downloadWholeFile} 整文件下载；
     * 4. 其余情况直接使用本次连接读取整文件到内存。
     *
     * @param fileUrl 对方可内网访问的文件地址
     * @return 下载结果，小文件在内存中，大文件是临时文件，由调用方负责清理
     */
    private DownloadSource downloadUrl(String fileUrl) throws Exception {
        HttpURLConnection conn = null;
        try {
            conn = openGetConnection(fileUrl);
            int code = conn.getResponseCode();
            if (code >= 300) {
                throw new Exception("下载附件HTTP " + code + " " + fileUrl);
            }
            long contentLength = conn.getContentLengthLong();
            if (contentLength > FILE_MAX_BYTES) {
                throw new Exception("附件超过" + (FILE_MAX_BYTES / 1024 / 1024) + "MB：" + fileUrl);
            }
            if (contentLength > FILE_RANGE_THRESHOLD_BYTES) {
                // 超过阈值时先断开探路连接，再按 Range 分片下载到临时文件
                conn.disconnect();
                conn = null;
                try {
                    File partFile = downloadByRange(fileUrl);
                    return DownloadSource.fromFile(partFile);
                } catch (RangeNotSupportedException e) {
                    log.warn("附件不支持Range分片下载，回退整文件下载: {}", e.getMessage());
                    return DownloadSource.fromBytes(downloadWholeFile(fileUrl));
                }
            }
            return DownloadSource.fromBytes(readWholeBody(conn, fileUrl));
        } finally {
            if (conn != null) {
                conn.disconnect();
            }
        }
    }

    /**
     * 普通整文件 GET 下载。
     * 主要逻辑：重新建立 GET 连接，校验响应状态后把响应体完整读入内存，读取过程执行 80MB 上限校验。
     * 用于小于等于 20MB 的文件，以及服务端不支持 Range 时的大文件回退。
     *
     * @param fileUrl 对方可内网访问的文件地址
     * @return 文件字节
     */
    private byte[] downloadWholeFile(String fileUrl) throws Exception {
        HttpURLConnection conn = null;
        try {
            conn = openGetConnection(fileUrl);
            int code = conn.getResponseCode();
            if (code >= 300) {
                throw new Exception("下载附件HTTP " + code + " " + fileUrl);
            }
            return readWholeBody(conn, fileUrl);
        } finally {
            if (conn != null) {
                conn.disconnect();
            }
        }
    }

    /**
     * HTTP Range 分片下载大附件。
     * 主要逻辑：
     * 1. 在系统临时目录创建 .part 文件，用 RandomAccessFile 按偏移写入；
     * 2. 每次请求 8MB 分片，从 Content-Range 解析总大小并校验不超过 80MB；
     * 3. 单片失败时截断到该片起始偏移并最多重试 3 次；
     * 4. 全部下载完成后校验临时文件大小与远端总大小一致；
     * 5. 失败时删除临时文件；成功时把临时文件交给调用方，上传 DC 后再清理。
     *
     * @param fileUrl 对方可内网访问的文件地址
     * @return 下载完成的临时文件
     */
    private File downloadByRange(String fileUrl) throws Exception {
        File temp = null;
        RandomAccessFile raf = null;
        try {
            temp = File.createTempFile("lbdj_", ".part");
            raf = new RandomAccessFile(temp, "rw");
            long total = -1L;
            long offset = 0L;
            while (total < 0 || offset < total) {
                long end = offset + FILE_RANGE_CHUNK_BYTES - 1L;
                if (total > 0 && end >= total) {
                    end = total - 1L;
                }
                Exception lastErr = null;
                boolean finished = false;
                // 首次请求为正常尝试，之后最多再重试 FILE_RANGE_MAX_RETRY 次
                for (int attempt = 0; attempt <= FILE_RANGE_MAX_RETRY; attempt++) {
                    if (attempt > 0) {
                        log.warn("附件分片下载重试 range={}-{} retry={}/{} err={}",
                                offset, end, attempt, FILE_RANGE_MAX_RETRY,
                                lastErr.getMessage());
                        try {
                            Thread.sleep(500L * attempt);
                        } catch (InterruptedException ie) {
                            Thread.currentThread().interrupt();
                            throw new Exception("附件分片下载等待重试被中断", ie);
                        }
                        if (raf.length() > offset) {
                            raf.setLength(offset);
                        }
                    }
                    try {
                        long[] result = downloadRangeChunk(fileUrl, raf, offset, end, total);
                        if (total < 0) {
                            total = result[1];
                        } else if (total != result[1]) {
                            throw new DownloadAbortException("附件总大小在分片下载过程中发生变化：" + fileUrl);
                        }
                        offset += result[0];
                        finished = true;
                        break;
                    } catch (RangeNotSupportedException | DownloadAbortException e) {
                        throw e;
                    } catch (Exception e) {
                        lastErr = e;
                        if (raf.length() > offset) {
                            raf.setLength(offset);
                        }
                    }
                }
                if (!finished) {
                    throw new Exception("附件分片下载失败 range=" + offset + "-" + end + "："
                            + lastErr.getMessage(), lastErr);
                }
            }
            if (raf.length() != total) {
                throw new Exception("附件分片下载不完整 expected=" + total + " actual=" + raf.length());
            }
            closeQuietly(raf);
            raf = null;
            return temp;
        } catch (Exception e) {
            closeQuietly(raf);
            raf = null;
            cleanupTempFile(temp);
            throw e;
        } finally {
            closeQuietly(raf);
        }
    }

    /**
     * 下载单个 Range 分片并写入临时文件的指定偏移。
     * 主要逻辑：
     * 1. 带 Range 请求头 GET，只接受 206 响应；返回 200 视为服务端不支持 Range；
     * 2. 解析并校验 Content-Range 的起始位置、结束位置和文件总大小；
     * 3. 将响应体写入 RandomAccessFile，严格校验读取字节数等于分片预期长度；
     * 4. 不修改外层文件偏移，返回 {本片写入字节数, 文件总大小} 供外层推进。
     *
     * @param fileUrl    下载地址
     * @param raf        临时文件
     * @param offset     本片起始偏移
     * @param end        本片结束偏移（闭区间）
     * @param knownTotal 已知文件总大小，首次下载时为 -1
     * @return 长度为 2 的数组：[本片写入字节数, 文件总大小]
     */
    private long[] downloadRangeChunk(String fileUrl, RandomAccessFile raf, long offset, long end,
                                      long knownTotal) throws Exception {
        HttpURLConnection conn = null;
        InputStream in = null;
        try {
            conn = openGetConnection(fileUrl);
            conn.setRequestProperty("Range", "bytes=" + offset + "-" + end);
            int code = conn.getResponseCode();
            if (code == 200) {
                throw new RangeNotSupportedException("服务器忽略Range请求并返回200");
            }
            if (code != 206) {
                throw new Exception("分片下载HTTP " + code + " range=" + offset + "-" + end);
            }
            String contentRange = conn.getHeaderField("Content-Range");
            long[] range = parseContentRange(contentRange);
            if (range == null) {
                throw new RangeNotSupportedException("响应缺少合法Content-Range：" + contentRange);
            }
            long start = range[0];
            long respEnd = range[1];
            long total = range[2];
            if (start != offset) {
                throw new Exception("Content-Range起始位置不符 expected=" + offset + " actual=" + start);
            }
            if (total <= 0) {
                throw new RangeNotSupportedException("Content-Range缺少文件总大小");
            }
            if (total > FILE_MAX_BYTES) {
                throw new DownloadAbortException("附件超过" + (FILE_MAX_BYTES / 1024 / 1024) + "MB：" + fileUrl);
            }
            if (knownTotal > 0 && total != knownTotal) {
                throw new DownloadAbortException("附件总大小在分片下载过程中发生变化：" + fileUrl);
            }
            if (respEnd < start || respEnd >= total) {
                throw new Exception("Content-Range范围不合法：" + contentRange);
            }
            long expected = respEnd - start + 1L;
            if (expected > FILE_RANGE_CHUNK_BYTES) {
                throw new Exception("服务端返回分片过大 expected=" + expected);
            }
            raf.seek(offset);
            in = conn.getInputStream();
            byte[] buf = new byte[8192];
            long written = 0L;
            while (written < expected) {
                int want = (int) Math.min(buf.length, expected - written);
                int n = in.read(buf, 0, want);
                if (n < 0) {
                    break;
                }
                raf.write(buf, 0, n);
                written += n;
                if (offset + written > FILE_MAX_BYTES) {
                    throw new DownloadAbortException("附件超过" + (FILE_MAX_BYTES / 1024 / 1024) + "MB：" + fileUrl);
                }
            }
            if (written != expected) {
                throw new Exception("分片读取不完整 expected=" + expected + " actual=" + written);
            }
            return new long[]{written, total};
        } finally {
            closeQuietly(in);
            if (conn != null) {
                conn.disconnect();
            }
        }
    }

    /**
     * 创建下载用 GET 连接。
     * 主要逻辑：跟随重定向，连接超时 15 秒、读取超时 120 秒；
     * 设置 identity 编码，避免服务端压缩导致 Content-Length 与 Range 字节范围错位。
     *
     * @param fileUrl 下载地址
     * @return 已配置的 HttpURLConnection
     */
    private HttpURLConnection openGetConnection(String fileUrl) throws Exception {
        URL url = new URL(fileUrl);
        HttpURLConnection conn = (HttpURLConnection) url.openConnection();
        conn.setInstanceFollowRedirects(true);
        conn.setConnectTimeout(15000);
        conn.setReadTimeout(120000);
        conn.setRequestMethod("GET");
        conn.setRequestProperty("User-Agent", "BPM-LBDJ-Sync/1.0");
        conn.setRequestProperty("Accept-Encoding", "identity");
        return conn;
    }

    /**
     * 从已打开的 GET 响应中读取完整文件到内存。
     * 主要逻辑：先按 Content-Length 做 80MB 预检，再边读边累计校验 80MB 上限，
     * 防止服务端不返回 Content-Length 时超限。调用方负责断开连接。
     *
     * @param conn    已拿到正常响应码的连接
     * @param fileUrl 下载地址，用于错误提示
     * @return 文件字节
     */
    private byte[] readWholeBody(HttpURLConnection conn, String fileUrl) throws Exception {
        long declared = conn.getContentLengthLong();
        if (declared > FILE_MAX_BYTES) {
            throw new Exception("附件超过" + (FILE_MAX_BYTES / 1024 / 1024) + "MB：" + fileUrl);
        }
        InputStream in = null;
        try {
            in = conn.getInputStream();
            int initial = (declared > 0 && declared < 1024 * 1024) ? (int) declared : 8192;
            ByteArrayOutputStream out = new ByteArrayOutputStream(initial);
            byte[] buf = new byte[8192];
            int n;
            long total = 0L;
            while ((n = in.read(buf)) >= 0) {
                total += n;
                if (total > FILE_MAX_BYTES) {
                    throw new Exception("附件超过" + (FILE_MAX_BYTES / 1024 / 1024) + "MB：" + fileUrl);
                }
                out.write(buf, 0, n);
            }
            return out.toByteArray();
        } finally {
            closeQuietly(in);
        }
    }

    /**
     * 解析 Content-Range 响应头，格式为 bytes start-end/total。
     * 主要逻辑：校验 bytes 前缀、起止位置和总大小均为数字，格式不符返回 null 交给上层回退整文件下载。
     *
     * @param header Content-Range 响应头
     * @return [start, end, total]，无法解析返回 null
     */
    private static long[] parseContentRange(String header) {
        if (StringUtils.isEmpty(header)) {
            return null;
        }
        String value = header.trim();
        if (!value.regionMatches(true, 0, "bytes ", 0, 6)) {
            return null;
        }
        value = value.substring(6).trim();
        int dash = value.indexOf('-');
        int slash = value.indexOf('/');
        if (dash <= 0 || slash <= dash + 1 || slash >= value.length() - 1) {
            return null;
        }
        try {
            long start = Long.parseLong(value.substring(0, dash).trim());
            long end = Long.parseLong(value.substring(dash + 1, slash).trim());
            long total = Long.parseLong(value.substring(slash + 1).trim());
            return new long[]{start, end, total};
        } catch (NumberFormatException e) {
            return null;
        }
    }

    /**
     * 删除 Range 分片下载产生的临时附件文件。
     * 删除失败时记录错误日志并登记 deleteOnExit 作为 JVM 退出时的兜底清理。
     */
    private static void cleanupTempFile(File file) {
        if (file == null) {
            return;
        }
        try {
            if (file.exists() && !file.delete()) {
                file.deleteOnExit();
                log.error("临时附件文件删除失败，已登记JVM退出清理: {}", file.getAbsolutePath());
            }
        } catch (Exception e) {
            file.deleteOnExit();
            log.error("临时附件文件删除异常，已登记JVM退出清理: {}", file.getAbsolutePath(), e);
        }
    }

    /**
     * 安静关闭可关闭资源，忽略关闭异常。
     */
    private static void closeQuietly(Closeable closeable) {
        if (closeable != null) {
            try {
                closeable.close();
            } catch (Exception ignore) {
                // ignore
            }
        }
    }

    /**
     * 单个附件字段的上传统计结果。
     * names 为成功文件名拼接串；declaredCount 为对方声明文件数；
     * successCount 为成功数（幂等补传时包含已存在数）；failCount 为失败数；
     * uploadedCount 为本次实际新写入 DC 的数量。
     */
    private static class FieldUploadResult {
        private final String names;
        private final int declaredCount;
        private final int successCount;
        private final int failCount;
        private final int uploadedCount;

        /**
         * 构造单个附件字段上传结果。
         */
        FieldUploadResult(String names, int declaredCount, int successCount, int failCount,
                          int uploadedCount) {
            this.names = names;
            this.declaredCount = declaredCount;
            this.successCount = successCount;
            this.failCount = failCount;
            this.uploadedCount = uploadedCount;
        }
    }

    /**
     * 一条合同全部附件字段的上传汇总结果。
     * 只要任一附件失败，attachOk 即 false；同时保留声明数、成功数、失败数和本次补传数用于返回提示。
     */
    private static class UploadOutcome {
        private final boolean attachOk;
        private final int declaredCount;
        private final int successCount;
        private final int failCount;
        private final int uploadedCount;

        /**
         * 构造合同附件上传汇总结果。
         */
        UploadOutcome(boolean attachOk, int declaredCount, int successCount, int failCount,
                      int uploadedCount) {
            this.attachOk = attachOk;
            this.declaredCount = declaredCount;
            this.successCount = successCount;
            this.failCount = failCount;
            this.uploadedCount = uploadedCount;
        }
    }

    /**
     * 附件下载结果包装。
     * 小文件或 Base64 解码结果保存在 bytes；大文件 Range 分片下载后保存在临时 file。
     * 统一通过 openStream 给 DC 写入提供输入流，上传结束后清理临时文件。
     */
    private static class DownloadSource {
        private final byte[] bytes;
        private final File file;

        /**
         * 构造下载结果。
         */
        private DownloadSource(byte[] bytes, File file) {
            this.bytes = bytes;
            this.file = file;
        }

        /**
         * 创建内存字节形式的下载结果。
         */
        static DownloadSource fromBytes(byte[] bytes) {
            return new DownloadSource(bytes, null);
        }

        /**
         * 创建临时文件形式的下载结果。
         */
        static DownloadSource fromFile(File file) {
            return new DownloadSource(null, file);
        }

        /**
         * 打开文件输入流，供 DC API 流式写入。
         * 临时文件在流关闭后立即删除，即使调用方遗漏 cleanup 也不会遗留。
         */
        InputStream openStream() throws Exception {
            if (file != null) {
                final InputStream in = Files.newInputStream(file.toPath());
                return new InputStream() {
                    @Override
                    public int read() throws IOException {
                        return in.read();
                    }
                    @Override
                    public int read(byte @NonNull [] b, int off, int len) throws IOException {
                        return in.read(b, off, len);
                    }
                    @Override
                    public void close() throws IOException {
                        try {
                            in.close();
                        } finally {
                            cleanupTempFile(file);
                        }
                    }
                };
            }
            return new ByteArrayInputStream(bytes == null ? new byte[0] : bytes);
        }

        /**
         * 清理临时文件，删除失败会记录日志并登记 JVM 退出兜底清理。
         */
        void cleanup() {
            cleanupTempFile(file);
        }
    }

    /**
     * 服务端不支持 Range 分片下载时抛出的异常，用于触发整文件下载回退。
     */
    private static class RangeNotSupportedException extends Exception {
        RangeNotSupportedException(String message) {
            super(message);
        }
    }

    /**
     * 分片下载中不可重试的错误（如超过 80MB、总大小变化），直接终止本条附件下载。
     */
    private static class DownloadAbortException extends Exception {
        DownloadAbortException(String message) {
            super(message);
        }
    }

    /**
     * 从已解析的 JSON 中抽出合同数组，不再重复 parse 原始报文。
     * 主要逻辑：已是数组则直接用；对象则依次看 contracts / list / data；
     * 都没有则把整个对象当成一条合同。
     */
    private JSONArray extractContracts(Object parsed) {
        JSONArray arr = new JSONArray();
        if (parsed == null) {
            return arr;
        }
        if (parsed instanceof JSONArray) {
            return (JSONArray) parsed;
        }
        if (!(parsed instanceof JSONObject)) {
            return arr;
        }
        JSONObject root = (JSONObject) parsed;
        if (root.getJSONArray("contracts") != null) {
            return root.getJSONArray("contracts");
        }
        if (root.getJSONArray("list") != null) {
            return root.getJSONArray("list");
        }
        if (root.getJSONArray("data") != null && !root.getJSONArray("data").isEmpty()
                && root.getJSONArray("data").get(0) instanceof JSONObject) {
            return root.getJSONArray("data");
        }
        arr.add(root);
        return arr;
    }

    /**
     * 从查询报文抽出查询项，每项含 src_id 和/或 ma_con_no。
     * 主要逻辑：支持 {src_ids:[...]}、{src_id, ma_con_no}、{ma_con_nos:[...]}、
     * items/list 对象数组，或字符串数组（视为 src_id）。
     *
     * @param parsed 已解析的 data
     * @return 查询项数组，可能为空
     */
    private JSONArray extractQueryItems(Object parsed) {
        JSONArray items = new JSONArray();
        if (parsed == null) {
            return items;
        }
        if (parsed instanceof JSONArray) {
            appendQueryElements(items, (JSONArray) parsed, true);
            return items;
        }
        if (!(parsed instanceof JSONObject)) {
            return items;
        }
        JSONObject root = (JSONObject) parsed;
        JSONArray named = firstJsonArray(root, "items", "list", "queries");
        if (named != null) {
            appendQueryElements(items, named, true);
            return items;
        }
        JSONArray srcIds = firstJsonArray(root, "src_ids", "srcIds", "SRC_IDS");
        JSONArray maNos = firstJsonArray(root, "ma_con_nos", "maConNos", "合同号列表");
        if (srcIds != null) {
            appendQueryElements(items, srcIds, true);
        }
        if (maNos != null) {
            appendQueryElements(items, maNos, false);
        }
        String srcOne = first(root, "src_id", "srcId", "SRC_ID");
        String noOne = first(root, "ma_con_no", "conNo", "合同号", "合同编号", "MA_CON_NO");
        if (srcIds == null && maNos == null) {
            if (StringUtils.isNotEmpty(srcOne) || StringUtils.isNotEmpty(noOne)) {
                items.add(queryKey(srcOne, noOne));
            }
        } else {
            if (srcIds == null && StringUtils.isNotEmpty(srcOne)) {
                items.add(queryKey(srcOne, ""));
            }
            if (maNos == null && StringUtils.isNotEmpty(noOne)) {
                items.add(queryKey("", noOne));
            }
        }
        return items;
    }

    /**
     * 把数组元素追加为查询项。字符串按 src_id 或合同号解释。
     */
    private static void appendQueryElements(JSONArray items, JSONArray arr, boolean asSrcId) {
        if (arr == null) {
            return;
        }
        for (int i = 0; i < arr.size(); i++) {
            Object el = arr.get(i);
            if (el instanceof JSONObject) {
                items.add(el);
            } else if (el != null) {
                String s = String.valueOf(el).trim();
                if (s.length() > 0) {
                    items.add(asSrcId ? queryKey(s, "") : queryKey("", s));
                }
            }
        }
    }

    /**
     * 组装一条查询键。
     */
    private static JSONObject queryKey(String srcId, String maConNo) {
        JSONObject one = new JSONObject();
        if (StringUtils.isNotEmpty(srcId)) {
            one.put("src_id", srcId);
        }
        if (StringUtils.isNotEmpty(maConNo)) {
            one.put("ma_con_no", maConNo);
        }
        return one;
    }

    /**
     * 按候选键取第一个 JSONArray；值为单个字符串时包成单元素数组。
     */
    private static JSONArray firstJsonArray(JSONObject root, String... keys) {
        if (root == null) {
            return null;
        }
        for (int i = 0; i < keys.length; i++) {
            if (!root.containsKey(keys[i])) {
                continue;
            }
            Object v = root.get(keys[i]);
            if (v instanceof JSONArray) {
                return (JSONArray) v;
            }
            if (v != null && StringUtils.isNotEmpty(String.valueOf(v).trim())) {
                JSONArray arr = new JSONArray();
                arr.add(String.valueOf(v).trim());
                return arr;
            }
        }
        return null;
    }

    /**
     * 查一条 LBDJ 台账并组装明细。
     * 主要逻辑：src_id 优先；未命中再用 ma_con_no；都没有则未同步。
     * 终止单（APPLY_TYPE=2）不要求存档附件。
     *
     * @param src   一条查询条件
     * @param index 本批下标
     * @return 查询明细
     */
    private Map<String, Object> queryOne(JSONObject src, int index) {
        String srcId = first(src, "src_id", "srcId", "SRC_ID");
        String maConNo = first(src, "ma_con_no", "conNo", "合同号", "合同编号", "MA_CON_NO");
        if (StringUtils.isEmpty(srcId) && StringUtils.isEmpty(maConNo)) {
            return queryMissItem(index, "", "", "请传src_id或ma_con_no");
        }
        RowMap row = null;
        if (StringUtils.isNotEmpty(srcId)) {
            row = findQueryBySrcId(srcId);
        }
        if (row == null && StringUtils.isNotEmpty(maConNo)) {
            row = findQueryByMaConNo(maConNo);
        }
        if (row == null || row.isEmpty()) {
            return queryMissItem(index, srcId, maConNo, "未同步");
        }
        String bindId = nvl(row.getString("BINDID"));
        String applyType = nvl(row.getString("APPLY_TYPE"));
        String apvSt = nvl(row.getString("APV_ST"));
        boolean processEnded = false;
        if (StringUtils.isNotEmpty(bindId)) {
            try {
                processEnded = SDK.getProcessAPI().isEndById(bindId);
            } catch (Exception e) {
                log.warn("queryContract 读取流程结束状态失败 bindId={}", bindId, e);
            }
        }
        boolean attachOk = "2".equals(applyType) || StringUtils.isNotEmpty(nvl(row.getString("ARCHIVES_FILE")));
        boolean syncOk = "审批完成".equals(apvSt) && processEnded && attachOk;
        String message;
        if (syncOk) {
            message = "同步成功";
        } else if (!attachOk) {
            message = "台账已存在，附件未齐，请用同一src_id重推附件";
        } else if (!processEnded || !"审批完成".equals(apvSt)) {
            message = "台账已存在但流程未完成";
        } else {
            message = "台账已存在";
        }
        Map<String, Object> item = new LinkedHashMap<String, Object>();
        item.put("index", index);
        item.put("found", Boolean.TRUE);
        item.put("src_id", nvl(row.getString("SRC_ID")));
        item.put("ma_con_no", nvl(row.getString("MA_CON_NO")));
        item.put("bindId", bindId);
        item.put("spdh", nvl(row.getString("SPDH")));
        item.put("apply_type", applyType);
        item.put("apv_st", apvSt);
        item.put("processEnded", Boolean.valueOf(processEnded));
        item.put("attachOk", Boolean.valueOf(attachOk));
        item.put("syncOk", Boolean.valueOf(syncOk));
        item.put("message", message);
        return item;
    }

    /**
     * 未找到或条件不足时的查询明细，found/syncOk 均为 false。
     */
    private static Map<String, Object> queryMissItem(int index, String srcId, String maConNo, String message) {
        Map<String, Object> item = new LinkedHashMap<String, Object>();
        item.put("index", index);
        item.put("found", Boolean.FALSE);
        item.put("src_id", nvl(srcId));
        item.put("ma_con_no", nvl(maConNo));
        item.put("bindId", "");
        item.put("spdh", "");
        item.put("apply_type", "");
        item.put("apv_st", "");
        item.put("processEnded", Boolean.FALSE);
        item.put("attachOk", Boolean.FALSE);
        item.put("syncOk", Boolean.FALSE);
        item.put("message", message);
        return item;
    }

    /**
     * 组装查询批次返回。查询本身成功即为 code=200，找不到不算失败。
     */
    private static String queryResult(int total, int foundCount, int notFoundCount, int syncOkCount,
                                      List<Map<String, Object>> data) {
        Map<String, Object> res = new LinkedHashMap<String, Object>();
        res.put("code", "200");
        res.put("message", "查询完成");
        res.put("total", total);
        res.put("foundCount", foundCount);
        res.put("notFoundCount", notFoundCount);
        res.put("syncOkCount", syncOkCount);
        res.put("data", data);
        return JSONObject.toJSONString(res);
    }

    /**
     * 按外部主键查 LBDJ 台账最新一条，供只读查询（含存档附件字段）。
     */
    private RowMap findQueryBySrcId(String srcId) {
        if (StringUtils.isEmpty(srcId)) {
            return null;
        }
        return DBSql.getMap(
                "select * from (select ID,BINDID,APPLY_TYPE,APV_ST,CON_ST,SPDH,MA_CON_NO,"
                        + "HTQSFH,SRC_ID,SRC_PARENT_ID,OPERATOR,ARCHIVES_FILE from "
                        + BO_CONTRACT_P + " where SYSTEM='" + sql(DEFAULT_SYSTEM)
                        + "' and SRC_ID='" + sql(srcId)
                        + "' order by CREATEDATE desc) t where rownum=1",
                new Object[]{});
    }

    /**
     * 按合同号查 LBDJ 台账最新一条，供只读查询。
     */
    private RowMap findQueryByMaConNo(String maConNo) {
        if (StringUtils.isEmpty(maConNo)) {
            return null;
        }
        return DBSql.getMap(
                "select * from (select ID,BINDID,APPLY_TYPE,APV_ST,CON_ST,SPDH,MA_CON_NO,"
                        + "HTQSFH,SRC_ID,SRC_PARENT_ID,OPERATOR,ARCHIVES_FILE from "
                        + BO_CONTRACT_P + " where SYSTEM='" + sql(DEFAULT_SYSTEM)
                        + "' and MA_CON_NO='" + sql(maConNo)
                        + "' order by CREATEDATE desc) t where rownum=1",
                new Object[]{});
    }

    /**
     * 计算字符串按 UTF-8 编码后的字节数，用于请求体大小校验，避免再分配一份字节数组。
     */
    private static long utf8Length(String value) {
        if (value == null) {
            return 0L;
        }
        long bytes = 0L;
        int len = value.length();
        for (int i = 0; i < len; i++) {
            char c = value.charAt(i);
            if (c < 0x80) {
                bytes += 1;
            } else if (c < 0x800) {
                bytes += 2;
            } else if (Character.isHighSurrogate(c) && i + 1 < len
                    && Character.isLowSurrogate(value.charAt(i + 1))) {
                bytes += 4;
                i++;
            } else {
                bytes += 3;
            }
        }
        return bytes;
    }

    /**
     * 取出签署方/履约方列表。
     * 主要逻辑：按 signers、qsf、parties、合同签署方 顺序取第一个非空数组；
     * 对方传几行存几行，不做两行限制。
     */
    private JSONArray extractSigners(JSONObject src) {
        JSONArray a = src.getJSONArray("signers");
        if (a == null) {
            a = src.getJSONArray("qsf");
        }
        if (a == null) {
            a = src.getJSONArray("parties");
        }
        if (a == null) {
            a = src.getJSONArray("合同签署方");
        }
        return a == null ? new JSONArray() : a;
    }

    /**
     * 按候选键名取出附件列表。
     * 主要逻辑：值为数组原样返回；单个对象包成数组；
     * 字符串若是 JSON 则解析，否则当作 fileUrl。
     */
    private JSONArray extractFiles(JSONObject src, String[] keys) {
        for (String key : keys) {
            Object v = src.get(key);
            if (v == null) {
                continue;
            }
            if (v instanceof JSONArray) {
                return (JSONArray) v;
            }
            if (v instanceof JSONObject) {
                JSONArray one = new JSONArray();
                one.add(v);
                return one;
            }
            if (v instanceof String && StringUtils.isNotEmpty((String) v)) {
                String s = ((String) v).trim();
                if (s.startsWith("[")) {
                    return JSONArray.parseArray(s);
                }
                if (s.startsWith("{")) {
                    JSONArray one = new JSONArray();
                    one.add(JSONObject.parseObject(s));
                    return one;
                }
                JSONObject fake = new JSONObject();
                fake.put("fileUrl", s);
                JSONArray one = new JSONArray();
                one.add(fake);
                return one;
            }
        }
        return new JSONArray();
    }

    /**
     * 按老板对接事业部主键加载组织部门。
     * 主要逻辑：不写死部门名称，用 DEFAULT_DEPT_ID 调 ORGAPI.getDepartmentById。
     *
     * @return 老板对接事业部 DepartmentModel
     */
    private DepartmentModel loadLbdjDepartment() throws Exception {
        DepartmentModel dept = SDK.getORGAPI().getDepartmentById(DEFAULT_DEPT_ID);
        if (dept == null || StringUtils.isEmpty(dept.getId())) {
            throw new Exception("经办部门不存在：ORGDEPARTMENT.ID=" + DEFAULT_DEPT_ID);
        }
        return dept;
    }

    /**
     * 部门 ID 全路径，写入 RESP_DEPT。
     * 主要逻辑：优先 ORGAPI 缓存路径；没有则拼 公司ID/部门ID/，保证末尾斜杠。
     *
     * @param dept 老板对接事业部
     * @return 如 数科集团ID/事业部ID/
     */
    private String orgPathId(DepartmentModel dept) {
        String pathId = nvl(dept.getPathIdOfCache());
        if (StringUtils.isEmpty(pathId)) {
            String companyId = nvl(dept.getCompanyId());
            pathId = (StringUtils.isNotEmpty(companyId) ? companyId + "/" : "") + dept.getId();
        }
        return ensureSlash(pathId);
    }

    /**
     * 部门名称全路径，写入 BMPATH / JBRBMNM。
     * 主要逻辑：优先 ORGAPI 缓存路径名；没有则用公司名称 + 部门名称拼接。
     *
     * @param dept 老板对接事业部
     * @return 如 数科集团/老板对接事业部/
     */
    private String orgPathName(DepartmentModel dept) {
        String pathName = nvl(dept.getPathNameOfCache());
        if (StringUtils.isEmpty(pathName)) {
            String companyName = "";
            if (StringUtils.isNotEmpty(dept.getCompanyId())) {
                CompanyModel company = SDK.getORGAPI().getCompanyById(dept.getCompanyId());
                if (company != null) {
                    companyName = nvl(company.getName());
                }
            }
            pathName = (StringUtils.isNotEmpty(companyName) ? companyName + "/" : "") + nvl(dept.getName());
        }
        return ensureSlash(pathName);
    }

    /**
     * 数科集团组织主键，写入 OWNERSHIP、SSJT。
     * 主要逻辑：先取部门路径第一段，没有再用 DepartmentModel.companyId。
     *
     * @param dept 老板对接事业部
     * @return 根级单位 ID
     */
    private String orgCompanyId(DepartmentModel dept) {
        String ownership = firstPathId(orgPathId(dept));
        if (StringUtils.isEmpty(ownership)) {
            ownership = nvl(dept.getCompanyId());
        }
        return ownership;
    }

    /**
     * 组织路径补末尾斜杠，与表单 @departmentPathId / PathName 口径一致。
     */
    private static String ensureSlash(String path) {
        if (StringUtils.isEmpty(path)) {
            return "";
        }
        return path.endsWith("/") ? path : path + "/";
    }

    /**
     * 回填项目编号和一/二/三级名称。
     * 主要逻辑：对方不再传 prj_code；prj_nm_lvl3 必填，语义是三级项目编码，写入主表 PRJ_CODE。
     * 一级/二级名称：传了用对方的；没传则按三级编码查 VIEW_TJ_HTPROJECT 的 PRJNM1/PRJNM2，仍空则报一级/二级项目为空。
     * 三级名称：一律按三级编码查视图 PRJNM3 回填主表 PRJ_NM_LVL3，不用对方值当名称。
     * 视图里一/二/三级名称都没有时，提示未找到对应项目。
     *
     * @param boP 合同主表 BO
     * @param src 对方合同 JSON
     */
    private void fillProjectFields(BO boP, JSONObject src) throws Exception {
        String prjCode = checkRequired(src, new String[]{
                "prj_nm_lvl3", "prjNmLvl3", "三级项目编码", "项目名称（三级）", "项目名称(三级)"},
                "三级项目编码prj_nm_lvl3");
        String lvl1 = first(src, "prj_nm_lvl1", "prjNmLvl1", "项目名称（一级）", "项目名称(一级)");
        String lvl2 = first(src, "prj_nm_lvl2", "prjNmLvl2", "项目名称（二级）", "项目名称(二级)");
        RowMap row = lookupHtProject(prjCode);
        String db1 = "";
        String db2 = "";
        String db3 = "";
        if (row != null && !row.isEmpty()) {
            db1 = nvl(row.getString("PRJNM1")).trim();
            db2 = nvl(row.getString("PRJNM2")).trim();
            db3 = nvl(row.getString("PRJNM3")).trim();
        }
        if (StringUtils.isEmpty(db1) && StringUtils.isEmpty(db2) && StringUtils.isEmpty(db3)) {
            throw new Exception("未找到三级项目编码" + prjCode + "对应的一级、二级、三级项目");
        }
        if (StringUtils.isEmpty(lvl1)) {
            lvl1 = db1;
        }
        if (StringUtils.isEmpty(lvl1)) {
            throw new Exception("一级项目为空");
        }
        if (StringUtils.isEmpty(lvl2)) {
            lvl2 = db2;
        }
        if (StringUtils.isEmpty(lvl2)) {
            throw new Exception("二级项目为空");
        }
        if (StringUtils.isEmpty(db3)) {
            throw new Exception("三级项目名称为空");
        }
        boP.set("PRJ_CODE", prjCode);
        boP.set("PRJ_NM_LVL1", lvl1);
        boP.set("PRJ_NM_LVL2", lvl2);
        boP.set("PRJ_NM_LVL3", db3);
    }

    /**
     * 回填到期日期 EXP_DT。
     * 主要逻辑：exp_dt 有值则原样写入，不再校验、不再用服务期限重算；
     * 没传则服务期限 service_period、期限单位 period_unit（年/月/日）必填，
     * 在生效日期 eff_dt 上按期限加算得到到期日。
     *
     * @param boP   合同主表 BO
     * @param src   对方合同 JSON
     * @param effDt 已解析的生效日期，计算到期日时必填
     */
    private void fillExpDt(BO boP, JSONObject src, Date effDt) throws Exception {
        String expRaw = first(src, "exp_dt", "expDt", "到期日期");
        if (StringUtils.isNotEmpty(expRaw)) {
            Date expDt = parseDate(expRaw);
            if (expDt == null) {
                throw new Exception("到期日期exp_dt格式不正确");
            }
            boP.set("EXP_DT", expDt);
            return;
        }
        if (effDt == null) {
            throw new Exception("到期日期为空时，生效日期eff_dt不能为空");
        }
        String periodRaw = first(src, "service_period", "servicePeriod", "服务期限");
        if (StringUtils.isEmpty(periodRaw)) {
            throw new Exception("到期日期为空时，服务期限service_period不能为空");
        }
        String unitRaw = first(src, "period_unit", "periodUnit", "服务期限单位");
        if (StringUtils.isEmpty(unitRaw)) {
            throw new Exception("到期日期为空时，服务期限单位period_unit不能为空");
        }
        int period = parsePositiveInt(periodRaw, "服务期限service_period");
        int field = periodCalendarField(unitRaw);
        Calendar cal = Calendar.getInstance();
        cal.setTime(effDt);
        cal.add(field, period);
        boP.set("EXP_DT", cal.getTime());
    }

    /**
     * 把服务期限解析为正整数；小数或非数字抛中文异常。
     */
    private static int parsePositiveInt(String raw, String label) throws Exception {
        int n;
        try {
            n = Integer.parseInt(raw.trim());
        } catch (NumberFormatException e) {
            throw new Exception(label + "须为正整数");
        }
        if (n <= 0) {
            throw new Exception(label + "须为正整数");
        }
        return n;
    }

    /**
     * 服务期限单位映射到 Calendar 字段。只认年/月/日（及常见英文别名）。
     */
    private static int periodCalendarField(String unit) throws Exception {
        String u = unit.trim();
        if ("年".equals(u) || "year".equalsIgnoreCase(u)) {
            return Calendar.YEAR;
        }
        if ("月".equals(u) || "month".equalsIgnoreCase(u)) {
            return Calendar.MONTH;
        }
        if ("日".equals(u) || "天".equals(u) || "day".equalsIgnoreCase(u)) {
            return Calendar.DATE;
        }
        throw new Exception("服务期限单位period_unit须为年/月/日");
    }

    /**
     * 按三级项目编码查合同项目视图，取一/二/三级名称。
     *
     * @param prjCode 入参 prj_nm_lvl3，对应视图 PRJPK
     * @return 聚合后的一行；没有则 null
     */
    private RowMap lookupHtProject(String prjCode) {
        if (StringUtils.isEmpty(prjCode)) {
            return null;
        }
        return DBSql.getMap(
                "select MAX(PRJNM1) as PRJNM1, MAX(PRJNM2) as PRJNM2, MAX(PRJNM3) as PRJNM3,"
                        + " PRJPK as PRJ_CODE from VIEW_TJ_HTPROJECT"
                        + " where PRJPK='" + sql(prjCode) + "' group by PRJPK",
                new Object[]{});
    }

    /**
     * 生成审批单号 SPDH：yyyyMMdd + 当日 5 位流水，与主表默认规则一致。
     * 主要逻辑：不用 getyyyymmdd 公式，该公式在 OpenAPI 线程里不会展开，会原样落库；
     * 日期用 Java 格式化，流水仍走 AT 的 sequence（当天、5 位、补零）。
     *
     * @return 如 2026121700016
     */
    private String nextSpdh() {
        String ymd = new SimpleDateFormat("yyyyMMdd").format(new Date());
        String seq = SDK.getRuleAPI().executeAtScript("@sequence(" + ymd + ",5,0,1)");
        if (StringUtils.isEmpty(seq) || seq.indexOf('@') >= 0) {
            seq = "00001";
        }
        return ymd + seq;
    }

    /**
     * 变更时尝试关联原单。
     * 主要逻辑：有 src_parent_id 先按它查；否则按本次合同号查 LBDJ 台账。
     * 优先返回未终止行供回写 OLDBINDID；若该合同号下全是已终止，返回其中一条让调用方拒绝再变更。
     * 合同号已换成新号且从未同步过该新号时，返回 null，变更仍按新单创建。
     *
     * @param srcParentId 可选父主键
     * @param maConNo     本次合同号
     * @return 可关联的原单，没有则 null
     */
    private RowMap findRelatedForChange(String srcParentId, String maConNo) {
        if (StringUtils.isNotEmpty(srcParentId)) {
            RowMap byParent = findBySrcId(srcParentId);
            if (byParent != null) {
                return byParent;
            }
        }
        List<RowMap> byNo = findByMaConNo(maConNo);
        RowMap terminated = null;
        for (RowMap row : byNo) {
            if (!"2".equals(nvl(row.getString("APPLY_TYPE")))) {
                return row;
            }
            if (terminated == null) {
                terminated = row;
            }
        }
        return terminated;
    }

    /**
     * 按合同号查 LBDJ 台账，CREATEDATE 倒序。
     * 用于终止定位、变更可选关联原单。不按 src_parent_id。
     *
     * @param maConNo 合同号
     * @return 匹配行，可能多条（原单与沿用旧号的变更单）
     */
    private List<RowMap> findByMaConNo(String maConNo) {
        List<RowMap> empty = new ArrayList<RowMap>();
        if (StringUtils.isEmpty(maConNo)) {
            return empty;
        }
        List<RowMap> list = DBSql.getMaps(
                "SELECT ID,BINDID,APPLY_TYPE,APV_ST,CON_ST,SPDH,MA_CON_NO,"
                        + "HTQSFH,SRC_ID,SRC_PARENT_ID,OPERATOR FROM "
                        + BO_CONTRACT_P + " WHERE SYSTEM='" + sql(DEFAULT_SYSTEM)
                        + "' AND MA_CON_NO='" + sql(maConNo)
                        + "' ORDER BY CREATEDATE DESC",
                new Object[]{});
        return list == null ? empty : list;
    }

    /**
     * 按外部主键查 LBDJ 台账最新一条。
     * 主要逻辑：SYSTEM=LBDJ 且 SRC_ID 相等，按 CREATEDATE 倒序取 rownum=1。
     * 用于同一事件幂等；src_id 每次变更都不同时，查不到即视为新事件。
     */
    private RowMap findBySrcId(String srcId) {
        if (StringUtils.isEmpty(srcId)) {
            return null;
        }
        return DBSql.getMap(
                "select * from (select ID,BINDID,APPLY_TYPE,APV_ST,CON_ST,SPDH,MA_CON_NO,"
                        + "HTQSFH,SRC_ID,SRC_PARENT_ID,OPERATOR from "
                        + BO_CONTRACT_P + " where SYSTEM='" + sql(DEFAULT_SYSTEM)
                        + "' and SRC_ID='" + sql(srcId)
                        + "' order by CREATEDATE desc) t where rownum=1",
                new Object[]{});
    }

    /**
     * 本条创建失败时回滚，不影响批次里已成功的其他合同。
     * 主要逻辑：
     * 1. 依次删除履约方子表、合同主表、流程实例，并检查删除返回值与残留行数；
     * 2. 仅当主表已删除成功（或主表尚未创建）时，清理本次已写入 DC 的附件；主表删除失败时保留 DC 附件避免台账引用悬空；
     * 3. 任一步失败不中断后续清理，错误全部记录日志并汇总返回，由调用方拼入异常提示，不再静默吞掉。
     *
     * @param processBindId  流程实例 ID（BINDID）
     * @param jbr            经办人
     * @param uploadedDcs    本次已成功写入 DC 的附件上下文集合
     * @param mainBoCreated  本次是否已成功创建合同主表
     * @param childBoCreated 本次是否已成功创建履约方子表
     * @return 回滚过程中出现的错误信息列表，空列表表示回滚完整
     */
    private List<String> rollbackCreated(String processBindId, String jbr, List<DCContext> uploadedDcs,
                                         boolean mainBoCreated, boolean childBoCreated) {
        List<String> errors = new ArrayList<String>();
        boolean mainBoRemoved = !mainBoCreated;
        if (StringUtils.isNotEmpty(processBindId)) {
            try {
                int rows = SDK.getBOAPI().removeByBindId(BO_CONTRACT_LY_S, processBindId);
                if (childBoCreated && rows <= 0) {
                    int left = countRowsByBindId(BO_CONTRACT_LY_S, processBindId);
                    if (left != 0) {
                        String msg = "回滚删除履约方子表未生效 bindId=" + processBindId
                                + " deleted=" + rows + " remain=" + left;
                        errors.add(msg);
                        log.error(msg);
                    }
                }
            } catch (Exception e) {
                String msg = "回滚删除履约方子表异常 bindId=" + processBindId + "：" + e.getMessage();
                errors.add(msg);
                log.error("回滚删除履约方子表异常 bindId={}", processBindId, e);
            }
            try {
                int rows = SDK.getBOAPI().removeByBindId(BO_CONTRACT_P, processBindId);
                if (mainBoCreated) {
                    int left = countRowsByBindId(BO_CONTRACT_P, processBindId);
                    if (left == 0) {
                        mainBoRemoved = true;
                    } else {
                        mainBoRemoved = false;
                        String msg = "回滚删除合同主表未完成 bindId=" + processBindId
                                + " deleted=" + rows + " remain=" + left;
                        errors.add(msg);
                        log.error(msg);
                    }
                }
            } catch (Exception e) {
                mainBoRemoved = false;
                String msg = "回滚删除合同主表异常 bindId=" + processBindId + "：" + e.getMessage();
                errors.add(msg);
                log.error("回滚删除合同主表异常 bindId={}", processBindId, e);
            }
        }
        if (!mainBoRemoved) {
            log.error("合同主表回滚未完成，保留本次已上传DC附件以避免残留台账引用悬空 bindId={} dcCount={}",
                    processBindId, uploadedDcs == null ? 0 : uploadedDcs.size());
        } else if (uploadedDcs != null && !uploadedDcs.isEmpty()) {
            errors.addAll(cleanupUploadedDc(uploadedDcs));
        }
        if (StringUtils.isNotEmpty(processBindId) && StringUtils.isNotEmpty(jbr)) {
            try {
                boolean deleted = SDK.getProcessAPI().deleteById(processBindId, jbr);
                if (!deleted) {
                    String msg = "回滚删除流程实例失败（返回false）bindId=" + processBindId;
                    errors.add(msg);
                    log.error(msg);
                }
            } catch (Exception e) {
                String msg = "回滚删除流程实例异常 bindId=" + processBindId + "：" + e.getMessage();
                errors.add(msg);
                log.error("回滚删除流程实例异常 bindId={}", processBindId, e);
            }
        }
        return errors;
    }

    /**
     * 按 BINDID 统计 BO 表剩余行数；查询异常返回 -1，供回滚判断是否真正删干净。
     */
    private int countRowsByBindId(String boName, String bindId) {
        try {
            return DBSql.getInt("select count(1) CNT from " + boName
                    + " where BINDID='" + sql(bindId) + "'", "CNT");
        } catch (Exception e) {
            log.error("回滚后查询残留数据异常 bo={} bindId={}", boName, bindId, e);
            return -1;
        }
    }

    /**
     * 清理本次已成功写入 DC 的附件，逆序删除；删除失败或异常都记录日志并返回错误信息。
     */
    private List<String> cleanupUploadedDc(List<DCContext> uploadedDcs) {
        List<String> errors = new ArrayList<String>();
        if (uploadedDcs == null || uploadedDcs.isEmpty()) {
            return errors;
        }
        for (int i = uploadedDcs.size() - 1; i >= 0; i--) {
            DCContext dc = uploadedDcs.get(i);
            if (dc == null) {
                continue;
            }
            String fileName = nvl(dc.getFileName());
            try {
                boolean deleted = dc.delete();
                if (!deleted) {
                    String msg = "回滚清理DC附件失败（delete返回false）：" + fileName;
                    errors.add(msg);
                    log.error(msg);
                }
            } catch (Exception e) {
                String msg = "回滚清理DC附件异常：" + fileName + " - " + e.getMessage();
                errors.add(msg);
                log.error("回滚清理DC附件异常 fileName={}", fileName, e);
            }
        }
        return errors;
    }

    /**
     * 拼接多条错误信息，用于异常提示和失败明细。
     */
    private static String joinMessages(List<String> messages) {
        if (messages == null || messages.isEmpty()) {
            return "";
        }
        StringBuilder sb = new StringBuilder();
        for (String msg : messages) {
            if (sb.length() > 0) {
                sb.append("；");
            }
            sb.append(nvl(msg));
        }
        return sb.toString();
    }

    /**
     * 规范签署方式 HTQSFH：0=线下，1=电签；兼容中文值和数字字符串，空值默认电签 1。
     */
    private static String normalizeHtqsfh(String raw) {
        if (StringUtils.isEmpty(raw) || "1".equals(raw) || "电签".equals(raw)) {
            return "1";
        }
        if ("0".equals(raw) || "线下".equals(raw)) {
            return "0";
        }
        return raw;
    }

    /**
     * 把对方申请类型规范成台账码：0 新建、1 变更合同、2 终止、3 变更单据。
     * 空值或无法识别时按新建 0。
     */
    private static String normalizeApplyType(String raw) {
        if (StringUtils.isEmpty(raw) || "新建单据".equals(raw) || "新建".equals(raw) || "0".equals(raw)) {
            return "0";
        }
        switch (raw) {
            case "变更合同":
            case "1":
                return "1";
            case "终止合同":
            case "解约":
            case "解除":
            case "2":
                return "2";
            case "变更单据":
            case "3":
                return "3";
        }
        return "0";
    }

    /**
     * 解析日期字符串。依次尝试 yyyy-MM-dd、yyyy/MM/dd、yyyyMMdd、带时分秒。
     * 空或无法解析返回 null，字段保持不写。
     */
    private static Date parseDate(String s) {
        if (StringUtils.isEmpty(s)) {
            return null;
        }
        String text = s.trim();
        if (text.length() == 0) {
            return null;
        }
        String[] fmts = {"yyyy-MM-dd", "yyyy/MM/dd", "yyyyMMdd", "yyyy-MM-dd HH:mm:ss"};
        for (String f : fmts) {
            SimpleDateFormat sdf = new SimpleDateFormat(f);
            // 非宽松模式拒绝 2024-02-30 等非法日期，并要求完整消费输入，避免 "2024-01-01abc" 被误解析
            sdf.setLenient(false);
            ParsePosition pos = new ParsePosition(0);
            Date date = sdf.parse(text, pos);
            if (date != null && pos.getIndex() == text.length()) {
                return date;
            }
        }
        return null;
    }

    /**
     * 从部门路径 ID（id1/id2/id3）取出最前一段，作为 OWNERSHIP 公司节点。
     */
    private static String firstPathId(String path) {
        if (StringUtils.isEmpty(path)) {
            return "";
        }
        int slash = path.indexOf('/');
        return slash > 0 ? path.substring(0, slash) : path;
    }

    /**
     * 返回主表附件字段的实际最大长度（按 Oracle 物理列容量）。
     * 文件名拼接串不做截断，超限时由 uploadField 在校验阶段直接判定该附件失败。
     */
    private static int fileFieldMaxLength(String boItemName) {
        if ("ORIG_FILE".equals(boItemName)) {
            return FILE_LEN_ORIG;
        }
        if ("ARCHIVES_FILE".equals(boItemName)) {
            return FILE_LEN_ARCHIVES;
        }
        if ("DJ_FILE".equals(boItemName)) {
            return FILE_LEN_DJ;
        }
        if ("QZSPFJ".equals(boItemName)) {
            return FILE_LEN_QZSPFJ;
        }
        if ("OTH_FILE".equals(boItemName)) {
            return FILE_LEN_OTH;
        }
        return FILE_LEN_ORIG;
    }

    /**
     * 对方未传 fileName 时，从 URL 路径取最后一段；再没有则用 字段名_序号.pdf。
     */
    private static String guessFileName(String fileUrl, String field, int i) {
        if (StringUtils.isNotEmpty(fileUrl)) {
            String path = fileUrl;
            int q = path.indexOf('?');
            if (q > 0) {
                path = path.substring(0, q);
            }
            int slash = path.lastIndexOf('/');
            if (slash >= 0 && slash < path.length() - 1) {
                return path.substring(slash + 1);
            }
        }
        return field + "_" + (i + 1) + ".pdf";
    }

    /**
     * 按多个候选键依次取值，返回第一个非空并 trim。用于兼容驼峰、下划线和中文键。
     */
    private static String first(JSONObject json, String... keys) {
        if (json == null) {
            return "";
        }
        for (String key : keys) {
            Object raw = json.get(key);
            if (raw == null) {
                continue;
            }
            String v;
            if (raw instanceof String) {
                v = ((String) raw).trim();
            } else if (raw instanceof Number) {
                v = String.valueOf(raw).trim();
            } else {
                v = json.getString(key);
                v = v == null ? "" : v.trim();
            }
            if (StringUtils.isNotEmpty(v)) {
                return v;
            }
        }
        return "";
    }

    /**
     * 必填校验：候选键都为空则抛中文异常，供本条失败返回。
     */
    private static String checkRequired(JSONObject json, String[] keys, String label) throws Exception {
        String v = first(json, keys);
        if (StringUtils.isEmpty(v)) {
            throw new Exception(label + "不能为空");
        }
        return v;
    }

    /**
     * SQL 字符串转义，把单引号翻倍，防止拼进 WHERE 时被注入。
     */
    private static String sql(String value) {
        if (value == null) {
            return "";
        }
        return value.replace("'", "''");
    }

    /**
     * null 转空串，避免 JSON 回写出现 null 或 SQL 拼出 "null"。
     */
    private static Object[] initSrcIdLocks() {
        Object[] locks = new Object[64];
        for (int i = 0; i < locks.length; i++) {
            locks[i] = new Object();
        }
        return locks;
    }

    /**
     * 按 src_id 取分段锁。
     */
    private static Object srcIdLock(String srcId) {
        int hash = srcId == null ? 0 : srcId.hashCode();
        return SRC_ID_LOCKS[(hash & Integer.MAX_VALUE) % SRC_ID_LOCKS.length];
    }

    private static String nvl(String v) {
        return v == null ? "" : v;
    }

    /**
     * OpenAPI 签名校验，<老板对接系统同步到BPM合同台账秘钥策略>（ApiUtils.makeSig）。
     * 主要逻辑：access_key 必须是 LBDJ；用约定密钥重算 sig，一致返回 "true"，否则返回错误 JSON。
     */
    private String checkSign(Map<String, Object> args) {
        String accessKey = args.get("accessKey") != null ? args.get("accessKey").toString() : null;
        String cmd = args.get("cmd") != null ? args.get("cmd").toString() : null;
        String timestamp = args.get("timestamp") != null ? args.get("timestamp").toString() : null;
        String sigMethod = args.get("sigMethod") != null ? args.get("sigMethod").toString() : null;
        String format = args.get("format") != null ? args.get("format").toString() : null;
        String sig = args.get("sig") != null ? args.get("sig").toString() : null;
        String data = args.get("data") != null ? args.get("data").toString() : null;
        if (!PARTNER_ACCESS_KEY_LBDJ.equals(accessKey)) {
            return error("非法调用者");
        }
        Map<String, String> params = new HashMap<String, String>();
        putIfNotNull(params, "data", data);
        params.put("cmd", cmd);
        params.put("access_key", accessKey);
        params.put("timestamp", timestamp);
        putIfNotNull(params, "sig_method", sigMethod);
        putIfNotNull(params, "format", format);
        String localSig = ApiUtils.makeSig(params, PARTNER_SECRET, null);
        return localSig.equals(sig) ? "true" : error("签名校验失败");
    }

    /**
     * 签名参数里只放入非空字段，空串不参与 makeSig。
     */
    private void putIfNotNull(Map<String, String> map, String key, String value) {
        if (value != null && !value.trim().isEmpty()) {
            map.put(key, value);
        }
    }

    /**
     * 组装单条成功明细：src_id、原合同 src_parent_id、合同号、bindId、审批单号、申请类型、附件是否完整。
     */
    private static Map<String, Object> successItem(int index, String srcId, String srcParentId,
                                                   String maConNo, String bindId, String spdh,
                                                   String applyType, boolean attachOk) {
        Map<String, Object> item = new HashMap<String, Object>(9);
        item.put("index", index);
        item.put("success", Boolean.TRUE);
        item.put("src_id", nvl(srcId));
        item.put("src_parent_id", nvl(srcParentId));
        item.put("ma_con_no", maConNo);
        item.put("bindId", bindId);
        item.put("spdh", spdh);
        item.put("apply_type", applyType);
        item.put("attachOk", attachOk);
        return item;
    }

    /**
     * 组装单条失败明细，带上 src_id 方便对方按主键重推，不整批回滚。
     */
    private static Map<String, Object> failItem(int index, String srcId, String srcParentId,
                                                String maConNo, String message) {
        Map<String, Object> item = new HashMap<String, Object>(9);
        item.put("index", index);
        item.put("success", Boolean.FALSE);
        item.put("src_id", nvl(srcId));
        item.put("src_parent_id", nvl(srcParentId));
        item.put("ma_con_no", maConNo);
        item.put("bindId", "");
        item.put("spdh", "");
        item.put("attachOk", Boolean.FALSE);
        item.put("message", message);
        return item;
    }

    /**
     * 汇总本批次返回。
     * 主要逻辑：
     * 1. 全部合同处理成功且附件全部成功：code=200；
     * 2. 全部合同处理失败：code=-1；
     * 3. 其余情况（部分合同失败，或合同已落库但存在附件失败）：code=206；
     * 4. attachFailCount 表示已落库但附件存在失败的合同条数，batchId 原样回写，不落合同主表。
     */
    private static String batchResult(String batchId, int total, int successCount, int failCount,
                                      int attachFailCount, List<Map<String, Object>> data) {
        Map<String, Object> res = new HashMap<String, Object>(8);
        if (failCount == 0 && attachFailCount == 0) {
            res.put("code", "200");
            res.put("message", "全部成功");
        } else if (successCount == 0) {
            res.put("code", "-1");
            res.put("message", "全部失败");
        } else if (failCount == 0) {
            res.put("code", "206");
            res.put("message", "部分成功，部分附件失败");
        } else if (attachFailCount == 0) {
            res.put("code", "206");
            res.put("message", "部分成功");
        } else {
            res.put("code", "206");
            res.put("message", "部分成功，部分合同或附件失败");
        }
        res.put("batchId", nvl(batchId));
        res.put("total", total);
        res.put("successCount", successCount);
        res.put("failCount", failCount);
        res.put("attachFailCount", attachFailCount);
        res.put("data", data);
        return JSONObject.toJSONString(res);
    }

    /**
     * 判断是否 SRC_ID 唯一索引冲突（ORA-00001 / UK_EU_TJHTGLP_SPD_SRC）。
     * 并发双插时当作已同步，走幂等返回。
     */
    private static boolean isUniqueConflict(Exception ex) {
        Throwable t = ex;
        while (t != null) {
            String m = t.getMessage();
            if (m != null) {
                String u = m.toUpperCase();
                if (u.contains("ORA-00001") || u.contains("UK_EU_TJHTGLP_SPD_SRC")
                        || (u.contains("UNIQUE") && u.contains("SRC_ID"))) {
                    return true;
                }
            }
            t = t.getCause();
        }
        return false;
    }

    /**
     * 入口级失败（签名错误、data 为空、未捕获系统异常），结构与批次返回一致，code 固定 -1。
     */
    private static String error(String msg) {
        Map<String, Object> res = new HashMap<String, Object>(8);
        res.put("code", "-1");
        res.put("message", msg);
        res.put("batchId", "");
        res.put("total", 0);
        res.put("successCount", 0);
        res.put("failCount", 0);
        res.put("attachFailCount", 0);
        res.put("data", null);
        return JSONObject.toJSONString(res);
    }

}
