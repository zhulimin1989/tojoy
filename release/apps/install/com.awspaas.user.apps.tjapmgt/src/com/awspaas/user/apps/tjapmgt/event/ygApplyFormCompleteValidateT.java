package com.awspaas.user.apps.tjapmgt.event;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListener;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListenerInterface;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.BPMNError;
import com.actionsoft.sdk.local.SDK;

import java.math.BigDecimal;
import java.util.List;

public class ygApplyFormCompleteValidateT extends InterruptListener implements InterruptListenerInterface {
    @Override
    public String getDescription() {
        return "员工报销申请经办人提交时，进行流程表单办理前校验";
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
    public boolean execute(ProcessExecutionContext ctx) throws Exception {
        String strNodeId = ctx.getTaskInstance().getActivityDefId();
        BO boFkbx = ctx.getBO("BO_EU_APMGT_YGM");

        if (!UtilString.isEmpty(boFkbx.get("REMARKS"))) {
            String strSy = boFkbx.getString("REMARKS");
            String strMgzfSql = "select MINGANWZ from BO_TJ_MINGANWZ_DA where CLOSED=0";
            List<RowMap> lsMgzf = DBSql.getMaps(strMgzfSql, new Object[]{});
            String strMgzfMsg = "";
            for (RowMap rmMgzf : lsMgzf) {
                String strMgzf = rmMgzf.getString("MINGANWZ");
                if (strSy.indexOf(strMgzf) != -1) {
                    strMgzfMsg = strMgzfMsg + strMgzf;
                    strMgzfMsg = strMgzfMsg + "、";
                }
            }
            if (strMgzfMsg.length() > 0) {
                strMgzfMsg = strMgzfMsg.substring(0, strMgzfMsg.length() - 1);
                strMgzfMsg = "备注字段包含“" + strMgzfMsg + "”等敏感文字，删除后再提交！";
                throw new BPMNError("ygApplyFormCompleteValidate01", strMgzfMsg);
            }
        }

        if ("1".equals(boFkbx.get("YGGZJF"))) {
            String strYgbh = boFkbx.getString("PAYEE_NO");
            String strGzjfSql = "select * from BO_EU_RYFL_EDSY where EDSY_FLD2='" + strYgbh + "'";
            RowMap rmGzjf = DBSql.getMap(strGzjfSql, new Object[]{});
            if (rmGzjf != null) {
                BigDecimal bdSqed = new BigDecimal(boFkbx.getString("TOTAL_PAYMENT")); // 付款金额合计
                BigDecimal bdFfed = new BigDecimal(rmGzjf.getString("EDSY_FLD3")); // 发放额度
                BigDecimal bdZyed = new BigDecimal(rmGzjf.getString("EDSY_FLD4")); // 占用额度
                BigDecimal bdKyed = bdFfed.subtract(bdZyed); // 可用额度
                
                         
                double  TOTAL_PAYMENT=Double.parseDouble(boFkbx.getString("TOTAL_PAYMENT"));// 付款金额合计
                double  EDSY_FLD3=Double.parseDouble(rmGzjf.getString("EDSY_FLD3"));// 发放额度
                double  EDSY_FLD4=Double.parseDouble(rmGzjf.getString("EDSY_FLD4"));// 占用额度
                double  EDSY_FLD6=Double.parseDouble(rmGzjf.getString("EDSY_FLD6"));// 余额
                double  EDSY_FLD8=EDSY_FLD3-TOTAL_PAYMENT-EDSY_FLD4;//本次申请额度
                if (EDSY_FLD8<0) {
                    String strMsg = "工作经费申请额度为" + bdSqed + ",超出剩余可用额度" + EDSY_FLD6 + ",请修改付款金额或工作经费字段后再提交！";
                    throw new BPMNError("ygApplyFormCompleteValidate02", strMsg);
                }
            } else {
                throw new BPMNError("ygApplyFormCompleteValidate02", "您没有可用的工作经费额度，工作经费字段不能选是！");
            }
        }

        List<BO> lsYGFK = ctx.getBOQuery("BO_EU_APMGT_YGPD").list();
        if (lsYGFK.size() > 0) {
            for (BO boYgFK : lsYGFK) {
                BigDecimal DETAILED_AMOUNT = new BigDecimal(boYgFK.getString("DETAILED_AMOUNT"));
                if (DETAILED_AMOUNT == null || BigDecimal.ZERO.equals(DETAILED_AMOUNT)) {
                    throw new BPMNError("dgApplyFormCompleteValidate03", "付款明细金额不能为空或为0");
                }
            }
        }

        List<BO> lsYgBx = ctx.getBOQuery("BO_EU_APMGT_YGRD").list();
        if (lsYgBx.size() > 0) {
            String strFkdwPk = boFkbx.getString("PAYMENT_UNIT_PK");
            for (BO boYgBx : lsYgBx) {

                BigDecimal DETAILED_AMOUNT=new BigDecimal(boYgBx.getString("DETAILED_AMOUNT"));
                if(DETAILED_AMOUNT==null || BigDecimal.ZERO.equals(DETAILED_AMOUNT)){
                    throw new BPMNError("dgApplyFormCompleteValidate03", "冲销明细金额不能为空或为0");
                }

                String strHsbmNm = boYgBx.getString("ACCOUNT_DEPARTMENT");
                String strHsbmPk = boYgBx.getString("ACCOUNT_DEPARTMENT_PK");
                String strHsbmCkSql = "select COUNT(UNIFIED_CD) AS BM_CNT from BO_TJ_TJFRBM_DA where CLOSED=0 and UNIFIED_CD='"
                        + strHsbmPk + "' and PK_ORG='" + strFkdwPk + "'";
                int iCkCnt = DBSql.getInt(strHsbmCkSql, "BM_CNT");
                if (iCkCnt == 0) {
                    throw new BPMNError("ygApplyFormCompleteValidate03", "核算部门" + strHsbmNm + "与付款单位不匹配，请修改后再提交！");
                }
            }
        }

        if ("冲销".equals(boFkbx.getString("SETTLEMENT_METHOD"))) {
            if (!UtilString.isEmpty(boFkbx.get("PAYMENT_TYPE"))) {
                throw new BPMNError("ygApplyFormCompleteValidate04", "冲销的场合请删除付款信息再提交！");
            } else {
                List<BO> lsYgFkmx = ctx.getBOQuery("BO_EU_APMGT_YGPD").list();
                if (lsYgFkmx.size() > 0) {
                    throw new BPMNError("ygApplyFormCompleteValidate04", "冲销的场合请删除付款信息再提交！");
                }
            }
        }
        
        String TOTAL_PAYMENT=  boFkbx.getString("TOTAL_PAYMENT"); 
        String strJslx=  boFkbx.getString("SETTLEMENT_METHOD"); 
        if(!strJslx.equals("冲销")&&(TOTAL_PAYMENT.isEmpty()||TOTAL_PAYMENT.equals("0"))){
       	 throw new BPMNError("无付款金额！");
        }
        //流程实例id
        String bindId = ctx.getProcessInstance().getId();
       // DBSql.update("update BO_EU_APMGT_YGM set PAYMENT_ACCOUNT=''  where  bindid='"+bindId+"'");
        String PAYMENT_UNIT_PK=boFkbx.getString("PAYMENT_UNIT_PK");
        //工作经费
        String YGGZJF=boFkbx.getString("YGGZJF");
        //用途
        String PURPOSE_PK=DBSql.getString("select   count(1)  from BO_EU_APMGT_YGPD    where  PURPOSE_PK= 'YT-LC040408-01'  and  bindid='"+bindId+"'");
        if(!PURPOSE_PK.equals("0")&&YGGZJF.equals("1")){
         	 throw new BPMNError("选择工作经费时不能选择此类用途！");
        }
        
        String PAYMENT_ACCOUNT=SDK.getRuleAPI().executeAtScript("@sqlValue(select ACCTNO from  BO_TJ_TJFRDW_DA  where  DEF='Y'  and UNIFIED_CD='"+PAYMENT_UNIT_PK+"')");
        DBSql.update("update BO_EU_APMGT_YGM  set PAYMENT_ACCOUNT='"+PAYMENT_ACCOUNT+"' where  bindid='"+bindId+"'");
        
        
        
        return true;
    }
}
