package com.awspaas.user.apps.financematter.service;

import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.servicetask.ServiceDelegate;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.exception.AWSExpressionException;
import com.actionsoft.sdk.local.SDK;
import com.alibaba.fastjson.JSONObject;
import com.awspaas.user.apps.financematter.util.FinancematterConst;
import okhttp3.*;
import weixin.popular.util.SignatureUtil;

import java.io.IOException;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.TimeUnit;

public class updateRefundComplete extends ServiceDelegate {
    public String getDescription() {
        return "退款流程完成后，将审核结果更新为完成";
    }

    public String getProvider() {
        return "ZZD";
    }

    public String getVersion() {
        return "1.0";
    }

    @Override
    public boolean execute(ProcessExecutionContext ctx) throws Exception {
        String strReturn = "";
        String strBindId = ctx.getProcessInstance().getId(); // 流程实例ID
        String strSql = "SELECT APPLICATION_NO FROM BO_EU_REFUND_APPLICATION WHERE BINDID='" + strBindId + "'";
        String strApplicationno = DBSql.getString(strSql); // 退款申请编号

        Map<String, String> paramMap = new HashMap<>();
        paramMap.put("refundNo", strApplicationno); // 退款主键id
        paramMap.put("checkUserOa", ""); // 审批人OA
        paramMap.put("checkUser", ""); // 审核人员
        paramMap.put("checkTime", new SimpleDateFormat("yyyy-MM-dd HH:mm:ss").format(new Date())); // 审核时间
        paramMap.put("checkResult", "3"); // 审核结果
        paramMap.put("remark", ""); // 备注

        // 签权生成、验证
        String strSign = SignatureUtil.generateSign(paramMap, FinancematterConst.SIGN_TYPE,
                FinancematterConst.SIGN_PATERNERKEY);

        // 调用审批回调接口
        JSONObject jso = new JSONObject();
        jso.put("refundNo", strApplicationno); // 退款主键id
        jso.put("checkUserOa", ""); // 审批人OA
        jso.put("checkUser", ""); // 审核人员
        jso.put("checkTime", new SimpleDateFormat("yyyy-MM-dd HH:mm:ss").format(new Date())); // 审核时间
        jso.put("checkResult", "3"); // 审核结果
        jso.put("remark", ""); // 备注
        jso.put("sign", strSign); // 数据签名
        System.out.println("调用审批回调接口" + jso);
        OkHttpClient client = new OkHttpClient().newBuilder().connectTimeout(10000, TimeUnit.MILLISECONDS)// 连接超时
                .readTimeout(10000, TimeUnit.SECONDS) // 读取超时
                .writeTimeout(10000, TimeUnit.SECONDS) // 写超时
                .build();
        MediaType mediaType = MediaType.parse("application/json");
        RequestBody body = RequestBody.create(mediaType, jso.toString());
        // 调用中间库的service同步审核结果
        Request request = new Request.Builder().url(FinancematterConst.REFUNDINFO_CHECK_URL).method("POST", body)
                .addHeader("Content-Type", "application/json").build();
        try {
            Response response = client.newCall(request).execute();
            String jsonData = response.body().string();
            JSONObject jsOb = JSONObject.parseObject(jsonData);
            strReturn = jsOb.get("code").toString();
            System.out.println("调用审批回调接口结果" + strReturn);
            if ("0".equals(strReturn)) {
                throw new AWSExpressionException(jsOb.get("message").toString());
            }
        } catch (IOException e) {
            throw new AWSExpressionException(e);
        }
//
//        String strReturn = "";
//        // 任务执行人
//        String strTaskTarget = "";
//        // ctx.getTaskInstance().getTarget();
//        // 退款申请编号
//        String strApplicationno = SDK.getProcessAPI().getVariable(ctx.getProcessInstance().getId(), "refundNo")
//                .toString();
//
//        Map<String, String> paramMap = new HashMap<>();
//        paramMap.put("refundNo", strApplicationno); // 退款主键id
//        paramMap.put("checkUserOa", strTaskTarget); // 审批人OA
//        paramMap.put("checkUser", ""); // 审核人员
//        paramMap.put("checkTime", new SimpleDateFormat("yyyy-MM-dd HH:mm:ss").format(new Date())); // 审核时间
//        paramMap.put("checkResult", "3"); // 审核结果
//        paramMap.put("remark", ""); // 备注
//        System.out.println("回传中间库的字段信息:" + paramMap);
//        // 签权生成、验证
//        String strSign = SignatureUtil.generateSign(paramMap, FinancematterConst.SIGN_TYPE,
//                FinancematterConst.SIGN_PATERNERKEY);
//
//        // 调用审批回调接口
//        JSONObject jso = new JSONObject();
//        jso.put("refundNo", strApplicationno); // 退款主键id
//        jso.put("checkUserOa", strTaskTarget); // 审批人OA
//        jso.put("checkUser", ""); // 审核人员
//        jso.put("checkTime", new SimpleDateFormat("yyyy-MM-dd HH:mm:ss").format(new Date())); // 审核时间
//        jso.put("checkResult", "3"); // 审核结果
//        jso.put("remark", ""); // 备注
//        jso.put("sign", strSign); // 数据签名
//        System.out.println("回传中间库的字段信息:" + jso);
//        OkHttpClient client = new OkHttpClient().newBuilder().connectTimeout(10000, TimeUnit.MILLISECONDS)// 连接超时
//                .readTimeout(10000, TimeUnit.SECONDS) // 读取超时
//                .writeTimeout(10000, TimeUnit.SECONDS) // 写超时
//                .build();
//        MediaType mediaType = MediaType.parse("application/json");
//        RequestBody body = RequestBody.create(mediaType, jso.toString());
//        // 调用中间库的service同步审核结果
//        Request request = new Request.Builder().url(FinancematterConst.REFUNDINFO_CHECK_URL).method("POST", body)
//                .addHeader("Content-Type", "application/json").build();
//        try {
//            Response response = client.newCall(request).execute();
//            String jsonData = response.body().string();
//            JSONObject jsOb = JSONObject.parseObject(jsonData);
//            strReturn = jsOb.get("code").toString();
//            System.out.println("调用审批回调接口结果" + strReturn);
//            if ("0".equals(strReturn)) {
//                throw new AWSExpressionException(jsOb.get("message").toString());
//            }
//        } catch (IOException e) {
//            throw new AWSExpressionException(e);
//        }
        return true;
    }
}
