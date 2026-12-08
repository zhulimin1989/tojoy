package com.awspaas.user.apps.tianjiu.base.aslp;

import com.actionsoft.bpms.bpmn.engine.model.run.delegate.ProcessInstance;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.TaskInstance;
import com.actionsoft.bpms.client.workbench.WorkbenchColumnInterface;
import com.actionsoft.bpms.client.workbench.WorkbenchColumnModel;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilDate;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.sdk.local.SDK;

import java.sql.Connection;
import java.sql.Timestamp;
import java.util.ArrayList;
import java.util.List;

public class WorkbenchExtColumnCwzt implements WorkbenchColumnInterface {
    @Override
    public List<WorkbenchColumnModel> getColumnDefinitionList(UserContext userContext, Connection connection, ProcessInstance processInstance, TaskInstance taskInstance) {
        String stIsEnd = "";
        String strUserSql = "";
        String strUserNm = "";
        List<WorkbenchColumnModel> models = new ArrayList<WorkbenchColumnModel>();
        WorkbenchColumnModel model = new WorkbenchColumnModel();
        if (taskInstance != null) {
            Timestamp tBeginTime = taskInstance.getBeginTime();
            model = new WorkbenchColumnModel();
            model.setName("RWCJDATE");    // 相当于数据库的列名，不要改变
            model.setTitle("创建时间");    // 相当于列明的标题，不要改变
            model.setHidden(false);     // web端不显示
            model.setIndex(13);         // 注意索引位置和已经存在的问题不要重复
            model.setWidth("140px");
            model.setValue(UtilDate.datetimeFormat(tBeginTime));     // 值根据业务条件处理动态变化
            models.add(model);

            Timestamp tEndTime = taskInstance.getEndTime();
            model = new WorkbenchColumnModel();
            model.setName("RWBLDATE");    // 相当于数据库的列名，不要改变
            model.setTitle("办理时间");    // 相当于列明的标题，不要改变
            model.setHidden(false);     // web端不显示
            model.setIndex(14);         // 注意索引位置和已经存在的问题不要重复
            model.setWidth("140px");
            model.setValue(UtilDate.datetimeFormat(tEndTime));     // 值根据业务条件处理动态变化
            models.add(model);

            model = new WorkbenchColumnModel();
            String strTargetSql = "SELECT TARGET FROM WFC_TASK WHERE CONTROLSTATE='active' AND TASKSTATE='1' AND PROCESSINSTID='" + processInstance.getId() + "'";
            System.out.println("已办任务扩展列WorkbenchExtColumnCwzt====当前审批人strTargetSql:"+strTargetSql);
            String strTarget = DBSql.getString(strTargetSql);
            if (UtilString.isNotEmpty(strTarget)) {
                strUserSql = "SELECT USERNAME FROM ORGUSER WHERE USERID='" + strTarget + "'";
                strUserNm = DBSql.getString(strUserSql);
            }

            System.out.println("已办任务扩展列WorkbenchExtColumnCwzt====当前审批人strUserNm:"+strUserNm);
            model.setName("DQSPR");    // 相当于数据库的列名，不要改变
            model.setTitle("当前审批人");    // 相当于列明的标题，不要改变
            model.setHidden(false);     // web端不显示
            model.setIndex(16);         // 注意索引位置和已经存在的问题不要重复
            model.setWidth("90px");
            model.setValue(strUserNm);     // 值根据业务条件处理动态变化
            models.add(model);

//            //已办流程的最新办理时间ncm20241219
//            model = new WorkbenchColumnModel();
//            String lastTimeSQL="select ck.BEGINTIME from WFC_PROCESS s,WFC_TASK ck  WHERE s.ID=ck.PROCESSINSTID  and  ck.taskstate<>4 and ck.taskstate<>9 and ck.PROCESSINSTID in('" + processInstance.getId() + "')" +
//                    " union all " +
//                    " select s.endtime from WFC_PROCESS s  WHERE CONTROLSTATE='end'  and s.id in('" + processInstance.getId() + "')";
//            System.out.println("已办任务扩展列WorkbenchExtColumnCwzt====最新办理时间lastTimeSQL:"+lastTimeSQL);
//            String lastTime = DBSql.getString(lastTimeSQL);
//
//            System.out.println("已办任务扩展列WorkbenchExtColumnCwzt====最新办理时间lastTime:"+lastTime);
//            model.setName("LASTTIME");    // 相当于数据库的列名，不要改变
//            model.setTitle("最新办理时间");    // 相当于列明的标题，不要改变
//            model.setHidden(false);     // web端不显示
//            model.setIndex(17);         // 注意索引位置和已经存在的问题不要重复
//            model.setWidth("140px");
//            model.setValue(lastTime);     // 值根据业务条件处理动态变化
//            models.add(model);
        }
        boolean bIsEnd = SDK.getProcessAPI().isEndById(processInstance.getId());
        if (bIsEnd) {
            stIsEnd = "结束";
        } else {
            stIsEnd = "活动";
        }
        model = new WorkbenchColumnModel();
        model.setName("PROCST");    // 相当于数据库的列名，不要改变
        model.setTitle("流程状态");    // 相当于列明的标题，不要改变
        model.setHidden(false);     // web端不显示
        model.setIndex(18);         // 注意索引位置和已经存在的问题不要重复
        model.setWidth("90px");
        model.setValue(stIsEnd);     // 值根据业务条件处理动态变化
        models.add(model);
        return models;
    }
}
