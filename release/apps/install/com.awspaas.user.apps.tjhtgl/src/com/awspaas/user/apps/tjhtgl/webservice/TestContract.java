package com.awspaas.user.apps.tjhtgl.webservice;

import com.actionsoft.bpms.api.OpenApiClient;
import com.actionsoft.sdk.local.api.BOCopyAPI;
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
    /** 只读查询是否已同步。 */
    private static final String QUERY_API = "SyncContractToBpmApi.queryContract";
    private static final String REV_COMP = "北京企座数字科技集团有限公司";
    private static final String REV_COMP_PK = "91110105335497258Y";
    private static final int RANGE_FILE_BYTES = 21 * 1024 * 1024;
    /** 本地 TJBPM，断言项目四字段落库值。 */
    private static final String JDBC_URL = "jdbc:oracle:thin:@localhost:1521:ORCL";
    private static final String JDBC_USER = "TJBPM";
    private static final String JDBC_PASS = "TJBPM";
    /** VIEW_TJ_HTPROJECT 里真实存在的三级项目编码（PRJPK），入参 prj_nm_lvl3 用它回填名称。 */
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
                "EXP_CALC_YEAR",
                "EXP_CALC_MONTH",
                "EXP_CALC_DAY",
                "EXP_GIVEN_SKIP_PERIOD",
                "EXP_GIVEN_KEEP",
                "MISS_EXP_PERIOD",
                "MISS_PERIOD_UNIT",
                "MISS_EFF_FOR_EXP",
                "BAD_PERIOD_UNIT",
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
                "MISS_PRJ_LVL3",
                "PRJ_ALL_PROVIDED",
                "PRJ_LOOKUP",
                "PRJ_LOOKUP_LVL1",
                "PRJ_LOOKUP_LVL2",
                "PRJ_LOOKUP_MISS",
                "PRJ_IGNORE_OLD_CODE",
                "PARTIAL",
                "RETRY_SINGLE_VALIDATION",
                "RETRY_SINGLE_ATTACH",
                "RETRY_BATCH_PARTIAL",
                "RETRY_BATCH_FIXED_ITEM_ONLY",
                "RETRY_BATCH_ATTACH_FAIL",
                "RETRY_BATCH_ALL_FAIL",
                "RETRY_BATCH_MIXED_VALIDATION",
                "RETRY_BATCH_TERMINATE_AFTER_CREATE",
                "DUPLICATE_IN_BATCH",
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
                "APPLY_EMPTY",
                "QUERY_FOUND",
                "QUERY_MISS",
                "QUERY_BY_NO",
                "QUERY_BATCH",
                "QUERY_EMPTY",
                "QUERY_SHAPES",
                "QUERY_FALLBACK",
                "QUERY_ITEM_EMPTY",
                "QUERY_SRCIDS_PLUS_NO",
                "QUERY_OVERSIZE",
                "QUERY_ENTRY",
                "QUERY_AFTER_CHANGE",
                "QUERY_AFTER_TERM",
                "QUERY_ATTACH_FAIL",
                "QUERY_NO_ARCHIVE",
                "QUERY_IDEMPOTENT",
                "QUERY_ALIASES",
                "QUERY_MIXED_SKIP",
                "QUERY_MA_NOS_PLUS_SRC",
                "QUERY_BY_NO_LATEST",
                "QUERY_BY_NO_AFTER_TERM",
                "QUERY_CHANGE_NEW_NO",
                "QUERY_CHANGE_PARENT",
                "QUERY_TERM_NO_ARCHIVE",
                "QUERY_TERM_IDEM",
                "QUERY_CHANGE_AFTER_TERM",
                "QUERY_IGNORE_TYPE",
                "QUERY_BATCH_SYNC",
                "QUERY_PROCESS_OPEN"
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
        } else if ("MISS_PRJ_LVL3".equals(name)) {
            JSONObject bad = oneContract(newId(), "", "LBDJ-NOLVL3-" + now(), "0");
            bad.remove("prj_nm_lvl3");
            exec(bad, "-1");
        } else if ("PRJ_ALL_PROVIDED".equals(name)) {
            Map<String, String> known = loadKnownProject();
            JSONObject c = oneContract(newId(), "", "LBDJ-PRJALL-" + now(), "0");
            c.put("prj_nm_lvl1", "对方一级不覆盖");
            c.put("prj_nm_lvl2", "对方二级不覆盖");
            c.put("prj_nm_lvl3", known.get("PRJPK"));
            String bindId = execBindId(c);
            assertPrj(bindId, known.get("PRJPK"), "对方一级不覆盖", "对方二级不覆盖", known.get("PRJNM3"));
        } else if ("PRJ_LOOKUP".equals(name)) {
            Map<String, String> known = loadKnownProject();
            JSONObject c = oneContract(newId(), "", "LBDJ-PRJLK-" + now(), "0");
            c.put("prj_nm_lvl3", known.get("PRJPK"));
            c.remove("prj_nm_lvl1");
            c.remove("prj_nm_lvl2");
            String bindId = execBindId(c);
            assertPrj(bindId, known.get("PRJPK"), known.get("PRJNM1"), known.get("PRJNM2"), known.get("PRJNM3"));
        } else if ("PRJ_LOOKUP_LVL1".equals(name)) {
            Map<String, String> known = loadKnownProject();
            JSONObject c = oneContract(newId(), "", "LBDJ-PRJL1-" + now(), "0");
            c.put("prj_nm_lvl1", "只传一级");
            c.put("prj_nm_lvl3", known.get("PRJPK"));
            c.remove("prj_nm_lvl2");
            String bindId = execBindId(c);
            assertPrj(bindId, known.get("PRJPK"), "只传一级", known.get("PRJNM2"), known.get("PRJNM3"));
        } else if ("PRJ_LOOKUP_LVL2".equals(name)) {
            Map<String, String> known = loadKnownProject();
            JSONObject c = oneContract(newId(), "", "LBDJ-PRJL2-" + now(), "0");
            c.put("prj_nm_lvl2", "只传二级");
            c.put("prj_nm_lvl3", known.get("PRJPK"));
            c.remove("prj_nm_lvl1");
            String bindId = execBindId(c);
            assertPrj(bindId, known.get("PRJPK"), known.get("PRJNM1"), "只传二级", known.get("PRJNM3"));
        } else if ("PRJ_LOOKUP_MISS".equals(name)) {
            JSONObject c = oneContract(newId(), "", "LBDJ-PRJMISS-" + now(), "0");
            c.put("prj_nm_lvl3", "NO-SUCH-PRJ-" + now());
            c.remove("prj_nm_lvl1");
            c.remove("prj_nm_lvl2");
            exec(c, "-1");
        } else if ("PRJ_IGNORE_OLD_CODE".equals(name)) {
            Map<String, String> known = loadKnownProject();
            JSONObject c = oneContract(newId(), "", "LBDJ-PRJOLD-" + now(), "0");
            c.put("prj_code", "SHOULD-NOT-USE");
            c.put("prj_nm_lvl3", known.get("PRJPK"));
            String bindId = execBindId(c);
            assertPrj(bindId, known.get("PRJPK"), "数科集团", "企座老板对接", known.get("PRJNM3"));
        } else if ("PARTIAL".equals(name)) {
            JSONObject root = wrap("contracts",
                    oneContract(newId(), "", "LBDJ-P-OK-" + now(), "0"),
                    missNo());
            root.put("batchId", "PARTIAL-" + now());
            exec(root, "206");
        } else if ("RETRY_SINGLE_VALIDATION".equals(name)) {
            String srcId = newId();
            String no = "LBDJ-RS-VAL-" + now();
            JSONObject bad = oneContract(srcId, "", no, "0");
            bad.remove("ma_con_no");
            exec(bad, "-1");
            JSONObject qMiss = new JSONObject();
            qMiss.put("src_id", srcId);
            JSONObject missItem = execQueryItem(qMiss, 0);
            assertQueryMiss(missItem, "未同步");
            assertEq("失败后残留行数", "0", String.valueOf(dbCountMainBySrcId(srcId)));
            JSONObject r = exec(oneContract(srcId, "", no, "0"), "200");
            JSONObject item = itemAt(r, 0);
            assertSuccessItem(item, srcId, "0");
            String bindId = item.getString("bindId");
            assertTrue("重试成功.find", execQueryItem(qMiss, 0).get("syncOk"));
            assertEq("主表行数", "1", String.valueOf(dbCountMainBySrcId(srcId)));
            assertEq("子表行数", "2", String.valueOf(dbCountChildByBindId(bindId)));
            JSONObject again = exec(oneContract(srcId, "", no, "0"), "200");
            assertEq("再次幂等.bindId", bindId, itemAt(again, 0).getString("bindId"));
            assertMsg(again, "已存在");
            assertEq("幂等后主表行数", "1", String.valueOf(dbCountMainBySrcId(srcId)));
            assertEq("幂等后子表行数", "2", String.valueOf(dbCountChildByBindId(bindId)));
        } else if ("RETRY_SINGLE_ATTACH".equals(name)) {
            String srcId = newId();
            String no = "LBDJ-RS-ATT-" + now();
            JSONObject badAttach = oneContract(srcId, "", no, "0");
            badAttach.put("archives_files", badArchivesFiles());
            JSONObject r1 = exec(badAttach, "206");
            if (r1.getIntValue("attachFailCount") != 1) {
                throw new Exception("首次附件失败 attachFailCount 期望1 实际=" + r1.getIntValue("attachFailCount"));
            }
            JSONObject item1 = itemAt(r1, 0);
            assertEq("首次.success", "true", String.valueOf(item1.get("success")));
            assertEq("首次.attachOk", "false", String.valueOf(item1.get("attachOk")));
            String bindId = item1.getString("bindId");
            JSONObject q = new JSONObject();
            q.put("src_id", srcId);
            JSONObject q1 = execQueryItem(q, 0);
            assertTrue("失败后.found", q1.get("found"));
            assertFalse("失败后.attachOk", q1.get("attachOk"));
            assertFalse("失败后.syncOk", q1.get("syncOk"));
            JSONObject fixed = oneContract(srcId, "", no, "0");
            fixed.put("archives_files", fileArr("retry-seal.txt", "retry-archives"));
            JSONObject r2 = exec(fixed, "200");
            JSONObject item2 = itemAt(r2, 0);
            assertEq("补传.bindId", bindId, item2.getString("bindId"));
            assertTrue("补传.attachOk", item2.get("attachOk"));
            assertMsg(r2, "补传附件1个");
            JSONObject q2 = execQueryItem(q, 0);
            assertTrue("补传后.attachOk", q2.get("attachOk"));
            assertTrue("补传后.syncOk", q2.get("syncOk"));
            assertTrue("补传后存档文件名", dbArchivesByBindId(bindId).indexOf("retry-seal.txt") >= 0);
            assertEq("补传后主表行数", "1", String.valueOf(dbCountMainBySrcId(srcId)));
            assertEq("补传后子表行数", "2", String.valueOf(dbCountChildByBindId(bindId)));
        } else if ("RETRY_BATCH_PARTIAL".equals(name)) {
            String batchId = "RETRY-PARTIAL-" + now();
            String srcA = newId();
            String noA = "LBDJ-RP-A-" + now();
            String srcB = newId();
            String noB = "LBDJ-RP-B-" + now();
            JSONObject a = oneContract(srcA, "", noA, "0");
            JSONObject bBad = oneContract(srcB, "", noB, "0");
            bBad.remove("ma_con_no");
            JSONObject root = wrap("contracts", a, bBad);
            root.put("batchId", batchId);
            JSONObject r1 = exec(root, "206");
            assertBatchSummary(r1, batchId, 2, 1, 1, 0);
            JSONObject itemA1 = itemAt(r1, 0);
            JSONObject itemB1 = itemAt(r1, 1);
            assertSuccessItem(itemA1, srcA, "0");
            assertFailItem(itemB1, srcB, "合同号");
            String bindA = itemA1.getString("bindId");
            JSONObject qa = new JSONObject();
            qa.put("src_id", srcA);
            JSONObject qb = new JSONObject();
            qb.put("src_id", srcB);
            assertTrue("首次A.syncOk", execQueryItem(qa, 0).get("syncOk"));
            assertQueryMiss(execQueryItem(qb, 0), "未同步");
            assertEq("首次A主表行数", "1", String.valueOf(dbCountMainBySrcId(srcA)));
            assertEq("首次B主表行数", "0", String.valueOf(dbCountMainBySrcId(srcB)));
            // 原样重试：成功项幂等，不改 bindId、不重复落库；失败项仍失败
            JSONObject r2 = exec(root, "206");
            assertBatchSummary(r2, batchId, 2, 1, 1, 0);
            JSONObject itemA2 = itemAt(r2, 0);
            JSONObject itemB2 = itemAt(r2, 1);
            assertEq("原样重试A.bindId", bindA, itemA2.getString("bindId"));
            assertMsgItem(itemA2, "已存在");
            assertFailItem(itemB2, srcB, "合同号");
            assertEq("原样重试A主表行数", "1", String.valueOf(dbCountMainBySrcId(srcA)));
            // 修复失败项后整批重试：A 幂等，B 新建，全部成功
            JSONObject bFixed = oneContract(srcB, "", noB, "0");
            JSONObject retryRoot = wrap("contracts", a, bFixed);
            retryRoot.put("batchId", batchId);
            JSONObject r3 = exec(retryRoot, "200");
            assertBatchSummary(r3, batchId, 2, 2, 0, 0);
            JSONObject itemA3 = itemAt(r3, 0);
            JSONObject itemB3 = itemAt(r3, 1);
            assertEq("修复重试A.bindId", bindA, itemA3.getString("bindId"));
            assertSuccessItem(itemB3, srcB, "0");
            String bindB = itemB3.getString("bindId");
            if (bindA.equals(bindB)) {
                throw new Exception("A/B 不应共用 bindId=" + bindA);
            }
            assertTrue("修复后A.syncOk", execQueryItem(qa, 0).get("syncOk"));
            assertTrue("修复后B.syncOk", execQueryItem(qb, 0).get("syncOk"));
            assertEq("修复后A主表行数", "1", String.valueOf(dbCountMainBySrcId(srcA)));
            assertEq("修复后B主表行数", "1", String.valueOf(dbCountMainBySrcId(srcB)));
            assertEq("修复后A子表行数", "2", String.valueOf(dbCountChildByBindId(bindA)));
            assertEq("修复后B子表行数", "2", String.valueOf(dbCountChildByBindId(bindB)));
            // 再整批重试：两条都幂等，不新增行
            JSONObject r4 = exec(retryRoot, "200");
            assertBatchSummary(r4, batchId, 2, 2, 0, 0);
            assertEq("再次A.bindId", bindA, itemAt(r4, 0).getString("bindId"));
            assertEq("再次B.bindId", bindB, itemAt(r4, 1).getString("bindId"));
            assertEq("再次A主表行数", "1", String.valueOf(dbCountMainBySrcId(srcA)));
            assertEq("再次B主表行数", "1", String.valueOf(dbCountMainBySrcId(srcB)));
        } else if ("RETRY_BATCH_FIXED_ITEM_ONLY".equals(name)) {
            String srcA = newId();
            String noA = "LBDJ-RF-A-" + now();
            String srcB = newId();
            String noB = "LBDJ-RF-B-" + now();
            JSONObject a = oneContract(srcA, "", noA, "0");
            JSONObject bBad = missingSignerContract(srcB, noB);
            JSONObject root = wrap("contracts", a, bBad);
            root.put("batchId", "RETRY-ONLY-" + now());
            JSONObject r1 = exec(root, "206");
            assertBatchSummary(r1, null, 2, 1, 1, 0);
            JSONObject itemA1 = itemAt(r1, 0);
            assertSuccessItem(itemA1, srcA, "0");
            assertFailItem(itemAt(r1, 1), srcB, "CUST_NM");
            String bindA = itemA1.getString("bindId");
            JSONObject qb = new JSONObject();
            qb.put("src_id", srcB);
            assertQueryMiss(execQueryItem(qb, 0), "未同步");
            // 下次只重试失败的那条
            JSONObject bFixed = oneContract(srcB, "", noB, "0");
            JSONObject r2 = exec(bFixed, "200");
            JSONObject itemB2 = itemAt(r2, 0);
            assertSuccessItem(itemB2, srcB, "0");
            String bindB = itemB2.getString("bindId");
            assertTrue("单条重试B.syncOk", execQueryItem(qb, 0).get("syncOk"));
            JSONObject qa = new JSONObject();
            qa.put("src_id", srcA);
            JSONObject qaItem = execQueryItem(qa, 0);
            assertEq("A仍为原bindId", bindA, qaItem.getString("bindId"));
            assertTrue("A仍syncOk", qaItem.get("syncOk"));
            assertEq("A主表行数", "1", String.valueOf(dbCountMainBySrcId(srcA)));
            assertEq("B主表行数", "1", String.valueOf(dbCountMainBySrcId(srcB)));
            assertEq("B子表行数", "2", String.valueOf(dbCountChildByBindId(bindB)));
            // 再次重试失败项：幂等不新增
            JSONObject r3 = exec(bFixed, "200");
            assertEq("再次B.bindId", bindB, itemAt(r3, 0).getString("bindId"));
            assertMsg(r3, "已存在");
            assertEq("再次B主表行数", "1", String.valueOf(dbCountMainBySrcId(srcB)));
        } else if ("RETRY_BATCH_ATTACH_FAIL".equals(name)) {
            String srcA = newId();
            String noA = "LBDJ-RA-A-" + now();
            String srcB = newId();
            String noB = "LBDJ-RA-B-" + now();
            JSONObject a = oneContract(srcA, "", noA, "0");
            JSONObject bBad = oneContract(srcB, "", noB, "0");
            bBad.put("archives_files", badArchivesFiles());
            JSONObject root = wrap("contracts", a, bBad);
            root.put("batchId", "RETRY-ATT-" + now());
            JSONObject r1 = exec(root, "206");
            assertBatchSummary(r1, null, 2, 2, 0, 1);
            JSONObject itemA1 = itemAt(r1, 0);
            JSONObject itemB1 = itemAt(r1, 1);
            assertSuccessItem(itemA1, srcA, "0");
            assertEq("首次B.success", "true", String.valueOf(itemB1.get("success")));
            assertEq("首次B.attachOk", "false", String.valueOf(itemB1.get("attachOk")));
            String bindA = itemA1.getString("bindId");
            String bindB = itemB1.getString("bindId");
            JSONObject qb = new JSONObject();
            qb.put("src_id", srcB);
            JSONObject qB1 = execQueryItem(qb, 0);
            assertTrue("首次B.found", qB1.get("found"));
            assertFalse("首次B.attachOk", qB1.get("attachOk"));
            assertFalse("首次B.syncOk", qB1.get("syncOk"));
            // 重试整批，只把 B 的附件修好
            JSONObject bFixed = oneContract(srcB, "", noB, "0");
            bFixed.put("archives_files", fileArr("batch-retry-seal.txt", "batch-retry"));
            JSONObject retryRoot = wrap("contracts", a, bFixed);
            retryRoot.put("batchId", root.getString("batchId"));
            JSONObject r2 = exec(retryRoot, "200");
            assertBatchSummary(r2, root.getString("batchId"), 2, 2, 0, 0);
            JSONObject itemA2 = itemAt(r2, 0);
            JSONObject itemB2 = itemAt(r2, 1);
            assertEq("重试A.bindId", bindA, itemA2.getString("bindId"));
            assertEq("重试B.bindId", bindB, itemB2.getString("bindId"));
            assertTrue("重试B.attachOk", itemB2.get("attachOk"));
            assertMsgItem(itemB2, "补传附件1个");
            JSONObject qa = new JSONObject();
            qa.put("src_id", srcA);
            JSONObject qA2 = execQueryItem(qa, 0);
            assertTrue("重试后A.syncOk", qA2.get("syncOk"));
            JSONObject qB2 = execQueryItem(qb, 0);
            assertTrue("重试后B.attachOk", qB2.get("attachOk"));
            assertTrue("重试后B.syncOk", qB2.get("syncOk"));
            assertTrue("重试后B存档文件名", dbArchivesByBindId(bindB).indexOf("batch-retry-seal.txt") >= 0);
            assertEq("重试后A主表行数", "1", String.valueOf(dbCountMainBySrcId(srcA)));
            assertEq("重试后B主表行数", "1", String.valueOf(dbCountMainBySrcId(srcB)));
            assertEq("重试后B子表行数", "2", String.valueOf(dbCountChildByBindId(bindB)));
        } else if ("RETRY_BATCH_ALL_FAIL".equals(name)) {
            String batchId = "RETRY-ALLFAIL-" + now();
            String srcA = newId();
            String srcB = newId();
            String noA = "LBDJ-RFALL-A-" + now();
            String noB = "LBDJ-RFALL-B-" + now();
            JSONObject badA = oneContract(srcA, "", noA, "0");
            badA.remove("ma_con_no");
            JSONObject badB = missingSignerContract(srcB, noB);
            JSONObject root = wrap("contracts", badA, badB);
            root.put("batchId", batchId);
            JSONObject r1 = exec(root, "-1");
            assertBatchSummary(r1, batchId, 2, 0, 2, 0);
            assertFailItem(itemAt(r1, 0), srcA, "合同号");
            assertFailItem(itemAt(r1, 1), srcB, "CUST_NM");
            assertEq("全失败后A行数", "0", String.valueOf(dbCountMainBySrcId(srcA)));
            assertEq("全失败后B行数", "0", String.valueOf(dbCountMainBySrcId(srcB)));
            JSONObject fixed = wrap("contracts",
                    oneContract(srcA, "", noA, "0"),
                    oneContract(srcB, "", noB, "0"));
            fixed.put("batchId", batchId);
            JSONObject r2 = exec(fixed, "200");
            assertBatchSummary(r2, batchId, 2, 2, 0, 0);
            assertSuccessItem(itemAt(r2, 0), srcA, "0");
            assertSuccessItem(itemAt(r2, 1), srcB, "0");
            JSONObject qa = new JSONObject();
            qa.put("src_id", srcA);
            JSONObject qb = new JSONObject();
            qb.put("src_id", srcB);
            assertTrue("修复后A.syncOk", execQueryItem(qa, 0).get("syncOk"));
            assertTrue("修复后B.syncOk", execQueryItem(qb, 0).get("syncOk"));
            assertEq("修复后A主表行数", "1", String.valueOf(dbCountMainBySrcId(srcA)));
            assertEq("修复后B主表行数", "1", String.valueOf(dbCountMainBySrcId(srcB)));
        } else if ("RETRY_BATCH_MIXED_VALIDATION".equals(name)) {
            Map<String, String> known = loadKnownProject();
            String batchId = "RETRY-MIX-" + now();
            String srcOk = newId();
            String srcExp = newId();
            String srcPrj = newId();
            String srcSigner = newId();
            String noOk = "LBDJ-RM-OK-" + now();
            String noExp = "LBDJ-RM-EXP-" + now();
            String noPrj = "LBDJ-RM-PRJ-" + now();
            String noSigner = "LBDJ-RM-SIG-" + now();
            JSONObject okItem = oneContract(srcOk, "", noOk, "0");
            JSONObject badExp = oneContract(srcExp, "", noExp, "0");
            badExp.remove("exp_dt");
            JSONObject badPrj = oneContract(srcPrj, "", noPrj, "0");
            badPrj.put("prj_nm_lvl3", "NO-SUCH-PRJ-" + now());
            badPrj.remove("prj_nm_lvl1");
            badPrj.remove("prj_nm_lvl2");
            JSONObject badSigner = missingSignerContract(srcSigner, noSigner);
            JSONObject root = wrap("contracts", okItem, badExp, badPrj, badSigner);
            root.put("batchId", batchId);
            JSONObject r1 = exec(root, "206");
            assertBatchSummary(r1, batchId, 4, 1, 3, 0);
            assertSuccessItem(itemAt(r1, 0), srcOk, "0");
            assertFailItem(itemAt(r1, 1), srcExp, "service_period");
            assertFailItem(itemAt(r1, 2), srcPrj, "未找到三级项目编码");
            assertFailItem(itemAt(r1, 3), srcSigner, "CUST_NM");
            String bindOk = itemAt(r1, 0).getString("bindId");
            JSONObject fixedExp = oneContract(srcExp, "", noExp, "0");
            fixedExp.remove("exp_dt");
            fixedExp.put("eff_dt", "2026-01-01");
            fixedExp.put("service_period", 6);
            fixedExp.put("period_unit", "月");
            JSONObject fixedPrj = oneContract(srcPrj, "", noPrj, "0");
            fixedPrj.put("prj_nm_lvl3", known.get("PRJPK"));
            fixedPrj.remove("prj_nm_lvl1");
            fixedPrj.remove("prj_nm_lvl2");
            JSONObject fixedSigner = oneContract(srcSigner, "", noSigner, "0");
            JSONObject fixedRoot = wrap("contracts", okItem, fixedExp, fixedPrj, fixedSigner);
            fixedRoot.put("batchId", batchId);
            JSONObject r2 = exec(fixedRoot, "200");
            assertBatchSummary(r2, batchId, 4, 4, 0, 0);
            assertEq("幂等OK.bindId", bindOk, itemAt(r2, 0).getString("bindId"));
            JSONObject expItem = itemAt(r2, 1);
            JSONObject prjItem = itemAt(r2, 2);
            JSONObject signerItem = itemAt(r2, 3);
            assertSuccessItem(expItem, srcExp, "0");
            assertSuccessItem(prjItem, srcPrj, "0");
            assertSuccessItem(signerItem, srcSigner, "0");
            assertExpDt(expItem.getString("bindId"), "2026-07-01");
            assertPrj(prjItem.getString("bindId"), known.get("PRJPK"),
                    known.get("PRJNM1"), known.get("PRJNM2"), known.get("PRJNM3"));
            String[] ids = {srcOk, srcExp, srcPrj, srcSigner};
            for (int i = 0; i < ids.length; i++) {
                JSONObject q = new JSONObject();
                q.put("src_id", ids[i]);
                assertTrue("混合重试.syncOk[" + i + "]", execQueryItem(q, 0).get("syncOk"));
                assertEq("混合重试主表行数[" + i + "]", "1", String.valueOf(dbCountMainBySrcId(ids[i])));
            }
        } else if ("RETRY_BATCH_TERMINATE_AFTER_CREATE".equals(name)) {
            String batchId = "RETRY-TERM-" + now();
            String srcA = newId();
            String noA = "LBDJ-RT-A-" + now();
            String srcTerm = newId();
            String termNo = "LBDJ-RT-T-" + now();
            String srcOrig = newId();
            JSONObject a = oneContract(srcA, "", noA, "0");
            JSONObject term = oneContract(srcTerm, "", termNo, "2");
            JSONObject root = wrap("contracts", a, term);
            root.put("batchId", batchId);
            JSONObject r1 = exec(root, "206");
            assertBatchSummary(r1, batchId, 2, 1, 1, 0);
            String bindA = itemAt(r1, 0).getString("bindId");
            assertSuccessItem(itemAt(r1, 0), srcA, "0");
            assertFailItem(itemAt(r1, 1), srcTerm, "终止失败");
            JSONObject qTerm = new JSONObject();
            qTerm.put("src_id", srcTerm);
            assertQueryMiss(execQueryItem(qTerm, 0), "未同步");
            assertEq("终止失败不落行", "0", String.valueOf(dbCountMainBySrcId(srcTerm)));
            // 补建原合同后重试同一批
            String bindOrig = execBindId(oneContract(srcOrig, "", termNo, "0"));
            JSONObject origQ = new JSONObject();
            origQ.put("src_id", srcOrig);
            JSONObject before = execQueryItem(origQ, 0);
            assertEq("终止前.apply_type", "0", before.getString("apply_type"));
            JSONObject r2 = exec(root, "200");
            assertBatchSummary(r2, batchId, 2, 2, 0, 0);
            assertEq("重试A.bindId", bindA, itemAt(r2, 0).getString("bindId"));
            JSONObject termOk = itemAt(r2, 1);
            assertTrue("重试终止.success", termOk.get("success"));
            assertEq("重试终止.apply_type", "2", termOk.getString("apply_type"));
            assertEq("重试终止.bindId", bindOrig, termOk.getString("bindId"));
            JSONObject after = execQueryItem(origQ, 0);
            assertEq("终止后.apply_type", "2", after.getString("apply_type"));
            assertTrue("终止后.syncOk", after.get("syncOk"));
            assertEq("终止后原单行数", "1", String.valueOf(dbCountMainBySrcId(srcOrig)));
            assertEq("终止事件自身不落行", "0", String.valueOf(dbCountMainBySrcId(srcTerm)));
            // 再整批重试：A 与终止均幂等
            JSONObject r3 = exec(root, "200");
            assertBatchSummary(r3, batchId, 2, 2, 0, 0);
            assertEq("再次A.bindId", bindA, itemAt(r3, 0).getString("bindId"));
            assertMsgItem(itemAt(r3, 1), "幂等");
            assertEq("再次终止原单行数", "1", String.valueOf(dbCountMainBySrcId(srcOrig)));
        } else if ("DUPLICATE_IN_BATCH".equals(name)) {
            String srcId = newId();
            String no = "LBDJ-DUP-" + now();
            JSONObject a = oneContract(srcId, "", no, "0");
            JSONObject b = oneContract(srcId, "", no, "0");
            b.put("con_nm", "批内重复应走幂等");
            JSONObject root = wrap("contracts", a, b);
            root.put("batchId", "DUP-" + now());
            JSONObject r = exec(root, "200");
            assertBatchSummary(r, root.getString("batchId"), 2, 2, 0, 0);
            JSONObject item0 = itemAt(r, 0);
            JSONObject item1 = itemAt(r, 1);
            assertSuccessItem(item0, srcId, "0");
            assertSuccessItem(item1, srcId, "0");
            assertEq("批内重复.bindId一致", item0.getString("bindId"), item1.getString("bindId"));
            assertMsgItem(item1, "已存在");
            assertEq("批内重复主表行数", "1", String.valueOf(dbCountMainBySrcId(srcId)));
            assertEq("批内重复子表行数", "2", String.valueOf(dbCountChildByBindId(item0.getString("bindId"))));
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
        } else if ("EXP_CALC_YEAR".equals(name)) {
            JSONObject c = oneContract(newId(), "", "LBDJ-EXPY-" + now(), "0");
            c.remove("exp_dt");
            c.put("eff_dt", "2026-01-01");
            c.put("service_period", 1);
            c.put("period_unit", "年");
            String bindId = execBindId(c);
            assertExpDt(bindId, "2027-01-01");
        } else if ("EXP_CALC_MONTH".equals(name)) {
            JSONObject c = oneContract(newId(), "", "LBDJ-EXPM-" + now(), "0");
            c.remove("exp_dt");
            c.put("eff_dt", "2026-01-01");
            c.put("service_period", 6);
            c.put("period_unit", "月");
            String bindId = execBindId(c);
            assertExpDt(bindId, "2026-07-01");
        } else if ("EXP_CALC_DAY".equals(name)) {
            JSONObject c = oneContract(newId(), "", "LBDJ-EXPD-" + now(), "0");
            c.remove("exp_dt");
            c.put("eff_dt", "2026-01-01");
            c.put("service_period", 12);
            c.put("period_unit", "日");
            String bindId = execBindId(c);
            assertExpDt(bindId, "2026-01-13");
        } else if ("EXP_GIVEN_SKIP_PERIOD".equals(name)) {
            JSONObject c = oneContract(newId(), "", "LBDJ-EXPSKIP-" + now(), "0");
            c.put("exp_dt", "2027-12-31");
            c.remove("service_period");
            c.remove("period_unit");
            String bindId = execBindId(c);
            assertExpDt(bindId, "2027-12-31");
        } else if ("EXP_GIVEN_KEEP".equals(name)) {
            JSONObject c = oneContract(newId(), "", "LBDJ-EXPKEEP-" + now(), "0");
            c.put("eff_dt", "2026-01-01");
            c.put("exp_dt", "2028-06-30");
            c.put("service_period", 1);
            c.put("period_unit", "年");
            String bindId = execBindId(c);
            assertExpDt(bindId, "2028-06-30");
        } else if ("MISS_EXP_PERIOD".equals(name)) {
            JSONObject bad = oneContract(newId(), "", "LBDJ-NOEXP-" + now(), "0");
            bad.remove("exp_dt");
            exec(bad, "-1");
        } else if ("MISS_PERIOD_UNIT".equals(name)) {
            JSONObject bad = oneContract(newId(), "", "LBDJ-NOUNIT-" + now(), "0");
            bad.remove("exp_dt");
            bad.put("service_period", 3);
            exec(bad, "-1");
        } else if ("MISS_EFF_FOR_EXP".equals(name)) {
            JSONObject bad = oneContract(newId(), "", "LBDJ-NOEFF-" + now(), "0");
            bad.remove("exp_dt");
            bad.remove("eff_dt");
            bad.put("service_period", 3);
            bad.put("period_unit", "月");
            exec(bad, "-1");
        } else if ("BAD_PERIOD_UNIT".equals(name)) {
            JSONObject bad = oneContract(newId(), "", "LBDJ-BADUNIT-" + now(), "0");
            bad.remove("exp_dt");
            bad.put("service_period", 3);
            bad.put("period_unit", "周");
            exec(bad, "-1");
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
        } else if ("QUERY_FOUND".equals(name)) {
            String srcId = newId();
            String no = "LBDJ-QOK-" + now();
            String bindId = execBindId(oneContract(srcId, "", no, "0"));
            JSONObject q = new JSONObject();
            q.put("src_id", srcId);
            JSONObject item = execQueryItem(q, 0);
            assertQueryOk(item, srcId, no, "0", bindId);
        } else if ("QUERY_MISS".equals(name)) {
            JSONObject q = new JSONObject();
            q.put("src_ids", Arrays.asList("NO-SUCH-" + now()));
            JSONObject item = execQueryItem(q, 0);
            assertQueryMiss(item, "未同步");
        } else if ("QUERY_BY_NO".equals(name)) {
            String no = "LBDJ-QNO-" + now();
            String srcId = newId();
            execBindId(oneContract(srcId, "", no, "0"));
            JSONObject q = new JSONObject();
            q.put("ma_con_no", no);
            JSONObject item = execQueryItem(q, 0);
            assertTrue("found", item.get("found"));
            assertTrue("syncOk", item.get("syncOk"));
            assertEq("src_id", srcId, item.getString("src_id"));
            assertEq("ma_con_no", no, item.getString("ma_con_no"));
        } else if ("QUERY_BATCH".equals(name)) {
            String srcOk = newId();
            String srcMiss = "NO-SUCH-" + now();
            execBindId(oneContract(srcOk, "", "LBDJ-QBAT-" + now(), "0"));
            JSONObject q = new JSONObject();
            JSONArray ids = new JSONArray();
            ids.add(srcOk);
            ids.add(srcMiss);
            q.put("src_ids", ids);
            JSONObject r = execQuery(q, "200");
            if (r.getIntValue("foundCount") != 1 || r.getIntValue("notFoundCount") != 1
                    || r.getIntValue("syncOkCount") != 1) {
                throw new Exception("批量查询计数不符 " + r.toJSONString());
            }
            assertTrue("data[0].syncOk", r.getJSONArray("data").getJSONObject(0).get("syncOk"));
            assertEq("data[1].message", "未同步", r.getJSONArray("data").getJSONObject(1).getString("message"));
        } else if ("QUERY_EMPTY".equals(name)) {
            execQuery(new JSONObject(), "-1");
        } else if ("QUERY_SHAPES".equals(name)) {
            String srcId = newId();
            String no = "LBDJ-QSHP-" + now();
            String bindId = execBindId(oneContract(srcId, "", no, "0"));
            JSONObject alias = new JSONObject();
            alias.put("srcId", srcId);
            assertQueryOk(execQueryItem(alias, 0), srcId, no, "0", bindId);
            JSONObject upper = new JSONObject();
            upper.put("SRC_ID", srcId);
            assertTrue("SRC_ID.found", execQueryItem(upper, 0).get("found"));
            JSONObject cn = new JSONObject();
            cn.put("合同号", no);
            assertEq("合同号.src_id", srcId, execQueryItem(cn, 0).getString("src_id"));
            JSONObject srcIdsStr = new JSONObject();
            srcIdsStr.put("src_ids", srcId);
            assertTrue("src_ids字符串.found", execQueryItem(srcIdsStr, 0).get("found"));
            JSONArray raw = new JSONArray();
            raw.add(srcId);
            assertTrue("rawArray.found", execQueryItem(raw, 0).get("found"));
            JSONObject items = new JSONObject();
            JSONArray itemArr = new JSONArray();
            JSONObject one = new JSONObject();
            one.put("src_id", srcId);
            one.put("ma_con_no", no);
            itemArr.add(one);
            items.put("items", itemArr);
            assertTrue("items.found", execQueryItem(items, 0).get("found"));
            JSONObject list = new JSONObject();
            list.put("list", itemArr);
            assertTrue("list.found", execQueryItem(list, 0).get("found"));
            JSONObject queries = new JSONObject();
            queries.put("queries", itemArr);
            assertTrue("queries.found", execQueryItem(queries, 0).get("found"));
            JSONObject srcIdsCamel = new JSONObject();
            JSONArray camelIds = new JSONArray();
            camelIds.add(srcId);
            srcIdsCamel.put("srcIds", camelIds);
            assertTrue("srcIds.found", execQueryItem(srcIdsCamel, 0).get("found"));
            JSONObject nos = new JSONObject();
            JSONArray noArr = new JSONArray();
            noArr.add(no);
            nos.put("ma_con_nos", noArr);
            assertEq("ma_con_nos.src_id", srcId, execQueryItem(nos, 0).getString("src_id"));
            JSONObject nosCamel = new JSONObject();
            nosCamel.put("maConNos", noArr);
            assertTrue("maConNos.found", execQueryItem(nosCamel, 0).get("found"));
            JSONObject nosCn = new JSONObject();
            nosCn.put("合同号列表", noArr);
            assertTrue("合同号列表.found", execQueryItem(nosCn, 0).get("found"));
            JSONObject srcIdsUpper = new JSONObject();
            JSONArray upperIds = new JSONArray();
            upperIds.add(srcId);
            srcIdsUpper.put("SRC_IDS", upperIds);
            assertTrue("SRC_IDS.found", execQueryItem(srcIdsUpper, 0).get("found"));
        } else if ("QUERY_FALLBACK".equals(name)) {
            String srcId = newId();
            String no = "LBDJ-QFB-" + now();
            execBindId(oneContract(srcId, "", no, "0"));
            JSONObject q = new JSONObject();
            q.put("src_id", "NO-SUCH-" + now());
            q.put("ma_con_no", no);
            JSONObject item = execQueryItem(q, 0);
            assertTrue("fallback.found", item.get("found"));
            assertEq("fallback.src_id", srcId, item.getString("src_id"));
        } else if ("QUERY_ITEM_EMPTY".equals(name)) {
            JSONObject q = new JSONObject();
            JSONArray items = new JSONArray();
            items.add(new JSONObject());
            q.put("items", items);
            JSONObject item = execQueryItem(q, 0);
            assertQueryMiss(item, "请传src_id或ma_con_no");
        } else if ("QUERY_SRCIDS_PLUS_NO".equals(name)) {
            String srcA = newId();
            String noA = "LBDJ-QA-" + now();
            String srcB = newId();
            String noB = "LBDJ-QB-" + now();
            execBindId(oneContract(srcA, "", noA, "0"));
            execBindId(oneContract(srcB, "", noB, "0"));
            JSONObject q = new JSONObject();
            JSONArray ids = new JSONArray();
            ids.add(srcA);
            q.put("src_ids", ids);
            q.put("ma_con_no", noB);
            JSONObject r = execQuery(q, "200");
            if (r.getIntValue("total") != 2 || r.getIntValue("foundCount") != 2
                    || r.getIntValue("syncOkCount") != 2) {
                throw new Exception("src_ids+ma_con_no 计数不符 " + r.toJSONString());
            }
        } else if ("QUERY_OVERSIZE".equals(name)) {
            JSONObject q = new JSONObject();
            JSONArray ids = new JSONArray();
            for (int i = 0; i < 51; i++) {
                ids.add("OVER-" + i);
            }
            q.put("src_ids", ids);
            execQuery(q, "-1");
        } else if ("QUERY_ENTRY".equals(name)) {
            Map<String, Object> blankArgs = new HashMap<String, Object>();
            blankArgs.put("data", "   ");
            OpenApiClient blankClient = new OpenApiClient(API_SERVER, ACCESS_KEY, SECRET,
                    "HmacSHA256", 15000, 180000);
            String blankRaw = blankClient.exec(QUERY_API, blankArgs, String.class);
            System.out.println(blankRaw);
            JSONObject blankRes = JSONObject.parseObject(blankRaw, Feature.DisableSpecialKeyDetect);
            String blankCode = nvl(blankRes.getString("code"));
            String blankErr = nvl(blankRes.getString("errorCode"));
            if (!"-1".equals(blankCode) && !"400".equals(blankErr)) {
                throw new Exception("期望空 data 被拒绝，实际=" + blankRaw);
            }
            execQueryRaw("1", "-1");
            execQueryRaw("not-json{", "-1");
            JSONObject emptyArr = new JSONObject();
            emptyArr.put("src_ids", new JSONArray());
            execQuery(emptyArr, "-1");
            Map<String, Object> badSig = new HashMap<String, Object>();
            JSONObject miss = new JSONObject();
            miss.put("src_id", "x");
            badSig.put("data", miss);
            OpenApiClient badSecret = new OpenApiClient(API_SERVER, ACCESS_KEY, "wrong-secret-xxxxx",
                    "HmacSHA256", 15000, 180000);
            String rawSig = badSecret.exec(QUERY_API, badSig, String.class);
            System.out.println(rawSig);
            JSONObject sigRes = JSONObject.parseObject(rawSig, Feature.DisableSpecialKeyDetect);
            String sigMsg = nvl(sigRes.getString("msg")) + nvl(sigRes.getString("message"));
            if (!"-1".equals(sigRes.getString("code")) && !"401".equals(sigRes.getString("errorCode"))
                    && sigMsg.indexOf("签名") < 0) {
                throw new Exception("期望查询签名失败，实际=" + rawSig);
            }
            OpenApiClient badKey = new OpenApiClient(API_SERVER, "NOTLBDJ", SECRET,
                    "HmacSHA256", 15000, 180000);
            String rawKey = badKey.exec(QUERY_API, badSig, String.class);
            System.out.println(rawKey);
            JSONObject keyRes = JSONObject.parseObject(rawKey, Feature.DisableSpecialKeyDetect);
            String keyMsg = nvl(keyRes.getString("msg")) + nvl(keyRes.getString("message"));
            if (!"-1".equals(keyRes.getString("code")) && !"401".equals(keyRes.getString("errorCode"))
                    && keyMsg.indexOf("非法") < 0 && keyMsg.indexOf("签名") < 0) {
                throw new Exception("期望查询非法调用者，实际=" + rawKey);
            }
        } else if ("QUERY_AFTER_CHANGE".equals(name)) {
            String no = "LBDJ-QCHG-" + now();
            String src0 = newId();
            String src1 = newId();
            execBindId(oneContract(src0, "", no, "0"));
            execBindId(oneContract(src1, "", no, "1"));
            JSONObject q0 = new JSONObject();
            q0.put("src_id", src0);
            assertEq("原单.apply_type", "0", execQueryItem(q0, 0).getString("apply_type"));
            JSONObject q1 = new JSONObject();
            q1.put("src_id", src1);
            JSONObject chg = execQueryItem(q1, 0);
            assertTrue("变更.found", chg.get("found"));
            assertEq("变更.apply_type", "1", chg.getString("apply_type"));
            assertTrue("变更.syncOk", chg.get("syncOk"));
            String no3 = "LBDJ-QCHG3-" + now();
            String src3a = newId();
            String src3b = newId();
            execBindId(oneContract(src3a, "", no3, "0"));
            execBindId(oneContract(src3b, "", no3, "3"));
            JSONObject q3 = new JSONObject();
            q3.put("src_id", src3b);
            assertEq("补充.apply_type", "3", execQueryItem(q3, 0).getString("apply_type"));
        } else if ("QUERY_AFTER_TERM".equals(name)) {
            String no = "LBDJ-QTERM-" + now();
            String src0 = newId();
            String srcTerm = newId();
            execBindId(oneContract(src0, "", no, "0"));
            exec(oneContract(srcTerm, "", no, "2"), "200");
            JSONObject q0 = new JSONObject();
            q0.put("src_id", src0);
            JSONObject after = execQueryItem(q0, 0);
            assertTrue("终止后.found", after.get("found"));
            assertEq("终止后.apply_type", "2", after.getString("apply_type"));
            assertTrue("终止后.attachOk", after.get("attachOk"));
            assertTrue("终止后.syncOk", after.get("syncOk"));
            JSONObject qTerm = new JSONObject();
            qTerm.put("src_id", srcTerm);
            assertQueryMiss(execQueryItem(qTerm, 0), "未同步");
        } else if ("QUERY_ATTACH_FAIL".equals(name)) {
            String srcId = newId();
            String no = "LBDJ-QATT-" + now();
            JSONObject c = oneContract(srcId, "", no, "0");
            JSONArray files = new JSONArray();
            JSONObject f = new JSONObject();
            f.put("fileName", "empty-attach.txt");
            files.add(f);
            c.put("archives_files", files);
            JSONObject r = exec(c, "206");
            JSONObject q = new JSONObject();
            q.put("src_id", srcId);
            JSONObject item = execQueryItem(q, 0);
            assertTrue("附件失败.found", item.get("found"));
            assertFalse("附件失败.attachOk", item.get("attachOk"));
            assertFalse("附件失败.syncOk", item.get("syncOk"));
            if (nvl(item.getString("message")).indexOf("附件未齐") < 0) {
                throw new Exception("期望附件未齐 实际=" + item.getString("message"));
            }
            String bindId = r.getJSONArray("data").getJSONObject(0).getString("bindId");
            assertEq("附件失败.bindId", bindId, item.getString("bindId"));
        } else if ("QUERY_NO_ARCHIVE".equals(name)) {
            String srcId = newId();
            String no = "LBDJ-QNA-" + now();
            JSONObject c = oneContract(srcId, "", no, "0");
            c.remove("archives_files");
            exec(c, "200");
            JSONObject q = new JSONObject();
            q.put("src_id", srcId);
            JSONObject item = execQueryItem(q, 0);
            assertTrue("无存档.found", item.get("found"));
            assertFalse("无存档.attachOk", item.get("attachOk"));
            assertFalse("无存档.syncOk", item.get("syncOk"));
        } else if ("QUERY_IDEMPOTENT".equals(name)) {
            String srcId = newId();
            String no = "LBDJ-QIDEM-" + now();
            JSONObject first = oneContract(srcId, "", no, "0");
            exec(first, "200");
            exec(oneContract(srcId, "", no, "0"), "200");
            JSONObject q = new JSONObject();
            q.put("src_id", srcId);
            JSONObject a = execQueryItem(q, 0);
            JSONObject b = execQueryItem(q, 0);
            assertTrue("幂等查询.syncOk", a.get("syncOk"));
            assertEq("两次bindId", a.getString("bindId"), b.getString("bindId"));
            assertEq("两次spdh", a.getString("spdh"), b.getString("spdh"));
        } else if ("QUERY_ALIASES".equals(name)) {
            String srcId = newId();
            String no = "LBDJ-QALS-" + now();
            execBindId(oneContract(srcId, "", no, "0"));
            JSONObject conNo = new JSONObject();
            conNo.put("conNo", no);
            assertEq("conNo.src_id", srcId, execQueryItem(conNo, 0).getString("src_id"));
            JSONObject cnNo = new JSONObject();
            cnNo.put("合同编号", no);
            assertEq("合同编号.src_id", srcId, execQueryItem(cnNo, 0).getString("src_id"));
            JSONObject maUpper = new JSONObject();
            maUpper.put("MA_CON_NO", no);
            assertEq("MA_CON_NO.src_id", srcId, execQueryItem(maUpper, 0).getString("src_id"));
            JSONObject camelBoth = new JSONObject();
            camelBoth.put("srcId", srcId);
            camelBoth.put("ma_con_no", no);
            assertTrue("srcId+ma_con_no.syncOk", execQueryItem(camelBoth, 0).get("syncOk"));
            JSONArray rawObjs = new JSONArray();
            JSONObject objItem = new JSONObject();
            objItem.put("src_id", srcId);
            rawObjs.add(objItem);
            assertTrue("raw对象数组.found", execQueryItem(rawObjs, 0).get("found"));
        } else if ("QUERY_MIXED_SKIP".equals(name)) {
            String srcId = newId();
            execBindId(oneContract(srcId, "", "LBDJ-QMIX-" + now(), "0"));
            JSONObject q = new JSONObject();
            JSONArray ids = new JSONArray();
            ids.add("");
            ids.add("   ");
            ids.add(srcId);
            JSONObject obj = new JSONObject();
            obj.put("src_id", srcId);
            ids.add(obj);
            q.put("src_ids", ids);
            JSONObject r = execQuery(q, "200");
            if (r.getIntValue("total") != 2 || r.getIntValue("foundCount") != 2
                    || r.getIntValue("syncOkCount") != 2) {
                throw new Exception("空串应跳过且对象+字符串各一条 " + r.toJSONString());
            }
        } else if ("QUERY_MA_NOS_PLUS_SRC".equals(name)) {
            String srcA = newId();
            String noA = "LBDJ-QMA-" + now();
            String srcB = newId();
            String noB = "LBDJ-QMB-" + now();
            execBindId(oneContract(srcA, "", noA, "0"));
            execBindId(oneContract(srcB, "", noB, "0"));
            JSONObject q = new JSONObject();
            JSONArray nos = new JSONArray();
            nos.add(noA);
            q.put("ma_con_nos", nos);
            q.put("src_id", srcB);
            JSONObject r = execQuery(q, "200");
            if (r.getIntValue("total") != 2 || r.getIntValue("foundCount") != 2
                    || r.getIntValue("syncOkCount") != 2) {
                throw new Exception("ma_con_nos+src_id 计数不符 " + r.toJSONString());
            }
        } else if ("QUERY_BY_NO_LATEST".equals(name)) {
            String no = "LBDJ-QLATEST-" + now();
            String src0 = newId();
            String src1 = newId();
            String bind0 = execBindId(oneContract(src0, "", no, "0"));
            String bind1 = execBindId(oneContract(src1, "", no, "1"));
            JSONObject byNo = new JSONObject();
            byNo.put("ma_con_no", no);
            JSONObject latest = execQueryItem(byNo, 0);
            assertEq("合同号最新.src_id", src1, latest.getString("src_id"));
            assertEq("合同号最新.apply_type", "1", latest.getString("apply_type"));
            assertEq("合同号最新.bindId", bind1, latest.getString("bindId"));
            JSONObject q0 = new JSONObject();
            q0.put("src_id", src0);
            JSONObject old = execQueryItem(q0, 0);
            assertEq("原单仍在.bindId", bind0, old.getString("bindId"));
            assertEq("原单仍在.apply_type", "0", old.getString("apply_type"));
        } else if ("QUERY_BY_NO_AFTER_TERM".equals(name)) {
            String no = "LBDJ-QNOTERM-" + now();
            String src0 = newId();
            execBindId(oneContract(src0, "", no, "0"));
            exec(oneContract(newId(), "", no, "2"), "200");
            JSONObject byNo = new JSONObject();
            byNo.put("ma_con_no", no);
            JSONObject item = execQueryItem(byNo, 0);
            assertEq("终止后按号.src_id", src0, item.getString("src_id"));
            assertEq("终止后按号.apply_type", "2", item.getString("apply_type"));
            assertTrue("终止后按号.syncOk", item.get("syncOk"));
        } else if ("QUERY_CHANGE_NEW_NO".equals(name)) {
            String noOld = "LBDJ-QOLD-" + now();
            String noNew = "LBDJ-QNEW-" + now();
            String srcOld = newId();
            String srcNew = newId();
            execBindId(oneContract(srcOld, "", noOld, "0"));
            execBindId(oneContract(srcNew, "", noNew, "1"));
            JSONObject qOld = new JSONObject();
            qOld.put("src_id", srcOld);
            assertEq("换号原单.apply_type", "0", execQueryItem(qOld, 0).getString("apply_type"));
            JSONObject qNew = new JSONObject();
            qNew.put("ma_con_no", noNew);
            JSONObject neu = execQueryItem(qNew, 0);
            assertEq("换号新单.src_id", srcNew, neu.getString("src_id"));
            assertEq("换号新单.apply_type", "1", neu.getString("apply_type"));
            JSONObject qOldNo = new JSONObject();
            qOldNo.put("ma_con_no", noOld);
            assertEq("换号旧号仍指向原单", srcOld, execQueryItem(qOldNo, 0).getString("src_id"));
        } else if ("QUERY_CHANGE_PARENT".equals(name)) {
            String parentId = newId();
            String childId = newId();
            String no = "LBDJ-QPAR-" + now();
            execBindId(oneContract(parentId, "", no, "0"));
            execBindId(oneContract(childId, parentId, no + "-01", "1"));
            JSONObject qp = new JSONObject();
            qp.put("src_id", parentId);
            JSONObject parent = execQueryItem(qp, 0);
            assertEq("父单.apply_type", "0", parent.getString("apply_type"));
            assertTrue("父单.syncOk", parent.get("syncOk"));
            JSONObject qc = new JSONObject();
            qc.put("src_id", childId);
            JSONObject child = execQueryItem(qc, 0);
            assertEq("子单.apply_type", "1", child.getString("apply_type"));
            assertTrue("子单.syncOk", child.get("syncOk"));
        } else if ("QUERY_TERM_NO_ARCHIVE".equals(name)) {
            String srcId = newId();
            String no = "LBDJ-QTNA-" + now();
            JSONObject c = oneContract(srcId, "", no, "0");
            c.remove("archives_files");
            exec(c, "200");
            JSONObject before = new JSONObject();
            before.put("src_id", srcId);
            JSONObject missFile = execQueryItem(before, 0);
            assertFalse("终止前无存档.attachOk", missFile.get("attachOk"));
            exec(oneContract(newId(), "", no, "2"), "200");
            JSONObject after = execQueryItem(before, 0);
            assertEq("无存档终止.apply_type", "2", after.getString("apply_type"));
            assertTrue("无存档终止.attachOk", after.get("attachOk"));
            assertTrue("无存档终止.syncOk", after.get("syncOk"));
            if (nvl(after.getString("message")).indexOf("同步成功") < 0) {
                throw new Exception("终止单不要求存档附件，期望同步成功 实际=" + after.getString("message"));
            }
        } else if ("QUERY_TERM_IDEM".equals(name)) {
            String srcId = newId();
            String no = "LBDJ-QTID-" + now();
            execBindId(oneContract(srcId, "", no, "0"));
            exec(oneContract(newId(), "", no, "2"), "200");
            exec(oneContract(newId(), "", no, "2"), "200");
            JSONObject q = new JSONObject();
            q.put("src_id", srcId);
            JSONObject item = execQueryItem(q, 0);
            assertEq("终止幂等.apply_type", "2", item.getString("apply_type"));
            assertTrue("终止幂等.syncOk", item.get("syncOk"));
        } else if ("QUERY_CHANGE_AFTER_TERM".equals(name)) {
            String src0 = newId();
            String srcChg = newId();
            String no = "LBDJ-QCAT-" + now();
            execBindId(oneContract(src0, "", no, "0"));
            exec(oneContract(newId(), "", no, "2"), "200");
            exec(oneContract(srcChg, "", no, "1"), "-1");
            JSONObject q0 = new JSONObject();
            q0.put("src_id", src0);
            assertEq("终止后变更原单.apply_type", "2", execQueryItem(q0, 0).getString("apply_type"));
            JSONObject qChg = new JSONObject();
            qChg.put("src_id", srcChg);
            assertQueryMiss(execQueryItem(qChg, 0), "未同步");
        } else if ("QUERY_IGNORE_TYPE".equals(name)) {
            String srcId = newId();
            String no = "LBDJ-QIGN-" + now();
            exec(oneContract(srcId, "", no, "0"), "200");
            JSONObject r = exec(oneContract(srcId, "", no, "1"), "200");
            assertApply(r, 0, "0");
            JSONObject q = new JSONObject();
            q.put("src_id", srcId);
            JSONObject item = execQueryItem(q, 0);
            assertEq("幂等忽略类型.apply_type", "0", item.getString("apply_type"));
            assertTrue("幂等忽略类型.syncOk", item.get("syncOk"));
        } else if ("QUERY_BATCH_SYNC".equals(name)) {
            String srcA = newId();
            String srcB = newId();
            JSONArray batch = new JSONArray();
            batch.add(oneContract(srcA, "", "LBDJ-QBS-A-" + now(), "0"));
            batch.add(oneContract(srcB, "", "LBDJ-QBS-B-" + now(), "0"));
            exec(batch, "200");
            JSONObject q = new JSONObject();
            JSONArray ids = new JSONArray();
            ids.add(srcA);
            ids.add(srcB);
            q.put("src_ids", ids);
            JSONObject r = execQuery(q, "200");
            if (r.getIntValue("total") != 2 || r.getIntValue("foundCount") != 2
                    || r.getIntValue("syncOkCount") != 2) {
                throw new Exception("批量同步后再查计数不符 " + r.toJSONString());
            }
        } else if ("QUERY_PROCESS_OPEN".equals(name)) {
            String srcId = newId();
            String no = "LBDJ-QOPEN-" + now();
            String bindId = execBindId(oneContract(srcId, "", no, "0"));
            updateApvSt(bindId, "审批中");
            try {
                JSONObject q = new JSONObject();
                q.put("src_id", srcId);
                JSONObject item = execQueryItem(q, 0);
                assertTrue("流程未完成.found", item.get("found"));
                assertTrue("流程未完成.attachOk", item.get("attachOk"));
                assertFalse("流程未完成.syncOk", item.get("syncOk"));
                if (nvl(item.getString("message")).indexOf("流程未完成") < 0) {
                    throw new Exception("期望流程未完成 实际=" + item.getString("message"));
                }
            } finally {
                updateApvSt(bindId, "审批完成");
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
     * 指定 src_id 但缺合同号的一条，用于重试场景。
     */
    private static JSONObject missingNoContract(String srcId) {
        JSONObject bad = oneContract(srcId, "", "", "0");
        bad.remove("ma_con_no");
        return bad;
    }

    /**
     * 签署方缺 CUST_NM 的一条，用于重试场景。
     */
    private static JSONObject missingSignerContract(String srcId, String maConNo) {
        JSONObject c = oneContract(srcId, "", maConNo, "0");
        JSONArray signers = new JSONArray();
        JSONObject s = new JSONObject();
        s.put("cust_code", "91110000TEST00001X");
        signers.add(s);
        c.put("signers", signers);
        return c;
    }

    /**
     * 缺 fileUrl/fileStream 的坏附件，用于模拟附件失败与后续补传。
     */
    private static JSONArray badArchivesFiles() {
        JSONArray files = new JSONArray();
        JSONObject f = new JSONObject();
        f.put("fileName", "empty-attach.txt");
        files.add(f);
        return files;
    }

    /**
     * 取返回 data[index]。
     */
    private static JSONObject itemAt(JSONObject r, int index) throws Exception {
        JSONArray data = r.getJSONArray("data");
        if (data == null || data.size() <= index || !(data.get(index) instanceof JSONObject)) {
            throw new Exception("返回 data 缺少下标 " + index + " " + r.toJSONString());
        }
        return data.getJSONObject(index);
    }

    /**
     * 断言批次汇总字段。
     */
    private static void assertBatchSummary(JSONObject r, String batchId, int total, int successCount,
                                           int failCount, int attachFailCount) throws Exception {
        if (batchId != null) {
            assertEq("batchId", batchId, r.getString("batchId"));
        }
        assertEq("total", String.valueOf(total), String.valueOf(r.getIntValue("total")));
        assertEq("successCount", String.valueOf(successCount), String.valueOf(r.getIntValue("successCount")));
        assertEq("failCount", String.valueOf(failCount), String.valueOf(r.getIntValue("failCount")));
        assertEq("attachFailCount", String.valueOf(attachFailCount),
                String.valueOf(r.getIntValue("attachFailCount")));
    }

    /**
     * 断言单条成功明细：success=true、附件齐、src_id/apply_type 匹配、bindId 非空。
     */
    private static void assertSuccessItem(JSONObject item, String srcId, String applyType) throws Exception {
        assertTrue("item.success", item.get("success"));
        assertTrue("item.attachOk", item.get("attachOk"));
        assertEq("item.src_id", srcId, item.getString("src_id"));
        assertEq("item.apply_type", applyType, item.getString("apply_type"));
        if (nvl(item.getString("bindId")).length() == 0) {
            throw new Exception("成功明细 bindId 为空 " + item.toJSONString());
        }
    }

    /**
     * 断言单条失败明细：success=false、src_id 匹配、message 含关键字。
     */
    private static void assertFailItem(JSONObject item, String srcId, String msgPart) throws Exception {
        assertFalse("item.success", item.get("success"));
        assertEq("item.src_id", srcId, item.getString("src_id"));
        assertMsgItem(item, msgPart);
    }

    /**
     * 断言明细 message 含关键字。
     */
    private static void assertMsgItem(JSONObject item, String part) throws Exception {
        String msg = nvl(item.getString("message"));
        if (msg.indexOf(part) < 0) {
            throw new Exception("明细期望 message 含【" + part + "】实际=" + item.toJSONString());
        }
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
        c.put("prj_nm_lvl3", KNOWN_PRJ_CODE);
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
        c.put("项目名称（三级）", KNOWN_PRJ_CODE);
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
     * 断言主表到期日为 yyyy-MM-dd。
     */
    private static void assertExpDt(String bindId, String expectYmd) throws Exception {
        Connection conn = openDb();
        PreparedStatement ps = null;
        ResultSet rs = null;
        try {
            ps = conn.prepareStatement(
                    "select to_char(EXP_DT,'yyyy-MM-dd') EXP_YMD from BO_EU_TJHTGLP_SPD where BINDID=?");
            ps.setString(1, bindId);
            rs = ps.executeQuery();
            if (!rs.next()) {
                throw new Exception("主表无 BINDID=" + bindId);
            }
            assertEq("EXP_DT", expectYmd, rs.getString("EXP_YMD"));
            System.out.println("EXP bindId=" + bindId + " exp_dt=" + nvl(rs.getString("EXP_YMD")).trim());
        } finally {
            closeDb(rs, ps, conn);
        }
    }

    /**
     * 改主表审批状态，用于模拟流程未完成后再查。测完须还原。
     */
    /**
     * 按 src_id 统计 LBDJ 合同主表行数。
     */
    private static int dbCountMainBySrcId(String srcId) throws Exception {
        Connection conn = openDb();
        PreparedStatement ps = null;
        ResultSet rs = null;
        try {
            ps = conn.prepareStatement(
                    "select count(1) CNT from BO_EU_TJHTGLP_SPD where SYSTEM='LBDJ' and SRC_ID=?");
            ps.setString(1, srcId);
            rs = ps.executeQuery();
            rs.next();
            return rs.getInt("CNT");
        } finally {
            closeDb(rs, ps, conn);
        }
    }

    /**
     * 按 bindId 统计履约方子表行数。
     */
    private static int dbCountChildByBindId(String bindId) throws Exception {
        Connection conn = openDb();
        PreparedStatement ps = null;
        ResultSet rs = null;
        try {
            ps = conn.prepareStatement("select count(1) CNT from BO_EU_TJHTGLS_QSF where BINDID=?");
            ps.setString(1, bindId);
            rs = ps.executeQuery();
            rs.next();
            return rs.getInt("CNT");
        } finally {
            closeDb(rs, ps, conn);
        }
    }

    /**
     * 读主表 ARCHIVES_FILE 存档文件字段。
     */
    private static String dbArchivesByBindId(String bindId) throws Exception {
        Connection conn = openDb();
        PreparedStatement ps = null;
        ResultSet rs = null;
        try {
            ps = conn.prepareStatement("select ARCHIVES_FILE from BO_EU_TJHTGLP_SPD where BINDID=?");
            ps.setString(1, bindId);
            rs = ps.executeQuery();
            if (!rs.next()) {
                throw new Exception("主表无 BINDID=" + bindId);
            }
            return nvl(rs.getString("ARCHIVES_FILE"));
        } finally {
            closeDb(rs, ps, conn);
        }
    }

    /**
     * 改主表审批状态，用于模拟流程未完成后再查。测完须还原。
     */
    private static void updateApvSt(String bindId, String apvSt) throws Exception {
        Connection conn = openDb();
        PreparedStatement ps = null;
        try {
            ps = conn.prepareStatement("update BO_EU_TJHTGLP_SPD set APV_ST=? where BINDID=?");
            ps.setString(1, apvSt);
            ps.setString(2, bindId);
            int n = ps.executeUpdate();
            if (n < 1) {
                throw new Exception("更新 APV_ST 失败 BINDID=" + bindId);
            }
        } finally {
            closeDb(null, ps, conn);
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
     * 断言值为 true（兼容 Boolean 与字符串）。
     */
    private static void assertTrue(String field, Object actual) throws Exception {
        if (!Boolean.TRUE.equals(actual) && !"true".equals(String.valueOf(actual))) {
            throw new Exception(field + " 期望 true 实际=" + actual);
        }
    }

    /**
     * 断言值为 false（兼容 Boolean 与字符串）。
     */
    private static void assertFalse(String field, Object actual) throws Exception {
        if (Boolean.TRUE.equals(actual) || "true".equals(String.valueOf(actual))) {
            throw new Exception(field + " 期望 false 实际=" + actual);
        }
    }

    /**
     * 断言查询命中且同步成功。
     */
    private static void assertQueryOk(JSONObject item, String srcId, String no, String applyType, String bindId)
            throws Exception {
        assertTrue("found", item.get("found"));
        assertTrue("syncOk", item.get("syncOk"));
        assertTrue("attachOk", item.get("attachOk"));
        assertTrue("processEnded", item.get("processEnded"));
        assertEq("src_id", srcId, item.getString("src_id"));
        assertEq("ma_con_no", no, item.getString("ma_con_no"));
        assertEq("bindId", bindId, item.getString("bindId"));
        assertEq("apply_type", applyType, item.getString("apply_type"));
        assertEq("apv_st", "审批完成", item.getString("apv_st"));
        assertEq("message", "同步成功", item.getString("message"));
        if (nvl(item.getString("spdh")).length() == 0) {
            throw new Exception("spdh 为空");
        }
    }

    /**
     * 断言未找到，message 含期望片段。
     */
    private static void assertQueryMiss(JSONObject item, String msgPart) throws Exception {
        assertFalse("found", item.get("found"));
        assertFalse("syncOk", item.get("syncOk"));
        if (nvl(item.getString("message")).indexOf(msgPart) < 0) {
            throw new Exception("期望 message 含【" + msgPart + "】实际=" + item.getString("message"));
        }
    }

    /**
     * 调 queryContract 并取出 data[index]。
     */
    private static JSONObject execQueryItem(Object data, int index) throws Exception {
        JSONObject r = execQuery(data, "200");
        JSONArray arr = r.getJSONArray("data");
        if (arr == null || arr.size() <= index || !(arr.get(index) instanceof JSONObject)) {
            throw new Exception("查询返回缺少 data[" + index + "] " + r.toJSONString());
        }
        return arr.getJSONObject(index);
    }

    /**
     * 调 queryContract 并校验顶层 code。
     */
    private static JSONObject execQuery(Object data, String expectCode) throws Exception {
        Map<String, Object> args = new HashMap<String, Object>();
        args.put("data", data);
        OpenApiClient client = new OpenApiClient(API_SERVER, ACCESS_KEY, SECRET, "HmacSHA256", 15000, 180000);
        System.out.println("api=" + QUERY_API + " expect=" + expectCode);
        String raw = client.exec(QUERY_API, args, String.class);
        JSONObject result = JSONObject.parseObject(raw, Feature.DisableSpecialKeyDetect);
        System.out.println(result.toJSONString());
        if (!expectCode.equals(result.getString("code"))) {
            throw new Exception("期望 code=" + expectCode + " 实际=" + result.getString("code")
                    + " " + result.getString("message"));
        }
        return result;
    }

    /**
     * 用原始字符串作为 data 调 queryContract（空串、非 JSON）。
     */
    private static JSONObject execQueryRaw(String data, String expectCode) throws Exception {
        Map<String, Object> args = new HashMap<String, Object>();
        args.put("data", data);
        OpenApiClient client = new OpenApiClient(API_SERVER, ACCESS_KEY, SECRET, "HmacSHA256", 15000, 180000);
        System.out.println("api=" + QUERY_API + " rawData expect=" + expectCode);
        String raw = client.exec(QUERY_API, args, String.class);
        JSONObject result = JSONObject.parseObject(raw, Feature.DisableSpecialKeyDetect);
        System.out.println(result.toJSONString());
        if (!expectCode.equals(result.getString("code"))) {
            throw new Exception("期望 code=" + expectCode + " 实际=" + result.getString("code")
                    + " " + result.getString("message"));
        }
        return result;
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
