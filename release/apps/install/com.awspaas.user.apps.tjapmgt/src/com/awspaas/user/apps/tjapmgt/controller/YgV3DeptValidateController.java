package com.awspaas.user.apps.tjapmgt.controller;

import com.awspaas.user.apps.tjapmgt.validate.V3AccountDeptPKValidate;
import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.mvc.view.ResponseObject;
import com.actionsoft.bpms.server.bind.annotation.Controller;
import com.actionsoft.bpms.server.bind.annotation.Mapping;
import com.actionsoft.sdk.local.SDK;

import java.util.ArrayList;
import java.util.List;

import org.apache.commons.lang3.StringUtils;

/**
 * 针对改造核算部门为BPM系统的部门ID后,同步NCC后通过BPM系统的部门ID映射为4A系统的部门ID的业务需求：
 * 员工借款与报销流程v3.0-对应的表单(员工借款与报销 3.0)
 * -在员工报销冲账明细子表(BO_EU_APMGT_YGRD)-每次值变化都要前端校验，选择的这个部门是否是末级部门
 * 如果选中的不是末级部门，要给出友好提示，不能选择非末级部门
 */
@Controller
public class YgV3DeptValidateController {

    private static final String BO_NAME = "BO_EU_APMGT_YGRD";
    private static final String FIELD_NAME = "ACCOUNT_DEPARTMENT_PK";

    /**
     * @param bindId               流程实例ID
     * @param accountDepartmentPks 核算部门ID集合
     * @return 校验员工报销冲账明细子表中的核算部门只能选择末级单位
     */
    @Mapping("com.awspaas.user.apps.tjapmgt.check.yg.account_department_pk.is.leaf")
    public String checkYgV3AccountDepartmentPkIsLeaf(String bindId, List<String> accountDepartmentPks) {
        ResponseObject ro = ResponseObject.newOkResponse();
        try {
            List<String> pks = V3AccountDeptPKValidate.normalize(accountDepartmentPks);
            // 兼容未显式传部门ID时，从流程已保存子表数据中读取核算部门
            if (pks.isEmpty() && StringUtils.isNotBlank(bindId)) {
                pks = collectFromSubTable(bindId);
            }
            V3AccountDeptPKValidate.Result result = V3AccountDeptPKValidate.validateLeaf(SDK.getORGAPI(), pks);
            ro.put("res", result.valid ? "T" : "F");
            ro.put("message", result.message);
            ro.put("notLeafDepartmentPks", result.notLeafPks);
            ro.put("notLeafDepartmentNames", result.notLeafNames);
            ro.put("invalidDepartmentPks", result.invalidPks);
        } catch (Exception e) {
            ro.put("res", "F");
            ro.put("message", "校验核算部门是否为末级部门失败，请稍后重试！");
        }
        return ro.toString();
    }

    private List<String> collectFromSubTable(String bindId) {
        List<String> pks = new ArrayList<>();
        List<BO> list = SDK.getBOAPI().query(BO_NAME).addQuery("BINDID=", bindId).list();
        if (list == null || list.isEmpty()) return pks;
        for (BO bo : list) {
            if (bo == null) {
                continue;
            }
            String pk = bo.getString(FIELD_NAME);
            if (StringUtils.isNotBlank(pk)) {
                pks.add(pk);
            }
        }
        return V3AccountDeptPKValidate.normalize(pks);
    }
}
