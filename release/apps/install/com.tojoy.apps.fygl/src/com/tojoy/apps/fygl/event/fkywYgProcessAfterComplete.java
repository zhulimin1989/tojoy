package com.tojoy.apps.fygl.event;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;

import java.math.BigDecimal;

public class fkywYgProcessAfterComplete extends ExecuteListener {

    @Override
    public String getDescription() {
        return "员工付款业务的流程完成（结束）后，补偿触发";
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
        String strYggzjf = boYgfk.getString("YGGZJF"); // 工作经费
        if ("1".equals(strYggzjf)) {
            String strYgbh = boYgfk.getString("YGBH"); // 员工编号
            BigDecimal bdSqed = new BigDecimal(boYgfk.getString("FKJEHJ")); // 付款金额合计
            String strGzjfSql = "select EDSY_FLD3,EDSY_FLD4,EDSY_FLD5,EDSY_FLD6 from BO_EU_RYFL_EDSY where EDSY_FLD2='" + strYgbh + "'";
            RowMap rmGzjf = DBSql.getMap(strGzjfSql, new Object[]{});
            String strState = ctx.getProcessInstance().getControlState();
            BigDecimal bdFfed = new BigDecimal(rmGzjf.getString("EDSY_FLD3")); // 发放额度
            BigDecimal bdZyed = new BigDecimal(rmGzjf.getString("EDSY_FLD4")); // 占用额度
            BigDecimal bdYbxed = new BigDecimal(rmGzjf.getString("EDSY_FLD5")); // 已报销额度
            BigDecimal bdYe = new BigDecimal("0.00"); // 余额
            // 占用额度计算
            bdZyed = bdZyed.subtract(bdSqed);
            // 结束(正常)
            if ("end".equals(strState)) {
                // 已报销额度计算
                bdYbxed = bdYbxed.add(bdSqed);
                // 余额计算
                bdYe = bdFfed.subtract(bdZyed);
                bdYe = bdYe.subtract(bdYbxed);
            }
            // 终止
            if ("terminate".equals(strState)) {
                // 余额计算
                bdYe = bdFfed.subtract(bdZyed);
            }
            // 流程结束后反写额度使用状况表
            String strUpdSql = "update BO_EU_RYFL_EDSY set EDSY_FLD4=" + bdZyed + ",EDSY_FLD5=" + bdYbxed + ",EDSY_FLD6=" + bdYe + " where EDSY_FLD2='" + strYgbh + "'";
            DBSql.update(strUpdSql);
        }
    }
}
