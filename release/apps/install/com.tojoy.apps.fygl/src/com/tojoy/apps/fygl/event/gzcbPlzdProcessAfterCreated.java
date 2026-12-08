package com.tojoy.apps.fygl.event;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.ProcessInstance;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.TaskInstance;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.sdk.local.SDK;

import java.math.BigDecimal;

public class gzcbPlzdProcessAfterCreated extends ExecuteListener {
    @Override
    public String getDescription() {
        return "工资报销批量制单后，自动发起代扣代缴工资个税付款单";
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
        String strBindId = ctx.getProcessInstance().getId();
        BO boFkbx = ctx.getBO("BO_TJ_YC_FKBX_M");
        String strSkdwNm = boFkbx.getString("SKDW"); // 收款单位
        String strFksy = boFkbx.getString("FKSY");
        if ("工资奖金代发户".equals(strSkdwNm) && "工资".equals(strFksy)) {
            String strGzgsSql = "SELECT BXMXJE FROM BO_TJ_YC_BX_S WHERE FZLRMXXM_PK='SZ0415' AND BINDID='"
                    + strBindId + "'";
            String strGzgs = DBSql.getString(strGzgsSql);
            if (UtilString.isNotEmpty(strGzgs)) {
                BigDecimal bdGzgs = new BigDecimal(strGzgs);
                BigDecimal bdToFs = new BigDecimal("-1");
                bdGzgs = bdGzgs.multiply(bdToFs);
                String strFkdwNm = boFkbx.getString("FKDW"); // 付款单位
                String strJzbmId = ctx.getProcessInstance().getCreateUserDeptId();
                String strUid = ctx.getProcessInstance().getCreateUser();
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
                        .addNewData("FKJEHJ", bdGzgs)
                        .addNewData("BXJEHJ", "0.00").exec();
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
            }
        }
    }
}
