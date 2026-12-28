package com.tojoy.apps.fygl.Plugin;

import java.util.ArrayList;
import java.util.List;

import com.actionsoft.apps.listener.PluginListener;
import com.actionsoft.apps.resource.AppContext;
import com.actionsoft.apps.resource.plugin.profile.AWSPluginProfile;
import com.actionsoft.apps.resource.plugin.profile.AtFormulaPluginProfile;
import com.tojoy.apps.fygl.at.*;

public class fyglPlugin implements PluginListener {

    @Override
    public List<AWSPluginProfile> register(AppContext arg0) {
        List<AWSPluginProfile> lsFy = new ArrayList<>(21);
        lsFy.add(new AtFormulaPluginProfile("财务中台规则公式", "@getHtcxsq(*str)", getHtcxsq.class.getName(), "获取合同查询授权结果",
                "根据登录用户返回已经配置的查询授权结果"));
        lsFy.add(new AtFormulaPluginProfile("财务中台规则公式", "@getReviewerByFrdw(*str)", getReviewerByFrdw.class.getName(),
                "获取法人单位条线审批人", "根据法人单位PK获取配置的法人条线的审批规则"));
        lsFy.add(new AtFormulaPluginProfile("财务中台规则公式", "@zgBranch(*str)", zgBranch.class.getName(), "是否要经过专岗审批",
                "判断当前合同是否需要经过专岗审批"));
        lsFy.add(new AtFormulaPluginProfile("财务中台规则公式", "@getReviewerForZg(*str)", getReviewerForZg.class.getName(),
                "获取专岗审批人", "根据所属集团和合同分类获取专岗审批人"));
        lsFy.add(new AtFormulaPluginProfile("财务中台规则公式", "@getFyspzg(*str)", getFyspzg.class.getName(), "获取费用申请专岗审批人",
                "根据支付单位和支付业务获取系统已经配置的审批专岗"));
        lsFy.add(new AtFormulaPluginProfile("财务中台规则公式", "@jgfzJyForFysq(*str)", jgfzJyForFysq.class.getName(), "获取费用申请审批规则",
                "根据配置的费用审批规则判断当前流程是否经过此节点"));
        lsFy.add(new AtFormulaPluginProfile("财务中台规则公式", "@getHtyhscxsq(*str)", getHtyhscxsq.class.getName(), "获取合同印花税查询授权结果",
                "根据登录用户返回已经配置合同印花税的查询授权结果"));
        lsFy.add(new AtFormulaPluginProfile("财务中台规则公式", "@getReviewerForYhs(*str)", getReviewerForYhs.class.getName(),
                "获取我方单位的审批人", "根据我方单位获取系统已经配置的法人单位条线的审批人"));
        lsFy.add(new AtFormulaPluginProfile("财务中台规则公式", "@getDjcxQx(*str)", getDjcxQx.class.getName(), "获取单据查询条件",
                "获取当前登录录用户的单据查询权限"));
        lsFy.add(new AtFormulaPluginProfile("财务中台规则公式", "@getFyczUser(*str)", getFyczUser.class.getName(), "获取对象账号",
                "获取当前登录录用户可以处理哪些用户的费用申请"));
        lsFy.add(new AtFormulaPluginProfile("财务中台规则公式", "@getSkyDkbSqCwBp(*str)", getSkyDkbSqCwBp.class.getName(),
                "获取授权到账单位", "获取当前登录录用户可以处理哪些法人单位的到款"));
        lsFy.add(new AtFormulaPluginProfile("财务中台规则公式", "@getHtJtjcpzRuler(*str)", getHtJtjcpzRuler.class.getName(),
                "获取集团决策审批规则", "获取当前合同的集团决策审批规则"));
        lsFy.add(new AtFormulaPluginProfile("财务中台规则公式", "@getReviewerByKfxm(*str)", getReviewerByKfxm.class.getName(),
                "获取开发项目规则", "根据配置的行政单位审批规则返回项目对应的审批人"));
        lsFy.add(new AtFormulaPluginProfile("财务中台规则公式", "@getFxyxhhBranch(*str)", getFxyxhhBranch.class.getName(),
                "判断是否满足走特殊流程分支", "根据传入的参数判断流程是否走特殊的流程分支"));
        lsFy.add(new AtFormulaPluginProfile("财务中台规则公式", "@getFkdChaxunTiaojian(*str)", getFkdChaxunTiaojian.class.getName(),
                "付款单查询条件", "获取当前登录可以查询的对公级员工的单据信息"));
        lsFy.add(new AtFormulaPluginProfile("财务中台规则公式", "@getXmdkcxsqGz(*str)", getXmdkcxsqGz.class.getName(),
                "收款查询条件", "根据登录用户返回已经配置的到款查询授权结果"));
        lsFy.add(new AtFormulaPluginProfile("财务中台规则公式", "@getYhsCxtj(*str)", getYhsCxtj.class.getName(),
                "印花税查询条件", "根据登录用户返回已经配置的其可查询的印花税数据"));
        lsFy.add(new AtFormulaPluginProfile("财务中台规则公式", "@getAmbRlcbcxgz(*str)", getAmbRlcbcxgz.class.getName(),
                "人力成本台账查询条件", "根据登录用户返回已经配置的人力成本台账查询条件"));
        lsFy.add(new AtFormulaPluginProfile("财务中台规则公式", "@getTzcxtjByFrdwNm(*str)", getTzcxtjByFrdwNm.class.getName(),
                "法人公司数据权限", "获取当前登录可以查询的法人公司数据权限"));
        lsFy.add(new AtFormulaPluginProfile("财务中台规则公式", "@getShangshiByUID(*str)", getShangshiByUID.class.getName(),
                "根据uid获取上市非上市的报表查询权限", "根据部门路径返回上市或非上市法人单位查询条件"));
        lsFy.add(new AtFormulaPluginProfile("获取当前年月日", "@getyyyymmdd()", getyyyymmdd.class.getName(),
        		"获取当前年月日", "获取当前年月日格式：yyyymmdd"));
        return lsFy;
    }

}
