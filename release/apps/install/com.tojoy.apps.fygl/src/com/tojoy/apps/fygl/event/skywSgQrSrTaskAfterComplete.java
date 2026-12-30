package com.tojoy.apps.fygl.event;

import java.math.BigDecimal;
import java.util.List;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListenerInterface;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.exception.BPMNError;

public class skywSgQrSrTaskAfterComplete extends ExecuteListener implements ExecuteListenerInterface {
    @Override
    public String getDescription() {
        return "应收制单经办人提交单据触发";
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
        BO boSkysm = ctx.getBO("BO_TJ_YC_SKYS_M");
        if (boSkysm == null) {
            throw new BPMNError("未找到业务到款表主记录，无法提交应收制单！");
        }
        String strDjbh = boSkysm.getString("DJBH");
        String strYwlx = boSkysm.getString("SKTYPE");
        // 1:收款|2:退款，仅允许这两种业务类型
        if (!"1".equals(strYwlx) && !"2".equals(strYwlx)) {
            throw new BPMNError("业务类型(SKTYPE)为空或不合法[" + strYwlx + "]，无法提交应收制单！");
        }
        List<BO> lsboYss = ctx.getBOQuery("BO_TJ_YC_YS_S").list();
        BigDecimal bdSumJe = BigDecimal.ZERO;
        if (lsboYss != null) {
            for (BO boYss : lsboYss) {
                if (boYss == null) {
                    continue;
                }
                // 金额
                BigDecimal bdYsje = reqDec(boYss.getString("YSJE"), "应收金额");
                // 1:收款|2:退款
                if ("1".equals(strYwlx)) {
                    bdSumJe = bdSumJe.add(bdYsje);
                } else {
                    bdSumJe = bdSumJe.subtract(bdYsje);
                }
            }
        }
        String strMUpdSql = "update BO_TJ_YC_SKYS_M set QRSRJEHJ=" + bdSumJe + " where DJBH='" + strDjbh + "'";
        DBSql.update(strMUpdSql);
    }

    private BigDecimal reqDec(String str, String label) {
        if (str == null || str.trim().isEmpty()) {
            throw new BPMNError("金额[" + label + "]为空，无法提交应收制单！");
        }
        try {
            return new BigDecimal(str.trim());
        } catch (NumberFormatException e) {
            throw new BPMNError("金额[" + label + "]格式不正确：" + str);
        }
    }
}
