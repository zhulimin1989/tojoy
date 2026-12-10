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
import com.actionsoft.sdk.local.api.BOQueryAPI;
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
 * 朱利民 BPM-向外对旅途管家提供发起《员工付款与报销流程》 的接口
 */
@Controller(type = HandlerType.OPENAPI, apiName = "BpmSyncYGApi", desc = "财务中台-发起员工付款与报销流程数据接口API")
public class BpmSyncYGApiDeclare {

    private static final String PARTNER_ACCESS_KEY = "LTGJ";
    private static final String PARTNER_SECRET = "xR07DhKH9sP2k7aGz8mQ5wE1rT6yU";
    private static final Logger logger = LoggerFactory.getLogger(BpmSyncYGApiDeclare.class);

    // ================给BPM推送员工付款与报销单，自动办理员工付款与报销流程======================
    @Mapping(value = "BpmSyncYGApi.syncYGM")
    public String syncYGM(
            @Param(value = "data", required = true) String data,
            @Param(value = "access_key", required = true) String accessKey,
            @Param(value = "timestamp", required = true) String timestamp,
            @Param(value = "sig", required = true) String sig,
            @Param(value = "sig_method", required = true) String sigMethod,
            @Param(value = "format", required = true) String format
    ) {
        String processInstanceId = "";
        String bindid = "";
        String jbr = "";
        try {
            logger.info("旅途管家接口BpmSyncYGApi.syncYGM：-------" + data);
            JSONObject fkbxm = JSONObject.parseObject(data);

            Map<String, Object> args = new HashMap<>(7);
            args.put("accessKey", accessKey);
            args.put("timestamp", timestamp);
            args.put("sigMethod", sigMethod);
            args.put("format", format);
            args.put("sig", sig);
            args.put("cmd", "BpmSyncYGApi.syncYGM");
            args.put("data", data);

            // 1. 验签（必须加！）
            String checkResult = checkSign(args);
            if (!"true".equals(checkResult)) {
                return error("签名校验失败");
            }

            JSONArray fkbodys = fkbxm.getJSONArray("fkbodys");
            JSONArray cxbodys = fkbxm.getJSONArray("cxbodys");

            BigDecimal bdFkjehj = new BigDecimal("0.00");
            BigDecimal bdBxjehj = new BigDecimal("0.00");
            BO boDGM = new BO();
            BO boFks = new BO();
            BO boBxs = new BO();
            List lsFks = new ArrayList();
            List lsBxs = new ArrayList();

            // ==================== 【统一非空校验】 ====================
            // 必传字段
            jbr = checkRequired(fkbxm, "jbr", "经办人");
            String jbrSql = "select userid,userno,username from orguser where userid='" + jbr + "'";
            RowMap jbrMap = DBSql.getMap(jbrSql, new Object[]{});
            if (jbrMap != null && jbrMap.size() > 0) {
                boDGM.set("OPERATOR", jbr);
                boDGM.set("OPERATOR_NO", jbrMap.getString("userno"));

                String strDeptSql = "SELECT DEPARTMENTID FROM ORGUSER WHERE USERID='" + jbr + "'";
                String strDeptId = DBSql.getString(strDeptSql);
                String strPathName = SDK.getRuleAPI()
                        .executeAtScript("@departmentPathName(org," + strDeptId + ")");
                boDGM.set("OPERATOR_DEPARTMENT", strPathName);
            } else {
                return error("经办人【" + jbr + "】不存在");
            }

            String jsfs = checkRequired(fkbxm, "jsfs", "结算方式");
            boDGM.set("SETTLEMENT_METHOD", jsfs);

            boDGM.set("REMARKS", fkbxm.getString("remarks"));//20260811增加备注字段

            String contract_apply_id = checkRequired(fkbxm, "contract_apply_id", "合同申请ID");
            String apv_bindid = checkRequired(fkbxm, "apv_bindid", "审批单号ID");

            String htSql = "select m.spdh,m.MA_CON_NO,m.con_nm,m.con_amt,m.ZFPHJ_AMT,m.con_pty,m.CON_TYPE_NM " +
                    " from VIEW_EU_FKHTCD_INFO m where bindid='" + apv_bindid + "'  and m.ENDTIME is NOT NULL";
            RowMap htMap = DBSql.getMap(htSql, new Object[]{});

            if (htMap != null && htMap.size() > 0) {
                boDGM.set("CONTRACT_NUMBER", htMap.getString("spdh"));
                boDGM.set("CONTRACT_AMOUNT", htMap.getString("con_amt"));
                boDGM.set("CON_NM", htMap.getString("con_nm"));
                boDGM.set("ZFPHJ_AMT", htMap.getString("ZFPHJ_AMT"));
                boDGM.set("CON_TYPE_NM", htMap.getString("CON_TYPE_NM"));
                boDGM.set("CONTRACT_NUMBER_CHILD", htMap.getString("MA_CON_NO"));
                boDGM.set("CONTRACT_APPLY_ID", contract_apply_id);
                boDGM.set("APV_BINDID", apv_bindid);
            } else {
                return error("合同apv_bindid【" + apv_bindid + "】不存在");
            }

            String ywx = checkRequired(fkbxm, "ywx", "业务线");
            String ywxSql = "select YWX,SSJT,SSJTID from BO_EU_YWXWH where ywx='" + ywx + "'";
            RowMap ywxMap = DBSql.getMap(ywxSql, new Object[]{});

            if (ywxMap != null && ywxMap.size() > 0) {
                boDGM.set("YWX", ywx);
                boDGM.set("FKJT", ywxMap.getString("SSJTID"));
                boDGM.set("SSJT", ywxMap.getString("SSJT"));
            } else {
                return error("业务线【" + ywx + "】不存在");
            }

            String yskm = checkRequired(fkbxm, "yskm", "预算科目");
            String yskmSql = "select XL_LV2_PK,XL_LV2_nm,HTZF from BO_TJ_XJLLXM_DA where XL_LV2_PK='" + yskm + "' and  SFQY='1'";
            RowMap yskmMap = DBSql.getMap(yskmSql, new Object[]{});
            if (yskmMap != null && yskmMap.size() > 0) {
                boDGM.set("YSKM", yskmMap.getString("XL_LV2_nm"));
                boDGM.set("XL_LV1_CD", yskmMap.getString("XL_LV2_PK"));
                boDGM.set("HTZF", yskmMap.getString("HTZF"));
            } else {
                return error("预算科目【" + yskm + "】不存在");
            }

            String payee = checkRequired(fkbxm, "payee", "收款单位");
            String collection_account = checkRequired(fkbxm, "collection_account", "收款账号");
            String strGysSql = "select UNIFIED_CD,GYSNM,GYSACCTNO from VIEW_TJ_SKGYS_DA where UNIFIED_CD='" +
                    payee + "' and GYSACCTNO='" + collection_account + "'";
            RowMap skdwMap = DBSql.getMap(strGysSql, new Object[]{});

            if (skdwMap != null && skdwMap.size() > 0) {
                boDGM.set("PAYEE", skdwMap.getString("GYSNM"));
                boDGM.set("PAYEE_PK", skdwMap.getString("UNIFIED_CD"));
                boDGM.set("COLLECTION_ACCOUNT", skdwMap.getString("GYSACCTNO"));
            } else {
                return error("收款单位【" + payee + "】 或收款银行账号【" + collection_account + "】不存在");
            }

            String payment_unit = checkRequired(fkbxm, "payment_unit", "付款单位");
            String strFrSql = "select DISTINCT f.UNIFIED_CD,f.DEPARTMENTNAME,fy.ywx from BO_TJ_TJFRDW_DA f " +
                    " left join BO_EU_FRDW_YWX fy on f.UNIFIED_CD=fy.UNIFIED_CD " +
                    " where f.UNIFIED_CD='" + payment_unit + "' and fy.ywx='" + ywx + "' and f.CLOSED=0";
            RowMap fkdwMap = DBSql.getMap(strFrSql, new Object[]{});

            if (fkdwMap != null && fkdwMap.size() > 0) {
                boDGM.set("PAYMENT_UNIT", fkdwMap.getString("DEPARTMENTNAME"));
                boDGM.set("PAYMENT_UNIT_PK", fkdwMap.getString("UNIFIED_CD"));
                String strFkdwZHSql = "select DISTINCT UNIFIED_CD,ACCTNO,KHHNM from BO_TJ_TJFRDW_DA where UNIFIED_CD='" + payment_unit + "' and nvl(DEF,'')='Y' and CLOSED=0";
                RowMap fkdwYHZHMap = DBSql.getMap(strFkdwZHSql, new Object[]{});
                if (fkdwYHZHMap != null && fkdwYHZHMap.size() > 0) {
                    boDGM.set("PAYMENT_ACCOUNT", skdwMap.getString("ACCTNO"));
                }

            } else {
                return error("付款单位【" + payment_unit + "】不存在");
            }
            String payment_type = fkbxm.getString("payment_type");
            String reimbursement_type = fkbxm.getString("reimbursement_type");
            if (!"冲销".equals(jsfs)) {
                checkRequired(fkbxm, "payment_type", "付款类型");
                if (fkbodys == null || fkbodys.size() == 0) {
                    return error("付款明细不能为空");
                }
                if (cxbodys != null && cxbodys.size() > 0) {
                    checkRequired(fkbxm, "reimbursement_type", "报销类型");
                }
                if (!StringUtils.isEmpty(reimbursement_type)) {
                    if (cxbodys == null || cxbodys.size() == 0) {
                        return error("冲销明细不能为空");
                    }
                }
            } else {
                if ((!StringUtils.isEmpty(payment_type)) || (fkbodys != null && fkbodys.size() > 0)) {
                    return error("冲销时不应填写付款类型或付款明细");
                }
                checkRequired(fkbxm, "reimbursement_type", "报销类型");
                if (cxbodys == null || cxbodys.isEmpty()) {
                    return error("冲销明细不能为空");
                }
            }
            boDGM.set("PAYMENT_TYPE", payment_type);
            boDGM.set("REIMBURSEMENT_TYPE", reimbursement_type);

            // 旅途管家字段
            String callbackNotifyUrl = fkbxm.getString("callbackNotifyUrl");
            String callbackMethod = fkbxm.getString("callbackMethod");
            String businessExtraParam = fkbxm.getString("businessExtraParam");
            boDGM.set("CALLBACKNOTIFYURL", callbackNotifyUrl);
            boDGM.set("CALLBACKMETHOD", callbackMethod);
            boDGM.set("BUSINESSEXTRAPARAM", businessExtraParam);

            //付款明细
            if (fkbodys != null && fkbodys.size() > 0) {
                for (int i = 0; i < fkbodys.size(); i++) {
                    boFks = new BO();
                    JSONObject dgfkBody = fkbodys.getJSONObject(i);

                    String ywlx = checkRequired(dgfkBody, "ywlx", "业务类型");
                    String ywlxSql = "select XL_LV1_NM,XL_LV2_NM,XL_LV3_NM,XL_LV3_PK from BO_TJ_XJLLXM_DA " +
                            " where SFQY='1' and closed=0 and DJJZBS IN ('1','3','4','8','10','12','13') " +
                            " and XL_LV3_PK='" + ywlx + "' and (XL_LV2_PK='" + yskm + "' or  XL_LV2_PK in('SZ04','SZ05'))  and XL_LV3_NM<>'业务退款'";
                    RowMap ywlxMap = DBSql.getMap(ywlxSql, new Object[]{});

                    if (ywlxMap != null && ywlxMap.size() > 0) {
                        boFks.set("BUSINESS_TYPE", ywlxMap.getString("XL_LV3_NM"));
                        boFks.set("BUSINESS_TYPE_PK", ywlxMap.getString("XL_LV3_PK"));
                        boFks.set("XL_LV2_NM", ywlxMap.getString("XL_LV2_NM"));
                    } else {
                        return error("业务类型【" + ywlx + "】在预算科目【" + yskm + "】下级不存在");
                    }

                    String xmmc = checkRequired(dgfkBody, "xmmc", "项目名称");
                    String xmmcSql = " select PRJNM1,PRJNM2,PRJNM3,PRJPK,PRJTYPE from VIEW_TJ_FYXM_DA where PRJPK='" + xmmc + "'";
                    RowMap xmmcMap = DBSql.getMap(xmmcSql, new Object[]{});

                    if (xmmcMap != null && !xmmcMap.isEmpty()) {
                        boFks.set("ENTRY_NAME", xmmcMap.getString("PRJNM3"));
                        boFks.set("ENTRY_NAME_PK", xmmcMap.getString("PRJPK"));
                    } else {
                        return error("项目名称【" + xmmc + "】不存在");
                    }

                    String yt = checkRequired(dgfkBody, "yt", "用途");
                    String ytSql = " select FKYWYT_NM,DA_ID from BO_TJ_FKYWYT_DA where DA_ID='" + yt + "' and CLOSED=0";
                    RowMap ytMap = DBSql.getMap(ytSql, new Object[]{});

                    if (ytMap != null && !ytMap.isEmpty()) {
                        boFks.set("PURPOSE", ytMap.getString("FKYWYT_NM"));
                        boFks.set("PURPOSE_PK", ytMap.getString("DA_ID"));
                    } else {
                        return error("用途【" + yt + "】不存在");
                    }

                    String detailed_amount = checkRequired(dgfkBody, "detailed_amount", "付款明细金额");
                    boFks.set("DETAILED_AMOUNT", new BigDecimal(detailed_amount));

                    lsFks.add(boFks);
                    bdFkjehj = bdFkjehj.add(new BigDecimal(detailed_amount));
                }
            }

            //冲销明细
            if (cxbodys != null && cxbodys.size() > 0) {
                for (int i = 0; i < cxbodys.size(); i++) {
                    boBxs = new BO();
                    JSONObject dgcxBody = cxbodys.getJSONObject(i);

                    String ywlx = checkRequired(dgcxBody, "ywlx", "业务类型");
                    String ywlxSql = "select XL_LV1_NM,XL_LV2_NM,XL_LV3_NM,XL_LV3_PK from BO_TJ_XJLLXM_DA " +
                            " where SFQY='1' and closed=0 and DJJZBS IN ('1','3','4','8','10','12','13') " +
                            " and XL_LV3_PK='" + ywlx + "' and (XL_LV2_PK='" + yskm + "' or  XL_LV2_PK in('SZ04','SZ05'))  and XL_LV3_NM<>'业务退款'";
                    RowMap ywlxMap = DBSql.getMap(ywlxSql, new Object[]{});

                    if (ywlxMap != null && !ywlxMap.isEmpty()) {
                        boBxs.set("BUSINESS_TYPE", ywlxMap.getString("XL_LV3_NM"));
                        boBxs.set("BUSINESS_TYPE_PK", ywlxMap.getString("XL_LV3_PK"));
                        boBxs.set("XL_LV2_NM", ywlxMap.getString("XL_LV2_NM"));
                    } else {
                        return error("业务类型【" + ywlx + "】在预算科目【" + yskm + "】下级不存在");
                    }

                    String xmmc = checkRequired(dgcxBody, "xmmc", "项目名称");
                    String xmmcSql = " select PRJNM1,PRJNM2,PRJNM3,PRJPK,PRJTYPE from VIEW_TJ_FYXM_DA where PRJPK='" + xmmc + "'";
                    RowMap xmmcMap = DBSql.getMap(xmmcSql, new Object[]{});

                    if (xmmcMap != null && !xmmcMap.isEmpty()) {
                        boBxs.set("ENTRY_NAME", xmmcMap.getString("PRJNM3"));
                        boBxs.set("ENTRY_NAME_PK", xmmcMap.getString("PRJPK"));
                    } else {
                        return error("项目名称【" + xmmc + "】不存在");
                    }

                    String hsbm = checkRequired(dgcxBody, "hsbm", "核算部门");
                    String hsbmSql = " select DEPARTMENTNAME,UNIFIED_CD from VIEW_EU_CALCDEPT_DG " +
                            " where PARENT_ID<>'1' and PK_ORG='" + payment_unit + "' and UNIFIED_CD='" + hsbm + "'";
                    RowMap hsbmMap = DBSql.getMap(hsbmSql, new Object[]{});

                    if (hsbmMap != null && hsbmMap.size() > 0) {
                        boBxs.set("ACCOUNT_DEPARTMENT", hsbmMap.getString("DEPARTMENTNAME"));
                        boBxs.set("ACCOUNT_DEPARTMENT_PK", hsbmMap.getString("UNIFIED_CD"));
                    } else {
                        return error("核算部门【" + hsbmMap + "】不存在");
                    }

                    String detailed_amount = checkRequired(dgcxBody, "detailed_amount", "冲销明细金额");
                    boBxs.set("DETAILED_AMOUNT", new BigDecimal(detailed_amount));

                    logger.info("旅途管家接口BpmSyncYGApi.syncYGM：boBxs.detailed_amount---" + detailed_amount);

                    lsBxs.add(boBxs);
                    bdBxjehj = bdBxjehj.add(new BigDecimal(detailed_amount));
                    logger.info("旅途管家接口BpmSyncYGApi.syncYGM：bdBxjehj---" + bdBxjehj);
                }
            }

            boDGM.set("TOTAL_PAYMENT", bdFkjehj);
            boDGM.set("TOTAL_REIMBURSEMENT", bdBxjehj);
            logger.info("旅途管家接口BpmSyncYGApi.syncYGM：---保存单据处理前");

            if (boDGM != null) {
                logger.info("旅途管家接口BpmSyncYGApi.syncYGM：---保存单据处理中");
                String djbh = SDK.getRuleAPI().executeAtScript("@strAdd(ZF,@year(),@month(),@dayOfMonth(),@sequence(@date,4,0))");
                boDGM.set("DOCUMENT_NUMBER", djbh);
                logger.info("旅途管家接口BpmSyncYGApi.syncDGM单据编号：---" + djbh);

                UserContext uc = UserContext.fromUID(jbr);
                logger.info("旅途管家接口BpmSyncYGApi.syncYGM UserContext：---" + uc);
                String title = "【员工付款与报销】" + jbrMap.getString("username") + "的申请" + djbh + "(付款方:" + boDGM.getString("PAYMENT_UNIT") + "-收款方:" + boDGM.getString("PAYEE") + "-付款:" + bdFkjehj + "-报销:" + bdBxjehj + ")";
                logger.info("旅途管家接口BpmSyncYGApi.syncYGM title：---" + title);
                ProcessInstance processInstance = SDK.getProcessAPI().createProcessInstance(
                        "obj_38af3ac728c4486a984d1f07b21f7be9", jbr, title);
                logger.info("旅途管家接口BpmSyncYGApi.syncYGM processInstance：---" + processInstance.getId());
                TaskInstance taskInst = SDK.getProcessAPI().start(processInstance).fetchActiveTasks()
                        .get(0);
                logger.info("旅途管家接口BpmSyncYGApi.syncYGM taskInst：---" + taskInst.getId());
                SDK.getProcessAPI().setTrash(processInstance.getId(), false);
                SDK.getTaskAPI().setTrash(taskInst.getId(), false);

                SDK.getBOAPI().create("BO_EU_APMGT_YGM", boDGM, processInstance, uc);

                bindid = boDGM.getId();
                processInstanceId = processInstance.getId();
                if (lsFks.size() > 0) {
                    SDK.getBOAPI().create("BO_EU_APMGT_YGPD", lsFks, processInstance, uc);
                }
                if (lsBxs.size() > 0) {
                    SDK.getBOAPI().create("BO_EU_APMGT_YGRD", lsBxs, processInstance, uc);
                }

                logger.info("旅途管家接口BpmSyncYGApi.syncYGM 附件处理前应付管理模块");
                //附件
                JSONArray attachments = fkbxm.getJSONArray("attachments");
                StringBuffer fileNames = new StringBuffer();
                if (attachments != null && attachments.size() > 0) {
                    String appId = "com.awspaas.user.apps.tjapmgt";  // 你们BPM固定APPID
                    DCPluginProfile dcProfile = SDK.getDCAPI().getDCProfile(appId, "!form-ui-file-");

                    for (int i = 0; i < attachments.size(); i++) {
                        JSONObject attach = attachments.getJSONObject(i);
                        String fileName = attach.getString("fileName");
                        fileNames.append(fileName + "@@@@");
                        logger.info("旅途管家接口BpmSyncYGApi.syncYGM 附件处理fileName：" + fileName);
                        String fileStream = attach.getString("fileStream");
                        logger.info("旅途管家接口BpmSyncYGApi.syncYGM 附件处理fileStream：" + fileStream);

                        try {
                            // 1. Base64 → 字节数组
                            byte[] byteArray = new sun.misc.BASE64Decoder().decodeBuffer(fileStream);

                            // 2. 组装DC参数
                            JSONObject groupValue = new JSONObject();
                            groupValue.put("processInstId", processInstance.getId());      // BPM会自动赋值
                            groupValue.put("taskInstId", processInstance.getStartTaskInstId());
                            groupValue.put("boId", boDGM.getId());     // 主单据ID
                            groupValue.put("formFileId", "");
                            groupValue.put("boDefId", "278c1174-6409-470a-a216-e55ed9d31dfa"); // 主单据模型ID
                            groupValue.put("boItemName", "ATTACHMENT_NAME"); // ←你的附件字段
                            groupValue.put("remark", "旅途管家附件");

                            // 3. DC上下文
                            DCContext dc = new DCContext(
                                    UserContext.fromUID(jbr),
                                    dcProfile,
                                    appId,
                                    groupValue.toString(),
                                    "ATTACHMENT_NAME",  // ←你的附件字段
                                    fileName
                            );

                            // 4. 上传附件
                            boolean r = SDK.getDCAPI().write(new ByteArrayInputStream(byteArray), dc);

                        } catch (Exception e) {
                            return error("附件上传失败：" + e.getMessage());
                        }
                    }
                    boDGM.set("ATTACHMENT_NAME", fileNames.toString().substring(0, fileNames.length() - 4));
                    SDK.getBOAPI().update("BO_EU_APMGT_YGM", boDGM);
                }

                logger.info("旅途管家接口BpmSyncYGApi.syncYGM 附件处理后");

                String uncommit = fkbxm.getString("uncommit");
                if ((StringUtils.isEmpty(uncommit)) || (!"Y".equals(uncommit))) { //uncommit为是否不自动提交标识，如果为空 或者不为Y就自动提交；为Y就不自动提交，传到BPM是保存态

                    logger.info("旅途管家接口BpmSyncYGApi.syncYGM 提交前校验事件开始");
                    try {
                        logger.info("旅途管家接口BpmSyncYGApi.syncYGM 提交前try taskInst.getId():" + taskInst.getId() + "boDGM.getId():" + boDGM.getId() + "boDGM.getBindId():" + boDGM.getBindId() + "jbr:" + jbr);
                        this.validateTask(taskInst.getId(), boDGM.getId(), boDGM.getBindId());
                    } catch (Exception e) {
                        //如果提交前校验失败就删除已经生成的表单
                        SDK.getBOAPI().removeByBindId("BO_EU_APMGT_YGM", boDGM.getBindId());
                        SDK.getBOAPI().removeByBindId("BO_EU_APMGT_YGPD", boDGM.getBindId());
                        SDK.getBOAPI().removeByBindId("BO_EU_APMGT_YGRD", boDGM.getBindId());
                        SDK.getProcessAPI().deleteById(processInstance.getId(), jbr);
                        return error("提交前校验失败：" + e.getMessage());
                    }

                    logger.info("旅途管家接口BpmSyncYGApi.syncYGM 提交前校验事件结束");

                    logger.info("旅途管家接口BpmSyncYGApi.syncYGM taskInst.getId()：---" + taskInst.getId() + "+++jbr:" + jbr);

                    //自动结束任务
                    // 切换到目标应用
                    boolean sec = SDK.getTaskAPI().commitComment(taskInst.getId(), jbr, "提交", "", true);
                    ProcessExecuteQuery processExecuteQuery = SDK.getTaskAPI().completeTask(taskInst.getId(), jbr);

                    logger.info("旅途管家接口BpmSyncYGApi.syncYGM 提交结果" + processExecuteQuery);
                }

                // 7. 返回
                Map<String, Object> returnData = new HashMap<>();
                returnData.put("djbh", djbh);
                return success(returnData);
            }

        } catch (Exception e) {
            logger.info("旅途管家接口BpmSyncYGApi.syncYGM 异常：" + e.getMessage());
            if (!StringUtils.isNotEmpty(bindid)) {
                SDK.getBOAPI().removeByBindId("BO_EU_APMGT_YGM", bindid);
                SDK.getBOAPI().removeByBindId("BO_EU_APMGT_YGPD", bindid);
                SDK.getBOAPI().removeByBindId("BO_EU_APMGT_YGRD", bindid);
            }
            if ((!StringUtils.isNotEmpty(processInstanceId)) && (!StringUtils.isNotEmpty(jbr))) {
                SDK.getProcessAPI().deleteById(processInstanceId, jbr);
            }

            return error("系统异常：" + e.getMessage());
        }

        return null;
    }


    public String validateTask(String taskId, String id, String bindId) throws BPMNError {
        // 复制 FORM_COMPLETE_VALIDATE 监听器中的校验逻辑
        // 例如：检查子表记录数、业务数据完整性等
        // 校验失败返回错误信息，成功返回 null
        logger.info("旅途管家推送员工付款申请经办人提交时，进行流程表单办理前校验！");

        BO boFkbx = SDK.getBOAPI().get("BO_EU_APMGT_YGM", id);

        //结算方式
        String strJslx = boFkbx.getString("SETTLEMENT_METHOD");
        //String bindId =ctx.getProcessInstance().getId();
        if ("冲销".equals(strJslx)) {
            if (!UtilString.isEmpty(boFkbx.get("PAYMENT_TYPE"))) {
                throw new BPMNError("dgApplyFormCompleteValidate04", "冲销的场合请删除付款信息再提交！");
            } else {
                String cxsql = "SELECT * from  BO_EU_APMGT_YGPD  WHERE bindid='" + bindId + "'";
                List<RowMap> lsDgFkmx = DBSql.getMaps(cxsql);
                if (lsDgFkmx.size() > 0) {
                    throw new BPMNError("dgApplyFormCompleteValidate04", "冲销的场合请删除付款信息再提交！");
                }
            }
        } else {

            //收款账号
            String COLLECTION_ACCOUNT = boFkbx.getString("COLLECTION_ACCOUNT");
            if (COLLECTION_ACCOUNT == null || COLLECTION_ACCOUNT.isEmpty()) {
                throw new BPMNError("收款账号不能为空！");
            }
        }

        logger.info("Open Declaration com.awspaas.user.apps.tjapmgt.event.dgApplyFormCompleteValidateTH:准备校验核算部门！");

        String strFkdwPk = boFkbx.getString("PAYMENT_UNIT_PK");
        String sql = "SELECT * from  BO_EU_APMGT_YGRD  WHERE bindid='" + bindId + "'";
        logger.info("Open Declaration com.awspaas.user.apps.tjapmgt.event.dgApplyFormCompleteValidateTH——sql:" + sql);
        List<RowMap> dataList = DBSql.getMaps(sql);
        if (dataList != null && dataList.size() > 0) {
            for (RowMap rowMap : dataList) {

                String strHsbmNm = rowMap.getString("ACCOUNT_DEPARTMENT");
                String strHsbmPk = rowMap.getString("ACCOUNT_DEPARTMENT_PK");
                String strHsbmCkSql = "select COUNT(UNIFIED_CD) AS BM_CNT from BO_TJ_TJFRBM_DA where CLOSED=0 and UNIFIED_CD='"
                        + strHsbmPk + "' and PK_ORG='" + strFkdwPk + "'";
                logger.info("Open Declaration com.awspaas.user.apps.tjapmgt.event.dgApplyFormCompleteValidateTH——strHsbmCkSql:" + strHsbmCkSql);
                int iCkCnt = DBSql.getInt(strHsbmCkSql, "BM_CNT");
                if (iCkCnt == 0) {
                    throw new BPMNError("dgApplyFormCompleteValidate03", "核算部门" + strHsbmNm + "与付款单位不匹配，请修改后再提交！");
                }
                String BUSINESS_TYPE = rowMap.getString("BUSINESS_TYPE");
                String BUSINESS_TYPE_Sql = "select COUNT(ID) AS BM_CNT from BO_TJ_XJLLXM_DA  where SFQY='1' and closed=0  and XL_LV3_NM='" + BUSINESS_TYPE + "'";

                logger.info("Open Declaration com.awspaas.user.apps.tjapmgt.event.dgApplyFormCompleteValidateTH——BUSINESS_TYPE_Sql:" + BUSINESS_TYPE_Sql);
                int BUSINESS_TYPE_iCkCnt = DBSql.getInt(BUSINESS_TYPE_Sql, "BM_CNT");
                if (BUSINESS_TYPE_iCkCnt == 0) {
                    throw new BPMNError("dgApplyFormCompleteValidate03", "业务类型" + BUSINESS_TYPE + "不匹配，请修改后再提交！");
                }
                String BUSINESS_TYPE_PK = rowMap.getString("BUSINESS_TYPE_PK");
                String BUSINESS_TYPE_PK_Sql = "select COUNT(ID) AS BM_CNT from BO_TJ_XJLLXM_DA  where SFQY='1' and closed=0  and XL_LV3_PK='" + BUSINESS_TYPE_PK + "'";
                logger.info("Open Declaration com.awspaas.user.apps.tjapmgt.event.dgApplyFormCompleteValidateTH——BUSINESS_TYPE_PK_Sql:" + BUSINESS_TYPE_PK_Sql);
                int BUSINESS_TYPE_PK_iCkCnt = DBSql.getInt(BUSINESS_TYPE_PK_Sql, "BM_CNT");
                if (BUSINESS_TYPE_PK_iCkCnt == 0) {
                    throw new BPMNError("dgApplyFormCompleteValidate03", "业务类型" + BUSINESS_TYPE + "不匹配，请修改后再提交！");
                }
            }
        }


        sql = "SELECT * from  BO_EU_APMGT_YGPD  WHERE bindid='" + bindId + "'";
        logger.info("Open Declaration com.awspaas.user.apps.tjapmgt.event.dgApplyFormCompleteValidateTH——sql付款:" + sql);

        dataList = DBSql.getMaps(sql);
        if (dataList != null && dataList.size() > 0) {
            for (RowMap rowMap : dataList) {
                //
                String BUSINESS_TYPE = rowMap.getString("BUSINESS_TYPE");
                String BUSINESS_TYPE_Sql = "select COUNT(ID) AS BM_CNT from BO_TJ_XJLLXM_DA  where SFQY='1' and closed=0  and XL_LV3_NM='" + BUSINESS_TYPE + "'";
                logger.info("Open Declaration com.awspaas.user.apps.tjapmgt.event.dgApplyFormCompleteValidateTH——BUSINESS_TYPE_Sql付款:" + BUSINESS_TYPE_Sql);

                int BUSINESS_TYPE_iCkCnt = DBSql.getInt(BUSINESS_TYPE_Sql, "BM_CNT");
                if (BUSINESS_TYPE_iCkCnt == 0) {
                    throw new BPMNError("dgApplyFormCompleteValidate03", "业务类型" + BUSINESS_TYPE + "不匹配，请修改后再提交！");
                }
                String BUSINESS_TYPE_PK = rowMap.getString("BUSINESS_TYPE_PK");
                String BUSINESS_TYPE_PK_Sql = "select COUNT(ID) AS BM_CNT from BO_TJ_XJLLXM_DA  where SFQY='1' and closed=0  and XL_LV3_PK='" + BUSINESS_TYPE_PK + "'";

                logger.info("Open Declaration com.awspaas.user.apps.tjapmgt.event.dgApplyFormCompleteValidateTH——BUSINESS_TYPE_PK_Sql付款:" + BUSINESS_TYPE_PK_Sql);

                int BUSINESS_TYPE_PK_iCkCnt = DBSql.getInt(BUSINESS_TYPE_PK_Sql, "BM_CNT");
                if (BUSINESS_TYPE_PK_iCkCnt == 0) {
                    throw new BPMNError("dgApplyFormCompleteValidate03", "业务类型" + BUSINESS_TYPE + "不匹配，请修改后再提交！");
                }


            }
        }

        //经办人部门全路径
        String OPERATOR_DEPARTMENT = boFkbx.getString("OPERATOR_DEPARTMENT");
        //付款单位pk
        String PAYMENT_UNIT_PK = boFkbx.getString("PAYMENT_UNIT_PK");
//        //付款单位
//        String PAYMENT_UNIT = boFkbx.getString("PAYMENT_UNIT");
        //合同号
        String CONTRACT_NUMBER = boFkbx.getString("CONTRACT_NUMBER");

        logger.info("旅途管家提交前校验：——CONTRACT_NUMBER:" + CONTRACT_NUMBER + "PAYMENT_UNIT_PK:" + PAYMENT_UNIT_PK + "OPERATOR_DEPARTMENT:" + OPERATOR_DEPARTMENT + "bindId:" + bindId + "");

        String DGPD = DBSql.getString("select count(*) from BO_EU_APMGT_YGPD  where  bindId='" + bindId + "' ");
        String APMGT = DBSql.getString("select count(*) from BO_EU_APMGT_YGPD  where  bindId='" + bindId + "' AND  BUSINESS_TYPE_PK IN('LC040508','LC040519','LC040520','LC040521','LC040504','LC040503','LC040502','LC040518','LC040501','LC160106','LC040514','LC040512','LC040511','LC040507','LC040513','LC040517','LC040515','LC150102')  ");

        //合同支付 1:是 0：否
        String HTZF = boFkbx.getString("HTZF");
        if (HTZF.equals("是")) {
            if (CONTRACT_NUMBER == null || CONTRACT_NUMBER.isEmpty()) {
                if (DGPD.equals("0") || APMGT.equals("0")) {
                    throw new BPMNError("请选择合同号！");
                }
            }
        }

        String sqljy = "select count(*) from BO_TJ_TJFRDW_DA  where  UNIFIED_CD='" + PAYMENT_UNIT_PK + "' ";

        logger.info("旅途管家提交前校验：sqljy:" + sqljy);
        if (OPERATOR_DEPARTMENT.indexOf("企服总部") > -1 || OPERATOR_DEPARTMENT.indexOf("平台集团") > -1 || OPERATOR_DEPARTMENT.indexOf("网科集团") > -1) {
            sqljy = sqljy + " and UNIFIED_CD in (select UNIFIED_CD  from  BO_TJ_TJFRDW_DA  where JTNM ='企服总部' or JTNM ='平台集团'  or JTNM ='网科集团'  or JTNM ='开发集团' or JTNM ='孵化集团' )";
        } else {
            sqljy = sqljy + " and UNIFIED_CD in (select UNIFIED_CD  from  BO_TJ_TJFRDW_DA  where JTNM <>'企服总部' and JTNM <>'平台集团'  and JTNM <>'网科集团' and  JTNM <>'开发集团' and JTNM <>'孵化集团'  )";
        }

        String sate = DBSql.getString(sqljy);
        if (sate.equals("0")) {
            throw new BPMNError("当前经办人无该法人单位使用权限！");
        }

        //获取员工付款主表合同单ID
        String strHtsqId = boFkbx.getString("CONTRACT_APPLY_ID");
        if (strHtsqId == null || strHtsqId.isEmpty()) {
            //   return true;
        }
        logger.info("旅途管家提交前校验：strHtsqId:" + strHtsqId);
        //根据合同ID获取合同申请表
        BO boHtsq = SDK.getBOAPI().query("BO_TJ_HTSQJL").addQuery("ID=", strHtsqId).detail();
        //是否开口 0：否  1：是
        String IS_KAIKOU = "";
        //二合一：0 历史单据：1
        String state = "";

        if (boHtsq != null) {
            IS_KAIKOU = boHtsq.getString("IS_KAIKOU");
            state = "1";
        } else {
            boHtsq = (BO) ((BOQueryAPI) SDK.getBOAPI().query("BO_EU_TJHTGLP_SPD").addQuery("ID=", strHtsqId)).detail();
            if (boHtsq != null) {
                IS_KAIKOU = boHtsq.getString("IS_KAIKOU");
                state = "0";
            }
        }
        logger.info("旅途管家提交前校验：IS_KAIKOU`:" + IS_KAIKOU + "state:" + state);
        String bindid = boHtsq.getString("BINDID");
        //审核单位PK
        String REV_COMP_PK = boHtsq.getString("REV_COMP_PK");


        if (state.equals("0") && HTZF.equals("是")) {

            String sqlCUST_CODE = DBSql.getString("select count(*)  from   BO_EU_TJHTGLS_QSF  where  bindid='" + bindid + "'  and  CUST_CODE='" + PAYMENT_UNIT_PK + "'");
            //String  sqlPAYEE="select  COUNT(*)  from  BO_EU_TJHTGLS_ZFP  where PAYEE_PK='"+PAYMENT_UNIT_PK+"'  and bindid='"+bindid+"'";
            //String  stateo=DBSql.getString(sqlPAYEE);

            logger.info("旅途管家提交前校验：sqlCUST_CODE：" + sqlCUST_CODE);
            if (!REV_COMP_PK.equals(PAYMENT_UNIT_PK) && sqlCUST_CODE.equals("0")) {
                throw new BPMNError("付款单位与合同签署方不符！");
            }
        }
        //合同金额
        BigDecimal bdHtamt = new BigDecimal(boFkbx.getString("CONTRACT_AMOUNT"));


        //合同单号
        String strHtbh = boFkbx.getString("CONTRACT_NUMBER");
        if (!"冲销".equals(strJslx) && state.equals("0") && HTZF.equals("是")) {
            //收款单位
            String PAYEE_PK = boFkbx.getString("PAYEE_PK");
            String sqlPAYEE = "select  COUNT(*)  from  BO_EU_TJHTGLS_QSF  where CUST_CODE='" + PAYEE_PK + "'  and bindid='" + bindid + "'";
            String stateo = DBSql.getString(sqlPAYEE);
            logger.info("旅途管家提交前校验：stateo：" + stateo);
            //String  sqlPAYEE2="select  COUNT(*)  from  BO_EU_TJHTGLS_ZFP  where PAYEE_PK='"+PAYEE_PK+"'  and bindid='"+bindid+"'";
            //String  stateo2=DBSql.getString(sqlPAYEE2);
            if (stateo.equals("0")) {
                throw new BPMNError("PayeeError", "收款单位与合同资金不符！");
            }
        }


//        List<BO> lsYgBx = ctx.getBOQuery("BO_EU_APMGT_YGRD").list();
//        if (lsYgBx.size() > 0) {
//            String strFkdwPk = boFkbx.getString("PAYMENT_UNIT_PK");
//            for (BO boYgBx : lsYgBx) {
//                String strHsbmNm = boYgBx.getString("ACCOUNT_DEPARTMENT");
//                String strHsbmPk = boYgBx.getString("ACCOUNT_DEPARTMENT_PK");
//                String strHsbmCkSql = "select COUNT(UNIFIED_CD) AS BM_CNT from BO_TJ_TJFRBM_DA where CLOSED=0 and UNIFIED_CD='"
//                        + strHsbmPk + "' and PK_ORG='" + strFkdwPk + "'";
//                int iCkCnt = DBSql.getInt(strHsbmCkSql, "BM_CNT");
//                if (iCkCnt == 0) {
//                    throw new BPMNError("dgApplyFormCompleteValidate03", "核算部门" + strHsbmNm + "与付款单位不匹配，请修改后再提交！");
//                }
//            }
//        }

        if ("冲销".equals(strJslx)) {
            if (!UtilString.isEmpty(boFkbx.get("PAYMENT_TYPE"))) {
                throw new BPMNError("dgApplyFormCompleteValidate04", "冲销的场合请删除付款信息再提交！");
            } else {
                String cxsql = "SELECT * from  BO_EU_APMGT_YGPD  WHERE bindid='" + bindId + "'";
                List<RowMap> lsDgFkmx = DBSql.getMaps(cxsql);
                if (lsDgFkmx.size() > 0) {
                    throw new BPMNError("dgApplyFormCompleteValidate04", "冲销的场合请删除付款信息再提交！");
                }
            }
        }

        if (!UtilString.isEmpty(boFkbx.get("REMARKS"))) {
            String strSy = boFkbx.getString("REMARKS");
            String strMgzfSql = "select MINGANWZ from BO_TJ_MINGANWZ_DA where CLOSED=0";
            List<RowMap> lsMgzf = DBSql.getMaps(strMgzfSql, new Object[]{});
            String strMgzfMsg = "";
            for (RowMap rmMgzf : lsMgzf) {
                String strMgzf = rmMgzf.getString("MINGANWZ");
                if (strSy.indexOf(strMgzf) != -1) {
                    strMgzfMsg = strMgzfMsg + strMgzf;
                    strMgzfMsg = strMgzfMsg + "、";
                }
            }
            if (strMgzfMsg.length() > 0) {
                strMgzfMsg = strMgzfMsg.substring(0, strMgzfMsg.length() - 1);
                strMgzfMsg = "备注字段包含“" + strMgzfMsg + "”等敏感文字，删除后再提交！";
                throw new BPMNError("dgApplyFormCompleteValidate01", strMgzfMsg);
            }
        }
        logger.info("旅途管家提交前校验：YGGZJF：" + boFkbx.get("YGGZJF"));
        if ("1".equals(boFkbx.get("YGGZJF"))) {
            String strYgbh = boFkbx.getString("OPERATOR_NO");
            String strGzjfSql = "select * from BO_EU_RYFL_EDSY where EDSY_FLD2='" + strYgbh + "'";
            RowMap rmGzjf = DBSql.getMap(strGzjfSql, new Object[]{});
            if (rmGzjf != null) {
                BigDecimal bdSqed = new BigDecimal(boFkbx.getString("TOTAL_PAYMENT")); // 付款金额合计
                BigDecimal bdFfed = new BigDecimal(rmGzjf.getString("EDSY_FLD3")); // 发放额度
                BigDecimal bdZyed = new BigDecimal(rmGzjf.getString("EDSY_FLD4")); // 占用额度
                BigDecimal bdKyed = bdFfed.subtract(bdZyed); // 可用额度


                double TOTAL_PAYMENT = Double.parseDouble(boFkbx.getString("TOTAL_PAYMENT"));// 付款金额合计
                double EDSY_FLD3 = Double.parseDouble(rmGzjf.getString("EDSY_FLD3"));// 发放额度
                double EDSY_FLD4 = Double.parseDouble(rmGzjf.getString("EDSY_FLD4"));// 占用额度
                double EDSY_FLD6 = Double.parseDouble(rmGzjf.getString("EDSY_FLD6"));// 余额
                double EDSY_FLD7 = EDSY_FLD4 + TOTAL_PAYMENT;//本次累加占用
                double EDSY_FLD8 = EDSY_FLD3 - TOTAL_PAYMENT - EDSY_FLD4;//本次申请额度
//                DBSql.update("update  BO_EU_RYFL_EDSY  set  EDSY_FLD4='"+EDSY_FLD7+"'   where EDSY_FLD2='" + strYgbh + "'");
                if (EDSY_FLD8 < 0) {
                    String strMsg = "工作经费申请额度为" + bdSqed + ",超出剩余可用额度" + bdKyed + ",请修改付款金额或工作经费字段后再提交！";
                    throw new BPMNError("dgApplyFormCompleteValidate02", strMsg);
                }
            } else {
                throw new BPMNError("dgApplyFormCompleteValidate02", "您没有可用的工作经费额度，工作经费字段不能选是！");
            }

        } else {
            // 合同金额校验
            logger.info("旅途管家提交前校验：进入合同金额校验");
            String htSql = "select distinct CON_CATEGORY from VIEW_EU_TJHTGLP_SPD where id='" + strHtsqId + "' ";
            logger.info("旅途管家推送员工付款申请经办人提交校验htSql:" + htSql);
            String CON_CATEGORY = DBSql.getString(htSql);
            if (!"1".equals(CON_CATEGORY)) {
                if (!"冲销".equals(strJslx) && "1".equals(boFkbx.getString("PAYMENT_TYPE"))) {
                    String strJehjSql = "SELECT SUM(FKJEHJ) AS FKJEHJ FROM (" +
                            " SELECT SUM( CASE WHEN M.FKTYPE = '1' THEN M.FKJEHJ ELSE ( - 1 * M.FKJEHJ ) END ) AS FKJEHJ" +
                            " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P" +
                            " WHERE M.BINDID = P.ID" +
                            " AND ( P.CONTROLSTATE = 'active' OR P.CONTROLSTATE = 'end' )" +
                            " AND M.HTDH = '" + strHtbh + "'" +
                            " GROUP BY M.HTDH" +
                            " UNION ALL" +
                            " SELECT SUM( CASE WHEN M.PAYMENT_TYPE = '1' THEN M.TOTAL_PAYMENT ELSE ( - 1 * M.TOTAL_PAYMENT ) END ) AS FKJEHJ" +
                            " FROM BO_EU_APMGT_YGM M,WFC_PROCESS P" +
                            " WHERE M.BINDID = P.ID" +
                            " AND ( P.CONTROLSTATE = 'active'  OR P.CONTROLSTATE = 'end' ) " +
                            " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
                            " AND M.BINDID <> '" + bindId + "'" +
                            " GROUP BY M.CONTRACT_NUMBER )";

                    logger.info("旅途管家合同金额校验strJehjSql:" + strJehjSql);
                    String strJehjSqlYG =
                            " SELECT SUM( CASE WHEN M.PAYMENT_TYPE = '1' THEN M.TOTAL_PAYMENT ELSE ( - 1 * M.TOTAL_PAYMENT ) END ) AS FKJEHJ" +
                                    " FROM BO_EU_APMGT_YGM M,WFC_PROCESS P" +
                                    " WHERE M.BINDID = P.ID" +
                                    " AND ( P.CONTROLSTATE = 'active' OR P.CONTROLSTATE = 'end' ) " +
                                    " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
                                    " GROUP BY M.CONTRACT_NUMBER ";
                    logger.info("旅途管家合同金额校验strJehjSqlYG:" + strJehjSqlYG);

                    String strJehj = DBSql.getString(strJehjSql);
                    String strJehjYG = DBSql.getString(strJehjSqlYG);

                    BigDecimal bdFkmx = new BigDecimal("0");
                    if (strJehj == null || strJehj.isEmpty()) {
                        bdFkmx = new BigDecimal("0");
                    } else {

                        bdFkmx = new BigDecimal(strJehj);
                    }


                    if (strJehjYG == null || strJehjYG.isEmpty()) {
                        //   bdFkmx=new BigDecimal("0");
                    } else {

                        bdFkmx = bdFkmx.add(new BigDecimal(strJehjYG));
                    }

                    logger.info("com.awspaas.user.apps.tjapmgt.event.dgApplyFormCompleteValidate_strJehjSql:" + strJehjSql);
                    logger.info("com.awspaas.user.apps.tjapmgt.event.dgApplyFormCompleteValidate_strJehj:" + strJehj);
                    logger.info("com.awspaas.user.apps.tjapmgt.event.dgApplyFormCompleteValidate_strJehjYG:" + strJehjYG);
                    logger.info("com.awspaas.user.apps.tjapmgt.event.dgApplyFormCompleteValidate_bdHtamt:" + bdHtamt);
                    bdFkmx = bdFkmx.add(new BigDecimal(boFkbx.getString("TOTAL_PAYMENT")));


                    if ("0".equals(IS_KAIKOU)) {
                        //如果不是是开口合同并且是历史单据校验金额
                        if (bdHtamt.compareTo(bdFkmx) < 0) {
                            throw new BPMNError("dgApplyFormCompleteValidate02", "付款金额合计超过合同金额，请确认并修改后再提交！");
                        }
                    }
                }
            }
        }

        String TOTAL_PAYMENT = boFkbx.getString("TOTAL_PAYMENT");
        if (!strJslx.equals("冲销") && (TOTAL_PAYMENT.isEmpty() || TOTAL_PAYMENT.equals("0"))) {
            throw new BPMNError("无付款金额！");
        }

        String PAYMENT_ACCOUNT = SDK.getRuleAPI().executeAtScript("@sqlValue(select ACCTNO from  BO_TJ_TJFRDW_DA  where  DEF='Y'  and UNIFIED_CD='" + PAYMENT_UNIT_PK + "')");
        DBSql.update("update BO_EU_APMGT_YGM  set PAYMENT_ACCOUNT='" + PAYMENT_ACCOUNT + "' where  bindid='" + bindId + "'");
        String PAYMENT_UNIT = DBSql.getString("select  DEPARTMENTNAME  from  BO_TJ_TJFRDW_DA  where  UNIFIED_CD='" + PAYMENT_UNIT_PK + "'");
        DBSql.update("update BO_EU_APMGT_YGM  set PAYMENT_UNIT='" + PAYMENT_UNIT + "' where  bindid='" + bindId + "'");
        //return true;

        return null;
    }


    /**
     * 校验必传字段 非空
     */
    private static String checkRequired(JSONObject json, String key, String label) throws Exception {
        String value = json.getString(key);
        if (StringUtils.isEmpty(value)) {
            throw new Exception(label + "【" + key + "】不能为空");
        }
        return value;
    }

    // ====================== 验签 ======================
    private String checkSign(Map<String, Object> args) {
        String accessKey = args.get("accessKey") != null ? args.get("accessKey").toString() : null;
        String cmd = args.get("cmd") != null ? args.get("cmd").toString() : null;
        String timestamp = args.get("timestamp") != null ? args.get("timestamp").toString() : null;
        String sigMethod = args.get("sigMethod") != null ? args.get("sigMethod").toString() : null;
        String format = args.get("format") != null ? args.get("format").toString() : null;
        String sig = args.get("sig") != null ? args.get("sig").toString() : null;


        String startTime = args.get("startTime") != null ? args.get("startTime").toString() : null;
        String stopTime = args.get("stopTime") != null ? args.get("stopTime").toString() : null;
        String pageIndex = args.get("pageIndex") != null ? args.get("pageIndex").toString() : null;
        String pageSize = args.get("pageSize") != null ? args.get("pageSize").toString() : null;
        String system = args.get("system") != null ? args.get("system").toString() : null;

        String code = args.get("code") != null ? args.get("code").toString() : null;
        String jbr = args.get("jbr") != null ? args.get("jbr").toString() : null;
        String skdw = args.get("skdw") != null ? args.get("skdw").toString() : null;
        String fkdw = args.get("fkdw") != null ? args.get("fkdw").toString() : null;
        String data = args.get("data") != null ? args.get("data").toString() : null;

        if (!PARTNER_ACCESS_KEY.equals(accessKey)) {
            return error("非法调用者");
        }

        Map<String, String> params = new HashMap<>();

        // ======== 只有非null才放入签名参数 ========
        putIfNotNull(params, "startTime", startTime);
        putIfNotNull(params, "stopTime", stopTime);
        putIfNotNull(params, "pageIndex", pageIndex);
        putIfNotNull(params, "pageSize", pageSize);
        putIfNotNull(params, "code", code);
        putIfNotNull(params, "system", system);
        putIfNotNull(params, "jbr", jbr);
        putIfNotNull(params, "skdw", skdw);
        putIfNotNull(params, "fkdw", fkdw);
        putIfNotNull(params, "data", data);

        // 必传项
        params.put("cmd", cmd);
        params.put("access_key", accessKey);
        params.put("timestamp", timestamp);
        putIfNotNull(params, "sig_method", sigMethod);
        putIfNotNull(params, "format", format);

        // 生成签名并对比
        String localSig = ApiUtils.makeSig(params, PARTNER_SECRET, null);
        return localSig.equals(sig) ? "true" : error("签名校验失败");
    }

    // ======== 工具方法：非 null 才放入 map ========
    private void putIfNotNull(Map<String, String> map, String key, String value) {
        if (value != null && !value.trim().isEmpty()) {
            map.put(key, value);
        }
    }

    // ====================== 统一返回 ======================
    private String success(Map<String, Object> data) {
        Map<String, Object> res = new HashMap<>();
        res.put("code", "200");
        res.put("message", "成功");
        if (data.get("total") != null) {
            res.put("total", data.get("total"));
        }
        if (data.get("pageIndex") != null) {
            res.put("pageIndex", data.get("pageIndex"));
        }
        if (data.get("pageSize") != null) {
            res.put("pageSize", data.get("pageSize"));
        }
        if (data.get("list") != null) {
            res.put("data", data.get("list"));
        }
        if (data.get("djbh") != null) {
            res.put("djbh", data.get("djbh"));
        }
        return JSONObject.toJSONString(res);
    }

    private String error(String msg) {
        Map<String, Object> res = new HashMap<>();
        res.put("code", "-1");
        res.put("message", msg);
        res.put("total", 0);
        res.put("pageIndex", 0);
        res.put("pageSize", 0);
        res.put("data", null);
        return JSONObject.toJSONString(res);
    }
}