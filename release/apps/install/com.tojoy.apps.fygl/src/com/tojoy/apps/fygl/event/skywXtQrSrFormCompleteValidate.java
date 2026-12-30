package com.tojoy.apps.fygl.event;

import java.math.BigDecimal;
import java.util.List;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListener;
import com.actionsoft.bpms.bpmn.engine.listener.InterruptListenerInterface;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.exception.BPMNError;

public class skywXtQrSrFormCompleteValidate extends InterruptListener implements InterruptListenerInterface {
    @Override
    public String getDescription() {
        return "业务到款确认收入在经办人提交时，进行流程表单办理前校验";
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

        BO boFkbx = ctx.getBO("BO_TJ_YC_SKYS_M");
        String bindId = ctx.getProcessInstance().getId();
        String sql = "SELECT * from  BO_TJ_YC_YS_S  WHERE bindid='" + bindId + "'";
        List<RowMap> dataList = DBSql.getMaps(sql);
        if (dataList != null && !dataList.isEmpty()) {
            for (RowMap rowMap : dataList) {
                // YWZL 为业务种类（1:收款|2:退款），与应收明细BO定义一致，不再错误匹配现金流量项目档案
                String BUSINESS_TYPE = rowMap.getString("YWZL");
                if (!"1".equals(BUSINESS_TYPE) && !"2".equals(BUSINESS_TYPE)) {
                    throw new BPMNError("dgApplyFormCompleteValidate03", "业务种类" + BUSINESS_TYPE + "不合法（1:收款|2:退款），请修改后再提交！");
                }
            }
        }


        //经办人部门全路径
        String OPERATOR_DEPARTMENT = boFkbx.getString("JBRBM");
        if (OPERATOR_DEPARTMENT == null) {
            OPERATOR_DEPARTMENT = "";
        }
        //付款单位pk
        String PAYMENT_UNIT_PK = boFkbx.getString("SKDW_PK");
        String sqljy = "select count(*) from BO_TJ_TJFRDW_DA  where  UNIFIED_CD='" + PAYMENT_UNIT_PK + "' ";
        if (OPERATOR_DEPARTMENT.contains("企服总部")
                || OPERATOR_DEPARTMENT.contains("平台集团")
                || OPERATOR_DEPARTMENT.contains("网科集团")) {
            sqljy = sqljy + " and UNIFIED_CD in (select UNIFIED_CD  from  BO_TJ_TJFRDW_DA  where JTNM ='企服总部' or JTNM ='平台集团'  or JTNM ='网科集团'  or JTNM ='开发集团' or JTNM ='孵化集团' )";
        } else {
            sqljy = sqljy + " and UNIFIED_CD in (select UNIFIED_CD  from  BO_TJ_TJFRDW_DA  where JTNM <>'企服总部' and JTNM <>'平台集团'  and JTNM <>'网科集团' and  JTNM <>'开发集团' and JTNM <>'孵化集团'  )";
        }

        String sate = DBSql.getString(sqljy);
        if (sate == null || "0".equals(sate)) {
            throw new BPMNError("当前经办人无该法人单位使用权限！");
        }

        List<BO> lsboYss = ctx.getBOQuery("BO_TJ_YC_YS_S").list();
        if (lsboYss != null) {
            for (BO boYss : lsboYss) {
                if (boYss == null) {
                    continue;
                }
                // 对款编号
                String strDkbh = boYss.getString("DKBH");
                // 金额
                BigDecimal bdYsje = reqDec(boYss.getString("YSJE"), "确认收入金额");
                if (bdYsje.compareTo(BigDecimal.ZERO) < 0) {
                    throw new BPMNError("skywXtQrSrFormCompleteValidate02", strDkbh + "的确认收入金额不能为负数，请确认并修改后再提交！");
                }
                // 收款金额
                BigDecimal bdDkje = dec(boYss.getString("SKJE"));
                // 累计确认收入金额
                BigDecimal bdLjqrsrje = dec(boYss.getString("LJQRSRJE"));
                BigDecimal bdLjTmp;
                bdLjTmp = bdLjqrsrje.add(bdYsje);
                if (bdLjTmp.compareTo(bdDkje) > 0) {
                    throw new BPMNError("skywXtQrSrFormCompleteValidate01", strDkbh + "的确认收入金额超出到款金额，请确认并修改后再提交！");
                }
            }
        }
        return true;
    }

    private BigDecimal dec(String str) {
        if (str == null || str.trim().isEmpty()) {
            return BigDecimal.ZERO;
        }
        return new BigDecimal(str.trim());
    }

    private BigDecimal reqDec(String str, String label) {
        if (str == null || str.trim().isEmpty()) {
            throw new BPMNError("金额[" + label + "]为空，请确认并修改后再提交！");
        }
        try {
            return new BigDecimal(str.trim());
        } catch (NumberFormatException e) {
            throw new BPMNError("金额[" + label + "]格式不正确：" + str);
        }
    }

}
