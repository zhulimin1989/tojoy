package com.tojoy.apps.fygl.event;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListener;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListenerInterface;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.BPMNError;
import com.actionsoft.sdk.local.SDK;

public class fkywFkBxDgFormCompleteValidate extends InterruptListener implements InterruptListenerInterface {

    @Override
    public String getDescription() {
        return "付款与报销单在经办人提交时，进行流程表单办理前校验";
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
        BO boFkbx = ctx.getBO("BO_TJ_YC_FKBX_M");


        //经办人部门全路径 
        String OPERATOR_DEPARTMENT = boFkbx.getString("JBRBM");
        //付款单位pk
        String PAYMENT_UNIT_PK = boFkbx.getString("FKDW_PK");

        String sqljy = "select count(*) from BO_TJ_TJFRDW_DA  where  UNIFIED_CD=? ";
        List<Object> sqljyParams = new ArrayList<Object>();
        sqljyParams.add(PAYMENT_UNIT_PK);

        if (OPERATOR_DEPARTMENT != null && (OPERATOR_DEPARTMENT.contains("企服总部") || OPERATOR_DEPARTMENT.contains("平台集团") || OPERATOR_DEPARTMENT.contains("网科集团"))) {
            sqljy = sqljy + " and UNIFIED_CD in (select UNIFIED_CD  from  BO_TJ_TJFRDW_DA  where JTNM ='企服总部' or JTNM ='平台集团'  or JTNM ='网科集团'  or JTNM ='开发集团' or JTNM ='孵化集团' )";
        } else {
            //非五大集团经办人：NVL(JTNM,'-') 使 JTNM 为空的法人单位不被 Oracle 的 NULL 比较误判为不可用；
            //同一 UNIFIED_CD 可能有多行（如不同账户），只要存在五大集团 JTNM 行即仍按五大集团单位拦截
            sqljy = sqljy + " and UNIFIED_CD in (select UNIFIED_CD  from  BO_TJ_TJFRDW_DA  where NVL(JTNM,'-') <>'企服总部' and NVL(JTNM,'-') <>'平台集团'  and NVL(JTNM,'-') <>'网科集团' and  NVL(JTNM,'-') <>'开发集团' and NVL(JTNM,'-') <>'孵化集团'  )"
                    + " and UNIFIED_CD not in (select UNIFIED_CD  from  BO_TJ_TJFRDW_DA  where JTNM ='企服总部' or JTNM ='平台集团' or JTNM ='网科集团' or JTNM ='开发集团' or JTNM ='孵化集团' )";
        }

        String sate = DBSql.getString(sqljy, sqljyParams.toArray());
        if ("0".equals(sate)) {
            throw new BPMNError("当前经办人无该法人单位使用权限！");
        }

        BigDecimal bdHtamt = dec(boFkbx.getString("HTJE"));

        String HTDH = boFkbx.getString("HTDH");
        String ZFPHJ_AMT = DBSql.getString("select  ZFPHJ_AMT  from  VIEW_EU_FKHTCD_INFO  where  MA_CON_NO='" + HTDH + "'");
        if (ZFPHJ_AMT != null && !ZFPHJ_AMT.isEmpty() && !ZFPHJ_AMT.equals("0")) {
            bdHtamt = dec(ZFPHJ_AMT);
        }
        //开口合同
        String sfkk = DBSql.getString("select  IS_KAIKOU  from  BO_TJ_HTSQJL  where  NVL( MA_CON_NO,CON_NO )='" + HTDH + "'  ORDER BY CREATEDATE DESC");
        if (sfkk == null || sfkk.isEmpty()) {
            sfkk = DBSql.getString("select  IS_KAIKOU  from  BO_EU_TJHTGLP_SPD  where  NVL( MA_CON_NO,CON_NO )='" + HTDH + "'  ORDER BY CREATEDATE DESC");
        }

        String strJslx = boFkbx.getString("JSFS");
        List<BO> lsboFk = ctx.getBOQuery("BO_TJ_YC_FK_S").list(); // 付款信息的明细数据
        if (lsboFk == null) {
            lsboFk = new ArrayList<BO>();
        }
        BigDecimal bdFkmx = BigDecimal.ZERO;
        // 经办人节点、财务官节点
        if ("obj_ca0dcb6e71a00001da59e8713ec86620".equals(strNodeId)
                || "obj_ca0decc9a4f00001e9853d6016301279".equals(strNodeId)
                || "obj_ca2eb0aefbf000018eba9cbe1e651cb0".equals(strNodeId)
                || (("obj_ca0de41b92c000012a5a16421ff8c5b0".equals(strNodeId)
                || "obj_ca0e3298f6a00001adcf270516009950".equals(strNodeId)) && SDK.getTaskAPI().isChoiceActionMenu(ctx.getTaskInstance(), "同意"))) {
            if (!UtilString.isEmpty(boFkbx.get("DJBZMSG"))) {
                String strSy = boFkbx.getString("DJBZMSG");
                String strMgSql = "select MINGANWZ from BO_TJ_MINGANWZ_DA where CLOSED=0";
                List<RowMap> lsMgzf = DBSql.getMaps(strMgSql);
                StringBuilder strMgzfMsg = new StringBuilder();
                if (lsMgzf != null) for (RowMap rmMgzf : lsMgzf) {
                    String strMgzf = rmMgzf.getString("MINGANWZ");
                    if (strSy.contains(strMgzf)) {
                        strMgzfMsg.append(strMgzf);
                        strMgzfMsg.append("、");
                    }
                }
                if (strMgzfMsg.length() > 0) {
                    strMgzfMsg = new StringBuilder(strMgzfMsg.substring(0, strMgzfMsg.length() - 1));
                    strMgzfMsg = new StringBuilder("备注字段包含“" + strMgzfMsg + "”等敏感文字，删除后再提交！");
                    throw new BPMNError("fkywFkBxDgFormCompleteValidate01", strMgzfMsg.toString());
                }
            }

            List<BO> lsFile = ctx.getBOQuery("BO_TJ_YC_FKBX_F").list(); // 付款附件
            if (lsFile != null && !lsFile.isEmpty()) {
                for (BO boFile : lsFile) {
                    if (UtilString.isEmpty(boFile.get("FJM"))) {
                        throw new BPMNError("fkywFkBxDgFormCompleteValidate02", "新增了附件表体行数据，但未上传附件请删除无用的数据后再提交！");
                    }
                }
            }
            if ("冲销".equals(strJslx)) {
                if (!UtilString.isEmpty(boFkbx.get("FKTYPE")) || !lsboFk.isEmpty()) {
                    throw new BPMNError("fkywFkBxDgFormCompleteValidate15", "报销冲账时付款类型和付款明细不需要录入，请删除后再提交！");
                }
            }
            // 付款相关字段校验
            if (!lsboFk.isEmpty()) {
                if (UtilString.isEmpty(boFkbx.get("FKTYPE"))) {
                    throw new BPMNError("fkywFkBxDgFormCompleteValidate09", "付款类型未录入，请完成录入后再提交！");
                }
                for (BO boFkmx : lsboFk) {
                    if (UtilString.isEmpty(boFkmx.get("FKYT_PK")) || UtilString.isEmpty(boFkmx.get("FKYT"))) {
                        throw new BPMNError("fkywFkBxDgFormCompleteValidate04", "付款明细的用途未录入，请完成录入后再提交！");
                    }
                    if (dec(boFkmx.getString("FKMXJE")).compareTo(BigDecimal.ZERO) <= 0) {
                        throw new BPMNError("fkywFkBxDgFormCompleteValidate05", "付款明细的明细金额未录入，请完成录入后再提交！");
                    }
                    if (UtilString.isEmpty(boFkmx.get("XJLMXXM")) || UtilString.isEmpty(boFkmx.get("XJLMXXM_PK"))) {
                        throw new BPMNError("fkywFkBxDgFormCompleteValidate06", "付款明细的业务类型未录入，请完成录入后再提交！");
                    }
                    if (UtilString.isEmpty(boFkmx.get("XMMC")) || UtilString.isEmpty(boFkmx.get("XMMC_PK"))) {
                        throw new BPMNError("fkywFkBxDgFormCompleteValidate07", "付款明细的项目名称未录入，请完成录入后再提交！");
                    }
                }
                //sfkk 为空或非 "1" 一律按非开口合同处理，不跳过合同累计上限校验
                if (!"冲销".equals(strJslx) && "1".equals(boFkbx.getString("FKTYPE")) && !"1".equals(sfkk)
                        && ("obj_ca0dcb6e71a00001da59e8713ec86620".equals(strNodeId)
                        || "obj_ca2eb0aefbf000018eba9cbe1e651cb0".equals(strNodeId))) {
                    String strJehjSql = "SELECT SUM(FKJEHJ) AS FKJEHJ FROM (" +
                            " SELECT SUM( CASE WHEN M.FKTYPE = '1' THEN M.FKJEHJ ELSE ( - 1 * M.FKJEHJ ) END ) AS FKJEHJ" +
                            " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P" +
                            " WHERE M.BINDID = P.ID" +
                            " AND ( P.CONTROLSTATE = 'active' OR P.CONTROLSTATE = 'end' ) AND M.PROCESSDEFID='obj_fd6a8933299e4d4481e7dbd75ed0dadc' " +
                            " AND M.HTDH = '" + boFkbx.getString("HTDH") + "'" +
                            " GROUP BY M.HTDH" +
                            " UNION ALL" +
                            " SELECT SUM( CASE WHEN M.PAYMENT_TYPE = '1' THEN M.TOTAL_PAYMENT ELSE ( - 1 * M.TOTAL_PAYMENT ) END ) AS FKJEHJ" +
                            " FROM BO_EU_APMGT_DGM M,WFC_PROCESS P" +
                            " WHERE M.BINDID = P.ID" +
                            " AND ( P.CONTROLSTATE = 'active' OR P.CONTROLSTATE = 'end' )  " +
                            " AND M.CONTRACT_NUMBER = '" + boFkbx.getString("HTDH") + "'" +
                            " GROUP BY M.CONTRACT_NUMBER )";
//                    String strJehjSql =  "SELECT SUM(FKJEHJ) AS FKJEHJ FROM (" +
//                    		" SELECT SUM( CASE WHEN M.FKTYPE = '1' THEN M.FKJEHJ ELSE ( - 1 * M.FKJEHJ ) END ) AS FKJEHJ" +
//                    		" FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P" +
//                    		" WHERE M.BINDID = P.ID" +
//                    		" AND ( P.CONTROLSTATE = 'active' OR P.CONTROLSTATE = 'end' ) AND M.PROCESSDEFID='obj_fd6a8933299e4d4481e7dbd75ed0dadc' " +
//                    		" AND M.HTDH = '" + boFkbx.getString("HTDH") + "'" +
//                    		" GROUP BY M.HTDH" +
//                    		" UNION ALL" +
//                    		" SELECT SUM( CASE WHEN M.PAYMENT_TYPE = '1' THEN M.TOTAL_PAYMENT ELSE ( - 1 * M.TOTAL_PAYMENT ) END ) AS FKJEHJ" +
//                    		" FROM BO_EU_APMGT_DGM M,WFC_PROCESS P" +
//                    		" WHERE M.BINDID = P.ID" +  
//                    		" AND ( P.CONTROLSTATE = 'active' OR P.CONTROLSTATE = 'end' ) AND M.PROCESSDEFID in ('obj_e51d4f13cde74312abada482104e0c27','obj_865d8b46b8ac483c9c4d7020db7d8e86') " +
//                    		" AND M.CONTRACT_NUMBER = '" + boFkbx.getString("HTDH") + "'" +
//                    		" GROUP BY M.CONTRACT_NUMBER )";
                    String strJehj = DBSql.getString(strJehjSql);

                    if (strJehj != null && !strJehj.isEmpty()) {
                        bdFkmx = dec(strJehj);
                    }
                    System.out.println("fkywFkBxDgFormCompleteValidate08_bdFkmx:" + bdFkmx);
                    System.out.println("fkywFkBxDgFormCompleteValidate08_bdHtamt:" + bdHtamt);
                    if (bdFkmx.compareTo(bdHtamt) > 0) {
                        throw new BPMNError("fkywFkBxDgFormCompleteValidate08", "付款金额合计超过合同总金额/资金计划总金额，请确认并修改后再提交！");
                    }
                }
            } else {
                if (!UtilString.isEmpty(boFkbx.get("FKTYPE"))) {
                    throw new BPMNError("fkywFkBxDgFormCompleteValidate09", "付款明细未录入，请完成录入后再提交！");
                }
            }
            // 报销相关字段校验
            String strBxBindId = ctx.getProcessInstance().getId();
            RowMap rmBxStat = DBSql.getMap(
                    "select COUNT(1) AS BXCNT from BO_TJ_YC_BX_S where BINDID = ?",
                    new Object[]{strBxBindId});
            int iBxCnt = rmBxStat == null ? 0 : rmBxStat.getInt("BXCNT");
            if (iBxCnt > 0) {
                if (UtilString.isEmpty(boFkbx.get("YFTYPE"))) {
                    throw new BPMNError("fkywFkBxDgFormCompleteValidate10", "报销类型未录入，请完成录入后再提交！");
                }
                // 只查询第一条异常明细，避免将整单数万条报销明细加载为 BO 再逐行校验
                String strBxErrSql = "select ERRCODE from ("
                        + "select case "
                        + "when TRIM(FZLRMXXM) is null or TRIM(FZLRMXXM_PK) is null then 12 "
                        + "when TRIM(XMMC) is null or TRIM(XMMC_PK) is null then 13 "
                        + "when BXMXJE = 0 then 14 else 0 end as ERRCODE, CREATEDATE "
                        + "from BO_TJ_YC_BX_S where BINDID = ? and ("
                        + "TRIM(FZLRMXXM) is null or TRIM(FZLRMXXM_PK) is null "
                        + "or TRIM(XMMC) is null or TRIM(XMMC_PK) is null "
                        + "or BXMXJE = 0) "
                        + "order by CREATEDATE asc, ID asc) where ROWNUM = 1";
                RowMap rmBxErr = DBSql.getMap(strBxErrSql, new Object[]{strBxBindId});
                if (rmBxErr != null) {
                    int iBxErrCode = rmBxErr.getInt("ERRCODE");
                    if (iBxErrCode == 12) {
                        throw new BPMNError("fkywFkBxDgFormCompleteValidate12", "报销冲账明细的业务类型未录入，请完成录入后再提交！");
                    }
                    if (iBxErrCode == 13) {
                        throw new BPMNError("fkywFkBxDgFormCompleteValidate13", "报销冲账明细的项目名称未录入，请完成录入后再提交！");
                    }
                    if (iBxErrCode == 14) {
                        throw new BPMNError("fkywFkBxDgFormCompleteValidate14", "报销冲账明细金额未录入，请完成录入后再提交！");
                    }
                }
            } else {
                if (!UtilString.isEmpty(boFkbx.get("YFTYPE"))) {
                    throw new BPMNError("fkywFkBxDgFormCompleteValidate10", "报销冲账明细未录入，请完成录入后再提交！");
                }
            }

            String strYggzjf = boFkbx.getString("YGGZJF"); // 工作经费
            //FKTYPE=2 为还款，不占用工作经费额度，跳过工作经费校验
            if ("1".equals(strYggzjf) && !"2".equals(boFkbx.getString("FKTYPE"))) {
                String strYgbh = boFkbx.getString("YGBH"); // 员工编号
                String strGzjfSql = "select EDSY_FLD3,EDSY_FLD4 from BO_EU_RYFL_EDSY where EDSY_FLD2=?";
                RowMap rmGzjf = DBSql.getMap(strGzjfSql, new Object[]{strYgbh});
                if (rmGzjf != null) {
                    BigDecimal bdSqed = dec(boFkbx.getString("FKJEHJ")); // 付款金额合计
                    BigDecimal bdFfed = dec(rmGzjf.getString("EDSY_FLD3")); // 发放额度
                    BigDecimal bdZyed = dec(rmGzjf.getString("EDSY_FLD4")); // 占用额度
                    //BigDecimal bdZyedJsTmp = bdSqed.add(bdZyed); // 已经累计的申请额度加本单的申请额度
                    BigDecimal bdKyed = bdFfed.subtract(bdZyed); // 可用额度
                    if (bdSqed.compareTo(bdKyed) > 0) {
                        String strMsg = "工作经费申请额度为" + bdSqed + ",超出剩余可用额度" + bdKyed + ",请修改付款金额或工作经费字段后再提交！";
                        throw new BPMNError("fkywFkBxDgFormCompleteValidate11", strMsg);
                    }
                } else {
                    throw new BPMNError("fkywFkBxDgFormCompleteValidate11", "您没有可用的工作经费额度，工作经费字段不能选是！");
                }
            }

            String strYgwlCntSql = "select COUNT(ID) AS YGWLCNT from BO_TJ_YC_BX_S where FZLRMXXM='员工往来' and BINDID=?";
            int iYgwlCnt = DBSql.getInt(strYgwlCntSql, new Object[]{ctx.getProcessInstance().getId()});
            if (iYgwlCnt > 1) {
                throw new BPMNError("fkywFkBxDgFormCompleteValidate12",
                        "将多笔员工往来汇总为一条记录后在报销冲账明细完成录入，在员工往来明细中录入拆分的明细记录！");
            }
        }
        return true;
    }

    private static BigDecimal dec(String v) {
        if (UtilString.isEmpty(v)) {
            return BigDecimal.ZERO;
        }
        try {
            return new BigDecimal(v.trim());
        } catch (RuntimeException ex) {
            return BigDecimal.ZERO;
        }
    }

    private static double parseDouble(String v) {
        if (UtilString.isEmpty(v)) {
            return 0D;
        }
        try {
            return Double.parseDouble(v.trim());
        } catch (RuntimeException ex) {
            return 0D;
        }
    }

}
