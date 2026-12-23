package com.awspaas.user.apps.tjhtgl.Plugin;

import com.actionsoft.apps.listener.PluginListener;
import com.actionsoft.apps.resource.AppContext;
import com.actionsoft.apps.resource.plugin.profile.AWSPluginProfile;
import com.actionsoft.apps.resource.plugin.profile.AtFormulaPluginProfile;
import com.awspaas.user.apps.tjhtgl.at.getHtblgzForNode;
import com.awspaas.user.apps.tjhtgl.at.getHtglCdblRule;
import com.awspaas.user.apps.tjhtgl.at.getHtglCwtxSpuser;
import com.awspaas.user.apps.tjhtgl.at.getHtglHtxx;
import com.awspaas.user.apps.tjhtgl.at.getHtglSelqxRule;
import com.awspaas.user.apps.tjhtgl.at.getHtglSelqxRuleAdvanced;
import com.awspaas.user.apps.tjhtgl.at.getHtglSpzg;
import com.awspaas.user.apps.tjhtgl.at.getLBDJContractScope;
import com.awspaas.user.apps.tjhtgl.at.getRLJT;
import com.awspaas.user.apps.tjhtgl.at.getShangshiBySSJT;
import com.awspaas.user.apps.tjhtgl.at.newSPDH;
import com.awspaas.user.apps.tjhtgl.at.sedMassage;

import java.util.ArrayList;
import java.util.List;

public class tjhtglPlugin implements PluginListener {

    public tjhtglPlugin() {
    }

    public List<AWSPluginProfile> register(AppContext appContext) {
        List<AWSPluginProfile> lsTjhtgl = new ArrayList<>(12);
        lsTjhtgl.add(new AtFormulaPluginProfile("天九合同管理AT公式", "@getHtblgzForNode(*str)", getHtblgzForNode.class.getName(), "获取审批节点经过标识", "获取配置的合同办理审批规则并返回是否经过当前审批节点的标识"));
        lsTjhtgl.add(new AtFormulaPluginProfile("天九合同管理AT公式", "@getHtglSpzg(*str)", getHtglSpzg.class.getName(), "获取专岗用户", "获取配置的合同办理审批专岗用户"));
        lsTjhtgl.add(new AtFormulaPluginProfile("天九合同管理AT公式", "@getHtglCwtxSpuser(*str)", getHtglCwtxSpuser.class.getName(), "获取财务条线审批用户", "获取配置的合同办理审批财务单位审批用户"));
        lsTjhtgl.add(new AtFormulaPluginProfile("天九合同管理AT公式", "@getHtglSelqxRule(*str)", getHtglSelqxRule.class.getName(), "获取合同管理查询条件", "获取配置的合同查询权限并返回可以查询的合同和支付数据"));
        lsTjhtgl.add(new AtFormulaPluginProfile("天九合同管理AT公式", "@getHtglCdblRule(*str)", getHtglCdblRule.class.getName(), "归档字段必录规则", "获取配置的合同办理归档字段是否必须录入控制规则"));
        lsTjhtgl.add(new AtFormulaPluginProfile("天九合同管理AT公式", "@getHtglHtxx(@processId())", getHtglHtxx.class.getName(), "归档字段必录规则", "获取配置的合同办理归档字段是否必须录入控制规则"));
        lsTjhtgl.add(new AtFormulaPluginProfile("天九合同管理AT公式", "@newSPDH(@processId())", newSPDH.class.getName(), "审批单号补偿", "获取审批单号数据库里如果有重复的会给审批单重新生成一个审批单号"));
        lsTjhtgl.add(new AtFormulaPluginProfile("天九合同管理AT公式", "@getRLJT(@departmentPathId())", getRLJT.class.getName(), "获取所属集团", "根据部门全路径获取所属集团"));
        lsTjhtgl.add(new AtFormulaPluginProfile("天九合同管理AT公式", "@sedMassage(@departmentPathId())", sedMassage.class.getName(), "电商商品采购合同上传存档文件后知会刘圣艳、李星星", "电商商品采购合同上传存档文件后知会刘圣艳、李星星"));
        lsTjhtgl.add(new AtFormulaPluginProfile("天九合同管理AT公式", "@getHtglSelqxRuleAdvanced(@uid(),str)", getHtglSelqxRuleAdvanced.class.getName(), "根据法人单位规则表设置查询权限", "根据法人单位规则表设置查询权限"));
        lsTjhtgl.add(new AtFormulaPluginProfile("天九合同管理AT公式", "@getLbdjContractScope(*str)", getLBDJContractScope.class.getName(), "老板对接事业部合同查询范围", "老板对接事业部员工可查询LBDJ同步的非终止合同"));
        lsTjhtgl.add(new AtFormulaPluginProfile("天九合同管理AT公式", "@getShangshiBySSJT(*str)", getShangshiBySSJT.class.getName(), "上市非上市合同查询权限", "根据部门路径返回上市或非上市合同归属单位查询条件"));
        return lsTjhtgl;
    }

}
