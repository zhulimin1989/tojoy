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

public class dgApplyFormCompleteValidateZD extends InterruptListener implements InterruptListenerInterface {

    public String getDescription() {
        return "对公付款申请经办人提交时，进行流程表单办理前校验";
    }

    public String getProvider() {
        return "张志东";
    }

    public String getVersion() {
        return "1.0";
    }

    public boolean execute(ProcessExecutionContext ctx) throws Exception {
        BO boFkbx = ctx.getBO("BO_EU_APMGT_DGM");
        if (boFkbx == null) {
            return true;
        }
        //经办人部门全路径
        String OPERATOR_DEPARTMENT = boFkbx.getString("OPERATOR_DEPARTMENT");
        //付款单位pk
        String PAYMENT_UNIT_PK = boFkbx.getString("PAYMENT_UNIT_PK");

        String sqljy = "select count(*) from BO_TJ_TJFRDW_DA where UNIFIED_CD='" + PAYMENT_UNIT_PK + "' ";

        if (OPERATOR_DEPARTMENT != null && (OPERATOR_DEPARTMENT.contains("企服总部") || OPERATOR_DEPARTMENT.contains("平台集团") || OPERATOR_DEPARTMENT.contains("网科集团"))) {
            sqljy = sqljy + " and UNIFIED_CD in (select UNIFIED_CD  from  BO_TJ_TJFRDW_DA  where JTNM ='企服总部' or JTNM ='平台集团'  or JTNM ='网科集团'  or JTNM ='开发集团' or JTNM ='孵化集团' )";
        } else {
            sqljy = sqljy + " and UNIFIED_CD in (select UNIFIED_CD  from  BO_TJ_TJFRDW_DA  where JTNM <>'企服总部' and JTNM <>'平台集团'  and JTNM <>'网科集团' and  JTNM <>'开发集团' and JTNM <>'孵化集团'  )";
        }

        String sate = DBSql.getString(sqljy);
        if ("0".equals(sate)) {
            throw new BPMNError("当前经办人无该法人单位使用权限！");
        }


        BigDecimal bdHtamt = baseUtil.safeDecimal(boFkbx.getString("CONTRACT_AMOUNT"));
        String strJslx = boFkbx.getString("SETTLEMENT_METHOD");
        String strHtbh = boFkbx.getString("CONTRACT_NUMBER");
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
                throw new BPMNError("dgApplyFormCompleteValidate01", strMgzfMsg.toString());
            }
        }
        String strJehjSql;
        if ("1".equals(boFkbx.get("YGGZJF"))) {
            String strYgbh = boFkbx.getString("OPERATOR_NO");
            String strGzjfSql = "select EDSY_FLD3,EDSY_FLD4 from BO_EU_RYFL_EDSY where EDSY_FLD2='" + strYgbh + "'";
            RowMap rmGzjf = DBSql.getMap(strGzjfSql);
            if (rmGzjf != null) {
                BigDecimal bdSqed = baseUtil.safeDecimal(boFkbx.getString("TOTAL_PAYMENT"));
                BigDecimal bdFfed = baseUtil.safeDecimal(rmGzjf.getString("EDSY_FLD3"));
                BigDecimal bdZyed = baseUtil.safeDecimal(rmGzjf.getString("EDSY_FLD4"));
                BigDecimal bdKyed = bdFfed.subtract(bdZyed);
                if (bdSqed.compareTo(bdKyed) > 0) {
                    String strMsg = "工作经费申请额度为" + bdSqed + ",超出剩余可用额度" + bdKyed + ",请修改付款金额或工作经费字段后再提交！";
                    throw new BPMNError("dgApplyFormCompleteValidate02", strMsg);
                }
            } else {
                throw new BPMNError("dgApplyFormCompleteValidate02", "您没有可用的工作经费额度，工作经费字段不能选是！");
            }
        } else {
            String htSql = "select distinct CON_CATEGORY from BO_TJ_HTSQJL where MA_CON_NO='" + strHtbh + "' or CON_NO='" + strHtbh + "' ";
            String CON_CATEGORY = DBSql.getString(htSql);
            if ((!"1".equals(CON_CATEGORY)) &&
                    (!"冲销".equals(strJslx)) && ("1".equals(boFkbx.getString("PAYMENT_TYPE")))) {
                strJehjSql = "SELECT SUM(FKJEHJ) AS FKJEHJ FROM ( SELECT SUM( CASE WHEN M.FKTYPE = '1' THEN M.FKJEHJ ELSE ( - 1 * M.FKJEHJ ) END ) AS FKJEHJ FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P WHERE M.BINDID = P.ID AND ( P.CONTROLSTATE = 'active' OR P.CONTROLSTATE = 'end' ) AND M.PROCESSDEFID  in ('obj_fd6a8933299e4d4481e7dbd75ed0dadc','obj_6078c19f550143a19e936e40ca95f464')  AND M.HTDH = '" + strHtbh + "' GROUP BY M.HTDH UNION ALL SELECT SUM( CASE WHEN M.PAYMENT_TYPE = '1' THEN M.TOTAL_PAYMENT ELSE ( - 1 * M.TOTAL_PAYMENT ) END ) AS FKJEHJ FROM BO_EU_APMGT_DGM M,WFC_PROCESS P WHERE M.BINDID = P.ID AND ( P.CONTROLSTATE = 'active' OR P.CONTROLSTATE = 'end' ) AND M.PROCESSDEFID  in ('obj_e51d4f13cde74312abada482104e0c27','obj_865d8b46b8ac483c9c4d7020db7d8e86','obj_38af3ac728c4486a984d1f07b21f7be9')     AND M.CONTRACT_NUMBER = '" + strHtbh + "' GROUP BY M.CONTRACT_NUMBER )";

                String strJehj = DBSql.getString(strJehjSql);
                BigDecimal bdFkmx = baseUtil.safeDecimal(strJehj);
                if (bdHtamt.compareTo(bdFkmx) < 0) {
                    throw new BPMNError("dgApplyFormCompleteValidate02", "付款金额合计超过合同总金额，请确认并修改后再提交！");
                }
            }

        }

        List<BO> lsYgBx = ctx.getBOQuery("BO_EU_APMGT_DGRD").list();
        String strFkdwPk;
        if (!lsYgBx.isEmpty()) {
            strFkdwPk = boFkbx.getString("PAYMENT_UNIT_PK");
            for (BO boYgBx : lsYgBx) {
                String strHsbmNm = boYgBx.getString("ACCOUNT_DEPARTMENT");
                String strHsbmPk = boYgBx.getString("ACCOUNT_DEPARTMENT_PK");
                String strHsbmCkSql = "select COUNT(UNIFIED_CD) AS BM_CNT from BO_TJ_TJFRBM_DA where CLOSED=0 and UNIFIED_CD='" + strHsbmPk + "' and PK_ORG='" + strFkdwPk + "'";

                int iCkCnt = DBSql.getInt(strHsbmCkSql, "BM_CNT");
                if (iCkCnt == 0) {
                    throw new BPMNError("dgApplyFormCompleteValidate03", "核算部门" + strHsbmNm + "与付款单位不匹配，请修改后再提交！");
                }
            }
        }

        if ("冲销".equals(strJslx)) {
            if (!UtilString.isEmpty(boFkbx.get("PAYMENT_TYPE"))) {
                throw new BPMNError("dgApplyFormCompleteValidate04", "冲销的场合请删除付款信息再提交！");
            }
            List<BO> lsDgFkmx = ctx.getBOQuery("BO_EU_APMGT_DGPD").list();
            if (!lsDgFkmx.isEmpty()) {
                throw new BPMNError("dgApplyFormCompleteValidate04", "冲销的场合请删除付款信息再提交！");
            }
        }
        return true;
    }
}