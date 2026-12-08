package com.awspaas.user.apps.tianjiu.base.job;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.BPMNError;
import com.actionsoft.sdk.local.SDK;
import com.actionsoft.sdk.local.api.LogAPI;
import com.alibaba.fastjson.JSON;
import com.alibaba.fastjson.JSONArray;
import com.alibaba.fastjson.JSONObject;
import com.awspaas.user.apps.tianjiu.base.util.syncXmToClptUtil;
import com.awspaas.user.apps.tianjiu.base.util.tianjiuBaseConst;
import com.awspaas.user.apps.tianjiu.base.util.tianjiuBaseUtil;
import okhttp3.*;
import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;

import java.io.IOException;
import java.text.SimpleDateFormat;
import java.util.*;
import java.util.concurrent.TimeUnit;

public class GetIncubationProjectJob implements IJob {
    public String getDescription() {
        return "调用天基道系统根据更新时间增量同步开发项目信息";
    }

    public String getProvider() {
        return "张志东";
    }

    public String getVersion() {
        return "1.0";
    }

    @Override
    public void execute(JobExecutionContext arg0) throws JobExecutionException {
        String strKfxmInfo = "";
        boolean bLoop = true;
        int iCnt = 1;
        List<BO> lsPrj = new ArrayList<BO>();
        JSONArray jaNccData = new JSONArray();
        do {
            strKfxmInfo = "";
            try {
                strKfxmInfo = getKfxmInfo(iCnt);
            } catch (Exception e) {
                throw new BPMNError("get_data_list", e.toString());
            }
            JSONArray jaData = JSONArray.parseArray(strKfxmInfo);
            if (jaData.size() == 0) {
                bLoop = false;
            } else {
                for (int i = 0; i < jaData.size(); i++) {
                    JSONObject jsoLine = JSONObject.parseObject(JSONObject.toJSONString(jaData.get(i)));
                    if (!UtilString.isEmpty(jsoLine.get("old_pro_no"))) {
                        String strProNo = jsoLine.getString("old_pro_no"); // 项目编号
                        String strProNm = jsoLine.getString("pro_name"); // 项目名称
                        String strNewProNo = jsoLine.getString("pro_no"); // 项目编号
                        // 项目所属集团
                        JSONArray jaProGro = jsoLine.getJSONArray("pro_group");
                        JSONObject jsoProGro = JSONObject.parseObject(JSONObject.toJSONString(jaProGro.get(0)));
                        String strDeptName = jsoProGro.getString("deptName");
                        // 项目状态
                        JSONObject jsoProSt = JSONObject.parseObject(jsoLine.getString("pro_state"));
                        String strProst = jsoProSt.getString("value");
                        BO boXm = new BO();
                        boXm.set("PRJ_NM_LVL2", strDeptName);
                        boXm.set("PRJ_NM_LVL3", strProNm);
                        if ("XMZT-4".equals(strProst) || "XMZT-5".equals(strProst) || "XMZT-6".equals(strProst)) {
                            boXm.set("IS_ACTIVE", 1);
                            // 同步项目到分贝通
                            syncXmToClptUtil.syncXmForFbt("3", strProNo, strProNm);
                        } else {
                            boXm.set("IS_ACTIVE", 0);
                            // 同步项目到分贝通
                            syncXmToClptUtil.syncXmForFbt("1", strProNo, strProNm);
                        }

                        String isCzSql = "select ID from BO_TJ_XMZD where PRJ_NM_LVL1='开发项目' and PRJ_CODE='" + strProNo
                                + "'";
                        String strPrjNo = DBSql.getString(isCzSql);
                        String strDepNoSql = "SELECT DEPARTMENTNO FROM ORGDEPARTMENT WHERE DEPARTMENTNAME='" + strDeptName + "'";
                        String strDepNo = DBSql.getString(strDepNoSql);
                        if (strDepNo.length() > 0) {
                            boXm.set("PRJ_BZ", strDepNo);
                        }
                        boXm.set("NEW_PRJ_CODE", strNewProNo);
                        if (UtilString.isNotEmpty(strPrjNo)) {
                            boXm.setId(strPrjNo);
                            SDK.getBOAPI().update("BO_TJ_XMZD", boXm);
                        } else {
                            boXm.set("PRJ_NM_LVL1", "开发项目");
                            boXm.set("PRJ_CODE", strProNo);
                            lsPrj.add(boXm);
                        }
                        JSONObject joNccData = new JSONObject();
                        joNccData.put("code", strProNo);
                        joNccData.put("name", strProNm);
                        jaNccData.add(joNccData);
                    }
                }
                iCnt = iCnt + 100;
            }
        } while (bLoop);
        // 项目字典表(BO_TJ_XMZD)数据创建
        if (lsPrj.size() > 0) {
            SDK.getBOAPI().createDataBO("BO_TJ_XMZD", lsPrj, null);
            JSONObject joNccData = new JSONObject();
            joNccData.put("data", jaNccData);
            try {
                syncPmissPrjToNcc(joNccData.toString());
            } catch (IOException e) {
                LogAPI.getLogger(this.getClass()).error(e.toString());
            }
        }
    }

    /**
     * @param startPoint 从结果集的第几条开始查询
     * @return
     * @throws Exception
     * @author 张志东
     */
    private static String getKfxmInfo(int startPoint) throws Exception {
        String dBegin = "";
        String dEnd = "";
        String sql_date = "select BEGIN_DATE,END_DATE FROM BO_EU_START";
        Map<String, Object> map_date = DBSql.getMap(sql_date, new Object[]{});
        if (map_date != null) {
            dBegin = tianjiuBaseUtil.TimeChangeToken(map_date.get("BEGIN_DATE").toString());
            dEnd = tianjiuBaseUtil.TimeChangeToken(map_date.get("END_DATE").toString());
        } else {
            SimpleDateFormat df1 = new SimpleDateFormat("yyyy-MM-dd 00:00:00");
            SimpleDateFormat df2 = new SimpleDateFormat("yyyy-MM-dd 23:59:59");

            Calendar nowDate = Calendar.getInstance();
            nowDate.add(Calendar.DATE, -1);
            Date dYt = nowDate.getTime();

            dBegin = tianjiuBaseUtil.TimeChangeToken(df1.format(dYt));
            dEnd = tianjiuBaseUtil.TimeChangeToken(df2.format(dYt));
        }

        String paraKfxm = "{\"limitNum\":100,\"startPoint\":" + startPoint
                + ",\"selectFields\":[\"pro_no\",\"pro_name\",\"pro_state\",\"pro_group\"],"
                + "\"conditions\":[{\"conditionRel\":\"AND\",\"conditionType\":\"RANGE\",\"controlType\":\"updateTime\",\"field\":\"update_time\",\"values\":["
                + dBegin + "," + dEnd + "]}],\"sorts\":[{\"field\":\"update_time\",\"sortType\":\"asc\"}]}";

        OkHttpClient client = new OkHttpClient().newBuilder()
                .connectTimeout(tianjiuBaseConst.TIME_OF_DURATION, TimeUnit.SECONDS)
                .writeTimeout(tianjiuBaseConst.TIME_OF_DURATION, TimeUnit.SECONDS)
                .readTimeout(tianjiuBaseConst.TIME_OF_DURATION, TimeUnit.SECONDS).build();
        MediaType mediaType = MediaType.parse("application/json");
        RequestBody body = RequestBody.create(mediaType, paraKfxm);
        Request request = new Request.Builder().url(tianjiuBaseConst.API_GET_PROJECT_URL).method("POST", body)
                .addHeader("tj-apikey", "36f89ff7b715b43ce23245fb97af192e")
                .addHeader("Content-Type", "application/json").build();
        Response response = client.newCall(request).execute();
        String jsonData = response.body().string();
        JSONObject jsoUserData = JSON.parseObject(jsonData);
        String code = jsoUserData.getString("code"); // 返回状态码
        if ("200".equals(code)) {
            String strXmData = jsoUserData.getString("data");
            return strXmData;
        } else {
            throw new BPMNError("get_data_list", jsoUserData.getString("msg"));
        }
    }

    /**
     * @param strPrjInfo 同步PMISS项目信息到NCC系统
     * @return
     * @throws Exception
     * @author 张志东
     */
    private static void syncPmissPrjToNcc(String strPrjInfo) throws IOException {
        OkHttpClient client = new OkHttpClient().newBuilder()
                .build();
        MediaType mediaType = MediaType.parse("application/x-www-form-urlencoded");
        RequestBody body = RequestBody.create(mediaType, strPrjInfo);
        Request request = new Request.Builder()
                .url(tianjiuBaseConst.NCC_SYNC_PMISS_URL)
                .method("POST", body)
                .addHeader("Content-Type", "application/x-www-form-urlencoded")
                .addHeader("charset", "UTF-8")
                .build();
        Response response = client.newCall(request).execute();
    }
}
