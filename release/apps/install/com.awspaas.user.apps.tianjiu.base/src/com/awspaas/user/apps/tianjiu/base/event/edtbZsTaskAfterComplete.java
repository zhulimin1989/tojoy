package com.awspaas.user.apps.tianjiu.base.event;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListenerInterface;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.ProcessInstance;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.TaskInstance;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.sdk.local.SDK;
import com.actionsoft.sdk.local.api.LogAPI;

import java.math.BigDecimal;
import java.util.List;

public class edtbZsTaskAfterComplete extends ExecuteListener implements ExecuteListenerInterface {
    private static final String EDSY_PROCESS_DEFID = "obj_2f2af9c45a53420bade35d1f9350a813";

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
        if (!SDK.getTaskAPI().isChoiceActionMenu(ctx.getTaskInstance(), "同意")) {
            return;
        }
        List<BO> lsRyfl = ctx.getBOQuery("BO_EU_RYFL_EDFF").list();
        if (lsRyfl == null || lsRyfl.isEmpty()) {
            return;
        }
        for (BO boRyfl : lsRyfl) {
            if (boRyfl == null) {
                continue;
            }
            String strRybm = boRyfl.getString("EDFF_FLD3"); // 人员编码
            if (UtilString.isEmpty(strRybm) || UtilString.isEmpty(strRybm.trim())) {
                LogAPI.getLogger(edtbZsTaskAfterComplete.class).warn("额度使用状况更新跳过缺少人员编码的记录");
                continue;
            }
            strRybm = strRybm.trim();
            BigDecimal bRzje = parseAmount(boRyfl.get("EDFF_FLD6")); // 入账金额
            // 使用数据库原子累加，避免并发读取-修改-写回导致额度丢失更新
            int updated = DBSql.update(
                    "update BO_EU_RYFL_EDSY set EDSY_FLD3=NVL(EDSY_FLD3,0)+?, EDSY_FLD6=NVL(EDSY_FLD6,0)+? where EDSY_FLD2=?",
                    new Object[]{bRzje, bRzje, strRybm});
            if (updated == 0) {
                BO boEssyInsertTmp = new BO();
                boEssyInsertTmp.set("EDSY_FLD1", boRyfl.getString("EDFF_FLD2")); // 姓名
                boEssyInsertTmp.set("EDSY_FLD2", strRybm); // 人员编码
                boEssyInsertTmp.set("EDSY_FLD3", bRzje); // 发放额度
                boEssyInsertTmp.set("EDSY_FLD4", new BigDecimal("0.00")); // 占用额度
                boEssyInsertTmp.set("EDSY_FLD5", new BigDecimal("0.00")); // 已报销额度
                boEssyInsertTmp.set("EDSY_FLD6", bRzje); // 余额
                ProcessInstance processInstance = SDK.getProcessAPI().createProcessInstance(EDSY_PROCESS_DEFID,
                        "admin", "额度使用状况数据创建");
                if (processInstance != null) {
                    List<TaskInstance> activeTasks = SDK.getProcessAPI().start(processInstance).fetchActiveTasks();
                    SDK.getProcessAPI().setTrash(processInstance.getId(), false);
                    if (activeTasks != null && !activeTasks.isEmpty()) {
                        SDK.getTaskAPI().setTrash(activeTasks.get(0).getId(), false);
                    }
                }
                UserContext uc = UserContext.fromUID("admin");
                SDK.getBOAPI().create("BO_EU_RYFL_EDSY", boEssyInsertTmp, processInstance, uc);
            }
        }
    }

    private static BigDecimal parseAmount(Object value) {
        if (value == null) {
            return BigDecimal.ZERO;
        }
        String str = String.valueOf(value).trim();
        if (str.isEmpty()) {
            return BigDecimal.ZERO;
        }
        try {
            return new BigDecimal(str);
        } catch (NumberFormatException ex) {
            LogAPI.getLogger(edtbZsTaskAfterComplete.class).warn("额度使用状况更新入账金额格式非法,按0处理,value=" + str);
            return BigDecimal.ZERO;
        }
    }
}
