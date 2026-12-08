package com.awspaas.user.apps.idmsso.job;

import com.actionsoft.bpms.bpmn.engine.model.run.delegate.TaskInstance;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilDate;
import com.actionsoft.exception.BPMNError;
import com.actionsoft.sdk.local.SDK;
import com.alibaba.fastjson.JSONObject;
import com.awspaas.user.apps.idmsso.util.idmssoConst;
import com.awspaas.user.apps.idmsso.util.idmssoUtil;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;

import java.io.IOException;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class cwztProcessJkJob implements IJob {

    @Override
    public void execute(JobExecutionContext arg0) throws JobExecutionException {
        String sql="select OATASKID from BO_EU_OATASKID";
        List<RowMap> lsBo = DBSql.getMaps(sql, new Object[] {});
        for (RowMap bo : lsBo) {
            String taskInstId=bo.getString("OATASKID");
            TaskInstance taskInstance=SDK.getTaskAPI().getInstanceById(taskInstId);
            call(taskInstance);
            String delsql="delete from BO_EU_OATASKID where OATASKID='"+taskInstId+"'";
            DBSql.update(delsql);
        }
    }


    public void call( TaskInstance taskInstance) {
        System.out.println("定时任务---待办集成标题taskInstance.getTitle()------>" + taskInstance.getTitle());
//         if ("TASK_CREATE".equals(eventName)) {
            String strScopeId = taskInstance.getScopeId();
            if (!idmssoConst.BPM_TASK_SCOPEID.equals(strScopeId)) {
                String strBindid = taskInstance.getProcessInstId();
                String strTaskid = taskInstance.getId();
                String strTarget = taskInstance.getTarget();
                String strOwner = taskInstance.getOwner();
                if (!"admin".equals(strTarget)) {
//                    String strPcToDoUrl = idmssoConst.CWZT_DD_YM + "cmd=CLIENT_BPM_FORM_MAIN_PAGE_OPEN&processInstId="
//                            + strBindid + "&taskInstId=" + strTaskid + "&openState=1&oauthName=idm";
                    String strPcToDoUrl = idmssoConst.CWZT_DD_YM + "cmd=CLIENT_BPM_FORM_MAIN_PAGE_OPEN&processInstId="
                            + strBindid + "&taskInstId=" + strTaskid + "&openState=1";
                    // 移动端用链接拼接开始
//                    String strYdToDoUrl = idmssoConst.CWZT_DD_YM + "cmd=CLIENT_BPM_FORM_MAIN_PAGE_OPEN&processInstId="
//                            + strBindid + "&taskInstId=" + strTaskid + "&openState=1&userno=" + strTarget + "&oauthName=loa";
                    String strYdToDoUrl = idmssoConst.CWZT_DD_YM + "cmd=CLIENT_BPM_FORM_MAIN_PAGE_OPEN&processInstId="
                            + strBindid + "&taskInstId=" + strTaskid + "&openState=1";
                    // 移动端用链接拼接结束
                    Map<String, String> mpTaskData = new HashMap<>();
                    String strMkSql = "SELECT MODELNAME FROM BO_EU_CWZT_MODELDIC WHERE CWZT_LCID='" + taskInstance.getProcessDefId() + "'";
                    String strMkNm = DBSql.getString(strMkSql);
                    if (strMkNm.length() == 0) {
                        strMkNm = "其他业务";
                    }
                    mpTaskData.put("appName", "财务中台"); // 待办来源
                    mpTaskData.put("modelName", strMkNm); // 模块名
                    mpTaskData.put("modelId", strTaskid); // 待办唯一标识
                    mpTaskData.put("subject", taskInstance.getTitle()); // 标题
                    mpTaskData.put("link", strPcToDoUrl); // link
                    mpTaskData.put("mobileLink", strYdToDoUrl); // 移动端链接
                    mpTaskData.put("padLink", strPcToDoUrl); // pad 端链接
                    if(taskInstance.getState()==9) {
                        mpTaskData.put("type", "2"); // 待办类型(1:表示审批类待办、2:表示为通知类待办)
                    }else{
                        mpTaskData.put("type", "1"); // 待办类型(1:表示审批类待办、2:表示为通知类待办)
                    }
                    // 待办所属对象
                    JSONObject joTarget = new JSONObject();
                    joTarget.put("LoginName", strTarget);
                    mpTaskData.put("targets", joTarget.toString());
                    // 待办的创建者
                    JSONObject joCreator = new JSONObject();
//                    joCreator.put("LoginName", processExecutionContext.getProcessInstance().getCreateUser());
                    joCreator.put("LoginName",strOwner);
                    mpTaskData.put("docCreator", joCreator.toString());
                    // 扩展参数
                    JSONObject joOthers = new JSONObject();
                    joOthers.put("approver", strOwner);
                    mpTaskData.put("others", joOthers.toString());
                    mpTaskData.put("createTime", UtilDate.datetimeFormat24(taskInstance.getBeginTime())); // 创建时间
                    try {
                        JSONObject joTaskData = JSONObject.parseObject(new ObjectMapper().writeValueAsString(mpTaskData));
                        String strRtnData = idmssoUtil.sendTodoForOA(joTaskData.toJSONString());
                        if (!"2".equals(strRtnData)) {
                            throw new BPMNError("cwztProcessJk02", "OA发送待办接口调用失败！");
                        }
                    } catch (IOException e) {
                        throw new RuntimeException(e);
                    }
                }
            }
//        }
    }
}
