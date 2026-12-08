package com.awspaas.user.apps.financematter.job;

import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.exception.AWSExpressionException;
import com.actionsoft.sdk.local.SDK;
import com.alibaba.fastjson.JSONObject;
import com.awspaas.user.apps.financematter.util.FinancematterConst;
import okhttp3.*;
import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;
import weixin.popular.util.SignatureUtil;

import java.io.IOException;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.TimeUnit;

public class updateNoApproveStatus implements IJob {
    public String getDescription() {
        return "定时调用中间库审批状态接口更新无审批流的退款状态";
    }

    public String getProvider() {
        return "ZZD";
    }

    public String getVersion() {
        return "1.0";
    }

    @Override
    public void execute(JobExecutionContext ctx) throws JobExecutionException {
        String strSql = "SELECT WT.ID,WT.PROCESSINSTID,BERA.APPLICATION_NO FROM BO_EU_REFUND_APPLICATION BERA,WFC_TASK WT "
                + " WHERE BERA.BINDID=WT.PROCESSINSTID AND BERA.ISEND='0'";
        Map<String, Object> mpNoApprove = null;
        List<RowMap> lsNoApprove = DBSql.getMaps(strSql, mpNoApprove);
        if (lsNoApprove.size() > 0) {
            for (int i = 0; i < lsNoApprove.size(); i++) {
                String strTaskId = lsNoApprove.get(i).getString("ID");
                SDK.getTaskAPI().completeTask(strTaskId, "admin");

                String strBindId = lsNoApprove.get(i).getString("PROCESSINSTID");
                String strApplicationno = lsNoApprove.get(i).getString("APPLICATION_NO");; // 退款申请编号
                String strReturn = "";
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
            }
        }
    }
}
