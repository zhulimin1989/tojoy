package com.awspaas.user.apps.tjhtgl.job;

import com.actionsoft.bpms.bpmn.engine.model.run.delegate.TaskInstance;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;
import java.util.List;
import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public class SendMassagePassJob implements IJob {

    private static final Logger log = LoggerFactory.getLogger(SendMassagePassJob.class);

    public SendMassagePassJob() {
    }

    public void execute(JobExecutionContext arg0) throws JobExecutionException {
        String sql = "SELECT * FROM BO_EU_TJHTGLP_SPD WHERE (RESP_DEPT LIKE '%68448e0b-deb1-4d01-9c1c-6ef9ace939e8%' OR RESP_DEPT LIKE '%31ee56f4-e38a-4ced-bc55-55f3dd6107f6%' OR RESP_DEPT LIKE '%dda05d37-6a21-40da-ba41-9ecea361cf8e%') and isend='1' ";
        List<RowMap> dataList = DBSql.getMaps(sql, new Object[0]);
        if (dataList != null && !dataList.isEmpty()) {
            for (RowMap rowMap : dataList) {
                String BINDID = rowMap.getString("BINDID");
                log.info("com.awspaas.user.apps.tjhtgl.job.SendMassagePassJob_BINDID:{}", BINDID);
                String taskid = SDK.getRuleAPI().executeAtScript("@sqlValue(SELECT Id from  WFH_TASK  WHERE PROCESSINSTID='" + BINDID + "' and  tasktitle not like '%[流程通知]:%'and tasktitle not like '%系统任务%'  order BY BEGINTIME DESC)");
                String taskidaa = SDK.getProcessQueryAPI().detailById(BINDID).getStartTaskInstId();
                log.info("com.awspaas.user.apps.tjhtgl.job.SendMassagePassJob_taskid:{}", taskid);
                log.info("com.awspaas.user.apps.tjhtgl.job.SendMassagePassJob_taskidaa:{}", taskidaa);
                if (taskid != null && !taskid.isEmpty()) {
                    String tasktitle = SDK.getRuleAPI().executeAtScript("@sqlValue(SELECT tasktitle from  WFH_TASK  WHERE PROCESSINSTID='" + BINDID + "' and tasktitle not like '%[流程通知]:%' and tasktitle not like '%系统任务%'  order BY BEGINTIME DESC)");
                    String title = "[任务通知]:" + tasktitle + ",已办理完毕";
                    log.info("com.awspaas.user.apps.tjhtgl.job.SendMassagePassJob_title:{}", title);
                    TaskInstance taskInst = SDK.getTaskQueryAPI().detailById(taskid);
                    log.info("com.awspaas.user.apps.tjhtgl.job.SendMassagePassJob_taskInst.getProcessInstId():{}", taskInst.getProcessInstId());
                    log.info("com.awspaas.user.apps.tjhtgl.job.SendMassagePassJob_taskInst.getId():{}", taskInst.getId());
                    log.info("com.awspaas.user.apps.tjhtgl.job.SendMassagePassJob_taskInst.getOwner():{}", taskInst.getOwner());
                    log.info("com.awspaas.user.apps.tjhtgl.job.SendMassagePassJob_taskInst.getTitle():{}", taskInst.getTitle());
                    SDK.getNotificationAPI().sendMessage("zhangzhidong03", "liushengyan", "<!DOCTYPE html> <html lang=\"en\">  <head>   <meta charset=\"UTF-8\"> </head> <body> </body> <Script> window.onload=function(){window.open(\"http://10.123.2.14:8088/r/w?sid=8e30aad1-0e98-4dcc-a14c-1a360719e855&cmd=CLIENT_BPM_FORM_MAIN_PAGE_OPEN&processInstId=76aa22ea-89bb-4718-8696-a550cd899e46&openState=2&taskInstId=b8f91417-f2c1-49cc-bc46-5ca92d8efc7c&lang=cn&displayToolbar=true\");};</Script></html>");
                    SDK.getTaskAPI().createUserNotifyTaskInstance("ad73937e-9f09-4792-8ee9-3157bea2af23", "89c4a4aa-ab85-4f4a-907e-a630d4ed15b6", "zhangzhidong03", "liushengyan", "测试测试测试");
                } else {
                    log.info("com.awspaas.user.apps.tjhtgl.job.SendMassagePassJob:SELECT PARENTINSTID from  WFH_TASK  WHERE PROCESSINSTID='{}'  order BY ENDTIME DESC", BINDID);
                }
            }
        }
    }

}
