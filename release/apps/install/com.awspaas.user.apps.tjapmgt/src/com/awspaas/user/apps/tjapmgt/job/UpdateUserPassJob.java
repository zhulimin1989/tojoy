package com.awspaas.user.apps.tjapmgt.job;

import java.math.BigDecimal;
import java.util.List;

import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;
import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;
import com.actionsoft.sdk.local.api.BOQueryAPI;

public class UpdateUserPassJob implements IJob {

    public void execute(JobExecutionContext arg0) throws JobExecutionException {
        //对公补偿事件
        List<RowMap> userList = DBSql.getMaps("SELECT ID from  WFC_PROCESS  WHERE  ID in (SELECT  BINDID from  BO_EU_APMGT_DGM  WHERE PAYMENT_DATE is not null  AND  ISEND='0'  AND BINDID NOT in  (SELECT  PROCESSINSTID from WFC_TASK  where  TASKSTATE='1'  ))",
                new Object[0]);
        for (RowMap rowMap : userList) {
            //流程实例Id
            String bindid = rowMap.getString("ID");

            //新旧数据实行分来处理

            //=========旧数据处理
            //获取对公付款主表信息
            BO boFkbxM = SDK.getBOAPI().query("BO_EU_APMGT_DGM").detailByBindId(bindid);
            //统计付款记录 单据编号数量
            String strDjSql = "select COUNT(DJBH) AS DJCNT from BO_TJ_SJFKJL where DJBH='" + boFkbxM.getString("DOCUMENT_NUMBER") + "'";

            int iDjcnt = DBSql.getInt(strDjSql, "DJCNT");
            //如果没有付款记录创建付款记录
            if (iDjcnt == 0) {
                //获取对公付款主表合同单ID
                String strHtsqId = boFkbxM.getString("CONTRACT_APPLY_ID");
                //根据合同ID获取合同申请表
                BO boHtsq = (BO) ((BOQueryAPI) SDK.getBOAPI().query("BO_TJ_HTSQJL").addQuery("ID=", strHtsqId)).detail();

                if (boHtsq != null) {


                    //已付累计金额
                    BigDecimal bdHtyf = new BigDecimal(boHtsq.getString("OCCURRED_AMT"));
                    //已收票金额
                    BigDecimal bdHtKp = new BigDecimal(boHtsq.getString("INVOICE_AMT"));
                    //付款合计
                    BigDecimal bdFklj = new BigDecimal(boFkbxM.getString("TOTAL_PAYMENT"));
                    //报销合计
                    BigDecimal bdKplj = new BigDecimal(boFkbxM.getString("TOTAL_REIMBURSEMENT"));

                    BigDecimal bdTmp1 = BigDecimal.ZERO;
                    BigDecimal bdTmp2 = BigDecimal.ZERO;
                    BigDecimal bdTmp3 = BigDecimal.ZERO;
                    //付款类型1:付款 2还款

                    //付款类型=付款   已付累计金额+付款合计
                    if ("1".equals(boFkbxM.get("PAYMENT_TYPE"))) {
                        bdTmp1 = bdHtyf.add(bdFklj);


                    }
                    //付款类型=还款   已付累计金额-付款合计
                    if ("2".equals(boFkbxM.get("PAYMENT_TYPE"))) {
                        bdTmp1 = bdHtyf.subtract(bdFklj);
                    }
                    //报销类型1:收票  2:退票
                    //报销类型=收票  已付累计金额=已收票金额+报销合计
                    if ("1".equals(boFkbxM.get("REIMBURSEMENT_TYPE"))) {
                        bdTmp2 = bdHtKp.add(bdKplj);
                    }
                    //报销类型=退票  已收票金额= 已收票金额-报销合计
                    if ("2".equals(boFkbxM.get("REIMBURSEMENT_TYPE"))) {
                        bdTmp2 = bdHtKp.subtract(bdKplj);
                    }
                    //应冲金额=支付总金额-冲销总金额
                    bdTmp3 = bdTmp1.subtract(bdTmp2);


                    //更新合同申请表 已付累计金额    已收票金额
                    BO boHtsqjl = new BO();
                    boHtsqjl.setId(strHtsqId);
                    boHtsqjl.set("OCCURRED_AMT", bdTmp1);
                    boHtsqjl.set("INVOICE_AMT", bdTmp2);
                    boHtsqjl.set("UNINVOICED_AMT", bdTmp3);
                    SDK.getBOAPI().update("BO_TJ_HTSQJL", boHtsqjl);

                    BO boSjfkjl = new BO();
                    boSjfkjl.set("DJBH", boFkbxM.getString("DOCUMENT_NUMBER"));
                    boSjfkjl.set("FKJEHJ", boFkbxM.getString("TOTAL_PAYMENT"));
                    boSjfkjl.set("BXJEHJ", boFkbxM.getString("TOTAL_REIMBURSEMENT"));
                    //增加新的付款记录
                    if (boHtsq.getBindId().isEmpty()) {
                        UserContext uc = UserContext.fromUID(boFkbxM.getString("JBR"));
                        SDK.getBOAPI().createDataBO("BO_TJ_SJFKJL", boSjfkjl, uc);
                    } else {
                        SDK.getBOAPI().create("BO_TJ_SJFKJL", boSjfkjl, boHtsq.getBindId(), boFkbxM.getString("OPERATOR"));
                    }
                }
            }

            //=========新数据处理

            //获取对公付款主表信息
            boFkbxM = SDK.getBOAPI().query("BO_EU_APMGT_DGM").detailByBindId(bindid);
            //统计付款记录 单据编号数量
            strDjSql = "select COUNT(DJBH) AS DJCNT from BO_EU_TJHTGLS_ZFR where DJBH='" + boFkbxM.getString("DOCUMENT_NUMBER") + "'";

            iDjcnt = DBSql.getInt(strDjSql, "DJCNT");
            //如果没有付款记录创建付款记录
            if (iDjcnt == 0) {
                //获取对公付款主表合同单ID
                String strHtsqId = boFkbxM.getString("CONTRACT_APPLY_ID");
                //根据合同ID获取合同申请表
                BO boHtsq = (BO) ((BOQueryAPI) SDK.getBOAPI().query("BO_EU_TJHTGLP_SPD").addQuery("ID=", strHtsqId)).detail();

                if (boHtsq != null) {
                    String strHtbh = DBSql.getString("SELECT   NVL( CON_NO,MA_CON_NO ) AS MA_CON_NO  from BO_EU_TJHTGLP_SPD where ID='" + strHtsqId + "' ");

                    //已付累计金额
                    String strJehjSql = DBSql.getString("SELECT SUM(FKJEHJ) AS FKJEHJ FROM (" +
                            " SELECT SUM( CASE WHEN M.FKTYPE = '1' THEN M.FKJEHJ ELSE ( - 1 * M.FKJEHJ ) END ) AS FKJEHJ" +
                            " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P" +
                            " WHERE M.BINDID = P.ID" +
                            " AND   P.CONTROLSTATE = 'end' AND M.PROCESSDEFID  in ('obj_fd6a8933299e4d4481e7dbd75ed0dadc','obj_6078c19f550143a19e936e40ca95f464')  " +
                            " AND M.HTDH = '" + strHtbh + "'" +
                            " GROUP BY M.HTDH" +
                            " UNION ALL" +
                            " SELECT SUM( CASE WHEN M.PAYMENT_TYPE = '1' THEN M.TOTAL_PAYMENT ELSE ( - 1 * M.TOTAL_PAYMENT ) END ) AS FKJEHJ" +
                            " FROM BO_EU_APMGT_DGM M,WFC_PROCESS P" +
                            " WHERE M.BINDID = P.ID" +
                            " AND  P.CONTROLSTATE = 'end'  AND M.PROCESSDEFID in ('obj_e51d4f13cde74312abada482104e0c27','obj_865d8b46b8ac483c9c4d7020db7d8e86','obj_38af3ac728c4486a984d1f07b21f7be9')   " +
                            " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
                            " GROUP BY M.CONTRACT_NUMBER )");
                    //冲销总额
                    String cxJehjSql = DBSql.getString("SELECT SUM(BXJEHJ) AS BXJEHJ FROM (" +
                            " SELECT SUM( CASE WHEN M.YFTYPE = '1' THEN M.BXJEHJ ELSE ( - 1 * M.BXJEHJ ) END ) AS BXJEHJ" +
                            " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P" +
                            " WHERE M.BINDID = P.ID" +
                            " AND   P.CONTROLSTATE = 'end' AND M.PROCESSDEFID  in ('obj_fd6a8933299e4d4481e7dbd75ed0dadc','obj_6078c19f550143a19e936e40ca95f464')  " +
                            " AND M.HTDH = '" + strHtbh + "'" +
                            " GROUP BY M.HTDH" +
                            " UNION ALL" +
                            " SELECT SUM( CASE WHEN M.REIMBURSEMENT_TYPE = '1' THEN M.TOTAL_REIMBURSEMENT ELSE ( - 1 * M.TOTAL_REIMBURSEMENT ) END ) AS BXJEHJ" +
                            " FROM BO_EU_APMGT_DGM M,WFC_PROCESS P" +
                            " WHERE M.BINDID = P.ID" +
                            " AND  P.CONTROLSTATE = 'end'  AND M.PROCESSDEFID in ('obj_e51d4f13cde74312abada482104e0c27','obj_865d8b46b8ac483c9c4d7020db7d8e86','obj_38af3ac728c4486a984d1f07b21f7be9')   " +
                            " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
                            " GROUP BY M.CONTRACT_NUMBER )");


                    if (strJehjSql == null || strJehjSql.isEmpty()) {
                        strJehjSql = "0";
                    }
                    if (cxJehjSql == null || cxJehjSql.isEmpty()) {
                        cxJehjSql = "0";
                    }

                    //已付累计金额
                    BigDecimal bdHtyf = new BigDecimal(strJehjSql);
                    //已收票金额
                    BigDecimal bdHtKp = new BigDecimal(cxJehjSql);
                    //付款合计
                    BigDecimal bdFklj = new BigDecimal(boFkbxM.getString("TOTAL_PAYMENT"));
                    //报销合计
                    BigDecimal bdKplj = new BigDecimal(boFkbxM.getString("TOTAL_REIMBURSEMENT"));

                    BigDecimal bdTmp1 = BigDecimal.ZERO;
                    BigDecimal bdTmp2 = BigDecimal.ZERO;
                    BigDecimal bdTmp3 = BigDecimal.ZERO;
                    //付款类型1:付款 2还款

                    //付款类型=付款   已付累计金额+付款合计
                    if ("1".equals(boFkbxM.get("PAYMENT_TYPE"))) {
                        bdTmp1 = bdHtyf.add(bdFklj);
                    }
                    //付款类型=还款   已付累计金额-付款合计
                    if ("2".equals(boFkbxM.get("PAYMENT_TYPE"))) {
                        bdTmp1 = bdHtyf.subtract(bdFklj);
                    }
                    //报销类型1:收票  2:退票
                    //报销类型=收票  已付累计金额=已收票金额+报销合计
                    if ("1".equals(boFkbxM.get("REIMBURSEMENT_TYPE"))) {
                        bdTmp2 = bdHtKp.add(bdKplj);
                    }
                    //报销类型=退票  已收票金额= 已收票金额-报销合计
                    if ("2".equals(boFkbxM.get("REIMBURSEMENT_TYPE"))) {
                        bdTmp2 = bdHtKp.subtract(bdKplj);
                    }

                    //应冲金额=支付总金额-冲销总金额
                    bdTmp3 = bdTmp1.subtract(bdTmp2);


                    //更新合同申请表 已付累计金额    已收票金额
                    BO boHtsqjl = new BO();
                    boHtsqjl.setId(strHtsqId);
                    boHtsqjl.set("OCCURRED_AMT", bdTmp1);
                    boHtsqjl.set("INVOICE_AMT", bdTmp2);
                    boHtsqjl.set("UNINVOICED_AMT", bdTmp3);
                    SDK.getBOAPI().update("BO_EU_TJHTGLP_SPD", boHtsqjl);

                    BO boSjfkjl = new BO();
                    boSjfkjl.set("DJBH", boFkbxM.getString("DOCUMENT_NUMBER"));
                    boSjfkjl.set("FKJEHJ", boFkbxM.getString("TOTAL_PAYMENT"));
                    boSjfkjl.set("BXJEHJ", boFkbxM.getString("TOTAL_REIMBURSEMENT"));

                    //增加新的付款记录
                    if (boHtsq.getBindId().isEmpty()) {
                        UserContext uc = UserContext.fromUID(boFkbxM.getString("JBR"));
                        SDK.getBOAPI().createDataBO("BO_EU_TJHTGLS_ZFR", boSjfkjl, uc);
                    } else {
                        SDK.getBOAPI().create("BO_EU_TJHTGLS_ZFR", boSjfkjl, boHtsq.getBindId(), boFkbxM.getString("OPERATOR"));
                    }
                    DBSql.update("UPDATE BO_EU_TJHTGLP_SPD  set  OCCURRED_AMT='" + bdTmp1 + "', INVOICE_AMT='" + bdTmp2 + "', UNINVOICED_AMT='" + bdTmp3 + "'  where   ID='" + strHtsqId + "'");
                }
            }
        }
    }
}