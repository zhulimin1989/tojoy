package com.awspaas.user.apps.tjhtgl.job;

import java.util.List;

import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;
import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;
import com.awspaas.user.apps.tjhtgl.Const.tjhtglConst;
import com.awspaas.user.apps.tjhtgl.event.htSecurityLabelThread;

public class UpdateUserPassJob implements IJob {

    public void execute(JobExecutionContext arg0) throws JobExecutionException {
        //条形码补偿事件
        //获取需要补偿的合同
        String sql = "SELECT * from BO_EU_HTEWMBC where STATE='0'";
        System.out.println("获取需要补偿的合同:" + sql);
        List<RowMap> dataList = DBSql.getMaps(sql);
        if (dataList != null && dataList.size() > 0) {
            for (RowMap rowMap : dataList) {
                String SPDH = rowMap.getString("OLDBINDID");
                String BINDID = rowMap.getString("BINDID");
                BO boHt = SDK.getBOAPI().query("BO_EU_TJHTGLP_SPD").addQuery("SPDH=", SPDH).detail();
                String strApplyType = boHt.getString("APPLY_TYPE");
                String strDjbh = "";
                if ("0".equals(strApplyType)) {
                    strDjbh = boHt.getString("MA_CON_NO");
                } else {
                    strDjbh = boHt.getString("CON_NO");
                }
                String strFileId = boHt.getString("ORIG_FILE");
                String strId = boHt.getString("ID");
                String strWfcSql = "SELECT ID FROM WFC_FORMFILES WHERE BOID='" + strId + "' AND BOFIELDNAME='ORIG_FILE'";
                String strWfcFileId = DBSql.getString(strWfcSql);
                if (strWfcFileId.length() > 3) {
                    String strFilePath = tjhtglConst.TJHT_FILE_PATH + "/" + strWfcFileId.substring(strWfcFileId.length() - 3) + "/"
                            + strWfcFileId + "/ILE/ORIG_FILE/" + strFileId;
                    String strClPath = strFilePath.replaceAll("/", "\\\\");
                    System.out.println("strFilePathSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS:" + strFilePath);
                    // 自定义电子合同添加防伪条码线程
                    htSecurityLabelThread runnable = new htSecurityLabelThread(strClPath, strDjbh);
                    Thread thread = new Thread(runnable, "电子合同添加防伪条码子线程");
                    thread.start();
                    // 睡9秒
                    try {
                        Thread.sleep(5000L);
                    } catch (InterruptedException e) {
                        e.printStackTrace();
                    }
                    // 停止线程
                    runnable.stopThread(true);
                    DBSql.update("UPDATE BO_EU_HTEWMBC SET STATE='1' WHERE BINDID='" + BINDID + "'");
                }
            }
        }
    }

}
