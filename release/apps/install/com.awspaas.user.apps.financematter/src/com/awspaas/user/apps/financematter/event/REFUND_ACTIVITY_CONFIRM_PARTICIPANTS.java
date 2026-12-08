package com.awspaas.user.apps.financematter.event;

import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ValueListener;
import com.actionsoft.bpms.bpmn.engine.listener.ValueListenerInterface;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;

import java.util.Map;

public class REFUND_ACTIVITY_CONFIRM_PARTICIPANTS extends ValueListener implements ValueListenerInterface {
    public String getDescription() {
        return "节点就绪参与者即将产生任务";
    }

    public String getProvider() {
        return "zhangzhidong";
    }

    public String getVersion() {
        return "1.0";
    }

    @Override
    public String execute(ProcessExecutionContext ctx) throws Exception {
        String strBindId = ctx.getProcessInstance().getId(); // 退款流程实例ID
        String strRefundProcess = SDK.getProcessAPI().getVariable(strBindId, "refundProcess").toString(); // 退款流程
        String strRefundAmount = SDK.getProcessAPI().getVariable(strBindId, "refundAmount").toString(); // 退款金额
        String strApplicant = SDK.getProcessAPI().getVariable(strBindId, "applicantId").toString(); // 申请人
        String strSql = "SELECT USERNAME,DEPARTMENTNAME FROM ORGUSER,ORGDEPARTMENT WHERE ORGUSER.DEPARTMENTID=ORGDEPARTMENT.ID AND USERID='"
                + strApplicant + "'";
        Map<String, Object> map1 = DBSql.getMap(strSql, new Object[0]);
        String strUserNm = map1.get("USERNAME").toString();
        String strDeptNm = map1.get("DEPARTMENTNAME").toString();
        String strContent = strDeptNm + "的" + strUserNm + "(" + strApplicant + ")发起了退款类别为" + strRefundProcess + "、退款金额为"
                + strRefundAmount + "的退款申请流程，请知悉！";
        System.out.println(strContent);
        SDK.getNotificationAPI().sendMessage("refundadmin", "zhangzhidong03", strContent, false);
        return null;
    }
}
