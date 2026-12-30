package com.tojoy.apps.fygl.event;

import java.math.BigDecimal;
import java.util.List;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListenerInterface;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;
import com.actionsoft.exception.BPMNError;

public class skywXtQrSrTaskAfterComplete extends ExecuteListener implements ExecuteListenerInterface {
    @Override
    public String getDescription() {
        return "业务到款表确认收入，经办人提交单据时触发";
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
            throw new BPMNError("未找到业务到款表主记录，无法确认收入！");
        }
        String strDjbh = boSkysm.getString("DJBH");
        String strYwlx = boSkysm.getString("SKTYPE");
        // 1:收款|2:退款，仅允许这两种业务类型
        if (!"1".equals(strYwlx) && !"2".equals(strYwlx)) {
            throw new BPMNError("业务类型(SKTYPE)为空或不合法[" + strYwlx + "]，无法确认收入！");
        }
        List<BO> lsboYss = ctx.getBOQuery("BO_TJ_YC_YS_S").list();
        BigDecimal bdSumJe = BigDecimal.ZERO;
        if (lsboYss != null) {
            for (BO boYss : lsboYss) {
                if (boYss == null) {
                    continue;
                }
                BigDecimal bdLjTmp;
                // 对款编号
                String strDkbh = boYss.getString("DKBH");
                // 金额
                BigDecimal bdYsje = reqDec(boYss.getString("YSJE"), "确认收入金额");
                BO boYwdk = SDK.getBOAPI().query("BO_TJ_XMDKSJ").addQuery("DKBH=", strDkbh).detail();
                if (boYwdk == null) {
                    throw new BPMNError("未找到对款记录[" + strDkbh + "]，无法确认收入！");
                }
                BigDecimal bdLjqrsrje = dec(boYwdk.getString("LJQRSRJE"));
                // 1:收款|2:退款
                if ("1".equals(strYwlx)) {
                    bdLjTmp = bdLjqrsrje.add(bdYsje);
                    bdSumJe = bdSumJe.add(bdYsje);
                } else {
                    bdLjTmp = bdLjqrsrje.subtract(bdYsje);
                    bdSumJe = bdSumJe.subtract(bdYsje);
                }
                String strUpdSql = "UPDATE BO_TJ_XMDKSJ SET LJQRSRJE=" + bdLjTmp + " where DKBH='" + strDkbh + "'";
                DBSql.update(strUpdSql);
            }
        }
        String strMUpdSql = "update BO_TJ_YC_SKYS_M set QRSRJEHJ=" + bdSumJe + " where DJBH='" + strDjbh + "'";
        DBSql.update(strMUpdSql);
    }

    private BigDecimal dec(String str) {
        if (str == null || str.trim().isEmpty()) {
            return BigDecimal.ZERO;
        }
        return new BigDecimal(str.trim());
    }

    private BigDecimal reqDec(String str, String label) {
        if (str == null || str.trim().isEmpty()) {
            throw new BPMNError("金额[" + label + "]为空，无法确认收入！");
        }
        try {
            return new BigDecimal(str.trim());
        } catch (NumberFormatException e) {
            throw new BPMNError("金额[" + label + "]格式不正确：" + str);
        }
    }

}
