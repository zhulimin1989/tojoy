package com.awspaas.user.apps.financematter.plugins;

import com.actionsoft.apps.listener.PluginListener;
import com.actionsoft.apps.resource.AppContext;
import com.actionsoft.apps.resource.plugin.profile.AWSPluginProfile;
import com.actionsoft.apps.resource.plugin.profile.AtFormulaPluginProfile;
import com.awspaas.user.apps.financematter.at.*;

import java.util.ArrayList;
import java.util.List;

public class Plugin implements PluginListener {
    @Override
    public List<AWSPluginProfile> register(AppContext appContext) {
        List<AWSPluginProfile> list = new ArrayList<AWSPluginProfile>();
        list.add(new AtFormulaPluginProfile("差旅中台", "@GetApproverByDept(*str)", GetApproverByDept.class.getName(),
                "根据入参规则获取审批人", "根据入参规则获取审批人"));
        list.add(new AtFormulaPluginProfile("差旅中台", "@TravelSubsidyByQueryRoleSql(*str)", TravelSubsidyByQueryRoleSql.class.getName(),
                "根据差旅补助提报查询授权拼接台账查询条件", "根据差旅补助提报查询授权拼接台账查询条件"));
        list.add(new AtFormulaPluginProfile("差旅中台", "@FenbeitongByQueryRoleSql(*str)", FenbeitongByQueryRoleSql.class.getName(),
                "根据分贝通报查询授权拼接台账查询条件", "根据分贝通报查询授权拼接台账查询条件"));

        list.add(new AtFormulaPluginProfile("差旅中台", "@GetNotifyUserForRefund(*str)", GetNotifyUserForRefund.class.getName(),
                "获取退款审批流程知会人", "获取退款审批流程知会人"));
        list.add(new AtFormulaPluginProfile("差旅中台", "@GetApproverForRefund(*str)", GetApproverForRefund.class.getName(),
                "获取退款审批流程已配置的审批人", "获取退款审批流程已配置的审批人"));
        list.add(new AtFormulaPluginProfile("差旅中台", "@GetFbtbillQueryAuthority(*str)", GetFbtbillQueryAuthority.class.getName(),
                "获取分贝通账单审核人分配规则", "获取分贝通账单审核人分配规则"));
        list.add(new AtFormulaPluginProfile("差旅中台", "@getTripSpgz(*str)", getTripSpgz.class.getName(),
                "差旅申请流程流转规则", "根据流程实例和节点信息获取是否经过当前审批节点"));
        list.add(new AtFormulaPluginProfile("差旅中台", "@getZssjReviewer(*str)", getZssjReviewer.class.getName(),
                "获取直属上级", "获取差旅申请的直属上级审批用户"));
        return list;
    }
}
