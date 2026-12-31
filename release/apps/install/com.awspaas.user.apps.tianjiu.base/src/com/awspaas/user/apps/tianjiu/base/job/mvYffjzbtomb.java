package com.awspaas.user.apps.tianjiu.base.job;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.sdk.local.SDK;
import com.actionsoft.sdk.local.api.LogAPI;
import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.util.ArrayList;
import java.util.List;

public class mvYffjzbtomb implements IJob {

    private static final Logger log = LoggerFactory.getLogger(mvYffjzbtomb.class);


    public String getDescription() {
        return "付款附件(BO_TJ_YC_FKBX_F)复制到付款业务主表(BO_TJ_YC_FKBX_M)的ATTACHMENT_NAME字段";
    }

    public String getProvider() {
        return "张志东";
    }

    public String getVersion() {
        return "1.0";
    }

    @Override
    public void execute(JobExecutionContext jobExecutionContext) throws JobExecutionException {
        String strSelSql = "SELECT F.ID,F.BINDID,F.FJM FROM BO_TJ_YC_FKBX_F F,BO_TJ_YC_FKBX_M M WHERE F.BINDID=M.BINDID AND M.ATTACHMENT_NAME IS NULL ORDER BY F.BINDID";
        List<RowMap> lsFjData = DBSql.getMaps(strSelSql, new Object[]{});
        String oldBindId = "";
        StringBuilder strFileNm = new StringBuilder();
        List<String> lsSourceBoId = new ArrayList<>();
        for (RowMap fjData : lsFjData) {
            if (oldBindId.equals(fjData.getString("BINDID")) || UtilString.isEmpty(oldBindId)) {
                strFileNm.append(fjData.getString("FJM"));
                strFileNm.append(" ");
                lsSourceBoId.add(fjData.getString("ID"));
                if (UtilString.isEmpty(oldBindId)) {
                    oldBindId = fjData.getString("BINDID");
                }
            } else {
                strFileNm = new StringBuilder(strFileNm.substring(0, strFileNm.length() - 1));
                BO boFkmData = SDK.getBOAPI().query("BO_TJ_YC_FKBX_M").addQuery("BINDID =", oldBindId).detail();
                if (boFkmData == null) {
                    LogAPI.getLogger(mvYffjzbtomb.class).warn("未找到付款业务主表记录,跳过附件迁移,BINDID=" + oldBindId);
                } else {
                    for (String strBoid : lsSourceBoId) {
                        SDK.getBOAPI().copyFileTo(strBoid, "FJM", boFkmData.getId(), "BO_TJ_YC_FKBX_M", "ATTACHMENT_NAME", oldBindId, "");
                    }
                    String strUpdSql = "UPDATE BO_TJ_YC_FKBX_M SET ATTACHMENT_NAME=? WHERE BINDID=?";
                    DBSql.update(strUpdSql, new Object[]{strFileNm.toString(), oldBindId});
                }

                oldBindId = "";
                strFileNm = new StringBuilder();
                lsSourceBoId = new ArrayList<>();
                strFileNm.append(fjData.getString("FJM"));
                strFileNm.append(" ");
                oldBindId = fjData.getString("BINDID");
                lsSourceBoId.add(fjData.getString("ID"));
            }
        }
        if (!lsSourceBoId.isEmpty()) {
            strFileNm = new StringBuilder(strFileNm.substring(0, strFileNm.length() - 1));
            BO boFkmData = SDK.getBOAPI().query("BO_TJ_YC_FKBX_M").addQuery("BINDID =", oldBindId).detail();
            if (boFkmData == null) {
                log.warn("未找到付款业务主表记录,跳过附件迁移,BINDID={}", oldBindId);
            } else {
                for (String strBoid : lsSourceBoId) {
                    SDK.getBOAPI().copyFileTo(strBoid, "FJM", boFkmData.getId(), "BO_TJ_YC_FKBX_M", "ATTACHMENT_NAME", oldBindId, "");
                }
                String strUpdSql = "UPDATE BO_TJ_YC_FKBX_M SET ATTACHMENT_NAME=? WHERE BINDID=?";
                DBSql.update(strUpdSql, new Object[]{strFileNm.toString(), oldBindId});
            }
        }
        log.info("应付管理附件迁移结束");
    }

}
