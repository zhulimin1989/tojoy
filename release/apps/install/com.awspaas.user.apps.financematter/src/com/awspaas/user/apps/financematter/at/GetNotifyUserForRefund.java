package com.awspaas.user.apps.financematter.at;

import com.actionsoft.bpms.commons.at.AbstExpression;
import com.actionsoft.bpms.commons.at.ExpressionContext;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.exception.AWSExpressionException;
import com.actionsoft.sdk.local.SDK;

import java.util.List;
import java.util.Map;

public class GetNotifyUserForRefund extends AbstExpression {
    public String getDescription() {
        return "获取退款审批流程知会人";
    }

    public GetNotifyUserForRefund(ExpressionContext atContext, String expressionValue) {
        super(atContext, expressionValue);
    }

    @Override
    public String execute(String s) throws AWSExpressionException {
        String strBindId = getParameter(s, 1); // 退款流程实例ID
        String strNotifyType = getParameter(s, 2); // 通知类型
        String strActivityId = getParameter(s, 3); // 退款流程节点ID

        String strNotifyId = "";
        String[] arrDepPathId;
        String strRoleId = ""; // 角色ID
        String strDeptId = ""; // 部门ID
        String strJtId = ""; // 集团ID

        String strProcessType = SDK.getProcessAPI().getVariable(strBindId, "refundProcess").toString(); // 退款流程
        String strProcessdefid = SDK.getProcessAPI().getVariable(strBindId, "refundDefid").toString(); // 退款流程定义ID
        String strAccount = SDK.getProcessAPI().getVariable(strBindId, "applicantId").toString(); // 申请人ID

        String strDepSql = "SELECT DEPARTMENTID FROM ORGUSER WHERE USERID='" + strAccount + "'";
        String strDeptPathId = DBSql.getString(strDepSql);
        // 部门Id路径
        String strDeptPath = SDK.getRuleAPI().executeAtScript("@departmentPathId(" + "org," + strDeptPathId + ")");
        arrDepPathId = strDeptPath.split("/");
        int i = 0;
        for (String strDep : arrDepPathId) {
            if (i == 0) {
                strJtId = strDep;
                break;
            }
            i++;
        }

        // 根据通知类型设置中间变量
        if ("SRGL".equals(strNotifyType)) {
            // 收入管理岗(按集团配置)SRGL
            strRoleId = "b6fd4c9b-e9bf-4f52-8d72-e1082b0fe30f";
            strDeptId = strJtId;
            String strUserIdSql = "SELECT USERID FROM ORGUSERMAP WHERE ROLEID='" + strRoleId + "' AND DEPARTMENTID='"
                    + strDeptId + "'";
            Map<String, Object> mapDirector = null;
            List<RowMap> lsDirector = DBSql.getMaps(strUserIdSql, mapDirector);
            if (lsDirector.size() > 0) {
                for (int j = 0; j < lsDirector.size(); j++) {
                    if (j == 0) {
                        strNotifyId += ((RowMap) lsDirector.get(j)).getString("USERID");
                    } else {
                        strNotifyId += " " + ((RowMap) lsDirector.get(j)).getString("USERID");
                    }
                }
            }
        } else {
            String strTkNotifySql = "SELECT NOTIFY_USERID FROM REFUND_NOTIFYUSER_CONFIG WHERE REFUND_CATEGORY='"
                    + strProcessType + "' AND REFUND_PROCESSDEFID='" + strProcessdefid + "' AND PROCESS_NODEID='"
                    + strActivityId + "'";
            strNotifyId = DBSql.getString(strTkNotifySql);
        }

        return strNotifyId;
    }
}
