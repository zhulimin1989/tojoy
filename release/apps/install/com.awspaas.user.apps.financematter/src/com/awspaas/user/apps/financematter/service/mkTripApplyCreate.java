package com.awspaas.user.apps.financematter.service;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.servicetask.ServiceDelegate;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilDate;
import com.actionsoft.bpms.util.UtilString;
import com.alibaba.fastjson.JSONArray;
import com.alibaba.fastjson.JSONObject;
import com.awspaas.user.apps.financematter.util.OAUtils;
import okhttp3.Response;

import java.awt.image.DataBufferShort;
import java.util.ArrayList;
import java.util.List;

public class mkTripApplyCreate extends ServiceDelegate {
    @Override
    public String getDescription() {
        return "调用此接口同步出差申请单到摩卡系统";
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
        System.out.println("同步出差申请单到摩卡系统处理开始");
        BO boTripm = ctx.getBO("BO_EU_BIZTRIPAPP");
        JSONObject joTripMdata = new JSONObject();
        joTripMdata.put("thirdPartApplyId", boTripm.get("DJBH")); // 外部审批单唯一标识ID，最大32
        joTripMdata.put("employeeUniqueIdentifier", boTripm.get("APPLICANTNO")); // 员工的唯一标识，由uniqueIdentifierType指定，目前支持六种，六选一
        joTripMdata.put("uniqueIdentifierType", 2); // 2 :员工工号
        joTripMdata.put("tripReason", boTripm.get("REASON")); // 写入字节最长8000
        joTripMdata.put("startDate", UtilDate.parseTsFromDateTime(boTripm.getString("GODATE"))); // 开始时间，时间戳(ms）
        joTripMdata.put("endDate", UtilDate.parseTsFromDateTime(boTripm.getString("BACKDATE"))); // 结束时间，时间戳(ms）
        joTripMdata.put("departureCityName", boTripm.get("CFCITY")); // 出发城市 城市名称需要和Moka People的匹配
        joTripMdata.put("destinationCityName", boTripm.get("ARICITY")); // 目标城市 城市名称需要和Moka People的匹配
        if (UtilString.isEmpty(boTripm.get("TRAVELERS_PK"))) {
            joTripMdata.put("recordForAssociates", 0); // 是否为同行人创建出差记录
        } else {
            joTripMdata.put("recordForAssociates", 1); // 是否为同行人创建出差记录
            String strTxr = boTripm.getString("TRAVELERS_PK");
            String[] arrYg = strTxr.split(",");
            List<String> lstmp = new ArrayList<String>();
            for (String strTxrTmp : arrYg) {
                String strTxrNoSql = "SELECT USERNO FROM ORGUSER WHERE USERID='" + strTxrTmp + "'";
                String strTxrNo = DBSql.getString(strTxrNoSql);
                lstmp.add(strTxrNo);
            }
            joTripMdata.put("associates", lstmp.toArray());
        }
        System.out.println("接口入参" + joTripMdata);
        Response response = OAUtils.postUtil("thirdPartTripAdd", joTripMdata);
        String strRtnData = response.body().string();
        JSONObject joRtn = JSONObject.parseObject(strRtnData);
        System.out.println("接口出参" + joRtn);
        String strCd = joRtn.getString("code");
        System.out.println("同步出差申请单到摩卡系统处理结束");
        if ("0".equals(strCd)) {
            return true;
        } else {
            return false;
        }
    }
}
