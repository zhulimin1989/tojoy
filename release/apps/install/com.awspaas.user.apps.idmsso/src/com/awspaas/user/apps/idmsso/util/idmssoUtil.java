package com.awspaas.user.apps.idmsso.util;

import com.actionsoft.bpms.bpmn.constant.UserTaskRuntimeConst;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.server.RequestParams;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilDate;
import com.actionsoft.bpms.util.UtilURL;
import com.actionsoft.sdk.local.SDK;
import com.actionsoft.sdk.local.api.LogAPI;
import com.actionsoft.sdk.local.api.Logger;
import com.alibaba.fastjson.JSONObject;
import okhttp3.MediaType;
import okhttp3.OkHttpClient;
import okhttp3.Request;
import okhttp3.RequestBody;
import okhttp3.Response;
import okhttp3.ResponseBody;

import java.io.IOException;
import java.sql.Timestamp;
import java.util.Base64;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;
import java.util.concurrent.TimeUnit;

public class idmssoUtil {

    private static final Logger LOGGER = LogAPI.getLogger(idmssoUtil.class);
    private static final String strAuth = Base64.getEncoder().encodeToString("oa:oatodo".getBytes());
    private static final String RESULT_FAILED = "1";
    private static final String DEFAULT_MODEL_NAME = "其他业务";
    private static final String OA_APP_NAME = "财务中台";

    /**
     * OkHttpClient 线程安全，静态单例可在流程事件/定时任务并发时共享；每次调用通过 newCall 创建独立 Call。
     * 超时统一收口在 idmssoConst 中，避免原先每次请求新建客户端且600秒超时阻塞事件线程。
     */
    private static final OkHttpClient HTTP_CLIENT = new OkHttpClient.Builder()
            .connectTimeout(idmssoConst.CONNECT_TIME_OF_DURATION, TimeUnit.SECONDS)
            .writeTimeout(idmssoConst.TIME_OF_DURATION, TimeUnit.SECONDS)
            .readTimeout(idmssoConst.TIME_OF_DURATION, TimeUnit.SECONDS)
            .callTimeout(idmssoConst.CALL_TIME_OF_DURATION, TimeUnit.SECONDS)
            .retryOnConnectionFailure(true)
            .build();

    public static String getAwsRedriectUrl(RequestParams params) {
        String portalUrl = SDK.getConfAPI().getPortalUrl();
        Map<String, String> map = params == null ? null : params.asMap();
        return buildRedirectUrl(portalUrl, map);
    }

    /**
     * 构造OA OAuth回调地址：排除授权码 code，参数按键排序并UTF-8编码，保证授权请求与回调换token时
     * 重建的 redirect_uri 完全一致且不泄漏 code。
     */
    public static String buildRedirectUrl(String portalUrl, Map<String, String> params) {
        StringBuilder redriectUrl = new StringBuilder();
        redriectUrl.append(portalUrl).append("/r/ov?cmd=OAUTH_VALIDATE");
        if (params == null || params.isEmpty()) {
            return redriectUrl.toString();
        }
        // 按键排序保证授权请求与回调换token时重建的 redirect_uri 完全一致，不受请求参数顺序影响
        Map<String, String> sortedMap = new TreeMap<String, String>();
        for (Map.Entry<String, String> entry : params.entrySet()) {
            if (entry.getKey() != null) {
                sortedMap.put(entry.getKey(), entry.getValue());
            }
        }
        for (Map.Entry<String, String> entry : sortedMap.entrySet()) {
            String key = entry.getKey();
            // 回调地址中不能包含授权码 code，否则 token 请求的 redirect_uri 与授权请求不一致且泄露 code。
            if ("code".equals(key)) {
                continue;
            }
            String value = entry.getValue();
            redriectUrl.append("&").append(UtilURL.URLEncode(key))
                    .append("=").append(value == null ? "" : UtilURL.URLEncode(value));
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
        return postJson(idmssoConst.OA_TODO_URL, strTodoData, "OA发送待办");
    }

    /**
     * 设为已办接口
     *
     * @param strDoneData
     * @return 0:表示未操作、1:表示操作失败、2:表示操作成功
     */
    public static String setTodoDoneForOA(String strDoneData) throws IOException {
        return postJson(idmssoConst.OA_DONE_URL, strDoneData, "OA设为已办");
    }

    /**
     * 删除待办接口
     *
     * @param strDeleteTodoData
     * @return 0:表示未操作、1:表示操作失败、2:表示操作成功
     */
    public static String deleteTodoForOA(String strDeleteTodoData) throws IOException {
        return postJson(idmssoConst.OA_DELETETODO_URL, strDeleteTodoData, "OA删除待办");
    }

    /**
     * 单点登录链路 GET 请求，复用统一超时与响应校验。
     */
    public static String httpGet(String url, String logTag) throws IOException {
        Request request = new Request.Builder().url(url).get().build();
        try (Response response = HTTP_CLIENT.newCall(request).execute()) {
            ResponseBody responseBody = response.body();
            String text = responseBody == null ? "" : responseBody.string();
            if (!response.isSuccessful()) {
                LOGGER.error(logTag + " HTTP请求失败，状态=" + response.code() + "，返回=" + abbreviate(text));
                throw new IOException(logTag + " HTTP请求失败，状态=" + response.code());
            }
            return text;
        }
    }

    private static String postJson(String url, String payload, String logTag) throws IOException {
        MediaType mediaType = MediaType.parse("application/json");
        RequestBody body = RequestBody.create(mediaType, payload == null ? "" : payload);
        Request request = new Request.Builder()
                .url(url)
                .post(body)
                .addHeader("Content-Type", "application/json")
                .addHeader("Authorization", "Basic " + strAuth)
                .build();
        try (Response response = HTTP_CLIENT.newCall(request).execute()) {
            ResponseBody responseBody = response.body();
            String jsonRtnData = responseBody == null ? "" : responseBody.string();
            if (!response.isSuccessful()) {
                LOGGER.error(logTag + "接口调用失败，HTTP状态=" + response.code() + "，返回=" + abbreviate(jsonRtnData));
                return RESULT_FAILED;
            }
            if (isBlank(jsonRtnData)) {
                LOGGER.error(logTag + "接口调用失败，返回内容为空");
                return RESULT_FAILED;
            }
            try {
                JSONObject jsonObject = JSONObject.parseObject(jsonRtnData);
                if (jsonObject == null) {
                    LOGGER.error(logTag + "接口返回内容无法解析，返回=" + abbreviate(jsonRtnData));
                    return RESULT_FAILED;
                }
                String returnState = jsonObject.getString("returnState");
                if (isBlank(returnState)) {
                    LOGGER.error(logTag + "接口返回缺少returnState，返回=" + abbreviate(jsonRtnData));
                    return RESULT_FAILED;
                }
                return returnState;
            } catch (Exception e) {
                LOGGER.error(logTag + "接口返回JSON解析失败，返回=" + abbreviate(jsonRtnData), e);
                return RESULT_FAILED;
            }
        }
    }

    /**
     * 从流程定义-模块字典中解析模块名称；查询结果缓存于单次事件调用内，缺失时返回“其他业务”。
     */
    public static String resolveModelName(String processDefId) {
        if (isBlank(processDefId)) {
            return DEFAULT_MODEL_NAME;
        }
        try {
            List<RowMap> rows = DBSql.getMaps(
                    "SELECT MODELNAME FROM BO_EU_CWZT_MODELDIC WHERE CWZT_LCID=? AND ROWNUM=1",
                    new Object[]{processDefId});
            if (rows != null && !rows.isEmpty() && rows.get(0) != null) {
                String modelName = trimToEmpty(rows.get(0).getString("MODELNAME"));
                if (!modelName.isEmpty()) {
                    return modelName;
                }
            }
        } catch (Exception e) {
            LOGGER.warn("查询流程模块字典失败，使用默认模块名 processDefId=" + processDefId, e);
        }
        return DEFAULT_MODEL_NAME;
    }

    /**
     * 通知类待办判断：系统通知(9)与抄送(2)统一为通知类；事件监听与定时任务共用同一判断，避免状态不一致。
     */
    public static boolean isNoticeTaskState(int state) {
        return state == UserTaskRuntimeConst.STATE_TYPE_SYSTEM_NOTIFY
                || state == UserTaskRuntimeConst.STATE_TYPE_CC;
    }

    public static String buildTodoUrl(String processInstId, String taskInstId) {
        return idmssoConst.CWZT_DD_YM + "cmd=CLIENT_BPM_FORM_MAIN_PAGE_OPEN&processInstId="
                + trimToEmpty(processInstId) + "&taskInstId=" + trimToEmpty(taskInstId) + "&openState=1";
    }

    public static String buildSendTodoPayload(String taskInstId, String processInstId, String target, String title,
                                               String modelName, String owner, String createUser,
                                               String createTime, boolean noticeType) {
        String todoUrl = buildTodoUrl(processInstId, taskInstId);
        JSONObject taskData = new JSONObject();
        taskData.put("appName", OA_APP_NAME);
        taskData.put("modelName", isBlank(modelName) ? DEFAULT_MODEL_NAME : modelName);
        taskData.put("modelId", trimToEmpty(taskInstId));
        taskData.put("subject", trimToEmpty(title));
        taskData.put("link", todoUrl);
        taskData.put("mobileLink", todoUrl);
        taskData.put("padLink", todoUrl);
        taskData.put("type", noticeType ? "2" : "1");
        taskData.put("targets", buildLoginNameJson(target));
        taskData.put("docCreator", buildLoginNameJson(createUser));
        taskData.put("others", buildApproverJson(owner));
        taskData.put("createTime", trimToEmpty(createTime));
        return taskData.toJSONString();
    }

    public static String buildSetTodoDonePayload(String taskInstId, String modelName) {
        JSONObject taskData = new JSONObject();
        taskData.put("appName", OA_APP_NAME);
        taskData.put("modelName", isBlank(modelName) ? DEFAULT_MODEL_NAME : modelName);
        taskData.put("modelId", trimToEmpty(taskInstId));
        taskData.put("optType", "1");
        return taskData.toJSONString();
    }

    public static String formatCreateTime(Timestamp beginTime) {
        if (beginTime == null) {
            return "";
        }
        try {
            String formatted = UtilDate.datetimeFormat24(beginTime);
            return formatted == null ? "" : formatted;
        } catch (Exception e) {
            LOGGER.warn("格式化待办创建时间失败", e);
            return "";
        }
    }

    private static String buildLoginNameJson(String loginName) {
        JSONObject jsonObject = new JSONObject();
        jsonObject.put("LoginName", trimToEmpty(loginName));
        return jsonObject.toJSONString();
    }

    private static String buildApproverJson(String approver) {
        JSONObject jsonObject = new JSONObject();
        jsonObject.put("approver", trimToEmpty(approver));
        return jsonObject.toJSONString();
    }

    private static String abbreviate(String text) {
        if (text == null) {
            return "";
        }
        if (text.length() <= 500) {
            return text;
        }
        return text.substring(0, 500) + "...(总长度" + text.length() + ")";
    }

    public static boolean isBlank(String s) {
        return s == null || s.trim().isEmpty();
    }

    public static String trimToEmpty(String s) {
        return s == null ? "" : s.trim();
    }
}
