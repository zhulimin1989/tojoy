package com.awspaas.user.apps.tjhtgl.event;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListenerInterface;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;

public class htlsSaveAfterComplete extends ExecuteListener implements ExecuteListenerInterface {

    public htlsSaveAfterComplete() {
    }

    public String getDescription() {
        return "保存后替换流程部门id";
    }

    public String getProvider() {
        return "梁雪冬";
    }

    public String getVersion() {
        return "1.0";
    }

    public void execute(ProcessExecutionContext ctx) throws Exception {
        String bindId = ctx.getProcessInstance().getId();
        BO enterpriseBo1 = SDK.getBOAPI().query("BO_EU_TJHTGLP_SPD").bindId(bindId).detail();
        if (enterpriseBo1 != null) {
            String BMPATH = enterpriseBo1.getString("BMPATH");
            if (!BMPATH.isEmpty()) {
                DBSql.update("update  WFC_PROCESS  SET CREATEUSERDEPTID='" + BMPATH + "'  WHERE ID='" + bindId + "' ");
            }
        }
    }
}
