package com.awspaas.user.apps.tjhtgl.event;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListener;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListenerInterface;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.exception.BPMNError;

public class HtJbrFormCompleteValidate extends InterruptListener implements InterruptListenerInterface {

    public HtJbrFormCompleteValidate() {
    }

    public String getDescription() {
        return "经办人提交时，校验表单";
    }

    public String getProvider() {
        return "梁雪冬";
    }

    public String getVersion() {
        return "1.0";
    }

    public boolean execute(ProcessExecutionContext ctx) throws Exception {
        BO boHtjbrth = ctx.getBO("BO_EU_HTJBRZB");
        String strBindId = ctx.getProcessInstance().getId();
        String OPERATOR_OLD = boHtjbrth.getString("OPERATOR_OLD");
        String OPERATOR_NEW = boHtjbrth.getString("OPERATOR_NEW");
        String strThlx = boHtjbrth.getString("THLX");
        if (OPERATOR_OLD.equals(OPERATOR_NEW)) {
            throw new BPMNError("工作交接人，工作接受人 不能为一个人！");
        } else {
            if (strThlx.equals("2")) {
                String htNUM = DBSql.getString("SELECT COUNT(*) FROM BO_EU_HTJBRJJZB  where  BINDID = '" + strBindId + "'");
                if (htNUM.equals("0")) {
                    throw new BPMNError("请选择需要交接的合同！");
                }
                String htjy = DBSql.getString("SELECT COUNT(*) FROM BO_EU_HTJBRJJZB  where  OPERATOR_OLD <> '" + OPERATOR_NEW + "'  and BINDID = '" + strBindId + "'");
                if (!htjy.equals("0")) {
                    throw new BPMNError("请删除不属于工作交接人的合同！");
                }
            }
            return true;
        }
    }
}
