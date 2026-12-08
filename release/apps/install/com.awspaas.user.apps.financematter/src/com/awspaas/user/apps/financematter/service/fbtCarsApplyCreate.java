package com.awspaas.user.apps.financematter.service;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.bpmn.engine.servicetask.ServiceDelegate;
import com.alibaba.fastjson.JSONObject;
import com.awspaas.user.apps.financematter.util.FinancematterConst;
import com.awspaas.user.apps.financematter.util.FinancematterUtil;
import net.sf.json.JSONArray;

import java.util.ArrayList;
import java.util.List;

public class fbtCarsApplyCreate extends ServiceDelegate {
    @Override
    public String getDescription() {
        return "调用此接口同步用车申请单到分贝通系统";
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
        System.out.println("同步用车申请单到分贝通系统处理开始");
        BO boTripm = ctx.getBO("BO_EU_BIZCARSAPP");
        JSONObject joTripMdata = new JSONObject();
        joTripMdata.put("form_id", FinancematterConst.FBT_CARS_FORM_ID); // 模版ID
        joTripMdata.put("third_id", boTripm.getString("DJBH")); // 三方系统差旅申请单id
        joTripMdata.put("code", boTripm.getString("DJBH")); // 申请单业务编号
        joTripMdata.put("third_proposer_id", boTripm.getString("THIRD_ID")); // 人力系统的账号主键
        joTripMdata.put("name", "用车申请单"); // 差旅申请单名称
        joTripMdata.put("reason", boTripm.getString("REASON")); // 申请事由
        joTripMdata.put("remark", boTripm.getString("REMARK")); // 补充说明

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

        // 用车场景信息
        JSONObject joCars = new JSONObject();
        JSONArray jaCars = new JSONArray();
        joCars.put("start_time", boTripm.getString("KSDATE")); // 开始时间
        joCars.put("end_time", boTripm.getString("JSDATE")); // 结束时间
        joCars.put("amount", boTripm.getString("YCFY")); // 预估金额，单位为元。
        joCars.put("count", boTripm.getString("YCCNT")); // 用车次数
        // 用车城市
        String strYccs = boTripm.getString("YCCITY_PK");
        String[] arrYccs = strYccs.split(",");
        List<String> lstmp = new ArrayList<String>();
        for (String strYccsid : arrYccs) {
            lstmp.add(strYccsid);
        }
        joCars.put("city_ids", lstmp.toArray());
        jaCars.add(joCars);
        joTripMdata.put("cars", jaCars);
        // 自定义差旅申请单信息
        JSONObject joParams = new JSONObject();
        joParams.put("apply", joTripMdata);
        System.out.println("接口入参" + joParams.toJSONString());
        // 调用此接口新增自定义差旅申请单
        String strCode = FinancematterUtil.fbtTripCreateApi(joParams.toJSONString());
        System.out.println("接口出参" + strCode);
        System.out.println("同步用车申请单到分贝通系统处理结束");
        if ("0".equals(strCode)) {
            return true;
        } else {
            return false;
        }
    }
}
