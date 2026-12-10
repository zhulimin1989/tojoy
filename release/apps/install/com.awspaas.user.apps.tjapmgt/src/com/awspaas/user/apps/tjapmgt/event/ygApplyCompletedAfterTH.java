package com.awspaas.user.apps.tjapmgt.event;

import java.math.BigDecimal;
import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.List;

import org.quartz.JobExecutionException;
import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;
import com.actionsoft.sdk.local.api.BOQueryAPI;
import com.alipay.sofa.common.profile.StringUtil;
import com.awspaas.user.apps.tjapmgt.util.baseUtil;
import com.awspaas.user.apps.tjapmgt.util.publicBaseUtil;

public class ygApplyCompletedAfterTH extends ExecuteListener {
    public String getDescription() {
        return "员工回写执行数";
    }

    public String getProvider() {
        return "梁雪冬";
    }

    public String getVersion() {
        return "3.0";
    }

    public void execute(ProcessExecutionContext ctx) throws Exception {
        String strState = ctx.getProcessInstance().getControlState();
        System.out.println("void com.awspaas.user.apps.tjapmgt.event.dgApplyCompletedAfterT.execute:" + strState);
        String BINDID = ctx.getProcessInstance().getId();

        //获取员工付款主表信息
        BO boFkbxM = ctx.getBO("BO_EU_APMGT_YGM");
        //合同支付 1:是 0：否
        String HTZF = boFkbxM.getString("SFHTZF");
        //所属集团
        String SSJT = boFkbxM.getString("SSJT");

        if ("end".equals(strState)) {

            if ("2".equals(boFkbxM.get("PAYMENT_TYPE"))) {
                DBSql.update("update  BO_EU_APMGT_YGM  set PAYMENT_DATE=SYSDATE  where  bindid='" + BINDID + "'");
            }
            baseUtil.hxzxsYG(BINDID, boFkbxM);
        }
        if ("end".equals(strState) && HTZF.equals("是")) {
            //新旧数据实行分来处理


            //=========旧数据处理
            //获取对公付款主表信息
//	      BO boFkbxM = ctx.getBO("BO_EU_APMGT_DGM");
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
                    String strHtbh = DBSql.getString("SELECT NVL( CON_NO ,MA_CON_NO ) AS HTDH,ID,BINDID  from BO_TJ_HTSQJL  where ID='" + strHtsqId + "'  ");

//	        //已付累计金额
//	        BigDecimal bdHtyf = new BigDecimal(boHtsq.getString("OCCURRED_AMT"));
//	        //已收票金额
//	        BigDecimal bdHtKp = new BigDecimal(boHtsq.getString("INVOICE_AMT"));
//	        //付款合计
//	        BigDecimal bdFklj = new BigDecimal(boFkbxM.getString("TOTAL_PAYMENT"));
//	        //报销合计
//	        BigDecimal bdKplj = new BigDecimal(boFkbxM.getString("TOTAL_REIMBURSEMENT"));
                    //
//	        BigDecimal bdTmp1 = new BigDecimal("0.00");
//	        BigDecimal bdTmp2 = new BigDecimal("0.00");
//	        BigDecimal bdTmp3 = new BigDecimal("0.00");
//	        //付款类型1:付款 2还款
//	        
//	        //付款类型=付款   已付累计金额+付款合计
//	        if ("1".equals(boFkbxM.get("PAYMENT_TYPE"))) {
//	          bdTmp1 = bdHtyf.add(bdFklj);
//	         
                    //
//	        }
//	        //付款类型=还款   已付累计金额-付款合计
//	        if ("2".equals(boFkbxM.get("PAYMENT_TYPE"))) {
//	          bdTmp1 = bdHtyf.subtract(bdFklj);
//	        }
//	        //报销类型1:收票  2:退票
//	        //报销类型=收票  已付累计金额=已收票金额+报销合计
//	        if ("1".equals(boFkbxM.get("REIMBURSEMENT_TYPE"))) {
//	          bdTmp2 = bdHtKp.add(bdKplj);
//	        }
//	        //报销类型=退票  已收票金额= 已收票金额-报销合计
//	        if ("2".equals(boFkbxM.get("REIMBURSEMENT_TYPE"))) {
//	          bdTmp2 = bdHtKp.subtract(bdKplj);
//	        }
//	        //应冲金额=支付总金额-冲销总金额
//	        bdTmp3=bdTmp1.subtract(bdTmp2);
//	        
//	        
//	        //更新合同申请表 已付累计金额    已收票金额
//	        BO boHtsqjl = new BO(); 
//	        boHtsqjl.setId(strHtsqId);
//	        boHtsqjl.set("OCCURRED_AMT", bdTmp1);
//	        boHtsqjl.set("INVOICE_AMT", bdTmp2);
//	        boHtsqjl.set("UNINVOICED_AMT", bdTmp3);
//	        SDK.getBOAPI().update("BO_TJ_HTSQJL", boHtsqjl);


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


                    System.out.println("UpdateExecutionTrackingPassJob: 历史补偿开始        审批单号（strHtbh）：" + strHtbh + "   BINDID：" + BINDID);

                    if (strJehjSql != null && !strJehjSql.equals("null") && !strJehjSql.isEmpty()) {

                        System.out.println("获取需要补偿的合同UpdateExecutionTrackingPassJob_strJehjSql:" + strJehjSql);
                        DBSql.update("update  BO_TJ_HTSQJL  set OCCURRED_AMT='" + strJehjSql + "' where BINDID='" + BINDID + "'");
                        //冲销总额
                        DBSql.update("update  BO_TJ_HTSQJL  set INVOICE_AMT='" + cxJehjSql + "' where BINDID='" + BINDID + "'");
                        //已付累计金额
                        Double OCCURRED_AMT = Double.parseDouble(strJehjSql);
                        //冲销总额
                        Double INVOICE_AMT = Double.parseDouble(cxJehjSql);
                        //应冲金额
                        Double UNINVOICED_AMT = OCCURRED_AMT - INVOICE_AMT;
                        DBSql.update("update  BO_TJ_HTSQJL  set YSLJ_AMT='" + UNINVOICED_AMT + "' where BINDID='" + BINDID + "'");

                        //资金计划金额

                        String CON_AMTSql = DBSql.getString("SELECT sum(FK_AMT)  from  BO_TJ_FK_PLAN  where BINDID='" + BINDID + "'");
                        Double CON_AMT = Double.parseDouble(StringUtil.isNotEmpty(CON_AMTSql) ? CON_AMTSql : "0");
                        //可用金额
                        Double KYYE = CON_AMT - OCCURRED_AMT;
                        DBSql.update("update  BO_TJ_HTSQJL  set KYYE='" + KYYE + "' where BINDID='" + BINDID + "'");
                    }

                    BO boSjfkjl = new BO();
                    boSjfkjl.set("DJBH", boFkbxM.getString("DOCUMENT_NUMBER"));
                    boSjfkjl.set("FKJEHJ", boFkbxM.getString("TOTAL_PAYMENT"));
                    boSjfkjl.set("BXJEHJ", boFkbxM.getString("TOTAL_REIMBURSEMENT"));
                    //增加新的付款记录
                    if (boHtsq.getBindId().length() == 0) {
                        UserContext uc = UserContext.fromUID(boFkbxM.getString("JBR"));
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
                BO boHtsq = (BO) ((BOQueryAPI) SDK.getBOAPI().query("BO_EU_TJHTGLP_SPD").addQuery("ID=", strHtsqId)).detail();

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
                            " AND  P.CONTROLSTATE = 'end'    " +
                            " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
                            " GROUP BY M.CONTRACT_NUMBER )");
                    //已付累计金额员工
                    String strJehjSqlYG = DBSql.getString(
                            " SELECT SUM( CASE WHEN M.PAYMENT_TYPE = '1' THEN M.TOTAL_PAYMENT ELSE ( - 1 * M.TOTAL_PAYMENT ) END ) AS FKJEHJ" +
                                    " FROM BO_EU_APMGT_YGM M,WFC_PROCESS P" +
                                    " WHERE M.BINDID = P.ID" +
                                    " AND  P.CONTROLSTATE = 'end'    " +
                                    " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
                                    " GROUP BY M.CONTRACT_NUMBER ");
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
                            " AND  P.CONTROLSTATE = 'end'   " +
                            " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
                            " GROUP BY M.CONTRACT_NUMBER )");
                    //冲销总额
                    String cxJehjSqlYG = DBSql.getString(
                            " SELECT SUM( CASE WHEN M.REIMBURSEMENT_TYPE = '1' THEN M.TOTAL_REIMBURSEMENT ELSE ( - 1 * M.TOTAL_REIMBURSEMENT ) END ) AS BXJEHJ" +
                                    " FROM BO_EU_APMGT_YGM M,WFC_PROCESS P" +
                                    " WHERE M.BINDID = P.ID" +
                                    " AND  P.CONTROLSTATE = 'end'   " +
                                    " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
                                    " GROUP BY M.CONTRACT_NUMBER ");

                    String strJehjYG = "";
                    String cxJehjYG = "";
                    if (strJehjSql == null || strJehjSql.isEmpty()) {
                        strJehjSql = "0";
                    }
                    if (cxJehjSql == null || cxJehjSql.isEmpty()) {
                        cxJehjSql = "0";
                    }
                    if (strJehjSqlYG == null || strJehjSqlYG.isEmpty()) {
                        strJehjYG = "0";
                    }
                    if (cxJehjSqlYG == null || cxJehjSqlYG.isEmpty()) {
                        cxJehjYG = "0";
                    }

                    BigDecimal bdTmp1 = new BigDecimal(strJehjSql);
                    BigDecimal bdTmp2 = new BigDecimal(strJehjYG);
                    BigDecimal bdTmp3 = bdTmp1.add(bdTmp2);
                    strJehjSql = bdTmp3 + "";
                    bdTmp1 = new BigDecimal(cxJehjSql);
                    bdTmp2 = new BigDecimal(cxJehjYG);
                    bdTmp3 = bdTmp1.add(bdTmp2);
                    cxJehjSql = bdTmp3 + "";

//	        //已付累计金额
//	        BigDecimal bdHtyf = new BigDecimal(strJehjSql);
//	        //已收票金额
//	        BigDecimal bdHtKp = new BigDecimal(cxJehjSql);
//	        //付款合计
//	        BigDecimal bdFklj = new BigDecimal(boFkbxM.getString("TOTAL_PAYMENT"));
//	        //报销合计
//	        BigDecimal bdKplj = new BigDecimal(boFkbxM.getString("TOTAL_REIMBURSEMENT"));
                    //
//	        BigDecimal bdTmp1 = new BigDecimal("0.00");
//	        BigDecimal bdTmp2 = new BigDecimal("0.00");
//	        BigDecimal bdTmp3 = new BigDecimal("0.00");
//	        //付款类型1:付款 2还款
//	        
//	        //付款类型=付款   已付累计金额+付款合计
//	        if ("1".equals(boFkbxM.get("PAYMENT_TYPE"))) {
//	          bdTmp1 = bdHtyf.add(bdFklj);
//	        }
//	        //付款类型=还款   已付累计金额-付款合计
//	        if ("2".equals(boFkbxM.get("PAYMENT_TYPE"))) {
//	          bdTmp1 = bdHtyf.subtract(bdFklj);
//	        }
//	        //报销类型1:收票  2:退票
//	        //报销类型=收票  已付累计金额=已收票金额+报销合计
//	        if ("1".equals(boFkbxM.get("REIMBURSEMENT_TYPE"))) {
//	          bdTmp2 = bdHtKp.add(bdKplj);
//	        }
//	        //报销类型=退票  已收票金额= 已收票金额-报销合计
//	        if ("2".equals(boFkbxM.get("REIMBURSEMENT_TYPE"))) {
//	          bdTmp2 = bdHtKp.subtract(bdKplj);
//	        }
//	        
//	      //应冲金额=支付总金额-冲销总金额
//	        bdTmp3=bdTmp1.subtract(bdTmp2);
//	        
//	        
//	        //更新合同申请表 已付累计金额    已收票金额
//	        BO boHtsqjl = new BO(); 
//	        boHtsqjl.setId(strHtsqId);
//	        boHtsqjl.set("OCCURRED_AMT", bdTmp1);
//	        boHtsqjl.set("INVOICE_AMT", bdTmp2);
//	        boHtsqjl.set("UNINVOICED_AMT", bdTmp3);
//	        SDK.getBOAPI().update("BO_EU_TJHTGLP_SPD", boHtsqjl);
                    //
                    BO boSjfkjl = new BO();
                    boSjfkjl.set("DJBH", boFkbxM.getString("DOCUMENT_NUMBER"));
                    boSjfkjl.set("FKJEHJ", boFkbxM.getString("TOTAL_PAYMENT"));
                    boSjfkjl.set("BXJEHJ", boFkbxM.getString("TOTAL_REIMBURSEMENT"));
//	        
//	        String  MA_CON_NO=boHtsq.getString("MA_CON_NO");

                    DBSql.update("update  BO_EU_TJHTGLP_SPD  set OCCURRED_AMT='" + strJehjSql + "' where BINDID='" + BINDID + "'");
                    //冲销总额
                    DBSql.update("update  BO_EU_TJHTGLP_SPD  set INVOICE_AMT='" + cxJehjSql + "' where BINDID='" + BINDID + "'");
                    //已付累计金额
                    Double OCCURRED_AMT = Double.parseDouble(strJehjSql);
                    //冲销总额
                    Double INVOICE_AMT = Double.parseDouble(cxJehjSql);
                    //应冲金额
                    Double UNINVOICED_AMT = OCCURRED_AMT - OCCURRED_AMT;
                    DBSql.update("update  BO_EU_TJHTGLP_SPD  set UNINVOICED_AMT='" + UNINVOICED_AMT + "' where BINDID='" + BINDID + "'");
                    //合同金额

                    String CON_AMTSql = DBSql.getString("SELECT CON_AMT  from  BO_EU_TJHTGLP_SPD  where BINDID='" + BINDID + "'");
                    Double CON_AMT = Double.parseDouble(StringUtil.isNotEmpty(CON_AMTSql) ? CON_AMTSql : "0");
                    //可用金额
                    Double KYYE = CON_AMT - OCCURRED_AMT;
                    DBSql.update("update  BO_EU_TJHTGLP_SPD  set KYYE='" + KYYE + "' where BINDID='" + BINDID + "'");
                    //增加新的付款记录
                    if (boHtsq.getBindId().length() == 0) {
                        UserContext uc = UserContext.fromUID(boFkbxM.getString("JBR"));
                        SDK.getBOAPI().createDataBO("BO_EU_TJHTGLS_ZFR", boSjfkjl, uc);
                    } else {
                        SDK.getBOAPI().create("BO_EU_TJHTGLS_ZFR", boSjfkjl, boHtsq.getBindId(), boFkbxM.getString("OPERATOR"));
                    }
//	        DBSql.update("UPDATE BO_EU_TJHTGLP_SPD  set  OCCURRED_AMT='"+bdTmp1+"', INVOICE_AMT='"+bdTmp2+"', UNINVOICED_AMT='"+bdTmp3+"'  where   ID='"+strHtsqId+"'");
                }
            }
//	      baseUtil.htEHYtb( boFkbxM.getString("CONTRACT_NUMBER"),boFkbxM.getString("APV_BINDID")); 

//	      String YWX = boFkbxM.getString("YWX");
//	      String SSYF = boFkbxM.getString("SSYF");
//	      String  bindid=DBSql.getString("select  bindid from  BO_EU_YWXTB_M where TBZX='"+YWX+"' and SSYF='"+SSYF+"' and LCZT='1' ");
//	      String  bindidYS=DBSql.getString("select  bindid from  BO_EU_YS_YWXTB_M where TBZX='"+YWX+"' and SSYF='"+SSYF+"' and LCZT='1' ");
//	      String REIMBURSEMENT_TYPE=boFkbxM.getString("PAYMENT_TYPE");
//	      String zf="+";
//	      if(REIMBURSEMENT_TYPE.equals("1")){
//	      	zf="+";
//	      }else{
//	      	zf="-";
//	      }
//	      
//	   
            Calendar calendar = Calendar.getInstance();
            calendar.add(Calendar.MONTH, 1);
            SimpleDateFormat sdf = new SimpleDateFormat("yyyyMM");
            String method2 = sdf.format(calendar.getTime());

            String sql = "SELECT * from  BO_EU_APMGT_YGPD   WHERE BINDID ='" + BINDID + "'";
            List<RowMap> dataList = DBSql.getMaps(sql);
            if (dataList != null && dataList.size() > 0) {
                for (RowMap rowMap : dataList) {
                    //明细金额
                    String DETAILED_AMOUNT = rowMap.getString("DETAILED_AMOUNT");
                    //指标名称
                    String zbmc = rowMap.getString("BUSINESS_TYPE");
                    String YSZJKM = DBSql.getString("select  XL_LV2_NM  from  BO_TJ_XJLLXM_DA  where  XL_LV3_NM='" + zbmc + "'   ");
                    //付款类型1:付款 2还款
                    if ("1".equals(boFkbxM.get("PAYMENT_TYPE"))) {
                        DBSql.update("update  BO_EU_NDJYHZ_JT  set  LYSJZX='" + DETAILED_AMOUNT + "'    where   YSZJKM='" + YSZJKM + "'  and    bindid in (select bindid from  BO_EU_1769762790931  where  SSYF='" + method2 + "' and  SSJT='" + SSJT + "'  and   isend='1' ) ");
                    }
                    if ("2".equals(boFkbxM.get("PAYMENT_TYPE"))) {
                        DBSql.update("update  BO_EU_NDJYHZ_JT  set  LYSJZX='" + DETAILED_AMOUNT + "'  where  YSZJKM='" + YSZJKM + "'  and  bindid in (select bindid from  BO_EU_1769762790931  where  SSYF='" + method2 + "' and SSJT='" + SSJT + "'  and   isend='1' ) ");
                    }
                }
            }


//	      String sql="SELECT * from  BO_EU_APMGT_DGPD   WHERE BINDID ='"+BINDID+"' and BUSINESS_TYPE in (select ZBMC  from   BO_EU_TBMBMX)";
//	      List<RowMap> dataList = DBSql.getMaps(sql);
//	      String  YF=baseUtil.mounthP();
//	      if  (dataList != null && dataList.size() > 0) {
//	  		 for (RowMap rowMap : dataList) {
//	  			 //明细金额
//	  			 String DETAILED_AMOUNT=rowMap.getString("DETAILED_AMOUNT");
//	  			 //指标名称
//	  			 String zbmc=rowMap.getString("BUSINESS_TYPE");
//	  			 if(zbmc.equals("商品销售收入")||zbmc.equals("提供服务收入")||zbmc.equals("提供租赁服务收入")||zbmc.equals("出行服务预存收款")||zbmc.equals("代订机票收入")||zbmc.equals("代订火车票收入")||zbmc.equals("代订住宿收入")||zbmc.equals("代订用车收入")||zbmc.equals("代订服务收入")||zbmc.equals("出行服务款")){
//	  				 zbmc="经营性净到款V5"; 
//	  			 }
//	  			 if(zbmc.equals("资本金")||zbmc.equals("资本溢价")){
//	  				 zbmc="经营性净到款V5"; 
//	  				 
//	  			 }
//	  			 
//	  			//付款
//				 String PAYMENT_UNIT=rowMap.getString("PAYMENT_UNIT");
//	  			 if(PAYMENT_UNIT.indexOf("有限合伙")!=-1||zbmc.equals("本年工资")||zbmc.equals("以前年度工资")||zbmc.equals("本年年终奖")||zbmc.equals("以前年度年终奖")||zbmc.equals("奖金及补贴")||zbmc.equals("养老保险")||zbmc.equals("医疗保险")||zbmc.equals("失业保险")||zbmc.equals("工伤保险")||zbmc.equals("工伤保险")||zbmc.equals("生育保险")||zbmc.equals("其他社保")||zbmc.equals("住房公积金")){
//	  				 
//	  			 }else{
//	  		
//	  			 DBSql.update("update   BO_EU_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where ZBMC='"+zbmc+"' and bindid='"+bindid+"'");
//	  			 DBSql.update("update   BO_EU_YS_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where ZBMC='"+zbmc+"' and bindid='"+bindidYS+"'");
//	  			 }
//	  		 }
//	  	}
//	       baseUtil.saveAfterZXHX(bindid,"BO_EU_YWXTB_Z"); 
//	       baseUtil.saveAfterZXHX(bindidYS,"BO_EU_YS_YWXTB_Z"); 
//	  	 baseUtil.sumJt();
//	  	 baseUtil.sumJtYS();
            //
//	  	  baseUtil.YSDGZXywx(BINDID);
//	  	  YsBaseUtil.sumYSJt();
//	   	  sql=" SELECT * from  BO_EU_YS_YWXTB_M  WHERE ISEND='1' ";
//			    List<RowMap> dataList1 = DBSql.getMaps(sql);
//			    
//			    if  (dataList1 != null && dataList1.size() > 0) {
//					 for (RowMap rowMap1 : dataList1) {
//						 String bid=rowMap1.getString("BINDID"); 
//						 
//						 try {
//							publicBaseUtil.saveAfterZX(bid,"BO_EU_YS_YWXTB_Z");
//						} catch (Exception e) {
//							// TODO Auto-generated catch block
//							e.printStackTrace();
//						}
//					    }
//					 }

        }


        //准备回写执行数

        //遍历付款
//	    BO  boFkbhxM = ctx.getBO("BO_EU_APMGT_DGM");
//	    //业务线
//	    String YWX=boFkbhxM.getString("YWX");
//	    String SSJT=boFkbhxM.getString("SSJT");
//	    String REIMBURSEMENT_TYPE=boFkbhxM.getString("REIMBURSEMENT_TYPE");
//	    String zf="+";
//	    if(REIMBURSEMENT_TYPE.equals("1")){
//	    	zf="+";
//	    }else{
//	    	zf="-";
//	    }
//	    SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM");
//	    Date date = new Date();
//	    String  SSYF=sdf.format(date);
        //
//	    String  bindid=DBSql.getString("select  bindid from  BO_EU_YWXTB_M where TBZX='"+YWX+"' and SSYF='"+SSYF+"' and LCZT='1' ");
//		String sql="SELECT * from  BO_EU_APMGT_DGPD   WHERE BINDID ='"+BINDID+"' and BUSINESS_TYPE in (select ZBMC  from   BO_EU_TBMBMX)";
//	    List<RowMap> dataList = DBSql.getMaps(sql);
//	    String  YF=baseUtil.mounthP();
//	    if  (dataList != null && dataList.size() > 0) {
//			 for (RowMap rowMap : dataList) {
//				 String BUSINESS_TYPE_PK=rowMap.getString("BUSINESS_TYPE_PK");
//				 //明细金额
//				 String DETAILED_AMOUNT=rowMap.getString("DETAILED_AMOUNT");
//				 //指标名称
//				 String zbmc=rowMap.getString("BUSINESS_TYPE");
//				 //内部结算款   内部借款
//				 if(BUSINESS_TYPE_PK.equals("SZ250102")||BUSINESS_TYPE_PK.equals("SZ250101")){
//					 
//					 String SKZBMC="";
//					 if(BUSINESS_TYPE_PK.equals("SZ250102")){
//						 SKZBMC="内部结算到款";
//					 }else{
//						 SKZBMC="内部利息收入";
//					 }
//					 String FKZBMC="";
//					 if(BUSINESS_TYPE_PK.equals("SZ250102")){
//						 FKZBMC="内部结算支出";
//					 }else{
//						 FKZBMC="内部利息支出";
//					 }
//					 //收款
//					 String PAYEE_PK=rowMap.getString("PAYEE_PK");
//					 //付款
//					 String PAYMENT_UNIT_PK=rowMap.getString("PAYMENT_UNIT_PK");
//					 
//					 String  SK_UNIFIED_CD=DBSql.getString("select id from ORGDEPARTMENT where  DEPARTMENTNAME=(select JTNM  from  BO_TJ_TJFRDW_DA  where UNIFIED_CD='"+PAYEE_PK+"'  and JTNM is not null  and  CLOSED='0') and parentdepartmentid <>'0'");
//					 String  FK_UNIFIED_CD=DBSql.getString("select id from ORGDEPARTMENT where  DEPARTMENTNAME=(select JTNM  from  BO_TJ_TJFRDW_DA  where UNIFIED_CD='"+PAYMENT_UNIT_PK+"'  and JTNM is not null  and  CLOSED='0') and parentdepartmentid <>'0'");
//				     
//					 String  sk_ywx="";
//					 String  fk_ywx="";
//					
//					 if(!SK_UNIFIED_CD.equals("bee10ab8-80c2-41d1-b1de-e2f2fdfbfebb")&&!SK_UNIFIED_CD.equals("7e004371-dbf1-4129-a685-140d50924720")){
//						 //天九总部
//						 if(SK_UNIFIED_CD.equals("d07454c6-2f05-4e53-ba3b-9f7f88e25d2e")){
//							 sk_ywx="财务管理中心";
//						 }else if(SK_UNIFIED_CD.equals("716ce3c2-a37c-432d-8de6-872220aed5da")){
//							 sk_ywx="康老板集团事务";
//						 }else if(SK_UNIFIED_CD.equals("3c53bcc2-4821-44bb-8573-8e637dbad404")){
//							 sk_ywx="康旅集团事务";
//						 }else if(SK_UNIFIED_CD.equals("e8a64bb4-4922-4016-92cc-87aa51f4e554")){
//							 sk_ywx="锦上集团事务";
//						 }else if(SK_UNIFIED_CD.equals("0f4276d2-c490-4fd0-9146-f3b0311fc98e")){
//							 sk_ywx="数科集团事务";
//						 }
//						 String skbid=DBSql.getString("select  bindid from  BO_EU_YWXTB_M where TBZX='"+sk_ywx+"' and SSYF='"+SSYF+"' and LCZT='1' ");
//						 DBSql.update("update  BO_EU_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"   where bindid='"+skbid+"' and ZBMC='"+SKZBMC+"'");
//						
//						 baseUtil.saveAfterZXHX(skbid); 
//						 baseUtil.sumJt(SK_UNIFIED_CD,SSYF); 
//					 }
//					 if(!FK_UNIFIED_CD.equals("bee10ab8-80c2-41d1-b1de-e2f2fdfbfebb")&&!FK_UNIFIED_CD.equals("7e004371-dbf1-4129-a685-140d50924720")){
//						 
//						 //天九总部
//						 if(SK_UNIFIED_CD.equals("d07454c6-2f05-4e53-ba3b-9f7f88e25d2e")){
//							 fk_ywx="财务管理中心";
//						 }else if(SK_UNIFIED_CD.equals("716ce3c2-a37c-432d-8de6-872220aed5da")){
//							 fk_ywx="康老板集团事务";
//						 }else if(SK_UNIFIED_CD.equals("3c53bcc2-4821-44bb-8573-8e637dbad404")){
//							 fk_ywx="康旅集团事务";
//						 }else if(SK_UNIFIED_CD.equals("e8a64bb4-4922-4016-92cc-87aa51f4e554")){
//							 fk_ywx="锦上集团事务";
//						 }else if(SK_UNIFIED_CD.equals("0f4276d2-c490-4fd0-9146-f3b0311fc98e")){
//							 fk_ywx="数科集团事务";
//						 }else if(SK_UNIFIED_CD.equals("bee10ab8-80c2-41d1-b1de-e2f2fdfbfebb")){
//							 fk_ywx="通航集团事务";
//						 }
//						 String fkbid=DBSql.getString("select  bindid from  BO_EU_YWXTB_M where TBZX='"+fk_ywx+"' and SSYF='"+SSYF+"' and LCZT='1' ");
//						 DBSql.update("update  BO_EU_YWXTB_Z  set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where bindid='"+fkbid+"' and ZBMC='"+FKZBMC+"'");
////						 String jtbid=DBSql.getString("select bindid from  BO_EU_JTTB_M where SSJT='"+SK_UNIFIED_CD+"' and SSYF='"+SSYF+"' and LCZT='1' ");
////						 DBSql.update("update  BO_EU_JTTB_Z  set  "+YF+"='"+YF+"+"+DETAILED_AMOUNT+"'   where bindid='"+jtbid+"' and ZBMC='"+FKZBMC+"'");
//						 baseUtil.saveAfterZXHX(fkbid); 
//						 baseUtil.sumJt(FK_UNIFIED_CD,SSYF); 
//					 }
//				 
//				 }
//				 DBSql.update("update   BO_EU_YWXTB_Z   set  "+YF+"="+YF+zf+DETAILED_AMOUNT+"  where ZBMC='"+zbmc+"' and bindid='"+bindid+"'");
//			 }
//		}
//	     baseUtil.saveAfterZXHX(bindid); 
//		 baseUtil.sumJt(SSJT,SSYF);

        publicBaseUtil pb = new publicBaseUtil();
        pb.htEHYtb(BINDID);
//	    JBDateUP("");

//	  	 String  YWBH=DBSql.getString("SELECT YWBH  from  BO_EU_TJHTGLP_SPD  where BINDID='"+BINDID+"'");
//	    DBSql.update("update BO_EU_HTFKYBX htfkybx  set  htfkybx.HTJE= (select  sum(htmxz.CON_AMT)  from  BO_EU_HTMX_Z htmxz where   htfkybx.YWBH = htmxz.YWBH   and  htfkybx.YWBH='"+YWBH+"'  and  htmxz.HTBINDID in ( SELECT  ID from  WFC_PROCESS  where  CONTROLSTATE='end'  and  (PROCESSGROUPID='obj_76bce88f5e324a19984c69c0528a8ca5' or PROCESSGROUPID='obj_d3120e0cec7344cdab02159b80490419' )))   ");
//	    DBSql.update("update BO_EU_HTFKYBX htfkybx set   htfkybx.FKJE= (select  sum(htmxz.ZFPHJ_AMT)  from  BO_EU_HTMX_Z htmxz  where   htfkybx.YWBH = htmxz.YWBH  and  htfkybx.YWBH='"+YWBH+"'  and  htmxz.HTBINDID in ( SELECT  ID from  WFC_PROCESS  where  CONTROLSTATE='end' and  (PROCESSGROUPID='obj_76bce88f5e324a19984c69c0528a8ca5' or PROCESSGROUPID='obj_d3120e0cec7344cdab02159b80490419' )))   ");
//	    DBSql.update("update BO_EU_HTFKYBX htfkybx  set  htfkybx.CXJE= (select  sum(htmxz.INVOICE_AMT)  from  BO_EU_HTMX_Z htmxz where   htfkybx.YWBH = htmxz.YWBH  and  htfkybx.YWBH='"+YWBH+"'  and  htmxz.HTBINDID in ( SELECT  ID from  WFC_PROCESS  where  CONTROLSTATE='end' and  (PROCESSGROUPID='obj_76bce88f5e324a19984c69c0528a8ca5' or PROCESSGROUPID='obj_d3120e0cec7344cdab02159b80490419' )))   ");
        //
    }

    public void JBDateUP(String h) throws JobExecutionException {

        //流程补偿事件

        String sql = "SELECT DJBH,FKJEHJ  from  BO_EU_TJHTGLS_ZFR  WHERE DJBH in  (SELECT  DOCUMENT_NUMBER from BO_EU_APMGT_YGM  where  PAYMENT_TYPE='2'  )  and FKJEHJ>0";
        System.out.println("获取需要补偿的审批单:" + sql);
        List<RowMap> dataList = DBSql.getMaps(sql);
        if (dataList != null && dataList.size() > 0) {
            for (RowMap rowMap : dataList) {
                String DJBH = rowMap.getString("DJBH");
                String FKJEHJ = rowMap.getString("FKJEHJ");
                DBSql.update("update  BO_EU_TJHTGLS_ZFR  set  FKJEHJ='-" + FKJEHJ + "'  where  DJBH='" + DJBH + "'");

            }
        }
    }
}