package com.awspaas.user.apps.idmsso.plugin;

import com.actionsoft.bpms.commons.oauth.AbstractOauth;
import com.actionsoft.bpms.org.model.UserModel;
import com.actionsoft.bpms.server.RequestParams;
import com.actionsoft.bpms.util.UtilURL;
import com.actionsoft.sdk.local.SDK;
import com.actionsoft.sdk.local.api.LogAPI;
import com.awspaas.user.apps.idmsso.util.idmssoConst;
import com.awspaas.user.apps.idmsso.util.idmssoUtil;
import net.sf.json.JSONObject;

import java.io.IOException;
import java.io.UnsupportedEncodingException;
import java.util.ArrayList;
import java.util.Map;

public class tjCwztOauth extends AbstractOauth {
    private String idmCwztTargetUrl;

    @Override
    public boolean hasOauthPage() {
        return true;
    }

    @Override
    public String getOauthPage(RequestParams params) {
        String redriectUrl = idmssoUtil.getAwsRedriectUrl(params);
        String strTargetUrl = "";
        if (redriectUrl.indexOf("taskInstId") != -1) {
            strTargetUrl = strTargetUrl + idmssoConst.CWZT_DD_YM + "cmd=CLIENT_BPM_FORM_MAIN_PAGE_OPEN";
            String[] strlist;
            strlist = redriectUrl.split("&");
            for (String strNode : strlist) {
                if (strNode.indexOf("processInstId") != -1) {
                    strTargetUrl = strTargetUrl + "&" + strNode;
                }
                if (strNode.indexOf("taskInstId") != -1) {
                    strTargetUrl = strTargetUrl + "&" + strNode;
                }
            }
            strTargetUrl = strTargetUrl + "&openState=1&oauthName=idm";
        } else {
            strTargetUrl = idmssoConst.IDM_CWZT_TARGET_URL;
        }
        StringBuilder urlBuidler = new StringBuilder();
        urlBuidler.append(idmssoConst.IDM_CODE_URL)
                .append(idmssoConst.IDM_CLIENT_ID).append("&redirect_uri=")
                .append(UtilURL.URLEncode(redriectUrl)).append("&target_uri=")
                .append(UtilURL.URLEncode(strTargetUrl)).append("&response_type=code");
        return urlBuidler.toString();
    }

    @Override
    public String validate(RequestParams params) throws IOException {
        String strCode = params.get("code");
        String redriectUrl = idmssoUtil.getAwsRedriectUrl(params);
        String strTargetUrl = "";
        System.err.println("4A单点111111:redriectUrl" + redriectUrl);
        if (redriectUrl.indexOf("taskInstId") != -1) {
            strTargetUrl = strTargetUrl + idmssoConst.CWZT_DD_YM + "cmd=CLIENT_BPM_FORM_MAIN_PAGE_OPEN";
            String[] strlist;
            strlist = redriectUrl.split("&");
            for (String strNode : strlist) {
                if (strNode.indexOf("processInstId") != -1) {
                    strTargetUrl = strTargetUrl + "&" + strNode;
                }
                if (strNode.indexOf("taskInstId") != -1) {
                    strTargetUrl = strTargetUrl + "&" + strNode;
                }
            }
            strTargetUrl = strTargetUrl + "&openState=1&oauthName=idm";
        } else {
            strTargetUrl = idmCwztTargetUrl;
        }

        System.err.println("4A单点222: strTargetUrl" +   strTargetUrl );
        StringBuilder urlBuidler = new StringBuilder();
        urlBuidler.append(idmssoConst.IDM_TOKEN_URL).append(idmssoConst.IDM_CLIENT_ID)
                .append("&client_secret=").append(idmssoConst.IDM_CLIENT_SECRET)
                .append("&redirect_uri=").append(UtilURL.URLEncode(redriectUrl))
                .append("&target_uri=").append(UtilURL.URLEncode(strTargetUrl))
                .append("&code=").append(strCode);
        System.err.println("4A单点3333: urlBuidler" +   urlBuidler.toString() );
        //根据code值获取accessToken
        String reqTokenString = UtilURL.get(urlBuidler.toString());
        System.err.println("4A单点4444: reqTokenString" +   reqTokenString );
        JSONObject jsonObject = JSONObject.fromObject(reqTokenString);
        System.err.println("4A单点5555: jsonObject" +   jsonObject.toString() );
        String access_token = jsonObject.getString("access_token");
        System.err.println("4A单点6666: access_token" +   access_token );
        //根据accessToken获取用户信息
        String requestUserInfoURL = idmssoConst.IDM_UID_URL + access_token;
        String reqUserString = UtilURL.get(requestUserInfoURL);
        JSONObject jsonObjectUser = JSONObject.fromObject(reqUserString);
        String uid = jsonObjectUser.getString("id");
        return uid;
    }

    @Override
    public long getCookieTime(UserModel user) {
        //因平台会话过期时间以分钟计， 所以需要乘以 60
        return user.getSessionTime() * 60;
    }
}
