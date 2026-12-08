package com.awspaas.user.apps.financematter.service;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.servicetask.ServiceDelegate;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.alibaba.fastjson.JSONObject;
import com.awspaas.user.apps.financematter.util.FinancematterConst;
import com.awspaas.user.apps.financematter.util.FinancematterUtil;
import net.sf.json.JSONArray;
import okhttp3.*;

import java.io.IOException;
import java.util.List;
import java.util.concurrent.TimeUnit;

public class fbtTripApplyCreate extends ServiceDelegate {
    @Override
    public String getDescription() {
        return "调用此接口同步差旅申请单到分贝通系统";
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
        System.out.println("同步出差申请单到分贝通系统处理开始");
        BO boTripm = ctx.getBO("BO_EU_BIZTRIPAPP");
        JSONObject joTripMdata = new JSONObject();
        joTripMdata.put("form_id", FinancematterConst.FBT_TRIP_FORM_ID); // 模版ID
        joTripMdata.put("third_id", boTripm.getString("DJBH")); // 三方系统差旅申请单id
        joTripMdata.put("code", boTripm.getString("DJBH")); // 申请单业务编号
        joTripMdata.put("third_proposer_id", boTripm.getString("THIRD_ID")); // 人力系统的账号主键
        joTripMdata.put("name", "出差申请单"); // 差旅申请单名称
        joTripMdata.put("reason", boTripm.getString("REASON")); // 申请事由
        joTripMdata.put("remark", boTripm.getString("REMARK")); // 补充说明
        // 出行人(同行人)
        if (!UtilString.isEmpty(boTripm.get("TRAVELERS"))) {
            String[] arrTxr;
            arrTxr = boTripm.getString("TRAVELERS").split(",");
            JSONArray jaTxr = new JSONArray();
            for (String strTxr : arrTxr) {
                JSONObject joTxr = new JSONObject();
                joTxr.put("name", strTxr);
                jaTxr.add(joTxr);
            }
            joTripMdata.put("users", jaTxr); // 出行人列表
        }
        // 成本中心
        // 费用归属明细
        JSONObject joFygss = new JSONObject();
        JSONArray jaFygss = new JSONArray();
        joFygss.put("third_id", boTripm.getString("COSTCENTER_PK")); // 三方系统项目ID
        jaFygss.add(joFygss);
        JSONObject joFygs = new JSONObject();
        JSONArray jaFygs = new JSONArray();
        joFygs.put("details", jaFygss); // 费用归属明细
        joFygs.put("type", 2); // 费用归属类型
        jaFygs.add(joFygs);
        joTripMdata.put("cost_attributions", jaFygs); // 费用归属

        JSONArray jaHcXcMx = new JSONArray();
        JSONArray jaFjXcMx = new JSONArray();
        JSONArray jaJdXcMx = new JSONArray();
        List<BO> lsTrips = ctx.getBOQuery("BO_EU_ITININFO").list();
        for (BO boTrips : lsTrips) {
            String strTriptype = boTrips.getString("TRIPTYPE");
            // 类型
            if ("XCLX01".equals(strTriptype)) {
                // 飞机
                String strCfcs = boTrips.getString("CFCITY_PK");
                String strMdcs = boTrips.getString("ARICITY_PK");
                String strGjSql = "SELECT COUNT(ID) AS GJCNT FROM BO_EU_CLPTCS_DA WHERE (CSCD='"
                        + strCfcs + "' OR CSCD='" + strMdcs + "') AND GJCD!='" + FinancematterConst.CLY_GB_ZGCD + "'";
                int iGjcnt = DBSql.getInt(strGjSql, "GJCNT");
                JSONObject joFjXc = new JSONObject();
                // 机票类型
                if (iGjcnt > 0) {
                    joFjXc.put("type", 2);
                } else {
                    joFjXc.put("type", 1);
                }
                // 行程类型
                if ("LXCD01".equals(boTrips.get("DCORWF"))) {
                    joFjXc.put("trip_type", 1);
                } else {
                    joFjXc.put("trip_type", 2);
                }
                joFjXc.put("start_time", boTrips.get("GODATE")); // 出发开始时间
                joFjXc.put("back_start_time", boTrips.get("BACKDATE")); // 回程开始时间
                joFjXc.put("start_city_id", strCfcs); // 行程开始的城市ID
                joFjXc.put("end_city_id", strMdcs); // 行程开始的城市ID
                jaFjXcMx.add(joFjXc);
            } else if ("XCLX02".equals(strTriptype)) {
                // 火车
                JSONObject joHcXc = new JSONObject();
                joHcXc.put("start_time", boTrips.get("GODATE")); // 出发开始时间
                joHcXc.put("end_time", boTrips.get("BACKDATE")); // 出发结束时间
                joHcXc.put("start_city_id", boTrips.get("CFCITY_PK")); // 行程开始的城市ID
                joHcXc.put("end_city_id", boTrips.get("ARICITY_PK")); // 行程到达城市ID
                jaHcXcMx.add(joHcXc);
            } else {
                // 酒店
                JSONObject joJdXc = new JSONObject();
                joJdXc.put("start_time", boTrips.get("GODATE")); // 行程开始时间
                joJdXc.put("end_time", boTrips.get("BACKDATE")); // 行程结束时间
                joJdXc.put("city_id", boTrips.get("ARICITY_PK")); // 目的城市ID
                jaJdXcMx.add(joJdXc);
            }
        }
        if (jaHcXcMx.size() > 0) {
            joTripMdata.put("trains", jaHcXcMx); // 火车场景信息
        }
        if (jaFjXcMx.size() > 0) {
            joTripMdata.put("airs", jaFjXcMx); // 机票场景信息
        }
        if (jaJdXcMx.size() > 0) {
            joTripMdata.put("hotels", jaJdXcMx); // 酒店场景信息
        }

        JSONObject joParams = new JSONObject();
        joParams.put("apply", joTripMdata);
        System.out.println("接口入参" + joParams.toJSONString());
        // 调用此接口新增自定义差旅申请单
        String strCode = FinancematterUtil.fbtTripCreateApi(joParams.toJSONString());
        System.out.println("接口出参" + strCode);
        System.out.println("同步出差申请单到分贝通系统处理结束");
        if ("0".equals(strCode)) {
            return true;
        } else {
            return false;
        }
    }
}
