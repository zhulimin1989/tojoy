package com.awspaas.user.apps.financematter.event;

import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;

import java.util.List;
import java.util.Map;

public class REFUND_PROCESS_START extends ExecuteListener {
    public String getDescription() {
        return "流程发起后，推送企业微信消息知会相关人员";
    }

    public String getProvider() {
        return "ZZD";
    }

    public String getVersion() {
        return "1.0";
    }

    @Override
    public void execute(ProcessExecutionContext ctx) throws Exception {
        String strBindId = ctx.getProcessInstance().getId();
        String strDefId = SDK.getProcessAPI().getVariable(strBindId, "refundDefid").toString(); // 退款流程定义ID
        String strRefundProcess = SDK.getProcessAPI().getVariable(strBindId, "refundProcess").toString(); // 退款流程
        String strRefundAmount = SDK.getProcessAPI().getVariable(strBindId, "refundAmount").toString(); // 退款金额
        String strApplicant = SDK.getProcessAPI().getVariable(strBindId, "applicantId").toString(); // 申请人

        String[] arrDepPathId;
        String strZxId = ""; // 中心ID
        String strNotifyId = "";
        String strDepSql = "SELECT USERNAME,DEPARTMENTID FROM ORGUSER WHERE USERID='" + strApplicant + "'";
        Map<String, Object> map1 = DBSql.getMap(strDepSql, new Object[0]);
        String strDeptPathId = map1.get("DEPARTMENTID").toString();
        String strUserNm = map1.get("USERNAME").toString();
        // 部门Id路径
        String strDeptPath = SDK.getRuleAPI().executeAtScript("@departmentPathId(" + "org," + strDeptPathId + ")");
        arrDepPathId = strDeptPath.split("/");
        int i = 0;
        for (String strDep : arrDepPathId) {
            if (i == 1) {
                strZxId = strDep;
                break;
            }
            i++;
        }

        if ("obj_12a3a78faa33441c8dff6edfa9bbc906".equals(strDefId)) {
            // 发起人业务支持（按子公司、总经理团队配置）YWZC
            String strRoleId = "df39a510-5971-4feb-bc2d-e1030c4076cf"; // 退款业务支持
            String strUserIdSql = "SELECT ORGUSER.EXT3 FROM ORGUSERMAP,ORGUSER "
                    + " WHERE ORGUSERMAP.USERID=ORGUSER.USERID AND ORGUSERMAP.ROLEID='" + strRoleId
                    + "' AND ORGUSERMAP.DEPARTMENTID='" + strZxId + "'";
            Map<String, Object> mapDirector = null;
            List<RowMap> lsDirector = DBSql.getMaps(strUserIdSql, mapDirector);
            if (lsDirector.size() > 0) {
                for (int j = 0; j < lsDirector.size(); j++) {
                    if (j == 0) {
                        strNotifyId += ((RowMap) lsDirector.get(j)).getString("EXT3");
                    } else {
                        strNotifyId += "|" + ((RowMap) lsDirector.get(j)).getString("EXT3");
                    }
                }
            }
        } else {
            if ("电商（会员）".equals(strRefundProcess)) {
                strNotifyId = "300420"; // 何金益
            }
        }
    }
}
