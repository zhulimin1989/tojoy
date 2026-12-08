package com.awspaas.user.apps.idmsso.plugin;

import com.actionsoft.apps.listener.PluginListener;
import com.actionsoft.apps.resource.AppContext;
import com.actionsoft.apps.resource.plugin.profile.AWSPluginProfile;
import com.actionsoft.apps.resource.plugin.profile.OauthPluginProfile;
import com.actionsoft.apps.resource.plugin.profile.ProcessPublicEventPluginProfile;

import java.util.ArrayList;
import java.util.List;

public class idmssoPlugins implements PluginListener {
    @Override
    public List<AWSPluginProfile> register(AppContext appContext) {
        List<AWSPluginProfile> list = new ArrayList();
        list.add(new OauthPluginProfile("idm", tjCwztOauth.class.getName(), "IDM系统单点登录插件注册"));
        // 注册流程全局事件监听器
        list.add(new ProcessPublicEventPluginProfile(cwztProcessJk.class.getName(), "财务中台流程数据集成"));

        return list;
    }
}
