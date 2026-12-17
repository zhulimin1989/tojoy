package com.awspaas.user.apps.tjhtgl.webservice;

import com.actionsoft.bpms.api.OpenApiClient;
import com.alibaba.fastjson.JSONArray;
import com.alibaba.fastjson.JSONObject;
import com.alibaba.fastjson.parser.Feature;

import java.nio.charset.StandardCharsets;
import java.util.Base64;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

/**
 * 本地联调 SyncContractToBpmApi.syncContract。
 * 需在连接中心按<老板对接>同样发布 Java 注解，access_key 可用 LBDJ。
 * 改 CASE：NEW_ONE / BATCH / MISS_NO / MISS_SRC / CHANGE / TERMINATE / IDEMPOTENT / PARTIAL
 */
public class TestContract {

    private static final String CASE = "NEW_ONE";
    private static final String API_SERVER = "http://localhost:8088/portal/api";
    // 老板管家
    private static final String ACCESS_KEY = "LTGJ";
    private static final String SECRET = "xR07DhKH9sP2k7aGz8mQ5wE1rT6yU";
    private static final String API = "SyncContractToBpmApi.syncContract";

    /**
     * 按 CASE 调用 syncContract。
     * 主要逻辑：NEW_ONE 单条新建；BATCH 带 batchId 两条；MISS_NO/PARTIAL 覆盖 206；
     * MISS_SRC 缺主键；CHANGE 先新建再变更；TERMINATE 先新建再终止原单；IDEMPOTENT 同 src_id 推两次。
     */
    public static void main(String[] args) throws Exception {
        String name = CASE;
        if ("NEW_ONE".equals(name)) {
            exec(oneContract(newId(), "", "LBDJ-TEST-" + System.currentTimeMillis(), "0"), "200");
        } else if ("BATCH".equals(name)) {
            JSONObject root = new JSONObject();
            root.put("batchId", "BATCH-" + System.currentTimeMillis());
            JSONArray list = new JSONArray();
            list.add(oneContract(newId(), "", "LBDJ-BATCH-A-" + System.currentTimeMillis(), "0"));
            list.add(oneContract(newId(), "", "LBDJ-BATCH-B-" + System.currentTimeMillis(), "0"));
            root.put("contracts", list);
            exec(root, "200");
        } else if ("MISS_NO".equals(name)) {
            JSONObject bad = oneContract(newId(), "", "", "0");
            bad.remove("ma_con_no");
            JSONObject root = new JSONObject();
            JSONArray list = new JSONArray();
            list.add(oneContract(newId(), "", "LBDJ-OK-" + System.currentTimeMillis(), "0"));
            list.add(bad);
            root.put("contracts", list);
            exec(root, "206");
        } else if ("MISS_SRC".equals(name)) {
            JSONObject bad = oneContract("", "", "LBDJ-NOSRC-" + System.currentTimeMillis(), "0");
            bad.remove("src_id");
            exec(bad, "-1");
        } else if ("CHANGE".equals(name)) {
            String parentId = newId();
            String no = "LBDJ-CHG-" + System.currentTimeMillis();
            exec(oneContract(parentId, "", no, "0"), "200");
            exec(oneContract(newId(), parentId, no + "-01", "1"), "200");
        } else if ("TERMINATE".equals(name)) {
            String parentId = newId();
            String no = "LBDJ-TERM-" + System.currentTimeMillis();
            exec(oneContract(parentId, "", no, "0"), "200");
            exec(oneContract(newId(), parentId, no, "2"), "200");
        } else if ("IDEMPOTENT".equals(name)) {
            String srcId = newId();
            String no = "LBDJ-IDEM-" + System.currentTimeMillis();
            exec(oneContract(srcId, "", no, "0"), "200");
            exec(oneContract(srcId, "", no, "0"), "200");
        } else if ("PARTIAL".equals(name)) {
            JSONObject root = new JSONObject();
            root.put("batchId", "PARTIAL-" + System.currentTimeMillis());
            JSONArray list = new JSONArray();
            list.add(oneContract(newId(), "", "LBDJ-P-OK-" + System.currentTimeMillis(), "0"));
            JSONObject bad = oneContract(newId(), "", "", "0");
            bad.remove("ma_con_no");
            list.add(bad);
            root.put("contracts", list);
            exec(root, "206");
        } else {
            throw new IllegalArgumentException("未知 CASE=" + name);
        }
    }

    /**
     * 生成测试用 src_id（UUID）。
     */
    private static String newId() {
        return UUID.randomUUID().toString();
    }

    /**
     * 拼一条最小可落库的合同 JSON。
     * 主要逻辑：带 src_id/合同号/申请类型、甲乙签署方、一份盖章附件 Base64；
     * src_id 或 src_parent_id 为空则不放该键，用于测缺字段。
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
        c.put("apply_type", applyType);
        c.put("con_nm", "老板对接测试合同" + maConNo);
        c.put("eff_dt", "2026-01-01");
        c.put("exp_dt", "2027-12-31");
        c.put("sign_dt", "2026-01-01");
        c.put("prj_nm_lvl1", "数科集团");
        c.put("prj_nm_lvl2", "企座老板对接");
        JSONArray signers = new JSONArray();
        JSONObject a = new JSONObject();
        a.put("cust_nm", "北京企座数字科技集团有限公司");
        a.put("cust_code", "91110105335497258Y");
        a.put("role", "收款方");
        signers.add(a);
        JSONObject b = new JSONObject();
        b.put("cust_nm", "测试代理商有限公司");
        b.put("cust_code", "91110000TEST00001X");
        b.put("role", "付款方");
        signers.add(b);
        c.put("signers", signers);
        JSONArray files = new JSONArray();
        JSONObject f = new JSONObject();
        f.put("fileName", "lbdj-seal.txt");
        f.put("fileStream", Base64.getEncoder().encodeToString(
                "lbdj-archives".getBytes(StandardCharsets.UTF_8)));
        files.add(f);
        c.put("archives_files", files);
        return c;
    }

    /**
     * 用 OpenApiClient 调接口并校验返回 code。
     * 主要逻辑：data 放进签名参数，超时 180 秒，code 不符则抛错。
     */
    private static void exec(JSONObject data, String expectCode) throws Exception {
        Map<String, Object> args = new HashMap<String, Object>();
        args.put("data", data);
        OpenApiClient client = new OpenApiClient(API_SERVER, ACCESS_KEY, SECRET, "HmacSHA256", 15000, 180000);
        System.out.println("api=" + API);
        System.out.println("args=" + JSONObject.toJSONString(args));
        String r = client.exec(API, args, String.class);
        JSONObject result = JSONObject.parseObject(r, Feature.DisableSpecialKeyDetect);
        System.out.println(result.toJSONString());
        if (!expectCode.equals(result.getString("code"))) {
            throw new Exception("期望 code=" + expectCode + " 实际=" + result.getString("code")
                    + " " + result.getString("message"));
        }
    }
}
