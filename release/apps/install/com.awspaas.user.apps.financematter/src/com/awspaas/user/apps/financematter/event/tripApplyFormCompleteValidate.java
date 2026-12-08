package com.awspaas.user.apps.financematter.event;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListener;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListenerInterface;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.BPMNError;

import java.util.List;

public class tripApplyFormCompleteValidate extends InterruptListener implements InterruptListenerInterface {
    @Override
    public boolean execute(ProcessExecutionContext ctx) throws Exception {
        List<BO> lsTrips = ctx.getBOQuery("BO_EU_ITININFO").list();
        for (BO boTrips : lsTrips) {
            String strTriptype = boTrips.getString("TRIPTYPE");
            // 类型
            if ("XCLX01".equals(strTriptype) || "XCLX02".equals(strTriptype)) {
                // 飞机或者火车
                if (UtilString.isEmpty(boTrips.get("CFCITY_PK"))) {
                    // 出发城市
                    throw new BPMNError("tripApplyFormCompleteValidate01", "出发城市不能为空！");
                }
                if (UtilString.isEmpty(boTrips.get("ARICITY_PK"))) {
                    // 目的城市
                    throw new BPMNError("tripApplyFormCompleteValidate02", "目的城市不能为空！");
                }
                if (UtilString.isEmpty(boTrips.get("GODATE"))) {
                    // 出发日期
                    throw new BPMNError("tripApplyFormCompleteValidate03", "出发日期不能为空！");
                }
                if (UtilString.isEmpty(boTrips.get("BACKDATE"))) {
                    // 返程日期
                    throw new BPMNError("tripApplyFormCompleteValidate04", "返程日期不能为空！");
                }
            } else {
                // 酒店
                if (UtilString.isEmpty(boTrips.get("CICITY_PK"))) {
                    // 入住城市
                    throw new BPMNError("tripApplyFormCompleteValidate05", "入住城市不能为空！");
                }
                if (UtilString.isEmpty(boTrips.get("CIDATE"))) {
                    // 入住时间
                    throw new BPMNError("tripApplyFormCompleteValidate06", "入住时间不能为空！");
                }
            }
        }
        return true;
    }
}
