package com.awspaas.user.apps.tjapmgt.event;

import java.math.BigDecimal;

import com.awspaas.user.apps.tjapmgt.util.baseUtil;

import java.util.List;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListener;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListenerInterface;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.BPMNError;

public class ygApplyFormCompleteValidateZD extends InterruptListener implements InterruptListenerInterface {

    public String getDescription() {
        return "员工报销申请经办人提交时，进行流程表单办理前校验";
    }

    public String getProvider() {
        return "张志东";
    }

    public String getVersion() {
        return "1.0";
    }

    public boolean execute(ProcessExecutionContext ctx) throws Exception {
        String strNodeId = ctx.getTaskInstance().getActivityDefId();
        BO boFkbx = ctx.getBO("BO_EU_APMGT_YGM");
        if (boFkbx == null) {
            return true;
        }

        //经办人部门全路径
        String OPERATOR_DEPARTMENT = boFkbx.getString("OPERATOR_DEPARTMENT");
        //付款单位pk
        String PAYMENT_UNIT_PK = boFkbx.getString("PAYMENT_UNIT_PK");

        String sqljy = "select count(*) from BO_TJ_TJFRDW_DA  where  UNIFIED_CD='" + PAYMENT_UNIT_PK + "' ";

        if (OPERATOR_DEPARTMENT != null && (OPERATOR_DEPARTMENT.contains("企服总部") || OPERATOR_DEPARTMENT.contains("平台集团") || OPERATOR_DEPARTMENT.contains("网科集团"))) {
            sqljy = sqljy + " and UNIFIED_CD in (select UNIFIED_CD  from  BO_TJ_TJFRDW_DA  where JTNM ='企服总部' or JTNM ='平台集团'  or JTNM ='网科集团'  or JTNM ='开发集团' or JTNM ='孵化集团' )";
        } else {
            sqljy = sqljy + " and UNIFIED_CD in (select UNIFIED_CD  from  BO_TJ_TJFRDW_DA  where JTNM <>'企服总部' and JTNM <>'平台集团'  and JTNM <>'网科集团' and  JTNM <>'开发集团' and JTNM <>'孵化集团'  )";
        }

        String sate = DBSql.getString(sqljy);
        if ("0".equals(sate)) {
            throw new BPMNError("当前经办人无该法人单位使用权限！");
        }

        if (!UtilString.isEmpty(boFkbx.get("REMARKS"))) {
            String strSy = boFkbx.getString("REMARKS");
            String strMgzfSql = "select MINGANWZ from BO_TJ_MINGANWZ_DA where CLOSED=0";
            List<RowMap> lsMgzf = DBSql.getMaps(strMgzfSql);
            StringBuilder strMgzfMsg = new StringBuilder();
            for (RowMap rmMgzf : lsMgzf) {
                String strMgzf = rmMgzf.getString("MINGANWZ");
                if (strMgzf != null && strSy.contains(strMgzf)) {
                    strMgzfMsg.append(strMgzf);
                    strMgzfMsg.append("、");
                }
            }
            if (strMgzfMsg.length() > 0) {
                strMgzfMsg = new StringBuilder(strMgzfMsg.substring(0, strMgzfMsg.length() - 1));
                strMgzfMsg = new StringBuilder("备注字段包含“" + strMgzfMsg + "”等敏感文字，删除后再提交！");
                throw new BPMNError("ygApplyFormCompleteValidate01", strMgzfMsg.toString());
            }
        }
        RowMap rmGzjf;
        if ("1".equals(boFkbx.get("YGGZJF"))) {
            String strYgbh = boFkbx.getString("PAYEE_NO");
            String strGzjfSql = "select EDSY_FLD3,EDSY_FLD4 from BO_EU_RYFL_EDSY where EDSY_FLD2='" + strYgbh + "'";
            rmGzjf = DBSql.getMap(strGzjfSql);
            if (rmGzjf != null) {
                BigDecimal bdSqed = baseUtil.safeDecimal(boFkbx.getString("TOTAL_PAYMENT"));
                BigDecimal bdFfed = baseUtil.safeDecimal(rmGzjf.getString("EDSY_FLD3"));
                BigDecimal bdZyed = baseUtil.safeDecimal(rmGzjf.getString("EDSY_FLD4"));
                BigDecimal bdKyed = bdFfed.subtract(bdZyed);
                if (bdSqed.compareTo(bdKyed) > 0) {
                    String strMsg = "工作经费申请额度为" + bdSqed + ",超出剩余可用额度" + bdKyed + ",请修改付款金额或工作经费字段后再提交！";
                    throw new BPMNError("ygApplyFormCompleteValidate02", strMsg);
                }
            } else {
                throw new BPMNError("ygApplyFormCompleteValidate02", "您没有可用的工作经费额度，工作经费字段不能选是！");
            }
        }

        List<BO> lsYgBx = ctx.getBOQuery("BO_EU_APMGT_YGRD").list();
        String strFkdwPk;
        if (!lsYgBx.isEmpty()) {
            strFkdwPk = boFkbx.getString("PAYMENT_UNIT_PK");
            for (BO boYgBx : lsYgBx) {
                String strHsbmNm = boYgBx.getString("ACCOUNT_DEPARTMENT");
                String strHsbmPk = boYgBx.getString("ACCOUNT_DEPARTMENT_PK");
                String strHsbmCkSql = "select COUNT(UNIFIED_CD) AS BM_CNT from BO_TJ_TJFRBM_DA where CLOSED=0 and UNIFIED_CD='" + strHsbmPk + "' and PK_ORG='" + strFkdwPk + "'";

                int iCkCnt = DBSql.getInt(strHsbmCkSql, "BM_CNT");
                if (iCkCnt == 0) {
                    throw new BPMNError("ygApplyFormCompleteValidate03", "核算部门" + strHsbmNm + "与付款单位不匹配，请修改后再提交！");
                }
            }
        }

        if ("冲销".equals(boFkbx.getString("SETTLEMENT_METHOD"))) {
            if (!UtilString.isEmpty(boFkbx.get("PAYMENT_TYPE"))) {
                throw new BPMNError("ygApplyFormCompleteValidate04", "冲销的场合请删除付款信息再提交！");
            }
            List<BO> lsYgFkmx = ctx.getBOQuery("BO_EU_APMGT_YGPD").list();
            if (!lsYgFkmx.isEmpty()) {
                throw new BPMNError("ygApplyFormCompleteValidate04", "冲销的场合请删除付款信息再提交！");
            }
        }
        return true;
    }
}