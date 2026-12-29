package com.awspaas.user.apps.tjhtgl.event;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListenerInterface;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.sdk.local.SDK;
import com.awspaas.user.apps.tjhtgl.util.tjhtglUtil;

import java.math.BigDecimal;
import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public class htlsTaskAfterComplete extends ExecuteListener implements ExecuteListenerInterface {

    private static final Logger log = LoggerFactory.getLogger(htlsTaskAfterComplete.class);

    public htlsTaskAfterComplete() {
    }

    public String getDescription() {
        return "流程结束后更新合同历史记录";
    }

    public String getProvider() {
        return "梁雪冬";
    }

    public String getVersion() {
        return "1.0";
    }

    public void execute(ProcessExecutionContext ctx) throws Exception {
        String bindId = ctx.getProcessInstance().getId();
        BO enterpriseBo1 = (BO) SDK.getBOAPI().query("BO_EU_TJHTGLP_SPD").bindId(bindId).detail();
        if (enterpriseBo1 == null) {
            log.warn("htlsTaskAfterComplete: 未找到合同主表记录 bindId={}", bindId);
            return;
        }
        String SPDH = enterpriseBo1.getString("SPDH");
        String APPLY_TYPE = enterpriseBo1.getString("APPLY_TYPE");
        String SQLX = enterpriseBo1.getString("SQLX");
        if ("补充".equals(SQLX) && UtilString.isEmpty(APPLY_TYPE)) {
            DBSql.update("update BO_EU_TJHTGLP_SPD set APPLY_TYPE='1' where bindid=?", new Object[]{bindId});
        }

        BigDecimal zfphjAmt = tjhtglUtil.toBigDecimal(enterpriseBo1.get("ZFPHJ_AMT"));
        BigDecimal occurredAmt = tjhtglUtil.toBigDecimal(enterpriseBo1.get("OCCURRED_AMT"));
        BigDecimal kyye = zfphjAmt.subtract(occurredAmt);
        DBSql.update("update BO_EU_TJHTGLP_SPD set KYYE=? where bindid=?",
                new Object[]{tjhtglUtil.amountToString(kyye), bindId});

        String BGJLSX = enterpriseBo1.getString("BGJLSX");
        log.info("htlsTaskAfterComplete: bindId={} BGJLSX={}", bindId, BGJLSX);
        List<RowMap> dictRowMaps = DBSql.getMaps("SELECT * FROM BO_EU_TJHTGLP_SPD where BINDID=?", new Object[]{bindId});
        if (dictRowMaps != null && !dictRowMaps.isEmpty()) {
            RowMap enterpriseBo = dictRowMaps.get(0);
            String OPERATOR = enterpriseBo.getString("OPERATOR");
            String MA_CON_NO = enterpriseBo.getString("MA_CON_NO");
            String CON_NO = enterpriseBo.getString("CON_NO");
            String APV_BINDID = enterpriseBo.getString("BINDID");
            String CHANGE_DATE = enterpriseBo.getString("CREATEDATE");
            BO bo = new BO();
            bo.set("OPERATOR", OPERATOR);
            bo.set("MA_CON_NO", MA_CON_NO);
            bo.set("CON_NO", CON_NO);
            bo.set("APV_BINDID", APV_BINDID);
            bo.set("CHANGE_DATE", CHANGE_DATE);
            bo.set("F_DZOYZRBJ", BGJLSX);
            bo.set("SPDH", SPDH);
            SDK.getBOAPI().create("BO_EU_TJHTGLS_BGR", bo, bindId, null);
            log.info("htlsTaskAfterComplete: 完成 bindId={}", bindId);
        }

        List<RowMap> ownershipRows = DBSql.getMaps(
                "SELECT OWNERSHIP,JBRBMNM,BINDID FROM VIEW_EU_TJHTGLP_SPD WHERE OWNERSHIP IS NULL AND BINDID=?",
                new Object[]{bindId});
        if (ownershipRows != null && !ownershipRows.isEmpty()) {
            for (RowMap enterpriseBo : ownershipRows) {
                String rowBindId = enterpriseBo.getString("BINDID");
                if (UtilString.isEmpty(rowBindId)) {
                    rowBindId = bindId;
                }
                String JBRBMNM = enterpriseBo.getString("JBRBMNM");
                if (UtilString.isEmpty(JBRBMNM)) {
                    continue;
                }
                String OWNERSHIP = DBSql.getString(
                        "SELECT id FROM ORGDEPARTMENT WHERE INSTR(?, DEPARTMENTNAME)>0 AND PARENTDEPARTMENTID='0'",
                        new Object[]{JBRBMNM});
                if (UtilString.isEmpty(OWNERSHIP)) {
                    log.warn("htlsTaskAfterComplete: 未匹配到归属部门 JBRBMNM={} bindId={}", JBRBMNM, rowBindId);
                    continue;
                }
                DBSql.update("UPDATE BO_EU_TJHTGLP_SPD SET OWNERSHIP=? WHERE BINDID=?", new Object[]{OWNERSHIP, rowBindId});
                DBSql.update("UPDATE BO_TJ_HTSQJL SET OWNERSHIP=? WHERE BINDID=?", new Object[]{OWNERSHIP, rowBindId});
            }
        }
    }
}
