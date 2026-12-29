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
import com.actionsoft.exception.BPMNError;

public class htsqFormCompleteValidate extends InterruptListener implements InterruptListenerInterface {

    @Override
    public String getDescription() {
        return "合同申请单为在经办人提交时，进行流程表单办理前校验";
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
        BO boHtsq = ctx.getBO("BO_TJ_HTSQJL");
        if (boHtsq == null) {
            throw new BPMNError("htsqFormCompleteValidate000", "未获取到合同申请单主表数据！");
        }
        String strBindId = ctx.getProcessInstance().getId();

        //经办人部门全路径 
        String OPERATOR_DEPARTMENT = DBSql.getString("select RESP_DEPT from BO_TJ_HTSQJL where bindid=?", new Object[]{strBindId});
        //付款单位pk
        String dictSql = "select PK_CUST from BO_TJ_HTQYF where bindid='" + strBindId + "' and HTSHDW='1' ";
        List<RowMap> dictRowMaps = DBSql.getMaps(dictSql);
        if (dictRowMaps != null && !dictRowMaps.isEmpty()) {
            for (RowMap boData : dictRowMaps) {
                String PAYMENT_UNIT_PK = boData.getString("PK_CUST");
                String sqljy = "select count(*) from BO_TJ_TJFRDW_DA  where  UNIFIED_CD='" + PAYMENT_UNIT_PK + "' ";
                // 6136e7c5-d76e-474f-8d50-d67e482b2a7d 7e004371-dbf1-4129-a685-140d50924720   17de9839-fb56-4b8a-adab-4620b0ceef44

                if (OPERATOR_DEPARTMENT != null && (OPERATOR_DEPARTMENT.contains("6136e7c5-d76e-474f-8d50-d67e482b2a7d")
                        || OPERATOR_DEPARTMENT.contains("7e004371-dbf1-4129-a685-140d50924720")
                        || OPERATOR_DEPARTMENT.contains("17de9839-fb56-4b8a-adab-4620b0ceef44"))) {
                    sqljy = sqljy + " and UNIFIED_CD in (select UNIFIED_CD  from  BO_TJ_TJFRDW_DA  where JTNM ='企服总部' or JTNM ='平台集团'  or JTNM ='网科集团'  or JTNM ='开发集团' or JTNM ='孵化集团' )";
                } else {
                    sqljy = sqljy + " and UNIFIED_CD in (select UNIFIED_CD  from  BO_TJ_TJFRDW_DA  where JTNM <>'企服总部' and JTNM <>'平台集团'  and JTNM <>'网科集团' and  JTNM <>'开发集团' and JTNM <>'孵化集团'  )";
                }

                String sate = DBSql.getString(sqljy);
                if ("0".equals(sate)) {
                    throw new BPMNError("当前经办人无该法人单位使用权限！");
                }
            }
        }
        List<BO> lsbGlf = ctx.getBOQuery("BO_TJ_HTQYF").list();
        if (lsbGlf == null) {
            lsbGlf = new ArrayList<BO>();
        }
        int iGlfCnt = 0;
        if (!lsbGlf.isEmpty()) {
            int iZsDwCnt = 0;
            int iZsWbCnt = 0;
            for (BO boGlf : lsbGlf) {
                iGlfCnt++;
                if ("1".equals(boGlf.get("HTSHDW"))) {
                    iZsDwCnt++;
                }
                if ("1".equals(boGlf.get("HTSHDW")) && "0".equals(boGlf.get("CUSTSUPPROP"))) {
                    iZsWbCnt++;
                }
            }
            if (iZsDwCnt > 1 || iZsDwCnt == 0) {
                throw new BPMNError("htsqFormCompleteValidate002", "单据的主审单位必须唯一，请确认并修改客户的主审单位字段！");
            }
            if (iZsWbCnt > 0) {
                throw new BPMNError("htsqFormCompleteValidate002", "主审单位必须选择客商属性列为是的数据，请确认并修改后再提交！");
            }
        } else {
            throw new BPMNError("htsqFormCompleteValidate002", "单据的客户名称未录入，请完成录入后再提交！");
        }
        if (iGlfCnt < 2) {
            throw new BPMNError("htsqFormCompleteValidate002", "单据的客商名称至少录入两方，请完成录入后再提交！");
        }

        List<BO> lsbPlan = ctx.getBOQuery("BO_TJ_FK_PLAN").list();
        if (lsbPlan == null) {
            lsbPlan = new ArrayList<BO>();
        }
        String strConCategory = boHtsq.getString("CON_CATEGORY");
        if (!lsbPlan.isEmpty()) {
            if ("0".equals(strConCategory)) {
                BigDecimal bdHtAmt = dec(boHtsq.getString("CON_AMT"));
                BigDecimal bdHtYfAmt = dec(boHtsq.getString("OCCURRED_AMT"));
                BigDecimal bdHtSyAmt = bdHtAmt.subtract(bdHtYfAmt);
                BigDecimal bdSumPlanAmt = new BigDecimal(0);
                for (BO boPlan : lsbPlan) {
                    BigDecimal bdPlanAmt = dec(boPlan.getString("FK_AMT"));
                    bdSumPlanAmt = bdSumPlanAmt.add(bdPlanAmt);
                }
                if (bdHtSyAmt.compareTo(bdSumPlanAmt) != 0) {
                    throw new BPMNError("htsqFormCompleteValidate001", "履约计划合计金额不等于合同未执行金额，请确认并修改后再提交！");
                }
            }
        } else {
            if ("0".equals(strConCategory)) {
                throw new BPMNError("htsqFormCompleteValidate003", "履约计划未录入，请确完成录入后再提交！");
            }
//            if ("1".equals(boHtsq.get("IS_PAY")) && ("1".equals(strConCategory) || "2".equals(strConCategory))) {
//                throw new BPMNError("htsqFormCompleteValidate003", "履约计划未录入，请确完成录入后再提交！");
//            }
        }
        return true;
    }

    private static BigDecimal dec(String v) {
        if (v == null || v.trim().isEmpty()) {
            return BigDecimal.ZERO;
        }
        try {
            return new BigDecimal(v.trim());
        } catch (RuntimeException ex) {
            return BigDecimal.ZERO;
        }
    }

}
