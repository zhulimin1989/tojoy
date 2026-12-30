package com.tojoy.apps.fygl.event;

import java.math.BigDecimal;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListenerInterface;
import com.actionsoft.sdk.local.SDK;

public class fkywDgJbrTaskAfterUndo extends ExecuteListener implements ExecuteListenerInterface {
    @Override
    public String getDescription() {
        return "付款与报销单经办人收回后，收回补偿处理";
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
        BO boFkbx = ctx.getBO("BO_TJ_YC_FKBX_M");
        if (boFkbx == null) {
            return;
        }
        BigDecimal bdFkje = dec(boFkbx.getString("FKJEHJ"));
        BigDecimal bdBxje = dec(boFkbx.getString("BXJEHJ"));
        String strHtsqId = boFkbx.getString("HTSQID");
        BO boHtsq = SDK.getBOAPI().query("BO_TJ_HTSQJL").addQuery("ID=", strHtsqId).detail();
        if (boHtsq == null) {
            return;
        }
        BigDecimal bdHtyf = dec(boHtsq.getString("ZFKZJE"));
        BigDecimal bdHtKp = dec(boHtsq.getString("KPKZJE"));

        //仅 FKTYPE/YFTYPE 命中 1/2 时调整对应控制金额；未知/空类型保留原值
        BigDecimal bdTmp1 = bdHtyf;
        BigDecimal bdTmp2 = bdHtKp;
        if ("1".equals(boFkbx.get("FKTYPE"))) {
            bdTmp1 = bdHtyf.subtract(bdFkje);
        }
        if ("2".equals(boFkbx.get("FKTYPE"))) {
            bdTmp1 = bdHtyf.add(bdFkje);
        }
        if ("1".equals(boFkbx.get("YFTYPE"))) {
            bdTmp2 = bdHtKp.subtract(bdBxje);
        }
        if ("2".equals(boFkbx.get("YFTYPE"))) {
            bdTmp2 = bdHtKp.add(bdBxje);
        }
        BO boHtsqjl = new BO();
        boHtsqjl.setId(strHtsqId);
        boHtsqjl.set("ZFKZJE", bdTmp1);
        boHtsqjl.set("KPKZJE", bdTmp2);
        SDK.getBOAPI().update("BO_TJ_HTSQJL", boHtsqjl);
    }

    private static BigDecimal dec(String v) {
        if (v == null || v.trim().isEmpty() || "null".equalsIgnoreCase(v.trim())) {
            return BigDecimal.ZERO;
        }
        try {
            return new BigDecimal(v.trim());
        } catch (RuntimeException ex) {
            return BigDecimal.ZERO;
        }
    }

}
