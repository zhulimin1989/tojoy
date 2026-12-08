package com.tojoy.apps.fundingplan.Plugin;

import java.util.ArrayList;
import java.util.List;

import com.actionsoft.apps.listener.PluginListener;
import com.actionsoft.apps.resource.AppContext;
import com.actionsoft.apps.resource.plugin.profile.AWSPluginProfile;
import com.actionsoft.apps.resource.plugin.profile.AtFormulaPluginProfile;
import com.tojoy.apps.fundingplan.at.getDateInterval‌;

public class tjhtglPlugin implements PluginListener {
    public List<AWSPluginProfile> register(AppContext appContext) {
        List<AWSPluginProfile> lsTjhtgl = new ArrayList<>();
        lsTjhtgl.add(new AtFormulaPluginProfile("资金计划模块获取预算区间", "@getDateInterval‌()",
        		getDateInterval‌.class.getName(), "自动获取预算区间", "获取预算区间自动加减年份"));
        return lsTjhtgl;
    }
}
