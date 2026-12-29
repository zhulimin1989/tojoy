package com.awspaas.user.apps.tianjiu.base.webservice;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.ProcessInstance;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.TaskInstance;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.server.SSOUtil;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.server.bind.annotation.Controller;
import com.actionsoft.bpms.server.bind.annotation.HandlerType;
import com.actionsoft.bpms.server.bind.annotation.Mapping;
import com.actionsoft.bpms.server.bind.annotation.Param;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.sdk.local.SDK;
import com.actionsoft.sdk.local.api.LogAPI;
import com.awspaas.user.apps.tianjiu.base.po.refundAppData;
import com.awspaas.user.apps.tianjiu.base.util.syncXmToClptUtil;
import com.awspaas.user.apps.tianjiu.base.util.tianjiuBaseConst;
import com.awspaas.user.apps.tianjiu.base.util.tianjiuBaseUtil;

import net.sf.json.JSONArray;
import net.sf.json.JSONObject;
import net.sf.json.JsonConfig;
import net.sf.json.util.CycleDetectionStrategy;
import okhttp3.*;

import java.math.BigDecimal;
import java.text.SimpleDateFormat;
import java.util.*;
import java.util.concurrent.TimeUnit;

@Controller(type = HandlerType.OPENAPI, apiName = "GlyApiForHttp", desc = "业财中台数据接口API")
public class GlyHttpApiDeclare {
    private static final int IN_CHUNK_SIZE = 500;

    private static void appendInClause(StringBuilder sql, List<Object> params, String column, Collection<String> values) {
        List<String> list = new ArrayList<String>(values);
        if (list.isEmpty()) {
            return;
        }
        sql.append(" AND (");
        for (int start = 0; start < list.size(); start += IN_CHUNK_SIZE) {
            if (start > 0) {
                sql.append(" OR ");
            }
            int end = Math.min(list.size(), start + IN_CHUNK_SIZE);
            sql.append(column).append(" IN (");
            for (int i = start; i < end; i++) {
                if (i > start) {
                    sql.append(",");
                }
                sql.append("?");
                params.add(list.get(i));
            }
            sql.append(")");
        }
        sql.append(") ");
    }

    private static void appendDualInClause(StringBuilder sql, List<Object> params, String column1, String column2,
                                           Collection<String> values) {
        List<String> list = new ArrayList<String>(values);
        if (list.isEmpty()) {
            return;
        }
        sql.append(" AND (");
        for (int start = 0; start < list.size(); start += IN_CHUNK_SIZE) {
            if (start > 0) {
                sql.append(" OR ");
            }
            int end = Math.min(list.size(), start + IN_CHUNK_SIZE);
            sql.append("(").append(column1).append(" IN (");
            for (int i = start; i < end; i++) {
                if (i > start) {
                    sql.append(",");
                }
                sql.append("?");
                params.add(list.get(i));
            }
            sql.append(") OR ").append(column2).append(" IN (");
            for (int i = start; i < end; i++) {
                if (i > start) {
                    sql.append(",");
                }
                sql.append("?");
                params.add(list.get(i));
            }
            sql.append("))");
        }
        sql.append(") ");
    }

    private static String escapeLike(String value) {
        if (value == null) {
            return "";
        }
        return value.replace("\\", "\\\\").replace("%", "\\%").replace("_", "\\_");
    }

    /**
     * 获取平台认证用的会话ID
     *
     * @param account
     * @param ip
     * @return
     * @author 张志东
     */
    @Mapping(value = "GlyApiForHttp.getSsoSid")
    public String getSsoSid(@Param(value = "account", required = true, desc = "经办人账号") String account,
                            @Param(value = "ip", required = true, desc = "ip地址") String ip,
                            @Param(value = "deviceType", required = false, desc = "终端类型") String deviceType) {
        SSOUtil ssoUtil = new SSOUtil();
        String sid = "";
        // 生成SID
        if ("mobile".equals(deviceType)) {
            sid = ssoUtil.registerClientSessionNoPassword(account, "cn", ip, "mobile");
        } else {
            sid = ssoUtil.registerClientSessionNoPassword(account, "cn", ip, "pc");
        }

        return sid;
    }

    /**
     * 员工银行信息同步
     *
     * @param empAcctData
     * @return
     * @author 张志东
     */
    @Mapping(value = "GlyApiForHttp.syncEmpAcct")
    public String syncEmpAcct(
            @Param(value = "empAcctData", required = true, desc = "{\"empnm\": \"员工\",\"empzh\": \"员工账户\",\"empcarid\": \"员工身份证\",\"empacctno\": \"银行账号\",\"closed\": \"是否被注销\"}") String empAcctData) {
        JSONObject rtnJsonObj = new JSONObject();
        try {
            JSONObject jsoAcct = JSONObject.fromObject(empAcctData);
            String strSelSql = "select ID from BO_TJ_EMPACCT where EMPCARID='" + jsoAcct.get("empcarid")
                    + "' and EMPACCTNO='" + jsoAcct.get("empacctno") + "'";
            BO acctBo = new BO();
            acctBo.set("EMPNM", jsoAcct.get("empnm"));
            acctBo.set("EMPZH", jsoAcct.get("empzh"));
            acctBo.set("EMPCARID", jsoAcct.get("empcarid"));
            acctBo.set("EMPACCTNO", jsoAcct.get("empacctno"));
            String strId = DBSql.getString(strSelSql);
            if (UtilString.isNotEmpty(strId)) {
                acctBo.set("ID", strId);
                acctBo.set("CLOSED", jsoAcct.get("closed"));
                SDK.getBOAPI().update("BO_TJ_EMPACCT", acctBo);
            } else {
                acctBo.set("CLOSED", 0);
                SDK.getBOAPI().createDataBO("BO_TJ_EMPACCT", acctBo, null);
            }
            rtnJsonObj.put("code", "0");
            rtnJsonObj.put("message", "员工银行信息同步成功");
        } catch (Exception ex) {
            rtnJsonObj.put("code", "1");
            rtnJsonObj.put("message", ex);
        }
        return rtnJsonObj.toString();
    }

    /**
     * NCC同步签字结算状态
     *
     * @param djbh
     * @param pmtStCode
     * @param pmtStMsg
     * @return
     * @author 张志东
     */
    @Mapping(value = "GlyApiForHttp.syncNccPmtSt")
    public String syncNccPmtSt(
            @Param(value = "nccpmtst", required = true, desc = "{\"djbh\":\"\",\"pmtstcode\":\"\",\"zfrq\":\"\",\"pmtstmsg\":\"\"}") String nccpmtst) {
        JSONObject rtnJsonObj = new JSONObject();
        String dedupKey = nccpmtst;
        try {
            if (UtilString.isNotEmpty(nccpmtst)) {
                JSONObject jsoTmp = JSONObject.fromObject(nccpmtst);
                String tmpDjbh = jsoTmp.get("djbh") == null ? "" : jsoTmp.getString("djbh");
                String tmpCode = jsoTmp.get("pmtstcode") == null ? "" : jsoTmp.getString("pmtstcode");
                String tmpZfrq = jsoTmp.get("zfrq") == null ? "" : jsoTmp.getString("zfrq");
                dedupKey = tmpDjbh + "|" + tmpCode + "|" + tmpZfrq;
            }
        } catch (Exception ignore) {
            // 解析失败时交由异步任务记录日志
        }
        final String nccData = nccpmtst;
        boolean accepted = AsyncExecutor.submit("syncNccPmtSt:" + dedupKey, new Runnable() {
            @Override
            public void run() {
                try {
                    triggerSyncNccPmtSt(nccData);
                } catch (Exception e) {
                    LogAPI.getLogger(GlyHttpApiDeclare.class).error("NCC同步银企直连状态异步任务异常", e);
                }
            }
        });
        if (!accepted) {
            rtnJsonObj.put("code", "1");
            rtnJsonObj.put("message", "NCC同步银企直连状态处理队列繁忙,请稍后重试");
            return rtnJsonObj.toString();
        }
        rtnJsonObj.put("code", "0");
        rtnJsonObj.put("message", "NCC同步银企直连状态同步成功");
        return rtnJsonObj.toString();
    }

    public void triggerSyncNccPmtSt(String nccpmtst) {
        try {
            JsonConfig jsonConfig = new JsonConfig();
            jsonConfig.setExcludes(new String[]{"zfrq"});
            jsonConfig.setIgnoreDefaultExcludes(false);
            jsonConfig.setCycleDetectionStrategy(CycleDetectionStrategy.LENIENT);
            JSONObject jsoPmtSt = JSONObject.fromObject(nccpmtst);
            if (UtilString.isEmpty(jsoPmtSt.get("djbh")) || UtilString.isEmpty(jsoPmtSt.get("pmtstcode"))) {
                LogAPI.getLogger(this.getClass()).warn("syncNccPmtSt输入的单据编号或状态为空,忽略处理");
                return;
            }
            String strCode = jsoPmtSt.getString("pmtstcode");
            String strDjbh = jsoPmtSt.getString("djbh");
            String strZfrq = "";
            if ("0".equals(strCode)) {
                strZfrq = jsoPmtSt.get("zfrq") == null ? "" : jsoPmtSt.getString("zfrq");
            }
            if (UtilString.isNotEmpty(strZfrq)) {
                String strZfDataSql = "SELECT PROCESSDEFID,ID,PROCESSINSTID,CREATEUSER,ACTIVITYDEFID FROM ( "
                        + " SELECT M.PROCESSDEFID,T.ID,T.PROCESSINSTID,M.CREATEUSER,T.ACTIVITYDEFID FROM BO_TJ_YC_FKBX_M M,WFC_TASK T WHERE M.BINDID=T.PROCESSINSTID AND T.CONTROLSTATE='active' AND T.TASKSTATE='1' AND DJBH=? "
                        + " UNION ALL"
                        + " SELECT M.PROCESSDEFID,T.ID,T.PROCESSINSTID,M.CREATEUSER,T.ACTIVITYDEFID FROM BO_EU_APMGT_DGM M,WFC_TASK T WHERE M.BINDID=T.PROCESSINSTID AND T.CONTROLSTATE='active' AND T.TASKSTATE='1' AND DOCUMENT_NUMBER=? "
                        + " UNION ALL "
                        + " SELECT M.PROCESSDEFID,T.ID,T.PROCESSINSTID,M.CREATEUSER,T.ACTIVITYDEFID FROM BO_EU_APMGT_YGM M,WFC_TASK T WHERE M.BINDID=T.PROCESSINSTID AND T.CONTROLSTATE='active' AND T.TASKSTATE='1' AND DOCUMENT_NUMBER=?)";
                List<RowMap> lsZfData = DBSql.getMaps(strZfDataSql, new Object[]{strDjbh, strDjbh, strDjbh});
                if (lsZfData != null && lsZfData.size() > 0) {
                    for (RowMap rmZfData : lsZfData) {
                        String strDefId = rmZfData.getString("PROCESSDEFID");
                        String strBindId = rmZfData.getString("PROCESSINSTID");
                        String strTaskId = rmZfData.getString("ID");
                        String strActivitydefId = rmZfData.getString("ACTIVITYDEFID");
                        if ("obj_fd6a8933299e4d4481e7dbd75ed0dadc".equals(strDefId) || "obj_6078c19f550143a19e936e40ca95f464".equals(strDefId)
                                || "obj_e01618d9927f4978a5d03501f43ab0fa".equals(strDefId)
                                || "obj_96282a6b77f04fb79ad725dd04f43b3a".equals(strDefId)) {
                            DBSql.update("update BO_TJ_YC_FKBX_M set ZFRQ=TO_DATE(?, 'yyyy-mm-dd') where DJBH=?",
                                    new Object[]{strZfrq, strDjbh});
                            SDK.getTaskAPI().completeTaskAll(strBindId, strActivitydefId, null, "admin");
                        } else if (("obj_e51d4f13cde74312abada482104e0c27".equals(strDefId)) || ("obj_865d8b46b8ac483c9c4d7020db7d8e86".equals(strDefId)) || ("obj_38af3ac728c4486a984d1f07b21f7be9".equals(strDefId))) {
                            DBSql.update("update BO_EU_APMGT_DGM set PAYMENT_DATE=TO_DATE(?, 'yyyy-mm-dd') where DOCUMENT_NUMBER=?",
                                    new Object[]{strZfrq, strDjbh});
                            SDK.getTaskAPI().completeTaskAll(strBindId, strActivitydefId, null, "admin");
                        } else if (("obj_3a0c7996be6d4a578c143116beaa14df".equals(strDefId)) || ("obj_b22e5061f70545098c7c47a6adccee38".equals(strDefId)) || ("obj_340259ded6614f5599bdd153b61ec11d".equals(strDefId))) {
                            DBSql.update("update BO_EU_APMGT_YGM set PAYMENT_DATE=TO_DATE(?, 'yyyy-mm-dd') where DOCUMENT_NUMBER=?",
                                    new Object[]{strZfrq, strDjbh});
                            SDK.getTaskAPI().completeTaskAll(strBindId, strActivitydefId, null, "admin");
                        } else {
                            LogAPI.getLogger(this.getClass()).warn("未匹配的流程定义Id:" + strDefId + ", taskId=" + strTaskId);
                            break;
                        }
                    }
                }
            } else {
                if ("0".equals(strCode)) {
                    String strZfDataSql = "SELECT PROCESSDEFID FROM ( "
                            + " SELECT PROCESSDEFID FROM BO_TJ_YC_FKBX_M WHERE DJBH=? "
                            + " UNION ALL "
                            + " SELECT PROCESSDEFID FROM BO_EU_APMGT_DGM WHERE DOCUMENT_NUMBER=? "
                            + " UNION ALL "
                            + " SELECT PROCESSDEFID FROM BO_EU_APMGT_YGM WHERE DOCUMENT_NUMBER=?) ";
                    List<RowMap> lsZfData = DBSql.getMaps(strZfDataSql, new Object[]{strDjbh, strDjbh, strDjbh});
                    if (lsZfData != null) {
                        for (RowMap rmZfData : lsZfData) {
                            String strDefId = rmZfData.getString("PROCESSDEFID");
                            if ("obj_fd6a8933299e4d4481e7dbd75ed0dadc".equals(strDefId) || "obj_6078c19f550143a19e936e40ca95f464".equals(strDefId)
                                    || "obj_e01618d9927f4978a5d03501f43ab0fa".equals(strDefId)
                                    || "obj_96282a6b77f04fb79ad725dd04f43b3a".equals(strDefId)
                                    || "obj_d158d5e8d2b74ff78709d0eebbda4cf8".equals(strDefId)) {
                                DBSql.update("update BO_TJ_YC_FKBX_M set ZFRQ='' where DJBH=?", new Object[]{strDjbh});
                            } else if (("obj_e51d4f13cde74312abada482104e0c27".equals(strDefId)) || ("obj_865d8b46b8ac483c9c4d7020db7d8e86".equals(strDefId)) || ("obj_38af3ac728c4486a984d1f07b21f7be9".equals(strDefId))) {
                                DBSql.update("update BO_EU_APMGT_DGM set PAYMENT_DATE='' where DOCUMENT_NUMBER=?", new Object[]{strDjbh});
                            } else if (("obj_3a0c7996be6d4a578c143116beaa14df".equals(strDefId)) || ("obj_b22e5061f70545098c7c47a6adccee38".equals(strDefId)) || ("obj_340259ded6614f5599bdd153b61ec11d".equals(strDefId))) {
                                DBSql.update("update BO_EU_APMGT_YGM set PAYMENT_DATE='' where DOCUMENT_NUMBER=?", new Object[]{strDjbh});
                            } else {
                                LogAPI.getLogger(this.getClass()).warn("未匹配的流程定义Id:" + strDefId);
                                break;
                            }
                        }
                    }
                } else {
                    String strZfDataSql = "SELECT PROCESSDEFID,ID,PROCESSINSTID,CREATEUSER,ACTIVITYDEFID FROM ( "
                            + " SELECT M.PROCESSDEFID,T.ID,T.PROCESSINSTID,M.CREATEUSER,T.ACTIVITYDEFID FROM BO_TJ_YC_FKBX_M M,WFC_TASK T WHERE M.BINDID=T.PROCESSINSTID AND T.CONTROLSTATE='active' AND T.TASKSTATE='1' AND DJBH=? "
                            + " UNION ALL"
                            + " SELECT M.PROCESSDEFID,T.ID,T.PROCESSINSTID,M.CREATEUSER,T.ACTIVITYDEFID FROM BO_EU_APMGT_DGM M,WFC_TASK T WHERE M.BINDID=T.PROCESSINSTID AND T.CONTROLSTATE='active' AND T.TASKSTATE='1' AND DOCUMENT_NUMBER=? "
                            + " UNION ALL "
                            + " SELECT M.PROCESSDEFID,T.ID,T.PROCESSINSTID,M.CREATEUSER,T.ACTIVITYDEFID FROM BO_EU_APMGT_YGM M,WFC_TASK T WHERE M.BINDID=T.PROCESSINSTID AND T.CONTROLSTATE='active' AND T.TASKSTATE='1' AND DOCUMENT_NUMBER=?)";
                    List<RowMap> lsZfData = DBSql.getMaps(strZfDataSql, new Object[]{strDjbh, strDjbh, strDjbh});
                    if (lsZfData != null) {
                        for (RowMap rmZfData : lsZfData) {
                            String strDefId = rmZfData.getString("PROCESSDEFID");
                            String strTaskId = rmZfData.getString("ID");
                            String strCreateUser = rmZfData.getString("CREATEUSER");
                            if ("obj_fd6a8933299e4d4481e7dbd75ed0dadc".equals(strDefId)) {
                                SDK.getTaskAPI().jumpActivity(strTaskId, strCreateUser, "obj_ca0dcb6e71a00001da59e8713ec86620");
                            } else if ("obj_6078c19f550143a19e936e40ca95f464".equals(strDefId)) {
                                SDK.getTaskAPI().jumpActivity(strTaskId, strCreateUser, "obj_2cefaf2630be4224b418320665ddc56b");
                            } else if ("obj_e01618d9927f4978a5d03501f43ab0fa".equals(strDefId)) {
                                SDK.getTaskAPI().jumpActivity(strTaskId, strCreateUser, "obj_ca0decc9a4f00001e9853d6016301279");
                            } else if ("obj_96282a6b77f04fb79ad725dd04f43b3a".equals(strDefId)) {
                                SDK.getTaskAPI().jumpActivity(strTaskId, strCreateUser, "obj_ca2eb0aefbf000018eba9cbe1e651cb0");
                            } else if ("obj_e51d4f13cde74312abada482104e0c27".equals(strDefId)) {
                                SDK.getTaskAPI().jumpActivity(strTaskId, strCreateUser, "obj_ddc65640425b468e98757429c1a312da");
                            } else if ("obj_865d8b46b8ac483c9c4d7020db7d8e86".equals(strDefId)) {
                                SDK.getTaskAPI().jumpActivity(strTaskId, strCreateUser, "obj_462ac4d64d5a4696ade03d440e5d51f0");
                            } else if ("obj_38af3ac728c4486a984d1f07b21f7be9".equals(strDefId)) {
                                SDK.getTaskAPI().jumpActivity(strTaskId, strCreateUser, "obj_ce9a223aa5fb493ba02a4f1b94cdcb88");
                            } else if ("obj_3a0c7996be6d4a578c143116beaa14df".equals(strDefId)) {
                                SDK.getTaskAPI().jumpActivity(strTaskId, strCreateUser, "obj_a36aaf8216a64472a21c55893228e496");
                            } else if ("obj_b22e5061f70545098c7c47a6adccee38".equals(strDefId)) {
                                SDK.getTaskAPI().jumpActivity(strTaskId, strCreateUser, "obj_9c53ee63372c4f9c80b8b2cc679af620");
                            } else if ("obj_340259ded6614f5599bdd153b61ec11d".equals(strDefId)) {
                                SDK.getTaskAPI().jumpActivity(strTaskId, strCreateUser, "obj_818d0648c9254d6589f42b0a2a932cc9");
                            } else {
                                LogAPI.getLogger(this.getClass()).warn("未匹配的流程定义Id:" + strDefId + ", taskId=" + strTaskId);
                                break;
                            }
                        }
                    }
                }
            }
        } catch (Exception ex) {
            LogAPI.getLogger(this.getClass()).error("NCC同步银企直连状态处理异常", ex);
        }
    }

    /**
     * 创建或作废退款申请流程
     *
     * @param account               经办人账号
     * @param operationType         操作类型(1:创建流程,2:作废流程)
     * @param businessStage         退款流程阶段(1:第一阶段,2:第二阶段)
     * @param processInstId         退款流程实例
     * @param refundApplicationData 退款申请数据
     * @return
     */
    @Mapping(value = "GlyApiForHttp.executeRefundApplication")
    public String executeRefundApplication(@Param(value = "account", required = true, desc = "经办人账号") String
                                                   account,
                                           @Param(value = "operationType", desc = "操作类型", required = true) String operationType,
                                           @Param(value = "businessStage", desc = "退款流程阶段", required = true) String businessStage,
                                           @Param(value = "processInstId", desc = "退款流程实例", required = false) String processInstId,
                                           @Param(value = "refundApplicationData", desc = "退款申请数据", required = false) String
                                                   refundApplicationData) {
//		System.out.println("经办人账号" + account);
//		System.out.println("操作类型" + operationType);
//		System.out.println("退款流程阶段" + businessStage);
//		System.out.println("退款流程实例" + processInstId);
//		System.out.println("退款申请数据" + refundApplicationData);
        JSONObject rtnJsonObj = new JSONObject();
        String instId = "";
        String strTaskInstId = "";
        try {
            UserContext uc = UserContext.fromUID(account);
            if ("1".equals(operationType)) {
                String strUserNm = uc.getUserName();
                String strTitle = "";

                String strProcessdefid = ""; // 退款流程类型
                JSONObject refundJsonObj = JSONObject.fromObject(refundApplicationData);

                refundAppData radObj = (refundAppData) JSONObject.toBean(refundJsonObj, refundAppData.class);
                String strProcessType = radObj.getRefundProcess();
                if (UtilString.isEmpty(businessStage) || UtilString.isEmpty(radObj.getRefundAmount())
//						|| UtilString.isEmpty(radObj.getDueCompanyId())
                ) {
                    rtnJsonObj.put("processInstId", "");
                    rtnJsonObj.put("issuccess", "false");
//					rtnJsonObj.put("msg", "入参退款流程、退款金额、到账单位ID有为空字段，请确认！");
                    rtnJsonObj.put("msg", "入参退款流程、退款金额有为空字段，请确认！");
                    return rtnJsonObj.toString();
                }
//				// 根据退款流程阶段，判断发起哪个流程
//				if ("1".equals(businessStage)) {
//					strProcessdefid = "obj_12a3a78faa33441c8dff6edfa9bbc906";
//					strTitle = "【退款】【" + strProcessType + "-" + refundJsonObj.get("applicationNo") + "】" + strUserNm
//							+ "发起的销售方审批流程";
//				} else {
//					strProcessdefid = "obj_9e1ff0199e164af495af04bbdd93b898";
//					strTitle = "【退款】【" + strProcessType + "-" + refundJsonObj.get("applicationNo") + "】" + strUserNm
//							+ "发起的产品线审批流程";
//				}
                // 无审批，发起后流程直接结束
                strProcessdefid = "obj_805953f6ec9d4148b6546c6d7cfb27ae";
                strTitle = "【退款】【" + strProcessType + "-" + radObj.getApplicationNo() + "】" + strUserNm + "发起的无审批退款流程";
                // System.out.println("流程标题" + strTitle);
                // 发起退款申请流程
                ProcessInstance processInst = SDK.getProcessAPI().createProcessInstance(strProcessdefid, account,
                        strTitle);
                TaskInstance taskInst = (TaskInstance) SDK.getProcessAPI().start(processInst).fetchActiveTasks().get(0);
                instId = processInst.getId();
                strTaskInstId = taskInst.getId();
                SDK.getProcessAPI().setTrash(instId, false);
                SDK.getTaskAPI().setTrash(strTaskInstId, false);

                SDK.getProcessAPI().setVariable(instId, "refundDefid", strProcessdefid); // 退款流程定义ID
                SDK.getProcessAPI().setVariable(instId, "refundBindid", instId); // 退款流程实例ID
                SDK.getProcessAPI().setVariable(instId, "refundProcess", strProcessType); // 退款流程
                SDK.getProcessAPI().setVariable(instId, "refundNo", radObj.getApplicationNo()); // 退款编号
                SDK.getProcessAPI().setVariable(instId, "refundAmount", radObj.getRefundAmount()); // 退款金额
                // SDK.getProcessAPI().setVariable(instId, "dueCompanyId",
                // radObj.getDueCompanyId()); // 退款法人单位PK
                SDK.getProcessAPI().setVariable(instId, "applicantId", account); // 申请人ID
                // SDK.getProcessAPI().setVariable(instId, "assoManagerAccountNo",
                // radObj.getAssociateManagerAccountNo()); // 联营经理账号
                // SDK.getProcessAPI().setVariable(instId, "RefundProcessType", strProcessType);

                // 创建退款申请数据BO表
                BO refundBo = new BO();
                if (UtilString.isNotEmpty(radObj.getApplicationNo())) {
                    refundBo.set("APPLICATION_NO", radObj.getApplicationNo()); // 退款申请编号
                } else {
                    refundBo.set("APPLICATION_NO", ""); // 退款申请编号
                }
                if (UtilString.isNotEmpty(radObj.getApplicant())) {
                    refundBo.set("APPLICANT", radObj.getApplicant()); // 申请人
                } else {
                    refundBo.set("APPLICANT", ""); // 申请人
                }
                refundBo.set("APPLICANT_ID", account); // 申请人账号
                if (UtilString.isNotEmpty(radObj.getTeam())) {
                    refundBo.set("TEAM", radObj.getTeam()); // 所属团队
                } else {
                    refundBo.set("TEAM", ""); // 所属团队
                }
                if (UtilString.isNotEmpty(radObj.getCustomerId())) {
                    refundBo.set("CUSTOMER_ID", radObj.getCustomerId()); // 客户ID
                } else {
                    refundBo.set("CUSTOMER_ID", ""); // 客户ID
                }
                if (UtilString.isNotEmpty(radObj.getCustomerName())) {
                    refundBo.set("CUSTOMER_NAME", radObj.getCustomerName()); // 客户姓名
                } else {
                    refundBo.set("CUSTOMER_NAME", ""); // 客户姓名
                }
                if (UtilString.isNotEmpty(radObj.getProjectName())) {
                    refundBo.set("PROJECT_NAME", radObj.getProjectName()); // 项目名称
                } else {
                    refundBo.set("PROJECT_NAME", ""); // 项目名称
                }
                if (UtilString.isNotEmpty(radObj.getQuotaNo())) {
                    refundBo.set("QUOTA_NO", radObj.getQuotaNo()); // 对款编号
                } else {
                    refundBo.set("QUOTA_NO", ""); // 对款编号
                }
                if (UtilString.isNotEmpty(radObj.getDueDate())) {
                    refundBo.set("DUE_DATE", radObj.getDueDate()); // 到账时间
                } else {
                    refundBo.set("DUE_DATE", ""); // 到账时间
                }
                if (UtilString.isNotEmpty(radObj.getDueCompany())) {
                    refundBo.set("DUE_COMPANY", radObj.getDueCompany()); // 到账单位
                } else {
                    refundBo.set("DUE_COMPANY", ""); // 到账单位
                }
                if (UtilString.isNotEmpty(radObj.getDueCompanyId())) {
                    refundBo.set("DUE_COMPANY_ID", radObj.getDueCompanyId()); // 到账单位ID
                    refundBo.set("DUE_COMPANY_ID", radObj.getDueCompanyId()); // 到账单位ID
                } else {
                    refundBo.set("DUE_COMPANY_ID", ""); // 到账单位ID
                }
                if (UtilString.isNotEmpty(radObj.getCoolingOffPeriodDate())) {
                    refundBo.set("COOLING_OFF_PERIOD_DATE", radObj.getCoolingOffPeriodDate()); // 冷静期结束日期
                } else {
                    refundBo.set("COOLING_OFF_PERIOD_DATE", ""); // 冷静期结束日期
                }
                if (UtilString.isNotEmpty(radObj.getDueType())) {
                    refundBo.set("DUE_TYPE", radObj.getDueType()); // 到款类别
                } else {
                    refundBo.set("DUE_TYPE", ""); // 到款类别
                }
                if (UtilString.isNotEmpty(radObj.getFundNature())) {
                    refundBo.set("FUND_NATURE", radObj.getFundNature()); // 款项性质
                } else {
                    refundBo.set("FUND_NATURE", ""); // 款项性质
                }
                if (UtilString.isNotEmpty(radObj.getRemitterName())) {
                    refundBo.set("REMITTER_NAME", radObj.getRemitterName()); // 汇款人名称
                } else {
                    refundBo.set("REMITTER_NAME", ""); // 汇款人名称
                }
                if (UtilString.isNotEmpty(radObj.getRemitterAccountNo())) {
                    refundBo.set("REMITTER_ACCOUNT_NO", radObj.getRemitterAccountNo()); // 汇款人账号
                } else {
                    refundBo.set("REMITTER_ACCOUNT_NO", ""); // 汇款人账号
                }
                if (UtilString.isNotEmpty(radObj.getRemittanceType())) {
                    refundBo.set("REMITTANCE_TYPE", radObj.getRemittanceType()); // 汇款方式
                } else {
                    refundBo.set("REMITTANCE_TYPE", ""); // 汇款方式
                }
                if (UtilString.isNotEmpty(radObj.getDueAmount())) {
                    refundBo.set("DUE_AMOUNT", radObj.getDueAmount()); // 到账金额
                } else {
                    refundBo.set("DUE_AMOUNT", ""); // 到账金额
                }
                if (UtilString.isNotEmpty(radObj.getInvoiceDate())) {
                    refundBo.set("INVOICE_DATE", radObj.getInvoiceDate()); // 发票开具时间
                } else {
                    refundBo.set("INVOICE_DATE", ""); // 发票开具时间
                }
                if (UtilString.isNotEmpty(radObj.getRefundAmount())) {
                    refundBo.set("REFUND_AMOUNT", radObj.getRefundAmount()); // 退款金额
                } else {
                    refundBo.set("REFUND_AMOUNT", ""); // 退款金额
                }
                if (UtilString.isNotEmpty(radObj.getRefundType())) {
                    refundBo.set("REFUND_TYPE", radObj.getRefundType()); // 退款方式
                } else {
                    refundBo.set("REFUND_TYPE", ""); // 退款方式
                }
                if (UtilString.isNotEmpty(radObj.getRefundReason())) {
                    refundBo.set("REFUND_REASON", radObj.getRefundReason()); // 退款原因
                } else {
                    refundBo.set("REFUND_REASON", ""); // 退款原因
                }
                if (UtilString.isNotEmpty(radObj.getAccountName())) {
                    refundBo.set("ACCOUNT_NAME", radObj.getAccountName()); // 户名
                } else {
                    refundBo.set("ACCOUNT_NAME", ""); // 户名
                }
                if (UtilString.isNotEmpty(radObj.getAccountNo())) {
                    refundBo.set("ACCOUNT_NO", radObj.getAccountNo()); // 账号
                } else {
                    refundBo.set("ACCOUNT_NO", ""); // 账号
                }
                if (UtilString.isNotEmpty(radObj.getOpeningBank())) {
                    refundBo.set("OPENING_BANK", radObj.getOpeningBank()); // 开户银行
                } else {
                    refundBo.set("OPENING_BANK", ""); // 开户银行
                }
                if (UtilString.isNotEmpty(radObj.getSubbranch())) {
                    refundBo.set("SUBBRANCH", radObj.getSubbranch()); // 开户支行
                } else {
                    refundBo.set("SUBBRANCH", ""); // 开户支行
                }
                if (UtilString.isNotEmpty(strProcessType)) {
                    refundBo.set("REFUND_PROCESS", strProcessType); // 退款流程
                } else {
                    refundBo.set("REFUND_PROCESS", ""); // 退款流程
                }
                if (UtilString.isNotEmpty(radObj.getRfdPmtVoName())) {
                    refundBo.set("RFD_PMT_VO_NAME", radObj.getRfdPmtVoName()); // 退款付款凭证
                } else {
                    refundBo.set("RFD_PMT_VO_NAME", ""); // 退款付款凭证
                }
                if (UtilString.isNotEmpty(radObj.getRfdPmtVoPath())) {
                    refundBo.set("RFD_PMT_VO_PATH", radObj.getRfdPmtVoPath()); // 退款付款凭证URL
                } else {
                    refundBo.set("RFD_PMT_VO_PATH", ""); // 退款付款凭证URL
                }
                if (UtilString.isNotEmpty(radObj.getPostscript())) {
                    refundBo.set("POSTSCRIPT", radObj.getPostscript()); // 附言
                } else {
                    refundBo.set("POSTSCRIPT", ""); // 附言
                }
                refundBo.set("LOOKUP_RFD_PMT_VO", "查看文件"); // 附言
                // System.out.println(refundBo);
                SDK.getBOAPI().create("BO_EU_REFUND_APPLICATION", refundBo, processInst, uc);
//				// 客户汇款凭证
//				List<remVoucher> lsRv = radObj.getRemittanceVoucher();
//				for (remVoucher rvData : lsRv) {
//					// 创建退款申请数据BO表
//					BO rvBo = new BO();
//					rvBo.set("PICTURE_NAME", rvData.getPictureName()); // 客户汇款凭证
//					rvBo.set("PICTURE_PATH", rvData.getPicturePath()); // 客户汇款凭证URL
//					rvBo.set("LOOKUP_ATTACHMENT", "查看附件"); // 客户汇款凭证URL
//					SDK.getBOAPI().create("BO_EU_REMITTANCE_VOUCHER", rvBo, processInst, uc);
//				}
//				// 终止协议附件
//				List<terAgreement> lsTa = radObj.getTerminationAgreement();
//				for (terAgreement taData : lsTa) {
//					// 创建退款申请数据BO表
//					BO taBo = new BO();
//					taBo.set("AGREEMENT_NAME", taData.getAgreementName()); // 终止协议
//					taBo.set("AGREEMENT_PATH", taData.getAgreementPath()); // 终止协议URL
//					taBo.set("LOOKUP_ATTACHMENT", "查看附件"); // 终止协议URL
//					SDK.getBOAPI().create("BO_EU_TERMINATION_AGREEMENT", taBo, processInst, uc);
//				}
            } else {
                ProcessInstance processInst = SDK.getProcessAPI().getInstanceById(processInstId);
                SDK.getProcessAPI().delete(processInst, uc);
                instId = processInstId;
            }

            rtnJsonObj.put("processInstId", instId);
            rtnJsonObj.put("issuccess", "true");
            rtnJsonObj.put("msg", "创建或作废退款申请流程处理正常！");
            if (UtilString.isNotEmpty(strTaskInstId)) {
                SDK.getTaskAPI().completeTask(strTaskInstId, "admin");
            }
        } catch (Exception ex) {
            // System.out.println("创建或作废退款申请流程" + ex);
            rtnJsonObj.put("processInstId", "");
            rtnJsonObj.put("issuccess", "false");
            rtnJsonObj.put("msg", ex.getMessage());
        }
        // System.out.println("创建或作废退款申请流程" + rtnJsonObj);
        return rtnJsonObj.toString();
    }

    /**
     * 退款审批单地址获取接口
     *
     * @param account       经办人账号
     * @param ip            ip地址
     * @param processInstId 退款流程实例
     * @return
     */
    @Mapping(value = "GlyApiForHttp.getRefundAppBillPath")
    public String getRefundAppBillPath(@Param(value = "account", required = true, desc = "经办人账号") String
                                               account,
                                       @Param(value = "ip", required = true, desc = "ip地址") String ip,
                                       @Param(value = "processInstId", required = true, desc = "退款流程实例") String processInstId) {
        JSONObject rtnJsonObj = new JSONObject();
        SSOUtil ssoUtil = new SSOUtil();
        try {
            // 生成SID
            String sid = ssoUtil.registerClientSessionNoPassword(account, "cn", ip, "pc");

            String strBillPath = tianjiuBaseConst.BPM_SSO_URL + sid + tianjiuBaseConst.REFUND_DW_FORM_URL
                    + processInstId + tianjiuBaseConst.HTTZ_DW_FORM_URL;
            rtnJsonObj.put("applyBillUrl", strBillPath);
            rtnJsonObj.put("issuccess", "true");
            rtnJsonObj.put("msg", "信息查询成功!");
        } catch (Exception ex) {
            rtnJsonObj.put("applyBillUrl", "");
            rtnJsonObj.put("issuccess", "false");
            rtnJsonObj.put("msg", ex.getMessage());
        }
        return rtnJsonObj.toString();
    }

    /**
     * CRM到款数据同步接口
     *
     * @param ywdkdata
     * @return
     * @author 张志东
     */
    @Mapping(value = "GlyApiForHttp.syncYwdkData")
    public String syncYwdkData(@Param(value = "ywdkdata", required = true, desc = "业务到款数据") String ywdkdata) {
        JSONObject rtnJsonObj = new JSONObject();
        System.out.println("CRM到款数据同步处理========开始");
        try {
            UserContext uc = UserContext.fromUID("admin");
            JSONObject jsoYwdkData = JSONObject.fromObject(ywdkdata);
            Object dataObj = jsoYwdkData.get("Data");
            if (dataObj == null) {
                rtnJsonObj.put("code", "0");
                rtnJsonObj.put("message", "业务到款数据不能为空");
                return rtnJsonObj.toString();
            }
            JSONArray jaYwdk = JSONArray.fromObject(dataObj);
            System.out.println(jaYwdk.toString());
            // 批次内按DKBH去重，后出现的记录覆盖先出现的记录
            LinkedHashMap<String, BO> boMap = new LinkedHashMap<String, BO>();
            int failedCount = 0;
            for (int i = 0; i < jaYwdk.size(); i++) {
                try {
                    JSONObject jsoYwdkLine = JSONObject.fromObject(jaYwdk.get(i));
                    BO boXmdksj = tianjiuBaseUtil.sycXmdkData(jsoYwdkLine);
                    if (boXmdksj == null) {
                        continue;
                    }
                    String dkbh = boXmdksj.getString("DKBH");
                    if (UtilString.isEmpty(dkbh)) {
                        LogAPI.getLogger(GlyHttpApiDeclare.class).warn("CRM到款数据同步跳过缺少DKBH的记录,index=" + i);
                        failedCount++;
                        continue;
                    }
                    boMap.put(dkbh.trim(), boXmdksj);
                } catch (Exception rowEx) {
                    failedCount++;
                    LogAPI.getLogger(GlyHttpApiDeclare.class).error("CRM到款数据同步第" + i + "条记录处理失败", rowEx);
                }
            }
            List<BO> lsDkjl = new ArrayList<BO>();
            if (!boMap.isEmpty()) {
                // 过滤数据库中已存在的DKBH，保证重复推送幂等
                Set<String> existingDkbh = new HashSet<String>();
                List<String> dkbhList = new ArrayList<String>(boMap.keySet());
                for (int start = 0; start < dkbhList.size(); start += IN_CHUNK_SIZE) {
                    int end = Math.min(dkbhList.size(), start + IN_CHUNK_SIZE);
                    List<String> chunk = dkbhList.subList(start, end);
                    StringBuilder sql = new StringBuilder("SELECT DKBH FROM BO_TJ_XMDKSJ WHERE 1=1");
                    List<Object> params = new ArrayList<Object>();
                    appendInClause(sql, params, "DKBH", chunk);
                    try {
                        List<RowMap> existRows = DBSql.getMaps(sql.toString(), params.toArray());
                        if (existRows != null) {
                            for (RowMap row : existRows) {
                                String exist = row.getString("DKBH");
                                if (UtilString.isNotEmpty(exist)) {
                                    existingDkbh.add(exist.trim());
                                }
                            }
                        }
                    } catch (Exception qEx) {
                        LogAPI.getLogger(GlyHttpApiDeclare.class).error("CRM到款数据同步查询已存在DKBH失败", qEx);
                    }
                }
                for (Map.Entry<String, BO> entry : boMap.entrySet()) {
                    if (!existingDkbh.contains(entry.getKey())) {
                        lsDkjl.add(entry.getValue());
                    }
                }
            }
            System.out.println("lsDkjl999========"+lsDkjl.size());
            if (lsDkjl.size() > 0) {
                // 项目到款数据创建
                SDK.getBOAPI().createDataBO("BO_TJ_XMDKSJ", lsDkjl, uc);
            }
            if (failedCount > 0) {
                rtnJsonObj.put("code", "0");
                rtnJsonObj.put("message", "业务到款数据同步部分记录处理失败,失败条数:" + failedCount);
            } else {
                rtnJsonObj.put("code", "1");
                rtnJsonObj.put("message", "业务到款数据同步成功!");
            }
        } catch (Exception ex) {
            rtnJsonObj.put("code", "0");
            rtnJsonObj.put("message", ex);
        }
        System.out.println("CRM到款数据同步处理========结束");
        return rtnJsonObj.toString();
    }

    /**
     * 合同编号及审批状态查询接口
     *
     * @param cxtj
     * @return
     * @author 张志东
     */
    @Mapping(value = "GlyApiForHttp.queryHtnoAndZt")
    public String queryHtnoAndZt(@Param(value = "cxtj", required = true, desc = "查询条件") String cxtj) {
        System.out.println("合同编号及审批状态查询接口========");
        JSONObject rtnJsonObj = new JSONObject();
        try {
            JSONObject jsoCxtjData = JSONObject.fromObject(cxtj);
            System.out.println("合同编号及审批状态查询接口jsoCxtjData========"+jsoCxtjData);
            LinkedHashSet<String> htnos = new LinkedHashSet<String>();
            Object htnosObj = jsoCxtjData.get("htnos");
            if (htnosObj != null) {
                JSONArray jaHtnos = jsoCxtjData.getJSONArray("htnos");
                if (jaHtnos != null) {
                    for (int i = 0; i < jaHtnos.size(); i++) {
                        Object item = jaHtnos.get(i);
                        String htno = "";
                        if (item instanceof JSONObject) {
                            JSONObject jsoHtnoData = (JSONObject) item;
                            if (jsoHtnoData.get("htno") != null) {
                                htno = jsoHtnoData.getString("htno");
                            }
                        } else if (item != null) {
                            htno = String.valueOf(item);
                        }
                        if (UtilString.isNotEmpty(htno) && UtilString.isNotEmpty(htno.trim())) {
                            htnos.add(htno.trim());
                        }
                    }
                }
            }
            String strJbr = jsoCxtjData.get("jbr") == null ? "" : jsoCxtjData.getString("jbr").trim();
            String strQsf = jsoCxtjData.get("qsf") == null ? "" : jsoCxtjData.getString("qsf").trim();
            String strCjrFrom = jsoCxtjData.get("cjrqfrom") == null ? "" : jsoCxtjData.getString("cjrqfrom").trim();
            String strCjrTo = jsoCxtjData.get("cjrqto") == null ? "" : jsoCxtjData.getString("cjrqto").trim();
            boolean bJyjg = true;
            if (htnos.isEmpty() && (UtilString.isEmpty(strJbr) || UtilString.isEmpty(strQsf))) {
                bJyjg = false;
            }
            if (!bJyjg) {
                rtnJsonObj.put("code", "0");
                rtnJsonObj.put("message", "接口传入的查询条件不满足约定的查询规则！");
                return rtnJsonObj.toString();
            }
            StringBuilder strSql = new StringBuilder();
            strSql.append("SELECT * from ( SELECT MA_CON_NO,CON_NO,OPERATOR,CON_PTY,CREATEDATE,APV_ST FROM VIEW_TJ_HTYTJJL WHERE CON_CATEGORY='1'")
                    .append(" UNION SELECT MA_CON_NO,NVL(CON_NO, MA_CON_NO) AS CON_NO,OPERATOR,CON_PTY,CREATEDATE,APV_ST FROM VIEW_EU_TJHTGLP_SPD WHERE CON_CATEGORY='1' ) a where 1=1 ");
            List<Object> params = new ArrayList<Object>();
            if (!htnos.isEmpty()) {
                appendDualInClause(strSql, params, "CON_NO", "MA_CON_NO", htnos);
            }
            if (UtilString.isNotEmpty(strJbr)) {
                List<Object> userParams = new ArrayList<Object>();
                userParams.add(strJbr);
                List<RowMap> lsJbr = DBSql.getMaps("select DISTINCT USERID from ORGUSER where USERNAME=?", userParams.toArray());
                LinkedHashSet<String> jbrIds = new LinkedHashSet<String>();
                if (lsJbr != null) {
                    for (RowMap boJbr : lsJbr) {
                        String userId = boJbr.getString("USERID");
                        if (UtilString.isNotEmpty(userId)) {
                            jbrIds.add(userId.trim());
                        }
                    }
                }
                if (jbrIds.isEmpty()) {
                    // 经办人不存在时直接返回空结果，避免条件退化导致全量查询
                    rtnJsonObj.put("data", new JSONArray());
                    rtnJsonObj.put("code", "1");
                    rtnJsonObj.put("message", "合同编号及审批状态查询成功!");
                    return rtnJsonObj.toString();
                }
                appendInClause(strSql, params, "OPERATOR", jbrIds);
            }
            if (UtilString.isNotEmpty(strQsf)) {
                strSql.append(" AND CON_PTY LIKE ? ESCAPE '\\' ");
                params.add("%" + escapeLike(strQsf) + "%");
            }
            if (UtilString.isNotEmpty(strCjrFrom)) {
                strSql.append(" AND CREATEDATE >= TO_DATE(?, 'YYYY-MM-DD HH24:mi:ss') ");
                params.add(strCjrFrom);
            }
            if (UtilString.isNotEmpty(strCjrTo)) {
                strSql.append(" AND CREATEDATE <= TO_DATE(?, 'YYYY-MM-DD HH24:mi:ss') ");
                params.add(strCjrTo);
            }
            List<RowMap> lsHt = DBSql.getMaps(strSql.toString(), params.toArray());
            // 批量查询经办人姓名，避免逐行查询
            LinkedHashSet<String> operatorIds = new LinkedHashSet<String>();
            if (lsHt != null) {
                for (RowMap rmHt : lsHt) {
                    String operator = rmHt.getString("OPERATOR");
                    if (UtilString.isNotEmpty(operator)) {
                        operatorIds.add(operator.trim());
                    }
                }
            }
            Map<String, String> userNameMap = new HashMap<String, String>();
            if (!operatorIds.isEmpty()) {
                List<String> idList = new ArrayList<String>(operatorIds);
                for (int start = 0; start < idList.size(); start += IN_CHUNK_SIZE) {
                    int end = Math.min(idList.size(), start + IN_CHUNK_SIZE);
                    List<String> chunk = idList.subList(start, end);
                    StringBuilder userSql = new StringBuilder("select USERID,USERNAME from ORGUSER where 1=1");
                    List<Object> userParams = new ArrayList<Object>();
                    appendInClause(userSql, userParams, "USERID", chunk);
                    List<RowMap> users = DBSql.getMaps(userSql.toString(), userParams.toArray());
                    if (users != null) {
                        for (RowMap user : users) {
                            String uid = user.getString("USERID");
                            if (UtilString.isNotEmpty(uid)) {
                                userNameMap.put(uid.trim(), user.getString("USERNAME"));
                            }
                        }
                    }
                }
            }
            JSONObject joTmpData = new JSONObject();
            JSONArray jaTmpData = new JSONArray();
            if (lsHt != null) {
                for (RowMap rmHt : lsHt) {
                    joTmpData = new JSONObject();
                    joTmpData.put("cjrq", rmHt.getString("CREATEDATE"));
                    joTmpData.put("htno", rmHt.getString("CON_NO"));
                    String operator = rmHt.getString("OPERATOR");
                    String strTmpUserNm = UtilString.isEmpty(operator) ? "" : userNameMap.get(operator.trim());
                    joTmpData.put("jbr", strTmpUserNm == null ? "" : strTmpUserNm);
                    joTmpData.put("qsf", rmHt.getString("CON_PTY"));
                    // 0：草稿、1：审批中、2：待归档、3：待盖章、4：审批完成
                    String strSt = "0";
                    String apvSt = rmHt.getString("APV_ST");
                    if ("审批中".equals(apvSt)) {
                        strSt = "1";
                    } else if ("待归档".equals(apvSt)) {
                        strSt = "2";
                    } else if ("待盖章".equals(apvSt)) {
                        strSt = "3";
                    } else if ("审批完成".equals(apvSt)) {
                        strSt = "4";
                    } else {
                        strSt = "0";
                    }
                    joTmpData.put("spzt", strSt);
                    jaTmpData.add(joTmpData);
                }
            }
            rtnJsonObj.put("data", jaTmpData);
            rtnJsonObj.put("code", "1");
            rtnJsonObj.put("message", "合同编号及审批状态查询成功!");
        } catch (Exception ex) {
            rtnJsonObj.put("code", "0");
            rtnJsonObj.put("message", ex);
        }
        return rtnJsonObj.toString();
    }

    /**
     * 业务类型档案实时同步接口
     *
     * @param ywlxdaData
     * @return
     * @author 张志东
     */
    @Mapping(value = "GlyApiForHttp.syncYwlxda")
    public String syncYwlxda(@Param(value = "ywlxdaData", required = true, desc = "业务类型档案") String ywlxdaData) {
        JSONObject rtnJsonObj = new JSONObject();
        try {
            JSONObject jsoywlxda = JSONObject.fromObject(ywlxdaData);
            // 同步状态 1:新增、2:修改、3:逻辑删除、4:物理删除
            String strSyncstate = jsoywlxda.get("syncstate").toString();
            if ("1".equals(strSyncstate)) {
                // 业务类型档案
                BO boywlx = new BO();
                boywlx.set("XL_LV1_NM", jsoywlxda.get("lv1_nm"));
                boywlx.set("XL_LV2_NM", jsoywlxda.get("lv2_nm"));
                boywlx.set("XL_LV3_NM", jsoywlxda.get("lv3_nm"));
                boywlx.set("XL_LV1_PK", jsoywlxda.get("lv1_cd"));
                boywlx.set("XL_LV2_PK", jsoywlxda.get("lv2_cd"));
                boywlx.set("XL_LV3_PK", jsoywlxda.get("lv3_cd"));
                boywlx.set("XL_LV1_CD", jsoywlxda.get("lv1_pk"));
                boywlx.set("XL_LV2_CD", jsoywlxda.get("lv2_pk"));
                boywlx.set("XL_LV3_CD", jsoywlxda.get("lv3_pk"));
                boywlx.set("CBXT", jsoywlxda.get("cbxt"));
                boywlx.set("CLOSED", 0);
                boywlx.set("DJJZBS", jsoywlxda.get("djjzbs"));
                SDK.getBOAPI().createDataBO("BO_TJ_XJLLXM_DA", boywlx, null);
            } else if ("2".equals(strSyncstate)) {
                String strCzSql = "select COUNT(ID) AS CZCNT from BO_TJ_XJLLXM_DA where XL_LV3_PK='"
                        + jsoywlxda.get("lv3_cd") + "'";
                int iCz = DBSql.getInt(strCzSql, "CZCNT");
                if (iCz == 0) {
                    BO boywlx = new BO();
                    boywlx.set("XL_LV1_NM", jsoywlxda.get("lv1_nm"));
                    boywlx.set("XL_LV2_NM", jsoywlxda.get("lv2_nm"));
                    boywlx.set("XL_LV3_NM", jsoywlxda.get("lv3_nm"));
                    boywlx.set("XL_LV1_PK", jsoywlxda.get("lv1_cd"));
                    boywlx.set("XL_LV2_PK", jsoywlxda.get("lv2_cd"));
                    boywlx.set("XL_LV3_PK", jsoywlxda.get("lv3_cd"));
                    boywlx.set("XL_LV1_CD", jsoywlxda.get("lv1_pk"));
                    boywlx.set("XL_LV2_CD", jsoywlxda.get("lv2_pk"));
                    boywlx.set("XL_LV3_CD", jsoywlxda.get("lv3_pk"));
                    boywlx.set("CBXT", jsoywlxda.get("cbxt"));
                    boywlx.set("CLOSED", 0);
                    boywlx.set("DJJZBS", jsoywlxda.get("djjzbs"));
                    SDK.getBOAPI().createDataBO("BO_TJ_XJLLXM_DA", boywlx, null);
                } else {
                    String updSql = "update BO_TJ_XJLLXM_DA set XL_LV1_NM='" + jsoywlxda.get("lv1_nm") + "',XL_LV2_NM='"
                            + jsoywlxda.get("lv2_nm") + "',XL_LV3_NM='" + jsoywlxda.get("lv3_nm") + "',XL_LV1_PK='"
                            + jsoywlxda.get("lv1_cd") + "',XL_LV2_PK='" + jsoywlxda.get("lv2_cd") + "',XL_LV1_CD='"
                            + jsoywlxda.get("lv1_pk") + "',XL_LV2_CD='" + jsoywlxda.get("lv2_pk") + "',CBXT='"
                            + jsoywlxda.get("cbxt") + "',DJJZBS='" + jsoywlxda.get("djjzbs") + "' where XL_LV3_PK='"
                            + jsoywlxda.get("lv3_cd") + "' and XL_LV3_CD='" + jsoywlxda.get("lv3_pk") + "'";
                    DBSql.update(updSql);
                }
            } else if ("3".equals(strSyncstate)) {
                String updSql = "update BO_TJ_XJLLXM_DA set CLOSED=1 where XL_LV3_PK='" + jsoywlxda.get("lv3_cd")
                        + "' and XL_LV3_CD='" + jsoywlxda.get("lv3_pk") + "'";
                DBSql.update(updSql);
            } else if ("4".equals(strSyncstate)) {
                String delSql = "delete from BO_TJ_XJLLXM_DA where XL_LV3_PK='" + jsoywlxda.get("lv3_cd")
                        + "' and XL_LV3_CD='" + jsoywlxda.get("lv3_pk") + "'";
                DBSql.update(delSql);
            } else {
                rtnJsonObj.put("code", "1");
                rtnJsonObj.put("message", "业务类型档案实时同步接口的同步状态参数值不合法");
                return rtnJsonObj.toString();
            }
            rtnJsonObj.put("code", "0");
            rtnJsonObj.put("message", "业务类型档案实时同步成功");
        } catch (Exception ex) {
            rtnJsonObj.put("code", "1");
            rtnJsonObj.put("message", ex);
        }
        return rtnJsonObj.toString();
    }

    /**
     * 项目档案实时同步接口
     *
     * @param syncCwxmda
     * @return
     * @author 张志东
     */
    @Mapping(value = "GlyApiForHttp.syncCwxmda")
    public String syncCwxmda(@Param(value = "cwxmdaData", required = true, desc = "项目档案") String cwxmdaData) {
        JSONObject rtnJsonObj = new JSONObject();
        try {
            JSONObject jsocwxmda = JSONObject.fromObject(cwxmdaData);
            // 同步状态 1:新增、2:修改、3:逻辑删除、4:物理删除
            String strSyncstate = jsocwxmda.get("syncstate").toString();
            if ("1".equals(strSyncstate)) {
                // 项目档案
                BO bocwxm = new BO();
                bocwxm.set("XM_LV1_NM", jsocwxmda.get("lv1_nm"));
                bocwxm.set("XM_LV2_NM", jsocwxmda.get("lv2_nm"));
                bocwxm.set("XM_LV3_NM", jsocwxmda.get("lv3_nm"));
                bocwxm.set("XM_LV1_PK", jsocwxmda.get("lv1_cd"));
                bocwxm.set("XM_LV2_PK", jsocwxmda.get("lv2_cd"));
                bocwxm.set("XM_LV3_PK", jsocwxmda.get("lv3_cd"));
                bocwxm.set("XM_LV1_CD", jsocwxmda.get("lv1_pk"));
                bocwxm.set("XM_LV2_CD", jsocwxmda.get("lv2_pk"));
                bocwxm.set("XM_LV3_CD", jsocwxmda.get("lv3_pk"));
                bocwxm.set("CLOSED", 0);
                if ("true".equals(jsocwxmda.get("issyncsl"))) {
                    bocwxm.set("IS_TRIPXM", 1);
                } else {
                    bocwxm.set("IS_TRIPXM", 0);
                }
                SDK.getBOAPI().createDataBO("BO_TJ_JTXM_DA", bocwxm, null);
            } else if ("2".equals(strSyncstate)) {
                String strCzSql = "select COUNT(ID) AS CZCNT from BO_TJ_JTXM_DA where XM_LV3_PK='"
                        + jsocwxmda.get("lv3_cd") + "'";
                int iCz = DBSql.getInt(strCzSql, "CZCNT");
                if (iCz == 0) {
                    BO bocwxm = new BO();
                    bocwxm.set("XM_LV1_NM", jsocwxmda.get("lv1_nm"));
                    bocwxm.set("XM_LV2_NM", jsocwxmda.get("lv2_nm"));
                    bocwxm.set("XM_LV3_NM", jsocwxmda.get("lv3_nm"));
                    bocwxm.set("XM_LV1_PK", jsocwxmda.get("lv1_cd"));
                    bocwxm.set("XM_LV2_PK", jsocwxmda.get("lv2_cd"));
                    bocwxm.set("XM_LV3_PK", jsocwxmda.get("lv3_cd"));
                    bocwxm.set("XM_LV1_CD", jsocwxmda.get("lv1_pk"));
                    bocwxm.set("XM_LV2_CD", jsocwxmda.get("lv2_pk"));
                    bocwxm.set("XM_LV3_CD", jsocwxmda.get("lv3_pk"));
                    bocwxm.set("CLOSED", 0);
                    if ("true".equals(jsocwxmda.get("issyncsl"))) {
                        bocwxm.set("IS_TRIPXM", 1);
                    } else {
                        bocwxm.set("IS_TRIPXM", 0);
                    }
                    SDK.getBOAPI().createDataBO("BO_TJ_JTXM_DA", bocwxm, null);
                } else {
                    String updSql = "update BO_TJ_JTXM_DA set XM_LV1_NM='" + jsocwxmda.get("lv1_nm") + "',XM_LV2_NM='"
                            + jsocwxmda.get("lv2_nm") + "',XM_LV3_NM='" + jsocwxmda.get("lv3_nm") + "',XM_LV1_PK='"
                            + jsocwxmda.get("lv1_cd") + "',XM_LV2_PK='" + jsocwxmda.get("lv2_cd") + "',XM_LV1_CD='"
                            + jsocwxmda.get("lv1_pk") + "',XM_LV2_CD='" + jsocwxmda.get("lv2_pk")
                            + "' where XM_LV3_PK='" + jsocwxmda.get("lv3_cd") + "' and XM_LV3_CD='"
                            + jsocwxmda.get("lv3_pk") + "'";
                    DBSql.update(updSql);
                }
            } else if ("3".equals(strSyncstate)) {
                String updSql = "update BO_TJ_JTXM_DA set CLOSED=1 where XM_LV3_PK='" + jsocwxmda.get("lv3_cd")
                        + "' and XM_LV3_CD='" + jsocwxmda.get("lv3_pk") + "'";
                DBSql.update(updSql);
            } else if ("4".equals(strSyncstate)) {
                String delSql = "delete from BO_TJ_JTXM_DA where XM_LV3_PK='" + jsocwxmda.get("lv3_cd")
                        + "' and XM_LV3_CD='" + jsocwxmda.get("lv3_pk") + "'";
                DBSql.update(delSql);
            } else {
                rtnJsonObj.put("code", "1");
                rtnJsonObj.put("message", "项目档案实时同步接口的同步状态参数值不合法");
                return rtnJsonObj.toString();
            }
            if ("true".equals(jsocwxmda.get("issyncsl"))) {
                syncXmToClptUtil.syncXmForFbt(strSyncstate, jsocwxmda.getString("lv3_cd"), jsocwxmda.getString("lv3_nm"));
            }
            rtnJsonObj.put("code", "0");
            rtnJsonObj.put("message", "项目档案实时同步成功");
        } catch (Exception ex) {
            rtnJsonObj.put("code", "1");
            rtnJsonObj.put("message", ex);
        }
        return rtnJsonObj.toString();
    }

    /**
     * 供应商档案实时同步接口
     *
     * @param syncGysda
     * @return
     * @author 张志东
     */
    @Mapping(value = "GlyApiForHttp.syncGysda")
    public String syncGysda(@Param(value = "gysdaData", required = true, desc = "供应商档案") String gysdaData) {
        JSONObject rtnJsonObj = new JSONObject();
        try {
            JSONObject jsogysda = JSONObject.fromObject(gysdaData);
            // 同步状态 1:新增、2:修改供应商、3:逻辑删除、4:物理删除
            String strSyncstate = jsogysda.get("syncstate").toString();
            if ("1".equals(strSyncstate)) {
                // 项目档案
                BO bogys = new BO();
                bogys.set("UNIFIED_CD", jsogysda.get("unified_cd"));
                bogys.set("GYSNM", jsogysda.get("gysnm"));
                if (null != jsogysda.get("gysacctno")) {
                    bogys.set("GYSACCTNO", jsogysda.get("gysacctno"));
                    bogys.set("KHHNM", jsogysda.get("khhnm"));
                    String delSql = "delete from BO_TJ_GYS_DA where UNIFIED_CD='" + jsogysda.get("unified_cd")
                            + "' and GYSACCTNO is null";
                    DBSql.update(delSql);
                }
                bogys.set("SUPPROP", jsogysda.get("supprop"));
                bogys.set("CLOSED", 0);
                SDK.getBOAPI().createDataBO("BO_TJ_GYS_DA", bogys, null);
            } else if ("2".equals(strSyncstate)) {
                String updSql = "";
                if (null != jsogysda.get("gysacctno")) {
                    updSql = "update BO_TJ_GYS_DA set GYSNM='" + jsogysda.get("gysnm") + "',KHHNM='"
                            + jsogysda.get("khhnm") + "',SUPPROP='" + jsogysda.get("supprop")
                            + "',CLOSED=0 where UNIFIED_CD='" + jsogysda.get("unified_cd") + "' and GYSACCTNO='"
                            + jsogysda.get("gysacctno") + "'";
                } else {
                    updSql = "update BO_TJ_GYS_DA set GYSNM='" + jsogysda.get("gysnm") + "',CLOSED=0 where UNIFIED_CD='"
                            + jsogysda.get("unified_cd") + "'";
                }
                DBSql.update(updSql);
            } else if ("3".equals(strSyncstate)) {
                String updSql = "";
                if (null != jsogysda.get("gysacctno")) {
                    updSql = "update BO_TJ_GYS_DA set CLOSED=1 where UNIFIED_CD='" + jsogysda.get("unified_cd")
                            + "' and GYSACCTNO='" + jsogysda.get("gysacctno") + "'";
                } else {
                    updSql = "update BO_TJ_GYS_DA set CLOSED=1 where UNIFIED_CD='" + jsogysda.get("unified_cd") + "'";
                }
                DBSql.update(updSql);
            } else if ("4".equals(strSyncstate)) {
                String delSql = "";
                if (null != jsogysda.get("gysacctno")) {
                    delSql = "delete from BO_TJ_GYS_DA where UNIFIED_CD='" + jsogysda.get("unified_cd")
                            + "' and GYSACCTNO='" + jsogysda.get("gysacctno") + "'";
                } else {
                    delSql = "delete from BO_TJ_GYS_DA where UNIFIED_CD='" + jsogysda.get("unified_cd") + "'";
                }
                DBSql.update(delSql);
            } else {
                rtnJsonObj.put("code", "1");
                rtnJsonObj.put("message", "供应商档案实时同步接口的同步状态参数值不合法");
                return rtnJsonObj.toString();
            }
            rtnJsonObj.put("code", "0");
            rtnJsonObj.put("message", "供应商档案实时同步成功");
        } catch (Exception ex) {
            rtnJsonObj.put("code", "1");
            rtnJsonObj.put("message", ex);
        }
        return rtnJsonObj.toString();
    }

    /**
     * 客户档案实时同步接口
     *
     * @param syncKhda
     * @return
     * @author 张志东
     */
    @Mapping(value = "GlyApiForHttp.syncKhda")
    public String syncKhda(@Param(value = "khdaData", required = true, desc = "客户档案") String khdaData) {
        JSONObject rtnJsonObj = new JSONObject();
        try {
            JSONObject jsokhda = JSONObject.fromObject(khdaData);
            // 同步状态 1:新增、2:修改客户、3:逻辑删除、4:物理删除
            String strSyncstate = jsokhda.get("syncstate").toString();
            if ("1".equals(strSyncstate)) {
                // 项目档案
                BO bogys = new BO();
                bogys.set("UNIFIED_CD", jsokhda.get("unified_cd"));
                bogys.set("CUSTNM", jsokhda.get("custnm"));
                if (null != jsokhda.get("custacctno")) {
                    bogys.set("CUSTACCTNO", jsokhda.get("custacctno"));
                    bogys.set("KHHNM", jsokhda.get("khhnm"));
                    String delSql = "delete from BO_TJ_CUST_DA where UNIFIED_CD='" + jsokhda.get("unified_cd")
                            + "' and CUSTACCTNO is null";
                    DBSql.update(delSql);
                }
                bogys.set("CUSTPROP", jsokhda.get("custprop"));
                bogys.set("CLOSED", 0);
                SDK.getBOAPI().createDataBO("BO_TJ_CUST_DA", bogys, null);
            } else if ("2".equals(strSyncstate)) {
                String updSql = "";
                if (null != jsokhda.get("custacctno")) {
                    updSql = "update BO_TJ_CUST_DA set CUSTNM='" + jsokhda.get("custnm") + "',CLOSED=0,KHHNM='"
                            + jsokhda.get("khhnm") + "',CUSTPROP='" + jsokhda.get("custprop") + "' where UNIFIED_CD='"
                            + jsokhda.get("unified_cd") + "' and CUSTACCTNO='" + jsokhda.get("custacctno") + "'";
                } else {
                    updSql = "update BO_TJ_CUST_DA set CUSTNM='" + jsokhda.get("custnm")
                            + "',CLOSED=0 where UNIFIED_CD='" + jsokhda.get("unified_cd") + "'";
                }
                DBSql.update(updSql);
            } else if ("3".equals(strSyncstate)) {
                String updSql = "";
                if (null != jsokhda.get("custacctno")) {
                    updSql = "update BO_TJ_CUST_DA set CLOSED=1 where UNIFIED_CD='" + jsokhda.get("unified_cd")
                            + "' and CUSTACCTNO='" + jsokhda.get("custacctno") + "'";
                } else {
                    updSql = "update BO_TJ_CUST_DA set CLOSED=1 where UNIFIED_CD='" + jsokhda.get("unified_cd") + "'";
                }
                DBSql.update(updSql);
            } else if ("4".equals(strSyncstate)) {
                String delSql = "";
                if (null != jsokhda.get("custacctno")) {
                    delSql = "delete from BO_TJ_CUST_DA where UNIFIED_CD='" + jsokhda.get("unified_cd")
                            + "' and CUSTACCTNO='" + jsokhda.get("custacctno") + "'";
                } else {
                    delSql = "delete from BO_TJ_CUST_DA where UNIFIED_CD='" + jsokhda.get("unified_cd") + "'";
                }
                DBSql.update(delSql);
            } else {
                rtnJsonObj.put("code", "1");
                rtnJsonObj.put("message", "客户档案实时同步接口的同步状态参数值不合法");
                return rtnJsonObj.toString();
            }
            rtnJsonObj.put("code", "0");
            rtnJsonObj.put("message", "客户档案实时同步成功");
        } catch (Exception ex) {
            rtnJsonObj.put("code", "1");
            rtnJsonObj.put("message", ex);
        }
        return rtnJsonObj.toString();
    }

    /**
     * 研发项目收款单同步接口
     *
     * @param yfxmskdData
     * @return
     * @author 张志东
     */
    @Mapping(value = "GlyApiForHttp.syncYfxmskdData")
    public String syncYfxmskdData
    (@Param(value = "yfxmskdData", required = true, desc = "研发项目收款单数据") String yfxmskdData) {
        JSONObject rtnJsonObj = new JSONObject();
        JSONObject rtnJsonSubObj = new JSONObject();
        System.out.println("结算单同步接口1111：syncYfxmskdData入参"+yfxmskdData);
        try {
            JSONObject jsoyfkfd = JSONObject.fromObject(yfxmskdData);
            System.out.println("结算单同步接口222：jsoyfkfd"+jsoyfkfd);
            if (UtilString.isEmpty(jsoyfkfd.get("fkdw"))) {
                rtnJsonObj.put("code", "0");
                rtnJsonSubObj.put("errmsg", "研发项目收款单同步接口的付款单位为空！");
                rtnJsonObj.put("data", rtnJsonSubObj);
                return rtnJsonObj.toString();
            }
//            if (UtilString.isEmpty(jsoyfkfd.get("fkdwyhzh"))) {
//                rtnJsonObj.put("code", "0");
//                rtnJsonSubObj.put("errmsg", "研发项目收款单同步接口的银行账号为空！");
//                rtnJsonObj.put("data", rtnJsonSubObj);
//                return rtnJsonObj.toString();
//            }
            if (UtilString.isEmpty(jsoyfkfd.get("jsdh"))) {
                rtnJsonObj.put("code", "0");
                rtnJsonSubObj.put("errmsg", "研发项目收款单同步接口的结算单号为空！");
                rtnJsonObj.put("data", rtnJsonSubObj);
                return rtnJsonObj.toString();
            }
            if (UtilString.isEmpty(jsoyfkfd.get("skdw"))) {
                rtnJsonObj.put("code", "0");
                rtnJsonSubObj.put("errmsg", "研发项目收款单同步接口的收款单位为空！");
                rtnJsonObj.put("data", rtnJsonSubObj);
                return rtnJsonObj.toString();
            }
            if (UtilString.isEmpty(jsoyfkfd.get("skje"))) {
                rtnJsonObj.put("code", "0");
                rtnJsonSubObj.put("errmsg", "研发项目收款单同步接口的金额为空！");
                rtnJsonObj.put("data", rtnJsonSubObj);
                return rtnJsonObj.toString();
            }
            if (UtilString.isEmpty(jsoyfkfd.get("skywzl"))) {
                rtnJsonObj.put("code", "0");
                rtnJsonSubObj.put("errmsg", "研发项目收款单同步接口的收款业务种类为空！");
                rtnJsonObj.put("data", rtnJsonSubObj);
                return rtnJsonObj.toString();
            }
//            if (UtilString.isEmpty(jsoyfkfd.get("xmmc"))) {
//                rtnJsonObj.put("code", "0");
//                rtnJsonSubObj.put("errmsg", "研发项目收款单同步接口的项目名称为空！");
//                rtnJsonObj.put("data", rtnJsonSubObj);
//                return rtnJsonObj.toString();
//            }
            if (UtilString.isEmpty(jsoyfkfd.get("subprojectIdName"))) {
                rtnJsonObj.put("code", "0");
                rtnJsonSubObj.put("errmsg", "研发项目收款单同步接口的子项目名称为空！");
                rtnJsonObj.put("data", rtnJsonSubObj);
                return rtnJsonObj.toString();
            }
            if (UtilString.isEmpty(jsoyfkfd.get("subprojectId"))) {
                rtnJsonObj.put("code", "0");
                rtnJsonSubObj.put("errmsg", "研发项目收款单同步接口的子项目编号为空！");
                rtnJsonObj.put("data", rtnJsonSubObj);
                return rtnJsonObj.toString();
            }

            if (UtilString.isEmpty(jsoyfkfd.get("ywlx"))) {
                rtnJsonObj.put("code", "0");
                rtnJsonSubObj.put("errmsg", "研发项目收款单同步接口的业务类型为空！");
                rtnJsonObj.put("data", rtnJsonSubObj);
                return rtnJsonObj.toString();
            }
            System.out.println("结算单同步接口33333");
            String strJsdh = jsoyfkfd.getString("jsdh"); // 结算单号
            String strFkdw = jsoyfkfd.getString("fkdw"); // 付款单位
            String strSkdw = jsoyfkfd.getString("skdw"); // 收款单位
//            String strFkdwyhzh = jsoyfkfd.getString("fkdwyhzh"); // 银行账号
            String strSkywzl = jsoyfkfd.getString("skywzl"); // 收款业务种类
            String strSkje = jsoyfkfd.getString("skje"); // 金额
            if ("收款".equals(strSkywzl)) {
                strSkje=strSkje;
            }else{
                strSkje=(new BigDecimal(strSkje).multiply(new BigDecimal(-1))).toString();

            }
            String strYwlx = jsoyfkfd.getString("ywlx"); // 业务类型
//            String strXmmc = jsoyfkfd.getString("xmmc"); // 项目名称
            String subprojectIdName = jsoyfkfd.getString("subprojectIdName"); // 子项目名称
            String subprojectId = jsoyfkfd.getString("subprojectId"); // 子项目编号
            System.out.println("结算单同步接口44444");

            String strFkdwCkSql = "select UNIFIED_CD from BO_TJ_CUST_DA where CUSTNM='" + strFkdw + "' and ROWNUM=1";
            String strFkdwPk = DBSql.getString(strFkdwCkSql);
            if (UtilString.isEmpty(strFkdwPk)) {
                rtnJsonObj.put("code", "0");
                rtnJsonSubObj.put("errmsg", "研发项目收款单同步接口的付款单位在客户档案中不存在！");
                rtnJsonObj.put("data", rtnJsonSubObj);
                return rtnJsonObj.toString();
            }
            System.out.println("结算单同步接口55555");
            String strSkdwCkSql = "select DEPARTMENTNAME from BO_TJ_TJFRDW_DA where UNIFIED_CD='" + strSkdw + "' and ROWNUM=1";
            String strSkdwNm = DBSql.getString(strSkdwCkSql);
            if (UtilString.isEmpty(strSkdwNm)) {
                rtnJsonObj.put("code", "0");
                rtnJsonSubObj.put("errmsg", "研发项目收款单同步接口的收款单位在法人档案中不存在！");
                rtnJsonObj.put("data", rtnJsonSubObj);
                return rtnJsonObj.toString();
            }
            String strYwlxCkSql = "select XL_LV3_PK from BO_TJ_XJLLXM_DA where XL_LV3_NM='" + strYwlx + "'";
            String strYwlxPk = DBSql.getString(strYwlxCkSql);
            if (UtilString.isEmpty(strYwlxPk)) {
                rtnJsonObj.put("code", "0");
                rtnJsonSubObj.put("errmsg", "研发项目收款单同步接口的业务类型在档案中不存在！");
                rtnJsonObj.put("data", rtnJsonSubObj);
                return rtnJsonObj.toString();
            }
            System.out.println("结算单同步接口66666");
//            String strXmmcCkSql = "select PRJ_CODE from BO_TJ_XMZD where PRJ_NM_LVL1='开发项目' AND PRJ_NM_LVL3='" + strXmmc + "'";
//            String strXmmcPk = DBSql.getString(strXmmcCkSql);
//            if (UtilString.isEmpty(strXmmcPk)) {
//                rtnJsonObj.put("code", "0");
//                rtnJsonSubObj.put("errmsg", "研发项目收款单同步接口的项目名称在档案中不存在！");
//                rtnJsonObj.put("data", rtnJsonSubObj);
//                return rtnJsonObj.toString();
//            }

            String strXmmcCkSql = "select subprojectId from BO_EU_SUBPROJECT where SUBPROJECTID='"+subprojectId+"'";
            String strXmmcPk = DBSql.getString(strXmmcCkSql);
            if (UtilString.isEmpty(strXmmcPk)) {
                rtnJsonObj.put("code", "0");
                rtnJsonSubObj.put("errmsg", "研发项目收款单同步接口的子项目编号在档案中不存在！");
                rtnJsonObj.put("data", rtnJsonSubObj);
                return rtnJsonObj.toString();
            }
            System.out.println("结算单同步接口777777777：strXmmcPk"+strXmmcPk);
            /**收款单制单流程**/
            // 收款业务主表(BO_TJ_YC_SKYS_M)
            BO boM = new BO();
            boM.set("JBR", "pengguofang");
            boM.set("JBRBM", "企服总部/财务管理中心/业务支持部/开发业务支持组");
            boM.set("JSFS", "网银");
            boM.set("HTDH", strJsdh);
            boM.set("FKSY", "项目结算收入");
            boM.set("FKDW", strFkdw);
            boM.set("FKDW_PK", strFkdwPk);
//            boM.set("FKDWZH", strFkdwyhzh);
            boM.set("SKDW", strSkdwNm);
            boM.set("SKDW_PK", strSkdw);
            if ("收款".equals(strSkywzl)) {
                boM.set("SKTYPE", "1");
            } else {
                boM.set("SKTYPE", "2");
            }
            boM.set("SKJEHJ", strSkje);
            // 收款明细(BO_TJ_YC_SK_S)
            BO boS = new BO();
            boS.set("DKBH", strJsdh);
            boS.set("XJLMXXM", strYwlx);
//            boS.set("XMMC", strXmmc);
//            boS.set("XMMC_PK", strXmmcPk);
            boS.set("XMMC", subprojectIdName);//子项目名称
            boS.set("XMMC_PK", subprojectId);//子项目编号
            boS.set("SKJE", strSkje);
            boS.set("XJLMXXM_PK", strYwlxPk);

            System.out.println("结算单同步接口888888");
            String title = strJsdh + "的研发项目收款单制单";
            UserContext uc = UserContext.fromUID("admin");
            ProcessInstance processInstance = SDK.getProcessAPI()
                    .createProcessInstance("obj_6344af1946854725b80cc5582f583550", uc.getUID(), title);
            TaskInstance taskInst = SDK.getProcessAPI().start(processInstance).fetchActiveTasks().get(0);
            SDK.getProcessAPI().setTrash(processInstance.getId(), false);
            SDK.getTaskAPI().setTrash(taskInst.getId(), false);
            SDK.getBOAPI().create("BO_TJ_YC_SKYS_M", boM, processInstance, uc);
            SDK.getBOAPI().create("BO_TJ_YC_SK_S", boS, processInstance, uc);
            SDK.getTaskAPI().completeTask(taskInst.getId(), "pengguofang");
            System.out.println("结算单同步接口9999");
            rtnJsonObj.put("code", "1");
            String strYfxmSql = "SELECT DJBH FROM BO_TJ_YC_SKYS_M WHERE BINDID='" + processInstance.getId() + "'";
            String strDjbh = DBSql.getString(strYfxmSql);
            rtnJsonSubObj.put("djbh", strDjbh);
            rtnJsonSubObj.put("errmsg", "研发项目收款单数据同步成功");
            rtnJsonObj.put("data", rtnJsonSubObj);
        } catch (Exception ex) {
            rtnJsonObj.put("code", "0");
            rtnJsonSubObj.put("errmsg", "研发项目收款单数据同步失败");
            rtnJsonObj.put("data", rtnJsonSubObj);
        }
//        List<BO> logBOs = new ArrayList<BO>();
//        BO logBO=new BO();
//        logBO.set("BILLTYPE","结算单");
//        logBO.set("RECEIV",yfxmskdData);
//        logBO.set("BILLPK","");
//        logBO.set("ts",new SimpleDateFormat("yyyy-MM-dd HH:mm:ss").format( Calendar.getInstance().getTime()));
//        logBOs.add(logBO);
//        SDK.getBOAPI().createDataBO("BO_TJ_SYNCLOG",logBOs,null);
        return rtnJsonObj.toString();
    }


}
