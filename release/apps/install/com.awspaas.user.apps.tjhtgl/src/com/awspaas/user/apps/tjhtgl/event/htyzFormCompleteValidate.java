package com.awspaas.user.apps.tjhtgl.event;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListener;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListenerInterface;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.BPMNError;
import com.actionsoft.sdk.local.SDK;
import java.math.BigDecimal;

public class htyzFormCompleteValidate extends InterruptListener implements InterruptListenerInterface {

    public htyzFormCompleteValidate() {
    }

    public String getDescription() {
        return "经办人提交时进行流程表单办理前校验";
    }

    public String getProvider() {
        return "梁雪冬";
    }

    public String getVersion() {
        return "2.0";
    }

    public boolean execute(ProcessExecutionContext ctx) throws Exception {
        BO boHtzb = ctx.getBO("BO_EU_TJHTGLP_SPD");
        String bindId = ctx.getProcessInstance().getId();
        String strHtamt = "";
        BigDecimal bdZero = new BigDecimal("0.00");
        if (UtilString.isEmpty(boHtzb.get("CON_AMT"))) {
            strHtamt = "0";
        } else {
            strHtamt = boHtzb.getString("CON_AMT");
        }

        String CON_TYPE_NM = boHtzb.getString("CON_TYPE_NM");
        String REV_COMP_PK = boHtzb.getString("REV_COMP_PK");
        String SFFHTJH = boHtzb.getString("SFFHTJH");
        BigDecimal bdHtamt = new BigDecimal(strHtamt);
        if ("0".equals(boHtzb.get("IS_KAIKOU")) && !UtilString.isEmpty(boHtzb.get("CON_NM")) && CON_TYPE_NM.indexOf("保密") == -1) {
            if (bdHtamt.compareTo(bdZero) == 0) {
                throw new BPMNError("jbrNode01", "合同金额未录入，请确认并补录合同金额！");
            }

            String strZfphjamt = "";
            if (UtilString.isEmpty(boHtzb.get("ZFPHJ_AMT"))) {
                strZfphjamt = "0";
            } else {
                strZfphjamt = boHtzb.getString("ZFPHJ_AMT");
            }

            BigDecimal bdZfphjamt = new BigDecimal(strZfphjamt);
            if (bdZfphjamt.compareTo(bdHtamt) != 0 && CON_TYPE_NM.indexOf("收款业务") == -1 && CON_TYPE_NM.indexOf("开发项目类") == -1 && !SFFHTJH.equals("是")) {
                throw new BPMNError("jbrNode01", "资金计划的支付总额不等于合同金额，请确认并订正资金计划！");
            }
        }

        BO enterpriseBo1 = (BO)SDK.getBOAPI().query("BO_EU_TJHTGLS_QSF").bindId(bindId).detail();
        String NumenterpriseBo1 = DBSql.getString("select  count(*)  from BO_EU_TJHTGLS_QSF where bindid='" + bindId + "'");
        BO enterpriseBo2 = (BO)SDK.getBOAPI().query("BO_EU_TJHTGLS_ZFP").bindId(bindId).detail();
        BO enterpriseBo3 = (BO)SDK.getBOAPI().query("BO_EU_TJHTGLS_SKP").bindId(bindId).detail();
        String CON_NM = boHtzb.getString("CON_NM");
        String ORIG_FILE = boHtzb.getString("ORIG_FILE");
        String REV_COMP = boHtzb.getString("REV_COMP");
        System.out.println("CON_NM:" + CON_NM + CON_NM.isEmpty() + "  ORIG_FILE:" + ORIG_FILE + ORIG_FILE.isEmpty() + " enterpriseBo1:" + enterpriseBo1 + " enterpriseBo2:" + enterpriseBo2 + " enterpriseBo3:" + enterpriseBo3);
        if (enterpriseBo3 != null || enterpriseBo2 != null || enterpriseBo1 != null && !CON_NM.isEmpty() && !ORIG_FILE.isEmpty()) {
            if (!UtilString.isEmpty(boHtzb.get("CON_NM")) && enterpriseBo1 != null) {
                String hySql = DBSql.getString("select count(*)  from  BO_EU_TJHTGLS_QSF  where CUST_CODE = '" + REV_COMP_PK + "'");
                if (hySql.equals("0")) {
                    throw new BPMNError("jbrNode05", "履约方缺少业务单位！");
                }
            }

            System.out.println("com.awspaas.user.apps.tjhtgl.event.jbrNodeFormCompleteValidate_enterpriseBo3:" + enterpriseBo3 + " CON_NM:" + CON_NM + " ORIG_FILE:" + ORIG_FILE + " NumenterpriseBo1:" + NumenterpriseBo1);
            if (enterpriseBo3 != null || !CON_NM.isEmpty() || !ORIG_FILE.isEmpty()) {
                if (NumenterpriseBo1.equals("1") || NumenterpriseBo1.equals("0")) {
                    throw new BPMNError("jbrNode04", "缺少履约方！");
                }

                String REV_COMP_sql = DBSql.getString("select  count(*)  from BO_EU_TJHTGLS_QSF where bindid='" + bindId + "' and CUST_NM='" + REV_COMP + "'");
                if (REV_COMP_sql.equals("0") && !CON_TYPE_NM.equals("联营模板协议")) {
                    throw new BPMNError("jbrNode04", "签署方漏填业务单元单位。！");
                }
            }
            if (!UtilString.isEmpty(boHtzb.get("CON_CATEGORY")) && !UtilString.isEmpty(boHtzb.get("REV_COMP_PK")) && !UtilString.isEmpty(boHtzb.get("REV_COMP_JC")) && !UtilString.isEmpty(boHtzb.get("REV_COMP_JCID")) && !UtilString.isEmpty(boHtzb.get("RESP_DEPT"))) {
                return true;
            } else {
                throw new BPMNError("jbrNode02", "合同和支付审批单的流程驱动用字段为空，请使用谷歌或者edge浏览器，或联系管理员确认！");
            }
        } else {
            throw new BPMNError("jbrNode03", "合同信息或资金计划未填写！");
        }
    }
}
