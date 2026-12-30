package com.tojoy.apps.fygl.job;

import java.io.IOException;
import java.util.List;
import java.util.concurrent.TimeUnit;

import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.commons.formfile.model.delegate.FormFile;
import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.bpms.server.fs.DCContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;
import com.actionsoft.sdk.local.api.LogAPI;
import com.alibaba.fastjson.JSON;
import com.alibaba.fastjson.JSONObject;
import com.tojoy.apps.fygl.Const.fyglConst;
import net.sf.json.JSONArray;
import okhttp3.MediaType;
import okhttp3.OkHttpClient;
import okhttp3.Request;
import okhttp3.RequestBody;
import okhttp3.Response;

public class mvLsCxData implements IJob {

    @Override
    public void execute(JobExecutionContext arg0) throws JobExecutionException {
        String strSql = "select * from BO_TJ_YC_FKBX_M where DJBH in" + fyglConst.LS_CX_DJ_MX;
        List<RowMap> lsBo = DBSql.getMaps(strSql);
        for (RowMap boFkbxM : lsBo) {
            JSONObject joFkbxMData = new JSONObject();
            String strDjrq = boFkbxM.getString("CREATEDATE");
            if (strDjrq == null) {
                strDjrq = "";
            } else if (strDjrq.endsWith(".0")) {
                strDjrq = strDjrq.substring(0, strDjrq.length() - 2);
            }
            // 应付组织（组织机构码）
            joFkbxMData.put("zfdw", boFkbxM.get("FKDW_PK"));
            joFkbxMData.put("sfzh", ""); // 员工身份证号
            joFkbxMData.put("psncode", ""); // 员工编码
            joFkbxMData.put("psnname", ""); // 员工姓名
            joFkbxMData.put("psn_acc", ""); // 员工银行账号
            joFkbxMData.put("supplier", boFkbxM.get("SKDW_PK")); // 供应商（纳税人识别号）
            joFkbxMData.put("sup_acc", boFkbxM.get("SKDWZH")); // 供应商银行账号
            joFkbxMData.put("djrq", strDjrq); // BPM单据日期
            joFkbxMData.put("djbh", boFkbxM.get("DJBH")); // BPM单据编号
            joFkbxMData.put("jsfs", boFkbxM.get("JSFS")); // 结算方式 （名称）
            joFkbxMData.put("dept", boFkbxM.get("HSBM_PK")); // 核算部门 （编码）
            joFkbxMData.put("sy", boFkbxM.get("FKSY")); // 事由
            joFkbxMData.put("htcode", boFkbxM.get("HTDH")); // 合同编号
            joFkbxMData.put("htmoney", boFkbxM.get("HTJE")); // 合同金额
            String strJbr = boFkbxM.getString("JBR");
            String strUserSql = "select USERNO,USERNAME from ORGUSER where USERID=?";
            RowMap rmUser = DBSql.getMap(strUserSql, new Object[]{strJbr});
            joFkbxMData.put("jbrcode", rmUser == null ? "" : rmUser.getString("USERNO")); // 经办人工号
            joFkbxMData.put("jbrname", rmUser == null ? "" : rmUser.getString("USERNAME")); // 经办人姓名
            joFkbxMData.put("fktype", boFkbxM.get("FKTYPE")); // 付款业务类型
            joFkbxMData.put("yftype", boFkbxM.get("YFTYPE")); // 应付业务类型
            // 付款信息
            JSONArray jaFks = new JSONArray();
            String strFkSql = "select * from BO_TJ_YC_FK_S where BINDID='" + boFkbxM.get("BINDID") + "'";
            List<RowMap> lsBoFksData = DBSql.getMaps(strFkSql, new Object[]{});
            if (!lsBoFksData.isEmpty()) {
                for (RowMap boFks : lsBoFksData) {
                    JSONObject joFksData = new JSONObject();
//					joFksData.put("type", boFks.get("YWZL")); // 业务类型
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
                    joFksData.put("xmmc", strXmmc); // 项目名称（def1）
                    // 用途
                    joFksData.put("yt", boFks.get("FKYT_PK"));
                    // 金额
                    joFksData.put("money", boFks.get("FKMXJE"));
                    // BPM子表主键
                    joFksData.put("billbid", boFks.get("ID"));
                    jaFks.add(joFksData);
                }
            }

            // 报销冲账
            JSONArray jaBxs = new JSONArray();
            String strBxSql = "select * from BO_TJ_YC_BX_S where BINDID='" + boFkbxM.get("BINDID") + "'";
            List<RowMap> lsBoBxsData = DBSql.getMaps(strBxSql, new Object[]{});
            if (!lsBoBxsData.isEmpty()) {
                for (RowMap boBxs : lsBoBxsData) {
                    JSONObject joBxsData = new JSONObject();
//					joBxsData.put("type", boBxs.get("YWZL")); // 业务类型
                    String strZclrmx = "";
                    if (boBxs.get("FZLRMXXM_PK") != null) {
                        String[] arrZclrmx = boBxs.getString("FZLRMXXM_PK").split("\\|");
                        for (String strTmp1 : arrZclrmx) {
                            strZclrmx = strTmp1;
                        }
                    }
                    // 资产负债利润明细项目（def1）
                    joBxsData.put("zclrmx", strZclrmx);
                    String strXmmc = "";
                    if (boBxs.get("XMMC_PK") != null) {
                        String[] arrXmmc = boBxs.getString("XMMC_PK").split("\\|");
                        for (String strTmp2 : arrXmmc) {
                            strXmmc = strTmp2;
                        }
                    }
                    // 项目名称（def1）
                    joBxsData.put("xmmc", strXmmc);
                    // 金额
                    joBxsData.put("money", boBxs.get("BXMXJE"));
                    // BPM子表主键
                    joBxsData.put("billbid", boBxs.get("ID"));
                    jaBxs.add(joBxsData);
                }
            }

            // 附件
            JSONArray jaFjs = new JSONArray();
            String strFSql = "select * from BO_TJ_YC_FKBX_F where BINDID='" + boFkbxM.get("BINDID") + "'";
            List<RowMap> lsBoFjData = DBSql.getMaps(strFSql, new Object[]{});
            if (!lsBoFjData.isEmpty()) {
                for (RowMap boFj : lsBoFjData) {
                    JSONObject joFjData = new JSONObject();
                    // 附件名称
                    joFjData.put("filename", boFj.get("FJM"));
                    // 附件url
                    List<FormFile> lsFiles = SDK.getBOAPI().getFiles(boFj.getString("ID"), "FJM");
                    if (lsFiles == null || lsFiles.isEmpty()) {
                        continue;
                    }
                    FormFile ffFile = lsFiles.get(0);
                    if (ffFile == null) {
                        continue;
                    }
                    DCContext dccFile = SDK.getBOAPI().getFileDCContext(ffFile);
                    if (dccFile == null) {
                        continue;
                    }
                    String strDownloadUrl = dccFile.getDownloadURL();
                    joFjData.put("fileurl", strDownloadUrl == null ? "" : (strDownloadUrl.startsWith("/") ? strDownloadUrl.substring(1) : strDownloadUrl));
                    jaFjs.add(joFjData);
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
            try {
                syncSqdData(joParaData.toString());
            } catch (IOException e) {
                System.out.println(e);
            }
        }
    }

    /**
     * @param strRequestData 入参
     * @return NCC单据同步接口
     */
    private String syncSqdData(String strRequestData) throws IOException {
        // System.out.println("SyncAbstractServlet入参" + strRequestData);
        OkHttpClient client = new OkHttpClient().newBuilder()
                .connectTimeout(fyglConst.TIME_OF_DURATION, TimeUnit.SECONDS)
                .writeTimeout(fyglConst.TIME_OF_DURATION, TimeUnit.SECONDS)
                .readTimeout(fyglConst.TIME_OF_DURATION, TimeUnit.SECONDS).build();
        MediaType mediaType = MediaType.parse("application/x-www-form-urlencoded");
        RequestBody body = RequestBody.create(mediaType, strRequestData);
        Request request = new Request.Builder().url(fyglConst.NCC_FYSQ_SJTB_URL).method("POST", body)
                .addHeader("Content-Type", "application/x-www-form-urlencoded").build();
        Response response = client.newCall(request).execute();
        String jsonData = response.body().string();
        JSONObject jsoUserData = JSON.parseObject(jsonData);
        // System.out.println("SyncAbstractServlet返回" + jsoUserData);
        // 返回状态码
        String code = jsoUserData.getString("success");
        if (!"0".equals(code)) {
            LogAPI.getLogger(this.getClass()).error("SyncAbstractServlet调用异常" + jsoUserData.getString("message"));
            code = jsoUserData.getString("message");
        }
        return code;
    }
}
