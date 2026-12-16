package com.awspaas.user.apps.tjhtgl.job;

import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.bpms.util.DBSql;

import java.util.List;

import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;

public class EndTHEPassJob implements IJob {

    public EndTHEPassJob() {
    }

    public void execute(JobExecutionContext arg0) throws JobExecutionException {
        String sql = "SELECT * FROM BO_EU_APMGT_DGM WHERE PAYMENT_DATE IS NOT NULL AND ISEND='0' AND BINDID NOT in  (SELECT  PROCESSINSTID from WFC_TASK  where  TASKSTATE='1'  )";
        List<RowMap> dataList = DBSql.getMaps(sql, new Object[0]);
        if (dataList != null && !dataList.isEmpty()) {
            for (RowMap rowMap : dataList) {
                String var6 = rowMap.getString("BINDID");
            }
        }
    }


}
