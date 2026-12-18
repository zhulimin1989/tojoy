package com.awspaas.user.apps.tjhtgl.webservice;

import com.actionsoft.bpms.api.OpenApiClient;
import com.alibaba.fastjson.JSONArray;
import com.alibaba.fastjson.JSONObject;
import com.alibaba.fastjson.parser.Feature;
import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;

import java.io.IOException;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Base64;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.UUID;
import java.util.concurrent.Callable;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;
import java.util.concurrent.TimeUnit;

/**
 * 本地联调 SyncContractToBpmApi.syncContract，覆盖接口文档 11.3 全部字段与全部功能点。
 * 默认 RUN_ALL=true 按顺序跑完全部用例；改 CASE 或命令行参数可只跑指定条。
 * access_key 与接口常量一致（当前为 LBDJ）。需连接中心已发布该 OpenAPI，portal 已启动。
 */
public class TestContract {

    /** 单场景名，RUN_ALL=false 时生效。 */
    private static final String CASE = "NEW_ONE";
    private static final boolean RUN_ALL = true;

    private static final String API_SERVER = "http://localhost:8088/portal/api";
    private static final String ACCESS_KEY = "LBDJ";
    private static final String SECRET = "xR07DhKH9sP2k7aGz8mQ5wE1rT6yU";
    private static final String API = "SyncContractToBpmApi.syncContract";
    private static final String REV_COMP = "北京企座数字科技集团有限公司";
    private static final String REV_COMP_PK = "91110105335497258Y";
    private static final int RANGE_FILE_BYTES = 21 * 1024 * 1024;
    /** 本地 TJBPM，断言项目四字段落库值。 */
    private static final String JDBC_URL = "jdbc:oracle:thin:@localhost:1521:ORCL";
    private static final String JDBC_USER = "TJBPM";
    private static final String JDBC_PASS = "TJBPM";
    /** VIEW_TJ_HTPROJECT 里真实存在的项目编号，用于回填一级/二级。 */
    private static final String KNOWN_PRJ_CODE = "202300125-X-001";

    private static String fileBase = "";

    /**
     * 入口：启动本地附件 HTTP 服务后按 RUN_ALL 或 CASE 执行，打印通过/失败汇总。
     */
    public static void main(String[] args) throws Exception {
        HttpServer files = startFileServer();
        fileBase = "http://127.0.0.1:" + files.getAddress().getPort();
        List<String> cases;
        if (args != null && args.length > 0) {
            cases = Arrays.asList(args);
        } else if (RUN_ALL) {
            cases = allCases();
        } else {
            cases = Arrays.asList(CASE.split(","));
        }
        List<String> passed = new ArrayList<String>();
        List<String> failed = new ArrayList<String>();
        try {
            for (int i = 0; i < cases.size(); i++) {
                String name = cases.get(i).trim();
                if (name.length() == 0) {
                    continue;
                }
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
        } finally {
            files.stop(0);
        }
        System.out.println("======== SUMMARY ========");
        System.out.println("PASS " + passed.size() + "/" + (passed.size() + failed.size()) + " " + passed);
        System.out.println("FAIL " + failed.size() + " " + failed);
        if (!failed.isEmpty()) {
            System.exit(1);
        }
    }

    /**
     * 全部功能点用例清单：11.3 必填字段、默认值、别名、0/1/2/3、入口形态、附件形态、失败分支。
     */
    private static List<String> allCases() {
        return Arrays.asList(
                "NEW_ONE",
                "NEW_ALIAS",
                "DOC_ALIAS",
                "DEFAULTS_OMIT",
                "DATE_FORMATS",
                "APPLY_ILLEGAL",
                "OPERATOR_DEPT",
                "BATCH",
                "LIST_WRAP",
                "DATA_WRAP",
                "RAW_ARRAY",
                "BATCH_ID_ALIAS",
                "CHANGE_SAME_NO",
                "CHANGE_NEW_NO",
                "CHANGE_TYPE_3",
                "CHANGE_CN",
                "CHANGE_WITH_PARENT",
                "TERMINATE_BY_NO",
                "TERMINATE_BY_SRC",
                "TERMINATE_CN",
                "TERMINATE_IDEM",
                "TERMINATE_WITH_PARENT",
                "TERMINATE_MULTI_NO",
                "IDEMPOTENT",
                "IDEMPOTENT_REPAIR",
                "IDEMPOTENT_IGNORE_TYPE",
                "CONCURRENT_UNIQUE",
                "HTQSFH_OFFLINE",
                "HTQSFH_EQIAN",
                "HTQSFH_EMPTY",
                "NO_SIGNERS",
                "SIGNER_KEYS",
                "SIGNER_NO_ROLE",
                "ALL_ATTACH_FIELDS",
                "FILE_URL",
                "FILE_URL_RANGE",
                "FILE_OBJECT",
                "FILE_URL_STRING",
                "FILE_JSON_STR",
                "FILE_CN_KEYS",
                "FILE_NO_NAME",
                "FILE_MULTI",
                "FILE_B64_NL",
                "FILE_URL_QUERY",
                "ENUM_FIELDS",
                "MISS_SRC",
                "MISS_NO",
                "MISS_PRJ_CODE",
                "MISS_PRJ_LVL3",
                "PRJ_ALL_PROVIDED",
                "PRJ_LOOKUP",
                "PRJ_LOOKUP_LVL1",
                "PRJ_LOOKUP_LVL2",
                "PRJ_LOOKUP_MISS",
                "PARTIAL",
                "EMPTY_CONTRACTS",
                "BATCH_OVERSIZE",
                "NON_JSON_ITEM",
                "JBR_NOT_EXIST",
                "SIGNER_MISS_NAME",
                "TERMINATE_NOT_FOUND",
                "CHANGE_AFTER_TERMINATE",
                "ATTACH_FAIL",
                "ATTACH_NOT_OBJECT",
                "ATTACH_NAME_TOO_LONG",
                "ATTACH_EMPTY_B64",
                "ATTACH_BAD_URL",
                "BAD_SIGN",
                "BAD_ACCESS_KEY",
                "APPLY_EMPTY"
        );
    }

    /**
     * 按用例名构造请求并断言返回码/关键字段。
     */
    private static void runCase(String name) throws Exception {
        if ("NEW_ONE".equals(name)) {
            JSONObject r = exec(oneContract(newId(), "", "LBDJ-TEST-" + now(), "0"), "200");
            assertApply(r, 0, "0");
        } else if ("NEW_ALIAS".equals(name)) {
            exec(oneContract(newId(), "", "LBDJ-ALIAS-" + now(), "新建单据"), "200");
        } else if ("BATCH".equals(name)) {
            JSONObject root = wrap("contracts",
                    oneContract(newId(), "", "LBDJ-BATCH-A-" + now(), "0"),
                    oneContract(newId(), "", "LBDJ-BATCH-B-" + now(), "0"));
            root.put("batchId", "BATCH-" + now());
            JSONObject r = exec(root, "200");
            if (!r.getString("batchId").startsWith("BATCH-")) {
                throw new Exception("batchId 未回写");
            }
        } else if ("LIST_WRAP".equals(name)) {
            exec(wrap("list", oneContract(newId(), "", "LBDJ-LIST-" + now(), "0")), "200");
        } else if ("DATA_WRAP".equals(name)) {
            exec(wrap("data", oneContract(newId(), "", "LBDJ-DATA-" + now(), "0")), "200");
        } else if ("CHANGE_SAME_NO".equals(name)) {
            String no = "LBDJ-CHG-SAME-" + now();
            exec(oneContract(newId(), "", no, "0"), "200");
            JSONObject chg = oneContract(newId(), "", no, "1");
            JSONObject r = exec(chg, "200");
            assertApply(r, 0, "1");
        } else if ("CHANGE_NEW_NO".equals(name)) {
            exec(oneContract(newId(), "", "LBDJ-CHG-OLD-" + now(), "0"), "200");
            JSONObject r = exec(oneContract(newId(), "", "LBDJ-CHG-NEW-" + now(), "1"), "200");
            assertApply(r, 0, "1");
        } else if ("CHANGE_TYPE_3".equals(name)) {
            String no = "LBDJ-CHG3-" + now();
            exec(oneContract(newId(), "", no, "0"), "200");
            exec(oneContract(newId(), "", no, "3"), "200");
            String no2 = "LBDJ-CHG3B-" + now();
            exec(oneContract(newId(), "", no2, "0"), "200");
            exec(oneContract(newId(), "", no2, "变更单据"), "200");
        } else if ("CHANGE_WITH_PARENT".equals(name)) {
            String parentId = newId();
            String no = "LBDJ-CHGP-" + now();
            exec(oneContract(parentId, "", no, "0"), "200");
            exec(oneContract(newId(), parentId, no + "-01", "1"), "200");
        } else if ("TERMINATE_BY_NO".equals(name)) {
            String no = "LBDJ-TERM-NO-" + now();
            exec(oneContract(newId(), "", no, "0"), "200");
            JSONObject term = oneContract(newId(), "", no, "2");
            JSONObject r = exec(term, "200");
            assertMsg(r, "终止");
        } else if ("TERMINATE_IDEM".equals(name)) {
            String no = "LBDJ-TERM-IDEM-" + now();
            exec(oneContract(newId(), "", no, "0"), "200");
            exec(oneContract(newId(), "", no, "2"), "200");
            JSONObject r = exec(oneContract(newId(), "", no, "2"), "200");
            assertMsg(r, "幂等");
        } else if ("TERMINATE_WITH_PARENT".equals(name)) {
            String parentId = newId();
            String no = "LBDJ-TERM-P-" + now();
            exec(oneContract(parentId, "", no, "0"), "200");
            exec(oneContract(newId(), parentId, no, "2"), "200");
        } else if ("IDEMPOTENT".equals(name)) {
            String srcId = newId();
            String no = "LBDJ-IDEM-" + now();
            exec(oneContract(srcId, "", no, "0"), "200");
            JSONObject r = exec(oneContract(srcId, "", no, "0"), "200");
            assertMsg(r, "已存在");
        } else if ("IDEMPOTENT_REPAIR".equals(name)) {
            String srcId = newId();
            String no = "LBDJ-REPAIR-" + now();
            JSONObject first = oneContract(srcId, "", no, "0");
            first.remove("archives_files");
            exec(first, "200");
            JSONObject second = oneContract(srcId, "", no, "0");
            JSONObject r = exec(second, "200");
            assertMsg(r, "已存在");
        } else if ("HTQSFH_OFFLINE".equals(name)) {
            JSONObject c = oneContract(newId(), "", "LBDJ-OFFLINE-" + now(), "0");
            c.put("htqsfh", "0");
            c.put("filing_locale", "线下");
            exec(c, "200");
        } else if ("HTQSFH_EQIAN".equals(name)) {
            JSONObject c = oneContract(newId(), "", "LBDJ-EQIAN-" + now(), "0");
            c.put("htqsfh", "电签");
            exec(c, "200");
        } else if ("NO_SIGNERS".equals(name)) {
            JSONObject c = oneContract(newId(), "", "LBDJ-NOSIGN-" + now(), "0");
            c.remove("signers");
            exec(c, "200");
        } else if ("ALL_ATTACH_FIELDS".equals(name)) {
            JSONObject c = oneContract(newId(), "", "LBDJ-ALLFJ-" + now(), "0");
            c.put("orig_files", fileArr("orig.txt", "orig"));
            c.put("archives_files", fileArr("arch.txt", "arch"));
            c.put("qzsp_files", fileArr("qz.txt", "qz"));
            c.put("dj_files", fileArr("dj.txt", "dj"));
            c.put("oth_files", fileArr("oth.txt", "oth"));
            c.put("合同附件", fileArr("dj2.txt", "dj2"));
            c.put("oth_file", fileArr("oth2.txt", "oth2"));
            JSONObject origOne = new JSONObject();
            origOne.put("file_name", "orig2.txt");
            origOne.put("fileStream", b64("orig2"));
            c.put("orig_file", origOne);
            c.put("sfqzsp", "1");
            exec(c, "200");
        } else if ("FILE_URL".equals(name)) {
            JSONObject c = oneContract(newId(), "", "LBDJ-URL-" + now(), "0");
            JSONArray files = new JSONArray();
            JSONObject f = new JSONObject();
            f.put("fileName", "url-small.txt");
            f.put("fileUrl", fileBase + "/small.txt");
            files.add(f);
            c.put("archives_files", files);
            exec(c, "200");
        } else if ("FILE_URL_RANGE".equals(name)) {
            JSONObject c = oneContract(newId(), "", "LBDJ-RANGE-" + now(), "0");
            JSONArray files = new JSONArray();
            JSONObject f = new JSONObject();
            f.put("fileName", "url-range.bin");
            f.put("fileUrl", fileBase + "/range.bin");
            files.add(f);
            c.put("archives_files", files);
            exec(c, "200");
        } else if ("ENUM_FIELDS".equals(name)) {
            JSONObject c = oneContract(newId(), "", "LBDJ-ENUM-" + now(), "0");
            c.put("is_kaikou", "是");
            c.put("sig", "公章");
            c.put("js_st", "否");
            c.put("sfqzsp", "否");
            c.put("copies", "3");
            c.put("con_amt", "1000.50");
            c.put("sffhtjh", "1");
            c.put("htqsfh", "线下");
            c.put("filing_locale", "线下");
            exec(c, "200");
            JSONObject d = oneContract(newId(), "", "LBDJ-ENUM2-" + now(), "0");
            d.put("is_kaikou", "否");
            d.put("sig", "合同章");
            d.put("js_st", "是");
            d.put("sfqzsp", "1");
            exec(d, "200");
        } else if ("MISS_SRC".equals(name)) {
            JSONObject bad = oneContract("", "", "LBDJ-NOSRC-" + now(), "0");
            bad.remove("src_id");
            exec(bad, "-1");
        } else if ("MISS_NO".equals(name)) {
            JSONObject bad = oneContract(newId(), "", "", "0");
            bad.remove("ma_con_no");
            exec(bad, "-1");
        } else if ("MISS_PRJ_CODE".equals(name)) {
            JSONObject bad = oneContract(newId(), "", "LBDJ-NOPRJ-" + now(), "0");
            bad.remove("prj_code");
            exec(bad, "-1");
        } else if ("MISS_PRJ_LVL3".equals(name)) {
            JSONObject bad = oneContract(newId(), "", "LBDJ-NOLVL3-" + now(), "0");
            bad.remove("prj_nm_lvl3");
            exec(bad, "-1");
        } else if ("PRJ_ALL_PROVIDED".equals(name)) {
            Map<String, String> known = loadKnownProject();
            JSONObject c = oneContract(newId(), "", "LBDJ-PRJALL-" + now(), "0");
            c.put("prj_code", known.get("PRJPK"));
            c.put("prj_nm_lvl1", "对方一级不覆盖");
            c.put("prj_nm_lvl2", "对方二级不覆盖");
            c.put("prj_nm_lvl3", "对方三级必传");
            String bindId = execBindId(c);
            assertPrj(bindId, known.get("PRJPK"), "对方一级不覆盖", "对方二级不覆盖", "对方三级必传");
        } else if ("PRJ_LOOKUP".equals(name)) {
            Map<String, String> known = loadKnownProject();
            JSONObject c = oneContract(newId(), "", "LBDJ-PRJLK-" + now(), "0");
            c.put("prj_code", known.get("PRJPK"));
            c.put("prj_nm_lvl3", known.get("PRJNM3"));
            c.remove("prj_nm_lvl1");
            c.remove("prj_nm_lvl2");
            String bindId = execBindId(c);
            assertPrj(bindId, known.get("PRJPK"), known.get("PRJNM1"), known.get("PRJNM2"), known.get("PRJNM3"));
        } else if ("PRJ_LOOKUP_LVL1".equals(name)) {
            Map<String, String> known = loadKnownProject();
            JSONObject c = oneContract(newId(), "", "LBDJ-PRJL1-" + now(), "0");
            c.put("prj_code", known.get("PRJPK"));
            c.put("prj_nm_lvl1", "只传一级");
            c.put("prj_nm_lvl3", known.get("PRJNM3"));
            c.remove("prj_nm_lvl2");
            String bindId = execBindId(c);
            assertPrj(bindId, known.get("PRJPK"), "只传一级", known.get("PRJNM2"), known.get("PRJNM3"));
        } else if ("PRJ_LOOKUP_LVL2".equals(name)) {
            Map<String, String> known = loadKnownProject();
            JSONObject c = oneContract(newId(), "", "LBDJ-PRJL2-" + now(), "0");
            c.put("prj_code", known.get("PRJPK"));
            c.put("prj_nm_lvl2", "只传二级");
            c.put("prj_nm_lvl3", known.get("PRJNM3"));
            c.remove("prj_nm_lvl1");
            String bindId = execBindId(c);
            assertPrj(bindId, known.get("PRJPK"), known.get("PRJNM1"), "只传二级", known.get("PRJNM3"));
        } else if ("PRJ_LOOKUP_MISS".equals(name)) {
            JSONObject c = oneContract(newId(), "", "LBDJ-PRJMISS-" + now(), "0");
            String missCode = "NO-SUCH-PRJ-" + now();
            c.put("prj_code", missCode);
            c.put("prj_nm_lvl3", "三级必传");
            c.remove("prj_nm_lvl1");
            c.remove("prj_nm_lvl2");
            String bindId = execBindId(c);
            assertPrj(bindId, missCode, "", "", "三级必传");
        } else if ("PARTIAL".equals(name)) {
            JSONObject root = wrap("contracts",
                    oneContract(newId(), "", "LBDJ-P-OK-" + now(), "0"),
                    missNo());
            root.put("batchId", "PARTIAL-" + now());
            exec(root, "206");
        } else if ("EMPTY_CONTRACTS".equals(name)) {
            JSONObject root = new JSONObject();
            root.put("contracts", new JSONArray());
            exec(root, "-1");
        } else if ("BATCH_OVERSIZE".equals(name)) {
            JSONArray list = new JSONArray();
            for (int i = 0; i < 51; i++) {
                JSONObject one = new JSONObject();
                one.put("src_id", newId());
                one.put("ma_con_no", "LBDJ-OVER-" + i);
                one.put("apply_type", "0");
                list.add(one);
            }
            JSONObject root = new JSONObject();
            root.put("contracts", list);
            JSONObject r = exec(root, "-1");
            assertMsg(r, "50");
        } else if ("NON_JSON_ITEM".equals(name)) {
            JSONObject root = new JSONObject();
            JSONArray list = new JSONArray();
            list.add(oneContract(newId(), "", "LBDJ-NJ-OK-" + now(), "0"));
            list.add("not-an-object");
            root.put("contracts", list);
            exec(root, "206");
        } else if ("JBR_NOT_EXIST".equals(name)) {
            JSONObject c = oneContract(newId(), "", "LBDJ-JBR-" + now(), "0");
            c.put("operator", "no_such_user_lbdj");
            exec(c, "-1");
        } else if ("SIGNER_MISS_NAME".equals(name)) {
            JSONObject c = oneContract(newId(), "", "LBDJ-SNM-" + now(), "0");
            JSONArray signers = new JSONArray();
            JSONObject s = new JSONObject();
            s.put("cust_code", "91110000X");
            signers.add(s);
            c.put("signers", signers);
            exec(c, "-1");
        } else if ("TERMINATE_NOT_FOUND".equals(name)) {
            exec(oneContract(newId(), "", "LBDJ-TERM-MISS-" + now(), "2"), "-1");
        } else if ("CHANGE_AFTER_TERMINATE".equals(name)) {
            String no = "LBDJ-CHG-TERM-" + now();
            exec(oneContract(newId(), "", no, "0"), "200");
            exec(oneContract(newId(), "", no, "2"), "200");
            exec(oneContract(newId(), "", no, "1"), "-1");
        } else if ("ATTACH_FAIL".equals(name)) {
            JSONObject c = oneContract(newId(), "", "LBDJ-ATTFAIL-" + now(), "0");
            JSONArray files = new JSONArray();
            JSONObject f = new JSONObject();
            f.put("fileName", "empty-attach.txt");
            files.add(f);
            c.put("archives_files", files);
            JSONObject r = exec(c, "206");
            if (r.getIntValue("attachFailCount") <= 0) {
                throw new Exception("期望 attachFailCount>0 实际=" + r.getString("attachFailCount"));
            }
        } else if ("ATTACH_NOT_OBJECT".equals(name)) {
            JSONObject c = oneContract(newId(), "", "LBDJ-ATTOBJ-" + now(), "0");
            JSONArray files = new JSONArray();
            files.add(123);
            c.put("archives_files", files);
            exec(c, "206");
        } else if ("ATTACH_NAME_TOO_LONG".equals(name)) {
            JSONObject c = oneContract(newId(), "", "LBDJ-ATTLEN-" + now(), "0");
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < 260; i++) {
                sb.append("a");
            }
            JSONArray files = new JSONArray();
            JSONObject f = new JSONObject();
            f.put("fileName", sb.toString() + ".txt");
            f.put("fileStream", b64("x"));
            files.add(f);
            c.put("archives_files", files);
            exec(c, "206");
        } else if ("ATTACH_EMPTY_B64".equals(name)) {
            JSONObject c = oneContract(newId(), "", "LBDJ-B64-" + now(), "0");
            JSONArray files = new JSONArray();
            JSONObject f = new JSONObject();
            f.put("fileName", "empty.b64");
            f.put("fileStream", "   ");
            files.add(f);
            c.put("archives_files", files);
            exec(c, "206");
        } else if ("ATTACH_BAD_URL".equals(name)) {
            JSONObject c = oneContract(newId(), "", "LBDJ-BADURL-" + now(), "0");
            JSONArray files = new JSONArray();
            JSONObject f = new JSONObject();
            f.put("fileName", "bad.txt");
            f.put("fileUrl", "http://127.0.0.1:1/not-exist");
            files.add(f);
            c.put("archives_files", files);
            exec(c, "206");
        } else if ("BAD_SIGN".equals(name)) {
            Map<String, Object> args = new HashMap<String, Object>();
            args.put("data", oneContract(newId(), "", "LBDJ-BADSIG-" + now(), "0"));
            OpenApiClient client = new OpenApiClient(API_SERVER, ACCESS_KEY, "wrong-secret-xxxxx",
                    "HmacSHA256", 15000, 180000);
            String raw = client.exec(API, args, String.class);
            System.out.println(raw);
            JSONObject result = JSONObject.parseObject(raw, Feature.DisableSpecialKeyDetect);
            String code = result.getString("code");
            String err = result.getString("errorCode");
            String msg = nvl(result.getString("msg")) + nvl(result.getString("message"));
            if (!"-1".equals(code) && !"401".equals(err) && msg.indexOf("签名") < 0) {
                throw new Exception("期望签名失败，实际=" + raw);
            }
        } else if ("APPLY_EMPTY".equals(name)) {
            JSONObject c = oneContract(newId(), "", "LBDJ-EMPTYAT-" + now(), "");
            c.remove("apply_type");
            JSONObject r = exec(c, "200");
            assertApply(r, 0, "0");
        } else if ("DOC_ALIAS".equals(name)) {
            JSONObject r = exec(aliasContract(newId(), "LBDJ-ALIAS2-" + now()), "200");
            assertApply(r, 0, "0");
        } else if ("DEFAULTS_OMIT".equals(name)) {
            JSONObject c = omitDefaults(oneContract(newId(), "", "LBDJ-DEF-" + now(), "0"));
            JSONObject r = exec(c, "200");
            assertApply(r, 0, "0");
        } else if ("DATE_FORMATS".equals(name)) {
            JSONObject c = oneContract(newId(), "", "LBDJ-DATE-" + now(), "0");
            c.put("sign_dt", "2026/01/15");
            c.put("eff_dt", "20260115");
            c.put("exp_dt", "2027-12-31 23:59:59");
            exec(c, "200");
            JSONObject bad = oneContract(newId(), "", "LBDJ-DATEBAD-" + now(), "0");
            bad.put("sign_dt", "not-a-date");
            exec(bad, "200");
        } else if ("APPLY_ILLEGAL".equals(name)) {
            JSONObject r = exec(oneContract(newId(), "", "LBDJ-AT9-" + now(), "9"), "200");
            assertApply(r, 0, "0");
        } else if ("OPERATOR_DEPT".equals(name)) {
            JSONObject c = oneContract(newId(), "", "LBDJ-DEPT-" + now(), "0");
            c.put("operator_dept", "not-a-real-4a-dept");
            c.put("initiator_dept", "ignored");
            exec(c, "200");
        } else if ("RAW_ARRAY".equals(name)) {
            JSONArray arr = new JSONArray();
            arr.add(oneContract(newId(), "", "LBDJ-ARR-" + now(), "0"));
            exec(arr, "200");
        } else if ("BATCH_ID_ALIAS".equals(name)) {
            JSONObject a = wrap("contracts", oneContract(newId(), "", "LBDJ-BID-" + now(), "0"));
            a.put("batch_id", "BID-" + now());
            JSONObject ra = exec(a, "200");
            if (!ra.getString("batchId").startsWith("BID-")) {
                throw new Exception("batch_id 未回写 batchId=" + ra.getString("batchId"));
            }
            JSONObject b = wrap("contracts", oneContract(newId(), "", "LBDJ-BNO-" + now(), "0"));
            b.put("batchNo", "BNO-" + now());
            JSONObject rb = exec(b, "200");
            if (!rb.getString("batchId").startsWith("BNO-")) {
                throw new Exception("batchNo 未回写 batchId=" + rb.getString("batchId"));
            }
        } else if ("CHANGE_CN".equals(name)) {
            String no = "LBDJ-CHGCN-" + now();
            exec(oneContract(newId(), "", no, "0"), "200");
            JSONObject r = exec(oneContract(newId(), "", no, "变更合同"), "200");
            assertApply(r, 0, "1");
        } else if ("TERMINATE_BY_SRC".equals(name)) {
            String srcId = newId();
            String no = "LBDJ-TERMSRC-" + now();
            exec(oneContract(srcId, "", no, "0"), "200");
            JSONObject term = oneContract(srcId, "", no, "2");
            JSONObject r = exec(term, "200");
            assertMsg(r, "终止");
        } else if ("TERMINATE_CN".equals(name)) {
            String no = "LBDJ-TERMCN-" + now();
            exec(oneContract(newId(), "", no, "0"), "200");
            JSONObject r = exec(oneContract(newId(), "", no, "终止合同"), "200");
            assertMsg(r, "终止");
            String no2 = "LBDJ-JIEYUE-" + now();
            exec(oneContract(newId(), "", no2, "0"), "200");
            exec(oneContract(newId(), "", no2, "解约"), "200");
            String no3 = "LBDJ-JIECHU-" + now();
            exec(oneContract(newId(), "", no3, "0"), "200");
            exec(oneContract(newId(), "", no3, "解除"), "200");
        } else if ("TERMINATE_MULTI_NO".equals(name)) {
            String no = "LBDJ-TERMM-" + now();
            exec(oneContract(newId(), "", no, "0"), "200");
            exec(oneContract(newId(), "", no, "1"), "200");
            JSONObject r = exec(oneContract(newId(), "", no, "2"), "200");
            assertMsg(r, "终止");
        } else if ("CONCURRENT_UNIQUE".equals(name)) {
            runConcurrentUnique();
        } else if ("IDEMPOTENT_IGNORE_TYPE".equals(name)) {
            String srcId = newId();
            String no = "LBDJ-IDEMT-" + now();
            exec(oneContract(srcId, "", no, "0"), "200");
            JSONObject r = exec(oneContract(srcId, "", no, "1"), "200");
            assertMsg(r, "已存在");
            assertApply(r, 0, "0");
        } else if ("HTQSFH_EMPTY".equals(name)) {
            JSONObject c = oneContract(newId(), "", "LBDJ-HTQ-" + now(), "0");
            c.remove("htqsfh");
            exec(c, "200");
        } else if ("SIGNER_KEYS".equals(name)) {
            JSONObject a = oneContract(newId(), "", "LBDJ-QSF-" + now(), "0");
            a.put("qsf", a.getJSONArray("signers"));
            a.remove("signers");
            JSONObject b = oneContract(newId(), "", "LBDJ-PTY-" + now(), "0");
            b.put("parties", b.getJSONArray("signers"));
            b.remove("signers");
            JSONObject c = oneContract(newId(), "", "LBDJ-QSFH-" + now(), "0");
            c.put("合同签署方", c.getJSONArray("signers"));
            c.remove("signers");
            exec(wrap("contracts", a, b, c), "200");
        } else if ("SIGNER_NO_ROLE".equals(name)) {
            JSONObject c = oneContract(newId(), "", "LBDJ-NOROLE-" + now(), "0");
            JSONArray signers = c.getJSONArray("signers");
            signers.getJSONObject(0).remove("role");
            signers.getJSONObject(1).remove("role");
            exec(c, "200");
        } else if ("FILE_OBJECT".equals(name)) {
            JSONObject c = oneContract(newId(), "", "LBDJ-FOBJ-" + now(), "0");
            JSONObject f = new JSONObject();
            f.put("fileName", "arch-obj.txt");
            f.put("fileStream", b64("obj"));
            c.remove("archives_files");
            c.put("archives_file", f);
            JSONObject orig = new JSONObject();
            orig.put("file_name", "orig-obj.txt");
            orig.put("fileStream", b64("orig-obj"));
            c.put("orig_file", orig);
            exec(c, "200");
        } else if ("FILE_URL_STRING".equals(name)) {
            JSONObject c = oneContract(newId(), "", "LBDJ-FSTR-" + now(), "0");
            c.remove("archives_files");
            c.put("archives_file", fileBase + "/small.txt");
            exec(c, "200");
        } else if ("FILE_JSON_STR".equals(name)) {
            JSONObject c = oneContract(newId(), "", "LBDJ-FJS-" + now(), "0");
            c.put("archives_files", fileArr("arch-json.txt", "json").toJSONString());
            exec(c, "200");
        } else if ("FILE_CN_KEYS".equals(name)) {
            JSONObject c = oneContract(newId(), "", "LBDJ-FCN-" + now(), "0");
            c.remove("archives_files");
            c.put("合同文本", fileArr("orig-cn.txt", "orig-cn"));
            c.put("存档文件", fileArr("arch-cn.txt", "arch-cn"));
            c.put("附件", fileArr("dj-cn.txt", "dj-cn"));
            exec(c, "200");
        } else if ("FILE_NO_NAME".equals(name)) {
            JSONObject c = oneContract(newId(), "", "LBDJ-FNN-" + now(), "0");
            JSONArray files = new JSONArray();
            JSONObject f = new JSONObject();
            f.put("fileUrl", fileBase + "/small.txt");
            files.add(f);
            c.put("archives_files", files);
            exec(c, "200");
        } else if ("FILE_MULTI".equals(name)) {
            JSONObject c = oneContract(newId(), "", "LBDJ-FMUL-" + now(), "0");
            JSONArray files = fileArr("arch-a.txt", "a");
            JSONObject f2 = new JSONObject();
            f2.put("fileName", "arch-b.txt");
            f2.put("fileStream", b64("b"));
            files.add(f2);
            c.put("archives_files", files);
            exec(c, "200");
        } else if ("FILE_B64_NL".equals(name)) {
            JSONObject c = oneContract(newId(), "", "LBDJ-B64NL-" + now(), "0");
            String raw = b64("newline-b64");
            String wrapped = raw.substring(0, Math.min(8, raw.length())) + "\r\n" + raw.substring(Math.min(8, raw.length()));
            JSONArray files = new JSONArray();
            JSONObject f = new JSONObject();
            f.put("fileName", "nl.txt");
            f.put("fileStream", wrapped);
            files.add(f);
            c.put("archives_files", files);
            exec(c, "200");
        } else if ("FILE_URL_QUERY".equals(name)) {
            JSONObject c = oneContract(newId(), "", "LBDJ-FQ-" + now(), "0");
            JSONArray files = new JSONArray();
            JSONObject f = new JSONObject();
            f.put("url", fileBase + "/small.txt?x=1");
            files.add(f);
            c.put("archives_files", files);
            exec(c, "200");
        } else if ("BAD_ACCESS_KEY".equals(name)) {
            Map<String, Object> args = new HashMap<String, Object>();
            args.put("data", oneContract(newId(), "", "LBDJ-BADKEY-" + now(), "0"));
            OpenApiClient client = new OpenApiClient(API_SERVER, "NOTLBDJ", SECRET,
                    "HmacSHA256", 15000, 180000);
            String raw = client.exec(API, args, String.class);
            System.out.println(raw);
            JSONObject result = JSONObject.parseObject(raw, Feature.DisableSpecialKeyDetect);
            String code = result.getString("code");
            String err = result.getString("errorCode");
            String msg = nvl(result.getString("msg")) + nvl(result.getString("message"));
            if (!"-1".equals(code) && !"401".equals(err) && msg.indexOf("非法") < 0
                    && msg.indexOf("签名") < 0) {
                throw new Exception("期望非法调用者，实际=" + raw);
            }
        } else {
            throw new IllegalArgumentException("未知 CASE=" + name);
        }
    }

    /**
     * 启动本机附件服务：/small.txt 整文件；/range.bin 21MB 并支持 Range 206。
     */
    private static HttpServer startFileServer() throws IOException {
        final byte[] small = "lbdj-url-small".getBytes(StandardCharsets.UTF_8);
        final byte[] range = new byte[RANGE_FILE_BYTES];
        Arrays.fill(range, (byte) 'R');
        HttpServer server = HttpServer.create(new InetSocketAddress("127.0.0.1", 0), 0);
        server.createContext("/small.txt", new FileHandler(small, false));
        server.createContext("/range.bin", new FileHandler(range, true));
        server.start();
        return server;
    }

    /**
     * 本地文件下载：无 Range 返回 200；有 Range 且 allowRange 时返回 206 + Content-Range。
     */
    private static class FileHandler implements com.sun.net.httpserver.HttpHandler {
        private final byte[] data;
        private final boolean allowRange;

        /**
         * @param data       响应体
         * @param allowRange 是否按 Range 切 206
         */
        FileHandler(byte[] data, boolean allowRange) {
            this.data = data;
            this.allowRange = allowRange;
        }

        @Override
        public void handle(HttpExchange exchange) throws IOException {
            try {
                String range = exchange.getRequestHeaders().getFirst("Range");
                if (allowRange && range != null && range.regionMatches(true, 0, "bytes=", 0, 6)) {
                    String spec = range.substring(6).trim();
                    int dash = spec.indexOf('-');
                    long start = Long.parseLong(spec.substring(0, dash).trim());
                    long end = spec.substring(dash + 1).trim().length() == 0
                            ? data.length - 1L
                            : Long.parseLong(spec.substring(dash + 1).trim());
                    if (end >= data.length) {
                        end = data.length - 1L;
                    }
                    int len = (int) (end - start + 1L);
                    exchange.getResponseHeaders().set("Content-Range",
                            "bytes " + start + "-" + end + "/" + data.length);
                    exchange.getResponseHeaders().set("Accept-Ranges", "bytes");
                    exchange.sendResponseHeaders(206, len);
                    OutputStream out = exchange.getResponseBody();
                    out.write(data, (int) start, len);
                    out.close();
                    return;
                }
                exchange.getResponseHeaders().set("Accept-Ranges", "bytes");
                exchange.sendResponseHeaders(200, data.length);
                OutputStream out = exchange.getResponseBody();
                out.write(data);
                out.close();
            } catch (IOException ignore) {
                // 客户端在读完头后断开（超过 20MB 改走 Range）时忽略
            } finally {
                exchange.close();
            }
        }
    }

    /**
     * 生成测试用 src_id。
     */
    private static String newId() {
        return UUID.randomUUID().toString();
    }

    /**
     * 当前毫秒，拼进合同号避免重复。
     */
    private static long now() {
        return System.currentTimeMillis();
    }

    /**
     * Base64 文本附件。
     */
    private static String b64(String text) {
        return Base64.getEncoder().encodeToString(text.getBytes(StandardCharsets.UTF_8));
    }

    /**
     * 单文件数组：fileName + fileStream。
     */
    private static JSONArray fileArr(String fileName, String content) {
        JSONArray files = new JSONArray();
        JSONObject f = new JSONObject();
        f.put("fileName", fileName);
        f.put("fileStream", b64(content));
        files.add(f);
        return files;
    }

    /**
     * 缺合同号的一条，用于部分失败。
     */
    private static JSONObject missNo() {
        JSONObject bad = oneContract(newId(), "", "", "0");
        bad.remove("ma_con_no");
        return bad;
    }

    /**
     * 包装成 {key:[...]}。
     */
    private static JSONObject wrap(String key, JSONObject... items) {
        JSONObject root = new JSONObject();
        JSONArray list = new JSONArray();
        for (int i = 0; i < items.length; i++) {
            list.add(items[i]);
        }
        root.put(key, list);
        return root;
    }

    /**
     * 拼一条可落库合同：含 11.3 全部必填字段及接口默认值。
     * 空 src_id 或 src_parent_id 不放键。
     */
    private static JSONObject oneContract(String srcId, String srcParentId, String maConNo, String applyType) {
        JSONObject c = new JSONObject();
        if (srcId != null && srcId.length() > 0) {
            c.put("src_id", srcId);
        }
        if (srcParentId != null && srcParentId.length() > 0) {
            c.put("src_parent_id", srcParentId);
        }
        c.put("ma_con_no", maConNo);
        if (applyType != null && applyType.length() > 0) {
            c.put("apply_type", applyType);
        }
        c.put("con_nm", "老板对接测试合同" + maConNo);
        c.put("operator", "contractor");
        c.put("ywx", "老板对接");
        c.put("con_type_nm", "收款业务-数科收入（标准化）");
        c.put("con_amt", "100000.00");
        c.put("sign_dt", "2026-01-01");
        c.put("eff_dt", "2026-01-01");
        c.put("exp_dt", "2027-12-31");
        c.put("htqsfh", "1");
        c.put("key_clauses", "无");
        c.put("filing_locale", "电签");
        c.put("sffhtjh", "0");
        c.put("is_kaikou", "1");
        c.put("sig", "0");
        c.put("copies", "1");
        c.put("js_st", "0");
        c.put("prj_nm_lvl1", "数科集团");
        c.put("prj_nm_lvl2", "企座老板对接");
        c.put("prj_nm_lvl3", "企座标准化");
        c.put("prj_code", "QZ-TEST-001");
        JSONArray signers = new JSONArray();
        JSONObject a = new JSONObject();
        a.put("cust_nm", REV_COMP);
        a.put("cust_code", REV_COMP_PK);
        a.put("role", "收款方");
        a.put("signer", "张三");
        a.put("je", "100000.00");
        a.put("dkm", "DKM001");
        signers.add(a);
        JSONObject b = new JSONObject();
        b.put("cust_nm", "测试代理商有限公司");
        b.put("cust_code", "91110000TEST00001X");
        b.put("role", "付款方");
        b.put("signer", "李四");
        b.put("je", "100000.00");
        b.put("dkm", "DKM002");
        signers.add(b);
        c.put("signers", signers);
        c.put("archives_files", fileArr("lbdj-seal.txt", "lbdj-archives"));
        return c;
    }

    /**
     * 用驼峰/中文别名拼一条合同，覆盖 first() 候选键。
     */
    private static JSONObject aliasContract(String srcId, String maConNo) {
        JSONObject c = new JSONObject();
        c.put("srcId", srcId);
        c.put("合同号", maConNo);
        c.put("申请类型", "新建");
        c.put("合同名称", "别名测试合同" + maConNo);
        c.put("经办人", "contractor");
        c.put("业务线", "老板对接");
        c.put("业务分类", "收款业务-数科收入（标准化）");
        c.put("合同金额", "88000.00");
        c.put("签订日期", "2026-02-01");
        c.put("生效日期", "2026-02-01");
        c.put("到期日期", "2027-02-01");
        c.put("签署方式", "电签");
        c.put("关键条款", "无");
        c.put("存档地点", "电签");
        c.put("有无合同", "0");
        c.put("开口合同", "1");
        c.put("签章", "0");
        c.put("份数", "1");
        c.put("是否交印花税", "0");
        c.put("项目名称（一级）", "数科集团");
        c.put("项目名称（二级）", "企座老板对接");
        c.put("项目名称（三级）", "企座标准化");
        c.put("项目编号", "QZ-ALIAS-001");
        JSONArray signers = new JSONArray();
        JSONObject a = new JSONObject();
        a.put("签署方名称", REV_COMP);
        a.put("统一社会信用代码", REV_COMP_PK);
        a.put("交易角色", "收款方");
        a.put("签署人", "王五");
        a.put("金额", "88000.00");
        a.put("对款码", "DKM-ALIAS");
        signers.add(a);
        JSONObject b = new JSONObject();
        b.put("name", "测试代理商有限公司");
        b.put("code", "91110000TEST00001X");
        b.put("f_qxdcq97k", "付款方");
        signers.add(b);
        c.put("signers", signers);
        c.put("已签署文件", fileArr("alias-seal.txt", "alias-arch"));
        c.put("待签署文件", fileArr("alias-orig.txt", "alias-orig"));
        return c;
    }

    /**
     * 去掉有默认值的字段，验证接口兜底：经办人/业务线/分类/电签/关键条款/开口/签章/份数/印花税/签署方。
     */
    private static JSONObject omitDefaults(JSONObject c) {
        c.remove("apply_type");
        c.remove("con_nm");
        c.remove("operator");
        c.remove("ywx");
        c.remove("con_type_nm");
        c.remove("htqsfh");
        c.remove("key_clauses");
        c.remove("filing_locale");
        c.remove("sffhtjh");
        c.remove("is_kaikou");
        c.remove("sig");
        c.remove("copies");
        c.remove("js_st");
        c.remove("signers");
        c.remove("prj_nm_lvl1");
        c.remove("prj_nm_lvl2");
        return c;
    }

    /**
     * 断言返回 data[index].apply_type。
     */
    private static void assertApply(JSONObject r, int index, String expect) throws Exception {
        JSONArray data = r.getJSONArray("data");
        if (data == null || data.size() <= index) {
            throw new Exception("返回 data 缺少下标 " + index);
        }
        String actual = data.getJSONObject(index).getString("apply_type");
        if (!expect.equals(actual)) {
            throw new Exception("期望 apply_type=" + expect + " 实际=" + actual);
        }
    }

    /**
     * 断言 message 含关键字。
     */
    private static void assertMsg(JSONObject r, String part) throws Exception {
        String msg = r.getString("message");
        JSONArray data = r.getJSONArray("data");
        if (data != null && !data.isEmpty() && data.get(0) instanceof JSONObject) {
            String itemMsg = data.getJSONObject(0).getString("message");
            if (itemMsg != null) {
                msg = msg + " " + itemMsg;
            }
        }
        if (msg == null || msg.indexOf(part) < 0) {
            throw new Exception("期望 message 含【" + part + "】实际=" + r.toJSONString());
        }
    }

    /**
     * 3 个线程同时推同一 src_id：一只创建流程，其余应走唯一索引冲突回幂等或 findBySrcId 幂等。
     * 不带附件，避免并发写 DC；线程数固定 3，不会打满本机。
     */
    private static void runConcurrentUnique() throws Exception {
        final String srcId = newId();
        final String no = "LBDJ-RACE-" + now();
        final JSONObject payload = oneContract(srcId, "", no, "0");
        payload.remove("archives_files");
        final int n = 3;
        final CountDownLatch ready = new CountDownLatch(n);
        final CountDownLatch go = new CountDownLatch(1);
        ExecutorService pool = Executors.newFixedThreadPool(n);
        List<Future<JSONObject>> futures = new ArrayList<Future<JSONObject>>();
        try {
            for (int i = 0; i < n; i++) {
                final int idx = i;
                futures.add(pool.submit(new Callable<JSONObject>() {
                    public JSONObject call() throws Exception {
                        ready.countDown();
                        if (!go.await(20, TimeUnit.SECONDS)) {
                            throw new Exception("并发线程" + idx + "等待发令超时");
                        }
                        JSONObject r = execRaw(payload);
                        System.out.println("CONCURRENT t" + idx + " " + r.toJSONString());
                        return r;
                    }
                }));
            }
            if (!ready.await(20, TimeUnit.SECONDS)) {
                throw new Exception("并发线程未能同时就绪");
            }
            go.countDown();
            List<JSONObject> results = new ArrayList<JSONObject>();
            for (int i = 0; i < futures.size(); i++) {
                results.add(futures.get(i).get(180, TimeUnit.SECONDS));
            }
            assertConcurrentUnique(srcId, results);
        } finally {
            pool.shutdownNow();
        }
    }

    /**
     * 断言并发结果：至少一条成功；成功明细同一 bindId；失败只允许「流程未结束」且补推后幂等成功。
     */
    private static void assertConcurrentUnique(String srcId, List<JSONObject> results) throws Exception {
        int ok = 0;
        int notEnded = 0;
        Set<String> bindIds = new HashSet<String>();
        for (int i = 0; i < results.size(); i++) {
            JSONObject r = results.get(i);
            String code = r.getString("code");
            JSONArray data = r.getJSONArray("data");
            JSONObject item = data != null && !data.isEmpty() && data.get(0) instanceof JSONObject
                    ? data.getJSONObject(0) : null;
            String itemMsg = item == null ? "" : nvl(item.getString("message"));
            String msg = nvl(r.getString("message")) + " " + itemMsg;
            Object successVal = item == null ? null : item.get("success");
            boolean success = Boolean.TRUE.equals(successVal) || "true".equals(String.valueOf(successVal));
            if (success) {
                ok++;
                String bindId = nvl(item.getString("bindId"));
                if (bindId.length() > 0) {
                    bindIds.add(bindId);
                }
                if (!srcId.equals(item.getString("src_id"))) {
                    throw new Exception("并发成功条 src_id 不一致 期望=" + srcId + " 实际=" + item.getString("src_id"));
                }
            } else if ("-1".equals(code) && msg.indexOf("流程未结束") >= 0) {
                notEnded++;
            } else {
                throw new Exception("并发第" + i + "条非预期失败 code=" + code + " " + r.toJSONString());
            }
        }
        if (ok == 0) {
            throw new Exception("并发 3 条全部失败，未能落库");
        }
        if (bindIds.size() > 1) {
            throw new Exception("并发成功条 bindId 不唯一 " + bindIds);
        }
        if (notEnded > 0) {
            System.out.println("CONCURRENT 有" + notEnded + "条撞上流程未结束，补推一次验证幂等");
            Thread.sleep(2000L);
            JSONObject retry = oneContract(srcId, "", "LBDJ-RACE-RETRY-" + now(), "0");
            retry.remove("archives_files");
            JSONObject r = exec(retry, "200");
            assertMsg(r, "已存在");
        }
        System.out.println("CONCURRENT ok=" + ok + " notEnded=" + notEnded + " bindIds=" + bindIds);
    }

    /**
     * 调用接口但不校验 code，供并发线程收集原始返回。
     */
    private static JSONObject execRaw(Object data) throws Exception {
        Map<String, Object> args = new HashMap<String, Object>();
        args.put("data", data);
        OpenApiClient client = new OpenApiClient(API_SERVER, ACCESS_KEY, SECRET, "HmacSHA256", 15000, 180000);
        String raw = client.exec(API, args, String.class);
        JSONObject result = JSONObject.parseObject(raw, Feature.DisableSpecialKeyDetect);
        if (result == null) {
            throw new Exception("并发调用返回无法解析为JSON：" + raw);
        }
        return result;
    }

    /**
     * 调接口并取出第一条成功 bindId。
     */
    private static String execBindId(JSONObject c) throws Exception {
        JSONObject r = exec(c, "200");
        JSONArray data = r.getJSONArray("data");
        if (data == null || data.isEmpty() || !(data.get(0) instanceof JSONObject)) {
            throw new Exception("返回 data 为空，无法取 bindId");
        }
        String bindId = data.getJSONObject(0).getString("bindId");
        if (bindId == null || bindId.length() == 0) {
            throw new Exception("返回 bindId 为空 " + r.toJSONString());
        }
        return bindId;
    }

    /**
     * 从 VIEW_TJ_HTPROJECT 取一条真实项目，作为回填期望值。
     */
    private static Map<String, String> loadKnownProject() throws Exception {
        Connection conn = openDb();
        PreparedStatement ps = null;
        ResultSet rs = null;
        try {
            ps = conn.prepareStatement(
                    "select MAX(PRJNM1) PRJNM1, MAX(PRJNM2) PRJNM2, MAX(PRJNM3) PRJNM3, PRJPK"
                            + " from VIEW_TJ_HTPROJECT where PRJPK=? group by PRJPK");
            ps.setString(1, KNOWN_PRJ_CODE);
            rs = ps.executeQuery();
            if (!rs.next()) {
                throw new Exception("VIEW_TJ_HTPROJECT 无项目 " + KNOWN_PRJ_CODE);
            }
            Map<String, String> row = new HashMap<String, String>();
            row.put("PRJPK", nvl(rs.getString("PRJPK")).trim());
            row.put("PRJNM1", nvl(rs.getString("PRJNM1")).trim());
            row.put("PRJNM2", nvl(rs.getString("PRJNM2")).trim());
            row.put("PRJNM3", nvl(rs.getString("PRJNM3")).trim());
            return row;
        } finally {
            closeDb(rs, ps, conn);
        }
    }

    /**
     * 断言主表四个项目字段与期望一致。
     */
    private static void assertPrj(String bindId, String code, String lvl1, String lvl2, String lvl3)
            throws Exception {
        Connection conn = openDb();
        PreparedStatement ps = null;
        ResultSet rs = null;
        try {
            ps = conn.prepareStatement(
                    "select PRJ_CODE, PRJ_NM_LVL1, PRJ_NM_LVL2, PRJ_NM_LVL3"
                            + " from BO_EU_TJHTGLP_SPD where BINDID=?");
            ps.setString(1, bindId);
            rs = ps.executeQuery();
            if (!rs.next()) {
                throw new Exception("主表无 BINDID=" + bindId);
            }
            assertEq("PRJ_CODE", code, rs.getString("PRJ_CODE"));
            assertEq("PRJ_NM_LVL1", lvl1, rs.getString("PRJ_NM_LVL1"));
            assertEq("PRJ_NM_LVL2", lvl2, rs.getString("PRJ_NM_LVL2"));
            assertEq("PRJ_NM_LVL3", lvl3, rs.getString("PRJ_NM_LVL3"));
            System.out.println("PRJ bindId=" + bindId
                    + " code=" + nvl(rs.getString("PRJ_CODE")).trim()
                    + " lvl1=" + nvl(rs.getString("PRJ_NM_LVL1")).trim()
                    + " lvl2=" + nvl(rs.getString("PRJ_NM_LVL2")).trim()
                    + " lvl3=" + nvl(rs.getString("PRJ_NM_LVL3")).trim());
        } finally {
            closeDb(rs, ps, conn);
        }
    }

    /**
     * 比较项目字段，null/空白都当空串。
     */
    private static void assertEq(String field, String expect, String actual) throws Exception {
        String e = nvl(expect).trim();
        String a = nvl(actual).trim();
        if (!e.equals(a)) {
            throw new Exception(field + " 期望【" + e + "】实际【" + a + "】");
        }
    }

    /**
     * 打开本地 TJBPM 连接。
     */
    private static Connection openDb() throws Exception {
        Class.forName("oracle.jdbc.driver.OracleDriver");
        return DriverManager.getConnection(JDBC_URL, JDBC_USER, JDBC_PASS);
    }

    /**
     * 关闭 JDBC 资源。
     */
    private static void closeDb(ResultSet rs, PreparedStatement ps, Connection conn) {
        try {
            if (rs != null) {
                rs.close();
            }
        } catch (Exception ignore) {
            // ignore
        }
        try {
            if (ps != null) {
                ps.close();
            }
        } catch (Exception ignore) {
            // ignore
        }
        try {
            if (conn != null) {
                conn.close();
            }
        } catch (Exception ignore) {
            // ignore
        }
    }

    /**
     * 用默认密钥调接口并校验 code。
     */
    private static JSONObject exec(Object data, String expectCode) throws Exception {
        return execWithKey(data, expectCode, ACCESS_KEY, SECRET);
    }

    /**
     * 用指定 access_key/密钥调 syncContract，校验顶层 code。
     */
    /**
     * null 转空串，断言用。
     */
    private static String nvl(String v) {
        return v == null ? "" : v;
    }

    /**
     * 用指定 access_key/密钥调 syncContract，校验顶层 code。
     */
    private static JSONObject execWithKey(Object data, String expectCode, String accessKey, String secret)
            throws Exception {
        Map<String, Object> args = new HashMap<String, Object>();
        args.put("data", data);
        OpenApiClient client = new OpenApiClient(API_SERVER, accessKey, secret, "HmacSHA256", 15000, 180000);
        System.out.println("api=" + API + " expect=" + expectCode);
        String raw = client.exec(API, args, String.class);
        JSONObject result = JSONObject.parseObject(raw, Feature.DisableSpecialKeyDetect);
        System.out.println(result.toJSONString());
        if (!expectCode.equals(result.getString("code"))) {
            throw new Exception("期望 code=" + expectCode + " 实际=" + result.getString("code")
                    + " " + result.getString("message"));
        }
        return result;
    }
}
