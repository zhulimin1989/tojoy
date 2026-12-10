package com.awspaas.user.apps.tjapmgt.plugin;

import java.util.ArrayList;
import java.util.List;

import com.actionsoft.apps.listener.PluginListener;
import com.actionsoft.apps.resource.AppContext;
import com.actionsoft.apps.resource.plugin.profile.AWSPluginProfile;
import com.actionsoft.apps.resource.plugin.profile.AtFormulaPluginProfile;
import com.awspaas.user.apps.tjapmgt.at.getAuthorizedPerson;
import com.awspaas.user.apps.tjapmgt.at.getBMFZR;
import com.awspaas.user.apps.tjapmgt.at.getBMIDbyCreatuser;
import com.awspaas.user.apps.tjapmgt.at.getDWFZR;
import com.awspaas.user.apps.tjapmgt.at.getMangerByDeptid;
import com.awspaas.user.apps.tjapmgt.at.getMangerByRoleid;
import com.awspaas.user.apps.tjapmgt.at.getTjapmgtDeptidWhere;
import com.awspaas.user.apps.tjapmgt.at.getTjapmgtDgWhere;
import com.awspaas.user.apps.tjapmgt.at.getTjapmgtYgWhere;

public class Plugins implements PluginListener {
    @Override
    public List<AWSPluginProfile> register(AppContext appContext) {
        // 存放本应用的全部插件扩展点描述
        List<AWSPluginProfile> list = new ArrayList<AWSPluginProfile>();
        list.add(new AtFormulaPluginProfile("应付管理", "@getAuthorizedPerson(*str)", getAuthorizedPerson.class.getName(),
                "付款范围合同号", "获取当前登录录用户可发起申请的付款合同编号"));
        list.add(new AtFormulaPluginProfile("应付管理", "@getTjapmgtDgWhere(*str)", getTjapmgtDgWhere.class.getName(),
                "对公申请单查询范围", "获取当前登录录用户可查询的对公申请单"));
        list.add(new AtFormulaPluginProfile("应付管理", "@getTjapmgtYgWhere(*str)", getTjapmgtYgWhere.class.getName(),
                "员工申请单查询范围", "获取当前登录录用户可查询的员工申请单"));
        list.add(new AtFormulaPluginProfile("应付管理", "@getMangerByDeptid(*str)", getMangerByDeptid.class.getName(),
        		"获取部门管理者", "传入部门id，层级，和人员 获取人员的部门管理者"));
        list.add(new AtFormulaPluginProfile("应付管理", "@getMangerByRoleid(*str)", getMangerByRoleid.class.getName(),
        		"获取角色人员", "根据角色ID 获取角色对应人员"));
        list.add(new AtFormulaPluginProfile("应付管理", "@getTjapmgtDeptidWhere(@departmentPathId)", getTjapmgtDeptidWhere.class.getName(),
        		"获取角色人员", "根据角色ID 获取角色对应人员"));
        list.add(new AtFormulaPluginProfile("应付管理", "@getDWFZRT(@departmentPathId)", getDWFZR.class.getName(),
        		"获取单位负责人", "根据部门全路径 部门id"));
        list.add(new AtFormulaPluginProfile("应付管理", "@getBMIDbyCreatuser(@processId)", getBMIDbyCreatuser.class.getName(),
        		"获取经办人部门ID", "根据流程实例ID获取经办人部门id"));
        return list;
    }
}
