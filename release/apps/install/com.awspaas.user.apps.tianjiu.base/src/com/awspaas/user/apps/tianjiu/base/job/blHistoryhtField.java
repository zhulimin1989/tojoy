package com.awspaas.user.apps.tianjiu.base.job;

import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.bpms.util.DBSql;
import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;

import java.util.List;

public class blHistoryhtField implements IJob {
    public String getDescription() {
        return "补充23年1月份以前发起的合同订立申请的流程状态合同流程实例ID";
    }

    public String getProvider() {
        return "张志东";
    }

    public String getVersion() {
        return "1.0";
    }

    @Override
    public void execute(JobExecutionContext jobExecutionContext) throws JobExecutionException {
        String strLshtSql = "SELECT CONTRACTNO,BINDID FROM BO_EU_HT_MAIN " +
                " WHERE IFLAST='1' AND CONTRACTNO IN (SELECT CON_NO FROM BO_TJ_HTSQJL WHERE BINDID IS NULL)";
        List<RowMap> lsLsht = DBSql.getMaps(strLshtSql, new Object[]{});
        if (lsLsht.size() > 0) {
            for (RowMap rmLsht : lsLsht) {
                String strConNo = rmLsht.getString("CONTRACTNO");
                String strBindid = rmLsht.getString("BINDID");
                String strUpdSql = "UPDATE BO_TJ_HTSQJL SET ISEND='1',BINDID='" + strBindid + "' WHERE CON_NO = '" + strConNo + "'";
                DBSql.update(strUpdSql);
            }
        }
    }
}
