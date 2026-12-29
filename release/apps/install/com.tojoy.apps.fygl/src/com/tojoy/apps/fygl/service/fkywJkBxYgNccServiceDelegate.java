package com.tojoy.apps.fygl.service;

import java.io.IOException;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.servicetask.ServiceDelegate;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.commons.formfile.model.delegate.FormFile;
import com.actionsoft.bpms.server.fs.DCContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;
import com.alibaba.fastjson.JSONObject;
import com.tojoy.apps.fygl.Const.fyglConst;
import com.tojoy.apps.fygl.pojo.TJFourADeptPojo;
import com.tojoy.apps.fygl.util.FourADeptUtils;
import com.tojoy.apps.fygl.util.NccHttpUtil;

import net.sf.json.JSONArray;

public class fkywJkBxYgNccServiceDelegate extends ServiceDelegate {
    @Override
    public String getDescription() {
        return "借款与报销单审批通过后，将单据数据同步到NCC";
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
        BO boFkbxM = ctx.getBO("BO_TJ_YC_FKBX_M");
        if (boFkbxM == null) {
            throw new Exception("未找到借款报销主表数据");
        }
        joFkbxMData.put("zfdw", boFkbxM.get("FKDW_PK")); // 应付组织（组织机构码）
        joFkbxMData.put("sfzh", boFkbxM.get("SKYGSFZ")); // 员工身份证号
        joFkbxMData.put("psncode", boFkbxM.get("YGBH")); // 员工编码
        joFkbxMData.put("psnname", boFkbxM.get("SKYG")); // 员工姓名
        joFkbxMData.put("psn_acc", boFkbxM.get("SKYGZH")); // 员工银行账号
        joFkbxMData.put("supplier", ""); // 供应商（纳税人识别号）
        joFkbxMData.put("sup_acc", ""); // 供应商银行账号
        joFkbxMData.put("djrq", boFkbxM.get("CREATEDATE")); // BPM单据日期
        joFkbxMData.put("djbh", boFkbxM.get("DJBH")); // BPM单据编号
        joFkbxMData.put("jsfs", boFkbxM.get("JSFS")); // 结算方式 （名称）
        joFkbxMData.put("dept", boFkbxM.get("HSBM_PK")); // 核算部门 （编码）
        joFkbxMData.put("sy", boFkbxM.get("FKSY")); // 事由
        joFkbxMData.put("htcode", ""); // 合同编号
        joFkbxMData.put("htmoney", ""); // 合同金额
        String strJbr = boFkbxM.getString("JBR");
        String strUserSql = "select USERNO,USERNAME from ORGUSER where USERID=?";
        RowMap rmUser = DBSql.getMap(strUserSql, new Object[]{strJbr});
        if (rmUser != null) {
            joFkbxMData.put("jbrcode", rmUser.getString("USERNO")); // 经办人工号
            joFkbxMData.put("jbrname", rmUser.getString("USERNAME")); // 经办人姓名
        } else {
            joFkbxMData.put("jbrcode", "");
            joFkbxMData.put("jbrname", "");
        }
        joFkbxMData.put("fktype", boFkbxM.get("FKTYPE")); // 付款业务类型
        joFkbxMData.put("yftype", boFkbxM.get("YFTYPE")); // 应付业务类型
        joFkbxMData.put("banktype", boFkbxM.get("YHLB")); // 银行类别名称
        joFkbxMData.put("bankdoc", boFkbxM.get("KHHDZ")); // 开户行名称
        joFkbxMData.put("cnspr", SDK.getRuleAPI().executeAtScript("@getReviewerByFrdw(5," + boFkbxM.get("FKDW_PK") + ")")); // 出纳审批人
        joFkbxMData.put("cnspsj", boFkbxM.get("UPDATEDATE")); // 出纳审批时间
        joFkbxMData.put("fkyhzh", boFkbxM.get("FKDWZH")); // 付款账户

        joFkbxMData.put("ywx", boFkbxM.get("YWX")); // 业务线
        joFkbxMData.put("jbrbm", boFkbxM.get("JBRBM")); // 经办人部门全路径
//        String fkjt=DBSql.getString(" SELECT  DEPARTMENTNAME  from   ORGDEPARTMENT  where  ID='"+boFkbxM.get("SSJT")+"'");
//        joFkbxMData.put("fkjt",boFkbxM.get("FKJT")); // 付款集团

        String fkjt = DBSql.getString(" SELECT  DEPARTMENTNAME  from   ORGDEPARTMENT  where  ID=( SELECT  SSJT  from   BO_EU_YWXWH  where  YWX=?)",
                new Object[]{boFkbxM.get("YWX")});
        joFkbxMData.put("fkjt", fkjt); // 付款集团
        joFkbxMData.put("hsbm", boFkbxM.get("HSBM")); // 核算部门
        joFkbxMData.put("hsbm_pk", boFkbxM.get("HSBM_PK")); // 核算部门PK

        // 付款信息
        JSONArray jaFks = new JSONArray();
        List<BO> lsBoFksData = ctx.getBOQuery("BO_TJ_YC_FK_S").list();
        if (lsBoFksData != null && lsBoFksData.size() > 0) {
            for (BO boFks : lsBoFksData) {
                if (boFks == null) {
                    continue;
                }
                JSONObject joFksData = new JSONObject();
//                joFksData.put("type", boFks.get("YWZL")); // 业务类型

                String strXjlmxxm = "";
                if (boFks.get("XJLMXXM_PK") != null) {
                    String[] arrXjlmxxm = boFks.getString("XJLMXXM_PK").split("\\|");
                    for (String strTmp1 : arrXjlmxxm) {
                        strXjlmxxm = strTmp1;
                    }
                }
                joFksData.put("xjllxm", strXjlmxxm); // 现金流量项目（def1）

                String strXmmc = "";
                if (boFks.get("XMMC_PK") != null) {
                    String[] arrXmmc = boFks.getString("XMMC_PK").split("\\|");
                    for (String strTmp2 : arrXmmc) {
                        strXmmc = strTmp2;
                    }
                }
                joFksData.put("xmmc", strXmmc); // 项目名称（def1）

                if (boFks.getString("COST_TYPE_PK") == null || boFks.getString("COST_TYPE_PK").isEmpty()) {
                    joFksData.put("fylx", boFks.get("YWZL")); // 业务类型
                } else {
                    joFksData.put("fylx", boFks.get("COST_TYPE_PK")); // 费用类型
                }
                joFksData.put("yt", boFks.get("FKYT_PK")); // 用途
                joFksData.put("ytname", boFks.get("FKYT")); // 用途
                joFksData.put("money", boFks.get("FKMXJE")); // 金额
                joFksData.put("billbid", boFks.getId()); // BPM子表主键
                jaFks.add(joFksData);
            }
        }

        // 报销冲账
        JSONArray jaBxs = new JSONArray();
        List<BO> lsBoBxsData = ctx.getBOQuery("BO_TJ_YC_BX_S").list();
        if (lsBoBxsData != null && lsBoBxsData.size() > 0) {
            Map<String, List<TJFourADeptPojo>> fourADeptCache = new HashMap<String, List<TJFourADeptPojo>>(3);
            for (BO boBxs : lsBoBxsData) {
                if (boBxs == null) {
                    continue;
                }
                JSONObject joBxsData = new JSONObject();
//                joBxsData.put("type", boBxs.get("YWZL")); // 业务类型

                String strZclrmx = "";
                joBxsData.put("fylx", boBxs.get("COST_TYPE_PK")); // 费用类型
                if (boBxs.get("FZLRMXXM_PK") != null) {
                    String[] arrZclrmx = boBxs.getString("FZLRMXXM_PK").split("\\|");
                    for (String strTmp1 : arrZclrmx) {
                        strZclrmx = strTmp1;
                    }
                }
                joBxsData.put("zclrmx", strZclrmx); // 资产负债利润明细项目（def1）

                String strXmmc = "";
                if (boBxs.get("XMMC_PK") != null) {
                    String[] arrXmmc = boBxs.getString("XMMC_PK").split("\\|");
                    for (String strTmp2 : arrXmmc) {
                        strXmmc = strTmp2;
                    }
                }
                joBxsData.put("xmmc", strXmmc); // 项目名称（def1）

                // 核算部门ID(BPM系统)转换为4A部门编码，与对公报销同步逻辑保持一致
                String accountDepartmentPk = boBxs.get("ACCOUNT_DEPARTMENT_PK") == null ? null : boBxs.get("ACCOUNT_DEPARTMENT_PK").toString().trim();
                List<TJFourADeptPojo> fourADeptList = FourADeptUtils.getFourADeptListByBpmDeptId(accountDepartmentPk, fourADeptCache);
                String dept = FourADeptUtils.getCurrentFourADeptId(fourADeptList);
                if (dept.isEmpty() && accountDepartmentPk != null && !accountDepartmentPk.isEmpty()) {
                    // 兼容老单据：旧部门编码（带下划线）在ORGDEPARTMENT中查不到时，沿用原ACCOUNT_DEPARTMENT_PK
                    dept = accountDepartmentPk;
                }
                joBxsData.put("dept", dept); // 核算部门
                joBxsData.put("fourADeptList", fourADeptList);
                joBxsData.put("deptExpenseAttribute", FourADeptUtils.getCurrentDeptExpenseAttribute(fourADeptList));
                joBxsData.put("money", boBxs.get("BXMXJE")); // 金额
                joBxsData.put("billbid", boBxs.getId()); // BPM子表主键
                joBxsData.put("ygcode", boBxs.get("YGBH")); // 应付单表体员工工号
                joBxsData.put("ygname", boBxs.get("YGXM")); // 应付单表体员工姓名

                jaBxs.add(joBxsData);
            }
        }

        // 附件
        JSONArray jaFjs = new JSONArray();
        List<BO> lsBoFjData = ctx.getBOQuery("BO_TJ_YC_FKBX_F").list();
        if (lsBoFjData != null && lsBoFjData.size() > 0) {
            for (BO boFj : lsBoFjData) {
                if (boFj == null) {
                    continue;
                }
                JSONObject joFjData = new JSONObject();
                joFjData.put("filename", boFj.get("FJM")); // 附件名称
                // 附件url
                List<FormFile> lsFiles = SDK.getBOAPI().getFiles(boFj.getId(), "FJM");
                if (lsFiles != null && !lsFiles.isEmpty()) {
                    putFileUrl(joFjData, lsFiles.get(0));
                }
                jaFjs.add(joFjData);
            }
        }
        lsBoFjData = ctx.getBOQuery("BO_TJ_YC_FKBX_M").list();
        if (lsBoFjData != null && lsBoFjData.size() > 0) {
            for (BO boFj : lsBoFjData) {
                if (boFj == null) {
                    continue;
                }
                String delimiter = boFj.getString("ATTACHMENT_NAME");
                if (delimiter == null || delimiter.isEmpty()) {
                    continue;
                }
                if (delimiter.indexOf("@@@@") != -1) {
                    String[] parts = delimiter.split("@@@@");
                    List<FormFile> lsFiles = SDK.getBOAPI().getFiles(boFj.getId(), "ATTACHMENT_NAME");
                    for (int i = 0; i < parts.length; i++) {
                        JSONObject joFjData = new JSONObject();
                        joFjData.put("filename", parts[i]); // 附件名称
                        if (lsFiles != null && i < lsFiles.size()) {
                            putFileUrl(joFjData, lsFiles.get(i));
                        }
                        jaFjs.add(joFjData);
                    }
                } else {
                    JSONObject joFjData = new JSONObject();
                    joFjData.put("filename", delimiter); // 附件名称
                    List<FormFile> lsFiles = SDK.getBOAPI().getFiles(boFj.getId(), "ATTACHMENT_NAME");
                    if (lsFiles != null && !lsFiles.isEmpty()) {
                        putFileUrl(joFjData, lsFiles.get(0));
                    }
                    jaFjs.add(joFjData);
                }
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

    private static void putFileUrl(JSONObject jo, FormFile ff) {
        if (jo == null || ff == null) {
            return;
        }
        DCContext dc = SDK.getBOAPI().getFileDCContext(ff);
        if (dc == null) {
            return;
        }
        String url = dc.getDownloadURL();
        if (url != null && url.length() > 0) {
            jo.put("fileurl", url.substring(1));
        }
    }

    /**
     * NCC单据同步接口
     *
     * @author 张志东
     * @param strRequestData 入参
     * @return
     * @throws IOException
     */
    private String syncSqdData(String strRequestData) throws IOException {
        return NccHttpUtil.postSyncData(fyglConst.NCC_FYSQ_SJTB_URL, strRequestData, "SyncJkYgDataToNcc1.0", getClass());
    }
}
