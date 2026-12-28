package com.tojoy.apps.fygl.event;

import java.math.BigDecimal;
import java.util.List;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListenerInterface;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;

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
        String strDjbh = boSkysm.getString("DJBH");
        String strYwlx = boSkysm.getString("SKTYPE");
        List<BO> lsboYss = ctx.getBOQuery("BO_TJ_YC_YS_S").list();
        BigDecimal bdSumJe = BigDecimal.ZERO;
        for (BO boYss : lsboYss) {
            BigDecimal bdLjTmp;
            // 对款编号
            String strDkbh = boYss.getString("DKBH");
            // 金额
            BigDecimal bdYsje = new BigDecimal(boYss.getString("YSJE"));
            BO boYwdk = SDK.getBOAPI().query("BO_TJ_XMDKSJ").addQuery("DKBH=", strDkbh).detail();
            String strLjqrsrje = boYwdk.getString("LJQRSRJE");
            BigDecimal bdLjqrsrje = new BigDecimal(strLjqrsrje);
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
        String strMUpdSql = "update BO_TJ_YC_SKYS_M set QRSRJEHJ=" + bdSumJe + " where DJBH='" + strDjbh + "'";
        DBSql.update(strMUpdSql);
    }

}
