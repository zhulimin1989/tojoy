package com.awspaas.user.apps.tjapmgt.webservice;

import com.actionsoft.bpms.api.OpenApiClient;
import com.alibaba.fastjson.JSONArray;
import com.alibaba.fastjson.JSONObject;
import com.alibaba.fastjson.parser.Feature;

import java.io.File;
import java.io.FileInputStream;
import java.nio.charset.StandardCharsets;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Base64;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * 员工借款与报销 OpenAPI 本地联调，调用方式对齐 {@link TestYG}。
 * <p>
 * 主数据来自本地 Oracle TJBPM/TJBPM：ORGUSER、BO_EU_YWXWH、BO_TJ_XJLLXM_DA、
 * BO_TJ_YGSKZHMX、BO_TJ_TJFRDW_DA、BO_EU_FRDW_YWX、BO_TJ_FKYWYT_DA、
 * VIEW_TJ_FYXM_DA、BO_TJ_TJFRBM_DA、BO_EU_RYFL_EDSY、BO_EU_APMGT_YGM。
 * <p>
 * 改 {@link #CASE} 跑单场景；{@link #RUN_ALL}=true 会按顺序跑完全部（正向会真实起流程）。
 * 接口方法是 BpmSyncYGApi.syncYGM，需在连接中心按 BpmSyncApi 同样发布 Java 注解。
 */
public class TestYG {

    /** 改这里切换场景，逗号分隔可一次跑多条；取值见 main 里的 case 列表。 */
    private static final String CASE = "PAY_WY_1";
    private static final boolean RUN_ALL = true;

    private static final String API_SERVER = "http://localhost:8088/portal/api";
    private static final String ACCESS_KEY = "LTGJ";
    private static final String SECRET = "xR07DhKH9sP2k7aGz8mQ5wE1rT6yU";
    private static final String SYNC_YGM = "BpmSyncYGApi.syncYGM";

    // ----- TJBPM 已核对的主数据 -----
    private static final String JBR = "niechaomei";
    /** 4A pk_dept，财务信息部；聂超妹在该部门兼任「资金计划财务官」。 */
    private static final String INITIATOR_DEPT = "1001A31000000003ASBB";
    /** 存在的部门，但聂超妹无任职，用来覆盖匹配失败。 */
    private static final String INITIATOR_DEPT_NO_MAP = "1001A8100000000002T0";
    private static final String PART_DEPT_ID = "dcbb4b15-b4c9-4e4b-ab17-22d42a0e376c";
    private static final String PART_ROLE_ID = "77358089-6613-46ae-9db0-7d1b99552f9c";
    private static final String PRIMARY_ROLE_ID = "03debcc2-ec3a-44bf-a733-6863ad29c5f5";
    private static final String JDBC_URL = "jdbc:oracle:thin:@localhost:1521:ORCL";
    private static final String JDBC_USER = "TJBPM";
    private static final String JDBC_PASSWORD = "TJBPM";
    private static final String YWX = "财务管理中心";
    private static final String FKDW = "91110000560418843A";
    private static final String PAYEE = "TJ942983";
    private static final String PAYEE_ACCT = "6226220161592406";
    private static final String YSKM_NO_HT = "LC34";
    private static final String YWLX_NO_HT = "LC3401";
    private static final String YT_NO_HT = "YT-LC040402-01";
    private static final String XMMC = "XM180010001";
    private static final String HSBM = "01_010401";
    private static final String YSKM_HT = "LC38";
    private static final String YWLX_HT = "LC3802";
    private static final String YT_HT = "YT-LC070301-01";
    private static final String CONTRACT_APPLY_ID = "b76ec26a-0eb2-4be2-b2cd-d420a6dc5c38";
    private static final String APV_BINDID = "e72fc646-15c0-4451-8505-4f023b4a7644";
    /** 聂超妹名下、付款单位匹配、旧付款累计为 0：财务中台迁移云劳务协议 6000。 */
    private static final String HT_ATTACH_APPLY_ID = "92992c43-5ee0-46ad-b2ba-f64968953fa5";
    private static final String HT_ATTACH_APV_BINDID = "d01475d8-e143-4f53-83cf-9a9aaaa7dd31";
    private static final String HT_ATTACH_SPDH = "2026091100022";
    private static final String GZJF_PAYEE = "TJ901724";
    private static final String GZJF_ACCT = "6222000200115297814";
    private static final String FORBIDDEN_YT = "YT-LC040408-01";
    private static final String FKDW_OTHER_YWX = "91110400MAK5J7GE7M";

    public static void main(String[] args) {
        List<String> cases;
        List<String> passed = new java.util.ArrayList<String>();
        List<String> failed = new java.util.ArrayList<String>();
        if (RUN_ALL) {
            List<String> queryCases = Arrays.asList(
                    "QUERY_YWX", "QUERY_YSKM", "QUERY_XMMC", "QUERY_YT", "QUERY_HSBM", "QUERY_YHZH", "QUERY_HT");
            List<String> syncCases = Arrays.asList(
                    "PAY_WY_1", "PAY_WY_1_CX_1", "PAY_WY_2", "PAY_WY_2_CX_2",
                    "PAY_YQZL_1", "PAY_XX_1", "CX_1", "CX_2",
                    "UNCOMMIT", "ATTACH", "YGGZJF", "WITH_CONTRACT", "HT_ATTACH_UNCOMMIT", "HT_ATTACH_SUBMIT",
                    "MULTI_FK", "ABSTRACT_DEFAULT",
                    "JBR_MISS", "JBR_NOT_EXIST", "YWX_NOT_EXIST", "YSKM_NOT_EXIST",
                    "PAYEE_NOT_EXIST", "FKDW_NOT_EXIST", "FKDW_YWX_MISMATCH",
                    "CX_WITH_FK", "MISS_FKBODY", "PAY_TYPE_MISS", "BXTYPE_NO_CX", "CX_NO_CXBODY",
                    "YWLX_NOT_EXIST", "XMMC_NOT_EXIST", "YT_NOT_EXIST", "HSBM_NOT_EXIST",
                    "SENSITIVE", "YGGZJF_NO_QUOTA", "YGGZJF_BAD_YT", "CONTRACT_NOT_FOUND", "HT_NO_CONTRACT");
            cases = new ArrayList<String>();
            cases.addAll(queryCases);
            cases.addAll(syncCases);
            for (String syncCase : syncCases) {
                cases.add(syncCase + "#PART");
            }
            cases.add("INITIATOR_DEPT_NOT_EXIST");
            cases.add("INITIATOR_DEPT_NO_MAP");
        } else {
            cases = Arrays.asList(CASE.split(","));
        }
        for (String name : cases) {
            System.out.println("======== " + name + " ========");
            try {
                runCase(name);
                passed.add(name);
                System.out.println("RESULT " + name + " PASS");
            } catch (Exception e) {
                failed.add(name + " -> " + e.getMessage());
                System.out.println("RESULT " + name + " FAIL " + e.getMessage());
                e.printStackTrace();
            }
        }
        System.out.println("======== SUMMARY ========");
        System.out.println("PASS " + passed.size() + "/" + cases.size() + " " + passed);
        System.out.println("FAIL " + failed.size() + " " + failed);
        if (!failed.isEmpty()) {
            System.exit(1);
        }
    }

    private static void runCase(String name) throws Exception {
        boolean part = name.endsWith("#PART");
        String baseName = part ? name.substring(0, name.length() - 5) : name;
        if (baseName.startsWith("QUERY_")) {
            runQuery(baseName);
            return;
        }
        JSONObject data = baseData();
        boolean expectOk = true;
        if ("PAY_WY_1".equals(baseName)) {
            pay(data, "网银支付", "1", null, false);
        } else if ("PAY_WY_1_CX_1".equals(baseName)) {
            pay(data, "网银支付", "1", "1", false);
        } else if ("PAY_WY_2".equals(baseName)) {
            pay(data, "网银支付", "2", null, false);
        } else if ("PAY_WY_2_CX_2".equals(baseName)) {
            pay(data, "网银支付", "2", "2", false);
        } else if ("PAY_YQZL_1".equals(baseName)) {
            pay(data, "银企直联", "1", null, false);
        } else if ("PAY_XX_1".equals(baseName)) {
            pay(data, "线下已付", "1", null, false);
        } else if ("CX_1".equals(baseName)) {
            cxOnly(data, "1");
        } else if ("CX_2".equals(baseName)) {
            cxOnly(data, "2");
        } else if ("UNCOMMIT".equals(baseName)) {
            pay(data, "网银支付", "1", null, false);
            data.put("uncommit", "Y");
        } else if ("ATTACH".equals(baseName)) {
            pay(data, "网银支付", "1", null, false);
            data.put("attachments", sampleAttachments());
        } else if ("YGGZJF".equals(baseName)) {
            pay(data, "网银支付", "1", null, false);
            data.put("payee", GZJF_PAYEE);
            data.put("collection_account", GZJF_ACCT);
            data.put("yggzjf", "1");
            data.put("fkbodys", oneFk(YWLX_NO_HT, YT_NO_HT, 10));
        } else if ("WITH_CONTRACT".equals(baseName)) {
            pay(data, "网银支付", "1", null, true);
            // 本地该合同已付累计超过合同额，自动提交会校验失败；先覆盖关联合同建单
            data.put("uncommit", "Y");
        } else if ("HT_ATTACH_UNCOMMIT".equals(baseName)) {
            payWithRemainContract(data);
            data.put("attachments", sampleAttachments());
            data.put("uncommit", "Y");
        } else if ("HT_ATTACH_SUBMIT".equals(baseName)) {
            payWithRemainContract(data);
            data.put("attachments", sampleAttachments());
        } else if ("MULTI_FK".equals(baseName)) {
            pay(data, "网银支付", "1", null, false);
            JSONArray fks = oneFk(YWLX_NO_HT, YT_NO_HT, 10);
            fks.add(fkBody(YWLX_NO_HT, YT_NO_HT, 5.5));
            data.put("fkbodys", fks);
        } else if ("ABSTRACT_DEFAULT".equals(baseName)) {
            pay(data, "网银支付", "1", null, false);
            data.remove("abstract");
            data.put("uncommit", "Y");
        } else if ("JBR_MISS".equals(baseName)) {
            expectOk = false;
            pay(data, "网银支付", "1", null, false);
            data.remove("jbr");
        } else if ("JBR_NOT_EXIST".equals(baseName)) {
            expectOk = false;
            pay(data, "网银支付", "1", null, false);
            data.put("jbr", "not_exist_user");
        } else if ("YWX_NOT_EXIST".equals(baseName)) {
            expectOk = false;
            pay(data, "网银支付", "1", null, false);
            data.put("ywx", "不存在的业务线");
        } else if ("YSKM_NOT_EXIST".equals(baseName)) {
            expectOk = false;
            pay(data, "网银支付", "1", null, false);
            data.put("yskm", "NO_SUCH_KM");
        } else if ("PAYEE_NOT_EXIST".equals(baseName)) {
            expectOk = false;
            pay(data, "网银支付", "1", null, false);
            data.put("payee", "TJ000000");
            data.put("collection_account", "0000000000000000");
        } else if ("FKDW_NOT_EXIST".equals(baseName)) {
            expectOk = false;
            pay(data, "网银支付", "1", null, false);
            data.put("payment_unit", "00000000000000000X");
        } else if ("FKDW_YWX_MISMATCH".equals(baseName)) {
            expectOk = false;
            pay(data, "网银支付", "1", null, false);
            data.put("payment_unit", FKDW_OTHER_YWX);
        } else if ("CX_WITH_FK".equals(baseName)) {
            expectOk = false;
            pay(data, "冲销", "1", "1", false);
        } else if ("MISS_FKBODY".equals(baseName)) {
            expectOk = false;
            pay(data, "网银支付", "1", null, false);
            data.remove("fkbodys");
        } else if ("PAY_TYPE_MISS".equals(baseName)) {
            expectOk = false;
            pay(data, "网银支付", "1", null, false);
            data.remove("payment_type");
        } else if ("BXTYPE_NO_CX".equals(baseName)) {
            expectOk = false;
            pay(data, "网银支付", "1", null, false);
            data.put("reimbursement_type", "1");
        } else if ("CX_NO_CXBODY".equals(baseName)) {
            expectOk = false;
            data.put("jsfs", "冲销");
            data.put("reimbursement_type", "1");
        } else if ("YWLX_NOT_EXIST".equals(baseName)) {
            expectOk = false;
            pay(data, "网银支付", "1", null, false);
            data.put("fkbodys", oneFk("NO_SUCH_YWLX", YT_NO_HT, 10));
        } else if ("XMMC_NOT_EXIST".equals(baseName)) {
            expectOk = false;
            pay(data, "网银支付", "1", null, false);
            JSONObject body = fkBody(YWLX_NO_HT, YT_NO_HT, 10);
            body.put("xmmc", "NO_SUCH_XM");
            JSONArray fks = new JSONArray();
            fks.add(body);
            data.put("fkbodys", fks);
        } else if ("YT_NOT_EXIST".equals(baseName)) {
            expectOk = false;
            pay(data, "网银支付", "1", null, false);
            data.put("fkbodys", oneFk(YWLX_NO_HT, "YT-NOT-EXIST", 10));
        } else if ("HSBM_NOT_EXIST".equals(baseName)) {
            expectOk = false;
            pay(data, "网银支付", "1", "1", false);
            data.put("cxbodys", oneCx(YWLX_NO_HT, "99_999999", 10));
        } else if ("SENSITIVE".equals(baseName)) {
            expectOk = false;
            pay(data, "网银支付", "1", null, false);
            data.put("remarks", "备注含请客和领导");
        } else if ("YGGZJF_NO_QUOTA".equals(baseName)) {
            expectOk = false;
            pay(data, "网银支付", "1", null, false);
            data.put("yggzjf", "1");
        } else if ("YGGZJF_BAD_YT".equals(baseName)) {
            expectOk = false;
            pay(data, "网银支付", "1", null, false);
            data.put("payee", GZJF_PAYEE);
            data.put("collection_account", GZJF_ACCT);
            data.put("yggzjf", "1");
            data.put("fkbodys", oneFk("LC3407", FORBIDDEN_YT, 10));
        } else if ("CONTRACT_NOT_FOUND".equals(baseName)) {
            expectOk = false;
            pay(data, "网银支付", "1", null, false);
            data.put("contract_apply_id", "00000000-0000-0000-0000-000000000000");
            data.put("apv_bindid", "00000000-0000-0000-0000-000000000000");
        } else if ("HT_NO_CONTRACT".equals(baseName)) {
            expectOk = false;
            pay(data, "网银支付", "1", null, false);
            data.put("yskm", YSKM_HT);
            data.put("fkbodys", oneFk(YWLX_HT, YT_HT, 10));
        } else if ("INITIATOR_DEPT_NOT_EXIST".equals(baseName)) {
            expectOk = false;
            pay(data, "网银支付", "1", null, false);
            data.put("initiator_dept", "NO_SUCH_DEPT_PK");
        } else if ("INITIATOR_DEPT_NO_MAP".equals(baseName)) {
            expectOk = false;
            pay(data, "网银支付", "1", null, false);
            data.put("initiator_dept", INITIATOR_DEPT_NO_MAP);
        } else {
            throw new IllegalArgumentException("未知 CASE=" + name);
        }
        if (part) {
            data.put("initiator_dept", INITIATOR_DEPT);
        }
        JSONObject result = exec(SYNC_YGM, data, expectOk);
        if (expectOk && result != null && result.getString("djbh") != null) {
            assertCreatorIdentity(result.getString("djbh"), part);
            if (baseName.startsWith("HT_ATTACH")) {
                assertContractAttach(result.getString("djbh"), "HT_ATTACH_SUBMIT".equals(baseName));
            }
        }
    }

    private static void runQuery(String name) throws Exception {
        Map<String, Object> args = new HashMap<String, Object>();
        args.put("system", "LTGJ");
        if ("QUERY_YHZH".equals(name)) {
            args.put("code", FKDW);
            exec("BpmSyncApi.queryYHZH", args, true);
            return;
        }
        if ("QUERY_HT".equals(name)) {
            args.put("jbr", JBR);
            args.put("pageIndex", "1");
            args.put("pageSize", "10");
            exec("BpmSyncApi.queryHTInfo", args, true);
            return;
        }
        args.put("startTime", "1970-01-01 00:00:00");
        args.put("stopTime", "2026-12-31 23:59:59");
        args.put("pageIndex", "1");
        args.put("pageSize", "20");
        String method;
        if ("QUERY_YWX".equals(name)) {
            method = "BpmSyncApi.queryYWX";
        } else if ("QUERY_YSKM".equals(name)) {
            method = "BpmSyncApi.queryYSKM";
        } else if ("QUERY_XMMC".equals(name)) {
            method = "BpmSyncApi.queryXMMC";
        } else if ("QUERY_YT".equals(name)) {
            method = "BpmSyncApi.queryYT";
        } else if ("QUERY_HSBM".equals(name)) {
            method = "BpmSyncApi.queryHSBM";
        } else {
            throw new IllegalArgumentException("未知查询 CASE=" + name);
        }
        exec(method, args, true);
    }

    private static JSONObject baseData() {
        JSONObject data = new JSONObject();
        data.put("jbr", JBR);
        data.put("jsfs", "网银支付");
        data.put("ywx", YWX);
        data.put("yskm", YSKM_NO_HT);
        data.put("payee", PAYEE);
        data.put("collection_account", PAYEE_ACCT);
        data.put("payment_unit", FKDW);
        data.put("system", "LTGJ");
        data.put("callbackNotifyUrl", "http://localhost/ltgj/callback");
        data.put("callbackMethod", "callback");
        // 业务扩展参数
        data.put("businessExtraParam", "TestYG");
        data.put("abstract", "TestYG员工借款联调");
        // 备注
        data.put("remarks", "TestYG");
        return data;
    }

    private static void pay(JSONObject data, String jsfs, String paymentType, String reimbursementType, boolean withContract) {
        data.put("jsfs", jsfs);
        data.put("payment_type", paymentType);
        data.put("fkbodys", oneFk(withContract ? YWLX_HT : YWLX_NO_HT, withContract ? YT_HT : YT_NO_HT, 10));
        if (withContract) {
            data.put("yskm", YSKM_HT);
            data.put("contract_apply_id", CONTRACT_APPLY_ID);
            data.put("apv_bindid", APV_BINDID);
        }
        if (reimbursementType != null) {
            data.put("reimbursement_type", reimbursementType);
            data.put("cxbodys", oneCx(withContract ? YWLX_HT : YWLX_NO_HT, HSBM, 10));
        }
    }

    private static void payWithRemainContract(JSONObject data) {
        pay(data, "网银支付", "1", null, true);
        data.put("contract_apply_id", HT_ATTACH_APPLY_ID);
        data.put("apv_bindid", HT_ATTACH_APV_BINDID);
    }

    private static void cxOnly(JSONObject data, String reimbursementType) {
        data.put("jsfs", "冲销");
        data.put("reimbursement_type", reimbursementType);
        data.put("cxbodys", oneCx(YWLX_NO_HT, HSBM, 10));
    }

    private static JSONArray oneFk(String ywlx, String yt, double amount) {
        JSONArray arr = new JSONArray();
        arr.add(fkBody(ywlx, yt, amount));
        return arr;
    }

    private static JSONObject fkBody(String ywlx, String yt, double amount) {
        JSONObject body = new JSONObject();
        body.put("ywlx", ywlx);
        body.put("xmmc", XMMC);
        body.put("yt", yt);
        body.put("detailed_amount", amount);
        return body;
    }

    private static JSONArray oneCx(String ywlx, String hsbm, double amount) {
        JSONArray arr = new JSONArray();
        JSONObject body = new JSONObject();
        body.put("ywlx", ywlx);
        body.put("xmmc", XMMC);
        body.put("hsbm", hsbm);
        body.put("detailed_amount", amount);
        arr.add(body);
        return arr;
    }

    private static JSONArray sampleAttachments() {
        JSONArray attachments = new JSONArray();
        JSONObject file = new JSONObject();
        file.put("fileName", "TestYG.txt");
        file.put("fileType", "txt");
        file.put("fileStream", Base64.getEncoder().encodeToString("TestYG附件".getBytes(StandardCharsets.UTF_8)));
        attachments.add(file);
        return attachments;
    }

    private static JSONObject exec(String apiMethod, JSONObject data, boolean expectOk) throws Exception {
        Map<String, Object> args = new HashMap<String, Object>();
        args.put("data", data);
        return exec(apiMethod, args, expectOk);
    }

    private static JSONObject exec(String apiMethod, Map<String, Object> args, boolean expectOk) throws Exception {
        System.out.println("apiMethod=" + apiMethod);
        System.out.println("args=" + JSONObject.toJSONString(args));
        OpenApiClient client = new OpenApiClient(API_SERVER, ACCESS_KEY, SECRET, "HmacSHA256", 15000, 120000);
        String r = client.exec(apiMethod, args, String.class);
        JSONObject result = JSONObject.parseObject(r, Feature.DisableSpecialKeyDetect);
        System.out.println(result.toJSONString());
        boolean ok = "200".equals(result.getString("code"));
        if (expectOk && !ok) {
            throw new Exception(result.getString("message"));
        }
        if (!expectOk && ok) {
            throw new Exception("本场景应失败，实际成功 djbh=" + result.getString("djbh"));
        }
        return result;
    }

    private static void assertCreatorIdentity(String djbh, boolean part) throws Exception {
        Class.forName("oracle.jdbc.OracleDriver");
        Connection conn = DriverManager.getConnection(JDBC_URL, JDBC_USER, JDBC_PASSWORD);
        PreparedStatement ps = null;
        ResultSet rs = null;
        try {
            ps = conn.prepareStatement(
                    "SELECT P.CREATEUSERDEPTID, P.CREATEUSERROLEID, M.OPERATOR_DEPARTMENT "
                            + "FROM WFC_PROCESS P, BO_EU_APMGT_YGM M "
                            + "WHERE M.BINDID=P.ID AND M.DOCUMENT_NUMBER=?");
            ps.setString(1, djbh);
            rs = ps.executeQuery();
            if (!rs.next()) {
                throw new Exception("未找到单据 " + djbh + " 的流程身份");
            }
            String deptId = rs.getString("CREATEUSERDEPTID");
            String roleId = rs.getString("CREATEUSERROLEID");
            String deptPath = rs.getString("OPERATOR_DEPARTMENT");
            System.out.println("identity djbh=" + djbh + " part=" + part
                    + " CREATEUSERDEPTID=" + deptId
                    + " CREATEUSERROLEID=" + roleId
                    + " OPERATOR_DEPARTMENT=" + deptPath);
            if (deptId == null || !PART_DEPT_ID.equals(deptId)) {
                throw new Exception("单据 " + djbh + " 创建部门不是财务信息部, CREATEUSERDEPTID=" + deptId);
            }
            if (part) {
                if (!PART_ROLE_ID.equals(roleId)) {
                    throw new Exception("兼职发起角色应为资金计划财务官, CREATEUSERROLEID=" + roleId);
                }
            } else if (!PRIMARY_ROLE_ID.equals(roleId)) {
                throw new Exception("主岗发起角色应为员工, CREATEUSERROLEID=" + roleId);
            }
        } finally {
            if (rs != null) {
                rs.close();
            }
            if (ps != null) {
                ps.close();
            }
            conn.close();
        }
    }

    private static void assertContractAttach(String djbh, boolean submitted) throws Exception {
        Class.forName("oracle.jdbc.OracleDriver");
        Connection conn = DriverManager.getConnection(JDBC_URL, JDBC_USER, JDBC_PASSWORD);
        PreparedStatement ps = null;
        ResultSet rs = null;
        try {
            ps = conn.prepareStatement(
                    "SELECT M.CONTRACT_NUMBER, M.ATTACHMENT_NAME, M.APV_BINDID, P.CONTROLSTATE, "
                            + "(SELECT T.TASKTITLE FROM WFC_TASK T WHERE T.PROCESSINSTID=P.ID "
                            + " AND T.CONTROLSTATE='active' AND ROWNUM=1) TASK_TITLE "
                            + "FROM BO_EU_APMGT_YGM M, WFC_PROCESS P "
                            + "WHERE M.BINDID=P.ID AND M.DOCUMENT_NUMBER=?");
            ps.setString(1, djbh);
            rs = ps.executeQuery();
            if (!rs.next()) {
                throw new Exception("未找到单据 " + djbh);
            }
            String contractNo = rs.getString("CONTRACT_NUMBER");
            String attach = rs.getString("ATTACHMENT_NAME");
            String apvBindId = rs.getString("APV_BINDID");
            String processState = rs.getString("CONTROLSTATE");
            String taskTitle = rs.getString("TASK_TITLE");
            System.out.println("htAttach djbh=" + djbh
                    + " CONTRACT_NUMBER=" + contractNo
                    + " APV_BINDID=" + apvBindId
                    + " ATTACHMENT_NAME=" + attach
                    + " PROCESS=" + processState
                    + " TASK=" + taskTitle
                    + " submitted=" + submitted);
            if (!HT_ATTACH_SPDH.equals(contractNo)) {
                throw new Exception("合同编号不是 " + HT_ATTACH_SPDH + ", 实际=" + contractNo);
            }
            if (!HT_ATTACH_APV_BINDID.equals(apvBindId)) {
                throw new Exception("APV_BINDID 不是所选合同, 实际=" + apvBindId);
            }
            if (attach == null || attach.indexOf("TestYG.txt") < 0) {
                throw new Exception("附件未写入 ATTACHMENT_NAME, 实际=" + attach);
            }
            if (submitted) {
                if (taskTitle != null && taskTitle.indexOf("填写") >= 0) {
                    throw new Exception("自动提交后仍停在填写节点: " + taskTitle);
                }
            } else if (taskTitle == null || taskTitle.indexOf("填写") < 0) {
                throw new Exception("不自动提交应停在填写节点, 实际=" + taskTitle);
            }
        } finally {
            if (rs != null) {
                rs.close();
            }
            if (ps != null) {
                ps.close();
            }
            conn.close();
        }
    }

    public static String fileToBase64(String filePath) throws Exception {
        File file = new File(filePath);
        FileInputStream fis = new FileInputStream(file);
        byte[] bytes = new byte[(int) file.length()];
        fis.read(bytes);
        fis.close();
        return Base64.getEncoder().encodeToString(bytes);
    }
}
