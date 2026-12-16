package com.awspaas.user.apps.tjhtgl.job;

import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.bpms.util.DBSql;

import java.util.List;

import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;

public class UpdateHTHPassJob implements IJob {

    public UpdateHTHPassJob() {
    }

    //审批单号补偿事件
    //获取需要补偿的合同
    public void execute(JobExecutionContext arg0) throws JobExecutionException {
        String sql = "SELECT * FROM BO_EU_TJHTGLP_SPD WHERE OWNERSHIP IS NULL";
        System.out.println("获取需要补偿的合同:" + sql);
        List<RowMap> dataList = DBSql.getMaps(sql, new Object[0]);
        if (dataList != null && dataList.size() > 0) {
            for (RowMap rowMap : dataList) {
                String JBRBMNM = rowMap.getString("JBRBMNM");
                String var7 = rowMap.getString("BINDID");
            }
        }
    }

}
