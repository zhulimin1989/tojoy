package com.awspaas.user.apps.tjapmgt.webservice;

import com.actionsoft.apps.resource.plugin.profile.DCPluginProfile;
import com.actionsoft.bpms.api.common.ApiUtils;
import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.ProcessInstance;
import com.actionsoft.bpms.bpmn.engine.model.run.delegate.TaskInstance;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.server.bind.annotation.Controller;
import com.actionsoft.bpms.server.bind.annotation.HandlerType;
import com.actionsoft.bpms.server.bind.annotation.Mapping;
import com.actionsoft.bpms.server.bind.annotation.Param;
import com.actionsoft.bpms.server.fs.DCContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.BPMNError;
import com.actionsoft.sdk.local.SDK;
import com.actionsoft.sdk.local.api.ProcessExecuteQuery;
import com.alibaba.fastjson.JSONArray;
import com.alibaba.fastjson.JSONObject;
import org.apache.commons.lang3.StringUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.io.ByteArrayInputStream;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * BPM 向旅途管家暴露：发起《员工借款与报销》并办理第一个节点。
 */
@Controller(type = HandlerType.OPENAPI, apiName = "BpmSyncYGApi", desc = "财务中台-发起员工付款与报销流程数据接口API")
public class BpmSyncYGApiDeclare {

    private static final String PARTNER_ACCESS_KEY = "LTGJ";
    private static final String PARTNER_SECRET = "xR07DhKH9sP2k7aGz8mQ5wE1rT6yU";

    // 目前用员工借款与报销流程v3.0版本
    private static final String PROCESS_DEF_ID = "obj_340259ded6614f5599bdd153b61ec11d";
    // 员工付款主表
    private static final String BO_YGM = "BO_EU_APMGT_YGM";
    // 员工付款明细子表
    private static final String BO_YGPD = "BO_EU_APMGT_YGPD";
    // 员工报销冲账明细子表
    private static final String BO_YGRD = "BO_EU_APMGT_YGRD";
    private static final String YGM_BO_DEF_ID = "45e63526-9851-4f6e-a196-6c1dd060d871";
    private static final String APP_ID = "com.awspaas.user.apps.tjapmgt";

    private static final Logger logger = LoggerFactory.getLogger(BpmSyncYGApiDeclare.class);

    @Mapping(value = "BpmSyncYGApi.syncYGM")
    public String syncYGM(@Param(value = "data", required = true) String data,
                          @Param(value = "access_key", required = true) String accessKey,
                          @Param(value = "timestamp", required = true) String timestamp,
                          @Param(value = "sig", required = true) String sig,
                          @Param(value = "sig_method", required = true) String sigMethod,
                          @Param(value = "format", required = true) String format) {
        String processInstanceId = "";
        String processBindId = "";
        String jbr = "";
        try {
            logger.info("旅途管家接口BpmSyncYGApi.syncYGM：-------" + data);
            JSONObject fkbxm = JSONObject.parseObject(data);
            Map<String, Object> args = new HashMap<String, Object>(7);
            args.put("accessKey", accessKey);
            args.put("timestamp", timestamp);
            args.put("sigMethod", sigMethod);
            args.put("format", format);
            args.put("sig", sig);
            args.put("cmd", "BpmSyncYGApi.syncYGM");
            args.put("data", data);

            if (!"true".equals(checkSign(args))) {
                return error("签名校验失败");
            }
            // 付款明细
            JSONArray fkbodys = fkbxm.getJSONArray("fkbodys");
            // 冲销明细
            JSONArray cxbodys = fkbxm.getJSONArray("cxbodys");
            BigDecimal bdFkjehj = new BigDecimal("0.00");
            BigDecimal bdBxjehj = new BigDecimal("0.00");
            BO boYGM = new BO();
            List<BO> lsFks = new ArrayList<>();
            List<BO> lsBxs = new ArrayList<>();

            jbr = checkRequired(fkbxm, "jbr", "经办人");
            RowMap jbrMap = DBSql.getMap(
                    "select userid,userno,username from orguser where userid='" + sql(jbr) + "'",
                    new Object[]{});
            if (jbrMap == null || jbrMap.isEmpty()) {
                return error("经办人【" + jbr + "】不存在");
            }

            // 经办人
            boYGM.set("OPERATOR", jbr);
            // initiator_dept 为 4A pk_dept，对应 ORGDEPARTMENT.DEPARTMENTNO；不传按主岗。
            String initiatorDept = fkbxm.getString("initiator_dept");
            String createUserDeptId;
            String createUserRoleId = null;
            if (StringUtils.isNotEmpty(initiatorDept)) {
                RowMap deptMap = DBSql.getMap(
                        "select ID, DEPARTMENTNAME from ORGDEPARTMENT where DEPARTMENTNO='"
                                + sql(initiatorDept) + "'",
                        new Object[]{});
                if (deptMap == null || deptMap.isEmpty()) {
                    return error("发起身份部门【" + initiatorDept + "】不存在");
                }
                createUserDeptId = deptMap.getString("ID");
                RowMap userMap = DBSql.getMap(
                        "select ROLEID from ORGUSERMAP where DEPARTMENTID='" + sql(createUserDeptId)
                                + "' and USERID='" + sql(jbr) + "'",
                        new Object[]{});
                if (userMap == null || userMap.isEmpty()) {
                    return error("经办人【" + jbr + "】在部门【" + initiatorDept + "】下无任职，无法按该身份发起");
                }
                createUserRoleId = userMap.getString("ROLEID");
            } else {
                createUserDeptId = DBSql.getString(
                        "SELECT DEPARTMENTID FROM ORGUSER WHERE USERID='" + sql(jbr) + "'");
            }
            String strPathName = SDK.getRuleAPI().executeAtScript(
                    "@departmentPathName(org," + createUserDeptId + ")");
            // 经办人部门名称（主岗或 initiator_dept 对应部门全路径）
            boYGM.set("OPERATOR_DEPARTMENT", strPathName);

            // 结算方式
            String jsfs = checkRequired(fkbxm, "jsfs", "结算方式");
            boYGM.set("SETTLEMENT_METHOD", jsfs);
            // 备注
            boYGM.set("REMARKS", fkbxm.getString("remarks"));
            String zy = fkbxm.getString("abstract");
            if (StringUtils.isEmpty(zy)) {
                zy = "往来款";
            }
            boYGM.set("ABSTRACT", zy);
            if (StringUtils.isNotEmpty(fkbxm.getString("yggzjf"))) {
                boYGM.set("YGGZJF", fkbxm.getString("yggzjf"));
            }

            String ywx = checkRequired(fkbxm, "ywx", "业务线");
            RowMap ywxMap = DBSql.getMap(
                    "select YWX,SSJT,SSJTID from BO_EU_YWXWH where ywx='" + sql(ywx) + "'",
                    new Object[]{});
            if (ywxMap == null || ywxMap.isEmpty()) {
                return error("业务线【" + ywx + "】不存在");
            }
            boYGM.set("YWX", ywx);
            boYGM.set("F_BYSFLB11", ywx);
            boYGM.set("FKJT", ywxMap.getString("SSJTID"));
            boYGM.set("SSJT", ywxMap.getString("SSJT"));
            boYGM.set("SSJTID", ywxMap.getString("SSJTID"));
            if (StringUtils.isEmpty(boYGM.getString("SFQZSP"))) {
                boYGM.set("SFQZSP", "否");
            }
            // 预算科目
            String yskm = checkRequired(fkbxm, "yskm", "预算科目");
            RowMap yskmMap = DBSql.getMap(
                    "select XL_LV2_PK,XL_LV2_nm,HTZF from BO_TJ_XJLLXM_DA where XL_LV2_PK='"
                            + sql(yskm) + "' and SFQY='1'",
                    new Object[]{});
            if (yskmMap == null || yskmMap.isEmpty()) {
                return error("预算科目【" + yskm + "】不存在");
            }
            boYGM.set("YSKM", yskmMap.getString("XL_LV2_nm"));
            boYGM.set("XL_LV1_CD", yskmMap.getString("XL_LV2_PK"));
            String htzf = yskmMap.getString("HTZF");
            boYGM.set("SFHTZF", htzf);

            // 与对公 BpmSyncApiDeclare 对齐：合同申请ID、审批单号ID 不再必填。
            // String contract_apply_id = checkRequired(fkbxm, "contract_apply_id", "合同申请ID");
            // String apv_bindid = checkRequired(fkbxm, "apv_bindid", "审批单号ID");
            String contractApplyId = fkbxm.getString("contract_apply_id") != null
                    ? fkbxm.getString("contract_apply_id") : null;
            String apvBindId = fkbxm.getString("apv_bindid") != null
                    ? fkbxm.getString("apv_bindid") : null;
            if (!StringUtils.isEmpty(apvBindId)) {
                RowMap htMap = DBSql.getMap(
                        "select m.spdh,m.MA_CON_NO,m.con_nm,m.con_amt,m.ZFPHJ_AMT,m.con_pty,m.CON_TYPE_NM "
                                + " from VIEW_EU_FKHTCD_INFO m where bindid='" + sql(apvBindId)
                                + "' and m.ENDTIME is NOT NULL",
                        new Object[]{});
                if (htMap == null || htMap.isEmpty()) {
                    return error("合同apv_bindid【" + apvBindId + "】不存在");
                }
                boYGM.set("CONTRACT_NUMBER", htMap.getString("spdh"));
                boYGM.set("CONTRACT_AMOUNT", htMap.getString("con_amt"));
                boYGM.set("CON_NM", htMap.getString("con_nm"));
                boYGM.set("CON_TYPE_NM", htMap.getString("CON_TYPE_NM"));
                boYGM.set("CONTRACT_NUMBER_CHILD", htMap.getString("MA_CON_NO"));
                boYGM.set("CONTRACT_APPLY_ID", contractApplyId);
                boYGM.set("APV_BINDID", apvBindId);
            }
            // 收款员工工号
            String payee = checkRequired(fkbxm, "payee", "收款员工");
            // 收款银行账号
            String collectionAccount = checkRequired(fkbxm, "collection_account", "收款账号");
            RowMap skdwMap = DBSql.getMap(
                    "select ZHBH,ZHMC,ZHZJH,YHLB,KHHDZ,YHKH from BO_TJ_YGSKZHMX "
                            + " where nvl(CLOSED,0)=0 and YHKH='" + sql(collectionAccount)
                            + "' and (ZHBH='" + sql(payee) + "' or ZHMC='" + sql(payee) + "')",
                    new Object[]{});
            if (skdwMap == null || skdwMap.isEmpty()) {
                return error("收款员工【" + payee + "】或收款账号【" + collectionAccount + "】不存在");
            }
            // 收款员工
            boYGM.set("PAYEE", skdwMap.getString("ZHMC"));
            // 收款员工工号（TJ开头）
            boYGM.set("PAYEE_NO", skdwMap.getString("ZHBH"));
            // 收款单位PK
            boYGM.set("PAYEE_PK", skdwMap.getString("ZHBH"));
            // 收款员工身份证号
            boYGM.set("PAYEE_CARD", skdwMap.getString("ZHZJH"));
            // 开户行
            boYGM.set("PAYEE_BANK", skdwMap.getString("YHLB"));
            // 开户支行
            boYGM.set("PAYEE_BANK_SUB", skdwMap.getString("KHHDZ"));
            // 收款账号
            boYGM.set("COLLECTION_ACCOUNT", skdwMap.getString("YHKH"));
            // 开户行名称
            boYGM.set("KHHNM", skdwMap.getString("YHLB"));

            String paymentUnit = checkRequired(fkbxm, "payment_unit", "付款单位");
            RowMap fkdwMap = DBSql.getMap(
                    "select DISTINCT f.UNIFIED_CD,f.DEPARTMENTNAME,fy.ywx from BO_TJ_TJFRDW_DA f "
                            + " left join BO_EU_FRDW_YWX fy on f.UNIFIED_CD=fy.UNIFIED_CD "
                            + " where f.UNIFIED_CD='" + sql(paymentUnit) + "' and fy.ywx='" + sql(ywx)
                            + "' and f.CLOSED=0",
                    new Object[]{});
            if (fkdwMap == null || fkdwMap.isEmpty()) {
                return error("付款单位【" + paymentUnit + "】不存在");
            }
            // 付款单位纳税识别号
            boYGM.set("PAYMENT_UNIT", fkdwMap.getString("DEPARTMENTNAME"));
            // 付款单位PK
            boYGM.set("PAYMENT_UNIT_PK", fkdwMap.getString("UNIFIED_CD"));
            RowMap fkdwYHZHMap = DBSql.getMap(
                    "select DISTINCT UNIFIED_CD,ACCTNO,KHHNM from BO_TJ_TJFRDW_DA where UNIFIED_CD='"
                            + sql(paymentUnit) + "' and nvl(DEF,'')='Y' and CLOSED=0",
                    new Object[]{});
            if (fkdwYHZHMap != null && !fkdwYHZHMap.isEmpty()) {
                // 付款账号
                boYGM.set("PAYMENT_ACCOUNT", fkdwYHZHMap.getString("ACCTNO"));
            }
            // 付款类型 1：付款 2：还款
            String paymentType = fkbxm.getString("payment_type");
            // 报销类型 1：收票 2：退票
            String reimbursementType = fkbxm.getString("reimbursement_type");
            if (!"冲销".equals(jsfs)) {
                checkRequired(fkbxm, "payment_type", "付款类型");
                if (fkbodys == null || fkbodys.isEmpty()) {
                    return error("付款明细不能为空");
                }
                if (cxbodys != null && !cxbodys.isEmpty()) {
                    checkRequired(fkbxm, "reimbursement_type", "报销类型");
                }
                if (!StringUtils.isEmpty(reimbursementType) && (cxbodys == null || cxbodys.isEmpty())) {
                    return error("冲销明细不能为空");
                }
            } else {
                if (!StringUtils.isEmpty(paymentType) || (fkbodys != null && !fkbodys.isEmpty())) {
                    return error("冲销时不应填写付款类型或付款明细");
                }
                checkRequired(fkbxm, "reimbursement_type", "报销类型");
                if (cxbodys == null || cxbodys.isEmpty()) {
                    return error("冲销明细不能为空");
                }
            }
            // 付款类型 1：付款 2：还款
            boYGM.set("PAYMENT_TYPE", paymentType);
            // 报销类型 1：收票 2：退票
            boYGM.set("REIMBURSEMENT_TYPE", reimbursementType);
            // 单据状态回调url
            boYGM.set("CALLBACKNOTIFYURL", fkbxm.getString("callbackNotifyUrl"));
            // 单据状态回调方法名
            boYGM.set("CALLBACKMETHOD", fkbxm.getString("callbackMethod"));
            // 透传参数
            boYGM.set("BUSINESSEXTRAPARAM", fkbxm.getString("businessExtraParam"));

            if (fkbodys != null && !fkbodys.isEmpty()) {
                for (int i = 0; i < fkbodys.size(); i++) {
                    JSONObject ygfkBody = fkbodys.getJSONObject(i);
                    BO boFks = new BO();
                    String fillErr = fillBusinessAndProject(boFks, ygfkBody, yskm);
                    if (fillErr != null) {
                        return error(fillErr);
                    }
                    String yt = checkRequired(ygfkBody, "yt", "用途");
                    RowMap ytMap = DBSql.getMap(
                            "select FKYWYT_NM,DA_ID from BO_TJ_FKYWYT_DA where DA_ID='" + sql(yt) + "' and CLOSED=0",
                            new Object[]{});
                    if (ytMap == null || ytMap.isEmpty()) {
                        return error("用途【" + yt + "】不存在");
                    }
                    boFks.set("PURPOSE", ytMap.getString("FKYWYT_NM"));
                    boFks.set("PURPOSE_PK", ytMap.getString("DA_ID"));
                    String detailedAmount = checkRequired(ygfkBody, "detailed_amount", "付款明细金额");
                    boFks.set("DETAILED_AMOUNT", new BigDecimal(detailedAmount));
                    lsFks.add(boFks);
                    bdFkjehj = bdFkjehj.add(new BigDecimal(detailedAmount));
                }
            }

            if (cxbodys != null && !cxbodys.isEmpty()) {
                for (int i = 0; i < cxbodys.size(); i++) {
                    JSONObject ygcxBody = cxbodys.getJSONObject(i);
                    BO boBxs = new BO();
                    String fillErr = fillBusinessAndProject(boBxs, ygcxBody, yskm);
                    if (fillErr != null) {
                        return error(fillErr);
                    }
                    String hsbm = checkRequired(ygcxBody, "hsbm", "核算部门");
                    RowMap hsbmMap = DBSql.getMap(
                            "select DEPARTMENTNAME,UNIFIED_CD from BO_TJ_TJFRBM_DA "
                                    + " where CLOSED=0 and PARENT_ID<>'1' and PK_ORG='" + sql(paymentUnit)
                                    + "' and UNIFIED_CD='" + sql(hsbm) + "'",
                            new Object[]{});
                    if (hsbmMap == null || hsbmMap.isEmpty()) {
                        return error("核算部门【" + hsbm + "】不存在");
                    }
                    boBxs.set("ACCOUNT_DEPARTMENT", hsbmMap.getString("DEPARTMENTNAME"));
                    boBxs.set("ACCOUNT_DEPARTMENT_PK", hsbmMap.getString("UNIFIED_CD"));
                    String detailedAmount = checkRequired(ygcxBody, "detailed_amount", "冲销明细金额");
                    boBxs.set("DETAILED_AMOUNT", new BigDecimal(detailedAmount));
                    lsBxs.add(boBxs);
                    bdBxjehj = bdBxjehj.add(new BigDecimal(detailedAmount));
                }
            }

            // 付款合计
            boYGM.set("TOTAL_PAYMENT", bdFkjehj);
            // 报销合计
            boYGM.set("TOTAL_REIMBURSEMENT", bdBxjehj);

            String djbh = SDK.getRuleAPI().executeAtScript(
                    "@strAdd(ZF,@year(),@month(),@dayOfMonth(),@sequence(@date,4,0))");
            boYGM.set("DOCUMENT_NUMBER", djbh);
            UserContext uc = UserContext.fromUID(jbr);
            String title = "【员工借款与报销】" + jbrMap.getString("username") + "的申请" + djbh
                    + "(付款方:" + boYGM.getString("PAYMENT_UNIT")
                    + "-收款方:" + boYGM.getString("PAYEE")
                    + "-付款:" + bdFkjehj + "-报销:" + bdBxjehj + ")";

            ProcessInstance processInstance;
            if (StringUtils.isNotEmpty(initiatorDept)) {
                processInstance = SDK.getProcessAPI().createProcessInstance(
                        PROCESS_DEF_ID, jbr, createUserDeptId, createUserRoleId, title, null);
            } else {
                processInstance = SDK.getProcessAPI().createProcessInstance(PROCESS_DEF_ID, jbr, title);
            }
            TaskInstance taskInst = SDK.getProcessAPI().start(processInstance).fetchActiveTasks().get(0);
            SDK.getProcessAPI().setTrash(processInstance.getId(), false);
            SDK.getTaskAPI().setTrash(taskInst.getId(), false);
            SDK.getBOAPI().create(BO_YGM, boYGM, processInstance, uc);
            processBindId = processInstance.getId();
            processInstanceId = processInstance.getId();
            if (!lsFks.isEmpty()) {
                SDK.getBOAPI().create(BO_YGPD, lsFks, processInstance, uc);
            }
            if (!lsBxs.isEmpty()) {
                SDK.getBOAPI().create(BO_YGRD, lsBxs, processInstance, uc);
            }

            JSONArray attachments = fkbxm.getJSONArray("attachments");
            if (attachments != null && !attachments.isEmpty()) {
                DCPluginProfile dcProfile = SDK.getDCAPI().getDCProfile(APP_ID, "!form-ui-file-");
                StringBuilder fileNames = new StringBuilder();
                for (int i = 0; i < attachments.size(); i++) {
                    JSONObject attach = attachments.getJSONObject(i);
                    String fileName = attach.getString("fileName");
                    String fileStream = attach.getString("fileStream");
                    fileNames.append(fileName).append("@@@@");
                    try {
                        byte[] byteArray = new sun.misc.BASE64Decoder().decodeBuffer(fileStream);
                        JSONObject groupValue = new JSONObject();
                        groupValue.put("processInstId", processInstance.getId());
                        groupValue.put("taskInstId", processInstance.getStartTaskInstId());
                        groupValue.put("boId", boYGM.getId());
                        groupValue.put("formFileId", "");
                        groupValue.put("boDefId", YGM_BO_DEF_ID);
                        groupValue.put("boItemName", "ATTACHMENT_NAME");
                        groupValue.put("remark", "旅途管家附件");
                        DCContext dc = new DCContext(UserContext.fromUID(jbr), dcProfile, APP_ID,
                                groupValue.toString(), "ATTACHMENT_NAME", fileName);
                        SDK.getDCAPI().write(new ByteArrayInputStream(byteArray), dc);
                    } catch (Exception e) {
                        rollbackCreated(processBindId, processInstanceId, jbr);
                        return error("附件上传失败：" + e.getMessage());
                    }
                }
                if (fileNames.length() >= 4) {
                    // 附件
                    boYGM.set("ATTACHMENT_NAME", fileNames.substring(0, fileNames.length() - 4));
                    SDK.getBOAPI().update(BO_YGM, boYGM);
                }
            }
            // 是否自动提交标识
            String uncommit = fkbxm.getString("uncommit");
            if (StringUtils.isEmpty(uncommit) || !"Y".equals(uncommit)) {
                try {
                    this.validateTask(taskInst.getId(), boYGM.getId(), boYGM.getBindId());
                } catch (Exception e) {
                    rollbackCreated(processBindId, processInstanceId, jbr);
                    return error("提交前校验失败：" + e.getMessage());
                }
                SDK.getTaskAPI().commitComment(taskInst.getId(), jbr, "提交", "", true);
                ProcessExecuteQuery processExecuteQuery = SDK.getTaskAPI().completeTask(taskInst.getId(), jbr);
                logger.info("旅途管家接口BpmSyncYGApi.syncYGM 提交结果" + processExecuteQuery);
            }

            Map<String, Object> returnData = new HashMap<String, Object>();
            returnData.put("djbh", djbh);
            return success(returnData);
        } catch (Exception e) {
            logger.info("旅途管家接口BpmSyncYGApi.syncYGM 异常：" + e.getMessage(), e);
            rollbackCreated(processBindId, processInstanceId, jbr);
            return error("系统异常：" + e.getMessage());
        }
    }

    public String validateTask(String taskId, String id, String bindId) throws BPMNError {
        logger.info("旅途管家推送员工付款申请经办人提交时，进行流程表单办理前校验！");
        BO boFkbx = SDK.getBOAPI().get(BO_YGM, id);
        String strJslx = boFkbx.getString("SETTLEMENT_METHOD");
        if ("冲销".equals(strJslx)) {
            if (!UtilString.isEmpty(boFkbx.get("PAYMENT_TYPE"))) {
                throw new BPMNError("ygApplyFormCompleteValidate04", "冲销的场合请删除付款信息再提交！");
            }
            List<RowMap> lsYgFkmx = DBSql.getMaps("SELECT * from " + BO_YGPD + " WHERE bindid='" + sql(bindId) + "'");
            if (lsYgFkmx != null && !lsYgFkmx.isEmpty()) {
                throw new BPMNError("ygApplyFormCompleteValidate04", "冲销的场合请删除付款信息再提交！");
            }
        } else {
            // 收款账号
            String collectionAccount = boFkbx.getString("COLLECTION_ACCOUNT");
            if (collectionAccount == null || collectionAccount.isEmpty()) {
                throw new BPMNError("收款账号不能为空！");
            }
        }
        // 付款单位PK
        String strFkdwPk = boFkbx.getString("PAYMENT_UNIT_PK");
        List<RowMap> dataList = DBSql.getMaps("SELECT * from " + BO_YGRD + " WHERE bindid='" + sql(bindId) + "'");
        if (dataList != null) {
            for (int i = 0; i < dataList.size(); i++) {
                RowMap rowMap = dataList.get(i);
                String strHsbmNm = rowMap.getString("ACCOUNT_DEPARTMENT");
                String strHsbmPk = rowMap.getString("ACCOUNT_DEPARTMENT_PK");
                int iCkCnt = DBSql.getInt(
                        "select COUNT(UNIFIED_CD) AS BM_CNT from BO_TJ_TJFRBM_DA where CLOSED=0 and UNIFIED_CD='"
                                + sql(strHsbmPk) + "' and PK_ORG='" + sql(strFkdwPk) + "'",
                        "BM_CNT");
                if (iCkCnt == 0) {
                    throw new BPMNError("ygApplyFormCompleteValidate03", "核算部门" + strHsbmNm + "与付款单位不匹配，请修改后再提交！");
                }
                assertBusinessType(rowMap.getString("BUSINESS_TYPE"), rowMap.getString("BUSINESS_TYPE_PK"));
            }
        }
        dataList = DBSql.getMaps("SELECT * from " + BO_YGPD + " WHERE bindid='" + sql(bindId) + "'");
        if (dataList != null) {
            for (int i = 0; i < dataList.size(); i++) {
                RowMap rowMap = dataList.get(i);
                assertBusinessType(rowMap.getString("BUSINESS_TYPE"), rowMap.getString("BUSINESS_TYPE_PK"));
            }
        }

        String htzf = boFkbx.getString("SFHTZF");
        if (StringUtils.isEmpty(htzf)) {
            htzf = "否";
        }
        String strHtsqId = boFkbx.getString("CONTRACT_APPLY_ID");
        if (StringUtils.isEmpty(strHtsqId)) {
            if (isYes(htzf)) {
                throw new BPMNError("关联合同有误，请重新关联后提交！");
            }
        } else {
            BO boHtsq = SDK.getBOAPI().query("BO_TJ_HTSQJL").addQuery("ID=", strHtsqId).detail();
            String isKaikou = "";
            String state = "";
            if (boHtsq != null) {
                isKaikou = boHtsq.getString("IS_KAIKOU");
                state = "1";
            } else {
                boHtsq = SDK.getBOAPI().query("BO_EU_TJHTGLP_SPD").addQuery("ID=", strHtsqId).detail();
                if (boHtsq != null) {
                    isKaikou = boHtsq.getString("IS_KAIKOU");
                    state = "0";
                }
            }
            if (boHtsq != null && "0".equals(state) && isYes(htzf)) {
                String htBindId = boHtsq.getString("BINDID");
                String revCompPk = boHtsq.getString("REV_COMP_PK");
                String sqlCustCode = DBSql.getString(
                        "select count(*) from BO_EU_TJHTGLS_QSF where bindid='" + sql(htBindId)
                                + "' and CUST_CODE='" + sql(strFkdwPk) + "'");
                if (!strFkdwPk.equals(revCompPk) && "0".equals(sqlCustCode)) {
                    throw new BPMNError("付款单位与合同签署方不符！");
                }
                if (!"冲销".equals(strJslx)) {
                    String payeeCard = boFkbx.getString("PAYEE_CARD");
                    String stateo = DBSql.getString(
                            "select COUNT(*) from BO_EU_TJHTGLS_QSF where CUST_CODE='" + sql(payeeCard)
                                    + "' and bindid='" + sql(htBindId) + "'");
                    String fklz = DBSql.getString(
                            "select count(1) from " + BO_YGPD + " where BUSINESS_TYPE like '%离职补偿%' and bindid='"
                                    + sql(bindId) + "'");
                    String cxlz = DBSql.getString(
                            "select count(1) from " + BO_YGRD + " where BUSINESS_TYPE like '%离职补偿%' and bindid='"
                                    + sql(bindId) + "'");
                    if ((!"0".equals(fklz) || !"0".equals(cxlz)) && "0".equals(stateo)) {
                        throw new BPMNError("PayeeError", "收款单位与合同签署方不符！");
                    }
                }
            }

            if (isYes(htzf) && !"冲销".equals(strJslx) && "1".equals(boFkbx.getString("PAYMENT_TYPE"))) {
                String strHtbh = boFkbx.getString("CONTRACT_NUMBER");
                BigDecimal bdHtamt = toDecimal(boFkbx.getString("CONTRACT_AMOUNT"));
                String conCategory = DBSql.getString(
                        "select distinct CON_CATEGORY from BO_TJ_HTSQJL where MA_CON_NO='" + sql(strHtbh)
                                + "' or CON_NO='" + sql(strHtbh) + "' ");
                if (!"1".equals(conCategory) && "0".equals(isKaikou)) {
                    String strJehj = DBSql.getString(
                            "SELECT SUM(FKJEHJ) AS FKJEHJ FROM ("
                                    + " SELECT SUM(CASE WHEN M.FKTYPE='1' THEN M.FKJEHJ ELSE (-1*M.FKJEHJ) END) AS FKJEHJ"
                                    + " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P WHERE M.BINDID=P.ID"
                                    + " AND (P.CONTROLSTATE='active' OR P.CONTROLSTATE='end') AND M.HTDH='" + sql(strHtbh) + "'"
                                    + " GROUP BY M.HTDH UNION ALL"
                                    + " SELECT SUM(CASE WHEN M.PAYMENT_TYPE='1' THEN M.TOTAL_PAYMENT ELSE (-1*M.TOTAL_PAYMENT) END)"
                                    + " FROM BO_EU_APMGT_DGM M,WFC_PROCESS P WHERE M.BINDID=P.ID"
                                    + " AND P.CONTROLSTATE='active' AND M.CONTRACT_NUMBER='" + sql(strHtbh) + "'"
                                    + " GROUP BY M.CONTRACT_NUMBER)");
                    String strJehjYG = DBSql.getString(
                            "SELECT SUM(CASE WHEN M.PAYMENT_TYPE='1' THEN M.TOTAL_PAYMENT ELSE (-1*M.TOTAL_PAYMENT) END) AS FKJEHJ"
                                    + " FROM BO_EU_APMGT_YGM M,WFC_PROCESS P WHERE M.BINDID=P.ID"
                                    + " AND (P.CONTROLSTATE='active' OR P.CONTROLSTATE='end')"
                                    + " AND M.CONTRACT_NUMBER='" + sql(strHtbh) + "' AND M.BINDID<>'" + sql(bindId) + "'"
                                    + " GROUP BY M.CONTRACT_NUMBER");
                    BigDecimal bdFkmx = toDecimal(strJehj).add(toDecimal(strJehjYG))
                            .add(toDecimal(boFkbx.getString("TOTAL_PAYMENT")));
                    if (bdHtamt.compareTo(bdFkmx) < 0) {
                        throw new BPMNError("ygApplyFormCompleteValidate02", "付款金额合计超过合同金额，请确认并修改后再提交！");
                    }
                }
            }
        }

        if (!UtilString.isEmpty(boFkbx.get("REMARKS"))) {
            // 备注
            String strSy = boFkbx.getString("REMARKS");
            List<RowMap> lsMgzf = DBSql.getMaps("select MINGANWZ from BO_TJ_MINGANWZ_DA where CLOSED=0", new Object[]{});
            String strMgzfMsg = "";
            if (lsMgzf != null) {
                for (int i = 0; i < lsMgzf.size(); i++) {
                    String strMgzf = lsMgzf.get(i).getString("MINGANWZ");
                    if (strSy.indexOf(strMgzf) != -1) {
                        strMgzfMsg = strMgzfMsg + strMgzf + "、";
                    }
                }
            }
            if (strMgzfMsg.length() > 0) {
                strMgzfMsg = strMgzfMsg.substring(0, strMgzfMsg.length() - 1);
                throw new BPMNError("ygApplyFormCompleteValidate01", "备注字段包含“" + strMgzfMsg + "”等敏感文字，删除后再提交！");
            }
        }
        // 工作经费
        if ("1".equals(boFkbx.get("YGGZJF"))) {
            String strYgbh = boFkbx.getString("PAYEE_NO");
            RowMap rmGzjf = DBSql.getMap(
                    "select * from BO_EU_RYFL_EDSY where EDSY_FLD2='" + sql(strYgbh) + "'",
                    new Object[]{});
            if (rmGzjf == null) {
                throw new BPMNError("ygApplyFormCompleteValidate02", "您没有可用的工作经费额度，工作经费字段不能选是！");
            }
            BigDecimal bdSqed = toDecimal(boFkbx.getString("TOTAL_PAYMENT"));
            BigDecimal bdFfed = toDecimal(rmGzjf.getString("EDSY_FLD3"));
            BigDecimal bdZyed = toDecimal(rmGzjf.getString("EDSY_FLD4"));
            BigDecimal remain = bdFfed.subtract(bdZyed).subtract(bdSqed);
            if (remain.compareTo(BigDecimal.ZERO) < 0) {
                throw new BPMNError("ygApplyFormCompleteValidate02",
                        "工作经费申请额度为" + bdSqed + ",超出剩余可用额度" + bdFfed.subtract(bdZyed) + ",请修改付款金额或工作经费字段后再提交！");
            }
            String purposeCnt = DBSql.getString(
                    "select count(1) from " + BO_YGPD + " where PURPOSE_PK='YT-LC040408-01' and bindid='"
                            + sql(bindId) + "'");
            if (!"0".equals(purposeCnt)) {
                throw new BPMNError("选择工作经费时不能选择此类用途！");
            }
        }

        String totalPayment = boFkbx.getString("TOTAL_PAYMENT");
        if (!"冲销".equals(strJslx) && (StringUtils.isEmpty(totalPayment) || "0".equals(totalPayment))) {
            throw new BPMNError("无付款金额！");
        }

        String paymentAccount = SDK.getRuleAPI().executeAtScript(
                "@sqlValue(select ACCTNO from BO_TJ_TJFRDW_DA where DEF='Y' and UNIFIED_CD='"
                        + sql(strFkdwPk) + "')");
        DBSql.update("update " + BO_YGM + " set PAYMENT_ACCOUNT='" + sql(paymentAccount)
                + "' where bindid='" + sql(bindId) + "'");
        return null;
    }

    private String fillBusinessAndProject(BO detail, JSONObject body, String yskm) throws Exception {
        String ywlx = checkRequired(body, "ywlx", "业务类型");
        RowMap ywlxMap = DBSql.getMap(
                "select XL_LV1_NM,XL_LV2_NM,XL_LV3_NM,XL_LV3_PK from BO_TJ_XJLLXM_DA "
                        + " where SFQY='1' and closed=0 and DJJZBS IN ('1','3','4','8','10','12','13') "
                        + " and XL_LV3_PK='" + sql(ywlx) + "' and (XL_LV2_PK='" + sql(yskm)
                        + "' or XL_LV2_PK in('SZ04','SZ05')) and XL_LV3_NM<>'业务退款'",
                new Object[]{});
        if (ywlxMap == null || ywlxMap.isEmpty()) {
            return "业务类型【" + ywlx + "】在预算科目【" + yskm + "】下级不存在";
        }

        detail.set("BUSINESS_TYPE", ywlxMap.getString("XL_LV3_NM"));
        detail.set("BUSINESS_TYPE_PK", ywlxMap.getString("XL_LV3_PK"));
        detail.set("XL_LV2_NM", ywlxMap.getString("XL_LV2_NM"));

        String xmmc = checkRequired(body, "xmmc", "项目名称");
        RowMap xmmcMap = DBSql.getMap(
                "select PRJNM1,PRJNM2,PRJNM3,PRJPK,PRJTYPE from VIEW_TJ_FYXM_DA where PRJPK='" + sql(xmmc) + "'",
                new Object[]{});
        if (xmmcMap == null || xmmcMap.isEmpty()) {
            return "项目名称【" + xmmc + "】不存在";
        }
        detail.set("ENTRY_NAME", xmmcMap.getString("PRJNM3"));
        detail.set("ENTRY_NAME_PK", xmmcMap.getString("PRJPK"));
        return null;
    }

    private void assertBusinessType(String name, String pk) throws BPMNError {
        int nameCnt = DBSql.getInt(
                "select COUNT(ID) AS BM_CNT from BO_TJ_XJLLXM_DA where SFQY='1' and closed=0 and XL_LV3_NM='"
                        + sql(name) + "'",
                "BM_CNT");
        if (nameCnt == 0) {
            throw new BPMNError("ygApplyFormCompleteValidate03", "业务类型" + name + "不匹配，请修改后再提交！");
        }
        int pkCnt = DBSql.getInt(
                "select COUNT(ID) AS BM_CNT from BO_TJ_XJLLXM_DA where SFQY='1' and closed=0 and XL_LV3_PK='"
                        + sql(pk) + "'",
                "BM_CNT");
        if (pkCnt == 0) {
            throw new BPMNError("ygApplyFormCompleteValidate03", "业务类型" + name + "不匹配，请修改后再提交！");
        }
    }

    private void rollbackCreated(String processBindId, String processInstanceId, String jbr) {
        if (StringUtils.isNotEmpty(processBindId)) {
            SDK.getBOAPI().removeByBindId(BO_YGM, processBindId);
            SDK.getBOAPI().removeByBindId(BO_YGPD, processBindId);
            SDK.getBOAPI().removeByBindId(BO_YGRD, processBindId);
        }
        if (StringUtils.isNotEmpty(processInstanceId) && StringUtils.isNotEmpty(jbr)) {
            SDK.getProcessAPI().deleteById(processInstanceId, jbr);
        }
    }

    private static boolean isYes(String value) {
        return "是".equals(value) || "1".equals(value);
    }

    private static BigDecimal toDecimal(String value) {
        if (StringUtils.isEmpty(value) || "null".equalsIgnoreCase(value.trim())) {
            return BigDecimal.ZERO;
        }
        try {
            return new BigDecimal(value.trim());
        } catch (NumberFormatException ex) {
            return BigDecimal.ZERO;
        }
    }

    private static String sql(String value) {
        if (value == null) {
            return "";
        }
        return value.replace("'", "''");
    }

    private static String checkRequired(JSONObject json, String key, String label) throws Exception {
        String value = json.getString(key);
        if (StringUtils.isEmpty(value)) {
            throw new Exception(label + "【" + key + "】不能为空");
        }
        return value;
    }

    private String checkSign(Map<String, Object> args) {
        String accessKey = args.get("accessKey") != null ? args.get("accessKey").toString() : null;
        String cmd = args.get("cmd") != null ? args.get("cmd").toString() : null;
        String timestamp = args.get("timestamp") != null ? args.get("timestamp").toString() : null;
        String sigMethod = args.get("sigMethod") != null ? args.get("sigMethod").toString() : null;
        String format = args.get("format") != null ? args.get("format").toString() : null;
        String sig = args.get("sig") != null ? args.get("sig").toString() : null;
        String data = args.get("data") != null ? args.get("data").toString() : null;
        if (!PARTNER_ACCESS_KEY.equals(accessKey)) {
            return error("非法调用者");
        }
        Map<String, String> params = new HashMap<String, String>();
        putIfNotNull(params, "data", data);
        params.put("cmd", cmd);
        params.put("access_key", accessKey);
        params.put("timestamp", timestamp);
        putIfNotNull(params, "sig_method", sigMethod);
        putIfNotNull(params, "format", format);
        String localSig = ApiUtils.makeSig(params, PARTNER_SECRET, null);
        return localSig.equals(sig) ? "true" : error("签名校验失败");
    }

    private void putIfNotNull(Map<String, String> map, String key, String value) {
        if (value != null && !value.trim().isEmpty()) {
            map.put(key, value);
        }
    }

    private static String success(Map<String, Object> data) {
        Map<String, Object> res = new HashMap<String, Object>(3);
        res.put("code", "200");
        res.put("message", "成功");
        if (data.get("djbh") != null) {
            res.put("djbh", data.get("djbh"));
        }
        return JSONObject.toJSONString(res);
    }

    private static String error(String msg) {
        Map<String, Object> res = new HashMap<String, Object>(6);
        res.put("code", "-1");
        res.put("message", msg);
        res.put("total", 0);
        res.put("pageIndex", 0);
        res.put("pageSize", 0);
        res.put("data", null);
        return JSONObject.toJSONString(res);
    }
}
