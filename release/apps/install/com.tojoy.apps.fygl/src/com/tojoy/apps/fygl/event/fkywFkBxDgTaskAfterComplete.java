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
import com.actionsoft.sdk.local.SDK;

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

    @Override
    public void execute(ProcessExecutionContext ctx) throws Exception {
        System.out.println("个税付款单日志fkywFkBxDgTaskAfterComplete1111111：");
        String strBindId = ctx.getProcessInstance().getId();
        BO boFkbx = ctx.getBO("BO_TJ_YC_FKBX_M");
        List<BO> lsboFk = ctx.getBOQuery("BO_TJ_YC_FK_S").list();
        String strJsfs = boFkbx.getString("JSFS");
        System.out.println("个税付款单日志fkywFkBxDgTaskAfterComplete222222：");

//        if (!"冲销".equals(strJsfs)) {
            String strScFlg = ctx.getVariable("fkBxDgBranch").toString();
            System.out.println("个税付款单日志strScFlg："+strScFlg);
            BigDecimal bdFkmx = new BigDecimal("0.00");
            ctx.setVariable("fysqBranch", "1");
            for (BO boFk : lsboFk) {
                if (boFk.get("FKMXJE") != null) {
                    bdFkmx = bdFkmx.add(new BigDecimal(boFk.getString("FKMXJE")));
                }
            }
            // 付款金额合计
            SDK.getBOAPI().updateByBindId("BO_TJ_YC_FKBX_M", strBindId, "FKJEHJ", bdFkmx);
            System.out.println("个税付款单日志strScFlg222222："+strScFlg);
            if ("0".equals(strScFlg)) {
                System.out.println("个税付款单日志strScFlg3333："+strScFlg);
                BigDecimal bdBxje = new BigDecimal("0.00");
                if (boFkbx.get("BXJEHJ") != null) {
                    bdBxje = new BigDecimal(boFkbx.getString("BXJEHJ"));
                }
                System.out.println("个税付款单日志日志日志111："+strScFlg);
                String strHtsqId = boFkbx.getString("HTSQID");
                System.out.println("个税付款单日志日志日志strHtsqId："+strHtsqId);
//                BO boHtsq = SDK.getBOAPI().query("BO_TJ_HTSQJL").addQuery("ID=", strHtsqId).detail();
                System.out.println("个税付款单日志日志日志boHtsq：");
//                BigDecimal bdHtyf = new BigDecimal(boHtsq.getString("ZFKZJE"));
//                BigDecimal bdHtKp = new BigDecimal(boHtsq.getString("KPKZJE"));
                BigDecimal bdTmp1 = new BigDecimal("0.00");
                BigDecimal bdTmp2 = new BigDecimal("0.00");
//                System.out.println("个税付款单日志日志日志boHtsq111："+boHtsq.getBindId());
//                if ("1".equals(boFkbx.get("FKTYPE"))) {
//                    bdTmp1 = bdHtyf.add(bdFkmx);
//                }
//                if ("2".equals(boFkbx.get("FKTYPE"))) {
//                    bdTmp1 = bdHtyf.subtract(bdFkmx);
//                }
//                if ("1".equals(boFkbx.get("YFTYPE"))) {
//                    bdTmp2 = bdHtKp.add(bdBxje);
//                }
//                if ("2".equals(boFkbx.get("YFTYPE"))) {
//                    bdTmp2 = bdHtKp.subtract(bdBxje);
//                }
//                System.out.println("个税付款单日志日志日志boHtsq222："+boHtsq.getBindId());
                BO boHtsqjl = new BO();
                boHtsqjl.setId(strHtsqId);
                boHtsqjl.set("ZFKZJE", bdTmp1);
                boHtsqjl.set("KPKZJE", bdTmp2);
                System.out.println("个税付款单日志strScFlg444："+strScFlg);
//                SDK.getBOAPI().update("BO_TJ_HTSQJL", boHtsqjl);
                ctx.setVariable("fkBxDgBranch", "1");
                System.out.println("个税付款单日志strScFlg555："+strScFlg);
            }
//        } else {
//            if (lsboFk.size() > 0) {
//                SDK.getBOAPI().removeByBindId("BO_TJ_YC_FK_S", strBindId);
//                BO boUpd = new BO();
//                boUpd.setBindId(strBindId);
//                boUpd.set("FKTYPE", "");
//                boUpd.set("FKJEHJ", "0");
//                SDK.getBOAPI().updateByBindId("BO_TJ_YC_FKBX_M", boUpd);
//            }
//        }
        System.out.println("个税付款单日志11111111：");
        String strSkdwNm = boFkbx.getString("SKDW"); // 收款单位
        String strFksy = boFkbx.getString("FKSY");
        if ("工资奖金代发户".equals(strSkdwNm) && "工资".equals(strFksy)) {
            System.out.println("个税付款单日志22222：");
            String strGzgsSql = "SELECT BXMXJE FROM BO_TJ_YC_BX_S WHERE FZLRMXXM_PK='SZ0415' AND BINDID='"
                    + strBindId + "'";
            String strGzgs = DBSql.getString(strGzgsSql);
            System.out.println("个税付款单日志33333strGzgs："+strGzgs);
            if (UtilString.isNotEmpty(strGzgs)) {
                BigDecimal bdGzgs = new BigDecimal(strGzgs);
                BigDecimal bdToFs = new BigDecimal("-1");
                bdGzgs = bdGzgs.multiply(bdToFs);
                String strFkdwNm = boFkbx.getString("FKDW"); // 付款单位
                String strJzbmId = ctx.getProcessInstance().getCreateUserDeptId();
                String strUid = ctx.getProcessInstance().getCreateUser();
                System.out.println("个税付款单日志444444：strFkdwNm"+strFkdwNm);
                String title = "代扣代缴工资个税制单-" + strFkdwNm;
                ProcessInstance processInstance = SDK.getProcessAPI()
                        .createProcessInstance("obj_fd6a8933299e4d4481e7dbd75ed0dadc", strUid, strJzbmId, null, title, null);
                TaskInstance taskInst = SDK.getProcessAPI().start(processInstance).fetchActiveTasks()
                        .get(0);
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
                System.out.println("个税付款单日志5555555"+strFkdwNm);
                UserContext uc = ctx.getUserContext();
                SDK.getBOAPI().create("BO_TJ_YC_FK_S", boFks, processInstance, uc);
                SDK.getTaskAPI().completeTask(taskInst.getId(), strUid);
                System.out.println("个税付款单日志6666666"+strFkdwNm);
            }
        }
    }
}
