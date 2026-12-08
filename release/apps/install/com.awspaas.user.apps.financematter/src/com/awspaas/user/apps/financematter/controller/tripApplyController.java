package com.awspaas.user.apps.financematter.controller;

import com.actionsoft.bpms.commons.mvc.view.ResponseObject;
import com.actionsoft.bpms.server.RequestParams;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.server.bind.annotation.Controller;
import com.actionsoft.bpms.server.bind.annotation.Mapping;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;
import com.alibaba.fastjson.JSONObject;
import com.awspaas.user.apps.financematter.util.FinancematterConst;
import com.awspaas.user.apps.financematter.util.FinancematterUtil;
import com.awspaas.user.apps.financematter.util.OAUtils;
import okhttp3.*;

import java.util.concurrent.TimeUnit;


@Controller
public class tripApplyController {
    /**
     * 出差信息撤回接口
     *
     * @param ctx
     * @param params
     * @return
     */
    @Mapping("com.awspaas.user.apps.financematter.tripCancel")
    public String tripCancel(UserContext ctx, RequestParams params) {
        ResponseObject ro = ResponseObject.newOkResponse();
        try {
            String strInData = params.get("inParams");
            // 摩卡申请单数据删除
            JSONObject joTripMdata = new JSONObject();
            joTripMdata.put("thirdPartApplyId", strInData); // 外部审批单唯一标识ID，最大32
            Response response = OAUtils.postUtil("thirdPartTripCancel", joTripMdata);

            // 分贝通申请单数据删除
            String strSqdDetail = getFbtsqdData(strInData);
            JSONObject joApply = JSONObject.parseObject(strSqdDetail);
            String strApplyid = joApply.getString("apply_id");
            String strThirdid = joApply.getString("third_id");
            String strThirdemployeeid = joApply.getString("third_employee_id");
            deleteFbtsqd(strThirdemployeeid, strApplyid, strThirdid);

            // 财务中台流程实例数据删除
            String strSlidSql = "SELECT BINDID FROM BO_EU_BIZTRIPAPP WHERE DJBH='" + strInData + "'";
            String strSlid = DBSql.getString(strSlidSql);
            SDK.getProcessAPI().deleteById(strSlid, ctx.getUID());
            ro.ok("出差申请撤回成功");
            ro.setData("");
        } catch (Exception ex) {
            ro.err(ex);
        }
        return ro.toString();
    }

    private String getFbtsqdData(String djbh) {
        try {
            // 获取申请单详情
            JSONObject joSqdxqData = new JSONObject();
            joSqdxqData.put("third_apply_id", djbh);
            String strToken = FinancematterUtil.getTokenForFbt();
            String strDetailUrl = FinancematterConst.FBT_API_URL + "openapi/apply/fixedform/v1/detail";
            OkHttpClient client = new OkHttpClient().newBuilder()
                    .connectTimeout(FinancematterConst.TIME_OF_DURATION, TimeUnit.SECONDS)
                    .writeTimeout(FinancematterConst.TIME_OF_DURATION, TimeUnit.SECONDS)
                    .readTimeout(FinancematterConst.TIME_OF_DURATION, TimeUnit.SECONDS).build();
            MediaType mediaType = MediaType.parse("application/json");
            RequestBody body = RequestBody.create(mediaType, joSqdxqData.toJSONString());
            Request request = new Request.Builder()
                    .url(strDetailUrl)
                    .method("POST", body)
                    .addHeader("access-token", strToken)
                    .addHeader("Content-Type", "application/json")
                    .build();
            Response response = client.newCall(request).execute();
            String strRtnData = response.body().string();
            JSONObject joRtn = JSONObject.parseObject(strRtnData);
            JSONObject joData = JSONObject.parseObject(joRtn.getString("data"));
            JSONObject joApply = JSONObject.parseObject(joData.getString("apply"));
            return joApply.toJSONString();
        } catch (Exception ex) {
            return "";
        }
    }

    private String deleteFbtsqd(String strThirdemployeeid, String strApplyid, String strThirdid) {
        try {
            JSONObject joFbtdata = new JSONObject();
            joFbtdata.put("third_employee_id", strThirdemployeeid); // 三方系统用户id,为操作人的ID
            joFbtdata.put("apply_id", strApplyid); // 分贝通申请单id，不可重复。
            joFbtdata.put("third_apply_id", strThirdid); // 三方系统申请单id，不可重复。
            joFbtdata.put("apply_category", "24"); // 原申请单类型枚举值
            joFbtdata.put("apply_state", "DELETED");
            String strToken = FinancematterUtil.getTokenForFbt();
            String strDetailUrl = FinancematterConst.FBT_API_URL + "openapi/apply/common/v1/update_state";
            OkHttpClient client = new OkHttpClient().newBuilder()
                    .connectTimeout(FinancematterConst.TIME_OF_DURATION, TimeUnit.SECONDS)
                    .writeTimeout(FinancematterConst.TIME_OF_DURATION, TimeUnit.SECONDS)
                    .readTimeout(FinancematterConst.TIME_OF_DURATION, TimeUnit.SECONDS).build();
            MediaType mediaType = MediaType.parse("application/json");
            RequestBody body = RequestBody.create(mediaType, joFbtdata.toJSONString());
            Request request = new Request.Builder()
                    .url(strDetailUrl)
                    .method("POST", body)
                    .addHeader("access-token", strToken)
                    .addHeader("Content-Type", "application/json")
                    .build();
            Response response = client.newCall(request).execute();
            String strRtnData = response.body().string();
            JSONObject joRtn = JSONObject.parseObject(strRtnData);
            String strCd = joRtn.getString("code");
            return strCd;
        } catch (Exception ex) {
            return "";
        }
    }
}
