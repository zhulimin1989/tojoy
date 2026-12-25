package com.tojoy.apps.fygl.util;

import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.sdk.local.api.LogAPI;
import com.actionsoft.sdk.local.api.Logger;
import com.alibaba.fastjson.JSON;
import com.alibaba.fastjson.JSONObject;
import com.tojoy.apps.fygl.Const.fyglConst;
import okhttp3.MediaType;
import okhttp3.OkHttpClient;
import okhttp3.Request;
import okhttp3.RequestBody;
import okhttp3.Response;
import okhttp3.ResponseBody;

import java.io.IOException;
import java.util.concurrent.TimeUnit;

/**
 * NCC 单据同步接口（SyncAbstractServlet）HTTP 调用封装。
 * <p>
 * OkHttpClient 线程安全，静态单例可在多单据并发执行时共享；每次调用通过 newCall 创建独立的 Call，
 * 请求与响应对象不会跨线程共享。连接、超时、响应关闭、HTTP 状态校验、返回解析和日志统一收口在这里，
 * 调用方只需传入请求数据并处理返回状态码。
 */
public final class NccHttpUtil {

    private static final MediaType FORM_MEDIA_TYPE = MediaType.parse("application/x-www-form-urlencoded");

    /**
     * 建立连接的超时时间（秒），覆盖 DNS 解析抖动和 NCC 重启窗口
     */
    private static final long CONNECT_TIMEOUT_SECONDS = 30L;

    private static final OkHttpClient CLIENT = new OkHttpClient.Builder()
            .connectTimeout(CONNECT_TIMEOUT_SECONDS, TimeUnit.SECONDS)
            .writeTimeout(fyglConst.TIME_OF_DURATION, TimeUnit.SECONDS)
            .readTimeout(fyglConst.TIME_OF_DURATION, TimeUnit.SECONDS)
            .build();

    private NccHttpUtil() {
    }

    public static String postSyncData(String url, String requestData, String logTag, Class<?> logClass) {
        Logger logger = LogAPI.getLogger(logClass == null ? NccHttpUtil.class : logClass);
        RequestBody body = RequestBody.create(FORM_MEDIA_TYPE, requestData);
        Request request = new Request.Builder()
                .url(url)
                .post(body)
                .addHeader("Content-Type", "application/x-www-form-urlencoded")
                .build();
        try {
            Response response = CLIENT.newCall(request).execute();
            try (ResponseBody responseBody = response.body()) {
                String responseText = responseBody == null ? "" : responseBody.string();
                if (!response.isSuccessful()) {
                    String errorMessage = logTag + "调用异常：HTTP " + response.code() + "，返回内容：" + responseText;
                    logger.error(errorMessage);
                    return errorMessage;
                }
                if (UtilString.isEmpty(responseText)) {
                    String errorMessage = logTag + "调用异常：返回内容为空";
                    logger.error(errorMessage);
                    return errorMessage;
                }
                JSONObject jsonObject;
                try {
                    jsonObject = JSON.parseObject(responseText);
                } catch (Exception e) {
                    String errorMessage = logTag + "调用异常：返回内容无法解析，" + responseText;
                    logger.error(errorMessage, e);
                    return errorMessage;
                }
                if (jsonObject == null) {
                    String errorMessage = logTag + "调用异常：返回内容无法解析，" + responseText;
                    logger.error(errorMessage);
                    return errorMessage;
                }
                String code = jsonObject.getString("success");
                if (!"0".equals(code)) {
                    String message = jsonObject.getString("message");
                    if (UtilString.isEmpty(message)) {
                        message = responseText;
                    }
                    logger.error(logTag + "调用异常" + message);
                    return message;
                }
                return code;
            }
        } catch (IOException e) {
            String errorMessage = logTag + "调用异常：" + e.getMessage();
            logger.error(errorMessage, e);
            return errorMessage;
        }
    }
}
