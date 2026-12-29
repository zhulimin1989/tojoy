package com.awspaas.user.apps.tjhtgl.job;

import java.util.List;

import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;
import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.sdk.local.SDK;
import com.awspaas.user.apps.tjhtgl.Const.tjhtglConst;
import com.awspaas.user.apps.tjhtgl.event.htSecurityLabelThread;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public class UpdateUserPassJob implements IJob {

    private static final Logger log = LoggerFactory.getLogger(UpdateUserPassJob.class);

    public void execute(JobExecutionContext arg0) throws JobExecutionException {
        // 条形码补偿事件
        // 获取需要补偿的合同
        String sql = "SELECT * FROM BO_EU_HTEWMBC WHERE STATE='0'";
        List<RowMap> dataList = DBSql.getMaps(sql);
        if (dataList == null || dataList.isEmpty()) {
            return;
        }
        for (RowMap rowMap : dataList) {
            String BINDID = rowMap.getString("BINDID");
            String SPDH = rowMap.getString("OLDBINDID");
            try {
                if (UtilString.isEmpty(SPDH)) {
                    log.warn("UpdateUserPassJob: OLDBINDID 为空，跳过 BINDID={}", BINDID);
                    continue;
                }
                BO boHt = SDK.getBOAPI().query("BO_EU_TJHTGLP_SPD").addQuery("SPDH=", SPDH).detail();
                if (boHt == null) {
                    log.warn("UpdateUserPassJob: 未找到合同 SPDH={} BINDID={}", SPDH, BINDID);
                    continue;
                }
                String strApplyType = boHt.getString("APPLY_TYPE");
                String strDjbh;
                if ("0".equals(strApplyType)) {
                    strDjbh = boHt.getString("MA_CON_NO");
                } else {
                    strDjbh = boHt.getString("CON_NO");
                }
                if (UtilString.isEmpty(strDjbh)) {
                    strDjbh = boHt.getString("MA_CON_NO");
                }
                String strId = boHt.getString("ID");
                if (UtilString.isEmpty(strId) || UtilString.isEmpty(strDjbh)) {
                    log.warn("UpdateUserPassJob: 合同ID或单号为空 SPDH={} BINDID={}", SPDH, BINDID);
                    continue;
                }
                String strWfcSql = "SELECT ID FROM WFC_FORMFILES WHERE BOID=? AND BOFIELDNAME='ORIG_FILE'";
                String strWfcFileId = DBSql.getString(strWfcSql, new Object[]{strId});
                if (strWfcFileId == null || strWfcFileId.length() <= 3) {
                    continue;
                }
                String strFilePath = tjhtglConst.TJHT_FILE_PATH + "/" + strWfcFileId.substring(strWfcFileId.length() - 3) + "/"
                        + strWfcFileId + "/ILE/ORIG_FILE/" + strId;
                String strClPath = strFilePath.replaceAll("/", "\\\\");
                // 自定义电子合同添加防伪条码：单次执行并等待完成，仅成功后标记补偿状态
                boolean ok = htSecurityLabelThread.applyWithTimeout(strClPath, strDjbh, 15000L);
                if (ok) {
                    DBSql.update("UPDATE BO_EU_HTEWMBC SET STATE='1' WHERE BINDID=?", new Object[]{BINDID});
                } else {
                    log.error("UpdateUserPassJob: 添加防伪条码失败，保留待补偿状态 BINDID={} SPDH={}", BINDID, SPDH);
                }
            } catch (Exception ex) {
                log.error("UpdateUserPassJob: 处理补偿记录失败 BINDID={} SPDH={}", BINDID, SPDH, ex);
            }
        }
    }

}
