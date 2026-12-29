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

public class UpdateUserPassJob implements IJob {

    private static final int MAX_ROWS_PER_RUN = 200;

    public void execute(JobExecutionContext arg0) throws JobExecutionException {
        //对公补偿事件：仅处理已结束、无活动待办任务、未发送且已填写付款日期的单据，限制单次处理数量
        String querySql = "select * from (" +
                " SELECT D.BINDID AS ID FROM BO_EU_APMGT_DGM D, WFC_PROCESS P " +
                " WHERE D.BINDID = P.ID AND P.CONTROLSTATE = 'end' " +
                " AND D.PAYMENT_DATE IS NOT NULL AND NVL(D.ISEND,'0')='0' " +
                " AND NOT EXISTS (SELECT 1 FROM WFC_TASK T WHERE T.PROCESSINSTID = D.BINDID AND T.TASKSTATE = '1') " +
                " ORDER BY D.BINDID) WHERE ROWNUM <= ?";
        List<RowMap> userList = DBSql.getMaps(querySql, new Object[]{MAX_ROWS_PER_RUN});
        if (userList == null || userList.isEmpty()) {
            return;
        }
        for (RowMap rowMap : userList) {
            //流程实例Id
            String bindid = rowMap.getString("ID");
            if (isBlank(bindid)) {
                continue;
            }

            //新旧数据实行分来处理
            //获取对公付款主表信息（主表只查询一次，避免重复查询）
            BO boFkbxM = SDK.getBOAPI().query("BO_EU_APMGT_DGM").detailByBindId(bindid);
            if (boFkbxM == null) {
                continue;
            }
            String strDocNum = boFkbxM.getString("DOCUMENT_NUMBER");
            String strHtsqId = boFkbxM.getString("CONTRACT_APPLY_ID");
            String strJbr = boFkbxM.getString("JBR");
            if (isBlank(strJbr)) {
                strJbr = boFkbxM.getString("OPERATOR");
            }

            //=========旧数据处理
            //统计付款记录 单据编号数量
            int iDjcnt = "0".equals(DBSql.getString("select COUNT(DJBH) AS DJCNT from BO_TJ_SJFKJL where DJBH=?", new Object[]{strDocNum})) ? 0 : 1;
            //如果没有付款记录创建付款记录
            if (iDjcnt == 0 && !isBlank(strHtsqId)) {
                //根据合同ID获取合同申请表
                BO boHtsq = SDK.getBOAPI().query("BO_TJ_HTSQJL").addQuery("ID=", strHtsqId).detail();
                if (boHtsq != null) {
                    //已付累计金额
                    BigDecimal bdHtyf = decimal(boHtsq.getString("OCCURRED_AMT"));
                    //已收票金额
                    BigDecimal bdHtKp = decimal(boHtsq.getString("INVOICE_AMT"));
                    //付款合计
                    BigDecimal bdFklj = decimal(boFkbxM.getString("TOTAL_PAYMENT"));
                    //报销合计
                    BigDecimal bdKplj = decimal(boFkbxM.getString("TOTAL_REIMBURSEMENT"));

                    BigDecimal bdTmp1 = BigDecimal.ZERO;
                    BigDecimal bdTmp2 = BigDecimal.ZERO;
                    //付款类型1:付款 2还款
                    if ("1".equals(boFkbxM.get("PAYMENT_TYPE"))) {
                        bdTmp1 = bdHtyf.add(bdFklj);
                    }
                    if ("2".equals(boFkbxM.get("PAYMENT_TYPE"))) {
                        bdTmp1 = bdHtyf.subtract(bdFklj);
                    }
                    //报销类型1:收票 2:退票
                    if ("1".equals(boFkbxM.get("REIMBURSEMENT_TYPE"))) {
                        bdTmp2 = bdHtKp.add(bdKplj);
                    }
                    if ("2".equals(boFkbxM.get("REIMBURSEMENT_TYPE"))) {
                        bdTmp2 = bdHtKp.subtract(bdKplj);
                    }
                    //应冲金额=支付总金额-冲销总金额
                    BigDecimal bdTmp3 = bdTmp1.subtract(bdTmp2);

                    //更新合同申请表 已付累计金额    已收票金额
                    BO boHtsqjl = new BO();
                    boHtsqjl.setId(strHtsqId);
                    boHtsqjl.set("OCCURRED_AMT", bdTmp1);
                    boHtsqjl.set("INVOICE_AMT", bdTmp2);
                    boHtsqjl.set("UNINVOICED_AMT", bdTmp3);
                    SDK.getBOAPI().update("BO_TJ_HTSQJL", boHtsqjl);

                    BO boSjfkjl = new BO();
                    boSjfkjl.set("DJBH", strDocNum);
                    boSjfkjl.set("FKJEHJ", boFkbxM.getString("TOTAL_PAYMENT"));
                    boSjfkjl.set("BXJEHJ", boFkbxM.getString("TOTAL_REIMBURSEMENT"));
                    //增加新的付款记录
                    String htBindId = boHtsq.getBindId();
                    if (isBlank(htBindId)) {
                        UserContext uc = isBlank(strJbr) ? null : UserContext.fromUID(strJbr);
                        SDK.getBOAPI().createDataBO("BO_TJ_SJFKJL", boSjfkjl, uc);
                    } else {
                        SDK.getBOAPI().create("BO_TJ_SJFKJL", boSjfkjl, htBindId, boFkbxM.getString("OPERATOR"));
                    }
                }
            }

            //=========新数据处理
            //统计付款记录 单据编号数量
            iDjcnt = "0".equals(DBSql.getString("select COUNT(DJBH) AS DJCNT from BO_EU_TJHTGLS_ZFR where DJBH=?", new Object[]{strDocNum})) ? 0 : 1;
            //如果没有付款记录创建付款记录
            if (iDjcnt == 0 && !isBlank(strHtsqId)) {
                //根据合同ID获取合同申请表
                BO boHtsq = SDK.getBOAPI().query("BO_EU_TJHTGLP_SPD").addQuery("ID=", strHtsqId).detail();
                if (boHtsq != null) {
                    String strHtbh = DBSql.getString("SELECT NVL(CON_NO,MA_CON_NO) AS MA_CON_NO from BO_EU_TJHTGLP_SPD where ID=?", new Object[]{strHtsqId});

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

                    //已付累计金额
                    BigDecimal bdHtyf = decimal(strJehjSql);
                    //已收票金额
                    BigDecimal bdHtKp = decimal(cxJehjSql);
                    //付款合计
                    BigDecimal bdFklj = decimal(boFkbxM.getString("TOTAL_PAYMENT"));
                    //报销合计
                    BigDecimal bdKplj = decimal(boFkbxM.getString("TOTAL_REIMBURSEMENT"));

                    BigDecimal bdTmp1 = BigDecimal.ZERO;
                    BigDecimal bdTmp2 = BigDecimal.ZERO;
                    //付款类型1:付款 2还款
                    if ("1".equals(boFkbxM.get("PAYMENT_TYPE"))) {
                        bdTmp1 = bdHtyf.add(bdFklj);
                    }
                    if ("2".equals(boFkbxM.get("PAYMENT_TYPE"))) {
                        bdTmp1 = bdHtyf.subtract(bdFklj);
                    }
                    //报销类型1:收票 2:退票
                    if ("1".equals(boFkbxM.get("REIMBURSEMENT_TYPE"))) {
                        bdTmp2 = bdHtKp.add(bdKplj);
                    }
                    if ("2".equals(boFkbxM.get("REIMBURSEMENT_TYPE"))) {
                        bdTmp2 = bdHtKp.subtract(bdKplj);
                    }

                    //应冲金额=支付总金额-冲销总金额
                    BigDecimal bdTmp3 = bdTmp1.subtract(bdTmp2);

                    //更新合同申请表 已付累计金额    已收票金额
                    BO boHtsqjl = new BO();
                    boHtsqjl.setId(strHtsqId);
                    boHtsqjl.set("OCCURRED_AMT", bdTmp1);
                    boHtsqjl.set("INVOICE_AMT", bdTmp2);
                    boHtsqjl.set("UNINVOICED_AMT", bdTmp3);
                    SDK.getBOAPI().update("BO_EU_TJHTGLP_SPD", boHtsqjl);

                    BO boSjfkjl = new BO();
                    boSjfkjl.set("DJBH", strDocNum);
                    boSjfkjl.set("FKJEHJ", boFkbxM.getString("TOTAL_PAYMENT"));
                    boSjfkjl.set("BXJEHJ", boFkbxM.getString("TOTAL_REIMBURSEMENT"));

                    //增加新的付款记录
                    String htBindId = boHtsq.getBindId();
                    if (isBlank(htBindId)) {
                        UserContext uc = isBlank(strJbr) ? null : UserContext.fromUID(strJbr);
                        SDK.getBOAPI().createDataBO("BO_EU_TJHTGLS_ZFR", boSjfkjl, uc);
                    } else {
                        SDK.getBOAPI().create("BO_EU_TJHTGLS_ZFR", boSjfkjl, htBindId, boFkbxM.getString("OPERATOR"));
                    }
                    DBSql.update("UPDATE BO_EU_TJHTGLP_SPD set OCCURRED_AMT=?, INVOICE_AMT=?, UNINVOICED_AMT=? where ID=?",
                            new Object[]{bdTmp1, bdTmp2, bdTmp3, strHtsqId});
                }
            }
        }
    }

    private boolean isBlank(String value) {
        return value == null || value.trim().isEmpty();
    }

    private BigDecimal decimal(String value) {
        if (value == null) {
            return BigDecimal.ZERO;
        }
        String trimmed = value.trim();
        if (trimmed.isEmpty() || "null".equalsIgnoreCase(trimmed)) {
            return BigDecimal.ZERO;
        }
        try {
            return new BigDecimal(trimmed);
        } catch (NumberFormatException e) {
            return BigDecimal.ZERO;
        }
    }
}
