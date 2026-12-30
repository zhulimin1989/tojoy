package com.tojoy.apps.fygl.event;

import java.math.BigDecimal;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;

import com.actionsoft.sdk.local.api.LogAPI;
import org.quartz.JobExecutionException;
import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ExecuteListener;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;
import com.tojoy.apps.fygl.util.AmountUtils;
import com.tojoy.apps.fygl.util.YsBaseUtil;
import com.tojoy.apps.fygl.util.baseUtil;
import com.tojoy.apps.fygl.util.publicBaseUtil;

public class fkywFkBxDgProcessAfterCompleted extends ExecuteListener {

    @Override
    public String getDescription() {
        return "付款与报销审批流完成后，回写付款记录到对应的合同、生成现金流支付台账数据";
    }

    @Override
    public String getProvider() {
        return "张志东";
    }

    @Override
    public String getVersion() {
        return "1.0";
    }

    private BigDecimal dec(String value) {
        try {
            return AmountUtils.dec(value);
        } catch (Exception e) {
            return BigDecimal.ZERO;
        }
    }

    private BigDecimal applyType(BigDecimal base, BigDecimal delta, String type) {
        if ("1".equals(type)) {
            return base.add(delta);
        }
        if ("2".equals(type)) {
            return base.subtract(delta);
        }
        return base;
    }

    @Override
    public void execute(ProcessExecutionContext ctx) throws Exception {
        String strState = ctx.getProcessInstance().getControlState();
        String bid = ctx.getProcessInstance().getId();
        if ("end".equals(strState)) {
            BO boFkbxM = ctx.getBO("BO_TJ_YC_FKBX_M");
            String strHtdh = boFkbxM.getString("HTDH");
            String strFkdjbh = boFkbxM.getString("DJBH");
            BigDecimal bdFkje = dec(boFkbxM.getString("FKJEHJ"));
            BigDecimal bdCxje = dec(boFkbxM.getString("BXJEHJ"));
            String strFktType = boFkbxM.getString("FKTYPE");
            String strYfType = boFkbxM.getString("YFTYPE");

            // 历史合同申请记录：仅对当前有效（最新）合同版本记账，避免多版本合同重复累加
            String strHistHtjlSql = "SELECT ID,BINDID,OCCURRED_AMT,INVOICE_AMT FROM BO_TJ_HTSQJL WHERE (MA_CON_NO=? OR CON_NO=?) ORDER BY CREATEDATE DESC, ID DESC";
            List<RowMap> lsHistHtmx = DBSql.getMaps(strHistHtjlSql, new Object[]{strHtdh, strHtdh});
            if (lsHistHtmx != null && !lsHistHtmx.isEmpty()) {
                RowMap rmHistHtmx = lsHistHtmx.get(0);
                if (rmHistHtmx != null) {
                    String strBindId = rmHistHtmx.getString("BINDID");
                    BO boSjfkjl = new BO();
                    boSjfkjl.set("DJBH", strFkdjbh);
                    boSjfkjl.set("FKJEHJ", bdFkje);
                    boSjfkjl.set("BXJEHJ", bdCxje);
                    SDK.getBOAPI().create("BO_TJ_SJFKJL", boSjfkjl, strBindId, "admin");

                    BigDecimal bdHtyf = dec(rmHistHtmx.getString("OCCURRED_AMT"));
                    BigDecimal bdHtKp = dec(rmHistHtmx.getString("INVOICE_AMT"));
                    BigDecimal bdTmp1 = applyType(bdHtyf, bdFkje, strFktType);
                    BigDecimal bdTmp2 = applyType(bdHtKp, bdCxje, strYfType);
                    String strId = rmHistHtmx.getString("ID");
                    if (strId != null && !strId.trim().isEmpty()) {
                        DBSql.update("UPDATE BO_TJ_HTSQJL SET OCCURRED_AMT=?,INVOICE_AMT=? WHERE ID=?",
                                new Object[]{bdTmp1, bdTmp2, strId});
                    }
                }
            }

            String strHtjlSql = "SELECT ID,BINDID,OCCURRED_AMT,INVOICE_AMT,UNINVOICED_AMT FROM BO_EU_TJHTGLP_SPD WHERE MA_CON_NO=? ORDER BY CREATEDATE DESC, ID DESC";
            List<RowMap> lsHtmx = DBSql.getMaps(strHtjlSql, new Object[]{strHtdh});
            if (lsHtmx != null && !lsHtmx.isEmpty()) {
                RowMap rmHtmx = lsHtmx.get(0);
                if (rmHtmx != null) {
                    String strBindId = rmHtmx.getString("BINDID");
                    //按 BO_EU_APMGT_DGM 实际模型字段写入（原 DJBH/FKJEHJ/BXJEHJ/FK_DATE 列不存在，会被 BOAPI 静默丢弃成空壳行）
                    BO boZfr = new BO();
                    boZfr.set("DOCUMENT_NUMBER", strFkdjbh);
                    boZfr.set("CONTRACT_NUMBER", strHtdh);
                    boZfr.set("CONTRACT_APPLY_ID", rmHtmx.getString("ID"));
                    boZfr.set("PAYMENT_TYPE", strFktType);
                    boZfr.set("TOTAL_PAYMENT", bdFkje);
                    boZfr.set("REIMBURSEMENT_TYPE", strYfType);
                    boZfr.set("TOTAL_REIMBURSEMENT", bdCxje);
                    boZfr.set("PAYMENT_DATE", boFkbxM.get("ZFRQ"));
                    SDK.getBOAPI().create("BO_EU_APMGT_DGM", boZfr, strBindId, "admin");

                    BigDecimal bdHtyf = dec(rmHtmx.getString("OCCURRED_AMT"));
                    BigDecimal bdHtKp = dec(rmHtmx.getString("INVOICE_AMT"));
                    BigDecimal bdTmp1 = applyType(bdHtyf, bdFkje, strFktType);
                    BigDecimal bdTmp2 = applyType(bdHtKp, bdCxje, strYfType);
                    BigDecimal bdYcje = bdTmp1.subtract(bdTmp2);
                    String strId = rmHtmx.getString("ID");
                    if (strId != null && !strId.trim().isEmpty()) {
                        DBSql.update("UPDATE BO_EU_TJHTGLP_SPD SET OCCURRED_AMT=?,INVOICE_AMT=?,UNINVOICED_AMT=? WHERE ID=?",
                                new Object[]{bdTmp1, bdTmp2, bdYcje, strId});
                    }
                }
            }

            execute(bid);

            baseUtil.YSDGywxOld(bid);
            YsBaseUtil.sumYSJt();
            String sql = " SELECT * from  BO_EU_YS_YWXTB_M  WHERE ISEND='1' ";
            List<RowMap> dataList1 = DBSql.getMaps(sql);

            if (dataList1 != null && !dataList1.isEmpty()) {
                for (RowMap rowMap1 : dataList1) {
                    String subBid = rowMap1.getString("BINDID");
                    if (subBid == null || subBid.trim().isEmpty()) {
                        continue;
                    }
                    try {
                        publicBaseUtil.saveAfterZX(subBid, "BO_EU_YS_YWXTB_Z");
                    } catch (Exception e) {
                        LogAPI.getLogger(this.getClass()).error("SumYwxProcessPassJob_Exception:" + e.getMessage(), e);
                    }
                }
            }
        }
    }

    public void execute(String bid) throws JobExecutionException {
        SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM");
        Date date = new Date();
        String SSYF = sdf.format(date);
        //旧对公业务线回写补偿
        String oldDg = "select  * from  BO_TJ_YC_FKBX_M  where   TO_CHAR(UPDATEDATE,'YYYY-MM') = TO_CHAR(SYSDATE,'YYYY-MM')	 AND JBRBM  NOT  LIKE '%通航城市%'  and JBRBM  NOT  LIKE '%企服总部%' and bindid=?";
        List<RowMap> dataList = DBSql.getMaps(oldDg, new Object[]{bid});
        //准备回写执行数
        if (dataList != null && !dataList.isEmpty()) {
            String YF = baseUtil.mounthP();
            if (YF == null || !YF.matches("[A-Z]+")) {
                return;
            }
            Set<String> bindidsForSave = new LinkedHashSet<String>();
            for (RowMap rowMap : dataList) {
                if (rowMap == null) {
                    continue;
                }
                String processInstId = rowMap.getString("BINDID");
                //遍历付款
                BO boFkbhxM = SDK.getBOAPI().getByProcess("BO_TJ_YC_FKBX_M", processInstId);
                if (boFkbhxM == null) {
                    continue;
                }
                //业务线
                String REIMBURSEMENT_TYPE = boFkbhxM.getString("FKTYPE");
                //付款单位
                String PAYMENT_UNIT = boFkbhxM.getString("FKDW");
                String zf = "+";
                if ("1".equals(REIMBURSEMENT_TYPE)) {
                    zf = "+";
                } else {
                    zf = "-";
                }
                String BINDID = processInstId;
                String bindid = DBSql.getString("select  bindid from  BO_EU_YWXTB_M where TBZX='人力资源中心' and SSYF=? and isend='1' ", new Object[]{SSYF});
                if (bindid != null && !bindid.trim().isEmpty()) {
                    bindidsForSave.add(bindid);
                }
                String sql = "SELECT * from  BO_TJ_YC_FK_S   WHERE BINDID =? and (XJLMXXM in (select ZBMC  from   BO_EU_TBMBMX)   or   XJLMXXM = '内部结算款') ";
                List<RowMap> dataList1 = DBSql.getMaps(sql, new Object[]{BINDID});
                if (dataList1 != null && !dataList1.isEmpty()) {
                    for (RowMap rowMap1 : dataList1) {
                        if (rowMap1 == null) {
                            continue;
                        }
                        //明细金额
                        String DETAILED_AMOUNT = rowMap1.getString("FKMXJE");
                        //指标名称
                        String zbmc = rowMap1.getString("XJLMXXM");
                        if (zbmc == null) {
                            continue;
                        }
                        if ((PAYMENT_UNIT != null && PAYMENT_UNIT.contains("有限合伙")) || "本年工资".equals(zbmc) || "以前年度工资".equals(zbmc) || "本年年终奖".equals(zbmc) || "以前年度年终奖".equals(zbmc) || "奖金及补贴".equals(zbmc) || "养老保险".equals(zbmc) || "医疗保险".equals(zbmc) || "失业保险".equals(zbmc) || "工伤保险".equals(zbmc) || "生育保险".equals(zbmc) || "其他社保".equals(zbmc) || "住房公积金".equals(zbmc)) {
                            // 不纳入人力资源中心现金流指标
                        } else if (bindid != null && !bindid.trim().isEmpty()) {
                            BigDecimal amount = dec(DETAILED_AMOUNT);
                            if ("-".equals(zf)) {
                                amount = amount.negate();
                            }
                            DBSql.update("update BO_EU_YWXTB_Z set " + YF + "=NVL(" + YF + ",0)+? where ZBMC=? and bindid=? and BM like '2.2%'",
                                    new Object[]{amount, zbmc, bindid});
                        }
                    }
                }
            }
            for (String saveBindid : bindidsForSave) {
                try {
                    baseUtil.saveAfterZXHX(saveBindid);
                } catch (Exception e) {
                    LogAPI.getLogger(this.getClass()).error("SumYwxProcessPassJob_Exception:" + e.getMessage(), e);
                }
            }
        }
    }

}
