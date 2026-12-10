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
import com.awspaas.user.apps.tjapmgt.util.tjapmgtConst;
import net.sf.json.JSONArray;
import okhttp3.*;

import java.io.IOException;
import java.util.List;
import java.util.concurrent.TimeUnit;

public class syncTjapmgtYgDataToNcc extends ServiceDelegate {
    @Override
    public String getDescription() {
        return "同步员工付款单数据到NCC系统";
    }

    @Override
    public String getProvider() {
        return "张志东";
    }

    @Override
    public String getVersion() {
        return "1.0";
    }

    @Override
    public boolean execute(ProcessExecutionContext ctx) throws Exception {
        JSONObject joFkbxMData = new JSONObject();
        
        BO boFkbxM = ctx.getBO("BO_EU_APMGT_YGM");
        joFkbxMData.put("zfdw", boFkbxM.get("PAYMENT_UNIT_PK")); // 应付组织（组织机构码）
        joFkbxMData.put("sfzh", boFkbxM.get("PAYEE_CARD")); // 员工身份证号
        joFkbxMData.put("psncode", boFkbxM.get("PAYEE_NO")); // 员工编码
        joFkbxMData.put("psnname", boFkbxM.get("PAYEE")); // 员工姓名
        joFkbxMData.put("psn_acc", boFkbxM.get("COLLECTION_ACCOUNT")); // 员工银行账号
        joFkbxMData.put("supplier", ""); // 供应商（纳税人识别号）
        joFkbxMData.put("sup_acc", ""); // 供应商银行账号
        joFkbxMData.put("djrq", boFkbxM.get("CREATEDATE")); // BPM单据日期
        joFkbxMData.put("djbh", boFkbxM.get("DOCUMENT_NUMBER")); // BPM单据编号
        joFkbxMData.put("jsfs", boFkbxM.get("SETTLEMENT_METHOD")); // 结算方式 （名称）
        joFkbxMData.put("sy", boFkbxM.get("ABSTRACT")); // 摘要
        joFkbxMData.put("htcode", ""); // 合同编号
        joFkbxMData.put("htmoney", ""); // 合同金额
        String strJbr = boFkbxM.getString("OPERATOR");
        String strUserSql = "select USERNO,USERNAME from ORGUSER where USERID='" + strJbr + "'";
        RowMap rmUser = DBSql.getMap(strUserSql, new Object[]{});
        joFkbxMData.put("jbrcode", rmUser.getString("USERNO")); // 经办人工号
        joFkbxMData.put("jbrname", rmUser.getString("USERNAME")); // 经办人姓名
        joFkbxMData.put("fktype", boFkbxM.get("PAYMENT_TYPE")); // 付款业务类型
        joFkbxMData.put("yftype", boFkbxM.get("REIMBURSEMENT_TYPE")); // 应付业务类型
        joFkbxMData.put("banktype", boFkbxM.get("PAYEE_BANK")); // 银行类别名称
        joFkbxMData.put("bankdoc", boFkbxM.get("PAYEE_BANK_SUB")); // 开户行名称
        joFkbxMData.put("cnspr", SDK.getRuleAPI().executeAtScript("@getSpuserByZtfrgz("+boFkbxM.get("PAYMENT_UNIT")+",ZTGN002,FR02)")); // 出纳审批人
        joFkbxMData.put("cnspsj", boFkbxM.get("UPDATEDATE")); // 出纳审批时间
        joFkbxMData.put("wbflag", boFkbxM.get("WBFLAG")); // 是否外币
        joFkbxMData.put("remarks", boFkbxM.get("REMARKS")); // 备注
        joFkbxMData.put("fkyhzh", boFkbxM.get("PAYMENT_ACCOUNT")); // 付款账号
        joFkbxMData.put("ywx", boFkbxM.get("YWX")); // 业务线
        joFkbxMData.put("jbrbm", boFkbxM.get("OPERATOR_DEPARTMENT")); // 经办人部门全路径
        String fkjt=DBSql.getString(" SELECT  DEPARTMENTNAME  from   ORGDEPARTMENT  where  ID=( SELECT  SSJT  from   BO_EU_YWXWH  where  YWX='"+boFkbxM.get("YWX")+"')");
        joFkbxMData.put("fkjt",fkjt); // 付款集团

        // 付款信息
        JSONArray jaFks = new JSONArray();
        List<BO> lsBoFksData = ctx.getBOQuery("BO_EU_APMGT_YGPD").list();
        if (lsBoFksData.size() > 0) {
            for (BO boFks : lsBoFksData) {
                JSONObject joFksData = new JSONObject();
                joFksData.put("xjllxm", boFks.get("BUSINESS_TYPE_PK")); // 业务类型
             	if(boFks.getString("COST_TYPE_PK")==null||boFks.getString("COST_TYPE_PK").isEmpty()){
				    joFksData.put("fylx", boFks.get("BUSINESS_TYPE_PK")); // 业务类型	
					}else{
					joFksData.put("fylx", boFks.get("COST_TYPE_PK")); // 费用类型
					}
                joFksData.put("xmmc", boFks.get("ENTRY_NAME_PK")); // 项目名称
                joFksData.put("yt", boFks.get("PURPOSE_PK")); // 用途
                joFksData.put("ytname", boFks.get("PURPOSE")); // 用途
                joFksData.put("money", boFks.get("DETAILED_AMOUNT")); // 金额
                joFksData.put("billbid", boFks.getId()); // BPM子表主键
                jaFks.add(joFksData);
            }
        }
        // 报销冲账
        JSONArray jaBxs = new JSONArray();
        List<BO> lsBoBxsData = ctx.getBOQuery("BO_EU_APMGT_YGRD").list();
        if (lsBoBxsData.size() > 0) {
            for (BO boBxs : lsBoBxsData) {
                JSONObject joBxsData = new JSONObject();
                joBxsData.put("zclrmx", boBxs.get("BUSINESS_TYPE_PK")); // 业务类型
                joBxsData.put("fylx", boBxs.get("COST_TYPE_PK")); // 费用类型
                joBxsData.put("xmmc", boBxs.get("ENTRY_NAME_PK")); // 项目名称
                joBxsData.put("money", boBxs.get("DETAILED_AMOUNT")); // 金额
                joBxsData.put("billbid", boBxs.getId()); // BPM子表主键
                joBxsData.put("dept", boBxs.get("ACCOUNT_DEPARTMENT_PK")); // 核算部门
                jaBxs.add(joBxsData);
            }
        }

        // 附件
        JSONArray jaFjs = new JSONArray();
        
        
        
        // 合同附件
        String strLsHtfjSql = "select ID,SPDH,ORIG_FILE,OTH_FILE,ARCHIVES_FILE,QZSPFJ from VIEW_EU_TJHTGLP_SPD  where SPDH='" + boFkbxM.get("CONTRACT_NUMBER")
                + "' and (ORIG_FILE is not null or OTH_FILE is not null or ARCHIVES_FILE is not null or QZSPFJ is not null)";
        List<RowMap> lsLsHtfj = DBSql.getMaps(strLsHtfjSql, new Object[] {});
        if (lsLsHtfj.size() > 0) {
            for (RowMap rmLsHtfj : lsLsHtfj) {
                JSONObject joLsHtfj = new JSONObject();
                if (!UtilString.isEmpty(rmLsHtfj.get("ORIG_FILE"))) {
                    joLsHtfj.put("filename", rmLsHtfj.get("ORIG_FILE")); // 附件名称
                    // 附件url
                    List<FormFile> lsLsHtFiles = SDK.getBOAPI().getFiles(rmLsHtfj.getString("ID"), "ORIG_FILE");
//                    FormFile ffLsHtFile = lsLsHtFiles.get(0);
//                    DCContext dccLsHtFile = SDK.getBOAPI().getFileDCContext(ffLsHtFile);
//                    joLsHtfj.put("fileurl", dccLsHtFile.getDownloadURL().substring(1));
//                    jaFjs.add(joLsHtfj);
//                    
//                    
                    if (lsLsHtFiles.size() > 0) {
                        for (int m = 0; m < lsLsHtFiles.size(); m++) {
                            JSONObject joFjData = new JSONObject();
                            FormFile iform = lsLsHtFiles.get(m);
                            DCContext dccFile = SDK.getBOAPI().getFileDCContext(iform);
//                            joFjData.put("filename", boFkbxM.get("ATTACHMENT_NAME")); // 附件名称
                            joFjData.put("filename", dccFile.getFileName()); // 附件名称
                            joFjData.put("fileurl", dccFile.getDownloadURL().substring(1));
                            jaFjs.add(joFjData);
                        }
                    }
                }
                joLsHtfj = new JSONObject();
                if (!UtilString.isEmpty(rmLsHtfj.get("OTH_FILE"))) {
                    joLsHtfj.put("filename", rmLsHtfj.get("OTH_FILE")); // 附件名称
                    // 附件url
                    List<FormFile> lsLsHtFiles = SDK.getBOAPI().getFiles(rmLsHtfj.getString("ID"), "OTH_FILE");
//                    FormFile ffLsHtFile = lsLsHtFiles.get(0);
//                    DCContext dccLsHtFile = SDK.getBOAPI().getFileDCContext(ffLsHtFile);
//                    joLsHtfj.put("fileurl", dccLsHtFile.getDownloadURL().substring(1));
//                    jaFjs.add(joLsHtfj);
                    
                    if (lsLsHtFiles.size() > 0) {
                        for (int m = 0; m < lsLsHtFiles.size(); m++) {
                            JSONObject joFjData = new JSONObject();
                            FormFile iform = lsLsHtFiles.get(m);
                            DCContext dccFile = SDK.getBOAPI().getFileDCContext(iform);
//                            joFjData.put("filename", boFkbxM.get("ATTACHMENT_NAME")); // 附件名称
                            joFjData.put("filename", dccFile.getFileName()); // 附件名称
                            joFjData.put("fileurl", dccFile.getDownloadURL().substring(1));
                            jaFjs.add(joFjData);
                        }
                    }
                }
                
                
                
                List<FormFile> lsFF = SDK.getBOAPI().getFiles(boFkbxM.getId(), "QZSPFJ");
                   if (lsFF.size() > 0) {
                       for (int m = 0; m < lsFF.size(); m++) {
                           JSONObject joFjData = new JSONObject();
                           FormFile iform = lsFF.get(m);
                           DCContext dccFile = SDK.getBOAPI().getFileDCContext(iform);
//                           joFjData.put("filename", boFkbxM.get("ATTACHMENT_NAME")); // 附件名称
                           joFjData.put("filename", dccFile.getFileName()); // 附件名称
                           joFjData.put("fileurl", dccFile.getDownloadURL().substring(1));
                           jaFjs.add(joFjData);
                           
                       }
                   }
                   
                   
                   lsFF = SDK.getBOAPI().getFiles(boFkbxM.getId(), "FP");
                   if (lsFF.size() > 0) {
                   	for (int m = 0; m < lsFF.size(); m++) {
                   		JSONObject joFjData = new JSONObject();
                   		FormFile iform = lsFF.get(m);
                   		DCContext dccFile = SDK.getBOAPI().getFileDCContext(iform);
//                           joFjData.put("filename", boFkbxM.get("ATTACHMENT_NAME")); // 附件名称
                   		joFjData.put("filename", dccFile.getFileName()); // 附件名称
                   		joFjData.put("fileurl", dccFile.getDownloadURL().substring(1));
                   		jaFjs.add(joFjData);
                   		
                   	}
                   }
                   lsFF = SDK.getBOAPI().getFiles(boFkbxM.getId(), "ARCHIVES_FILE");
                   if (lsFF.size() > 0) {
                	   for (int m = 0; m < lsFF.size(); m++) {
                		   JSONObject joFjData = new JSONObject();
                		   FormFile iform = lsFF.get(m);
                		   DCContext dccFile = SDK.getBOAPI().getFileDCContext(iform);
//                           joFjData.put("filename", boFkbxM.get("ATTACHMENT_NAME")); // 附件名称
                		   joFjData.put("filename", dccFile.getFileName()); // 附件名称
                		   joFjData.put("fileurl", dccFile.getDownloadURL().substring(1));
                		   jaFjs.add(joFjData);
                		   
                	   }
                   }
            }
        }
        
        
        
        
        
        
        
        List<FormFile> lsFF = SDK.getBOAPI().getFiles(boFkbxM.getId(), "ATTACHMENT_NAME");
        if (lsFF.size() > 0) {
            for (int m = 0; m < lsFF.size(); m++) {
                JSONObject joFjData = new JSONObject();
                FormFile iform = lsFF.get(m);
                DCContext dccFile = SDK.getBOAPI().getFileDCContext(iform);
//                joFjData.put("filename", boFkbxM.get("ATTACHMENT_NAME")); // 附件名称
                joFjData.put("filename", dccFile.getFileName()); // 附件名称
                joFjData.put("fileurl", dccFile.getDownloadURL().substring(1));
                jaFjs.add(joFjData);
            }
        }
        
        
        
     lsFF = SDK.getBOAPI().getFiles(boFkbxM.getId(), "QZSPFJ");
        if (lsFF.size() > 0) {
            for (int m = 0; m < lsFF.size(); m++) {
                JSONObject joFjData = new JSONObject();
                FormFile iform = lsFF.get(m);
                DCContext dccFile = SDK.getBOAPI().getFileDCContext(iform);
//                joFjData.put("filename", boFkbxM.get("ATTACHMENT_NAME")); // 附件名称
                joFjData.put("filename", dccFile.getFileName()); // 附件名称
                joFjData.put("fileurl", dccFile.getDownloadURL().substring(1));
                jaFjs.add(joFjData);
            }
        }

        joFkbxMData.put("fkbodys", jaFks); // 付款明细信息
        joFkbxMData.put("yfbodys", jaBxs); // 应付明细信息
        joFkbxMData.put("annexs", jaFjs); // 附件信息

        JSONObject joParaData = new JSONObject();
        joParaData.put("data", joFkbxMData);
        joParaData.put("billtype", "yf_psn");
        // 调用NCC单据同步接口
        String strCode = syncSqdData(joParaData.toString());
        if ("0".equals(strCode)) {
            return true;
        } else {
            throw new Exception(strCode);
        }
    }


    /**
     * NCC单据同步接口
     *
     * @param strRequestData
     * @return
     * @throws IOException
     * @author 张志东
     */
    private String syncSqdData(String strRequestData) throws IOException {
//        System.out.println("SyncAbstractServlet入参" + strRequestData);
        OkHttpClient client = new OkHttpClient().newBuilder()
                .connectTimeout(tjapmgtConst.TIME_OF_DURATION, TimeUnit.SECONDS)
                .writeTimeout(tjapmgtConst.TIME_OF_DURATION, TimeUnit.SECONDS)
                .readTimeout(tjapmgtConst.TIME_OF_DURATION, TimeUnit.SECONDS).build();
        MediaType mediaType = MediaType.parse("aplication/x-www-form-urlencoded");
        RequestBody body = RequestBody.create(mediaType, strRequestData);
        Request request = new Request.Builder().url(tjapmgtConst.NCC_FYSQ_SJTB_URL).method("POST", body)
                .addHeader("Content-Type", "application/x-www-form-urlencoded").build();
        Response response = client.newCall(request).execute();
        String jsonData = response.body().string();
        JSONObject jsoUserData = JSON.parseObject(jsonData);
//        System.out.println("SyncAbstractServlet返回" + jsoUserData);
        String code = jsoUserData.getString("success"); // 返回状态码
        if (!"0".equals(code)) {
            LogAPI.getLogger(this.getClass()).error("SyncAbstractServlet调用异常" + jsoUserData.getString("message"));
            code = jsoUserData.getString("message");
        }
        return code;
    }
}
