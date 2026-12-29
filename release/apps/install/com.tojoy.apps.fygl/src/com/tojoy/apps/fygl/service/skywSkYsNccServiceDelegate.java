package com.tojoy.apps.fygl.service;

import java.io.IOException;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.LinkedHashMap;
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
import com.actionsoft.sdk.local.SDK;
import com.actionsoft.sdk.local.api.LogAPI;
import com.alibaba.fastjson.JSON;
import com.alibaba.fastjson.JSONObject;
import com.tojoy.apps.fygl.Const.fyglConst;
import com.tojoy.apps.fygl.util.NccHttpUtil;
import com.tojoy.apps.fygl.util.fyglUtil;
import net.sf.json.JSONArray;
import okhttp3.MediaType;
import okhttp3.OkHttpClient;
import okhttp3.Request;
import okhttp3.RequestBody;
import okhttp3.Response;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public class skywSkYsNccServiceDelegate extends ServiceDelegate {

    @Override
    public String getDescription() {
        return "收款应收单保存后，将单据数据同步到NCC";
    }

    @Override
    public String getProvider() {
        return "张志东";
    }

    @Override
    public String getVersion() {
        return "1.0";
    }

    private static final Logger log = LoggerFactory.getLogger(skywSkYsNccServiceDelegate.class);


    @Override
    public boolean execute(ProcessExecutionContext ctx) throws Exception {
        JSONObject joSkYsMData = new JSONObject();
        List<String> lsHcdkh = new ArrayList<String>();
        List<String> lsGxDkbh = new ArrayList<String>();
        BO boFkbxM = ctx.getBO("BO_TJ_YC_SKYS_M");
        if (boFkbxM == null) {
            throw new Exception("未找到收款应收单主表数据");
        }
        joSkYsMData.put("zfdw", boFkbxM.getString("SKDW_PK")); // 收款组织（组织机构码）
        joSkYsMData.put("cust", boFkbxM.getString("FKDW_PK")); // 客户（纳税人识别号）
        joSkYsMData.put("reaccount", boFkbxM.getString("FKDWZH")); // 客户银行账号
        joSkYsMData.put("djbh", boFkbxM.getString("DJBH")); // BPM单据编号
        joSkYsMData.put("jsfs", boFkbxM.getString("JSFS")); // 结算方式 （名称）
        joSkYsMData.put("sy", boFkbxM.getString("FKSY")); // 事由
        joSkYsMData.put("htcode", boFkbxM.getString("HTDH")); // 合同编号
        joSkYsMData.put("skyhzh", boFkbxM.getString("SKDWZH")); // 银行账号
        String strUserInfoSql = "SELECT USERNO,USERNAME FROM ORGUSER WHERE USERID=?";
        RowMap rmUserData = DBSql.getMap(strUserInfoSql, new Object[]{boFkbxM.getString("JBR")});
        if (rmUserData != null) {
            joSkYsMData.put("jbrcode", rmUserData.getString("USERNO")); // 经办人工号
            joSkYsMData.put("jbrname", rmUserData.getString("USERNAME")); // 经办人姓名
        } else {
            joSkYsMData.put("jbrcode", "");
            joSkYsMData.put("jbrname", "");
        }

        int iSkLoop = 1;
        int iYsLoop = 1;
        JSONArray jaSks = new JSONArray();
        List<BO> lsBoSksData = ctx.getBOQuery("BO_TJ_YC_SK_S").list();
        if (lsBoSksData != null && !lsBoSksData.isEmpty()) {
            for (BO boSks : lsBoSksData) {
                if (boSks == null) {
                    continue;
                }
                JSONObject joSksData = new JSONObject();
                // 对款编号
                joSksData.put("dkbh", boSks.getString("DKBH"));
                lsGxDkbh.add(boSks.getString("DKBH"));
//				joSksData.put("type", boSks.getString("YWZL")); // 业务类型
                if (iSkLoop == 1) {
                    // 收款业务类型
                    joSkYsMData.put("sktype", boFkbxM.getString("SKTYPE"));
                    iSkLoop++;
                }
                String strXjlmxxm = "";
                if (boSks.get("XJLMXXM_PK") != null) {
                    String[] arrXjlmxxm = boSks.getString("XJLMXXM_PK").split("\\|");
                    for (String strTmp1 : arrXjlmxxm) {
                        strXjlmxxm = strTmp1;
                    }
                }
                // 现金流量项目（def1）
                joSksData.put("xjllxm", strXjlmxxm);

                String strXmmc = "";
                if (boSks.get("XMMC_PK") != null) {
                    String[] arrXmmc = boSks.getString("XMMC_PK").split("\\|");
                    for (String strTmp2 : arrXmmc) {
                        strXmmc = strTmp2;
                    }
                }
                // 项目名称（def1）
                joSksData.put("xmmc", strXmmc);
                if (boSks.get("SKJE") != null) {
                    joSksData.put("money", boSks.getString("SKJE")); // 金额
                }
                joSksData.put("billbid", boSks.getId()); // BPM子表主键
                jaSks.add(joSksData);

                if ("1".equals(boFkbxM.getString("SKTYPE"))) {
                    String strXmdkSql = "SELECT COUNT(DKBH) AS DKBHCNT FROM BO_TJ_XMDKSJ WHERE SFQRDK='已确认' AND BGRLZT='是' AND DKBH=?";
                    int iDkbhCnt = DBSql.getInt(strXmdkSql, new Object[]{boSks.getString("DKBH")});
                    if (iDkbhCnt > 0) {
                        lsHcdkh.add(boSks.getString("DKBH"));
                    }
                }
            }
        }

        JSONArray jaYss = new JSONArray();
        List<BO> lsBoYssData = ctx.getBOQuery("BO_TJ_YC_YS_S").list();
        if (lsBoYssData != null && !lsBoYssData.isEmpty()) {
            for (BO boYss : lsBoYssData) {
                if (boYss == null) {
                    continue;
                }
                JSONObject joYssData = new JSONObject();
                joYssData.put("dkbh", boYss.getString("DKBH")); // 对款编号
//				joYssData.put("type", boYss.getString("YWZL")); // 业务类型
                if (iYsLoop == 1) {
                    // 业务类型
                    joSkYsMData.put("ystype", boFkbxM.getString("SKTYPE"));
                    iYsLoop++;
                }
                String strZclrmx = "";
                if (boYss.get("FZLRMXXM_PK") != null) {
                    String[] arrZclrmx = boYss.getString("FZLRMXXM_PK").split("\\|");
                    for (String strTmp1 : arrZclrmx) {
                        strZclrmx = strTmp1;
                    }
                }
                // 现金流量项目（def1）
                joYssData.put("xjllxm", strZclrmx);

                String strXmmc = "";
                if (boYss.get("XMMC_PK") != null) {
                    String[] arrXmmc = boYss.getString("XMMC_PK").split("\\|");
                    for (String strTmp2 : arrXmmc) {
                        strXmmc = strTmp2;
                    }
                }
                joYssData.put("xmmc", strXmmc); // 项目名称（def1）
                if (boYss.get("YSJE") != null) {
                    joYssData.put("money", boYss.getString("YSJE")); // 金额
                }
                joYssData.put("billbid", boYss.getId()); // BPM子表主键
                jaYss.add(joYssData);
            }
        }

        // 附件
        JSONArray jaFjs = new JSONArray();
        List<BO> lsBoFjData = ctx.getBOQuery("BO_TJ_YC_SKYS_F").list();
        if (lsBoFjData != null && !lsBoFjData.isEmpty()) {
            for (BO boFj : lsBoFjData) {
                if (boFj == null) {
                    continue;
                }
                JSONObject joFjData = new JSONObject();
                joFjData.put("filename", boFj.get("FJM")); // 附件名称
                // 附件url
                List<FormFile> lsFiles = SDK.getBOAPI().getFiles(boFj.getId(), "FJM");
                if (lsFiles != null && !lsFiles.isEmpty()) {
                    FormFile ffFile = lsFiles.get(0);
                    DCContext dccFile = ffFile == null ? null : SDK.getBOAPI().getFileDCContext(ffFile);
                    String strUrl = dccFile == null ? null : dccFile.getDownloadURL();
                    if (strUrl != null && strUrl.length() > 0) {
                        joFjData.put("fileurl", strUrl.substring(1));
                    }
                }
                jaFjs.add(joFjData);
            }
        }

        joSkYsMData.put("skbodys", jaSks);
        joSkYsMData.put("ysbodys", jaYss);
        joSkYsMData.put("annexs", jaFjs);
        JSONObject joParaData = new JSONObject();
        joParaData.put("data", joSkYsMData);
        joParaData.put("billtype", "ys");
        // 调用NCC单据同步接口
        String strCode = syncSqdData(joParaData.toString());
        if (!"0".equals(strCode)) {
            log.info("SyncAbstractServlet返回555555");
            throw new Exception(strCode);
        }
        log.info("SyncAbstractServlet返回333333");
        // 未认款状态到认款状态，已经确认到款的数据红冲
        if (!lsHcdkh.isEmpty()) {
            StringBuilder inMarks = new StringBuilder();
            List<Object> inParams = new ArrayList<Object>();
            for (String dkbh : lsHcdkh) {
                if (inMarks.length() > 0) {
                    inMarks.append(",");
                }
                inMarks.append("?");
                inParams.add(dkbh);
            }
            Object[] hcQueryParams = new Object[inParams.size() + 1];
            for (int i = 0; i < inParams.size(); i++) {
                hcQueryParams[i] = inParams.get(i);
            }
            hcQueryParams[inParams.size()] = ctx.getProcessInstance().getId();
            String strHcsql = "SELECT S.ID,M.BINDID,M.SKDW_PK,M.FKDW_PK,M.FKDWZH,M.DJBH,M.JSFS,M.FKSY,M.HTDH,M.SKDWZH," +
                    "S.DKBH,M.SKTYPE,S.XJLMXXM_PK,S.XMMC_PK,S.SKJE FROM BO_TJ_YC_SKYS_M M,BO_TJ_YC_SK_S S " +
                    "WHERE M.BINDID=S.BINDID AND M.FKDW_PK='DKWRKKH' AND S.DKBH IN (" + inMarks
                    + ") AND M.BINDID<>?";
            List<RowMap> lsHcData = DBSql.getMaps(strHcsql, hcQueryParams);
            if (lsHcData != null && !lsHcData.isEmpty()) {
                BigDecimal bdToFs = new BigDecimal("-1");
                Map<String, List<RowMap>> hcDocs = new LinkedHashMap<String, List<RowMap>>();
                for (RowMap hcData : lsHcData) {
                    if (hcData == null) {
                        continue;
                    }
                    String strDocKey = hcData.getString("BINDID");
                    if (strDocKey == null || strDocKey.trim().isEmpty()) {
                        strDocKey = hcData.getString("DJBH");
                    }
                    if (strDocKey == null) {
                        strDocKey = "";
                    }
                    List<RowMap> lsDocRows = hcDocs.get(strDocKey);
                    if (lsDocRows == null) {
                        lsDocRows = new ArrayList<RowMap>();
                        hcDocs.put(strDocKey, lsDocRows);
                    }
                    lsDocRows.add(hcData);
                }
                // 按原单据拆分红冲数据，每张原单独立同步，避免多张单据合并到第一张单据表头
                for (List<RowMap> lsDocRows : hcDocs.values()) {
                    RowMap hcFirst = lsDocRows.get(0);
                    JSONObject joHcM = new JSONObject();
                    joHcM.put("zfdw", hcFirst.getString("SKDW_PK")); // 收款组织（组织机构码）
                    joHcM.put("cust", hcFirst.getString("FKDW_PK")); // 客户（纳税人识别号）
                    joHcM.put("reaccount", hcFirst.getString("FKDWZH")); // 客户银行账号
                    joHcM.put("djbh", hcFirst.getString("DJBH")); // BPM单据编号
                    joHcM.put("jsfs", hcFirst.getString("JSFS")); // 结算方式 （名称）
                    joHcM.put("sy", hcFirst.getString("FKSY")); // 事由
                    joHcM.put("htcode", hcFirst.getString("HTDH")); // 合同编号
                    joHcM.put("skyhzh", hcFirst.getString("SKDWZH")); // 银行账号
                    joHcM.put("sktype", "2"); // 收款业务类型
                    JSONArray jaSkHcs = new JSONArray();
                    for (RowMap hcData : lsDocRows) {
                        JSONObject joHcs = new JSONObject();
                        joHcs.put("dkbh", hcData.getString("DKBH")); // 对款编号
                        String strXjlmxxm = "";
                        if (hcData.get("XJLMXXM_PK") != null) {
                            String[] arrXjlmxxm = hcData.getString("XJLMXXM_PK").split("\\|");
                            for (String strTmp1 : arrXjlmxxm) {
                                strXjlmxxm = strTmp1;
                            }
                        }
                        joHcs.put("xjllxm", strXjlmxxm); // 现金流量项目（def1）

                        String strXmmc = "";
                        if (hcData.get("XMMC_PK") != null) {
                            String[] arrXmmc = hcData.getString("XMMC_PK").split("\\|");
                            for (String strTmp2 : arrXmmc) {
                                strXmmc = strTmp2;
                            }
                        }
                        joHcs.put("xmmc", strXmmc); // 项目名称（def1）
                        if (hcData.get("SKJE") != null) {
                            BigDecimal bdSkje = dec(hcData.getString("SKJE"));
                            bdSkje = bdSkje.multiply(bdToFs);
                            joHcs.put("money", bdSkje); // 金额（红冲取负数）
                        }
                        joHcs.put("billbid", hcData.getString("ID")); // BPM子表主键
                        jaSkHcs.add(joHcs);
                    }
                    joHcM.put("skbodys", jaSkHcs);
                    joHcM.put("ysbodys", "");
                    joHcM.put("annexs", "");
                    JSONObject joHcPara = new JSONObject();
                    joHcPara.put("data", joHcM);
                    joHcPara.put("billtype", "ys");
                    // 调用NCC单据同步接口
                    String strHcCode = syncSqdData(joHcPara.toString());
                    if (!"0".equals(strHcCode)) {
                        log.info("SyncAbstractServlet返回666666666");
                        throw new Exception(strHcCode);
                    }
                }
                String strHcUtj = fyglUtil.getOracleSQLIn(lsHcdkh, lsHcdkh.size(), "DKBH");
                String strHcUpdSql = "UPDATE BO_TJ_XMDKSJ SET BGRLZT='否' where " + strHcUtj;
                DBSql.update(strHcUpdSql);
                log.info("SyncAbstractServlet返回4444");
            }
        }
        for (String strDkbhTmp : lsGxDkbh) {
            if (strDkbhTmp == null || strDkbhTmp.trim().isEmpty()) {
                continue;
            }
            String strDsSql = "SELECT DATA_SRC FROM BO_TJ_XMDKSJ WHERE DKBH=?";
            String strDs = DBSql.getString(strDsSql, new Object[]{strDkbhTmp});
            String strUpdSql;
            if ("1".equals(strDs)) {
                strUpdSql = "UPDATE BO_TJ_XMDKSJ SET SFQRDK='已确认',BGRLZT='是' where DKBH=?";
            } else {
                strUpdSql = "UPDATE BO_TJ_XMDKSJ SET SFQRDK='已确认',BGRLZT='否' where DKBH=?";
            }
            DBSql.update(strUpdSql, new Object[]{strDkbhTmp});
        }
        return true;
    }

    /**
     * NCC单据同步接口
     *
     * @param strRequestData 入参
     */
    private BigDecimal dec(String value) {
        if (value == null || value.trim().isEmpty()) {
            return BigDecimal.ZERO;
        }
        try {
            return new BigDecimal(value.trim());
        } catch (Exception e) {
            return BigDecimal.ZERO;
        }
    }

    private String syncSqdData(String strRequestData) throws IOException {
        log.info("结算收款单SyncAbstractServlet入参" + strRequestData);
        return NccHttpUtil.postSyncData(fyglConst.NCC_FYSQ_SJTB_URL, strRequestData, "SyncSkYsDataToNcc1.0", getClass());
    }
}
