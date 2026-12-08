package com.awspaas.user.apps.tianjiu.base.util;

import com.actionsoft.sdk.local.api.LogAPI;
import net.sf.json.JSONArray;
import net.sf.json.JSONObject;
import okhttp3.*;

import java.io.IOException;
import java.util.concurrent.TimeUnit;

public class syncXmToClptUtil {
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
        OkHttpClient client = new OkHttpClient().newBuilder()
                .connectTimeout(tianjiuBaseConst.TIME_OF_DURATION, TimeUnit.SECONDS)
                .writeTimeout(tianjiuBaseConst.TIME_OF_DURATION, TimeUnit.SECONDS)
                .readTimeout(tianjiuBaseConst.TIME_OF_DURATION, TimeUnit.SECONDS).build();
        MediaType mediaType = MediaType.parse("application/json");
        RequestBody body = RequestBody.create(mediaType, joInparam.toString());
        Request request = new Request.Builder()
                .url(strGetTokenUrl)
                .method("POST", body)
                .addHeader("Content-Type", "application/json")
                .build();
        Response response = client.newCall(request).execute();
        String strRtnData = response.body().string();
        JSONObject joRtn = JSONObject.fromObject(strRtnData);
        String strCd = joRtn.getString("code");
        if ("0".equals(strCd)) {
            return joRtn.getString("data");
        } else {
            return null;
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
        String strXmcheckUrl = tianjiuBaseConst.FBT_API_URL + "openapi/org/project/v1/detail";
        OkHttpClient client = new OkHttpClient().newBuilder()
                .connectTimeout(tianjiuBaseConst.TIME_OF_DURATION, TimeUnit.SECONDS)
                .writeTimeout(tianjiuBaseConst.TIME_OF_DURATION, TimeUnit.SECONDS)
                .readTimeout(tianjiuBaseConst.TIME_OF_DURATION, TimeUnit.SECONDS).build();
        MediaType mediaType = MediaType.parse("application/json");
        RequestBody body = RequestBody.create(mediaType, strXmid);
        Request request = new Request.Builder()
                .url(strXmcheckUrl)
                .method("POST", body)
                .addHeader("access-token", strToken)
                .addHeader("Content-Type", "application/json")
                .build();
        Response response = client.newCall(request).execute();
        String strRtnData = response.body().string();
        System.out.println("checkXmexitForFbt分贝通返回--->" + strRtnData);
        JSONObject joRtn = JSONObject.fromObject(strRtnData);
        String strCd = joRtn.getString("code");
        if ("0".equals(strCd)) {
            if (joRtn.has("data")) {
                return true;
            } else {
                return false;
            }
        } else {
            return false;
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
        OkHttpClient client = new OkHttpClient().newBuilder()
                .connectTimeout(tianjiuBaseConst.TIME_OF_DURATION, TimeUnit.SECONDS)
                .writeTimeout(tianjiuBaseConst.TIME_OF_DURATION, TimeUnit.SECONDS)
                .readTimeout(tianjiuBaseConst.TIME_OF_DURATION, TimeUnit.SECONDS).build();
        MediaType mediaType = MediaType.parse("application/json");
        RequestBody body = RequestBody.create(mediaType, strXmData);
        Request request = new Request.Builder()
                .url(strXmCreateUrl)
                .method("POST", body)
                .addHeader("access-token", strToken)
                .addHeader("Content-Type", "application/json")
                .build();
        Response response = client.newCall(request).execute();
        String strRtnData = response.body().string();
        System.out.println("createXmForFbt分贝通返回--->" + strRtnData);
        JSONObject joRtn = JSONObject.fromObject(strRtnData);
        String strCd = joRtn.getString("code");
        return strCd;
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
        OkHttpClient client = new OkHttpClient().newBuilder()
                .connectTimeout(tianjiuBaseConst.TIME_OF_DURATION, TimeUnit.SECONDS)
                .writeTimeout(tianjiuBaseConst.TIME_OF_DURATION, TimeUnit.SECONDS)
                .readTimeout(tianjiuBaseConst.TIME_OF_DURATION, TimeUnit.SECONDS).build();
        MediaType mediaType = MediaType.parse("application/json");
        RequestBody body = RequestBody.create(mediaType, strXmData);
        Request request = new Request.Builder()
                .url(strXmCreateUrl)
                .method("POST", body)
                .addHeader("access-token", strToken)
                .addHeader("Content-Type", "application/json")
                .build();
        Response response = client.newCall(request).execute();
        String strRtnData = response.body().string();
        System.out.println("updateXmForFbt分贝通返回--->" + strRtnData);
        JSONObject joRtn = JSONObject.fromObject(strRtnData);
        String strCd = joRtn.getString("code");
        return strCd;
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
        OkHttpClient client = new OkHttpClient().newBuilder()
                .connectTimeout(tianjiuBaseConst.TIME_OF_DURATION, TimeUnit.SECONDS)
                .writeTimeout(tianjiuBaseConst.TIME_OF_DURATION, TimeUnit.SECONDS)
                .readTimeout(tianjiuBaseConst.TIME_OF_DURATION, TimeUnit.SECONDS).build();
        MediaType mediaType = MediaType.parse("application/json");
        RequestBody body = RequestBody.create(mediaType, strXmData);
        Request request = new Request.Builder()
                .url(strXmCreateUrl)
                .method("POST", body)
                .addHeader("access-token", strToken)
                .addHeader("Content-Type", "application/json")
                .build();
        Response response = client.newCall(request).execute();
        String strRtnData = response.body().string();
        JSONObject joRtn = JSONObject.fromObject(strRtnData);
        String strCd = joRtn.getString("code");
        return strCd;
    }

    /**
     * 同步NCC的项目档案数据到分贝通系统
     *
     * @param czlx
     * @param xmpk
     * @param xmmc
     */
    public static void syncXmForFbt(String czlx, String xmpk, String xmmc) {
        JSONObject joExit = new JSONObject();
        joExit.put("third_project_id", xmpk);
        boolean bIsexit = true;
        // 1:新增、2:修改、3:逻辑删除、4:物理删除
        System.out.println("项目档案数据到分贝通系统输入--->" + czlx + xmpk + xmmc);
        try {
            bIsexit = checkXmexitForFbt(joExit.toString());
            if (bIsexit) {
                if ("2".equals(czlx)) {
                    JSONArray jaXmData = new JSONArray();
                    JSONObject joInputData = new JSONObject();
                    joInputData.put("third_id", xmpk);
                    joInputData.put("code", xmpk);
                    joInputData.put("name", xmmc);
                    joInputData.put("state", 1);
                    joInputData.put("expired_type", 1);
                    joInputData.put("start_time", "2023-01-01");
                    joInputData.put("end_time", "2123-01-01");
                    jaXmData.add(joInputData);
                    JSONObject joInputDatas = new JSONObject();
                    joInputDatas.put("projects", jaXmData);
                    try {
                        String strCode = updateXmForFbt(joInputDatas.toString());
                        if (!"0".equals(strCode)) {
                            LogAPI.getLogger("syncXmForFbt").error(xmpk + "同步项目数据的分贝通更新项目接口异常");
                        }
                    } catch (Exception ex) {
                        LogAPI.getLogger("syncXmForFbt").error(ex.toString());
                    }
                } else if ("3".equals(czlx)) {
                    JSONArray jaXmData = new JSONArray();
                    JSONObject joInputData = new JSONObject();
                    joInputData.put("third_id", xmpk);
                    joInputData.put("code", xmpk);
                    joInputData.put("name", xmmc);
                    joInputData.put("state", 0);
                    joInputData.put("expired_type", 1);
                    joInputData.put("start_time", "2023-01-01");
                    joInputData.put("end_time", "2123-01-01");
                    jaXmData.add(joInputData);
                    JSONObject joInputDatas = new JSONObject();
                    joInputDatas.put("projects", jaXmData);
                    try {
                        String strCode = updateXmForFbt(joInputDatas.toString());
                        if (!"0".equals(strCode)) {
                            LogAPI.getLogger("syncXmForFbt").error(xmpk + "同步项目数据的分贝通逻辑删除项目接口异常");
                        }
                    } catch (Exception ex) {
                        LogAPI.getLogger("syncXmForFbt").error(ex.toString());
                    }
                } else {
                    JSONArray jaXmData = new JSONArray();
                    JSONObject joInputData = new JSONObject();
                    joInputData.put("third_id", xmpk);
                    jaXmData.add(joInputData);
                    JSONObject joInputDatas = new JSONObject();
                    joInputDatas.put("projects", jaXmData);
                    try {
                        String strCode = deleteXmForFbt(joInputDatas.toString());
                        if (!"0".equals(strCode)) {
                            LogAPI.getLogger("syncXmForFbt").error(xmpk + "同步项目数据的分贝通删除项目接口异常");
                        }
                    } catch (Exception ex) {
                        LogAPI.getLogger("syncXmForFbt").error(ex.toString());
                    }
                }
            } else {
                JSONArray jaXmData = new JSONArray();
                JSONObject joInputData = new JSONObject();
                joInputData.put("third_id", xmpk);
                joInputData.put("code", xmpk);
                joInputData.put("name", xmmc);
                if ("1".equals(czlx)) {
                    joInputData.put("state", 1);
                } else {
                    joInputData.put("state", 0);
                }
                joInputData.put("expired_type", 1);
                joInputData.put("start_time", "2023-01-01");
                joInputData.put("end_time", "2123-01-01");
                jaXmData.add(joInputData);
                JSONObject joInputDatas = new JSONObject();
                joInputDatas.put("projects", jaXmData);
                try {
                    String strCode = createXmForFbt(joInputDatas.toString());
                    if (!"0".equals(strCode)) {
                        LogAPI.getLogger("syncXmForFbt").error(xmpk + "同步项目数据的分贝通新增项目接口异常");
                    }
                } catch (Exception ex) {
                    LogAPI.getLogger("syncXmForFbt").error(ex.toString());
                }
            }
        } catch (Exception ex) {
            LogAPI.getLogger("syncXmForFbt").error(ex.toString());
        }
    }
}
