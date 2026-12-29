package com.awspaas.user.apps.tianjiu.base.util;

import com.actionsoft.sdk.local.api.LogAPI;
import net.sf.json.JSONArray;
import net.sf.json.JSONObject;
import okhttp3.*;

import java.io.IOException;
import java.util.concurrent.TimeUnit;

public class syncXmToClptUtil {
    private static final OkHttpClient HTTP_CLIENT = new OkHttpClient().newBuilder()
            .connectTimeout(tianjiuBaseConst.TIME_OF_DURATION, TimeUnit.SECONDS)
            .writeTimeout(tianjiuBaseConst.TIME_OF_DURATION, TimeUnit.SECONDS)
            .readTimeout(tianjiuBaseConst.TIME_OF_DURATION, TimeUnit.SECONDS).build();

    /**
     * 获取access-token
     *
     * @return
     */
    private static String getTokenForFbt() throws IOException {
        String strGetTokenUrl = tianjiuBaseConst.FBT_API_URL + "openapi/auth/getToken";
        JSONObject joInparam = new JSONObject();
        joInparam.put("app_id", tianjiuBaseConst.FBT_TJ_APP_ID);
        joInparam.put("app_key", tianjiuBaseConst.FBT_TJ_APP_KEY);
        MediaType mediaType = MediaType.parse("application/json");
        RequestBody body = RequestBody.create(mediaType, joInparam.toString());
        Request request = new Request.Builder()
                .url(strGetTokenUrl)
                .method("POST", body)
                .addHeader("Content-Type", "application/json")
                .build();
        Response response = null;
        try {
            response = HTTP_CLIENT.newCall(request).execute();
            ResponseBody responseBody = response.body();
            if (responseBody == null) {
                return null;
            }
            String strRtnData = responseBody.string();
            JSONObject joRtn = JSONObject.fromObject(strRtnData);
            String strCd = joRtn.getString("code");
            if ("0".equals(strCd)) {
                return joRtn.getString("data");
            } else {
                return null;
            }
        } finally {
            closeResponse(response);
        }
    }

    /**
     * 调用此接口可获取分贝通已有的所有项目信息
     *
     * @param strXmid
     * @return
     * @throws IOException
     */
    private static boolean checkXmexitForFbt(String strXmid) throws IOException {
        System.out.println("checkXmexitForFbt输入--->" + strXmid);
        String strToken = getTokenForFbt();
        if (strToken == null || strToken.length() == 0) {
            LogAPI.getLogger("syncXmForFbt").error("获取分贝通access-token失败");
            return false;
        }
        String strXmcheckUrl = tianjiuBaseConst.FBT_API_URL + "openapi/org/project/v1/detail";
        MediaType mediaType = MediaType.parse("application/json");
        RequestBody body = RequestBody.create(mediaType, strXmid);
        Request request = new Request.Builder()
                .url(strXmcheckUrl)
                .method("POST", body)
                .addHeader("access-token", strToken)
                .addHeader("Content-Type", "application/json")
                .build();
        Response response = null;
        try {
            response = HTTP_CLIENT.newCall(request).execute();
            ResponseBody responseBody = response.body();
            if (responseBody == null) {
                return false;
            }
            String strRtnData = responseBody.string();
            System.out.println("checkXmexitForFbt分贝通返回--->" + strRtnData);
            JSONObject joRtn = JSONObject.fromObject(strRtnData);
            String strCd = joRtn.getString("code");
            if ("0".equals(strCd)) {
                if (joRtn.has("data")) {
                    Object data = joRtn.get("data");
                    return data != null && !"null".equals(String.valueOf(data));
                } else {
                    return false;
                }
            } else {
                return false;
            }
        } finally {
            closeResponse(response);
        }
    }

    /**
     * 调用此接口在公司中新增项目信息（暂不支持批量）
     *
     * @param strXmData
     * @return
     * @throws IOException
     */
    private static String createXmForFbt(String strXmData) throws IOException {
        System.out.println("createXmForFbt输入--->" + strXmData);
        String strToken = getTokenForFbt();
        String strXmCreateUrl = tianjiuBaseConst.FBT_API_URL + "openapi/org/project/v1/create";
        MediaType mediaType = MediaType.parse("application/json");
        RequestBody body = RequestBody.create(mediaType, strXmData);
        Request request = new Request.Builder()
                .url(strXmCreateUrl)
                .method("POST", body)
                .addHeader("access-token", strToken)
                .addHeader("Content-Type", "application/json")
                .build();
        Response response = null;
        try {
            response = HTTP_CLIENT.newCall(request).execute();
            ResponseBody responseBody = response.body();
            if (responseBody == null) {
                throw new IOException("分贝通新增项目接口返回为空");
            }
            String strRtnData = responseBody.string();
            System.out.println("createXmForFbt分贝通返回--->" + strRtnData);
            JSONObject joRtn = JSONObject.fromObject(strRtnData);
            return joRtn.getString("code");
        } finally {
            closeResponse(response);
        }
    }

    /**
     * 调用此接口在公司中更新项目信息（暂不支持批量）
     *
     * @param strXmData
     * @return
     * @throws IOException
     */
    private static String updateXmForFbt(String strXmData) throws IOException {
        System.out.println("updateXmForFbt输入--->" + strXmData);
        String strToken = getTokenForFbt();
        String strXmCreateUrl = tianjiuBaseConst.FBT_API_URL + "openapi/org/project/v1/update";
        MediaType mediaType = MediaType.parse("application/json");
        RequestBody body = RequestBody.create(mediaType, strXmData);
        Request request = new Request.Builder()
                .url(strXmCreateUrl)
                .method("POST", body)
                .addHeader("access-token", strToken)
                .addHeader("Content-Type", "application/json")
                .build();
        Response response = null;
        try {
            response = HTTP_CLIENT.newCall(request).execute();
            ResponseBody responseBody = response.body();
            if (responseBody == null) {
                throw new IOException("分贝通更新项目接口返回为空");
            }
            String strRtnData = responseBody.string();
            System.out.println("updateXmForFbt分贝通返回--->" + strRtnData);
            JSONObject joRtn = JSONObject.fromObject(strRtnData);
            return joRtn.getString("code");
        } finally {
            closeResponse(response);
        }
    }

    /**
     * 调用此接口删除公司项目（暂不支持批量）
     *
     * @param strXmData
     * @return
     * @throws IOException
     */
    private static String deleteXmForFbt(String strXmData) throws IOException {
        String strToken = getTokenForFbt();
        String strXmCreateUrl = tianjiuBaseConst.FBT_API_URL + "openapi/org/project/v1/delete";
        MediaType mediaType = MediaType.parse("application/json");
        RequestBody body = RequestBody.create(mediaType, strXmData);
        Request request = new Request.Builder()
                .url(strXmCreateUrl)
                .method("POST", body)
                .addHeader("access-token", strToken)
                .addHeader("Content-Type", "application/json")
                .build();
        Response response = null;
        try {
            response = HTTP_CLIENT.newCall(request).execute();
            ResponseBody responseBody = response.body();
            if (responseBody == null) {
                throw new IOException("分贝通删除项目接口返回为空");
            }
            String strRtnData = responseBody.string();
            JSONObject joRtn = JSONObject.fromObject(strRtnData);
            return joRtn.getString("code");
        } finally {
            closeResponse(response);
        }
    }

    private static void closeResponse(Response response) {
        if (response != null) {
            ResponseBody body = response.body();
            if (body != null) {
                body.close();
            }
        }
    }

    private static JSONObject buildProjectRequest(String xmpk, String xmmc, int state) {
        JSONArray jaXmData = new JSONArray();
        JSONObject joInputData = new JSONObject();
        joInputData.put("third_id", xmpk);
        joInputData.put("code", xmpk);
        joInputData.put("name", xmmc);
        joInputData.put("state", state);
        joInputData.put("expired_type", 1);
        joInputData.put("start_time", "2023-01-01");
        joInputData.put("end_time", "2123-01-01");
        jaXmData.add(joInputData);
        JSONObject joInputDatas = new JSONObject();
        joInputDatas.put("projects", jaXmData);
        return joInputDatas;
    }

    private static JSONObject buildDeleteRequest(String xmpk) {
        JSONArray jaXmData = new JSONArray();
        JSONObject joInputData = new JSONObject();
        joInputData.put("third_id", xmpk);
        jaXmData.add(joInputData);
        JSONObject joInputDatas = new JSONObject();
        joInputDatas.put("projects", jaXmData);
        return joInputDatas;
    }

    /**
     * 同步NCC的项目档案数据到分贝通系统
     *
     * @param czlx 1:新增、2:修改、3:逻辑删除、4:物理删除
     * @param xmpk
     * @param xmmc
     */
    public static void syncXmForFbt(String czlx, String xmpk, String xmmc) {
        JSONObject joExit = new JSONObject();
        joExit.put("third_project_id", xmpk);
        boolean bIsexit = false;
        System.out.println("项目档案数据到分贝通系统输入--->" + czlx + xmpk + xmmc);
        try {
            // 1:新增、2:修改、3:逻辑删除、4:物理删除
            bIsexit = checkXmexitForFbt(joExit.toString());
            if ("1".equals(czlx) || "2".equals(czlx)) {
                // 新增/修改：已存在则更新为有效状态，不存在则新增，保证重复调用幂等
                JSONObject joInputDatas = buildProjectRequest(xmpk, xmmc, 1);
                if (bIsexit) {
                    try {
                        String strCode = updateXmForFbt(joInputDatas.toString());
                        if (!"0".equals(strCode)) {
                            LogAPI.getLogger("syncXmForFbt").error(xmpk + "同步项目数据的分贝通更新项目接口异常");
                        }
                    } catch (Exception ex) {
                        LogAPI.getLogger("syncXmForFbt").error(ex.toString());
                    }
                } else {
                    try {
                        String strCode = createXmForFbt(joInputDatas.toString());
                        if (!"0".equals(strCode)) {
                            LogAPI.getLogger("syncXmForFbt").error(xmpk + "同步项目数据的分贝通新增项目接口异常");
                        }
                    } catch (Exception ex) {
                        LogAPI.getLogger("syncXmForFbt").error(ex.toString());
                    }
                }
            } else if ("3".equals(czlx)) {
                // 逻辑删除：仅当分贝通存在该项目时更新为停用状态，不存在则无需处理
                if (!bIsexit) {
                    LogAPI.getLogger("syncXmForFbt").info(xmpk + "在分贝通不存在，无需逻辑删除");
                    return;
                }
                JSONObject joInputDatas = buildProjectRequest(xmpk, xmmc, 0);
                try {
                    String strCode = updateXmForFbt(joInputDatas.toString());
                    if (!"0".equals(strCode)) {
                        LogAPI.getLogger("syncXmForFbt").error(xmpk + "同步项目数据的分贝通逻辑删除项目接口异常");
                    }
                } catch (Exception ex) {
                    LogAPI.getLogger("syncXmForFbt").error(ex.toString());
                }
            } else if ("4".equals(czlx)) {
                // 物理删除：仅当分贝通存在该项目时删除，不存在则无需处理
                if (!bIsexit) {
                    LogAPI.getLogger("syncXmForFbt").info(xmpk + "在分贝通不存在，无需删除");
                    return;
                }
                JSONObject joInputDatas = buildDeleteRequest(xmpk);
                try {
                    String strCode = deleteXmForFbt(joInputDatas.toString());
                    if (!"0".equals(strCode)) {
                        LogAPI.getLogger("syncXmForFbt").error(xmpk + "同步项目数据的分贝通删除项目接口异常");
                    }
                } catch (Exception ex) {
                    LogAPI.getLogger("syncXmForFbt").error(ex.toString());
                }
            } else {
                LogAPI.getLogger("syncXmForFbt").error(xmpk + "同步项目数据的分贝通操作类型不合法:" + czlx);
            }
        } catch (Exception ex) {
            LogAPI.getLogger("syncXmForFbt").error(ex.toString());
        }
    }
}
