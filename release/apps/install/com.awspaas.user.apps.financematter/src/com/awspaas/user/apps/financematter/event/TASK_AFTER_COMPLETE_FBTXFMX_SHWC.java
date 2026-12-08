package com.awspaas.user.apps.financematter.event;

import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;

public class TASK_AFTER_COMPLETE_FBTXFMX_SHWC extends ExecuteListener {
    public String getDescription() {
        return "审批人审核提交后，更新审批时间字段信息";
    }

    public String getProvider() {
        return "ZZD";
    }

    public String getVersion() {
        return "1.0";
    }

    @Override
    public void execute(ProcessExecutionContext ctx) throws Exception {
        if (SDK.getTaskAPI().isChoiceActionMenu(ctx.getTaskInstance(), "同意")) {
            String strBInid = ctx.getProcessInstance().getId();
            String strDate = SDK.getRuleAPI().executeAtScript("@date");
            String updSql = "UPDATE BO_EU_FENBEITONG_BILL SET APPROVAL_TIME=TO_DATE('" + strDate
                    + "', 'yyyy-mm-dd hh24:mi:ss') WHERE BINDID='" + strBInid + "'";
            DBSql.update(updSql);
        }
    }
}
