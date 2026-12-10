package com.awspaas.user.apps.tjapmgt.webservice;

import java.io.File;
import java.io.FileInputStream;
import java.util.Base64;
import java.util.HashMap;
import java.util.Map;
import com.actionsoft.bpms.api.OpenApiClient;
import com.alibaba.fastjson.JSONObject;
import com.alibaba.fastjson.parser.Feature;

public class Test {

    public static void main(String[] args) {
        try {
            // TODO Auto-generated method stub
            String apiServer = "http://bpm.tjos.com:8088/portal/api";
            String apiMethod = "BpmSyncApi.queryHTInfo";
            String accessKey = "LTGJ";
            String secret = "xR07DhKH9sP2k7aGz8mQ5wE1rT6yU";

            Map<String, Object> argss = new HashMap<>();
//			argss.put("code", "000");
            argss.put("jbr", "wangxiaohong04");
            argss.put("skdw", "9133012269170855X9");
//			argss.put("fkdw", "91110107MADEUP6C19");
//			argss.put("startTime", "1970-01-01 00:00:00");
//			argss.put("stopTime", "2026-06-09 11:01:00");
            argss.put("pageIndex", "1");
            argss.put("pageSize","100" );
            argss.put("system", "YXJD");

//			JSONObject data=new JSONObject();
//			data.put("jbr", "niechaomei");
//			data.put("jsfs", "网银支付");
//			data.put("ywx", "财务管理中心");
//			data.put("yskm", "LC28");
////			data.put("contract_apply_id", "3e3d50e5-5f9e-416e-99aa-33cc94acc05c");
////			data.put("apv_bindid", "f9386495-91d6-4086-86f5-c0437e18d6a1");
////			data.put("payee", "000");
////			data.put("collection_account", "000");
//			data.put("contract_apply_id", "68cfa290-f49e-48bb-a9a5-42888aef1add");
//			data.put("apv_bindid", "28f3db2e-698e-4167-a614-cf85b30100fb");
//			data.put("payee", "911101088020176135");
//			data.put("collection_account", "866381719710001");
//			data.put("payment_unit", "91110000560418843A");
//			data.put("payment_type", "1");
//			data.put("reimbursement_type", "1");
//			data.put("system", "LTGJ");
//			data.put("callbackNotifyUrl", "callbackNotifyUrl");
//			data.put("callbackMethod", "callbackMethod");
//			data.put("businessExtraParam", "businessExtraParam");
//
//			JSONArray fkbodys=new JSONArray();
//			JSONObject fkbody=new JSONObject();
//			fkbody.put("ywlx", "LC2801");
//			fkbody.put("xmmc", "XM180010001");
//			fkbody.put("yt", "YT-LC030101-12");
//			fkbody.put("detailed_amount", 10);
//			fkbodys.add(fkbody);
//
//			JSONArray cxbodys=new JSONArray();
//			JSONObject cxbody=new JSONObject();
//			cxbody.put("ywlx", "LC2801");
//			cxbody.put("xmmc", "XM180010001");
//			cxbody.put("hsbm", "01_010401");
//			cxbody.put("detailed_amount", 10);
//			cxbodys.add(cxbody);
//
//			data.put("fkbodys", fkbodys);
//			data.put("cxbodys", cxbodys);
//
//
//			 // ==============================================
//            // 附件 attachments 开始（传2个：PDF + Excel）
//            // ==============================================
//            JSONArray attachments = new JSONArray();
//
//            // 第一个附件：PDF
//            JSONObject file1 = new JSONObject();
//            file1.put("fileName", "BPM接口.xlsx");
//            file1.put("fileType", "xlsx");
//            file1.put("fileStream", fileToBase64("D:/00天九/00BPM项目/BPM接口.xlsx")); // 你本地文件路径
//            attachments.add(file1);
//
//            // 第二个附件：Excel
//            JSONObject file2 = new JSONObject();
//            file2.put("fileName", "考前冲刺串讲【计算+案例】.pdf");
//            file2.put("fileType", "pdf");
//            file2.put("fileStream", fileToBase64("D:/02.SELF/考前冲刺串讲【计算+案例】.pdf")); // 你本地文件路径
//            attachments.add(file2);
//
//            // 塞进 data
//            data.put("attachments", attachments);
//            System.out.println(data.toJSONString());
//			argss.put("data", data);

            OpenApiClient client = new OpenApiClient(apiServer, accessKey, secret);
            String r = client.exec(apiMethod, argss, String.class);
            JSONObject result=JSONObject.parseObject(r,Feature.DisableSpecialKeyDetect);
            System.out.println(result.toJSONString());
            if (!"200".equals(result.getString("code"))) {
                throw new Exception( result.getString("message"));
            } else {

            }
        } catch (Exception e) {
            // TODO Auto-generated catch block
            e.printStackTrace();
        }
    }

    // ==============================================
    // 工具方法：本地文件 → Base64 字符串
    // ==============================================
    public static String fileToBase64(String filePath) throws Exception {
        File file = new File(filePath);
        FileInputStream fis = new FileInputStream(file);
        byte[] bytes = new byte[(int) file.length()];
        fis.read(bytes);
        fis.close();
        return Base64.getEncoder().encodeToString(bytes);
    }


}
