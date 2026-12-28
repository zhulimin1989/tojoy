package com.awspaas.user.apps.tjapmgt.event;

import java.util.Date;
import java.util.List;
import org.apache.commons.lang.StringUtils;
import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;
import com.alipay.sofa.common.profile.StringUtil;
import com.awspaas.user.apps.tjapmgt.util.baseUtil;

public class dgApplyCompletedAfterT extends ExecuteListener {

    public String getDescription() {
        return "付款与报销审批流完成后，回写付款记录到对应的合同、生成现金流支付台账数据";
    }

    public String getProvider() {
        return "梁雪冬";
    }

    public String getVersion() {
        return "3.0";
    }

    public void execute(ProcessExecutionContext ctx) throws Exception {
        String strState = ctx.getProcessInstance().getControlState();
        String BINDID = ctx.getProcessInstance().getId();
        //获取对公付款主表信息
        BO boFkbxM = ctx.getBO("BO_EU_APMGT_DGM");
        if ("end".equals(strState)) {
            // 旅途管家单据状态回调：流程结束后插入到回调记录表中start
            String CALLBACKNOTIFYURL = boFkbxM.get("CALLBACKNOTIFYURL") != null ? boFkbxM.getString("CALLBACKNOTIFYURL") : null;

            if (!StringUtils.isEmpty(CALLBACKNOTIFYURL)) {
                String DJBH = boFkbxM.getString("DOCUMENT_NUMBER");
                List<BO> recordList = SDK.getBOAPI().query("BO_EU_CALLBACK_RECORD").addQuery("DJBH = ", DJBH).list();
                if (recordList == null || recordList.isEmpty()) {//避免同一笔单据号重复插入
                    BO callbackBO = new BO();
                    callbackBO.set("PROCESS_ID", boFkbxM.getBindId());
                    callbackBO.set("DJBH", DJBH);
                    callbackBO.set("DJZT", "1");
                    callbackBO.set("BUSINESSEXTRAPARAM", boFkbxM.getString("BUSINESSEXTRAPARAM"));
                    callbackBO.set("CALLBACK_URL", CALLBACKNOTIFYURL);
                    callbackBO.set("STATUS", "0");      // 0待发送
                    callbackBO.set("RETRY_COUNT", 0);
                    callbackBO.set("ERROR_MSG", "");
                    callbackBO.set("CREATEDATE", new Date());
                    // 插入回调消息表 → 状态=待发送
                    SDK.getBOAPI().createDataBO("BO_EU_CALLBACK_RECORD", callbackBO, null);
                }

            }
            // 旅途管家单据状态回调：流程结束后插入到回调记录表中end

            //新旧数据实行分来处理

            String PAYMENT_TYPE = boFkbxM.getString("PAYMENT_TYPE");
            if (PAYMENT_TYPE.equals("2")) {
                DBSql.update("update  BO_EU_APMGT_DGM  set  PAYMENT_DATE=SYSDATE  where  bindid='" + BINDID + "' ");

            }
            //=========旧数据处理

            //统计付款记录 单据编号数量
            String strDjSql = "select COUNT(DJBH) AS DJCNT from BO_TJ_SJFKJL where DJBH='" + boFkbxM.getString("DOCUMENT_NUMBER") + "'";

            int iDjcnt = DBSql.getInt(strDjSql, "DJCNT");
            //如果没有付款记录创建付款记录
            if (iDjcnt == 0) {
                //获取对公付款主表合同单ID
                String strHtsqId = boFkbxM.getString("CONTRACT_APPLY_ID");
                //根据合同ID获取合同申请表
                BO boHtsq = SDK.getBOAPI().query("BO_TJ_HTSQJL").addQuery("ID=", strHtsqId).detail();
                if (boHtsq != null) {
                    String strHtbh = DBSql.getString("SELECT NVL( CON_NO ,MA_CON_NO ) AS HTDH,ID,BINDID  from BO_TJ_HTSQJL  where ID='" + strHtsqId + "'  ");
                    //已付累计金额
                    String strJehjSql = DBSql.getString("SELECT SUM(FKJEHJ) AS FKJEHJ FROM (" +
                            " SELECT SUM( CASE WHEN M.FKTYPE = '1' THEN M.FKJEHJ ELSE ( - 1 * M.FKJEHJ ) END ) AS FKJEHJ" +
                            " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P" +
                            " WHERE M.BINDID = P.ID" +
                            " AND   P.CONTROLSTATE = 'end' AND M.PROCESSDEFID  in ('obj_fd6a8933299e4d4481e7dbd75ed0dadc','obj_6078c19f550143a19e936e40ca95f464') " +
                            " AND M.HTDH = '" + strHtbh + "'" +
                            " GROUP BY M.HTDH" +
                            " UNION ALL" +
                            " SELECT SUM( CASE WHEN M.PAYMENT_TYPE = '1' THEN M.TOTAL_PAYMENT ELSE ( - 1 * M.TOTAL_PAYMENT ) END ) AS FKJEHJ" +
                            " FROM BO_EU_APMGT_DGM M,WFC_PROCESS P" +
                            " WHERE M.BINDID = P.ID" +
                            " AND  P.CONTROLSTATE = 'end'  AND M.PROCESSDEFID  in ('obj_e51d4f13cde74312abada482104e0c27','obj_865d8b46b8ac483c9c4d7020db7d8e86','obj_38af3ac728c4486a984d1f07b21f7be9')     " +
                            " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
                            " GROUP BY M.CONTRACT_NUMBER )");
                    //冲销总额
                    String cxJehjSql = DBSql.getString("SELECT SUM(BXJEHJ) AS BXJEHJ FROM (" +
                            " SELECT SUM( CASE WHEN M.YFTYPE = '1' THEN M.BXJEHJ ELSE ( - 1 * M.BXJEHJ ) END ) AS BXJEHJ" +
                            " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P" +
                            " WHERE M.BINDID = P.ID" +
                            " AND   P.CONTROLSTATE = 'end' AND M.PROCESSDEFID  in ('obj_fd6a8933299e4d4481e7dbd75ed0dadc','obj_6078c19f550143a19e936e40ca95f464') " +
                            " AND M.HTDH = '" + strHtbh + "'" +
                            " GROUP BY M.HTDH" +
                            " UNION ALL" +
                            " SELECT SUM( CASE WHEN M.REIMBURSEMENT_TYPE = '1' THEN M.TOTAL_REIMBURSEMENT ELSE ( - 1 * M.TOTAL_REIMBURSEMENT ) END ) AS BXJEHJ" +
                            " FROM BO_EU_APMGT_DGM M,WFC_PROCESS P" +
                            " WHERE M.BINDID = P.ID" +
                            " AND  P.CONTROLSTATE = 'end'  AND M.PROCESSDEFID  in ('obj_e51d4f13cde74312abada482104e0c27','obj_865d8b46b8ac483c9c4d7020db7d8e86','obj_38af3ac728c4486a984d1f07b21f7be9')     " +
                            " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
                            " GROUP BY M.CONTRACT_NUMBER )");

                    if (strJehjSql != null && !strJehjSql.equals("null") && !strJehjSql.isEmpty()) {
                        DBSql.update("update  BO_TJ_HTSQJL  set OCCURRED_AMT='" + strJehjSql + "' where BINDID='" + BINDID + "'");
                        //冲销总额
                        DBSql.update("update  BO_TJ_HTSQJL  set INVOICE_AMT='" + cxJehjSql + "' where BINDID='" + BINDID + "'");
                        //已付累计金额
                        Double OCCURRED_AMT = Double.parseDouble(strJehjSql);
                        //冲销总额
                        Double INVOICE_AMT = Double.parseDouble(cxJehjSql);
                        //应冲金额
                        double UNINVOICED_AMT = OCCURRED_AMT - INVOICE_AMT;
                        DBSql.update("update  BO_TJ_HTSQJL  set YSLJ_AMT='" + UNINVOICED_AMT + "' where BINDID='" + BINDID + "'");

                        //资金计划金额

                        String CON_AMTSql = DBSql.getString("SELECT sum(FK_AMT)  from  BO_TJ_FK_PLAN  where BINDID='" + BINDID + "'");
                        Double CON_AMT = Double.parseDouble(StringUtil.isNotEmpty(CON_AMTSql) ? CON_AMTSql : "0");
                        //可用金额
                        double KYYE = CON_AMT - OCCURRED_AMT;
                        DBSql.update("update  BO_TJ_HTSQJL  set KYYE='" + KYYE + "' where BINDID='" + BINDID + "'");
                    }

                    BO boSjfkjl = new BO();
                    boSjfkjl.set("DJBH", boFkbxM.getString("DOCUMENT_NUMBER"));
                    boSjfkjl.set("FKJEHJ", boFkbxM.getString("TOTAL_PAYMENT"));
                    boSjfkjl.set("BXJEHJ", boFkbxM.getString("TOTAL_REIMBURSEMENT"));
                    //增加新的付款记录
                    if (boHtsq.getBindId().isEmpty()) {
                        UserContext uc = UserContext.fromUID(boFkbxM.getString("OPERATOR"));
                        SDK.getBOAPI().createDataBO("BO_TJ_SJFKJL", boSjfkjl, uc);
                    } else {
                        SDK.getBOAPI().create("BO_TJ_SJFKJL", boSjfkjl, boHtsq.getBindId(), boFkbxM.getString("OPERATOR"));
                    }
                }
            }

            //=========新数据处理

            //获取对公付款主表信息
            boFkbxM = ctx.getBO("BO_EU_APMGT_DGM");
            //统计付款记录 单据编号数量
            strDjSql = "select COUNT(DJBH) AS DJCNT from BO_EU_TJHTGLS_ZFR where DJBH='" + boFkbxM.getString("DOCUMENT_NUMBER") + "'";

            iDjcnt = DBSql.getInt(strDjSql, "DJCNT");
            //如果没有付款记录创建付款记录
            if (iDjcnt == 0) {
                //获取对公付款主表合同单ID
                String strHtsqId = boFkbxM.getString("CONTRACT_APPLY_ID");
                //根据合同ID获取合同申请表
                BO boHtsq = SDK.getBOAPI().query("BO_EU_TJHTGLP_SPD").addQuery("ID=", strHtsqId).detail();
                if (boHtsq != null) {
                    String strHtbh = DBSql.getString("SELECT   SPDH AS MA_CON_NO  from BO_EU_TJHTGLP_SPD where ID='" + strHtsqId + "' ");

                    //已付累计金额
                    String strJehjSql = DBSql.getString("SELECT SUM(FKJEHJ) AS FKJEHJ FROM (" +
                            " SELECT SUM( CASE WHEN M.FKTYPE = '1' THEN M.FKJEHJ ELSE ( - 1 * M.FKJEHJ ) END ) AS FKJEHJ" +
                            " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P" +
                            " WHERE M.BINDID = P.ID" +
                            " AND   P.CONTROLSTATE = 'end' AND M.PROCESSDEFID  in ('obj_fd6a8933299e4d4481e7dbd75ed0dadc','obj_6078c19f550143a19e936e40ca95f464') " +
                            " AND M.HTDH = '" + strHtbh + "'" +
                            " GROUP BY M.HTDH" +
                            " UNION ALL" +
                            " SELECT SUM( CASE WHEN M.PAYMENT_TYPE = '1' THEN M.TOTAL_PAYMENT ELSE ( - 1 * M.TOTAL_PAYMENT ) END ) AS FKJEHJ" +
                            " FROM BO_EU_APMGT_DGM M,WFC_PROCESS P" +
                            " WHERE M.BINDID = P.ID" +
                            " AND  P.CONTROLSTATE = 'end'  AND M.PROCESSDEFID  in ('obj_e51d4f13cde74312abada482104e0c27','obj_865d8b46b8ac483c9c4d7020db7d8e86','obj_38af3ac728c4486a984d1f07b21f7be9')     " +
                            " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
                            " GROUP BY M.CONTRACT_NUMBER )");
                    //冲销总额
                    String cxJehjSql = DBSql.getString("SELECT SUM(BXJEHJ) AS BXJEHJ FROM (" +
                            " SELECT SUM( CASE WHEN M.YFTYPE = '1' THEN M.BXJEHJ ELSE ( - 1 * M.BXJEHJ ) END ) AS BXJEHJ" +
                            " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P" +
                            " WHERE M.BINDID = P.ID" +
                            " AND   P.CONTROLSTATE = 'end' AND M.PROCESSDEFID  in ('obj_fd6a8933299e4d4481e7dbd75ed0dadc','obj_6078c19f550143a19e936e40ca95f464') " +
                            " AND M.HTDH = '" + strHtbh + "'" +
                            " GROUP BY M.HTDH" +
                            " UNION ALL" +
                            " SELECT SUM( CASE WHEN M.REIMBURSEMENT_TYPE = '1' THEN M.TOTAL_REIMBURSEMENT ELSE ( - 1 * M.TOTAL_REIMBURSEMENT ) END ) AS BXJEHJ" +
                            " FROM BO_EU_APMGT_DGM M,WFC_PROCESS P" +
                            " WHERE M.BINDID = P.ID" +
                            " AND  P.CONTROLSTATE = 'end'  AND M.PROCESSDEFID  in ('obj_e51d4f13cde74312abada482104e0c27','obj_865d8b46b8ac483c9c4d7020db7d8e86','obj_38af3ac728c4486a984d1f07b21f7be9')     " +
                            " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
                            " GROUP BY M.CONTRACT_NUMBER )");


                    if (strJehjSql == null || strJehjSql.isEmpty()) {
                        strJehjSql = "0";
                    }
                    if (cxJehjSql == null || cxJehjSql.isEmpty()) {
                        cxJehjSql = "0";
                    }

                    BO boSjfkjl = new BO();
                    boSjfkjl.set("DJBH", boFkbxM.getString("DOCUMENT_NUMBER"));
                    boSjfkjl.set("FKJEHJ", boFkbxM.getString("TOTAL_PAYMENT"));
                    boSjfkjl.set("BXJEHJ", boFkbxM.getString("TOTAL_REIMBURSEMENT"));

                    DBSql.update("update  BO_EU_TJHTGLP_SPD  set OCCURRED_AMT='" + strJehjSql + "' where BINDID='" + BINDID + "'");
                    //冲销总额
                    DBSql.update("update  BO_EU_TJHTGLP_SPD  set INVOICE_AMT='" + cxJehjSql + "' where BINDID='" + BINDID + "'");
                    //已付累计金额
                    Double OCCURRED_AMT = Double.parseDouble(strJehjSql);
                    //冲销总额
                    Double INVOICE_AMT = Double.parseDouble(cxJehjSql);
                    //应冲金额
                    double UNINVOICED_AMT = OCCURRED_AMT - INVOICE_AMT;
                    DBSql.update("update  BO_EU_TJHTGLP_SPD  set UNINVOICED_AMT='" + UNINVOICED_AMT + "' where BINDID='" + BINDID + "'");
                    //合同金额

                    String CON_AMTSql = DBSql.getString("SELECT ZFPHJ_AMT  from  BO_EU_TJHTGLP_SPD  where BINDID='" + BINDID + "'");
                    Double CON_AMT = Double.parseDouble(StringUtil.isNotEmpty(CON_AMTSql) ? CON_AMTSql : "0");
                    //可用金额
                    double KYYE = CON_AMT - OCCURRED_AMT;
                    DBSql.update("update  BO_EU_TJHTGLP_SPD  set KYYE='" + KYYE + "' where BINDID='" + BINDID + "'");
                    //增加新的付款记录
                    if (boHtsq.getBindId().isEmpty()) {
                        UserContext uc = UserContext.fromUID(boFkbxM.getString("JBR"));
                        SDK.getBOAPI().createDataBO("BO_EU_TJHTGLS_ZFR", boSjfkjl, uc);
                    } else {
                        SDK.getBOAPI().create("BO_EU_TJHTGLS_ZFR", boSjfkjl, boHtsq.getBindId(), boFkbxM.getString("OPERATOR"));
                    }
                }
            }
            baseUtil.htEHYtb(boFkbxM.getString("CONTRACT_NUMBER"), boFkbxM.getString("APV_BINDID"));
            baseUtil.hxzxsDG(BINDID, boFkbxM);
        }
        //准备回写执行数
        JBDateUP("");
    }


    public void JBDateUP(String h) {
        //流程补偿事件
        String sql = "SELECT DJBH,FKJEHJ FROM BO_EU_TJHTGLS_ZFR  WHERE DJBH IN (SELECT DOCUMENT_NUMBER from BO_EU_APMGT_DGM  where  PAYMENT_TYPE='2') and FKJEHJ>0";
        List<RowMap> dataList = DBSql.getMaps(sql);
        if (dataList != null && !dataList.isEmpty()) {
            for (RowMap rowMap : dataList) {
                String DJBH = rowMap.getString("DJBH");
                String FKJEHJ = rowMap.getString("FKJEHJ");
                DBSql.update("UPDATE BO_EU_TJHTGLS_ZFR SET FKJEHJ='-" + FKJEHJ + "' WHERE DJBH='" + DJBH + "'");
            }
        }
    }
}