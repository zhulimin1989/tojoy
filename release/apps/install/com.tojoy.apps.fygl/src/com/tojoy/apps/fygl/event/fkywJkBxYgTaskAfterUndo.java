package com.tojoy.apps.fygl.event;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListenerInterface;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;

import java.math.BigDecimal;

public class fkywJkBxYgTaskAfterUndo extends ExecuteListener implements ExecuteListenerInterface {

    @Override
    public String getDescription() {
        return "员工借款与报销流程经办人收回单据后，合算付款金额合计";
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
        BO boYgfk = ctx.getBO("BO_TJ_YC_FKBX_M");
        if (boYgfk != null) {
            String strYggzjf = boYgfk.getString("YGGZJF"); // 工作经费
            if ("1".equals(strYggzjf)) {
                String strYgbh = boYgfk.getString("YGBH"); // 员工编号
                BigDecimal bdSqed = new BigDecimal(boYgfk.getString("FKJEHJ")); // 付款金额合计
                String strGzjfSql = "select EDSY_FLD3,EDSY_FLD4,EDSY_FLD5 from BO_EU_RYFL_EDSY where EDSY_FLD2='" + strYgbh + "'";
                RowMap rmGzjf = DBSql.getMap(strGzjfSql, new Object[]{});
                BigDecimal bdFfed = new BigDecimal(rmGzjf.getString("EDSY_FLD3")); // 发放额度
                BigDecimal bdZyed = new BigDecimal(rmGzjf.getString("EDSY_FLD4")); // 占用额度
                BigDecimal bdYbxed = new BigDecimal(rmGzjf.getString("EDSY_FLD5")); // 已报销额度
                BigDecimal bdZyedJsTmp = bdZyed.subtract(bdSqed); // 已经累计的申请额度加本单的申请额度
                BigDecimal bdYe = new BigDecimal("0.00"); // 余额
                bdYe = bdFfed.subtract(bdYbxed);
                bdYe = bdYe.subtract(bdZyedJsTmp);
                // 更新本单申请额度到额度使用状态表
                String strUpdSql = "update BO_EU_RYFL_EDSY set EDSY_FLD4=" + bdZyedJsTmp + ",EDSY_FLD6=" + bdYe + " where EDSY_FLD2='" + strYgbh + "'";
                DBSql.update(strUpdSql);
            }
        }
    }
}
