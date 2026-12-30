package com.tojoy.apps.fygl.job;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.TimeUnit;

import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;
import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.sdk.local.SDK;
import com.actionsoft.sdk.local.api.LogAPI;
import com.alibaba.fastjson.JSON;
import com.alibaba.fastjson.JSONArray;
import com.alibaba.fastjson.JSONObject;
import com.tojoy.apps.fygl.Const.fyglConst;
import com.tojoy.apps.fygl.pojo.lsjkPojo;
import okhttp3.MediaType;
import okhttp3.OkHttpClient;
import okhttp3.Request;
import okhttp3.RequestBody;
import okhttp3.Response;

public class mvLsjkData implements IJob {

    public String getDescription() {
        return "调用接口从NC633系统将经办人的历史借款单据迁移到NCC系统";
    }

    public String getProvider() {
        return "张志东";
    }

    public String getVersion() {
        return "1.0";
    }

    /**
     * NC633历史借款单接口
     */
    private List<lsjkPojo> queryLsJkData() throws IOException {
        List<lsjkPojo> lsJkData = new ArrayList<>();
        OkHttpClient client = new OkHttpClient().newBuilder()
                .connectTimeout(fyglConst.TIME_OF_DURATION, TimeUnit.SECONDS)
                .writeTimeout(fyglConst.TIME_OF_DURATION, TimeUnit.SECONDS)
                .readTimeout(fyglConst.TIME_OF_DURATION, TimeUnit.SECONDS).build();
        MediaType mediaType = MediaType.parse("text/plain");
        RequestBody body = RequestBody.create(mediaType, "data=");
        Request request = new Request.Builder().url(fyglConst.NC633_JKSJQY_URL).method("POST", body)
                .addHeader("Content-Type", "application/x-www-form-urlencoded").build();
        Response response = client.newCall(request).execute();
        String jsonData = response.body().string();
        JSONObject jsoLsjkData = JSON.parseObject(jsonData);
        String code = jsoLsjkData.getString("success"); // 返回状态码
        if ("Y".equals(code)) {
            JSONArray jaLsjkData = JSON.parseArray(JSON.toJSONString(jsoLsjkData.get("data")));
            lsJkData = JSON.parseArray(jaLsjkData.toString(), lsjkPojo.class);
        }
        return lsJkData;
    }

    @Override
    public void execute(JobExecutionContext arg0) throws JobExecutionException {
        List<lsjkPojo> lsLsjkData;
        try {
            lsLsjkData = queryLsJkData();
            List<BO> lsBoLsjk = new ArrayList<>();
            for (lsjkPojo lsjkData : lsLsjkData) {
                String strOrgUserSql = "SELECT DEPARTMENTID,USERID FROM ORGUSER WHERE EXT4='"
                        + lsjkData.getJbrsfzh() + "'";
                RowMap rmUserData = DBSql.getMap(strOrgUserSql);
                if (null != rmUserData) {
                    String strJbrBm = rmUserData.getString("DEPARTMENTID");
                    String strBmPath = SDK.getRuleAPI().executeAtScript("@departmentPathId(org," + strJbrBm + ")");
                    String strJbr = rmUserData.getString("USERID");

                    BO boLsjk = new BO();
                    boLsjk.set("JBRID", strJbr); // 经办人
                    boLsjk.set("JBRBM", strBmPath); // 经办人部门
                    boLsjk.set("DJBH", lsjkData.getDjbh()); // 单据编号
                    if (null != lsjkData.getCustaxpayerid() && !"".equals(lsjkData.getCustaxpayerid())) {
                        boLsjk.set("SKDX", "1"); // 收款对象
                        boLsjk.set("SKDW", lsjkData.getCusname()); // 收款单位
                        boLsjk.set("SKDW_PK", lsjkData.getCustaxpayerid()); // 收款单位PK
                    } else {
                        boLsjk.set("SKDX", "3"); // 收款对象
                        boLsjk.set("SKDW", lsjkData.getSkrname()); // 收款单位
                        boLsjk.set("SKDW_PK", lsjkData.getSkrsfzh()); // 收款单位PK
                    }

                    if (null == lsjkData.getHtcode() || "".equals(lsjkData.getHtcode())) {
                        boLsjk.set("HTBH", lsjkData.getDjbh()); // 合同单号
                        boLsjk.set("HTJE", lsjkData.getTotal()); // 合同总金额
                    } else {
                        boLsjk.set("HTBH", lsjkData.getHtcode()); // 合同单号
                        boLsjk.set("HTJE", lsjkData.getHtamount()); // 合同总金额
                    }
                    boLsjk.set("FKSY", lsjkData.getZy()); // 事由
                    boLsjk.set("FKDW", lsjkData.getOrgname()); // 付款单位
                    boLsjk.set("FKJE", lsjkData.getTotal()); // 付款金额合计
                    boLsjk.set("WCYE", lsjkData.getWcxje()); // 未冲消余额
                    boLsjk.set("FKDW_PK", lsjkData.getOrganizationcode()); // 付款单位PK

                    lsBoLsjk.add(boLsjk);
                }
            }
            if (!lsBoLsjk.isEmpty()) {
                UserContext uc = UserContext.fromUID("admin");
                SDK.getBOAPI().createDataBO("BO_TJ_DCLSJK", lsBoLsjk, uc);
            }

        } catch (IOException e) {
            LogAPI.getLogger(this.getClass()).error("调用NC633历史借款单接口异常", e);
        }
    }

}
