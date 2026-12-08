package com.awspaas.user.apps.tianjiu.base.plugin;

import com.actionsoft.apps.listener.PluginListener;
import com.actionsoft.apps.resource.AppContext;
import com.actionsoft.apps.resource.plugin.profile.AWSPluginProfile;
import com.actionsoft.apps.resource.plugin.profile.AtFormulaPluginProfile;
import com.actionsoft.apps.resource.plugin.profile.OauthPluginProfile;
import com.actionsoft.apps.resource.plugin.profile.ProcessPublicEventPluginProfile;
import com.awspaas.user.apps.tianjiu.base.at.*;

import java.util.ArrayList;
import java.util.List;

public class Plugins implements PluginListener {

    @Override
    public List<AWSPluginProfile> register(AppContext context) {
        // 存放本应用的全部插件扩展点描述
        List<AWSPluginProfile> list = new ArrayList<AWSPluginProfile>();
//		// 注册TojoyTmpFileProcessor DC
//		list.add(new DCPluginProfile("!form-ui-file-", TojoyTmpFileProcessor.class.getName(),
//				"文件存放到该应用的!form-ui-file-录下", false));
        list.add(new AtFormulaPluginProfile("财务中台规则", "@getSpuserByZtfrgz(*str)", getSpuserByZtfrgz.class.getName(),
                "获取法人单位节点审批人", "按配置的法人单位规则获取当前节点的审批人"));
        list.add(new AtFormulaPluginProfile("财务中台规则", "@getPassedFlgByCwzf(*str)", getPassedFlgByCwzf.class.getName(),
                "财务支付审批规则", "按配置的财务决策权限和财务支付审批规则判断是否经办当前审批节点"));
        list.add(new AtFormulaPluginProfile("财务中台规则", "@getPassedFlgByHtbl(*str)", getPassedFlgByHtbl.class.getName(),
                "合同办理审批规则", "按配置的财务决策权限和合同办理审批规则判断是否经办当前审批节点"));
        list.add(new AtFormulaPluginProfile("财务中台规则", "@getZguserByZtgnk(*str)", getZguserByZtgnk.class.getName(),
                "获取专岗用户", "按决策功能块获取配置的专岗用户"));
        list.add(new AtFormulaPluginProfile("财务中台规则", "@getEdDataCxtj(*str)", getEdDataCxtj.class.getName(),
                "额度提报数据查询条件", "根据登录用户获取额度提报数据的查询条件"));
        list.add(new AtFormulaPluginProfile("财务中台规则", "@getEdsyDataCxtj(*str)", getEdsyDataCxtj.class.getName(),
                "额度使用数据查询条件", "根据登录用户获取额度使用数据的查询条件"));
        list.add(new AtFormulaPluginProfile("财务中台规则", "@getCreateUserPathid(*str)", getCreateUserPathid.class.getName(),
                "部门全路径ID", "获取流程创建人所选的部门全路径ID"));
        list.add(new AtFormulaPluginProfile("财务中台规则", "@getCreateUserPathnm(*str)", getCreateUserPathnm.class.getName(),
                "部门全路径名", "获取流程创建人所选的部门全路径名称"));
        list.add(new AtFormulaPluginProfile("财务中台规则", "@getPassedFlgForLeader(*str)", getPassedFlgForLeader.class.getName(),
                "付款直接领导跳过规则", "判断付款业务支付跳过直接领导审批节点"));
        list.add(new AtFormulaPluginProfile("财务中台规则", "@isFirstInputNode(*str)", isFirstInputNode.class.getName(),
                "首节点判断规则", "判断当前节点是否为首次经过经办人制单"));
        list.add(new AtFormulaPluginProfile("财务中台规则", "@getBMFZR(*str)", getBMFZR.class.getName(),
                "首节点判断规则", "获取当前流程的部门负责人/直属上级"));
        list.add(new AtFormulaPluginProfile("财务中台规则", "@getDWFZR(*str)", getDWFZR.class.getName(),
                "首节点判断规则", "获取当前流程的单位负责人/中心负责人"));
        list.add(new OauthPluginProfile("loa", tjWxOauth.class.getName(), "蓝凌OA单点登录插件注册"));
        return list;
    }

}
