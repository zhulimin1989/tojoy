package com.tojoy.apps.fygl.event;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;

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

    private static BigDecimal dec(String v) {
        if (UtilString.isEmpty(v)) {
            return BigDecimal.ZERO;
        }
        try {
            return new BigDecimal(v.trim());
        } catch (RuntimeException ex) {
            return BigDecimal.ZERO;
        }
    }

    @Override
    public void execute(ProcessExecutionContext ctx) throws Exception {
        BO boYgfk = ctx.getBO("BO_TJ_YC_FKBX_M");
        String strYggzjf = boYgfk.getString("YGGZJF"); // 工作经费
        if ("1".equals(strYggzjf)) {
            String strYgbh = boYgfk.getString("YGBH"); // 员工编号
            BigDecimal bdSqed = dec(boYgfk.getString("FKJEHJ")); // 付款金额合计
            String strGzjfSql = "select EDSY_FLD3,EDSY_FLD4,EDSY_FLD5,EDSY_FLD6 from BO_EU_RYFL_EDSY where EDSY_FLD2=?";
            RowMap rmGzjf = DBSql.getMap(strGzjfSql, new Object[]{strYgbh});
            if (rmGzjf == null) {
                return;
            }
            String strState = ctx.getProcessInstance().getControlState();
            //非终态（end/terminate）不更新额度表，避免把余额 EDSY_FLD6 写回 0
            if (!"end".equals(strState) && !"terminate".equals(strState)) {
                return;
            }
            BigDecimal bdFfed = dec(rmGzjf.getString("EDSY_FLD3")); // 发放额度
            BigDecimal bdZyed = dec(rmGzjf.getString("EDSY_FLD4")); // 占用额度
            BigDecimal bdYbxed = dec(rmGzjf.getString("EDSY_FLD5")); // 已报销额度
            BigDecimal bdYe = BigDecimal.ZERO; // 余额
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
            // 终止：占用额度释放，但已报销额度仍需从余额中扣除
            if ("terminate".equals(strState)) {
                // 余额计算
                bdYe = bdFfed.subtract(bdZyed).subtract(bdYbxed);
            }
            // 流程结束后反写额度使用状况表
            String strUpdSql = "update BO_EU_RYFL_EDSY set EDSY_FLD4=?,EDSY_FLD5=?,EDSY_FLD6=? where EDSY_FLD2=?";
            DBSql.update(strUpdSql, new Object[]{bdZyed, bdYbxed, bdYe, strYgbh});
        }
    }
}
