package com.awspaas.user.apps.tianjiu.base.event;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListenerInterface;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.ProcessInstance;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.sdk.local.SDK;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

public class edtbZsTaskAfterComplete extends ExecuteListener implements ExecuteListenerInterface {
    @Override
    public String getDescription() {
        return "终审人同意后更新额度使用状况表";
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
        if (SDK.getTaskAPI().isChoiceActionMenu(ctx.getTaskInstance(), "同意")) {
            List<BO> lsRyfl = ctx.getBOQuery("BO_EU_RYFL_EDFF").list();
            if (lsRyfl.size() > 0) {
                for (BO boRyfl : lsRyfl) {
                    String strRybm = boRyfl.getString("EDFF_FLD3"); // 人员编码
                    String strRzje = "0";
                    if (!UtilString.isEmpty(boRyfl.get("EDFF_FLD6"))) {
                        strRzje = boRyfl.getString("EDFF_FLD6"); // 入账金额
                    }
                    // 额度使用状况
                    BO boEdsy = SDK.getBOAPI().getByKeyField("BO_EU_RYFL_EDSY", "EDSY_FLD2", strRybm);
                    if (boEdsy != null) {
                        String strFfed = boEdsy.getString("EDSY_FLD3"); // 发放额度
                        String strZyed = boEdsy.getString("EDSY_FLD4"); // 占用额度
                        String strYe = boEdsy.getString("EDSY_FLD6"); // 余额

                        BigDecimal bRzje = new BigDecimal(strRzje);
                        BigDecimal bFfed = new BigDecimal(strFfed);
                        BigDecimal bYe = new BigDecimal(strYe);
                        BigDecimal bTmpFfed = bFfed.add(bRzje);
                        BigDecimal bTmpYe = bYe.add(bRzje);
                        String strUpdRzSql = "update BO_EU_RYFL_EDSY set EDSY_FLD3='"
                                + bTmpFfed + "',EDSY_FLD6='"
                                + bTmpYe + "' where EDSY_FLD2='"
                                + strRybm + "'";
                        DBSql.update(strUpdRzSql);
                    } else {
                        BO boEssyInsertTmp = new BO();
                        boEssyInsertTmp.set("EDSY_FLD1", boRyfl.getString("EDFF_FLD2")); // 姓名
                        boEssyInsertTmp.set("EDSY_FLD2", boRyfl.getString("EDFF_FLD3")); // 人员编码
                        boEssyInsertTmp.set("EDSY_FLD3", strRzje); // 发放额度
                        boEssyInsertTmp.set("EDSY_FLD4", new BigDecimal("0.00")); // 占用额度
                        boEssyInsertTmp.set("EDSY_FLD5", new BigDecimal("0.00")); // 已报销额度
                        boEssyInsertTmp.set("EDSY_FLD6", strRzje); // 余额
                        ProcessInstance processInstance = null;
                        processInstance = SDK.getProcessAPI().createProcessInstance("obj_2f2af9c45a53420bade35d1f9350a813", "admin", "额度使用状况数据创建");
                        UserContext uc = UserContext.fromUID("admin");
                        SDK.getBOAPI().create("BO_EU_RYFL_EDSY", boEssyInsertTmp, processInstance, uc);
                    }
                }
            }
        }
    }
}
