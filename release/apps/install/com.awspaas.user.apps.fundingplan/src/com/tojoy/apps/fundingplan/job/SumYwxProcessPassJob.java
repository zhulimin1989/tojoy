package com.tojoy.apps.fundingplan.job;

import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;

import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;
import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;
import com.tojoy.apps.fundingplan.util.JobMarkUtil;
import com.tojoy.apps.fundingplan.util.baseUtil;

public class SumYwxProcessPassJob implements IJob {
    public void execute(JobExecutionContext arg0) throws JobExecutionException {

        SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM");
        Date date = new Date();
        String SSYF = sdf.format(date);
        System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:" + "旧对公业务线回写补偿开始");
        //旧对公业务线回写补偿
        String oldDg = "select  * from  BO_TJ_YC_FKBX_M  where  isend='1'  AND TO_CHAR(UPDATEDATE,'YYYY-MM') = TO_CHAR(SYSDATE,'YYYY-MM')	 AND JBRBM  NOT  LIKE '%通航城市%'  and JBRBM  NOT  LIKE '%企服总部%' ";
        List<RowMap> dataList = DBSql.getMaps(oldDg);
        //准备回写执行数
        if (dataList != null && dataList.size() > 0) {
            for (RowMap rowMap : dataList) {
                String processInstId = rowMap.getString("BINDID");
                if (JobMarkUtil.isProcessed("SumYwxProcessPassJob", processInstId, SSYF)) {
                    continue;
                }
                //遍历付款
                BO boFkbhxM = SDK.getBOAPI().getByProcess("BO_TJ_YC_FKBX_M", processInstId);
                //业务线
                String REIMBURSEMENT_TYPE = boFkbhxM.getString("FKTYPE");
                String zf = "+";
                if ("1".equals(REIMBURSEMENT_TYPE)) {
                    zf = "+";
                } else {
                    zf = "-";
                }
                String BINDID = processInstId;
                String bindid = DBSql.getString("select  bindid from  BO_EU_YWXTB_M where TBZX='人力资源中心' and SSYF='" + SSYF + "' and isend='1' ");
                if (bindid == null || bindid.isEmpty()) {
                    continue;
                }
                String sql = "SELECT * from  BO_TJ_YC_FK_S   WHERE BINDID ='" + BINDID + "' and ( XJLMXXM in (select ZBMC  from   BO_EU_TBMBMX)   or   XJLMXXM = '内部结算款' ) ";
                List<RowMap> dataList1 = DBSql.getMaps(sql);
                String YF = baseUtil.mounthP();
                if (dataList1 != null && dataList1.size() > 0) {
                    for (RowMap rowMap1 : dataList1) {
                        //明细金额
                        String DETAILED_AMOUNT = baseUtil.normalizeNumber(rowMap1.getString("FKMXJE"));
                        //指标名称
                        String zbmc = rowMap1.getString("XJLMXXM");
                        DBSql.update("update   BO_EU_YWXTB_Z  set  " + YF + "=" + YF + zf + DETAILED_AMOUNT + "  where ZBMC='" + zbmc + "' and bindid='" + bindid + "'  and  BM like '2.2%'");
                    }
                }
                JobMarkUtil.markProcessed("SumYwxProcessPassJob", processInstId, SSYF);
                try {
                    baseUtil.saveAfterZXHX(bindid, "BO_EU_YWXTB_Z");
                } catch (Exception e) {
                    System.out.println("SumYwxProcessPassJob_Exception:" + e.getMessage());
                }
            }
            System.out.println("com.tojoy.apps.fundingplan.job.SumYwxProcessPassJob:" + "旧对公业务线回写补偿结束");
        }
    }

}
