package com.awspaas.user.apps.tjapmgt.service;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.servicetask.ServiceDelegate;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.commons.formfile.model.delegate.FormFile;
import com.actionsoft.bpms.server.fs.DCContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.sdk.local.SDK;
import com.actionsoft.sdk.local.api.LogAPI;
import com.alibaba.fastjson.JSON;
import com.alibaba.fastjson.JSONObject;
import com.awspaas.user.apps.tjapmgt.util.DeptUtils;
import com.awspaas.user.apps.tjapmgt.util.tjapmgtConst;
import com.awspaas.user.apps.tjapmgt.vo.TJFourADeptVo;
import net.sf.json.JSONArray;
import okhttp3.*;

import java.io.IOException;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.TimeUnit;

public class syncTjapmgtDgDataToNcc extends ServiceDelegate {

    @Override
    public String getDescription() {
        return "同步对公付款单数据到NCC系统";
    }

    @Override
    public String getProvider() {
        return "张志东";
    }

    @Override
    public String getVersion() {
        return "1.0";
    }

    private static final OkHttpClient CLIENT = new OkHttpClient.Builder()
            .connectTimeout(tjapmgtConst.TIME_OF_DURATION, TimeUnit.SECONDS)
            .writeTimeout(tjapmgtConst.TIME_OF_DURATION, TimeUnit.SECONDS)
            .readTimeout(tjapmgtConst.TIME_OF_DURATION, TimeUnit.SECONDS)
            .build();

    @Override
    public boolean execute(ProcessExecutionContext ctx) throws Exception {
        JSONObject joFkbxMData = new JSONObject(40);

        // 对公付款主表
        BO boFkbxM = ctx.getBO("BO_EU_APMGT_DGM");
        // 应付组织（组织机构码）
        joFkbxMData.put("zfdw", boFkbxM.get("PAYMENT_UNIT_PK"));
        // 员工身份证号
        joFkbxMData.put("sfzh", "");
        // 员工编码
        joFkbxMData.put("psncode", "");
        // 员工姓名
        joFkbxMData.put("psnname", "");
        // 员工银行账号
        joFkbxMData.put("psn_acc", "");
        // 供应商（纳税人识别号）
        joFkbxMData.put("supplier", boFkbxM.get("PAYEE_PK"));
        // 供应商银行账号
        joFkbxMData.put("sup_acc", boFkbxM.get("COLLECTION_ACCOUNT"));
        // BPM单据日期
        joFkbxMData.put("djrq", boFkbxM.get("CREATEDATE"));
        // BPM单据编号
        joFkbxMData.put("djbh", boFkbxM.get("DOCUMENT_NUMBER"));
        // 结算方式 （名称）
        joFkbxMData.put("jsfs", boFkbxM.get("SETTLEMENT_METHOD"));
        // 摘要
        joFkbxMData.put("sy", boFkbxM.get("ABSTRACT"));
        // 合同编号
        joFkbxMData.put("htcode", boFkbxM.get("CONTRACT_NUMBER"));
        // 合同金额
        joFkbxMData.put("htmoney", boFkbxM.get("CONTRACT_AMOUNT"));
        String strJbr = boFkbxM.getString("OPERATOR");
        String strUserSql = "select USERNO,USERNAME from ORGUSER where USERID='" + strJbr + "'";
        RowMap rmUser = DBSql.getMap(strUserSql);
        // 经办人工号
        joFkbxMData.put("jbrcode", rmUser.getString("USERNO"));
        // 经办人姓名
        joFkbxMData.put("jbrname", rmUser.getString("USERNAME"));
        // 付款业务类型
        joFkbxMData.put("fktype", boFkbxM.get("PAYMENT_TYPE"));
        // 应付业务类型
        joFkbxMData.put("yftype", boFkbxM.get("REIMBURSEMENT_TYPE"));
        joFkbxMData.put("cnspr", SDK.getRuleAPI().executeAtScript("@getSpuserByZtfrgz(" + boFkbxM.get("PAYMENT_UNIT") + ",ZTGN002,FR02)")); // 出纳审批人
        // 出纳审批时间
        joFkbxMData.put("cnspsj", boFkbxM.get("UPDATEDATE"));
        // 是否外币
        joFkbxMData.put("wbflag", boFkbxM.get("WBFLAG"));
        // 备注
        joFkbxMData.put("remarks", boFkbxM.get("REMARKS"));
        // 付款账号
        joFkbxMData.put("fkyhzh", boFkbxM.get("PAYMENT_ACCOUNT"));
        // 业务线
        joFkbxMData.put("ywx", boFkbxM.get("YWX"));
        // 经办人部门全路径
        joFkbxMData.put("jbrbm", boFkbxM.get("OPERATOR_DEPARTMENT"));
        String fkjt = DBSql.getString(" SELECT  DEPARTMENTNAME  from   ORGDEPARTMENT  where  ID=( SELECT  SSJT  from   BO_EU_YWXWH  where  YWX='" + boFkbxM.get("YWX") + "')");
        // 付款集团
        joFkbxMData.put("fkjt", fkjt);

        // 付款信息子表
        JSONArray jaFks = new JSONArray();
        List<BO> lsBoFksData = ctx.getBOQuery("BO_EU_APMGT_DGPD").list();
        if (!lsBoFksData.isEmpty()) {
            for (BO boFks : lsBoFksData) {
                JSONObject joFksData = new JSONObject();
                // 业务类型
                joFksData.put("xjllxm", boFks.get("BUSINESS_TYPE_PK"));
                if (boFks.getString("COST_TYPE_PK") == null || boFks.getString("COST_TYPE_PK").isEmpty()) {
                    // 业务类型
                    joFksData.put("fylx", boFks.get("BUSINESS_TYPE_PK"));
                } else {
                    // 费用类型
                    joFksData.put("fylx", boFks.get("COST_TYPE_PK"));
                }
                // 项目名称
                joFksData.put("xmmc", boFks.get("ENTRY_NAME_PK"));
                // 用途ID
                joFksData.put("yt", boFks.get("PURPOSE_PK"));
                // 用途
                joFksData.put("ytname", boFks.get("PURPOSE"));
                // 金额
                joFksData.put("money", boFks.get("DETAILED_AMOUNT"));
                // BPM子表主键
                joFksData.put("billbid", boFks.getId());
                jaFks.add(joFksData);
            }
        }

        // 报销冲账子表
        JSONArray jaBxs = new JSONArray();
        List<BO> lsBoBxsData = ctx.getBOQuery("BO_EU_APMGT_DGRD").list();
        if (!lsBoBxsData.isEmpty()) {
            // 同一单据的多行往往核算部门相同，本次同步内缓存部门层级，避免重复查组织树
            Map<String, List<TJFourADeptVo>> fourADeptCache = new HashMap<>(3);
            for (BO boBxs : lsBoBxsData) {
                JSONObject joBxsData = new JSONObject(16);
                // 业务类型
                joBxsData.put("zclrmx", boBxs.get("BUSINESS_TYPE_PK"));
                // 费用类型
                joBxsData.put("fylx", boBxs.get("COST_TYPE_PK"));
                // 项目名称
                joBxsData.put("xmmc", boBxs.get("ENTRY_NAME_PK"));
                // 金额
                joBxsData.put("money", boBxs.get("DETAILED_AMOUNT"));
                // 主键
                joBxsData.put("billbid", boBxs.getId());
                // 核算部门ID(BPM系统)
                String accountDepartmentPk = boBxs.get("ACCOUNT_DEPARTMENT_PK") == null ? null : boBxs.get("ACCOUNT_DEPARTMENT_PK").toString().trim();
                // 核算部门及上级部门4A层级（同一单据内按部门ID缓存）
                List<TJFourADeptVo> fourADeptList = DeptUtils.getFourADeptListByBpmDeptId(accountDepartmentPk, fourADeptCache);
                // 核算部门ID(4A系统，取ORGDEPARTMENT.EXT1)
                joBxsData.put("dept", DeptUtils.getCurrentFourADeptId(fourADeptList));
                joBxsData.put("fourADeptList", fourADeptList);
                // 部门费用属性（当前部门没有值时取最近上级的值，直到根部门）
                joBxsData.put("dept_expense_attribute", DeptUtils.getCurrentDeptExpenseAttribute(fourADeptList));
                jaBxs.add(joBxsData);
            }
        }
        // 附件
        JSONArray jaFjs = new JSONArray();
        List<FormFile> lsFF = SDK.getBOAPI().getFiles(boFkbxM.getId(), "ATTACHMENT_NAME");
        if (!lsFF.isEmpty()) {
            for (int m = 0; m < lsFF.size(); m++) {
                JSONObject joFjData = new JSONObject();
                FormFile iform = lsFF.get(m);
                DCContext dccFile = SDK.getBOAPI().getFileDCContext(iform);
                // 附件名称
                joFjData.put("filename", "单据_" + dccFile.getFileName());
                joFjData.put("fileurl", dccFile.getDownloadURL().substring(1));
                jaFjs.add(joFjData);
            }
        }

        // 合同附件
        String strLsHtfjSql = "select ID,SPDH,ORIG_FILE,OTH_FILE,ARCHIVES_FILE,QZSPFJ from VIEW_EU_TJHTGLP_SPD  where SPDH='" + boFkbxM.get("CONTRACT_NUMBER")
                + "' and (ORIG_FILE is not null or OTH_FILE is not null or ARCHIVES_FILE is not null or QZSPFJ is not null)";
        List<RowMap> lsLsHtfj = DBSql.getMaps(strLsHtfjSql);
        if (!lsLsHtfj.isEmpty()) {
            for (RowMap rmLsHtfj : lsLsHtfj) {
                if (!UtilString.isEmpty(rmLsHtfj.get("ORIG_FILE"))) {
                    // 附件url
                    List<FormFile> lsLsHtFiles = SDK.getBOAPI().getFiles(rmLsHtfj.getString("ID"), "ORIG_FILE");
                    if (!lsLsHtFiles.isEmpty()) {
                        for (int m = 0; m < lsLsHtFiles.size(); m++) {
                            JSONObject joFjData = new JSONObject();
                            FormFile iform = lsLsHtFiles.get(m);
                            DCContext dccFile = SDK.getBOAPI().getFileDCContext(iform);
                            // 附件名称
                            joFjData.put("filename", dccFile.getFileName());
                            joFjData.put("fileurl", dccFile.getDownloadURL().substring(1));
                            jaFjs.add(joFjData);
                        }
                    }
                }
                if (!UtilString.isEmpty(rmLsHtfj.get("OTH_FILE"))) {
                    // 附件url
                    List<FormFile> lsLsHtFiles = SDK.getBOAPI().getFiles(rmLsHtfj.getString("ID"), "OTH_FILE");
                    if (!lsLsHtFiles.isEmpty()) {
                        for (int m = 0; m < lsLsHtFiles.size(); m++) {
                            JSONObject joFjData = new JSONObject();
                            FormFile iform = lsLsHtFiles.get(m);
                            DCContext dccFile = SDK.getBOAPI().getFileDCContext(iform);
                            // 附件名称
                            joFjData.put("filename", dccFile.getFileName());
                            joFjData.put("fileurl", dccFile.getDownloadURL().substring(1));
                            jaFjs.add(joFjData);
                        }
                    }
                }
                lsFF = SDK.getBOAPI().getFiles(boFkbxM.getId(), "QZSPFJ");
                if (!lsFF.isEmpty()) {
                    for (int m = 0; m < lsFF.size(); m++) {
                        JSONObject joFjData = new JSONObject();
                        FormFile iform = lsFF.get(m);
                        DCContext dccFile = SDK.getBOAPI().getFileDCContext(iform);
                        // 附件名称
                        joFjData.put("filename", dccFile.getFileName());
                        joFjData.put("fileurl", dccFile.getDownloadURL().substring(1));
                        jaFjs.add(joFjData);
                    }
                }
                lsFF = SDK.getBOAPI().getFiles(boFkbxM.getId(), "FP");
                if (!lsFF.isEmpty()) {
                    for (int m = 0; m < lsFF.size(); m++) {
                        JSONObject joFjData = new JSONObject();
                        FormFile iform = lsFF.get(m);
                        DCContext dccFile = SDK.getBOAPI().getFileDCContext(iform);
                        joFjData.put("filename", dccFile.getFileName()); // 附件名称
                        joFjData.put("fileurl", dccFile.getDownloadURL().substring(1));
                        jaFjs.add(joFjData);
                    }
                }
                lsFF = SDK.getBOAPI().getFiles(boFkbxM.getId(), "ARCHIVES_FILE");
                if (!lsFF.isEmpty()) {
                    for (int m = 0; m < lsFF.size(); m++) {
                        JSONObject joFjData = new JSONObject();
                        FormFile iform = lsFF.get(m);
                        DCContext dccFile = SDK.getBOAPI().getFileDCContext(iform);
                        // 附件名称
                        joFjData.put("filename", dccFile.getFileName());
                        joFjData.put("fileurl", dccFile.getDownloadURL().substring(1));
                        jaFjs.add(joFjData);
                    }
                }
            }
        }

        String strHtfjSql = "select ID,CON_NO,ARCHIVES_FILE,OTH_FILE from BO_TJ_HTSQJL where (MA_CON_NO='" + boFkbxM.get("CONTRACT_NUMBER")
                + "' or CON_NO='" + boFkbxM.get("CONTRACT_NUMBER") + "'" + ") and (ARCHIVES_FILE is not null or OTH_FILE is not null)";
        List<RowMap> lsHtfj = DBSql.getMaps(strHtfjSql);
        if (!lsHtfj.isEmpty()) {
            for (RowMap rmHtfj : lsHtfj) {
                JSONObject joHtfj = new JSONObject();
                if (!UtilString.isEmpty(rmHtfj.get("ARCHIVES_FILE"))) {
                    // 附件名称
                    joHtfj.put("filename", rmHtfj.get("ARCHIVES_FILE"));
                    // 附件url
                    List<FormFile> lsHtFiles = SDK.getBOAPI().getFiles(rmHtfj.getString("ID"), "ARCHIVES_FILE");
                    FormFile ffHtFile = lsHtFiles.get(0);
                    DCContext dccHtFile = SDK.getBOAPI().getFileDCContext(ffHtFile);
                    joHtfj.put("fileurl", dccHtFile.getDownloadURL().substring(1));
                    jaFjs.add(joHtfj);
                }
                joHtfj = new JSONObject();
                if (!UtilString.isEmpty(rmHtfj.get("OTH_FILE"))) {
                    // 附件名称
                    joHtfj.put("filename", rmHtfj.get("OTH_FILE"));
                    // 附件url
                    List<FormFile> lsHtFiles = SDK.getBOAPI().getFiles(rmHtfj.getString("ID"), "OTH_FILE");
                    FormFile ffHtFile = lsHtFiles.get(0);
                    DCContext dccHtFile = SDK.getBOAPI().getFileDCContext(ffHtFile);
                    joHtfj.put("fileurl", dccHtFile.getDownloadURL().substring(1));
                    jaFjs.add(joHtfj);
                }
            }
        }

        // 付款明细信息
        joFkbxMData.put("fkbodys", jaFks);
        // 应付明细信息
        joFkbxMData.put("yfbodys", jaBxs);
        // 附件信息
        joFkbxMData.put("annexs", jaFjs);

        JSONObject joParaData = new JSONObject();
        joParaData.put("data", joFkbxMData);
        joParaData.put("billtype", "yf");
        // 调用NCC单据同步接口
        String strCode = syncSqdData(joParaData.toString());
        if ("0".equals(strCode)) {
            return true;
        } else {
            throw new Exception(strCode);
        }
    }

    /**
     * @param strRequestData 请求入参
     * @return NCC单据同步接口
     */
    private String syncSqdData(String strRequestData) throws IOException {
        MediaType mediaType = MediaType.parse("application/x-www-form-urlencoded");
        RequestBody body = RequestBody.create(mediaType, strRequestData);
        Request request = new Request.Builder().url(tjapmgtConst.NCC_FYSQ_SJTB_URL).method("POST", body)
                .addHeader("Content-Type", "application/x-www-form-urlencoded").build();
        Response response = CLIENT.newCall(request).execute();
        try (ResponseBody responseBody = response.body()) {
            if (responseBody == null) {
                String errorMessage = "SyncDgDataToNcc调用异常：返回内容为空";
                LogAPI.getLogger(this.getClass()).error(errorMessage);
                return errorMessage;
            }
            String jsonData = responseBody.string();
            if (UtilString.isEmpty(jsonData)) {
                String errorMessage = "SyncDgDataToNcc调用异常：返回内容为空";
                LogAPI.getLogger(this.getClass()).error(errorMessage);
                return errorMessage;
            }
            JSONObject jsoUserData = JSON.parseObject(jsonData);
            if (jsoUserData == null) {
                String errorMessage = "SyncDgDataToNcc调用异常：返回内容无法解析，" + jsonData;
                LogAPI.getLogger(this.getClass()).error(errorMessage);
                return errorMessage;
            }
            // 返回状态码
            String code = jsoUserData.getString("success");
            if (!"0".equals(code)) {
                String message = jsoUserData.getString("message");
                if (UtilString.isEmpty(message)) {
                    message = jsonData;
                }
                LogAPI.getLogger(this.getClass()).error("SyncDgDataToNcc调用异常" + message);
                code = message;
            }
            return code;
        }
    }

}
