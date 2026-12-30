package com.tojoy.apps.fygl.event;

import java.math.BigDecimal;
import java.util.List;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListenerInterface;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.ProcessInstance;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.TaskInstance;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.BPMNError;
import com.actionsoft.sdk.local.SDK;
import com.actionsoft.sdk.local.api.LogAPI;
import com.tojoy.apps.fygl.util.AmountUtils;

public class fkywFkBxDgTaskAfterComplete extends ExecuteListener implements ExecuteListenerInterface {

    @Override
    public String getDescription() {
        return "付款与报销单提交数据后，合算付款金额合计";
    }

    @Override
    public String getProvider() {
        return "张志东";
    }

    @Override
    public String getVersion() {
        return "1.0";
    }

    private BigDecimal dec(Object value) {
        try {
            return AmountUtils.dec(value);
        } catch (Exception e) {
            return BigDecimal.ZERO;
        }
    }

    private String getVariableString(ProcessExecutionContext ctx, String name) {
        Object value = ctx.getVariable(name);
        return value == null ? null : String.valueOf(value);
    }

    @Override
    public void execute(ProcessExecutionContext ctx) throws Exception {
        String strBindId = ctx.getProcessInstance().getId();
        BO boFkbx = ctx.getBO("BO_TJ_YC_FKBX_M");
        if (boFkbx == null) {
            throw new BPMNError("fygl", "未找到付款报销主表数据");
        }
        List<BO> lsboFk = ctx.getBOQuery("BO_TJ_YC_FK_S").list();
        String strScFlg = getVariableString(ctx, "fkBxDgBranch");
        if (strScFlg == null || strScFlg.trim().isEmpty()) {
            strScFlg = "0";
        }
        BigDecimal bdFkje = dec(boFkbx.get("FKJEHJ"));
        BigDecimal bdFkmx = BigDecimal.ZERO;
        ctx.setVariable("fysqBranch", "1");
        if (lsboFk != null) {
            for (BO boFk : lsboFk) {
                if (boFk != null && boFk.get("FKMXJE") != null && !UtilString.isEmpty(boFk.getString("FKMXJE"))) {
                    bdFkmx = bdFkmx.add(dec(boFk.getString("FKMXJE")));
                }
            }
        }
        // 付款金额合计
        SDK.getBOAPI().updateByBindId("BO_TJ_YC_FKBX_M", strBindId, "FKJEHJ", bdFkmx);
        if ("0".equals(strScFlg)) {
            BigDecimal bdBxje = dec(boFkbx.get("BXJEHJ"));
            String strHtsqId = boFkbx.getString("HTSQID");
            if (!UtilString.isEmpty(strHtsqId)) {
                BO boHtsq = SDK.getBOAPI().query("BO_TJ_HTSQJL").addQuery("ID=", strHtsqId).detail();
                if (boHtsq == null) {
                    throw new BPMNError("fygl", "未找到合同申请记录[" + strHtsqId + "]");
                }
                BigDecimal bdTmp1 = dec(boHtsq.get("ZFKZJE"));
                BigDecimal bdTmp2 = dec(boHtsq.get("KPKZJE"));
                // 与驳回/收回补偿逻辑相反：首次提交时占用合同支付累计和发票累计金额
                if ("1".equals(boFkbx.get("FKTYPE"))) {
                    bdTmp1 = bdTmp1.add(bdFkmx);
                }
                if ("2".equals(boFkbx.get("FKTYPE"))) {
                    bdTmp1 = bdTmp1.subtract(bdFkmx);
                }
                if ("1".equals(boFkbx.get("YFTYPE"))) {
                    bdTmp2 = bdTmp2.add(bdBxje);
                }
                if ("2".equals(boFkbx.get("YFTYPE"))) {
                    bdTmp2 = bdTmp2.subtract(bdBxje);
                }
                BO boHtsqjl = new BO();
                boHtsqjl.setId(strHtsqId);
                boHtsqjl.set("ZFKZJE", bdTmp1);
                boHtsqjl.set("KPKZJE", bdTmp2);
                SDK.getBOAPI().update("BO_TJ_HTSQJL", boHtsqjl);
            }
            ctx.setVariable("fkBxDgBranch", "1");
        }
        // 收款单位
        String strSkdwNm = boFkbx.getString("SKDW");
        String strFksy = boFkbx.getString("FKSY");
        if ("工资奖金代发户".equals(strSkdwNm) && "工资".equals(strFksy)) {
            // 同一流程只生成一次代扣代缴工资个税制单，避免任务重复执行产生重复流程
            String strTaxCreated = getVariableString(ctx, "fkBxDgTaxCreated");
            if (!"1".equals(strTaxCreated)) {
                String strGzgsSql = "SELECT SUM(BXMXJE) AS BXMXJE FROM BO_TJ_YC_BX_S WHERE FZLRMXXM_PK='SZ0415' AND BINDID=?";
                String strGzgs = DBSql.getString(strGzgsSql, new Object[]{strBindId});
                if (UtilString.isNotEmpty(strGzgs)) {
                    BigDecimal bdGzgs = dec(strGzgs).multiply(new BigDecimal("-1"));
                    // 付款单位
                    String strFkdwNm = boFkbx.getString("FKDW");
                    String strJzbmId = ctx.getProcessInstance().getCreateUserDeptId();
                    String strUid = ctx.getProcessInstance().getCreateUser();
                    String title = "代扣代缴工资个税制单-" + strFkdwNm;
                    ProcessInstance processInstance = null;
                    try {
                        processInstance = SDK.getProcessAPI()
                                .createProcessInstance("obj_fd6a8933299e4d4481e7dbd75ed0dadc", strUid, strJzbmId, null, title, null);
                        List<TaskInstance> activeTasks = SDK.getProcessAPI().start(processInstance).fetchActiveTasks();
                        if (activeTasks == null || activeTasks.isEmpty()) {
                            throw new BPMNError("fygl", "代扣代缴工资个税制单流程启动后未找到待办任务");
                        }
                        TaskInstance taskInst = activeTasks.get(0);
                        SDK.getProcessAPI().setTrash(processInstance.getId(), false);
                        SDK.getTaskAPI().setTrash(taskInst.getId(), false);
                        SDK.getBOAPI().query("BO_TJ_YC_FKBX_M").bindId(strBindId)
                                .copyTo("BO_TJ_YC_FKBX_M", processInstance)
                                .removeMapping("DJBH")
                                .removeMapping("YFTYPE")
                                .addNewData("FKSY", "税费支出")
                                .addNewData("SKDW", "税务扣款专户")
                                .addNewData("SKDW_PK", "SWKKZH")
                                .addNewData("FKJEHJ", bdGzgs)
                                .addNewData("BXJEHJ", "0.00")
                                .addNewData("SKDWZH", "SWKKZH")
                                .addNewData("SKYGZH", "SWKKZH")
                                .addNewData("JSFS", "网银支付").exec();
                        BO boFks = new BO();
                        boFks.set("FKYT", "代扣代缴工资个税"); // 用途
                        boFks.set("FKYT_PK", "YT-LC160106-01"); // 用途PK
                        boFks.set("FKMXJE", bdGzgs); // 明细金额
                        boFks.set("XJLMXXM", "职工薪酬代扣代缴-工资个人所得税"); // 业务类型
                        boFks.set("XJLMXXM_PK", "SZ0415"); // 业务类型PK
                        boFks.set("XMMC", "无"); // 项目名称
                        boFks.set("XMMC_PK", "XM180010001"); // 项目名称PK
                        UserContext uc = ctx.getUserContext();
                        SDK.getBOAPI().create("BO_TJ_YC_FK_S", boFks, processInstance, uc);
                        SDK.getTaskAPI().completeTask(taskInst.getId(), strUid);
                        ctx.setVariable("fkBxDgTaxCreated", "1");
                    } catch (Exception ex) {
                        if (processInstance != null) {
                            try {
                                SDK.getProcessAPI().deleteById(processInstance.getId(), strUid);
                            } catch (Exception cleanupEx) {
                                LogAPI.getLogger(this.getClass()).error("清理代扣代缴工资个税制单流程失败:" + cleanupEx.getMessage(), cleanupEx);
                            }
                        }
                        throw ex;
                    }
                }
            }
        }
    }
}
