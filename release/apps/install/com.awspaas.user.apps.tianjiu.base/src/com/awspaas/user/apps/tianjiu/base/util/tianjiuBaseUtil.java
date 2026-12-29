package com.awspaas.user.apps.tianjiu.base.util;

import java.io.BufferedReader;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.io.OutputStreamWriter;
import java.net.HttpURLConnection;
import java.net.URL;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.*;
import java.util.concurrent.TimeUnit;

import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilDate;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.sdk.local.SDK;

import com.actionsoft.sdk.local.api.LogAPI;
import com.awspaas.user.apps.tianjiu.base.webservice.AsyncExecutor;
import net.sf.json.JSONException;
import net.sf.json.JSONObject;
import okhttp3.MediaType;
import okhttp3.OkHttpClient;
import okhttp3.Request;
import okhttp3.RequestBody;
import okhttp3.Response;

public class tianjiuBaseUtil {
    /**
     * 从网络Url中下载文件
     *
     * @param urlStr
     * @param fileName
     * @param savePath
     * @throws IOException
     */
    public static void downLoadFromUrl(String urlStr, String fileName, String savePath) throws IOException {
        URL url = new URL(urlStr);
        HttpURLConnection conn = (HttpURLConnection) url.openConnection();
        // 设置超时间为10秒
        conn.setConnectTimeout(10 * 1000);
        // 防止屏蔽程序抓取而返回403错误
        conn.setRequestProperty("User-Agent", "Mozilla/4.0 (compatible; MSIE 5.0; Windows NT; DigExt)");

        // 得到输入流
        InputStream inputStream = conn.getInputStream();

        // 获取自己数组
        byte[] getData = readInputStream(inputStream);

        // 文件保存位置
        File saveDir = new File(savePath);
        if (!saveDir.exists()) {
            saveDir.mkdirs();
        }
        File file = new File(saveDir + File.separator + fileName);
        FileOutputStream fos = new FileOutputStream(file);
        fos.write(getData);
        if (fos != null) {
            fos.close();
        }
        if (inputStream != null) {
            inputStream.close();
        }
    }

    /**
     * 从输入流中获取字节数组
     *
     * @param inputStream
     * @return
     * @throws IOException
     */
    public static byte[] readInputStream(InputStream inputStream) throws IOException {
        byte[] buffer = new byte[1024];
        int len = 0;
        ByteArrayOutputStream bos = new ByteArrayOutputStream();
        while ((len = inputStream.read(buffer)) != -1) {
            bos.write(buffer, 0, len);
        }
        bos.close();
        return bos.toByteArray();
    }

    /**
     * @param url
     * @return
     * @throws IOException
     * @throws JSONException
     * @author 张志东
     */
    public static String getMethod(String url) throws IOException, JSONException {
        URL restURL = new URL(url);

        HttpURLConnection conn = (HttpURLConnection) restURL.openConnection();

        conn.setRequestMethod("GET"); // POST GET PUT DELETE
        conn.setRequestProperty("Accept", "application/json");

        BufferedReader br = new BufferedReader(new InputStreamReader(conn.getInputStream()));
        String line;
        StringBuffer jsonString = new StringBuffer();

        while ((line = br.readLine()) != null) {
            jsonString.append(line);
        }
        br.close();
        JSONObject jsonObect = JSONObject.fromObject(new String(jsonString));
        return (String) jsonObect.get("id");
    }

    /**
     * @param url
     * @param query
     * @return
     * @throws IOException
     * @throws JSONException
     * @author 张志东
     */
    public static String postMethod(String url, String query) throws IOException, JSONException {
        URL restURL = new URL(url);

        HttpURLConnection conn = (HttpURLConnection) restURL.openConnection();
        conn.setRequestMethod("POST");
        conn.setRequestProperty("Content-Type", "application/json");
        conn.setDoOutput(true);

        OutputStreamWriter osw = new OutputStreamWriter(conn.getOutputStream(), "utf-8");
        osw.write(query);
        osw.flush();

        BufferedReader br = new BufferedReader(new InputStreamReader(conn.getInputStream()));
        String line;
        StringBuffer jsonString = new StringBuffer();

        while ((line = br.readLine()) != null) {
            jsonString.append(line);
        }
        br.close();
        return new String(jsonString);
    }

    /**
     * (指定的)时间转换为时间戳
     *
     * @param date
     * @return
     * @throws ParseException
     * @author 张志东
     */
    public static String TimeChangeToken(String date) throws ParseException {
        String token;
        SimpleDateFormat sf = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
        Date da = sf.parse(date);
        Long time = da.getTime();
        token = String.valueOf(time);
        return token;
    }

    public static BO sycXmdkData(JSONObject jsoXmdk) throws JSONException, ParseException {
        System.out.println("CRM到款数据同步处理syncYwdkData开始");
        if (jsoXmdk == null) {
            return null;
        }
        BO boXmdk = new BO();
        String strDkbh = jsoXmdk.get("dkbh") == null ? "" : jsoXmdk.getString("dkbh").trim();

        // 到款数据
        boXmdk = new BO();
        // 数据来源
        boXmdk.set("DATA_SRC", jsoXmdk.get("data_src"));
        // 创建日期
        if (!UtilString.isEmpty(jsoXmdk.get("bb_date"))) {
            boXmdk.set("BB_DATE", jsoXmdk.get("bb_date"));
        }
        // 到款单位类别
        if (!UtilString.isEmpty(jsoXmdk.get("dkdwlb"))) {
            boXmdk.set("DKDWLB", jsoXmdk.get("dkdwlb"));
        }
        // 对款编号
        boXmdk.set("DKBH", strDkbh);
        // 上报日期
        if (!UtilString.isEmpty(jsoXmdk.get("sb_date"))) {
            boXmdk.set("SB_DATE", jsoXmdk.get("sb_date"));
        }
        // 项目编号
//        if (!UtilString.isEmpty(jsoXmdk.get("xmbh"))) {
//            boXmdk.set("XMBH", jsoXmdk.get("xmbh"));
//        }
        // 项目名称
        if (!UtilString.isEmpty(jsoXmdk.get("xmmc"))) {
            boXmdk.set("XMMC", jsoXmdk.get("xmmc"));
        }
        // 到帐单位
        if (!UtilString.isEmpty(jsoXmdk.get("dzdw"))) {
            boXmdk.set("DZDW", jsoXmdk.get("dzdw"));
            String strFrPkSql = "SELECT UNIFIED_CD FROM BO_TJ_TJFRDW_DA WHERE DEPARTMENTNAME=?";
            String strDzdw = DBSql.getString(strFrPkSql, new Object[]{jsoXmdk.getString("dzdw")});
            if (UtilString.isNotEmpty(strDzdw)) {
                boXmdk.set("DZDW_PK", strDzdw);
            }
        }
        // 到帐年份
        if (!UtilString.isEmpty(jsoXmdk.get("dz_year"))) {
            boXmdk.set("DZ_YEAR", jsoXmdk.get("dz_year"));
        }
        // 到帐日期
        if (!UtilString.isEmpty(jsoXmdk.get("dz_date"))) {
            boXmdk.set("DZ_DATE", jsoXmdk.get("dz_date"));
        }
        // 汇款人名称
        if (!UtilString.isEmpty(jsoXmdk.get("hkkhnm"))) {
            boXmdk.set("HKKHNM", jsoXmdk.get("hkkhnm"));
        }
        // 汇款方式
        if (!UtilString.isEmpty(jsoXmdk.get("hkfs"))) {
            boXmdk.set("HKFS", jsoXmdk.get("hkfs"));
        }
        // 汇款账号
        if (!UtilString.isEmpty(jsoXmdk.get("hkzh"))) {
            boXmdk.set("HKZH", jsoXmdk.get("hkzh"));
        }
        // 到款金额
        if (!UtilString.isEmpty(jsoXmdk.get("kdje"))) {
            boXmdk.set("KDJE", jsoXmdk.get("kdje"));
        }
        // 预退款时间
        if (!UtilString.isEmpty(jsoXmdk.get("ytk_date"))) {
            boXmdk.set("YTK_DATE", jsoXmdk.get("ytk_date"));
        }
        // 实际退款时间
        if (!UtilString.isEmpty(jsoXmdk.get("sjtk_date"))) {
            boXmdk.set("SJTK_DATE", jsoXmdk.get("sjtk_date"));
        }
        // 退款金额
        if (!UtilString.isEmpty(jsoXmdk.get("tkje"))) {
            boXmdk.set("TKJE", jsoXmdk.get("tkje"));
        }
        // 最终到款金额
        if (!UtilString.isEmpty(jsoXmdk.get("zzdkje"))) {
            boXmdk.set("ZZDKJE", jsoXmdk.get("zzdkje"));
        }
        // 认款日期
        if (!UtilString.isEmpty(jsoXmdk.get("dk_date"))) {
            boXmdk.set("DK_DATE", jsoXmdk.get("dk_date"));
        }
        // 客户ID
        if (!UtilString.isEmpty(jsoXmdk.get("khid"))) {
            boXmdk.set("KHID", jsoXmdk.get("khid"));
        }
        // 客户姓名
        if (!UtilString.isEmpty(jsoXmdk.get("khnm"))) {
            boXmdk.set("KHNM", jsoXmdk.get("khnm"));
            if (!UtilString.isEmpty(jsoXmdk.get("khid"))) {
                String strKhCkSql = "select CUSTNM from BO_TJ_CUST_DA where UNIFIED_CD=?";
                String strKhCk = DBSql.getString(strKhCkSql, new Object[]{jsoXmdk.getString("khid")});
                if (UtilString.isEmpty(strKhCk)) {
                    syncKhToNcc(jsoXmdk.getString("khid"), jsoXmdk.getString("khnm"));
                }
            }
        }
        // 项目名称（一级）
        if (!UtilString.isEmpty(jsoXmdk.get("xmnm_lv1"))) {
            boXmdk.set("XMNM_LV1", jsoXmdk.get("xmnm_lv1"));
        }
        // 项目名称（二级）
        if (!UtilString.isEmpty(jsoXmdk.get("xmnm_lv2"))) {
            boXmdk.set("XMNM_LV2", jsoXmdk.get("xmnm_lv2"));
        }
        // 项目名称（三级）
        if (!UtilString.isEmpty(jsoXmdk.get("xmnm_lv3"))) {
            boXmdk.set("XMNM_LV3", jsoXmdk.get("xmnm_lv3"));
        }
        // add by ncm 20231117 start
        // 子项目编号
        String subprojectId="";
        if (!UtilString.isEmpty(jsoXmdk.get("subprojectId"))) {
            subprojectId=jsoXmdk.getString(("subprojectId"));
            boXmdk.set("SUBPROJECTID", subprojectId);
            String sql="select h.PROJECTOWNERSHIPGROUP,h.PROJECTNAME,b.SUBPROJECTID,b.SUBPROJECTIDNAME,b.SUBPROJECTTYPENAME from BO_EU_SUBPROJECT b left join BO_EU_PROJECT h on h.PROJECTID=b.PROJECTID where b.SUBPROJECTID=?";
            Map<String, Object> prjMap = DBSql.getMap(sql, new Object[]{subprojectId});
            if(prjMap!=null){
                if (prjMap.get("PROJECTOWNERSHIPGROUP") != null) {
                    boXmdk.set("PROJECTOWNERSHIPGROUP", prjMap.get("PROJECTOWNERSHIPGROUP").toString());//项目归属集团
                }
                if (prjMap.get("PROJECTNAME") != null) {
                    boXmdk.set("PROJECTNAME", prjMap.get("PROJECTNAME").toString());//项目名称
                }
                if (prjMap.get("SUBPROJECTID") != null) {
                    boXmdk.set("SUBPROJECTID", prjMap.get("SUBPROJECTID").toString());//子项目编号
                }
                if (prjMap.get("SUBPROJECTIDNAME") != null) {
                    boXmdk.set("SUBPROJECTIDNAME", prjMap.get("SUBPROJECTIDNAME").toString());//子项目名称
                }
                if (prjMap.get("SUBPROJECTTYPENAME") != null) {
                    boXmdk.set("SUBPROJECTTYPENAME", prjMap.get("SUBPROJECTTYPENAME").toString());//子项目模式
                }
            }

        }
        System.out.println("jsoXmdk111111========"+jsoXmdk);
//        List<BO> logBOs = new ArrayList<BO>();
//        BO logBO=new BO();
//        logBO.set("BILLTYPE","业务到款");
//        logBO.set("RECEIV",boXmdk.toString());
//        logBO.set("BILLPK",boXmdk.getString("dkbh"));
//        logBO.set("ts",new SimpleDateFormat("yyyy-MM-dd HH:mm:ss").format( Calendar.getInstance().getTime()));
//        logBOs.add(logBO);
//        SDK.getBOAPI().createDataBO("BO_TJ_SYNCLOG",logBOs,null);
        // add by ncm 20231117 end
        System.out.println("jsoXmdk235768654========"+jsoXmdk);
        // 款项性质
        if (!UtilString.isEmpty(jsoXmdk.get("kxxz"))) {
            boXmdk.set("KXXZ", jsoXmdk.get("kxxz"));
        }
        System.out.println("jsoXmdk11222========"+jsoXmdk);
        // 到款类别
        if (!UtilString.isEmpty(jsoXmdk.get("dklb"))) {
            boXmdk.set("DKLB", jsoXmdk.get("dklb"));
        }
        // 尾款对应的定金对款编号
        if (!UtilString.isEmpty(jsoXmdk.get("wkbh"))) {
            boXmdk.set("WKBH", jsoXmdk.get("wkbh"));
        }
        // 全款缴纳时间
        if (!UtilString.isEmpty(jsoXmdk.get("qkjn_date"))) {
            boXmdk.set("QKJN_DATE", jsoXmdk.get("qkjn_date"));
        }
        // 联营区域（省份）
        if (!UtilString.isEmpty(jsoXmdk.get("lyqyp"))) {
            boXmdk.set("LYQYP", jsoXmdk.get("lyqyp"));
        }
        System.out.println("jsoXmdk11333========"+jsoXmdk);
        // 联营区域（地市）
        if (!UtilString.isEmpty(jsoXmdk.get("lyquc"))) {
            boXmdk.set("LYQUC", jsoXmdk.get("lyquc"));
        }
        // 联营区域（区县）
        if (!UtilString.isEmpty(jsoXmdk.get("lyqua"))) {
            boXmdk.set("LYQUA", jsoXmdk.get("lyqua"));
        }
        // 所属区域
        if (!UtilString.isEmpty(jsoXmdk.get("ssqy"))) {
            boXmdk.set("SSQY", jsoXmdk.get("ssqy"));
        }
        // 员工所属集团
        if (!UtilString.isEmpty(jsoXmdk.get("ygssjt"))) {
            boXmdk.set("YGSSJT", jsoXmdk.get("ygssjt"));
        }
        System.out.println("jsoXmdk11444========"+jsoXmdk);
        // 所属事业部
        if (!UtilString.isEmpty(jsoXmdk.get("ygsssyb"))) {
            boXmdk.set("YGSSSYB", jsoXmdk.get("ygsssyb"));
        }
        // 所属公司
        if (!UtilString.isEmpty(jsoXmdk.get("ygssgs"))) {
            boXmdk.set("YGSSGS", jsoXmdk.get("ygssgs"));
        }
        // 所属总经理团队
        if (!UtilString.isEmpty(jsoXmdk.get("ygsszjltd"))) {
            boXmdk.set("YGSSZJLTD", jsoXmdk.get("ygsszjltd"));
        }
        System.out.println("jsoXmdk11555========"+jsoXmdk);
        // 所属总监团队
        if (!UtilString.isEmpty(jsoXmdk.get("ygsszjtd"))) {
            boXmdk.set("YGSSZJTD", jsoXmdk.get("ygsszjtd"));
        }
        // 所属经理团队
        if (!UtilString.isEmpty(jsoXmdk.get("ygssjltd"))) {
            boXmdk.set("YGSSJLTD", jsoXmdk.get("ygssjltd"));
        }
        // 服秘姓名
        if (!UtilString.isEmpty(jsoXmdk.get("cyzxm"))) {
            boXmdk.set("CYZXM", jsoXmdk.get("cyzxm"));
        }
        // 发工资单位
        if (!UtilString.isEmpty(jsoXmdk.get("cyzgzdw"))) {
            boXmdk.set("CYZGZDW", jsoXmdk.get("cyzgzdw"));
        }
        System.out.println("jsoXmdk11666========"+jsoXmdk);
        // 冷静期结束时间
        if (!UtilString.isEmpty(jsoXmdk.get("ljqjs_date"))) {
            boXmdk.set("LJQJS_DATE", jsoXmdk.get("ljqjs_date"));
        }
        // 项目结算比例
        if (!UtilString.isEmpty(jsoXmdk.get("xmjsbl"))) {
            boXmdk.set("XMJSBL", jsoXmdk.get("xmjsbl"));
        }
        // 应结算金额
        if (!UtilString.isEmpty(jsoXmdk.get("yjsje"))) {
            boXmdk.set("YJSJE", jsoXmdk.get("yjsje"));
        }
        // 合同编号
        if (!UtilString.isEmpty(jsoXmdk.get("htbh"))) {
            boXmdk.set("HTBH", jsoXmdk.get("htbh"));
        }
        // 订单编号
        if (!UtilString.isEmpty(jsoXmdk.get("ddbh"))) {
            boXmdk.set("DDBH", jsoXmdk.get("ddbh"));
        }

        System.out.println("jsoXmdk22222========"+jsoXmdk);
        if (UtilString.isEmpty(strDkbh)) {
            // 缺少到款编号时不查询、不更新，交由调用方识别为非法记录
            boXmdk.set("SFQRDK", "未确认");
            boXmdk.set("BGRLZT", "否");
            return boXmdk;
        }
        BO boYwdk = SDK.getBOAPI().query("BO_TJ_XMDKSJ").addQuery("DKBH=", strDkbh).detail();
        if (boYwdk != null) {
            boXmdk.setId(boYwdk.getId());
            if ((!"4".equals(jsoXmdk.get("data_src"))) && (!"6".equals(jsoXmdk.get("data_src")))) {
                SDK.getBOAPI().update("BO_TJ_XMDKSJ", boXmdk);
                System.out.println("jsoXmdk3333========"+jsoXmdk);
            }else if("4".equals(jsoXmdk.get("data_src"))){
                SDK.getBOAPI().remove("BO_TJ_XMDKSJ", boXmdk.getId());
            }else if("6".equals(jsoXmdk.get("data_src"))){
                boYwdk.set("DATA_SRC",jsoXmdk.get("data_src"));
                boYwdk.set("SJTK_DATE",jsoXmdk.get("sjtk_date"));
                boYwdk.set("TKJE",jsoXmdk.get("tkje"));
                SDK.getBOAPI().update("BO_TJ_XMDKSJ", boYwdk);
            }
            return null;
        } else {
            // 确认到款
            boXmdk.set("SFQRDK", "未确认");
            // 需再次确认到款
            boXmdk.set("BGRLZT", "否");
            return boXmdk;
        }
    }

    public static String syncOaTodoData(String strTodoData) throws IOException, JSONException {
        OkHttpClient client = new OkHttpClient().newBuilder().build();
        MediaType mediaType = MediaType.parse("application/json");
        RequestBody body = RequestBody.create(mediaType, strTodoData);
        Request request = new Request.Builder().url(tianjiuBaseConst.OA_TODO_URL).method("POST", body)
                .addHeader("Content-Type", "application/json")
                .addHeader("Cookie", "JSESSIONID=117C5600902695AC3A49B4E9A5883E06").build();
        Response response = client.newCall(request).execute();
        String strRtnData = response.body().string();
        JSONObject jsoAcct = JSONObject.fromObject(strRtnData);
        String strRtnState = jsoAcct.getString("returnState");
        return strRtnState;
    }

    private static final int NCC_SYNC_TIMEOUT_SECONDS = 30;

    private static final OkHttpClient NCC_HTTP_CLIENT = new OkHttpClient.Builder()
            .connectTimeout(NCC_SYNC_TIMEOUT_SECONDS, TimeUnit.SECONDS)
            .writeTimeout(NCC_SYNC_TIMEOUT_SECONDS, TimeUnit.SECONDS)
            .readTimeout(NCC_SYNC_TIMEOUT_SECONDS, TimeUnit.SECONDS)
            .build();

    private static void syncKhToNcc(final String strKhid, final String strKhnm) {
        if (UtilString.isEmpty(strKhid)) {
            return;
        }
        // 异步推送NCC，避免第三方接口慢或超时阻塞到款同步请求
        boolean accepted = AsyncExecutor.submit("tianjiuBaseUtil.syncKhToNcc:" + strKhid, new Runnable() {
            @Override
            public void run() {
                doSyncKhToNcc(strKhid, strKhnm);
            }
        });
        if (!accepted) {
            LogAPI.getLogger(tianjiuBaseUtil.class).warn("客户同步NCC异步队列繁忙,跳过本次推送,khid=" + strKhid);
        }
    }

    private static void doSyncKhToNcc(String strKhid, String strKhnm) {
        Response response = null;
        try {
            JSONObject joData = new JSONObject();
            joData.put("custid", strKhid);
            joData.put("custname", strKhnm);
            JSONObject joInData = new JSONObject();
            joInData.put("data", joData);
            joInData.put("billtype", "cust");
            MediaType mediaType = MediaType.parse("application/json");
            RequestBody body = RequestBody.create(mediaType, joInData.toString());
            Request request = new Request.Builder()
                    .url("http://ncc.tjos.com:8080/service/SyncAbstractServlet")
                    .method("POST", body)
                    .addHeader("Content-Type", "application/json")
                    .build();
            response = NCC_HTTP_CLIENT.newCall(request).execute();
            if (!response.isSuccessful()) {
                LogAPI.getLogger(tianjiuBaseUtil.class).warn("客户同步NCC返回异常状态,khid=" + strKhid
                        + ",httpCode=" + response.code());
            }
        } catch (Exception ex) {
            LogAPI.getLogger(tianjiuBaseUtil.class).error("客户同步NCC异常,khid=" + strKhid, ex);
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