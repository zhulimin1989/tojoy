package com.awspaas.user.apps.tjhtgl.event;

import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;

public class userTaskOfNotificationCompletedAfter extends ExecuteListener {

    public userTaskOfNotificationCompletedAfter() {
    }

    public String getDescription() {
        return "供应链中心通知类";
    }

    public String getProvider() {
        return "梁雪冬";
    }

    public String getVersion() {
        return "1.0";
    }

    public void execute(ProcessExecutionContext ctx) throws Exception {
        String JBRBMNM = DBSql.getString("SELECT RESP_DEPT FROM BO_EU_TJHTGLP_SPD WHERE bindid='" + ctx.getProcessInstance().getId() + "' ");
        if (JBRBMNM.indexOf("68448e0b-deb1-4d01-9c1c-6ef9ace939e8") != -1 || JBRBMNM.indexOf("31ee56f4-e38a-4ced-bc55-55f3dd6107f6") != -1 || JBRBMNM.indexOf("dda05d37-6a21-40da-ba41-9ecea361cf8e") != -1) {
            String title = SDK.getRuleAPI().executeAtScript("[任务通知]:@taskTitle(" + ctx.getTaskInstance().getId() + "),已办理完毕");
            String participant = "liushengyan  mengkaizhi  luguanlin";
            SDK.getTaskAPI().createUserNotifyTaskInstance(ctx.getProcessInstance().getId(), ctx.getTaskInstance().getId(), "admin", participant, title);
        }
    }
}
