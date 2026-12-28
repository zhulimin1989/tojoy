package com.awspaas.user.apps.tjapmgt.event;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListener;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListenerInterface;
import com.actionsoft.sdk.local.SDK;

public class userTaskOfNotificationCompletedAfter extends InterruptListener implements InterruptListenerInterface {

    public String getDescription() {
        return "对公通知类";
    }

    public String getProvider() {
        return "梁雪冬";
    }

    public String getVersion() {
        return "1.0";
    }

    public boolean execute(ProcessExecutionContext ctx) throws Exception {
        String strState = ctx.getProcessInstance().getControlState();
        System.out.println("void com.awspaas.user.apps.tjapmgt.event.userTaskOfNotificationCompletedAfter.execute:" + strState);


        String title = SDK.getRuleAPI().executeAtScript("您提交的@form(BO_EU_APMGT_DGM,DOCUMENT_NUMBER)单号，金额@form(BO_EU_APMGT_DGM,CONTRACT_AMOUNT)的票据已支付，请在收款帐户查询。");
        BO boFkbx = ctx.getBO("BO_EU_APMGT_DGM");
        String participant = boFkbx.getString("OPERATO");
        SDK.getTaskAPI().createUserNotifyTaskInstance(ctx.getProcessInstance().getId(), ctx.getTaskInstance().getId(), "admin", participant, title);
        return true;


    }
}