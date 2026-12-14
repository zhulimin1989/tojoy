package com.awspaas.user.apps.idmsso.plugin;

import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.listener.ProcessPubicListener;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.TaskInstance;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilDate;
import com.actionsoft.exception.BPMNError;
import com.actionsoft.sdk.local.SDK;
import com.alibaba.fastjson.JSONObject;
import com.awspaas.user.apps.idmsso.util.idmssoConst;
import com.awspaas.user.apps.idmsso.util.idmssoUtil;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.apache.commons.lang.StringUtils;

import java.io.IOException;
import java.util.HashMap;
import java.util.Map;

public class cwztProcessJk extends ProcessPubicListener {
    public String getDescription() {
        return "监控财务中台系统的流程完成与OA系统的待办已办数据集成";
    }

    public String getProvider() {
        return "张志东";
    }

    public String getVersion() {
        return "1.0";
    }

    @Override
    public void call(String eventName, TaskInstance taskInstance, ProcessExecutionContext processExecutionContext) {
        System.out.println("待办集成eventName------>" + eventName);
        // PROCESS_CREATE / PROCESS_UPDATE / PROCESS_DELETE 等事件没有任务实例
        if (taskInstance == null) {
            return;
        }
        System.out.println("待办集成标题taskInstance.getTitle()------>" + taskInstance.getTitle());
        if ("TASK_DELEGATE".equals(eventName)) {//转办 eventName - 事件名称，见PublicEventConst常量
            String strScopeId = taskInstance.getScopeId();
            if (!idmssoConst.BPM_TASK_SCOPEID.equals(strScopeId)) {

                //第一部分：将原办理人的待办置为已办
                String strBindid = taskInstance.getProcessInstId();
                String strTaskid = taskInstance.getId();
                String strTarget = taskInstance.getTarget();
                String strOwner = taskInstance.getOwner();

//                String strChkSql = " SELECT COUNT(ID) AS CHKCNT FROM WFC_TASK WHERE ID='" + strTaskid + "'";
//                int iChkCnt = DBSql.getInt(strChkSql, "CHKCNT");
//                System.out.println("待办集成iChkCnt------>" + iChkCnt);
                if (!"admin".equals(strTarget)) {
                    JSONObject joTaskData = new JSONObject();
                    String strMkSql = "SELECT MODELNAME FROM BO_EU_CWZT_MODELDIC WHERE CWZT_LCID='" + taskInstance.getProcessDefId() + "'";
                    String strMkNm = DBSql.getString(strMkSql);
                    if (StringUtils.isEmpty(strMkNm)) {
                        strMkNm = "其他业务";
                    }
                    joTaskData.put("appName", "财务中台"); // 待办来源
                    joTaskData.put("modelName", strMkNm); // 模块名
                    joTaskData.put("modelId", strTaskid); // 待办唯一标识
                    joTaskData.put("optType", "1"); // 操作类型(1:表示设待办为已办操作、2:表示设置目标待办所属人为已办操作)
                    try {
                        String strRtnData = idmssoUtil.setTodoDoneForOA(joTaskData.toString());
                        if (!"2".equals(strRtnData)) {
                            throw new BPMNError("cwztProcessJk04", "OA设为已办接口调用失败！");

                        }
                    } catch (IOException e) {
                        throw new RuntimeException(e);
                    }
                }

                //第二部分：给新办理人创建一份新的待办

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
                    if (StringUtils.isEmpty(strMkNm)) {
                        strMkNm = "其他业务";
                    }
                    mpTaskData.put("appName", "财务中台"); // 待办来源
                    mpTaskData.put("modelName", strMkNm); // 模块名
                    mpTaskData.put("modelId", strTaskid); // 待办唯一标识
                    mpTaskData.put("subject", taskInstance.getTitle()); // 标题
                    mpTaskData.put("link", strPcToDoUrl); // link
                    mpTaskData.put("mobileLink", strYdToDoUrl); // 移动端链接
                    mpTaskData.put("padLink", strPcToDoUrl); // pad 端链接
                    System.out.println("待办类型taskInstance.getState()------>" + taskInstance.getState());
                    if(taskInstance.getState()==9 || taskInstance.getState()==2){
                        mpTaskData.put("type", "2"); // 待办类型(1:表示审批类待办、2:表示为通知类待办)
                    }else {
                        mpTaskData.put("type", "1"); // 待办类型(1:表示审批类待办、2:表示为通知类待办)
                    }
                    // 待办所属对象
                    JSONObject joTarget = new JSONObject();
                    joTarget.put("LoginName", strTarget);
                    mpTaskData.put("targets", joTarget.toString());
                    // 待办的创建者
                    JSONObject joCreator = new JSONObject();
                    joCreator.put("LoginName", processExecutionContext.getProcessInstance().getCreateUser());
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
            System.out.println("OA发送待办接口成功------>" + taskInstance.getTitle());
        } else if ("TASK_CREATE".equals(eventName)) {
            String strScopeId = taskInstance.getScopeId();
            if (!idmssoConst.BPM_TASK_SCOPEID.equals(strScopeId)) {
                String strBindid = taskInstance.getProcessInstId();
                String strTaskid = taskInstance.getId();
                String strTarget = taskInstance.getTarget();
                String strOwner = taskInstance.getOwner();
                System.out.println("111111OA发送待办接口成功------>" + taskInstance.getTitle());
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
                    if (StringUtils.isEmpty(strMkNm)) {
                        strMkNm = "其他业务";
                    }
                    System.out.println("22222OA发送待办接口成功------>" + taskInstance.getTitle());
                    mpTaskData.put("appName", "财务中台"); // 待办来源
                    mpTaskData.put("modelName", strMkNm); // 模块名
                    mpTaskData.put("modelId", strTaskid); // 待办唯一标识
                    mpTaskData.put("subject", taskInstance.getTitle()); // 标题
                    mpTaskData.put("link", strPcToDoUrl); // link
                    mpTaskData.put("mobileLink", strYdToDoUrl); // 移动端链接
                    mpTaskData.put("padLink", strPcToDoUrl); // pad 端链接
                    System.out.println("待办类型taskInstance.getState()------>" + taskInstance.getState());
                    if(taskInstance.getState()==9 || taskInstance.getState()==2){
                        mpTaskData.put("type", "2"); // 待办类型(1:表示审批类待办、2:表示为通知类待办)
                    }else{
                        mpTaskData.put("type", "1"); // 待办类型(1:表示审批类待办、2:表示为通知类待办)
                    }
                    System.out.println("3333OA发送待办接口成功------>" + taskInstance.getTitle());
                    // 待办所属对象
                    JSONObject joTarget = new JSONObject();
                    joTarget.put("LoginName", strTarget);
                    mpTaskData.put("targets", joTarget.toString());
                    System.out.println("444OA发送待办接口成功------>" + taskInstance.getTitle());
                    // 待办的创建者
                    JSONObject joCreator = new JSONObject();
                    joCreator.put("LoginName", processExecutionContext.getProcessInstance().getCreateUser());
                    mpTaskData.put("docCreator", joCreator.toString());
                    System.out.println("555OA发送待办接口成功------>" + taskInstance.getTitle());
                    // 扩展参数
                    JSONObject joOthers = new JSONObject();
                    joOthers.put("approver", strOwner);
                    mpTaskData.put("others", joOthers.toString());
                    mpTaskData.put("createTime", UtilDate.datetimeFormat24(taskInstance.getBeginTime())); // 创建时间
                    System.out.println("666OA发送待办接口成功------>" + taskInstance.getTitle());
                    try {
                        JSONObject joTaskData = JSONObject.parseObject(new ObjectMapper().writeValueAsString(mpTaskData));
                        System.out.println("777OA发送待办接口成功------>" + taskInstance.getTitle());
                        String strRtnData = idmssoUtil.sendTodoForOA(joTaskData.toJSONString());
                        if (!"2".equals(strRtnData)) {
                            throw new BPMNError("cwztProcessJk02", "OA发送待办接口调用失败！");
                        }
                        System.out.println("888OA发送待办接口成功------>" + JSONObject.toJSONString(mpTaskData));
                    } catch (IOException e) {
                        throw new RuntimeException(e);
                    }
                }
            }
        } else if ("TASK_DELETE".equals(eventName) ) {
            String strScopeId = taskInstance.getScopeId();
            if (!idmssoConst.BPM_TASK_SCOPEID.equals(strScopeId)) {
                String strTaskid = taskInstance.getId();
                String strTarget = taskInstance.getTarget();
                if (!"admin".equals(strTarget)) {
                    JSONObject joTaskData = new JSONObject();
                    String strMkSql = "SELECT MODELNAME FROM BO_EU_CWZT_MODELDIC WHERE CWZT_LCID='" + taskInstance.getProcessDefId() + "'";
                    String strMkNm = DBSql.getString(strMkSql);
                    if (StringUtils.isEmpty(strMkNm)) {
                        strMkNm = "其他业务";
                    }
                    joTaskData.put("appName", "财务中台"); // 待办来源
                    joTaskData.put("modelName", strMkNm); // 模块名
                    joTaskData.put("modelId", strTaskid); // 待办唯一标识
                    joTaskData.put("optType", "1"); // 操作类型(1:表示设待办为已办操作、2:表示设置目标待办所属人为已办操作)
                    System.out.println("TASK_DELETE11111------>" + joTaskData.toJSONString());
                    try {
                        String strRtnData = idmssoUtil.setTodoDoneForOA(joTaskData.toString());
                        System.out.println("TASK_DELETE22222------>" + strRtnData);
                        if (!"2".equals(strRtnData)) {
                            throw new BPMNError("cwztProcessJk03", "OA设为已办接口调用失败！");
                        }
                    } catch (IOException e) {
                        throw new RuntimeException(e);
                    }
                }
            }
        } else if ("TASK_COMPLETE".equals(eventName)) {
            String strScopeId = taskInstance.getScopeId();
            if (!idmssoConst.BPM_TASK_SCOPEID.equals(strScopeId)) {
                String strTaskid = taskInstance.getId();
                String strTarget = taskInstance.getTarget();
//                String strChkSql = " SELECT COUNT(ID) AS CHKCNT FROM WFC_TASK WHERE ID='" + strTaskid + "'";
//                int iChkCnt = DBSql.getInt(strChkSql, "CHKCNT");
//                System.out.println("待办集成iChkCnt------>" + iChkCnt);
                if (!"admin".equals(strTarget)) {
                    JSONObject joTaskData = new JSONObject();
                    String strMkSql = "SELECT MODELNAME FROM BO_EU_CWZT_MODELDIC WHERE CWZT_LCID='" + taskInstance.getProcessDefId() + "'";
                    String strMkNm = DBSql.getString(strMkSql);
                    if (StringUtils.isEmpty(strMkNm)) {
                        strMkNm = "其他业务";
                    }
                    joTaskData.put("appName", "财务中台"); // 待办来源
                    joTaskData.put("modelName", strMkNm); // 模块名
                    joTaskData.put("modelId", strTaskid); // 待办唯一标识
                    joTaskData.put("optType", "1"); // 操作类型(1:表示设待办为已办操作、2:表示设置目标待办所属人为已办操作)
                    System.out.println("TASK_COMPLETE11111------>" + joTaskData.toJSONString());
                    try {
                        String strRtnData = idmssoUtil.setTodoDoneForOA(joTaskData.toString());
                        System.out.println("TASK_COMPLETE11111------>" + strRtnData);
                        if (!"2".equals(strRtnData)) {
                            throw new BPMNError("cwztProcessJk04", "OA设为已办接口调用失败！");

                        }
                    } catch (IOException e) {
                        throw new RuntimeException(e);
                    }
                }
            }
        }else if ("TASK_READ".equals(eventName)) {
            String strScopeId = taskInstance.getScopeId();
            if (!idmssoConst.BPM_TASK_SCOPEID.equals(strScopeId)) {
                String strBindid = taskInstance.getProcessInstId();
                if("4963e8ef-4c34-4747-97f7-f3b6d4cf0d92".equals(strBindid) || "08204450-4309-4aec-995e-a7f34cf12b49".equals(strBindid) || "b4c9c67a-027d-46be-9e18-c0f31045f443".equals(strBindid) || "f16123b1-c82d-42ab-806f-31bbf733c2cc".equals(strBindid)){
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
                        if (StringUtils.isEmpty(strMkNm)) {
                            strMkNm = "其他业务";
                        }
                        mpTaskData.put("appName", "财务中台"); // 待办来源
                        mpTaskData.put("modelName", strMkNm); // 模块名
                        mpTaskData.put("modelId", strTaskid); // 待办唯一标识
                        mpTaskData.put("subject", taskInstance.getTitle()); // 标题
                        mpTaskData.put("link", strPcToDoUrl); // link
                        mpTaskData.put("mobileLink", strYdToDoUrl); // 移动端链接
                        mpTaskData.put("padLink", strPcToDoUrl); // pad 端链接
                        if(taskInstance.getState()==9 || taskInstance.getState()==2) {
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
                        joCreator.put("LoginName", processExecutionContext.getProcessInstance().getCreateUser());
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

            }
        }
    }
}
