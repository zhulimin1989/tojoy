package com.awspaas.user.apps.tjapmgt.event;

import com.actionsoft.bpms.bo.engine.BO;
import com.awspaas.user.apps.tjapmgt.util.baseUtil;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListener;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListenerInterface;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.BPMNError;
import com.actionsoft.sdk.local.SDK;
import com.actionsoft.sdk.local.api.BOQueryAPI;

import java.math.BigDecimal;
import java.util.List;

public class ygApplyFormCompleteValidateTH extends InterruptListener implements InterruptListenerInterface {
    @Override
    public String getDescription() {
        return "员工报销申请经办人提交时，进行流程表单办理前校验";
    }

    @Override
    public String getProvider() {
        return "梁雪冬";
    }

    @Override
    public String getVersion() {
        return "3.0";
    }

    @Override
    public boolean execute(ProcessExecutionContext ctx) throws Exception {
        BO boFkbx = ctx.getBO("BO_EU_APMGT_YGM");
        if (boFkbx == null) {
            return true;
        }
        String bindId = ctx.getProcessInstance().getId();
        if ("冲销".equals(boFkbx.getString("SETTLEMENT_METHOD"))) {
            if (!UtilString.isEmpty(boFkbx.get("PAYMENT_TYPE"))) {
                throw new BPMNError("dgApplyFormCompleteValidate04", "冲销的场合请删除付款信息再提交！");
            } else {
                String sql = "SELECT * from  BO_EU_APMGT_YGPD WHERE bindid='" + bindId + "'";
                List<RowMap> lsDgFkmx = DBSql.getMaps(sql);
                if (!lsDgFkmx.isEmpty()) {
                    throw new BPMNError("dgApplyFormCompleteValidate04", "冲销的场合请删除付款信息再提交！");
                }
            }
        } else {
            //收款账号
            String COLLECTION_ACCOUNT = boFkbx.getString("COLLECTION_ACCOUNT");
            if (COLLECTION_ACCOUNT == null || COLLECTION_ACCOUNT.isEmpty()) {
                throw new BPMNError("收款账号不能为空！");
            }
        }
        String strFkdwPk = boFkbx.getString("PAYMENT_UNIT_PK");
        String sql = "SELECT * from  BO_EU_APMGT_YGRD  WHERE bindid='" + bindId + "'";
        List<RowMap> dataList = DBSql.getMaps(sql);
        if (dataList != null && !dataList.isEmpty()) {
            for (RowMap rowMap : dataList) {
                String strHsbmNm = rowMap.getString("ACCOUNT_DEPARTMENT");
                String strHsbmPk = rowMap.getString("ACCOUNT_DEPARTMENT_PK");
                String strHsbmCkSql = "select COUNT(UNIFIED_CD) AS BM_CNT from BO_TJ_TJFRBM_DA where CLOSED=0 and UNIFIED_CD='"
                        + strHsbmPk + "' and PK_ORG='" + strFkdwPk + "'";
                int iCkCnt = DBSql.getInt(strHsbmCkSql, "BM_CNT");
                if (iCkCnt == 0) {
                    throw new BPMNError("dgApplyFormCompleteValidate03", "核算部门" + strHsbmNm + "与付款单位不匹配，请修改后再提交！");
                }
                String BUSINESS_TYPE = rowMap.getString("BUSINESS_TYPE");
                String BUSINESS_TYPE_Sql = "select COUNT(ID) AS BM_CNT from BO_TJ_XJLLXM_DA  where SFQY='1' and closed=0  and XL_LV3_NM='" + BUSINESS_TYPE + "'";
                int BUSINESS_TYPE_iCkCnt = DBSql.getInt(BUSINESS_TYPE_Sql, "BM_CNT");
                if (BUSINESS_TYPE_iCkCnt == 0) {
                    throw new BPMNError("dgApplyFormCompleteValidate03", "业务类型" + BUSINESS_TYPE + "不匹配，请修改后再提交！");
                }
                String BUSINESS_TYPE_PK = rowMap.getString("BUSINESS_TYPE_PK");
                String BUSINESS_TYPE_PK_Sql = "select COUNT(ID) AS BM_CNT from BO_TJ_XJLLXM_DA  where SFQY='1' and closed=0  and XL_LV3_PK='" + BUSINESS_TYPE_PK + "'";
                int BUSINESS_TYPE_PK_iCkCnt = DBSql.getInt(BUSINESS_TYPE_PK_Sql, "BM_CNT");
                if (BUSINESS_TYPE_PK_iCkCnt == 0) {
                    throw new BPMNError("dgApplyFormCompleteValidate03", "业务类型" + BUSINESS_TYPE + "不匹配，请修改后再提交！");
                }
            }
        }


        sql = "SELECT * from  BO_EU_APMGT_YGPD  WHERE bindid='" + bindId + "'";
        dataList = DBSql.getMaps(sql);
        if (dataList != null && !dataList.isEmpty()) {
            for (RowMap rowMap : dataList) {
                String BUSINESS_TYPE = rowMap.getString("BUSINESS_TYPE");
                String BUSINESS_TYPE_Sql = "select COUNT(ID) AS BM_CNT from BO_TJ_XJLLXM_DA  where SFQY='1' and closed=0  and XL_LV3_NM='" + BUSINESS_TYPE + "'";
                int BUSINESS_TYPE_iCkCnt = DBSql.getInt(BUSINESS_TYPE_Sql, "BM_CNT");
                if (BUSINESS_TYPE_iCkCnt == 0) {
                    throw new BPMNError("dgApplyFormCompleteValidate03", "业务类型" + BUSINESS_TYPE + "不匹配，请修改后再提交！");
                }
                String BUSINESS_TYPE_PK = rowMap.getString("BUSINESS_TYPE_PK");
                String BUSINESS_TYPE_PK_Sql = "select COUNT(ID) AS BM_CNT from BO_TJ_XJLLXM_DA  where SFQY='1' and closed=0  and XL_LV3_PK='" + BUSINESS_TYPE_PK + "'";
                int BUSINESS_TYPE_PK_iCkCnt = DBSql.getInt(BUSINESS_TYPE_PK_Sql, "BM_CNT");
                if (BUSINESS_TYPE_PK_iCkCnt == 0) {
                    throw new BPMNError("dgApplyFormCompleteValidate03", "业务类型" + BUSINESS_TYPE + "不匹配，请修改后再提交！");
                }
            }
        }

        //合同支付 1:是 0：否
        String HTZF = boFkbx.getString("SFHTZF");
        //获取对公付款主表合同单ID
        String strHtsqId = boFkbx.getString("CONTRACT_APPLY_ID");
        //付款单位pk
        String PAYMENT_UNIT_PK = boFkbx.getString("PAYMENT_UNIT_PK");
        if (dm.jdbc.util.StringUtil.isEmpty(HTZF)) {
            HTZF = "否";
        }
        //结算方式
        String strJslx = boFkbx.getString("SETTLEMENT_METHOD");
        //是否开口 0：否  1：是（无关联合同时按非开口处理，且不校验合同金额）
        String IS_KAIKOU = "1";
        if (UtilString.isEmpty(strHtsqId)) {
            if ("是".equals(HTZF)) {
                throw new BPMNError("关联合同有误，请重新关联后提交！");
            }
        } else {
            //根据合同ID获取合同申请表
            BO boHtsq = SDK.getBOAPI().query("BO_TJ_HTSQJL").addQuery("ID=", strHtsqId).detail();
            //二合一：0 历史单据：1
            String state = "";
            if (boHtsq != null) {
                IS_KAIKOU = boHtsq.getString("IS_KAIKOU");
                state = "1";
            } else {
                boHtsq = (BO) ((BOQueryAPI) SDK.getBOAPI().query("BO_EU_TJHTGLP_SPD").addQuery("ID=", strHtsqId)).detail();
                if (boHtsq != null) {
                    IS_KAIKOU = boHtsq.getString("IS_KAIKOU");
                    state = "0";
                }
            }
            if (boHtsq == null) {
                throw new BPMNError("关联合同不存在，请重新关联后提交！");
            }
            String bindid = boHtsq.getString("BINDID");
            //审核单位PK
            String REV_COMP_PK = boHtsq.getString("REV_COMP_PK");

            if ("0".equals(state) && "是".equals(HTZF)) {
                String sqlCUST_CODE = DBSql.getString("select count(*)  from   BO_EU_TJHTGLS_QSF  where  bindid='" + bindid + "'  and  CUST_CODE='" + PAYMENT_UNIT_PK + "'");
                if (!REV_COMP_PK.equals(PAYMENT_UNIT_PK) && "0".equals(sqlCUST_CODE) && "是".equals(HTZF)) {
                    throw new BPMNError("付款单位与合同签署方不符！");
                }
                if (!"冲销".equals(strJslx) && "0".equals(state) && "是".equals(HTZF)) {
                    //收款单位
                    String PAYEE_PK = boFkbx.getString("PAYEE_CARD");
                    String sqlPAYEE = "select  COUNT(*)  from  BO_EU_TJHTGLS_QSF  where CUST_CODE='" + PAYEE_PK + "'  and bindid='" + boHtsq.getString("BINDID") + "'";
                    String stateo = DBSql.getString(sqlPAYEE);

                    String fklz = DBSql.getString("select  count(1) from  BO_EU_APMGT_YGPD where BUSINESS_TYPE like '%离职补偿%' and bindid='" + bindId + "' ");
                    String cxlz = DBSql.getString("select  count(1) from  BO_EU_APMGT_YGRD where BUSINESS_TYPE like '%离职补偿%' and bindid='" + bindId + "' ");

                    if ((!"0".equals(fklz) || !"0".equals(cxlz)) && "0".equals(stateo)) {
                        throw new BPMNError("PayeeError", "收款单位与合同签署方不符！");
                    }
                }
            }
        }

        if (!UtilString.isEmpty(boFkbx.get("REMARKS"))) {
            String strSy = boFkbx.getString("REMARKS");
            String strMgzfSql = "select MINGANWZ from BO_TJ_MINGANWZ_DA where CLOSED=0";
            List<RowMap> lsMgzf = DBSql.getMaps(strMgzfSql, new Object[]{});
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

        if ("1".equals(boFkbx.get("YGGZJF"))) {
            String strYgbh = boFkbx.getString("PAYEE_NO");
            String strGzjfSql = "select * from BO_EU_RYFL_EDSY where EDSY_FLD2='" + strYgbh + "'";
            RowMap rmGzjf = DBSql.getMap(strGzjfSql, new Object[]{});
            if (rmGzjf != null) {
                BigDecimal bdSqed = baseUtil.safeDecimal(boFkbx.getString("TOTAL_PAYMENT")); // 付款金额合计
                BigDecimal bdFfed = baseUtil.safeDecimal(rmGzjf.getString("EDSY_FLD3")); // 发放额度
                BigDecimal bdZyed = baseUtil.safeDecimal(rmGzjf.getString("EDSY_FLD4")); // 占用额度
                BigDecimal bdKyed = bdFfed.subtract(bdZyed); // 可用额度


                double TOTAL_PAYMENT = baseUtil.safeDecimal(boFkbx.getString("TOTAL_PAYMENT")).doubleValue();// 付款金额合计
                double EDSY_FLD3 = baseUtil.safeDecimal(rmGzjf.getString("EDSY_FLD3")).doubleValue();// 发放额度
                double EDSY_FLD4 = baseUtil.safeDecimal(rmGzjf.getString("EDSY_FLD4")).doubleValue();// 占用额度
                double EDSY_FLD6 = baseUtil.safeDecimal(rmGzjf.getString("EDSY_FLD6")).doubleValue();// 余额
                double EDSY_FLD8 = EDSY_FLD3 - TOTAL_PAYMENT - EDSY_FLD4;//本次申请额度
                if (EDSY_FLD8 < 0) {
                    String strMsg = "工作经费申请额度为" + bdSqed + ",超出剩余可用额度" + EDSY_FLD6 + ",请修改付款金额或工作经费字段后再提交！";
                    throw new BPMNError("ygApplyFormCompleteValidate02", strMsg);
                }
            } else {
                throw new BPMNError("ygApplyFormCompleteValidate02", "您没有可用的工作经费额度，工作经费字段不能选是！");
            }
        }

        //合同单号
        String strHtbh = boFkbx.getString("CONTRACT_NUMBER");
        //合同金额 
        BigDecimal bdHtamt = baseUtil.safeDecimal(boFkbx.getString("CONTRACT_AMOUNT"));

        if ("是".equals(HTZF)) {
            // 合同金额校验

            String htSql = "select distinct CON_CATEGORY from BO_TJ_HTSQJL where MA_CON_NO='" + strHtbh + "' or CON_NO='" + strHtbh + "' ";
            String CON_CATEGORY = DBSql.getString(htSql);
            if (!"1".equals(CON_CATEGORY)) {
                if (!"冲销".equals(strJslx) && "1".equals(boFkbx.getString("PAYMENT_TYPE"))) {
                    String strJehjSql = "SELECT SUM(FKJEHJ) AS FKJEHJ FROM (" +
                            " SELECT SUM( CASE WHEN M.FKTYPE = '1' THEN M.FKJEHJ ELSE ( - 1 * M.FKJEHJ ) END ) AS FKJEHJ" +
                            " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P" +
                            " WHERE M.BINDID = P.ID" +
                            " AND ( P.CONTROLSTATE = 'active' OR P.CONTROLSTATE = 'end' ) " +
                            " AND M.HTDH = '" + strHtbh + "'" +
                            " GROUP BY M.HTDH" +
                            " UNION ALL" +
                            " SELECT SUM( CASE WHEN M.PAYMENT_TYPE = '1' THEN M.TOTAL_PAYMENT ELSE ( - 1 * M.TOTAL_PAYMENT ) END ) AS FKJEHJ" +
                            " FROM BO_EU_APMGT_DGM M,WFC_PROCESS P" +
                            " WHERE M.BINDID = P.ID" +
                            " AND ( P.CONTROLSTATE = 'active' OR P.CONTROLSTATE = 'end' ) " +
                            " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
                            " GROUP BY M.CONTRACT_NUMBER )";
                    String strJehjSqlYG =
                            " SELECT SUM( CASE WHEN M.PAYMENT_TYPE = '1' THEN M.TOTAL_PAYMENT ELSE ( - 1 * M.TOTAL_PAYMENT ) END ) AS FKJEHJ" +
                                    " FROM BO_EU_APMGT_YGM M,WFC_PROCESS P" +
                                    " WHERE M.BINDID = P.ID" +
                                    " AND ( P.CONTROLSTATE = 'active' OR P.CONTROLSTATE = 'end') " +
                                    " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
                                    " AND M.BINDID <> '" + bindId + "'" +
                                    " GROUP BY M.CONTRACT_NUMBER ";
//                     String strJehjSql = "SELECT SUM(FKJEHJ) AS FKJEHJ FROM (" +
//                    		 " SELECT SUM( CASE WHEN M.FKTYPE = '1' THEN M.FKJEHJ ELSE ( - 1 * M.FKJEHJ ) END ) AS FKJEHJ" +
//                    		 " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P" +
//                    		 " WHERE M.BINDID = P.ID" +
//                    		 " AND ( P.CONTROLSTATE = 'active' OR P.CONTROLSTATE = 'end' ) AND M.PROCESSDEFID='obj_fd6a8933299e4d4481e7dbd75ed0dadc' " +
//                    		 " AND M.HTDH = '" + strHtbh + "'" +
//                    		 " GROUP BY M.HTDH" +
//                    		 " UNION ALL" +
//                    		 " SELECT SUM( CASE WHEN M.PAYMENT_TYPE = '1' THEN M.TOTAL_PAYMENT ELSE ( - 1 * M.TOTAL_PAYMENT ) END ) AS FKJEHJ" +
//                    		 " FROM BO_EU_APMGT_DGM M,WFC_PROCESS P" +
//                    		 " WHERE M.BINDID = P.ID" +  
//                    		 " AND ( P.CONTROLSTATE = 'active' OR P.CONTROLSTATE = 'end' ) AND M.PROCESSDEFID  in ('obj_e51d4f13cde74312abada482104e0c27','obj_865d8b46b8ac483c9c4d7020db7d8e86','obj_38af3ac728c4486a984d1f07b21f7be9') " +
//                    		 " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
//                    		 " GROUP BY M.CONTRACT_NUMBER )";
                    String strJehj = DBSql.getString(strJehjSql);
                    String strJehjYG = DBSql.getString(strJehjSqlYG);

                    BigDecimal bdFkmx = new BigDecimal("0");
//                     System.out.println("com.awspaas.user.apps.tjapmgt.event.dgApplyFormCompleteValidate_strJehj:"+strJehj);
                    if (strJehj == null || strJehj.isEmpty()) {
                        bdFkmx = new BigDecimal("0");
                    } else {

                        bdFkmx = baseUtil.safeDecimal(strJehj);
                    }

                    bdFkmx = bdFkmx.add(baseUtil.safeDecimal(boFkbx.getString("TOTAL_PAYMENT")));
                    if (strJehjYG == null || strJehjYG.isEmpty()) {
                        //   bdFkmx=new BigDecimal("0");
                    } else {

                        bdFkmx = bdFkmx.add(baseUtil.safeDecimal(strJehjYG));
                    }

                    if ("0".equals(IS_KAIKOU)) {
                        //如果不是是开口合同并且是历史单据校验金额
                        if (bdHtamt.compareTo(bdFkmx) < 0) {
                            throw new BPMNError("dgApplyFormCompleteValidate02", "付款金额合计超过合同金额，请确认并修改后再提交！");
                        }
                    }
                }
            }
        }

        String TOTAL_PAYMENT = boFkbx.getString("TOTAL_PAYMENT");
        if (!"冲销".equals(strJslx) && (UtilString.isEmpty(TOTAL_PAYMENT) || "0".equals(TOTAL_PAYMENT))) {
            throw new BPMNError("无付款金额！");
        }

        //工作经费
        String YGGZJF = boFkbx.getString("YGGZJF");
        //用途
        String PURPOSE_PK = DBSql.getString("select   count(1)  from BO_EU_APMGT_YGPD    where  PURPOSE_PK= 'YT-LC040408-01'  and  bindid='" + bindId + "'");
        if (!"0".equals(PURPOSE_PK) && "1".equals(YGGZJF)) {
            throw new BPMNError("选择工作经费时不能选择此类用途！");
        }

        String PAYMENT_ACCOUNT = SDK.getRuleAPI().executeAtScript("@sqlValue(select ACCTNO from  BO_TJ_TJFRDW_DA  where  DEF='Y'  and UNIFIED_CD='" + PAYMENT_UNIT_PK + "')");
        DBSql.update("update BO_EU_APMGT_YGM  set PAYMENT_ACCOUNT='" + PAYMENT_ACCOUNT + "' where  bindid='" + bindId + "'");
        
        return true;
    }
}
