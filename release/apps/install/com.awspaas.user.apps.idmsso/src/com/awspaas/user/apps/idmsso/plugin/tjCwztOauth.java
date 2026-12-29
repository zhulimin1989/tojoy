package com.awspaas.user.apps.idmsso.plugin;

import com.actionsoft.bpms.commons.oauth.AbstractOauth;
import com.actionsoft.bpms.org.model.UserModel;
import com.actionsoft.bpms.server.RequestParams;
import com.actionsoft.bpms.util.UtilURL;
import com.actionsoft.sdk.local.api.LogAPI;
import com.actionsoft.sdk.local.api.Logger;
import com.alibaba.fastjson.JSONObject;
import com.awspaas.user.apps.idmsso.util.idmssoConst;
import com.awspaas.user.apps.idmsso.util.idmssoUtil;

import java.io.IOException;

public class tjCwztOauth extends AbstractOauth {

    private static final Logger LOGGER = LogAPI.getLogger(tjCwztOauth.class);

    private String idmCwztTargetUrl = idmssoConst.IDM_CWZT_TARGET_URL;

    @Override
    public boolean hasOauthPage() {
        return true;
    }

    @Override
    public String getOauthPage(RequestParams params) {
        String redriectUrl = idmssoUtil.getAwsRedriectUrl(params);
        String strTargetUrl = buildTargetUrl(params);
        StringBuilder urlBuidler = new StringBuilder();
        urlBuidler.append(idmssoConst.IDM_CODE_URL)
                .append(idmssoConst.IDM_CLIENT_ID).append("&redirect_uri=")
                .append(UtilURL.URLEncode(redriectUrl)).append("&target_uri=")
                .append(UtilURL.URLEncode(strTargetUrl)).append("&response_type=code");
        return urlBuidler.toString();
    }

    @Override
    public String validate(RequestParams params) throws IOException {
        String strCode = params == null ? null : params.get("code");
        if (idmssoUtil.isBlank(strCode)) {
            LOGGER.error("IDM单点登录回调缺少code参数");
            throw new IOException("IDM单点登录回调缺少code参数");
        }
        // 重建回调地址时不包含code，且与授权请求使用同一排序/编码规则
        String redriectUrl = idmssoUtil.getAwsRedriectUrl(params);
        String strTargetUrl = buildTargetUrl(params);
        StringBuilder urlBuidler = new StringBuilder();
        urlBuidler.append(idmssoConst.IDM_TOKEN_URL).append(idmssoConst.IDM_CLIENT_ID)
                .append("&client_secret=").append(UtilURL.URLEncode(idmssoConst.IDM_CLIENT_SECRET))
                .append("&redirect_uri=").append(UtilURL.URLEncode(redriectUrl))
                .append("&target_uri=").append(UtilURL.URLEncode(strTargetUrl))
                .append("&code=").append(UtilURL.URLEncode(strCode));
        // 根据code值获取accessToken
        String reqTokenString = idmssoUtil.httpGet(urlBuidler.toString(), "IDM获取access_token");
        if (idmssoUtil.isBlank(reqTokenString)) {
            LOGGER.error("IDM获取access_token返回为空");
            throw new IOException("IDM获取access_token返回为空");
        }
        String access_token;
        try {
            JSONObject jsonObject = JSONObject.parseObject(reqTokenString);
            access_token = jsonObject == null ? null : jsonObject.getString("access_token");
        } catch (Exception e) {
            LOGGER.error("IDM获取access_token返回内容解析失败", e);
            throw new IOException("IDM获取access_token返回内容解析失败", e);
        }
        if (idmssoUtil.isBlank(access_token)) {
            LOGGER.error("IDM获取access_token失败，返回=" + reqTokenString);
            throw new IOException("IDM获取access_token失败");
        }
        // 根据accessToken获取用户信息
        String requestUserInfoURL = idmssoConst.IDM_UID_URL + UtilURL.URLEncode(access_token);
        String reqUserString = idmssoUtil.httpGet(requestUserInfoURL, "IDM获取用户信息");
        if (idmssoUtil.isBlank(reqUserString)) {
            LOGGER.error("IDM获取用户信息返回为空");
            throw new IOException("IDM获取用户信息返回为空");
        }
        String uid;
        try {
            JSONObject jsonObjectUser = JSONObject.parseObject(reqUserString);
            uid = jsonObjectUser == null ? null : jsonObjectUser.getString("id");
        } catch (Exception e) {
            LOGGER.error("IDM获取用户信息返回内容解析失败", e);
            throw new IOException("IDM获取用户信息返回内容解析失败", e);
        }
        if (idmssoUtil.isBlank(uid)) {
            LOGGER.error("IDM获取用户信息缺少id");
            throw new IOException("IDM用户信息缺少id");
        }
        return uid;
    }

    /**
     * 构造IDM登录成功后的目标地址：带任务参数时跳转BPM表单页，否则跳转默认工作台地址。
     * 原实现 validate 分支误用了从未赋值的字段，现已初始化为 idmssoConst.IDM_CWZT_TARGET_URL。
     */
    private String buildTargetUrl(RequestParams params) {
        String taskInstId = params == null ? null : params.get("taskInstId");
        String processInstId = params == null ? null : params.get("processInstId");
        if (idmssoUtil.isBlank(taskInstId)) {
            return idmssoUtil.isBlank(idmCwztTargetUrl) ? idmssoConst.IDM_CWZT_TARGET_URL : idmCwztTargetUrl;
        }
        StringBuilder targetUrl = new StringBuilder(idmssoConst.CWZT_DD_YM);
        targetUrl.append("cmd=CLIENT_BPM_FORM_MAIN_PAGE_OPEN");
        if (!idmssoUtil.isBlank(processInstId)) {
            targetUrl.append("&processInstId=").append(UtilURL.URLEncode(processInstId));
        }
        targetUrl.append("&taskInstId=").append(UtilURL.URLEncode(taskInstId));
        targetUrl.append("&openState=1&oauthName=idm");
        return targetUrl.toString();
    }

    @Override
    public long getCookieTime(UserModel user) {
        //因平台会话过期时间以分钟计， 所以需要乘以 60
        return user.getSessionTime() * 60;
    }
}
