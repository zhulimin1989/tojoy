package com.tojoy.apps.fygl.event;

import java.util.List;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListenerInterface;
import com.actionsoft.bpms.util.DBSql;

public class updateHtJbr extends ExecuteListener implements ExecuteListenerInterface {
    @Override
    public String getDescription() {
        return "按申请内容，对经办人进行替换处理";
    }

    @Override
    public String getProvider() {
        return "张志东";
    }

    @Override
    public String getVersion() {
        return "1.0";
    }

    @Override
    public void execute(ProcessExecutionContext ctx) throws Exception {
        BO boThMdata = ctx.getBO("BO_TJ_HTJBRTH");
        String strThlx = boThMdata.getString("THLX");
        String strNewJbr = boThMdata.getString("SQRID");
        String strNewJbrDept = boThMdata.getString("SQRDEPTID");
        String[] arrJbrDept = strNewJbrDept.split("/");
        String strOwnership = arrJbrDept[0];
        if ("1".equals(strThlx)) {
            String strJbrArr = boThMdata.getString("OPERATOR_OLD");
            String[] arrJbr = strJbrArr.split(",");
            for (String strJbr : arrJbr) {
                String strUpdSql = "update BO_TJ_HTSQJL set OPERATOR='" + strNewJbr + "',RESP_DEPT='" + strNewJbrDept
                        + "',OWNERSHIP='" + strOwnership + "' where OPERATOR='" + strJbr + "'";
                DBSql.update(strUpdSql);
            }
        } else {
            List<BO> lsBoThRec = ctx.getBOQuery("BO_TJ_HTTHREC").list();
            for (BO boData : lsBoThRec) {
                String strConNo = boData.getString("CON_NO");
                String strUpdByNoSql = "update BO_TJ_HTSQJL set OPERATOR='" + strNewJbr + "',RESP_DEPT='"
                        + strNewJbrDept + "',OWNERSHIP='" + strOwnership + "' where CON_NO='" + strConNo + "'";
                DBSql.update(strUpdByNoSql);
            }
        }
    }

}
