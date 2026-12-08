package com.awspaas.user.apps.idmsso.util;

import com.actionsoft.bpms.server.RequestParams;
import com.actionsoft.sdk.local.SDK;
import net.sf.json.JSONArray;
import net.sf.json.JSONObject;
import okhttp3.*;

import java.io.*;
import java.net.MalformedURLException;
import java.net.URL;
import java.net.URLConnection;
import java.util.ArrayList;
import java.util.Base64;
import java.util.Map;
import java.util.concurrent.TimeUnit;

public class idmssoUtil {
    private static final String strAuth = Base64.getEncoder().encodeToString("oa:oatodo".getBytes());

    public static String getAwsRedriectUrl(RequestParams params) {
        StringBuilder redriectUrl = new StringBuilder();
        redriectUrl.append(SDK.getConfAPI().getPortalUrl()).append("/r/ov?cmd=OAUTH_VALIDATE");
        Map<String, String> map = params.asMap();
        for (String key : map.keySet()) {
            redriectUrl.append("&").append(key).append("=").append(map.get(key));
        }
        return redriectUrl.toString();
    }

    /**
     * 发送待办接口
     *
     * @param strTodoData
     * @return 0:表示未操作、1:表示操作失败、2:表示操作成功
     */
    public static String sendTodoForOA(String strTodoData) throws IOException {
        OkHttpClient client = new OkHttpClient().newBuilder()
                .connectTimeout(idmssoConst.TIME_OF_DURATION, TimeUnit.SECONDS)
                .writeTimeout(idmssoConst.TIME_OF_DURATION, TimeUnit.SECONDS)
                .readTimeout(idmssoConst.TIME_OF_DURATION, TimeUnit.SECONDS).build();
        MediaType mediaType = MediaType.parse("application/json");
        RequestBody body = RequestBody.create(mediaType, strTodoData);
        System.out.println("strTodoDataOA发送待办接口成功------>" +strTodoData);

        Request request = new Request.Builder()
                .url(idmssoConst.OA_TODO_URL)
                .method("POST", body)
                .addHeader("Content-Type", "application/json")
                .addHeader("Authorization", "Basic " + strAuth)
                .build();
        System.out.println("bodyOA发送待办接口成功------>" +body.toString());

        Response response = client.newCall(request).execute();
        System.out.println("response发送待办接口成功------>" +response.message());

        String jsonRtnData = response.body().string();
        System.out.println("aaaaaOA发送待办接口成功------>" +jsonRtnData);

        JSONObject jsonObject = JSONObject.fromObject(jsonRtnData);
        System.out.println("bbOA发送待办接口成功------>" +jsonRtnData);

        return jsonObject.getString("returnState");
    }

    /**
     * 设为已办接口
     *
     * @param strDoneData
     * @return 0:表示未操作、1:表示操作失败、2:表示操作成功
     */
    public static String setTodoDoneForOA(String strDoneData) throws IOException {
        OkHttpClient client = new OkHttpClient().newBuilder()
                .connectTimeout(idmssoConst.TIME_OF_DURATION, TimeUnit.SECONDS)
                .writeTimeout(idmssoConst.TIME_OF_DURATION, TimeUnit.SECONDS)
                .readTimeout(idmssoConst.TIME_OF_DURATION, TimeUnit.SECONDS).build();
        MediaType mediaType = MediaType.parse("application/json");
        RequestBody body = RequestBody.create(mediaType, strDoneData);
        Request request = new Request.Builder()
                .url(idmssoConst.OA_DONE_URL)
                .method("POST", body)
                .addHeader("Content-Type", "application/json")
                .addHeader("Authorization", "Basic " + strAuth)
                .build();
        Response response = client.newCall(request).execute();
        String jsonRtnData = response.body().string();
        JSONObject jsonObject = JSONObject.fromObject(jsonRtnData);
        System.out.println("setTodoDoneForOA------>" + jsonObject.toString());
        return jsonObject.getString("returnState");
    }

    /**
     * 删除待办接口
     *
     * @param strDeleteTodoData
     * @return 0:表示未操作、1:表示操作失败、2:表示操作成功
     */
    public static String deleteTodoForOA(String strDeleteTodoData) throws IOException {
        OkHttpClient client = new OkHttpClient().newBuilder()
                .connectTimeout(idmssoConst.TIME_OF_DURATION, TimeUnit.SECONDS)
                .writeTimeout(idmssoConst.TIME_OF_DURATION, TimeUnit.SECONDS)
                .readTimeout(idmssoConst.TIME_OF_DURATION, TimeUnit.SECONDS).build();
        MediaType mediaType = MediaType.parse("application/json");
        RequestBody body = RequestBody.create(mediaType, strDeleteTodoData);
        Request request = new Request.Builder()
                .url(idmssoConst.OA_DELETETODO_URL)
                .method("POST", body)
                .addHeader("Content-Type", "application/json")
                .addHeader("Authorization", "Basic " + strAuth)
                .build();
        Response response = client.newCall(request).execute();
        String jsonRtnData = response.body().string();
        JSONObject jsonObject = JSONObject.fromObject(jsonRtnData);
        return jsonObject.getString("returnState");
    }
}
