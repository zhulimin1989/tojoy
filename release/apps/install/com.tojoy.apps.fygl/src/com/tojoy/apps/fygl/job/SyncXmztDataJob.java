package com.tojoy.apps.fygl.job;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.sdk.local.SDK;
import com.alibaba.fastjson.JSONArray;
import com.alibaba.fastjson.JSONObject;
import okhttp3.*;
import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.text.SimpleDateFormat;
import java.util.*;
import java.util.concurrent.TimeUnit;

public class SyncXmztDataJob implements IJob {

    public String getDescription() {
        return "调用项目中台接口根据更新时间增量同步项目档案";
    }

    public String getProvider() {
        return "聂超妹";
    }

    public String getVersion() {
        return "1.0";
    }

    //String appId = "bosscloud";//测试环境
    //String appKey = "1234567890";//测试环境

    String appId = "cwzt";//正式环境
    String appKey = "FJl7T1cjzlqS5rGI";//正式环境

    JSONObject syncNccProject = new JSONObject();

    private static final OkHttpClient HTTP_CLIENT = new OkHttpClient.Builder()
            .connectTimeout(15, TimeUnit.SECONDS)
            .writeTimeout(60, TimeUnit.SECONDS)
            .readTimeout(120, TimeUnit.SECONDS)
            .build();

    @Override
    public void execute(JobExecutionContext jobExecutionContext) throws JobExecutionException {
        try {
            syncNccProject = new JSONObject();
            SimpleDateFormat df1 = new SimpleDateFormat("yyyy-MM-dd 00:00:00");
            SimpleDateFormat df2 = new SimpleDateFormat("yyyy-MM-dd 23:59:59");
            Calendar nowDate = Calendar.getInstance();
            nowDate.add(Calendar.DATE, -1);
            Date dYt = nowDate.getTime();
            String dBegin = df1.format(dYt);
            String dEnd = df2.format(dYt);
            String sql_date = "select BEGIN_DATE,END_DATE FROM BO_EU_START";
            Map<String, Object> map_date = DBSql.getMap(sql_date, new Object[]{});
            if (map_date != null) {
                String strBegin = map_date.get("BEGIN_DATE") == null ? "" : String.valueOf(map_date.get("BEGIN_DATE")).trim();
                String strEnd = map_date.get("END_DATE") == null ? "" : String.valueOf(map_date.get("END_DATE")).trim();
                if (!strBegin.isEmpty()) {
                    dBegin = strBegin;
                }
                if (!strEnd.isEmpty()) {
                    dEnd = strEnd;
                }
            }
            System.out.println("项目同步开始时间:" + dBegin);
            System.out.println("项目同步结束时间:" + dEnd);

            getXmztProject(dBegin, dEnd);
            getXmztSubProject(dBegin, dEnd);

            JSONObject nccData = new JSONObject();
            nccData.put("data", syncNccProject);
            syncXMZTPrjToNcc(nccData.toString());

            System.out.println("项目同步完成:");
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    private JSONObject requestPage(String url, JSONObject bodyJson) throws IOException {
        MediaType mediaType = MediaType.parse("application/json");
        RequestBody body = RequestBody.create(mediaType, bodyJson.toString());
        long timestamp = System.currentTimeMillis();
        String content = bodyJson.toString() + String.valueOf(timestamp) + appKey;
        String obtainingSign = md5(content.getBytes(StandardCharsets.UTF_8));
        Request request = new Request.Builder()
                .url(url)
                .post(body).addHeader("Content-Type", "application/json")
                .addHeader("appId", appId)
                .addHeader("timestamp", String.valueOf(timestamp))
                .addHeader("sign", obtainingSign).build();
        Response response = HTTP_CLIENT.newCall(request).execute();
        try (ResponseBody responseBody = response.body()) {
            if (responseBody == null) {
                return null;
            }
            String jsonData = responseBody.string();
            return JSONObject.parseObject(jsonData);
        }
    }

    //根据更新时间调用项目中台子项目名称接口
    public void getXmztSubProject(String dBegin, String dEnd) {
        try {
            List<BO> subProjectBOs = new ArrayList<BO>();
            JSONArray lv3Projects = new JSONArray();
            int i = 1;
            boolean bLoop = true;
            while (bLoop) {
                JSONObject bodyJson = new JSONObject();
                bodyJson.put("startUpdateDate", dBegin);
                bodyJson.put("endUpdateDate", dEnd);
                bodyJson.put("showStatus", 0);//可见范围：0-所有都可见，1-管理后台可见，2-已发布项目可见
                bodyJson.put("pageIndex", i);
                bodyJson.put("pageSize", "100");
                //.url("https://test-bosscloud-gateway.tojoycloud.org/api/project-center/open/querySubProjectBySearch")//项目中台测试环境
                // .url("https://tojoyboss.tojoycloud.org/api/project-center/open/querySubProjectBySearch")//项目中台开发环境
                JSONObject jsoUserData = requestPage("https://app.tojoyboss.com/api/project-center/open/querySubProjectBySearch", bodyJson);
                if (jsoUserData == null) {
                    break;
                }
                String code = jsoUserData.getString("code"); // 返回状态码
                if (!"1".equals(code)) {
                    break;
                }
                JSONObject dataObject = jsoUserData.getJSONObject("data");
                if (dataObject == null) {
                    break;
                }
                int pages;
                try {
                    pages = Integer.parseInt(dataObject.getString("pages"));
                } catch (Exception ex) {
                    break;
                }
                if (pages <= 0) {
                    break;
                }
                JSONArray array = dataObject.getJSONArray("records");
                if (array != null && !array.isEmpty()) {
                    for (int j = 0; j < array.size(); j++) {
                        JSONObject subXmObj = JSONObject.parseObject(JSONObject.toJSONString(array.get(j)));
                        if (subXmObj == null) {
                            continue;
                        }
                        String strProjectId = subXmObj.getString("projectId");
                        String strSubProjectId = subXmObj.getString("subprojectId");
                        if (strProjectId == null || strProjectId.trim().isEmpty()
                                || strSubProjectId == null || strSubProjectId.trim().isEmpty()) {
                            continue;
                        }
                        String PRJCOUNTSql = "select count(PROJECTID) as PRJCOUNT  from BO_EU_PROJECT where PROJECTID=?";
                        int PRJCOUNT = DBSql.getInt(PRJCOUNTSql, new Object[]{strProjectId});
                        if (PRJCOUNT == 0) {//如果归属集团为空，说明是历史集团，BPM暂不需要，不取
                            continue;
                        }
                        if ("true".equals(subXmObj.getString("isProduct"))) {//“是否为商品”值为“true”的不取
                            continue;
                        }
                        BO subProjectBO = new BO();
                        subProjectBO.set("PROJECTID", strProjectId);//项目编号（对应BPM二级编码）
                        subProjectBO.set("PROJECTNAME", subXmObj.getString("projectName"));//项目名称（对应BPM二级名称）
                        subProjectBO.set("SUBPROJECTID", strSubProjectId);//子项目编号（对应BPM三级编码）
                        subProjectBO.set("SUBPROJECTIDNAME", subXmObj.getString("subprojectName"));//子项目名称（对应BPM三级名称）
                        subProjectBO.set("SUBPROJECTTYPE", subXmObj.getString("subprojectType"));//子项目模式编码
                        subProjectBO.set("SUBPROJECTTYPENAME", subXmObj.getString("subprojectTypeName"));//子项目模式名称
                        subProjectBO.set("ISPRODUCT", subXmObj.getString("isProduct"));//是否商品
//                          subProjectBO.set("SUBPROJECTREMARK",subXmObj.getString("subprojectRemark"));//子项目备注

                        if (strSubProjectId.contains("'")) {
                            continue;
                        }
                        String chkSql = "select ID from BO_EU_SUBPROJECT where SUBPROJECTID=?";
                        String id = DBSql.getString(chkSql, new Object[]{strSubProjectId});
                        if (UtilString.isNotEmpty(id)) {
                            subProjectBO.setId(id);
                            SDK.getBOAPI().update("BO_EU_SUBPROJECT", subProjectBO);
                        } else {
                            subProjectBOs.add(subProjectBO);
                        }

                        JSONObject syncNccSubProject = new JSONObject();
                        syncNccSubProject.put("code", strSubProjectId);
                        syncNccSubProject.put("name", subXmObj.getString("subprojectName"));
                        syncNccSubProject.put("level", "3");
                        syncNccSubProject.put("pid", strProjectId);
                        syncNccSubProject.put("subprojectType", subXmObj.getString("subprojectType"));
                        syncNccSubProject.put("subprojectTypeName", subXmObj.getString("subprojectTypeName"));

                        lv3Projects.add(syncNccSubProject);
                    }
                }

                i++;
                if (i > pages || array == null || array.isEmpty()) {
                    bLoop = false;
                }
            }
            // 项目中台子项目档案(BO_EU_SUBPROJECT)数据创建
            if (!subProjectBOs.isEmpty()) {
                SDK.getBOAPI().createDataBO("BO_EU_SUBPROJECT", subProjectBOs, null);
            }
            if (!lv3Projects.isEmpty()) {
                syncNccProject.put("lv3Projects", lv3Projects);
            }
        } catch (Exception e) {
            e.printStackTrace();
        }

    }

    //根据更新时间调用项目中台项目名称接口
    public void getXmztProject(String dBegin, String dEnd) {
        try {
            List<BO> projectBos = new ArrayList<BO>();
            JSONArray lv1Projects = new JSONArray();
            JSONArray lv2Projects = new JSONArray();
            int i = 1;
            boolean bLoop = true;
            while (bLoop) {
                JSONObject bodyJson = new JSONObject();
                bodyJson.put("startUpdateDate", dBegin);
                bodyJson.put("endUpdateDate", dEnd);
                bodyJson.put("showStatus", 0);//可见范围：0-所有都可见，1-管理后台可见，2-已发布项目可见
                bodyJson.put("pageIndex", i);
                bodyJson.put("pageSize", "100");
                //.url("https://test-bosscloud-gateway.tojoycloud.org/api/project-center/open/queryProjectBySearch")//项目中台测试环境
                // .url("https://tojoyboss.tojoycloud.org/api/project-center/open/queryProjectBySearch")//项目中台开发环境
                JSONObject jsoUserData = requestPage("https://app.tojoyboss.com/api/project-center/open/queryProjectBySearch", bodyJson);
                if (jsoUserData == null) {
                    break;
                }
                String code = jsoUserData.getString("code"); // 返回状态码
                if (!"1".equals(code)) {
                    break;
                }
                JSONObject dataObject = jsoUserData.getJSONObject("data");
                if (dataObject == null) {
                    break;
                }
                int pages;
                try {
                    pages = Integer.parseInt(dataObject.getString("pages"));//总页数
                } catch (Exception ex) {
                    break;
                }
                if (pages <= 0) {
                    break;
                }
                JSONArray array = dataObject.getJSONArray("records");
                if (array != null && !array.isEmpty()) {
                    for (int j = 0; j < array.size(); j++) {
                        JSONObject xmObj = JSONObject.parseObject(JSONObject.toJSONString(array.get(j)));
                        if (xmObj == null) {
                            continue;
                        }
                        //归属集团为历史集团的数据不取，“是否为商品”属性“是”的不取
                        if (UtilString.isEmpty(xmObj.getString("projectOwnershipGroup"))) {//如果归属集团为空，说明是历史集团，BPM暂不需要，不取
                            continue;
                        }
                        String strProjectId = xmObj.getString("projectId");
                        if (strProjectId == null || strProjectId.trim().isEmpty()) {
                            continue;
                        }
                        BO projectBo = new BO();
                        projectBo.set("PROJECTID", strProjectId);//项目编号（对应BPM二级编码）
                        projectBo.set("PROJECTNAME", xmObj.getString("projectName"));//项目名称（对应BPM二级名称）
                        projectBo.set("PROJECTOWNERSHIPGROUP", xmObj.getString("projectOwnershipGroup"));//项目归属集团（对应BPM一级名称）
                        projectBo.set("PROJECTOWNERSHIPGROUPID", xmObj.getString("projectOwnershipGroupId"));//项目归属集团Id（对应BPM一级编码）
                        //项目开发状态字典：XMZT-1开发中  XMZT-2暂缓  XMZT-3已发布  XMZT-4终止合作中  XMZT-5已终止合作  XMZT-6已退出
                        projectBo.set("PROJECTDEVELOPINGSTATUS", xmObj.getString("projectDevelopingStatus"));//项目开发状态编码
                        projectBo.set("PROJECTDEVELOPINGSTATUSNAME", xmObj.getString("projectDevelopingStatusName"));//项目开发状态名称
                        projectBo.set("PROJECTOWNERSHIPSUBGROUP", xmObj.getString("projectOwnershipSubgroup"));//项目归属子集团
                        projectBo.set("PROJECTOWNERSHIPSUBGROUPID", xmObj.getString("projectOwnershipSubgroupId"));//项目归属子集团ID
                        projectBo.set("PROJECTOWNERSHIPDEPARTMENT", xmObj.getString("projectOwnershipDepartment"));//项目归属部门
                        projectBo.set("PROJECTOWNERSHIPDEPARTMENTID", xmObj.getString("projectOwnershipDepartmentId"));//项目归属部门Id
                        projectBo.set("DATASOURCE", xmObj.getString("dataSource"));//数据来源：1-PMIS，2-自有项目

                        String chkSql = "select ID from BO_EU_PROJECT where PROJECTID=?";
                        String id = DBSql.getString(chkSql, new Object[]{strProjectId});
                        if (UtilString.isNotEmpty(id)) {
                            projectBo.setId(id);
                            SDK.getBOAPI().update("BO_EU_PROJECT", projectBo);
                        } else {
                            projectBos.add(projectBo);
                        }

                        JSONObject syncNccProject1 = new JSONObject();
                        syncNccProject1.put("code", xmObj.getString("projectOwnershipGroupId"));
                        syncNccProject1.put("name", xmObj.getString("projectOwnershipGroup"));
                        syncNccProject1.put("level", "1");
                        lv1Projects.add(syncNccProject1);

                        JSONObject syncNccProject2 = new JSONObject();
                        syncNccProject2.put("code", strProjectId);
                        syncNccProject2.put("name", xmObj.getString("projectName"));
                        syncNccProject2.put("pid", xmObj.getString("projectOwnershipGroupId"));
                        syncNccProject2.put("level", "2");
                        syncNccProject2.put("projectDevelopingStatus", xmObj.getString("projectDevelopingStatus"));
                        syncNccProject2.put("projectDevelopingStatusName", xmObj.getString("projectDevelopingStatusName"));
                        lv2Projects.add(syncNccProject2);
                    }
                }

                i++;
                if (i > pages || array == null || array.isEmpty()) {
                    bLoop = false;
                }
            }

            // 项目中台项目档案(BO_EU_PROJECT)数据创建
            if (!projectBos.isEmpty()) {
                SDK.getBOAPI().createDataBO("BO_EU_PROJECT", projectBos, null);
            }
            if (!lv1Projects.isEmpty()) {
                syncNccProject.put("lv1Projects", lv1Projects);
            }
            if (!lv2Projects.isEmpty()) {
                syncNccProject.put("lv2Projects", lv2Projects);
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    //BPM将从项目中台拿到的项目档案同步到NCC
    private static void syncXMZTPrjToNcc(String strPrjInfo) throws IOException {
        MediaType mediaType = MediaType.parse("application/x-www-form-urlencoded");
        RequestBody body = RequestBody.create(mediaType, strPrjInfo);
        Request request = new Request.Builder()
                .url("http://ncc.tjos.com:8080/service/SyncBpmXmztProjectServlet")//NCC正式环境接口地址
                //.url("http://10.123.2.11/service/SyncBpmXmztProjectServlet")//NCC测试环境接口地址
                //.url("http://10.6.8.135:8081/service/SyncBpmXmztProjectServlet")//NCC开发环境接口地址
                .method("POST", body)
                .addHeader("Content-Type", "application/x-www-form-urlencoded")
                .addHeader("charset", "UTF-8")
                .build();
        Response response = HTTP_CLIENT.newCall(request).execute();
        try (ResponseBody responseBody = response.body()) {
            if (!response.isSuccessful()) {
                throw new IOException("同步项目档案到NCC失败，HTTP " + response.code());
            }
        }
    }

    private static String md5(byte[] b) {
        try {
            MessageDigest md = MessageDigest.getInstance("MD5");
            md.reset();
            md.update(b);
            byte[] hash = md.digest();
            StringBuilder outStrBuf = new StringBuilder(32);
            for (byte value : hash) {
                int v = value & 0xFF;
                if (v < 16) {
                    outStrBuf.append('0');
                }
                outStrBuf.append(Integer.toString(v, 16).toLowerCase());
            }
            return outStrBuf.toString().toUpperCase();
        } catch (Exception e) {
            e.printStackTrace();
            return new String(b);
        }
    }

}
