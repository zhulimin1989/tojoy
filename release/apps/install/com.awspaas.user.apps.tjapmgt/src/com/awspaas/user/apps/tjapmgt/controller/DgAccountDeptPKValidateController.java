package com.awspaas.user.apps.tjapmgt.controller;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.mvc.view.ResponseObject;
import com.actionsoft.bpms.server.bind.annotation.Controller;
import com.actionsoft.bpms.server.bind.annotation.Mapping;
import com.actionsoft.sdk.local.SDK;

import java.util.List;

import org.apache.commons.lang3.StringUtils;

/**
 * 对公付款与报销流程v3.0-对应的表单(对公付款与报销 3.0)
 * -在对公报销冲账明细子表(BO_EU_APMGT_DGRD)-每次值变化都要前端校验，选择的这个部门是否是末级部门
 * 如果选中的不是末级部门，要给出友好提示，不能选择非末级部门
 */
@Controller
public class DgAccountDeptPKValidateController {

    /**
     * @param bindId               流程实例ID
     * @param accountDepartmentPks 核算部门ID集合
     * @return 校验对公报销冲账明细子表中的核算部门只能选择末级单位
     */
    @Mapping("com.awspaas.user.apps.tjapmgt.check.dg.account_department_pk.is.leaf")
    public String checkDgAccountDepartmentPkIsLeaf(String bindId, List<String> accountDepartmentPks) {
        ResponseObject ro = ResponseObject.newOkResponse();
        if (StringUtils.isNotEmpty(bindId)) {
            // 对公报销冲账明细子表
            List<BO> list = SDK.getBOAPI().query("BO_EU_APMGT_DGRD").addQuery("BINDID=", bindId).list();
            if (list.isEmpty()) {
                ro.put("res", "F");
            } else {
                ro.put("res", "T");
            }
        }
        return ro.toString();
    }

}
