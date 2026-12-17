package com.awspaas.user.apps.tjhtgl.webservice;

import com.actionsoft.apps.resource.plugin.profile.DCPluginProfile;
import com.actionsoft.bpms.api.common.ApiUtils;
import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.ProcessInstance;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.TaskInstance;
import com.actionsoft.bpms.commons.database.RowMap;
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
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.Closeable;
import java.io.File;
import java.io.InputStream;
import java.io.RandomAccessFile;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.file.Files;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * 老板对接(LBDJ)合同同步到 BPM：历史与实时共用一个 OpenAPI。
 * 新建/变更：每条独立建合同审批 v3.0 实例，填单后跳到结束事件，台账写成审批完成。
 * 合同状态只写 APPLY_TYPE（0新建/1变更合同/2终止/3变更单据），不用 CON_ST 区分。
 * SQLX 一律「新建」。终止：不新开流程，按 src_parent_id 把原单 APPLY_TYPE 改为 2。
 * 幂等键 SRC_ID；逐条提交，部分失败返回 code=206。主表不必落 BATCH_ID。
 */
@Controller(type = HandlerType.OPENAPI, apiName = "SyncContractToBpmApi",
        desc = "老板对接系统(LBDJ)合同同步到BPM合同台账，支持单条/批量、新建/变更/终止")
public class SyncContractToBpmApi {

    private static final String PARTNER_ACCESS_KEY_LBDJ = "LTGJ";
    private static final String PARTNER_SECRET = "xR07DhKH9sP2k7aGz8mQ5wE1rT6yU";

    private static final String PROCESS_DEF_ID = "obj_ef8381b637db415cad05b08175cf0b92";
    private static final String END_EVENT_DEF_ID = "obj_63cb80eaf2904a58b101d8b5ce6ca3e6";
    // 合同业务主表
    private static final String BO_CONTRACT_P = "BO_EU_TJHTGLP_SPD";
    // 合同业务履约方子表
    private static final String BO_CONTRACT_LY_S = "BO_EU_TJHTGLS_QSF";
    private static final String CONTRACT_BO_P_DEF_ID = "0d354166-a43d-46c8-821b-33565e720dc5";
    private static final String APP_ID = "com.awspaas.user.apps.tjhtgl";

    private static final String DEFAULT_JBR = "contractor";
    private static final String DEFAULT_YWX = "老板对接";
    private static final String DEFAULT_REV_COMP = "北京企座数字科技集团有限公司";
    private static final String DEFAULT_REV_COMP_PK = "91110105335497258Y";
    private static final String DEFAULT_REV_COMP_JC = "数字科技";
    private static final String DEFAULT_REV_COMP_JCID = "SZKJ";
    private static final String DEFAULT_CON_TYPE = "收款业务-数科收入（标准化）";
    private static final String DEFAULT_SYSTEM = "LBDJ";
    private static final String DEFAULT_DEPT_NO_4A = "2405186959980042148";
    private static final String DEFAULT_DEPT_NAME = "老板对接事业部";
    private static final int FILE_NAME_MAX = 120;
    private static final int FILE_MAX_BYTES = 80 * 1024 * 1024;
    // 超过 20MB 的附件改走 HTTP Range 分片下载，每片 8MB，单片失败最多重试 3 次
    private static final long FILE_RANGE_THRESHOLD_BYTES = 20L * 1024 * 1024;
    private static final int FILE_RANGE_CHUNK_BYTES = 8 * 1024 * 1024;
    private static final int FILE_RANGE_MAX_RETRY = 3;

    private static final Logger logger = LoggerFactory.getLogger(SyncContractToBpmApi.class);

    /**
     * 对外唯一入口：历史补数与实时增量都走这一条 OpenAPI。
     * 主要逻辑：
     * 1. 校验 access_key / 签名；
     * 2. 解析 data（单条对象、contracts/list 数组、或带 batchId 的包装对象）；
     * 3. 逐条调用 {@link #syncOne}，单条失败不影响其他条（不整批事务）；
     * 4. 按成功/失败条数返回 200 / 206 / -1，并把对方 batchId 原样回写。
     *
     * @param data      合同 JSON：一条对象，或 {batchId, contracts:[...]}
     * @param accessKey 调用方标识，须为 LBDJ
     * @param timestamp 签名时间戳
     * @param sig       签名
     * @param sigMethod 签名算法
     * @param format    返回格式
     * @return JSON 字符串，含 code、message、batchId、total、successCount、failCount、data
     */
    @Mapping(value = "SyncContractToBpmApi.syncContract")
    public String syncContract(@Param(value = "data", required = true) String data,
                               @Param(value = "access_key", required = true) String accessKey,
                               @Param(value = "timestamp", required = true) String timestamp,
                               @Param(value = "sig", required = true) String sig,
                               @Param(value = "sig_method", required = true) String sigMethod,
                               @Param(value = "format", required = true) String format) {
        try {
            logger.info("SyncContractToBpmApi.syncContract 收到请求, dataLen={}",
                    data == null ? 0 : data.length());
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
            JSONArray contracts;
            Object parsed = JSONObject.parse(data);
            if (parsed instanceof JSONArray) {
                contracts = (JSONArray) parsed;
            } else if (parsed instanceof JSONObject) {
                JSONObject root = (JSONObject) parsed;
                batchId = first(root, "batchId", "batch_id", "batchNo");
                contracts = extractContracts(data);
            } else {
                contracts = new JSONArray();
            }
            if (contracts.isEmpty()) {
                return error("data 中没有合同：请传对象，或 contracts/list 数组");
            }
            List<Map<String, Object>> results = new ArrayList<Map<String, Object>>();
            int successCount = 0;
            int failCount = 0;
            for (int i = 0; i < contracts.size(); i++) {
                JSONObject one = contracts.getJSONObject(i);
                Map<String, Object> item;
                try {
                    item = syncOne(one, i);
                } catch (Exception ex) {
                    logger.error("SyncContractToBpmApi 第{}条失败", i, ex);
                    item = failItem(i,
                            first(one, "src_id", "srcId", "SRC_ID"),
                            first(one, "src_parent_id", "srcParentId", "SRC_PARENT_ID"),
                            first(one, "ma_con_no", "conNo", "合同号", "合同编号"),
                            ex.getMessage());
                }
                results.add(item);
                if (Boolean.TRUE.equals(item.get("success"))) {
                    successCount++;
                } else {
                    failCount++;
                }
            }
            return batchResult(batchId, contracts.size(), successCount, failCount, results);
        } catch (Exception e) {
            logger.error("SyncContractToBpmApi.syncContract 异常", e);
            return error("系统异常：" + e.getMessage());
        }
    }

    /**
     * 处理一条合同。
     * 主要逻辑：
     * 1. 校验 src_id、合同号；规范化申请类型；
     * 2. apply_type=2 终止：不建流程，转 {@link #terminateInPlace}；
     * 3. 按 SRC_ID 查已有台账，命中则幂等返回；
     * 4. 变更(1/3)必须带 src_parent_id，且原合同已存在，新开一条流程并回写 OLDBINDID；
     * 5. 校验每个签署方 CUST_NM 非空；填主表/履约方默认值（经办人 contractor、业务线老板对接、电签、企座全称、READ_LABEL=1、SFBQ=F 等）；
     * 6. 创建合同审批 v3.0、启动、落 BO、传附件、跳到结束事件；
     * 7. 跳转后回写审批完成、APPLY_TYPE、SQLX=新建及 SRC_ID；失败则回滚本条；唯一冲突视为并发重复。
     *
     * @param src   一条合同 JSON
     * @param index 在本批次中的下标，写入返回清单
     * @return 本条成功或失败明细
     */
    private Map<String, Object> syncOne(JSONObject src, int index) throws Exception {
        String srcId = checkRequired(src, new String[]{"src_id", "srcId", "SRC_ID"}, "外部系统数据主键src_id");
        String maConNo = checkRequired(src, new String[]{"ma_con_no", "conNo", "合同号", "合同编号", "MA_CON_NO"}, "合同号");
        String applyType = normalizeApplyType(first(src, "apply_type", "applyType", "申请类型", "APPLY_TYPE"));
        String srcParentId = first(src, "src_parent_id", "srcParentId", "SRC_PARENT_ID");
        // 申请类型用 APPLY_TYPE 区分；创建类型 SQLX 固定「新建」（字典 tjhtgl.sqlx 按 SQLX 过滤）
        String sqlx = "新建";

        if ("2".equals(applyType)) {
            if (StringUtils.isEmpty(srcParentId)) {
                throw new Exception("终止合同必须传 src_parent_id，指向原合同 SRC_ID");
            }
            return terminateInPlace(src, index, srcId, srcParentId, maConNo);
        }

        RowMap existed = findBySrcId(srcId);
        if (existed != null) {
            Map<String, Object> ok = successItem(index, srcId, nvl(existed.getString("SRC_PARENT_ID")),
                    existed.getString("MA_CON_NO"), existed.getString("BINDID"),
                    existed.getString("SPDH"), nvl(existed.getString("APPLY_TYPE")), true);
            ok.put("message", "已存在，幂等返回");
            return ok;
        }

        RowMap parent = null;
        if ("1".equals(applyType) || "3".equals(applyType)) {
            if (StringUtils.isEmpty(srcParentId)) {
                throw new Exception("变更合同必须传 src_parent_id，指向原合同 SRC_ID");
            }
            parent = findBySrcId(srcParentId);
            if (parent == null) {
                throw new Exception("变更原合同不存在 SRC_ID=" + srcParentId);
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
        String createUserDeptId = resolveDeptId(first(src, "operator_dept", "initiator_dept", "经办部门"),
                jbrMap.getString("DEPARTMENTID"));
        String deptPathName = SDK.getRuleAPI().executeAtScript(
                "@departmentPathName(org," + createUserDeptId + ")");
        String deptPathId = SDK.getRuleAPI().executeAtScript(
                "@departmentPathId(org," + createUserDeptId + ")");

        String ywx = first(src, "ywx", "业务线");
        if (StringUtils.isEmpty(ywx)) {
            ywx = DEFAULT_YWX;
        }
        RowMap ywxMap = DBSql.getMap(
                "select YWX,SSJT,SSJTID from BO_EU_YWXWH where ywx='" + sql(ywx) + "'",
                new Object[]{});
        if (ywxMap == null || ywxMap.isEmpty()) {
            ywxMap = DBSql.getMap(
                    "select YWX,SSJT,SSJTID from " + BO_CONTRACT_P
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
            logger.warn("业务线字典无【{}】，仍按该名称回填，所属集团留空", ywx);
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
        String htqsfh = first(src, "htqsfh", "签署方式");
        if (StringUtils.isEmpty(htqsfh) || "电签".equals(htqsfh)) {
            htqsfh = "1";
        } else if ("线下".equals(htqsfh)) {
            htqsfh = "0";
        }

        BO boP = new BO();
        boP.set("OPERATOR", jbr);
        boP.set("JBRBMNM", deptPathName);
        boP.set("BMPATH", deptPathName);
        boP.set("RESP_DEPT", deptPathId);
        boP.set("YWX", ywx);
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
        boP.set("SFQZSP", sfqzsp);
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
        boP.set("PRJ_NM_LVL1", first(src, "prj_nm_lvl1", "prjNmLvl1", "项目名称（一级）", "项目名称(一级)"));
        boP.set("PRJ_NM_LVL2", first(src, "prj_nm_lvl2", "prjNmLvl2", "项目名称（二级）", "项目名称(二级)"));
        boP.set("PRJ_NM_LVL3", first(src, "prj_nm_lvl3", "prjNmLvl3", "项目名称（三级）", "项目名称(三级)"));
        boP.set("PRJ_CODE", first(src, "prj_code", "prjCode", "项目编号"));
        String conAmt = first(src, "con_amt", "conAmt", "合同金额");
        if (StringUtils.isNotEmpty(conAmt)) {
            boP.set("CON_AMT", conAmt);
        }
        Date signDt = parseDate(first(src, "sign_dt", "signDt", "签订日期", "签署日期"));
        Date effDt = parseDate(first(src, "eff_dt", "effDt", "生效日期"));
        Date expDt = parseDate(first(src, "exp_dt", "expDt", "到期日期"));
        if (signDt != null) {
            boP.set("SIGN_DT", signDt);
        }
        if (effDt != null) {
            boP.set("EFF_DT", effDt);
        }
        if (expDt != null) {
            boP.set("EXP_DT", expDt);
        }
        boP.set("DJCJRQ", new Date());
        String ownership = firstPathId(deptPathId);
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
        StringBuilder pty = new StringBuilder();
        List<BO> qsfList = new ArrayList<BO>();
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
            if (StringUtils.isNotEmpty(custNm)) {
                if (pty.length() > 0) {
                    pty.append("|");
                }
                pty.append(custNm);
            }
        }
        boP.set("CON_PTY", pty.toString());

        String spdh = SDK.getRuleAPI().executeAtScript(
                "@getyyyymmdd()@sequence(@year@month@date(),5,0,1)");
        boP.set("SPDH", spdh);

        UserContext uc = UserContext.fromUID(jbr);
        String title = "【合同审批】" + conNm + " " + maConNo;
        ProcessInstance processInstance = SDK.getProcessAPI().createProcessInstance(
                PROCESS_DEF_ID, jbr, title);
        String bindId = processInstance.getId();
        TaskInstance taskInst;
        boolean attachOk = true;
        try {
            taskInst = SDK.getProcessAPI().start(processInstance).fetchActiveTasks().get(0);
            SDK.getProcessAPI().setTrash(processInstance.getId(), false);
            SDK.getTaskAPI().setTrash(taskInst.getId(), false);
            SDK.getBOAPI().create(BO_CONTRACT_P, boP, processInstance, uc);
            if (!qsfList.isEmpty()) {
                SDK.getBOAPI().create(BO_CONTRACT_LY_S, qsfList, processInstance, uc);
            }
            attachOk = uploadAllFiles(src, processInstance, taskInst, boP, jbr);
            SDK.getTaskAPI().commitComment(taskInst.getId(), jbr, "提交", "LBDJ同步自动结束", true);
            SDK.getTaskAPI().jumpActivity(taskInst.getId(), jbr, END_EVENT_DEF_ID);
            restoreAfterJump(bindId, srcId, srcParentId, maConNo, applyType, spdh);
        } catch (Exception ex) {
            rollbackCreated(bindId, jbr);
            if (isUniqueConflict(ex)) {
                RowMap raced = findBySrcId(srcId);
                if (raced != null) {
                    Map<String, Object> ok = successItem(index, srcId, srcParentId,
                            raced.getString("MA_CON_NO"), raced.getString("BINDID"),
                            raced.getString("SPDH"), applyType, true);
                    ok.put("message", "并发重复，幂等返回");
                    return ok;
                }
            }
            throw ex;
        }
        Map<String, Object> ok = successItem(index, srcId, srcParentId, maConNo, bindId, spdh, applyType, attachOk);
        if (!attachOk) {
            ok.put("message", "台账已落库，部分附件失败");
        }
        if (!SDK.getProcessAPI().isEndById(bindId)) {
            ok.put("message", nvl((String) ok.get("message")) + "；流程未落到end，请检查结束事件跳转");
        }
        return ok;
    }

    /**
     * 终止合同：对方会另给一个新 src_id，并用 src_parent_id 指向原合同。
     * 主要逻辑：
     * 1. 不创建新流程、不插新主表行；
     * 2. 用 src_parent_id（找不到再试本条 src_id）定位原合同；
     * 3. 原单 APPLY_TYPE 已是 2 则幂等成功；否则只把原单 APPLY_TYPE 改为 2（不改 CON_ST）；
     * 4. 终止事件自己的 src_id 不覆盖原单 SRC_ID；SQLX 保持「新建」。
     *
     * @param src         本条请求（预留，当前不落附件）
     * @param index       批次下标
     * @param srcId       终止事件的新主键，仅回写给对方
     * @param srcParentId 原合同 SRC_ID
     * @param maConNo     合同号，仅用于报错信息
     * @return 本条结果，bindId/spdh 取原合同
     */
    private Map<String, Object> terminateInPlace(JSONObject src, int index, String srcId,
                                                 String srcParentId, String maConNo) throws Exception {
        RowMap already = findBySrcId(srcId);
        if (already != null && "2".equals(nvl(already.getString("APPLY_TYPE")))) {
            Map<String, Object> ok = successItem(index, srcId, nvl(already.getString("SRC_PARENT_ID")),
                    already.getString("MA_CON_NO"), already.getString("BINDID"),
                    already.getString("SPDH"), "2", true);
            ok.put("message", "已终止，幂等返回");
            return ok;
        }
        RowMap target = null;
        if (StringUtils.isNotEmpty(srcParentId)) {
            target = findBySrcId(srcParentId);
        }
        if (target == null) {
            target = findBySrcId(srcId);
        }
        if (target == null) {
            throw new Exception("终止失败：找不到原合同 SRC_ID=" + nvl(srcParentId)
                    + "（src_parent_id）/ " + srcId + "，合同号=" + maConNo);
        }
        String bindId = target.getString("BINDID");
        if (StringUtils.isEmpty(bindId)) {
            throw new Exception("终止失败：原合同 BINDID 为空 SRC_ID=" + nvl(srcParentId));
        }
        if ("2".equals(nvl(target.getString("APPLY_TYPE")))) {
            Map<String, Object> ok = successItem(index, srcId, nvl(srcParentId),
                    target.getString("MA_CON_NO"), bindId, target.getString("SPDH"), "2", true);
            ok.put("message", "原合同已终止，幂等返回");
            return ok;
        }
        DBSql.update("update " + BO_CONTRACT_P
                + " set APPLY_TYPE='2', SQLX='新建'"
                + " where BINDID='" + sql(bindId) + "'");
        Map<String, Object> ok = successItem(index, srcId, nvl(srcParentId),
                nvl(target.getString("MA_CON_NO")), bindId, target.getString("SPDH"), "2", true);
        ok.put("message", "原合同已终止");
        return ok;
    }

    /**
     * 流程跳到结束事件后，部分节点可能改写合同号、审批状态等，这里再刷回同步口径。
     * 主要逻辑：按 BINDID 更新主表，固定审批完成、APPLY_TYPE、SQLX=新建、SYSTEM=LBDJ，
     * 并写回 SRC_ID / SRC_PARENT_ID / 合同号 / 审批单号 / 电签默认值。不靠 CON_ST 表示业务状态。
     *
     * @param bindId      流程实例 ID
     * @param srcId       对方主键
     * @param srcParentId 变更时的原合同主键，新建可空
     * @param maConNo     对方合同号
     * @param applyType   0/1/3
     * @param spdh        本条审批单号
     */
    private void restoreAfterJump(String bindId, String srcId, String srcParentId,
                                  String maConNo, String applyType, String spdh) {
        DBSql.update("UPDATE " + BO_CONTRACT_P
                + " SET MA_CON_NO='" + sql(maConNo)
                + "', APV_ST='审批完成'"
                + ", SYSTEM='" + sql(DEFAULT_SYSTEM) + "'"
                + ", SRC_ID='" + sql(srcId) + "'"
                + ", SRC_PARENT_ID='" + sql(nvl(srcParentId)) + "'"
                + ", APPLY_TYPE='" + sql(applyType) + "'"
                + ", SQLX='新建'"
                + ", HTQSFH='1'"
                + ", FILING_LOCALE='电签'"
                + ", REV_COMP='" + sql(DEFAULT_REV_COMP) + "'"
                + ", REV_COMP_PK='" + sql(DEFAULT_REV_COMP_PK) + "'"
                + ", SPDH='" + sql(spdh) + "'"
                + " WHERE BINDID='" + sql(bindId) + "'");
    }

    /**
     * 按字段分别上传本条合同的全部附件，并回写主表文件名。
     * 主要逻辑：
     * 合同文本→ORIG_FILE（未盖章），存档文件→ARCHIVES_FILE（盖章），
     * 前置审批→QZSPFJ（有则 SFQZSP=是），合同附件→DJ_FILE，其它→OTH_FILE。
     * 某字段声明了附件但全部失败时返回 false，台账仍保留。
     *
     * @return true 表示各有附件字段都至少成功一件，或本来就没有附件
     */
    private boolean uploadAllFiles(JSONObject src, ProcessInstance processInstance,
                                   TaskInstance taskInst, BO boP, String jbr) {
        boolean ok = true;
        String orig = uploadField(src, processInstance, taskInst, boP, jbr, "ORIG_FILE",
                new String[]{"orig_files", "origFiles", "orig_file", "合同文本", "待签署文件"});
        String arch = uploadField(src, processInstance, taskInst, boP, jbr, "ARCHIVES_FILE",
                new String[]{"archives_files", "archivesFiles", "archives_file", "存档文件", "已签署文件"});
        String qz = uploadField(src, processInstance, taskInst, boP, jbr, "QZSPFJ",
                new String[]{"qzsp_files", "qzspFiles", "qzspfj", "前置审批附件"});
        String dj = uploadField(src, processInstance, taskInst, boP, jbr, "DJ_FILE",
                new String[]{"dj_files", "djFiles", "dj_file", "attachments", "合同附件", "附件"});
        String oth = uploadField(src, processInstance, taskInst, boP, jbr, "OTH_FILE",
                new String[]{"oth_files", "othFiles", "oth_file"});
        if (orig == null || arch == null || qz == null || dj == null || oth == null) {
            ok = false;
        }
        boolean changed = false;
        if (StringUtils.isNotEmpty(orig)) {
            boP.set("ORIG_FILE", cutName(orig));
            changed = true;
        }
        if (StringUtils.isNotEmpty(arch)) {
            boP.set("ARCHIVES_FILE", cutName(arch));
            changed = true;
        }
        if (StringUtils.isNotEmpty(qz)) {
            boP.set("QZSPFJ", qz);
            if (StringUtils.isEmpty(boP.getString("SFQZSP")) || "否".equals(boP.getString("SFQZSP"))) {
                boP.set("SFQZSP", "是");
            }
            changed = true;
        }
        if (StringUtils.isNotEmpty(dj)) {
            boP.set("DJ_FILE", cutName(dj));
            changed = true;
        }
        if (StringUtils.isNotEmpty(oth)) {
            boP.set("OTH_FILE", oth);
            changed = true;
        }
        if (changed) {
            SDK.getBOAPI().update(BO_CONTRACT_P, boP);
        }
        return ok;
    }

    /**
     * 上传某一个 BO 附件字段下的文件列表。
     * 主要逻辑（对齐 BpmSyncYGApiDeclare）：
     * 1. 从 JSON 取出数组/对象/URL 字符串；
     * 2. 优先 fileUrl 服务端下载，否则 fileStream Base64 解码；
     * 3. 写入表单 DC（!form-ui-file-），文件名用 @@@@ 拼接；
     * 4. 没有附件返回空串；有附件但全部失败返回 null。
     *
     * @param boItemName 主表附件字段名，如 ORIG_FILE
     * @param keys       对方 JSON 里可能的键名
     */
    private String uploadField(JSONObject src, ProcessInstance processInstance, TaskInstance taskInst,
                               BO boP, String jbr, String boItemName, String[] keys) {
        JSONArray files = extractFiles(src, keys);
        if (files == null || files.isEmpty()) {
            return "";
        }
        DCPluginProfile dcProfile = SDK.getDCAPI().getDCProfile(APP_ID, "!form-ui-file-");
        StringBuilder names = new StringBuilder();
        int ok = 0;
        for (int i = 0; i < files.size(); i++) {
            JSONObject attach = files.getJSONObject(i);
            String fileName = first(attach, "fileName", "file_name", "name");
            String fileUrl = first(attach, "fileUrl", "file_url", "url");
            String fileStream = attach.getString("fileStream");
            if (StringUtils.isEmpty(fileName)) {
                fileName = guessFileName(fileUrl, boItemName, i);
            }
            DownloadSource downloaded = null;
            try {
                if (StringUtils.isNotEmpty(fileUrl)) {
                    downloaded = downloadUrl(fileUrl);
                } else if (StringUtils.isNotEmpty(fileStream)) {
                    downloaded = DownloadSource.fromBytes(
                            new sun.misc.BASE64Decoder().decodeBuffer(fileStream));
                } else {
                    logger.warn("附件缺少 fileUrl/fileStream, field={}, name={}", boItemName, fileName);
                    continue;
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
                DCContext dc = new DCContext(UserContext.fromUID(jbr), dcProfile, APP_ID,
                        groupValue.toString(), boItemName, fileName);
                InputStream in = downloaded.openStream();
                try {
                    SDK.getDCAPI().write(in, dc);
                } finally {
                    closeQuietly(in);
                }
                if (names.length() > 0) {
                    names.append("@@@@");
                }
                names.append(fileName);
                ok++;
            } catch (Exception e) {
                logger.error("附件上传失败 field={} name={}", boItemName, fileName, e);
            } finally {
                if (downloaded != null) {
                    downloaded.cleanup();
                }
            }
        }
        if (ok == 0) {
            return null;
        }
        return names.toString();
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
                    logger.warn("附件不支持Range分片下载，回退整文件下载: {}", e.getMessage());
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
                        logger.warn("附件分片下载重试 range={}-{} retry={}/{} err={}",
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
            if (temp != null && temp.exists() && !temp.delete()) {
                logger.warn("临时附件文件删除失败: {}", temp.getAbsolutePath());
            }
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
     * @param fileUrl     下载地址
     * @param raf         临时文件
     * @param offset      本片起始偏移
     * @param end         本片结束偏移（闭区间）
     * @param knownTotal  已知文件总大小，首次下载时为 -1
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
         */
        InputStream openStream() throws Exception {
            if (file != null) {
                return Files.newInputStream(file.toPath());
            }
            return new ByteArrayInputStream(bytes == null ? new byte[0] : bytes);
        }

        /**
         * 清理临时文件，删除失败仅记录日志。
         */
        void cleanup() {
            if (file != null && file.exists() && !file.delete()) {
                logger.warn("临时附件文件删除失败: {}", file.getAbsolutePath());
            }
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
     * 从 data 中抽出合同数组。
     * 主要逻辑：已是数组则直接用；对象则依次看 contracts / list / data；
     * 都没有则把整个对象当成一条合同。
     */
    private JSONArray extractContracts(String data) {
        JSONArray arr = new JSONArray();
        if (StringUtils.isEmpty(data)) {
            return arr;
        }
        Object parsed = JSONObject.parse(data);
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
     * 解析经办部门 BPM UUID。
     * 主要逻辑：先按 4A 部门号 DEPARTMENTNO 查；没有再用「老板对接事业部」名称；
     * 再没有用经办人主岗部门。本接口不考虑兼职身份。
     *
     * @param deptNo          对方传入的部门号或部门名
     * @param fallbackDeptId  经办人 ORGUSER.DEPARTMENTID
     */
    private String resolveDeptId(String deptNo, String fallbackDeptId) {
        if (StringUtils.isNotEmpty(deptNo)) {
            RowMap dept = DBSql.getMap(
                    "select ID from ORGDEPARTMENT where DEPARTMENTNO='" + sql(deptNo) + "'",
                    new Object[]{});
            if (dept != null && !dept.isEmpty()) {
                return dept.getString("ID");
            }
        }
        RowMap named = DBSql.getMap(
                "select ID from ORGDEPARTMENT where DEPARTMENTNAME='" + sql(DEFAULT_DEPT_NAME) + "'",
                new Object[]{});
        if (named != null && !named.isEmpty()) {
            return named.getString("ID");
        }
        if (StringUtils.isNotEmpty(fallbackDeptId)) {
            return fallbackDeptId;
        }
        throw new RuntimeException("经办部门不存在：4A=" + DEFAULT_DEPT_NO_4A + " / " + DEFAULT_DEPT_NAME);
    }

    /**
     * 按外部主键查 LBDJ 台账最新一条。
     * 主要逻辑：SYSTEM=LBDJ 且 SRC_ID 相等，按 CREATEDATE 倒序取 rownum=1。
     * 用于幂等、变更找原单、终止定位。
     */
    private RowMap findBySrcId(String srcId) {
        if (StringUtils.isEmpty(srcId)) {
            return null;
        }
        return DBSql.getMap(
                "select * from (select ID,BINDID,APPLY_TYPE,APV_ST,CON_ST,SPDH,MA_CON_NO,"
                        + "SRC_ID,SRC_PARENT_ID from "
                        + BO_CONTRACT_P + " where SYSTEM='" + sql(DEFAULT_SYSTEM)
                        + "' and SRC_ID='" + sql(srcId)
                        + "' order by CREATEDATE desc) t where rownum=1",
                new Object[]{});
    }

    /**
     * 本条创建失败时回滚，不影响批次里已成功的其他合同。
     * 主要逻辑：先删履约方子表和主表，再删流程实例。
     */
    private void rollbackCreated(String processBindId, String jbr) {
        if (StringUtils.isNotEmpty(processBindId)) {
            try {
                SDK.getBOAPI().removeByBindId(BO_CONTRACT_LY_S, processBindId);
            } catch (Exception ignore) {
                // ignore
            }
            try {
                SDK.getBOAPI().removeByBindId(BO_CONTRACT_P, processBindId);
            } catch (Exception ignore) {
                // ignore
            }
        }
        if (StringUtils.isNotEmpty(processBindId) && StringUtils.isNotEmpty(jbr)) {
            try {
                SDK.getProcessAPI().deleteById(processBindId, jbr);
            } catch (Exception e) {
                logger.warn("回滚删除流程失败 bindId={}", processBindId, e);
            }
        }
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
        String[] fmts = {"yyyy-MM-dd", "yyyy/MM/dd", "yyyyMMdd", "yyyy-MM-dd HH:mm:ss"};
        for (String f : fmts) {
            try {
                return new SimpleDateFormat(f).parse(s.trim());
            } catch (Exception ignore) {
                // next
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
     * 截断附件文件名拼接串，避免超过主表 TEXT 长度（按 120 字切）。
     */
    private static String cutName(String names) {
        if (names == null) return "";
        if (names.length() <= FILE_NAME_MAX) {
            return names;
        }
        return names.substring(0, FILE_NAME_MAX);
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
            String v = json.getString(key);
            if (StringUtils.isNotEmpty(v)) {
                return v.trim();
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
    private static String nvl(String v) {
        return v == null ? "" : v;
    }

    /**
     * OpenAPI 签名校验，算法与旅途管家接口相同（ApiUtils.makeSig）。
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
     * 主要逻辑：全部成功 code=200，全部失败 -1，部分成功 206；
     * batchId 原样回写，不落合同主表。
     */
    private static String batchResult(String batchId, int total, int successCount, int failCount,
                                      List<Map<String, Object>> data) {
        Map<String, Object> res = new HashMap<String, Object>(7);
        if (failCount == 0) {
            res.put("code", "200");
            res.put("message", "全部成功");
        } else if (successCount == 0) {
            res.put("code", "-1");
            res.put("message", "全部失败");
        } else {
            res.put("code", "206");
            res.put("message", "部分成功");
        }
        res.put("batchId", nvl(batchId));
        res.put("total", total);
        res.put("successCount", successCount);
        res.put("failCount", failCount);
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
        res.put("data", null);
        return JSONObject.toJSONString(res);
    }
}
