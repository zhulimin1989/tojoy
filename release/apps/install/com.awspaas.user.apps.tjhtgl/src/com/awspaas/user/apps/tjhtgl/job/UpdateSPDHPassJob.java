package com.awspaas.user.apps.tjhtgl.job;

import java.util.List;

import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;

public class UpdateSPDHPassJob implements IJob {


    public void execute(JobExecutionContext arg0) throws JobExecutionException {

        //审批单编号补偿事件
        String sql = "SELECT a.SPDH,a.BINDID,a.rn FROM( SELECT row_number ( ) over ( partition BY SPDH ORDER BY CREATEDATE ASC ) rn, BO_EU_TJHTGLP_SPD.* FROM BO_EU_TJHTGLP_SPD ) a WHERE a.rn <> 1 AND a.APPLY_TYPE='0'";
        System.out.println("获取需要补偿的合同:" + sql);
        List<RowMap> dataList = DBSql.getMaps(sql);
        if (dataList != null && !dataList.isEmpty()) {
            for (RowMap rowMap : dataList) {
                String SPDH = rowMap.getString("SPDH");
                String BINDID = rowMap.getString("BINDID");
                String sqlS = "SELECT BINDID FROM BO_EU_TJHTGLP_SPD WHERE BINDID <> '" + BINDID + "' AND SPDH='" + SPDH + "' AND APPLY_TYPE='0'";
                List<RowMap> dataLists = DBSql.getMaps(sqlS);
                if (dataLists != null && !dataLists.isEmpty()) {
                    for (RowMap rowMaps : dataLists) {
                        String bindid = rowMaps.getString("BINDID");
                        String SPDHS = SDK.getRuleAPI().executeAtScript("@year@month@date2Timestamp(@datetime())");
                        DBSql.update(" UPDATE  BO_EU_TJHTGLP_SPD  SET SPDH='" + SPDHS + "'  WHERE BINDID='" + bindid + "'");
                    }
                }
            }
        }
    }

}
