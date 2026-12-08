package com.awspaas.user.apps.financematter.util;

import com.alibaba.fastjson.JSONObject;
import okhttp3.*;

import java.io.IOException;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.concurrent.TimeUnit;

public class FinancematterUtil {
    /**
     * 获取access-token
     *
     * @return
     */
    public static String getTokenForFbt() throws IOException {
        String strGetTokenUrl = FinancematterConst.FBT_API_URL + "openapi/auth/getToken";
        JSONObject joInparam = new JSONObject();
        joInparam.put("app_id", FinancematterConst.FBT_TJ_APP_ID);
        joInparam.put("app_key", FinancematterConst.FBT_TJ_APP_KEY);
        OkHttpClient client = new OkHttpClient().newBuilder()
                .connectTimeout(FinancematterConst.TIME_OF_DURATION, TimeUnit.SECONDS)
                .writeTimeout(FinancematterConst.TIME_OF_DURATION, TimeUnit.SECONDS)
                .readTimeout(FinancematterConst.TIME_OF_DURATION, TimeUnit.SECONDS).build();
        MediaType mediaType = MediaType.parse("application/json");
        RequestBody body = RequestBody.create(mediaType, joInparam.toString());
        Request request = new Request.Builder()
                .url(strGetTokenUrl)
                .method("POST", body)
                .addHeader("Content-Type", "application/json")
                .build();
        Response response = client.newCall(request).execute();
        String strRtnData = response.body().string();
        JSONObject joRtn = JSONObject.parseObject(strRtnData);
        String strCd = joRtn.getString("code");
        if ("0".equals(strCd)) {
            return joRtn.getString("data");
        } else {
            return null;
        }
    }

    /**
     * (指定的)时间转换为时间戳
     *
     * @param date
     * @return
     * @throws ParseException
     * @author 张志东
     */
    public static String TimeChangeToken(String date) throws ParseException {
        String token;
        SimpleDateFormat sf = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
        Date da = sf.parse(date);
        Long time = da.getTime();
        token = String.valueOf(time);
        return token;
    }

    /**
     * 调用此接口新增自定义差旅申请单
     *
     * @param params
     * @return
     * @throws IOException
     */
    public static String fbtTripCreateApi(String params) throws IOException {
        String strToken = FinancematterUtil.getTokenForFbt();
        String strCreateUrl = FinancematterConst.FBT_API_URL + "openapi/apply/custom_trip/v1/create";
        OkHttpClient client = new OkHttpClient().newBuilder()
                .connectTimeout(FinancematterConst.TIME_OF_DURATION, TimeUnit.SECONDS)
                .writeTimeout(FinancematterConst.TIME_OF_DURATION, TimeUnit.SECONDS)
                .readTimeout(FinancematterConst.TIME_OF_DURATION, TimeUnit.SECONDS).build();
        MediaType mediaType = MediaType.parse("application/json");
        RequestBody body = RequestBody.create(mediaType, params);
        Request request = new Request.Builder()
                .url(strCreateUrl)
                .method("POST", body)
                .addHeader("access-token", strToken)
                .addHeader("Content-Type", "application/json")
                .build();
        Response response = client.newCall(request).execute();
        String strRtnData = response.body().string();
        JSONObject joRtn = JSONObject.parseObject(strRtnData);
        System.out.println("接口出参" + joRtn);
        String strCd = joRtn.getString("code");
        return strCd;
    }
}
