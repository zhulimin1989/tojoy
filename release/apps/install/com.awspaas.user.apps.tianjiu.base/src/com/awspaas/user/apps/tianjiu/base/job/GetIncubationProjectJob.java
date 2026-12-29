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
    private static final int PAGE_SIZE = 100;
    private static final int MAX_PAGES = 500;
    private static final OkHttpClient KFXM_HTTP_CLIENT = new OkHttpClient.Builder()
            .connectTimeout(30, TimeUnit.SECONDS)
            .writeTimeout(60, TimeUnit.SECONDS)
            .readTimeout(120, TimeUnit.SECONDS)
            .build();
    private static final OkHttpClient NCC_HTTP_CLIENT = new OkHttpClient.Builder()
            .connectTimeout(30, TimeUnit.SECONDS)
            .writeTimeout(60, TimeUnit.SECONDS)
            .readTimeout(120, TimeUnit.SECONDS)
            .build();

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
        int pageNo = 0;
        List<BO> lsPrj = new ArrayList<BO>();
        JSONArray jaNccData = new JSONArray();
        do {
            if (pageNo >= MAX_PAGES) {
                LogAPI.getLogger(this.getClass()).warn("开发项目增量同步超过最大页数限制,停止分页,startPoint=" + iCnt);
                break;
            }
            strKfxmInfo = "";
            try {
                strKfxmInfo = getKfxmInfo(iCnt);
            } catch (Exception e) {
                // 单页获取失败记录日志并保留已处理的数据，避免整批任务异常中断
                LogAPI.getLogger(this.getClass()).error("开发项目增量同步获取分页数据失败,startPoint=" + iCnt, e);
                break;
            }
            JSONArray jaData = null;
            try {
                jaData = JSONArray.parseArray(strKfxmInfo);
            } catch (Exception parseEx) {
                LogAPI.getLogger(this.getClass()).error("开发项目增量同步解析分页数据失败,startPoint=" + iCnt, parseEx);
                break;
            }
            if (jaData == null || jaData.size() == 0) {
                bLoop = false;
            } else {
                for (int i = 0; i < jaData.size(); i++) {
                    try {
                        JSONObject jsoLine = JSONObject.parseObject(JSONObject.toJSONString(jaData.get(i)));
                        if (jsoLine == null || UtilString.isEmpty(jsoLine.get("old_pro_no"))) {
                            continue;
                        }
                        String strProNo = jsoLine.getString("old_pro_no"); // 项目编号
                        String strProNm = jsoLine.getString("pro_name"); // 项目名称
                        String strNewProNo = jsoLine.getString("pro_no"); // 项目编号
                        // 项目所属集团
                        JSONArray jaProGro = jsoLine.getJSONArray("pro_group");
                        if (jaProGro == null || jaProGro.size() == 0) {
                            LogAPI.getLogger(this.getClass()).warn("开发项目同步跳过缺少项目所属集团的记录,pro_no=" + strProNo);
                            continue;
                        }
                        JSONObject jsoProGro = JSONObject.parseObject(JSONObject.toJSONString(jaProGro.get(0)));
                        if (jsoProGro == null) {
                            LogAPI.getLogger(this.getClass()).warn("开发项目同步跳过项目所属集团为空的记录,pro_no=" + strProNo);
                            continue;
                        }
                        String strDeptName = jsoProGro.getString("deptName");
                        // 项目状态
                        String strProst = "";
                        Object stateObj = jsoLine.get("pro_state");
                        if (stateObj instanceof JSONObject) {
                            strProst = ((JSONObject) stateObj).getString("value");
                        } else if (stateObj != null) {
                            JSONObject jsoProSt = JSONObject.parseObject(String.valueOf(stateObj));
                            if (jsoProSt != null) {
                                strProst = jsoProSt.getString("value");
                            }
                        }
                        BO boXm = new BO();
                        boXm.set("PRJ_NM_LVL2", strDeptName);
                        boXm.set("PRJ_NM_LVL3", strProNm);
                        boolean closed = "XMZT-4".equals(strProst) || "XMZT-5".equals(strProst) || "XMZT-6".equals(strProst);
                        if (closed) {
                            boXm.set("IS_ACTIVE", 1);
                        } else {
                            boXm.set("IS_ACTIVE", 0);
                        }

                        String isCzSql = "select ID from BO_TJ_XMZD where PRJ_NM_LVL1='开发项目' and PRJ_CODE=?";
                        String strPrjNo = DBSql.getString(isCzSql, new Object[]{strProNo});
                        String strDepNo = null;
                        if (UtilString.isNotEmpty(strDeptName)) {
                            String strDepNoSql = "SELECT DEPARTMENTNO FROM ORGDEPARTMENT WHERE DEPARTMENTNAME=?";
                            strDepNo = DBSql.getString(strDepNoSql, new Object[]{strDeptName});
                        }
                        if (UtilString.isNotEmpty(strDepNo)) {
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
                        // 同步项目到分贝通，第三方异常不影响本地数据同步
                        try {
                            if (closed) {
                                syncXmToClptUtil.syncXmForFbt("3", strProNo, strProNm);
                            } else {
                                syncXmToClptUtil.syncXmForFbt("1", strProNo, strProNm);
                            }
                        } catch (Exception fbtEx) {
                            LogAPI.getLogger(this.getClass()).error("同步项目到分贝通异常,pro_no=" + strProNo, fbtEx);
                        }
                        JSONObject joNccData = new JSONObject();
                        joNccData.put("code", strProNo);
                        joNccData.put("name", strProNm);
                        jaNccData.add(joNccData);
                    } catch (Exception rowEx) {
                        LogAPI.getLogger(this.getClass()).error("开发项目增量同步第" + i + "条记录处理异常,startPoint=" + iCnt, rowEx);
                    }
                }
                iCnt = iCnt + PAGE_SIZE;
                pageNo++;
            }
        } while (bLoop);
        // 项目字典表(BO_TJ_XMZD)数据创建
        if (lsPrj.size() > 0) {
            SDK.getBOAPI().createDataBO("BO_TJ_XMZD", lsPrj, null);
        }
        // 新增和更新（及状态变更）的项目均同步到NCC
        if (jaNccData.size() > 0) {
            JSONObject joNccData = new JSONObject();
            joNccData.put("data", jaNccData);
            try {
                syncPmissPrjToNcc(joNccData.toString());
            } catch (Exception e) {
                LogAPI.getLogger(this.getClass()).error("同步项目信息到NCC异常", e);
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
        if (map_date != null && map_date.get("BEGIN_DATE") != null && map_date.get("END_DATE") != null) {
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

        String paraKfxm = "{\"limitNum\":" + PAGE_SIZE + ",\"startPoint\":" + startPoint
                + ",\"selectFields\":[\"pro_no\",\"pro_name\",\"pro_state\",\"pro_group\"],"
                + "\"conditions\":[{\"conditionRel\":\"AND\",\"conditionType\":\"RANGE\",\"controlType\":\"updateTime\",\"field\":\"update_time\",\"values\":["
                + dBegin + "," + dEnd + "]}],\"sorts\":[{\"field\":\"update_time\",\"sortType\":\"asc\"}]}";

        MediaType mediaType = MediaType.parse("application/json");
        RequestBody body = RequestBody.create(mediaType, paraKfxm);
        Request request = new Request.Builder().url(tianjiuBaseConst.API_GET_PROJECT_URL).method("POST", body)
                .addHeader("tj-apikey", tianjiuBaseConst.API_HEADER_TJ_APIKEY)
                .addHeader("Content-Type", "application/json").build();
        Response response = null;
        try {
            response = KFXM_HTTP_CLIENT.newCall(request).execute();
            if (!response.isSuccessful() || response.body() == null) {
                throw new IOException("获取开发项目接口HTTP异常,httpCode=" + response.code());
            }
            String jsonData = response.body().string();
            JSONObject jsoUserData = JSON.parseObject(jsonData);
            if (jsoUserData == null) {
                throw new BPMNError("get_data_list", "获取开发项目接口返回内容为空");
            }
            String code = jsoUserData.getString("code"); // 返回状态码
            if ("200".equals(code)) {
                String strXmData = jsoUserData.getString("data");
                return strXmData == null ? "[]" : strXmData;
            } else {
                throw new BPMNError("get_data_list", jsoUserData.getString("msg"));
            }
        } finally {
            if (response != null) {
                try {
                    if (response.body() != null) {
                        response.body().close();
                    }
                } catch (Exception ignore) {
                    // 忽略关闭异常
                }
            }
        }
    }

    /**
     * @param strPrjInfo 同步PMISS项目信息到NCC系统
     * @return
     * @throws Exception
     * @author 张志东
     */
    private static void syncPmissPrjToNcc(String strPrjInfo) throws IOException {
        MediaType mediaType = MediaType.parse("application/x-www-form-urlencoded");
        RequestBody body = RequestBody.create(mediaType, strPrjInfo);
        Request request = new Request.Builder()
                .url(tianjiuBaseConst.NCC_SYNC_PMISS_URL)
                .method("POST", body)
                .addHeader("Content-Type", "application/x-www-form-urlencoded")
                .addHeader("charset", "UTF-8")
                .build();
        Response response = null;
        try {
            response = NCC_HTTP_CLIENT.newCall(request).execute();
            if (!response.isSuccessful()) {
                LogAPI.getLogger(GetIncubationProjectJob.class).warn("同步项目信息到NCC返回异常状态,httpCode=" + response.code());
            }
        } finally {
            if (response != null) {
                try {
                    if (response.body() != null) {
                        response.body().close();
                    }
                } catch (Exception ignore) {
                    // 忽略关闭异常
                }
            }
        }
    }
}
