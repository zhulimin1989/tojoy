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
                String BUSINESS_TYPE = rowMap.getString("YWZL");
                String BUSINESS_TYPE_Sql = "select COUNT(ID) AS BM_CNT from BO_TJ_XJLLXM_DA  where SFQY='1' and closed=0  and XL_LV3_NM='" + BUSINESS_TYPE + "'";
                int BUSINESS_TYPE_iCkCnt = DBSql.getInt(BUSINESS_TYPE_Sql, "BM_CNT");
                if (BUSINESS_TYPE_iCkCnt == 0) {
                    throw new BPMNError("dgApplyFormCompleteValidate03", "业务类型" + BUSINESS_TYPE + "不匹配，请修改后再提交！");
                }
            }
        }


        //经办人部门全路径
        String OPERATOR_DEPARTMENT = boFkbx.getString("JBRBM");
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
        if (sate.equals("0")) {
            throw new BPMNError("当前经办人无该法人单位使用权限！");
        }

        List<BO> lsboYss = ctx.getBOQuery("BO_TJ_YC_YS_S").list();
        for (BO boYss : lsboYss) {
            // 对款编号
            String strDkbh = boYss.getString("DKBH");
            // 金额
            BigDecimal bdYsje = new BigDecimal(boYss.getString("YSJE"));
            // 收款金额
            BigDecimal bdDkje = new BigDecimal(boYss.getString("SKJE"));
            // 累计确认收入金额
            BigDecimal bdLjqrsrje = new BigDecimal(boYss.getString("LJQRSRJE"));
            BigDecimal bdLjTmp;
            bdLjTmp = bdLjqrsrje.add(bdYsje);
            if (bdLjTmp.compareTo(bdDkje) > 0) {
                throw new BPMNError("skywXtQrSrFormCompleteValidate01", strDkbh + "的确认收入金额超出到款金额，请确认并修改后再提交！");
            }
        }
        return true;
    }

}
