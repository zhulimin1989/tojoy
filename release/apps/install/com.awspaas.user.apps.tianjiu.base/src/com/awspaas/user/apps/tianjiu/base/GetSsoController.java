package com.awspaas.user.apps.tianjiu.base;

import com.actionsoft.bpms.server.SSOUtil;
import com.actionsoft.bpms.server.bind.annotation.Controller;
import com.actionsoft.bpms.server.bind.annotation.HandlerType;
import com.actionsoft.bpms.server.bind.annotation.Mapping;
import com.actionsoft.bpms.server.bind.annotation.Param;
import com.actionsoft.sdk.service.response.StringResponse;

@Controller(type = HandlerType.OPENAPI, apiName = "TJ_SSO_API", desc = "天九单点登录")
public class GetSsoController {

    @Mapping(value = "com.awspaas.user.apps.tianjiu.base_getssoforcontroller", session = false, noSessionEvaluate = "无安全隐患", noSessionReason = "用于单点登录服务跳转")
    public StringResponse adminSso(
            @Param(value = "account", desc = "账户名") String account,
            @Param(value = "ip", desc = "ip地址") String ip,
            @Param(value = "ticket", desc = "ticket") String ticket) {
        SSOUtil ssoUtil = new SSOUtil();
        // 校验 ticket
        // 生成sid
        String sid = ssoUtil.registerClientSessionNoPassword(account, "cn", ip, "pc");
        // 工作台主页
        // String url =
        // "http://222.35.94.235:55523/portal/r/w?sid="+sid+"&cmd=com.actionsoft.apps.workbench_main_page";

        // 首页地址
        // String url =
        // "http://222.35.94.235:55523/portal/r/w?sid="+sid+"&cmd=CLIENT_USER_HOME";
        StringResponse r = new StringResponse();
        r.setData(sid);
        return r;
    }

}
