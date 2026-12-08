package com.awspaas.user.apps.financematter.event;

import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.model.run.TaskCommentModel;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.exception.AWSExpressionException;
import com.actionsoft.sdk.local.SDK;
import com.alibaba.fastjson.JSONObject;
import com.awspaas.user.apps.financematter.util.FinancematterConst;
import okhttp3.*;
import weixin.popular.util.SignatureUtil;

import java.io.IOException;
import java.math.BigDecimal;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.TimeUnit;

public class TASK_AFTER_COMPLETE_REFUNDCALLBACK extends ExecuteListener {
    public String getDescription() {
        return "退款流程提交或驳回后，将任务信息回传给中间库系统";
    }

    public String getProvider() {
        return "ZZD";
    }

    public String getVersion() {
        return "1.0";
    }

    @Override
    public void execute(ProcessExecutionContext ctx) throws Exception {
        String strReturn = "";
        String strCheckResult = ""; // 审核结果
        String strBindId = ctx.getProcessInstance().getId(); // 流程实例ID
        String strDefId = SDK.getProcessAPI().getVariable(strBindId, "refundDefid").toString(); // 退款流程定义ID
        String strRefundProcess = SDK.getProcessAPI().getVariable(strBindId, "refundProcess").toString(); // 退款流程
        String strRefundAmount = SDK.getProcessAPI().getVariable(strBindId, "refundAmount").toString(); // 退款金额
        String strTaskTarget = ctx.getTaskInstance().getTarget(); // 任务执行人
        String strTaskId = ctx.getTaskInstance().getId(); // 任务ID
        String strSql = "SELECT APPLICATION_NO FROM BO_EU_REFUND_APPLICATION WHERE BINDID='" + strBindId + "'";
        String strApplicationno = DBSql.getString(strSql); // 退款申请编号
        // 退款金额转换
        BigDecimal bgRefundAmount = new BigDecimal(strRefundAmount);
        // 结束节点信息获取
        String strEndNodeSql = "SELECT IS_AMOUNT_CONTROL,NOT_AUTHORIZE_ENDNODE,IS_AUTHORIZE_ENDNODE,REFUND_ROLE FROM REFUND_CATEGORY_DICT WHERE REFUND_CATEGORY='"
                + strRefundProcess + "' AND REFUND_PROCESSDEFID='" + strDefId + "'";
        List<RowMap> lsData = DBSql.getMaps(strEndNodeSql, new Object[0]);
        String strIsAmountControl = lsData.get(0).getString("IS_AMOUNT_CONTROL"); // 是否含有金额授权结束节点
        String strNotAuthrizeEndnode = lsData.get(0).getString("NOT_AUTHORIZE_ENDNODE"); // 非金额授权结束节点
        String strIsAuthrizeEndnode = lsData.get(0).getString("IS_AUTHORIZE_ENDNODE"); // 金额授权结束节点
        String strRefundRole = lsData.get(0).getString("REFUND_ROLE");
        String strCheckNodeId = "";
        if ("1".equals(strIsAmountControl)) {
            String strAuthSql = "SELECT AUTHORIZED_AMOUNT FROM BO_EU_REFUND_AMT_AUTH WHERE REFUND_CATEGORY='"
                    + strRefundProcess + "' AND REFUND_PROCESSDEFID='" + strDefId + "' AND REFUND_ROLE='" + strRefundRole
                    + "'";
            String strAuthAmt = DBSql.getString(strAuthSql);
            BigDecimal bgBaseAmount = new BigDecimal(strAuthAmt);
            // 授权金额判断
            if (bgRefundAmount.compareTo(bgBaseAmount) >= 0) {
                strCheckNodeId = strIsAuthrizeEndnode;
            } else {
                strCheckNodeId = strNotAuthrizeEndnode;
            }
        } else {
            strCheckNodeId = strNotAuthrizeEndnode;
        }
        // 审批留言
        String strRemark = "";
        List<TaskCommentModel> comments1 = SDK.getProcessAPI().getCommentsById(strBindId);
        for (TaskCommentModel tcm : comments1) {
            strRemark = "";
            strRemark = tcm.getMsg();
        }
        // 根据审批人选择的审核菜单项及节点所处位置编辑审核结果
        if (SDK.getTaskAPI().isChoiceActionMenu(strTaskId, "同意")) {
            String strNodeId = ctx.getTaskInstance().getActivityDefId();
            if (strCheckNodeId.equals(strNodeId)) {
                strCheckResult = "3"; // 完成
            } else {
                strCheckResult = "1"; // 通过
            }
        } else {
            strCheckResult = "2"; // 拒绝
        }

        Map<String, String> paramMap = new HashMap<>();
        paramMap.put("refundNo", strApplicationno); // 退款主键id
        paramMap.put("checkUserOa", strTaskTarget); // 审批人OA
        paramMap.put("checkUser", ""); // 审核人员
        paramMap.put("checkTime", new SimpleDateFormat("yyyy-MM-dd HH:mm:ss").format(new Date())); // 审核时间
        paramMap.put("checkResult", strCheckResult); // 审核结果
        paramMap.put("remark", strRemark); // 备注
        System.out.println("退款流程回调结果" + paramMap);

        // 签权生成、验证
        String strSign = SignatureUtil.generateSign(paramMap, FinancematterConst.SIGN_TYPE,
                FinancematterConst.SIGN_PATERNERKEY);

        // 调用审批回调接口
        JSONObject jso = new JSONObject();
        jso.put("refundNo", strApplicationno); // 退款主键id
        jso.put("checkUserOa", strTaskTarget); // 审批人OA
        jso.put("checkUser", ""); // 审核人员
        jso.put("checkTime", new SimpleDateFormat("yyyy-MM-dd HH:mm:ss").format(new Date())); // 审核时间
        jso.put("checkResult", strCheckResult); // 审核结果
        jso.put("remark", strRemark); // 备注
        jso.put("sign", strSign); // 数据签名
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
            if ("0".equals(strReturn)) {
                throw new AWSExpressionException(jsOb.get("message").toString());
            }
        } catch (IOException e) {
            throw new AWSExpressionException(e);
        }
    }
}
