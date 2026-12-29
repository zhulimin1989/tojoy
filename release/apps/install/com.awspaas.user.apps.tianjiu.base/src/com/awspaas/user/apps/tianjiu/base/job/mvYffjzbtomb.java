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

import java.util.ArrayList;
import java.util.List;

public class mvYffjzbtomb implements IJob {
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
        System.out.println("应付管理附件迁移开始");
        String strSelSql = "SELECT F.ID,F.BINDID,F.FJM FROM BO_TJ_YC_FKBX_F F,BO_TJ_YC_FKBX_M M WHERE F.BINDID=M.BINDID AND M.ATTACHMENT_NAME IS NULL ORDER BY F.BINDID";
        List<RowMap> lsFjData = DBSql.getMaps(strSelSql, new Object[]{});
        String oldBindId = "";
        String strFileNm = "";
        List<String> lsSourceBoId = new ArrayList<String>();
        for (RowMap fjData : lsFjData) {
//            System.out.println("比较处理新值" + fjData.getString("BINDID"));
//            System.out.println("比较处理旧值" + oldBindId);
            if (oldBindId.equals(fjData.getString("BINDID")) || UtilString.isEmpty(oldBindId)) {
                strFileNm = strFileNm + fjData.getString("FJM");
                strFileNm = strFileNm + " ";
                lsSourceBoId.add(fjData.getString("ID"));
                if (UtilString.isEmpty(oldBindId)) {
                    oldBindId = fjData.getString("BINDID");
                }
            } else {
                strFileNm = strFileNm.substring(0, strFileNm.length() - 1);
//                System.out.println("迁移文件名称" + strFileNm);
                BO boFkmData = SDK.getBOAPI().query("BO_TJ_YC_FKBX_M").addQuery("BINDID =", oldBindId).detail();
                if (boFkmData == null) {
                    LogAPI.getLogger(mvYffjzbtomb.class).warn("未找到付款业务主表记录,跳过附件迁移,BINDID=" + oldBindId);
                } else {
                    for (String strBoid : lsSourceBoId) {
//                        System.out.println("源BO表Id" + strBoid);
//                        System.out.println("目标BO表Id" + boFkmData.getId());
//                        System.out.println("目标流程实例Id" + oldBindId);
                        SDK.getBOAPI().copyFileTo(strBoid, "FJM", boFkmData.getId(), "BO_TJ_YC_FKBX_M", "ATTACHMENT_NAME", oldBindId, "");
                    }
                    String strUpdSql = "UPDATE BO_TJ_YC_FKBX_M SET ATTACHMENT_NAME=? WHERE BINDID=?";
//                    System.out.println("更新文件名的sql" + strUpdSql);
                    DBSql.update(strUpdSql, new Object[]{strFileNm, oldBindId});
                }

                oldBindId = "";
                strFileNm = "";
                lsSourceBoId = new ArrayList<String>();
                strFileNm = strFileNm + fjData.getString("FJM");
                strFileNm = strFileNm + " ";
                oldBindId = fjData.getString("BINDID");
                lsSourceBoId.add(fjData.getString("ID"));
            }
        }
        if (lsSourceBoId.size() > 0) {
            strFileNm = strFileNm.substring(0, strFileNm.length() - 1);
//            System.out.println("迁移文件名称" + strFileNm);
            BO boFkmData = SDK.getBOAPI().query("BO_TJ_YC_FKBX_M").addQuery("BINDID =", oldBindId).detail();
            if (boFkmData == null) {
                LogAPI.getLogger(mvYffjzbtomb.class).warn("未找到付款业务主表记录,跳过附件迁移,BINDID=" + oldBindId);
            } else {
                for (String strBoid : lsSourceBoId) {
//                    System.out.println("源BO表Id" + strBoid);
//                    System.out.println("目标BO表Id" + boFkmData.getId());
//                    System.out.println("目标流程实例Id" + oldBindId);
                    SDK.getBOAPI().copyFileTo(strBoid, "FJM", boFkmData.getId(), "BO_TJ_YC_FKBX_M", "ATTACHMENT_NAME", oldBindId, "");
                }
                String strUpdSql = "UPDATE BO_TJ_YC_FKBX_M SET ATTACHMENT_NAME=? WHERE BINDID=?";
//                System.out.println("更新文件名的sql" + strUpdSql);
                DBSql.update(strUpdSql, new Object[]{strFileNm, oldBindId});
            }
        }
        System.out.println("应付管理附件迁移结束");
    }
}
