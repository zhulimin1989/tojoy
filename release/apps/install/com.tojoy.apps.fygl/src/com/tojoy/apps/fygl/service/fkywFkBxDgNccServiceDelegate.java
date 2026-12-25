package com.tojoy.apps.fygl.service;

import java.io.IOException;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.TimeUnit;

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
import com.tojoy.apps.fygl.Const.fyglConst;
import com.tojoy.apps.fygl.pojo.TJFourADeptPojo;
import com.tojoy.apps.fygl.util.DeptUtils;
import net.sf.json.JSONArray;
import okhttp3.MediaType;
import okhttp3.OkHttpClient;
import okhttp3.Request;
import okhttp3.RequestBody;
import okhttp3.Response;
import okhttp3.ResponseBody;

public class fkywFkBxDgNccServiceDelegate extends ServiceDelegate {

    @Override
    public String getDescription() {
        return "付款与报销单审批通过后，将单据数据同步到NCC";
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
            .connectTimeout(fyglConst.TIME_OF_DURATION, TimeUnit.SECONDS)
            .writeTimeout(fyglConst.TIME_OF_DURATION, TimeUnit.SECONDS)
            .readTimeout(fyglConst.TIME_OF_DURATION, TimeUnit.SECONDS)
            .build();

    @Override
    public boolean execute(ProcessExecutionContext ctx) throws Exception {
        JSONObject joFkbxMData = new JSONObject();
        BO boFkbxM = ctx.getBO("BO_TJ_YC_FKBX_M");
        // 应付组织（组织机构码）
        joFkbxMData.put("zfdw", boFkbxM.get("FKDW_PK"));
        // 员工身份证号
        joFkbxMData.put("sfzh", "");
        // 员工编码
        joFkbxMData.put("psncode", "");
        // 员工姓名
        joFkbxMData.put("psnname", "");
        // 员工银行账号
        joFkbxMData.put("psn_acc", "");
        // 供应商（纳税人识别号）
        joFkbxMData.put("supplier", boFkbxM.get("SKDW_PK"));
        // 供应商银行账号
        joFkbxMData.put("sup_acc", boFkbxM.get("SKDWZH"));
        // BPM单据日期
        joFkbxMData.put("djrq", boFkbxM.get("CREATEDATE"));
        // BPM单据编号
        joFkbxMData.put("djbh", boFkbxM.get("DJBH"));
        // 结算方式 （名称）
        joFkbxMData.put("jsfs", boFkbxM.get("JSFS"));
        // 核算部门 （编码）
        joFkbxMData.put("dept", boFkbxM.get("HSBM_PK"));
        // 事由
        joFkbxMData.put("sy", boFkbxM.get("FKSY"));
        // 合同编号
        joFkbxMData.put("htcode", boFkbxM.get("HTDH"));
        // 合同金额
        joFkbxMData.put("htmoney", boFkbxM.get("HTJE"));
        String strJbr = boFkbxM.getString("JBR");
        String strUserSql = "select USERNO,USERNAME from ORGUSER where USERID='" + strJbr + "'";
        RowMap rmUser = DBSql.getMap(strUserSql);
        // 经办人工号
        joFkbxMData.put("jbrcode", rmUser.getString("USERNO"));
        // 经办人姓名
        joFkbxMData.put("jbrname", rmUser.getString("USERNAME"));
        // 付款业务类型
        joFkbxMData.put("fktype", boFkbxM.get("FKTYPE"));
        // 应付业务类型
        joFkbxMData.put("yftype", boFkbxM.get("YFTYPE"));
        joFkbxMData.put("cnspr", SDK.getRuleAPI().executeAtScript("@getReviewerByFrdw(5," + boFkbxM.get("FKDW_PK") + ")")); // 出纳审批人
        // 出纳审批时间
        joFkbxMData.put("cnspsj", boFkbxM.get("UPDATEDATE"));
        // 付款账户
        joFkbxMData.put("fkyhzh", boFkbxM.get("FKDWZH"));
        // 业务线
        joFkbxMData.put("ywx", boFkbxM.get("YWX"));
        // 经办人部门全路径
        joFkbxMData.put("jbrbm", boFkbxM.get("JBRBM"));

        String fkjt = DBSql.getString(" SELECT DEPARTMENTNAME from ORGDEPARTMENT where ID=( SELECT  SSJT  from   BO_EU_YWXWH  where  YWX='" + boFkbxM.get("YWX") + "')");
        // 付款集团
        joFkbxMData.put("fkjt", fkjt);
        // 核算部门
        joFkbxMData.put("hsbm", boFkbxM.get("HSBM"));
        // 核算部门PK
        joFkbxMData.put("hsbm_pk", boFkbxM.get("HSBM_PK"));

        // 付款信息子表
        JSONArray jaFks = new JSONArray();
        List<BO> lsBoFksData = ctx.getBOQuery("BO_TJ_YC_FK_S").list();
        if (!lsBoFksData.isEmpty()) {
            for (BO boFks : lsBoFksData) {
                JSONObject joFksData = new JSONObject();
                if (boFks.getString("COST_TYPE_PK") == null || boFks.getString("COST_TYPE_PK").isEmpty()) {
                    // 业务类型
                    joFksData.put("fylx", boFks.get("YWZL"));
                } else {
                    // 费用类型
                    joFksData.put("fylx", boFks.get("COST_TYPE_PK"));
                }
                String strXjlmxxm = "";
                if (boFks.get("XJLMXXM_PK") != null) {
                    String[] arrXjlmxxm = boFks.getString("XJLMXXM_PK").split("\\|");
                    for (String strTmp1 : arrXjlmxxm) {
                        strXjlmxxm = strTmp1;
                    }
                }
                // 现金流量项目（def1）
                joFksData.put("xjllxm", strXjlmxxm);

                String strXmmc = "";
                if (boFks.get("XMMC_PK") != null) {
                    String[] arrXmmc = boFks.getString("XMMC_PK").split("\\|");
                    for (String strTmp2 : arrXmmc) {
                        strXmmc = strTmp2;
                    }
                }
                // 项目名称（def1）
                joFksData.put("xmmc", strXmmc);
                // 用途ID
                joFksData.put("yt", boFks.get("FKYT_PK"));
                // 用途
                joFksData.put("ytname", boFks.get("FKYT"));
                // 金额
                joFksData.put("money", boFks.get("FKMXJE"));
                // BPM子表主键
                joFksData.put("billbid", boFks.getId());
                jaFks.add(joFksData);
            }
        }

        // 报销冲账子表
        JSONArray jaBxs = new JSONArray();
        List<BO> lsBoBxsData = ctx.getBOQuery("BO_TJ_YC_BX_S").list();
        if (!lsBoBxsData.isEmpty()) {
            // 同一单据的多行往往核算部门相同，本次同步内缓存部门层级，避免重复查组织树
            Map<String, List<TJFourADeptPojo>> fourADeptCache = new HashMap<>(3);
            for (BO boBxs : lsBoBxsData) {
                JSONObject joBxsData = new JSONObject();
                String strZclrmx = "";
                if (boBxs.get("FZLRMXXM_PK") != null) {
                    String[] arrZclrmx = boBxs.getString("FZLRMXXM_PK").split("\\|");
                    for (String strTmp1 : arrZclrmx) {
                        strZclrmx = strTmp1;
                    }
                }
                // 资产负债利润明细项目（def1）
                joBxsData.put("zclrmx", strZclrmx);
                // 费用类型
                joBxsData.put("fylx", boBxs.get("COST_TYPE_PK"));
                String strXmmc = "";
                if (boBxs.get("XMMC_PK") != null) {
                    String[] arrXmmc = boBxs.getString("XMMC_PK").split("\\|");
                    for (String strTmp2 : arrXmmc) {
                        strXmmc = strTmp2;
                    }
                }
                // 项目名称（def1）
                joBxsData.put("xmmc", strXmmc);

                // 核算部门ID(BPM系统)
                String accountDepartmentPk = boBxs.get("ACCOUNT_DEPARTMENT_PK") == null ? null : boBxs.get("ACCOUNT_DEPARTMENT_PK").toString().trim();
                // 核算部门及上级部门4A层级（同一单据内按部门ID缓存）
                List<TJFourADeptPojo> fourADeptList = DeptUtils.getFourADeptListByBpmDeptId(accountDepartmentPk, fourADeptCache);
                // 核算部门ID(4A系统，取ORGDEPARTMENT.EXT1)
                joBxsData.put("dept", DeptUtils.getCurrentFourADeptId(fourADeptList));
                joBxsData.put("fourADeptList", fourADeptList);
                // 部门费用属性（当前部门没有值时取最近上级的值，直到根部门）
                joBxsData.put("dept_expense_attribute", DeptUtils.getCurrentDeptExpenseAttribute(fourADeptList));

                // 员工往来
                if ("员工往来".equals(boBxs.getString("FZLRMXXM"))) {
                    List<BO> lsBoYgwlData = ctx.getBOQuery("BO_TJ_YGWLMX").list();
                    if (!lsBoYgwlData.isEmpty()) {
                        for (BO boYgwl : lsBoYgwlData) {
                            // 员工身份证号
                            joBxsData.put("sfzh", boYgwl.get("SFZCD"));
                            // 员工工号
                            joBxsData.put("ygcode", boYgwl.get("YGBH"));
                            // 员工姓名
                            joBxsData.put("ygname", boYgwl.get("YGXM"));
                            // 往来明细金额
                            joBxsData.put("money", boYgwl.get("MXJE"));
                            // BPM子表主键
                            joBxsData.put("billbid", boYgwl.getId());
                            jaBxs.add(joBxsData);
                        }
                    }
                } else {
                    // 金额
                    joBxsData.put("money", boBxs.get("BXMXJE"));
                    // 主键
                    joBxsData.put("billbid", boBxs.getId());
                    jaBxs.add(joBxsData);
                }
            }
        }

        // 附件
        JSONArray jaFjs = new JSONArray();
        List<BO> lsBoFjData = ctx.getBOQuery("BO_TJ_YC_FKBX_F").list();
        if (!lsBoFjData.isEmpty()) {
            for (BO boFj : lsBoFjData) {
                JSONObject joFjData = new JSONObject();
                // 附件名称
                joFjData.put("filename", boFj.get("FJM"));
                // 附件url
                List<FormFile> lsFiles = SDK.getBOAPI().getFiles(boFj.getId(), "FJM");
                FormFile ffFile = lsFiles.get(0);
                DCContext dccFile = SDK.getBOAPI().getFileDCContext(ffFile);
                joFjData.put("fileurl", "单据_" + dccFile.getDownloadURL().substring(1));
                jaFjs.add(joFjData);
            }
        }

        lsBoFjData = ctx.getBOQuery("BO_TJ_YC_FKBX_M").list();
        if (!lsBoFjData.isEmpty()) {
            for (BO boFj : lsBoFjData) {
                if (!boFj.getString("ATTACHMENT_NAME").isEmpty()) {
                    JSONObject joFjData = new JSONObject();
                    String delimiter = boFj.getString("ATTACHMENT_NAME");
                    if (delimiter.contains("@@@@")) {
                        String[] parts = delimiter.split("@@@@");
                        int i = 0;
                        for (String part : parts) {
                            // 附件url
                            List<FormFile> lsFiles = SDK.getBOAPI().getFiles(boFj.getId(), "ATTACHMENT_NAME");
                            FormFile ffFile = lsFiles.get(i);
                            DCContext dccFile = SDK.getBOAPI().getFileDCContext(ffFile);
                            joFjData.put("fileurl", dccFile.getDownloadURL().substring(1));
                            // 附件名称
                            joFjData.put("filename", part);
                            jaFjs.add(joFjData);
                            i++;
                        }
                    } else {
                        List<FormFile> lsFiles = SDK.getBOAPI().getFiles(boFj.getId(), "ATTACHMENT_NAME");
                        FormFile ffFile = lsFiles.get(0);
                        joFjData.put("filename", boFj.get("ATTACHMENT_NAME")); // 附件名称
                        DCContext dccFile = SDK.getBOAPI().getFileDCContext(ffFile);
                        joFjData.put("fileurl", dccFile.getDownloadURL().substring(1));
                        jaFjs.add(joFjData);
                    }
                }
            }
        }

        // 合同附件
        String strLsHtfjSql = "select ID,CONTRACTNO,HTSMJ from BO_EU_HT_MAIN where CONTRACTNO='" + boFkbxM.get("HTDH")
                + "' and HTSMJ is not null";
        List<RowMap> lsLsHtfj = DBSql.getMaps(strLsHtfjSql);
        if (!lsLsHtfj.isEmpty()) {
            for (RowMap rmLsHtfj : lsLsHtfj) {
                JSONObject joLsHtfj = new JSONObject();
                joLsHtfj.put("filename", rmLsHtfj.get("HTSMJ")); // 附件名称
                // 附件url
                List<FormFile> lsLsHtFiles = SDK.getBOAPI().getFiles(rmLsHtfj.getString("ID"), "HTSMJ");
                FormFile ffLsHtFile = lsLsHtFiles.get(0);
                DCContext dccLsHtFile = SDK.getBOAPI().getFileDCContext(ffLsHtFile);
                joLsHtfj.put("fileurl", dccLsHtFile.getDownloadURL().substring(1));
                jaFjs.add(joLsHtfj);
            }
        }

        String strHtfjSql = "select ID,CON_NO,ARCHIVES_FILE from BO_TJ_HTSQJL where (MA_CON_NO='" + boFkbxM.get("HTDH")
                + "' or CON_NO='" + boFkbxM.get("HTDH") + "'" + ") and ARCHIVES_FILE is not null";
        List<RowMap> lsHtfj = DBSql.getMaps(strHtfjSql);
        if (!lsHtfj.isEmpty()) {
            for (RowMap rmHtfj : lsHtfj) {
                JSONObject joHtfj = new JSONObject();
                // 附件名称
                joHtfj.put("filename", rmHtfj.get("ARCHIVES_FILE"));
                // 附件url
                List<FormFile> lsHtFiles = SDK.getBOAPI().getFiles(rmHtfj.getString("ID"), "ARCHIVES_FILE");
                FormFile ffHtFile = lsHtFiles.get(0);
                DCContext dccHtFile = SDK.getBOAPI().getFileDCContext(ffHtFile);
                joHtfj.put("fileurl", dccHtFile.getDownloadURL().substring(1));
                jaFjs.add(joHtfj);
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
     * @param strRequestData 入参
     * @return NCC单据同步接口
     */
    private String syncSqdData(String strRequestData) throws IOException {
        MediaType mediaType = MediaType.parse("application/x-www-form-urlencoded");
        RequestBody body = RequestBody.create(mediaType, strRequestData);
        Request request = new Request.Builder().url(fyglConst.NCC_FYSQ_SJTB_URL).method("POST", body)
                .addHeader("Content-Type", "application/x-www-form-urlencoded").build();
        Response response = CLIENT.newCall(request).execute();
        try (ResponseBody responseBody = response.body()) {
            if (responseBody == null) {
                String errorMessage = "SyncDgDataToNcc1.0调用异常：返回内容为空";
                LogAPI.getLogger(this.getClass()).error(errorMessage);
                return errorMessage;
            }
            String jsonData = responseBody.string();
            if (UtilString.isEmpty(jsonData)) {
                String errorMessage = "SyncDgDataToNcc1.0调用异常：返回内容为空";
                LogAPI.getLogger(this.getClass()).error(errorMessage);
                return errorMessage;
            }
            JSONObject jsoUserData = JSON.parseObject(jsonData);
            if (jsoUserData == null) {
                String errorMessage = "SyncDgDataToNcc1.0调用异常：返回内容无法解析，" + jsonData;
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
                LogAPI.getLogger(this.getClass()).error("SyncDgDataToNcc1.0调用异常" + message);
                code = message;
            }
            return code;
        }
    }
}
