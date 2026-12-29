package com.awspaas.user.apps.tianjiu.base.job;

import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.commons.formfile.model.delegate.FormFile;
import com.actionsoft.bpms.schedule.IJob;
import com.actionsoft.bpms.server.SSOUtil;
import com.actionsoft.bpms.server.UserContext;
import com.actionsoft.bpms.server.fs.DCContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.BPMNError;
import com.actionsoft.sdk.local.SDK;
import com.actionsoft.sdk.local.api.LogAPI;
import com.alibaba.fastjson.JSON;
import com.alibaba.fastjson.JSONArray;
import com.alibaba.fastjson.JSONObject;
import com.awspaas.user.apps.tianjiu.base.util.tianjiuBaseConst;
import com.awspaas.user.apps.tianjiu.base.util.tianjiuBaseUtil;
import okhttp3.*;
import org.apache.commons.lang3.StringUtils;
import org.apache.http.*;
import org.apache.http.client.config.RequestConfig;
import org.apache.http.client.methods.CloseableHttpResponse;
import org.apache.http.client.methods.HttpGet;
import org.apache.http.impl.client.CloseableHttpClient;
import org.apache.http.impl.client.HttpClients;
import org.quartz.JobExecutionContext;
import org.quartz.JobExecutionException;

import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.text.ParseException;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.TimeUnit;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class SyncHtDataToPmisJob implements IJob {
    public String getDescription() {
        return "合同完成归档后，调用天基道系统新增单条数据接口同步合同办理数据";
    }

    public String getProvider() {
        return "张志东";
    }

    public String getVersion() {
        return "1.0";
    }

    public static final int cache = 10 * 1024;
    public static final String targetUrl = "D:/filetmp/";
    private static final int DOWNLOAD_TIMEOUT_MS = 60 * 1000;
    private static final OkHttpClient HTTP_CLIENT = new OkHttpClient().newBuilder()
            .connectTimeout(tianjiuBaseConst.TIME_OF_DURATION, TimeUnit.SECONDS)
            .writeTimeout(tianjiuBaseConst.TIME_OF_DURATION, TimeUnit.SECONDS)
            .readTimeout(tianjiuBaseConst.TIME_OF_DURATION, TimeUnit.SECONDS).build();

    @Override
    public void execute(JobExecutionContext arg0) throws JobExecutionException {
        String strHtSql = "SELECT b.ID,b.BINDID,b.PRJ_CODE,b.PRJ_NM_LVL1,b.PRJ_NM_LVL2,b.PRJ_NM_LVL3,"
                + "b.CON_NO,b.CON_NM,b.CREATEDATE,b.IS_PAY,b.CON_AMT,b.COPIES " + " FROM WFC_PROCESS a,BO_TJ_HTSQJL b "
                + " WHERE a.ID=b.BINDID AND a.PROCESSDEFID='obj_e4fe4da75e17454c88bdbda6af55c1f4' "
                + " AND a.ENDTIME BETWEEN to_date(to_char(SYSDATE - 1,'yyyy-mm-dd') || ' 00:00:00','yyyy-mm-dd hh24:mi:ss') "
                + " AND to_date(to_char(SYSDATE - 1, 'yyyy-mm-dd') || ' 23:59:59','yyyy-mm-dd hh24:mi:ss')"
                + "UNION ALL  "
                + "SELECT b.ID,b.BINDID,b.PRJ_CODE,b.PRJ_NM_LVL1,b.PRJ_NM_LVL2,b.PRJ_NM_LVL3,"
                + "NVL( CON_NO,MA_CON_NO ) AS CON_NO ,b.CON_NM,b.CREATEDATE,b.IS_PAY,b.CON_AMT,b.COPIES " + " FROM WFC_PROCESS a,BO_EU_TJHTGLP_SPD b "
                + " WHERE a.ID=b.BINDID AND a.PROCESSDEFID='obj_8ce3d91e7fbe43a58336a91263618603' "
                + " AND a.ENDTIME BETWEEN to_date(to_char(SYSDATE - 1,'yyyy-mm-dd') || ' 00:00:00','yyyy-mm-dd hh24:mi:ss') "
                + " AND to_date(to_char(SYSDATE - 1, 'yyyy-mm-dd') || ' 23:59:59','yyyy-mm-dd hh24:mi:ss') AND b.CON_CATEGORY='2'";
        List<RowMap> lsHt = DBSql.getMaps(strHtSql, new Object[]{});
        if (lsHt != null && lsHt.size() > 0) {
            for (RowMap rmHt : lsHt) {
                if (rmHt == null) {
                    continue;
                }
                try {
                    processContract(rmHt);
                } catch (Exception ex) {
                    LogAPI.getLogger(this.getClass()).error("合同数据同步异常, ID=" + rmHt.getString("ID"), ex);
                }
            }
        }
    }

    private void processContract(RowMap rmHt) {
        JSONObject joHtjbData = new JSONObject();
        String strNewNoSql = "SELECT NEW_PRJ_CODE FROM BO_TJ_XMZD WHERE PRJ_CODE=?";
        String strNewPrjNo = DBSql.getString(strNewNoSql, new Object[]{rmHt.getString("PRJ_CODE")});
        if (UtilString.isEmpty(strNewPrjNo)) {
            strNewPrjNo = rmHt.getString("PRJ_CODE");//如果从合同项目设置找不到对照编码就用合同本身的项目编号
        }
        joHtjbData.put("pro_no", strNewPrjNo); // 项目编号
        joHtjbData.put("pro_name", rmHt.getString("PRJ_NM_LVL1")); // 项目名称
        joHtjbData.put("pro_name_lv2", rmHt.getString("PRJ_NM_LVL2")); // 项目名称（二级）
        joHtjbData.put("pro_name_lv3", rmHt.getString("PRJ_NM_LVL3")); // 项目名称（三级）

        joHtjbData.put("contract_no", rmHt.getString("CON_NO")); // 合同编号
        joHtjbData.put("contract_name", rmHt.getString("CON_NM")); // 合同名称
        joHtjbData.put("contract_type", "开发项目合同"); // 合同类型
        String strCreate = "";
        try {
            strCreate = tianjiuBaseUtil.TimeChangeToken(rmHt.getString("CREATEDATE"));
        } catch (ParseException e) {
            LogAPI.getLogger(this.getClass()).error("申请日期转换异常", e);
        }
        joHtjbData.put("req_date", strCreate); // 申请日期

        joHtjbData.put("version_no", rmHt.getString("BINDID")); // 版本号
        joHtjbData.put("has_money", ""); // 有无金额
        joHtjbData.put("pr", ""); // 收付款
        joHtjbData.put("contract_amount", rmHt.getString("CON_AMT")); // 合同金额
        joHtjbData.put("currency", "人民币"); // 币种
        joHtjbData.put("contract_copies", rmHt.getString("COPIES")); // 合同份数
        String strGlfSql = "select CUST_NM,CUST_CODE from BO_TJ_HTQYF where BINDID=?";
        List<RowMap> lsGlf = DBSql.getMaps(strGlfSql, new Object[]{rmHt.getString("BINDID")});
        JSONArray jaCP = new JSONArray();
        if (lsGlf != null && lsGlf.size() > 0) {
            for (RowMap rmGlf : lsGlf) {
                JSONObject jaQsData = new JSONObject();
                jaQsData.put("customer_name", rmGlf.getString("CUST_NM")); // 客户名称
                jaQsData.put("customer_no", rmGlf.getString("CUST_CODE")); // 客户编码
                jaCP.add(jaQsData);
            }
            joHtjbData.put("contract_party_info", jaCP); // 合同方信息
        }
        // 上传盖章版本的合同附件到PMISS系统（无附件时也同步合同基础数据）
        attachContractFile(rmHt, joHtjbData);

        JSONObject joHtIn = new JSONObject();
        joHtIn.put("data", joHtjbData);
        joHtIn.put("transactionId", getRandomFileName());
        joHtIn.put("isStartTrigger", "false");
        try {
            postHtData(joHtIn.toString());
        } catch (IOException e) {
            LogAPI.getLogger(this.getClass()).error("新增单条数据接口异常, ID=" + rmHt.getString("ID"), e);
        }
    }

    private void attachContractFile(RowMap rmHt, JSONObject joHtjbData) {
        List<FormFile> lsFiles = SDK.getBOAPI().getFiles(rmHt.getString("ID"), "ARCHIVES_FILE");
        if (lsFiles == null || lsFiles.size() == 0) {
            return;
        }
        String sid = null;
        SSOUtil ssoUtil = new SSOUtil();
        try {
            sid = ssoUtil.registerClientSessionNoPassword("admin", "cn", "222.35.94.248", "pc");
            FormFile ffFile = lsFiles.get(0);
            DCContext dccFile = SDK.getBOAPI().getFileDCContext(ffFile);
            dccFile.setSession(UserContext.fromSessionId(sid));
            String downloadUrl = dccFile.getDownloadURL();
            if (UtilString.isEmpty(downloadUrl)) {
                LogAPI.getLogger(this.getClass()).warn("合同附件下载地址为空, ID=" + rmHt.getString("ID"));
                return;
            }
            String fileUrl = tianjiuBaseConst.WEBSERVER + downloadUrl.substring(1);
            int iEndIndex = fileUrl.lastIndexOf("&lastModified=");
            if (iEndIndex > -1) {
                fileUrl = fileUrl.substring(0, iEndIndex);
            }
            String strHtfile = downloadAndUpload(fileUrl, targetUrl, rmHt.getString("CON_NO"));
            JSONArray jaHtFiles = new JSONArray();
            jaHtFiles.add(JSON.parseObject(strHtfile));
            joHtjbData.put("files", jaHtFiles); // 附件
        } catch (Exception ex) {
            LogAPI.getLogger(this.getClass()).error("合同附件上传异常, ID=" + rmHt.getString("ID"), ex);
        } finally {
            if (UtilString.isNotEmpty(sid)) {
                try {
                    ssoUtil.destroySession(sid);
                } catch (Exception e) {
                    LogAPI.getLogger(this.getClass()).warn("销毁SSO会话异常:" + sid, e);
                }
            }
        }
    }

    /**
     * 推送项目合同数据到PMIS系统
     *
     * @param strRequestBody
     * @return
     * @throws IOException
     * @author zhangzhidong
     */
    public String postHtData(String strRequestBody) throws IOException {
        MediaType mediaType = MediaType.parse("application/json");
        RequestBody body = RequestBody.create(mediaType, strRequestBody);
        Request request = new Request.Builder().url(tianjiuBaseConst.API_POST_HTDATA_URL).method("POST", body)
                .addHeader("tj-apikey", tianjiuBaseConst.API_HEADER_TJ_APIKEY)
                .addHeader("Content-Type", "application/json").build();
        Response response = null;
        try {
            response = HTTP_CLIENT.newCall(request).execute();
            ResponseBody responseBody = response.body();
            if (responseBody == null) {
                throw new IOException("新增单条数据接口返回为空");
            }
            String jsonData = responseBody.string();
            JSONObject jsoUserData = JSON.parseObject(jsonData);
            String code = jsoUserData.getString("code"); // 返回状态码
            if ("200".equals(code)) {
                String strUfData = jsoUserData.getString("data");
                return strUfData;
            } else {
                throw new BPMNError("create_data", jsoUserData.getString("msg"));
            }
        } finally {
            closeResponse(response);
        }
    }

    /**
     * 上传盖章合同附件
     *
     * @param strHtFilePath
     * @return
     * @throws IOException
     * @author zhangzhidong
     */
    public static String uploadHtFile(String strHtFilePath) throws IOException {
        RequestBody body = new MultipartBody.Builder().setType(MultipartBody.FORM)
                .addFormDataPart("uploadFiles", strHtFilePath,
                        RequestBody.create(MediaType.parse("application/octet-stream"), new File(strHtFilePath)))
                .build();
        Request request = new Request.Builder().url(tianjiuBaseConst.API_POST_HTFILE_URL).method("POST", body)
                .addHeader("tj-apikey", tianjiuBaseConst.API_HEADER_TJ_APIKEY).build();
        Response response = null;
        try {
            response = HTTP_CLIENT.newCall(request).execute();
            ResponseBody responseBody = response.body();
            if (responseBody == null) {
                throw new IOException("上传合同附件接口返回为空");
            }
            String jsonData = responseBody.string();
            JSONObject jsoUserData = JSON.parseObject(jsonData);
            String code = jsoUserData.getString("code"); // 返回状态码
            if ("200".equals(code)) {
                String strUfData = jsoUserData.getString("data");
                JSONObject jsoUfData = JSON.parseObject(strUfData);
                JSONArray jaUf = JSONArray.parseArray(jsoUfData.get("sucList").toString());
                String strUfRtn = jaUf.get(0).toString();
                return strUfRtn;
            } else {
                throw new BPMNError("upload_file", jsoUserData.getString("msg"));
            }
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

    /**
     * 根据url下载文件，保存到filetmp中
     *
     * @param url     文件的url
     * @param diskUrl 本地存储路径
     * @return
     * @author zhangzhidong
     */
    public static String downloadAndUpload(String url, String diskUrl, String htNo) {
        String filepath = "";
        String filename = "";
        File file = null;
        RequestConfig requestConfig = RequestConfig.custom()
                .setConnectTimeout(DOWNLOAD_TIMEOUT_MS)
                .setSocketTimeout(DOWNLOAD_TIMEOUT_MS)
                .setConnectionRequestTimeout(DOWNLOAD_TIMEOUT_MS)
                .build();
        try (CloseableHttpClient client = HttpClients.custom().setDefaultRequestConfig(requestConfig).build()) {
            HttpGet httpget = new HttpGet(url);
            // 加入Referer,防止防盗链
            httpget.setHeader("Referer", url);
            try (CloseableHttpResponse response = client.execute(httpget)) {
                HttpEntity entity = response.getEntity();
                if (entity == null) {
                    throw new BPMNError("downloadAndUpload", "下载文件响应内容为空");
                }
                if (StringUtils.isBlank(filepath)) {
                    Map<String, String> map = getFilePath(response, url, diskUrl, htNo);
                    filepath = map.get("filepath");
                    filename = map.get("filename");
                }
                file = new File(filepath);
                if (file.getParentFile() != null) {
                    file.getParentFile().mkdirs();
                }
                try (InputStream is = entity.getContent();
                     FileOutputStream fileout = new FileOutputStream(file)) {
                    byte[] buffer = new byte[cache];
                    int ch = 0;
                    while ((ch = is.read(buffer)) != -1) {
                        fileout.write(buffer, 0, ch);
                    }
                    fileout.flush();
                }
            }
            String strHtFilePath = diskUrl + filename;
            String strHtFile = "";
            try {
                strHtFile = uploadHtFile(strHtFilePath);
            } catch (Exception e) {
                throw new BPMNError("downloadAndUpload", e.toString());
            }
            return strHtFile;
        } catch (Exception e) {
            throw new BPMNError("downloadAndUpload", e.toString());
        } finally {
            if (file != null) {
                file.delete();
            }
        }
    }

    /**
     * 根据contentType 获取对应的后缀 （列出常用的ContentType对应的后缀）
     *
     * @param contentType
     * @return
     * @author zhangzhidong
     */
    static String getContentType(String contentType) {
        HashMap<String, String> map = new HashMap<String, String>() {
            /**
             *
             */
            private static final long serialVersionUID = 1L;

            {
                put("application/msword", ".doc");
                put("image/jpeg", ".jpeg");
                put("application/x-jpg", ".jpg");
                put("video/mpeg4", ".mp4");
                put("application/pdf", ".pdf");
                put("application/x-png", ".png");
                put("application/x-ppt", ".ppt");
                put("application/postscript", ".ps");
                put("application/vnd.android.package-archive", ".apk");
                put("video/avi", ".avi");
                put("text/html", ".htm");
                put("image/png", ".png");
                put("application/x-png", ".png");
                put("audio/mpeg", ".mp3");
                put("image/gif", ".gif");
            }
        };
        return map.get(contentType);

    }

    /**
     * 获取response要下载的文件的默认路径
     *
     * @param response
     * @return
     * @author zhangzhidong
     */
    public static Map<String, String> getFilePath(HttpResponse response, String url, String diskUrl, String htNo) {
        Map<String, String> map = new HashMap<>();
        String filepath = diskUrl;
        String filename = getFileName(response, url);
        String contentType = "";
        if (response.getEntity() != null && response.getEntity().getContentType() != null) {
            contentType = response.getEntity().getContentType().getValue();
        }
        if (StringUtils.isEmpty(filename)) {
            filename = htNo;
        }
        if (StringUtils.isNotEmpty(contentType)) {
            // 获取后缀
            String suffix = getContentType(contentType);
            String regEx = ".+(.+)$";
            Pattern p = Pattern.compile(regEx);
            Matcher m = p.matcher(filename);
            if (!m.find()) {
                // 如果正则匹配后没有后缀，则需要通过response中的ContentType的值进行匹配
                if (StringUtils.isNoneBlank(suffix)) {
                    filename = filename + suffix;
                }
            } else {
                if (filename.length() > 20) {
                    filename = htNo + (suffix == null ? "" : suffix);
                }
            }
        }
        if (filename != null) {
            filepath += filename;
        } else {
            filepath += htNo;
        }
        map.put("filename", filename);
        map.put("filepath", filepath);
        return map;
    }

    /**
     * 获取response header中Content-Disposition中的filename值
     *
     * @param response
     * @param url
     * @return
     * @author zhangzhidong
     */
    public static String getFileName(HttpResponse response, String url) {
        Header contentHeader = response.getFirstHeader("Content-Disposition");
        String filename = null;
        if (contentHeader != null) {
            // 如果contentHeader存在
            HeaderElement[] values = contentHeader.getElements();
            if (values.length == 1) {
                NameValuePair param = values[0].getParameterByName("filename");
                if (param != null) {
                    try {
                        filename = param.getValue();
                    } catch (Exception e) {
                        e.printStackTrace();
                    }
                }
            }
        }
        if (StringUtils.isEmpty(filename)) {
            // 正则匹配后缀
            filename = getSuffix(url);
        }

        return filename;
    }

    /**
     * 获取随机文件名
     *
     * @return
     * @author zhangzhidong
     */
    public static String getRandomFileName() {
        return String.valueOf(System.currentTimeMillis());
    }

    /**
     * 获取文件名后缀
     *
     * @param url
     * @return
     * @author zhangzhidong
     */
    public static String getSuffix(String url) {
        // 正则表达式“.+/(.+)$”的含义就是：被匹配的字符串以任意字符序列开始，后边紧跟着字符“/”，
        // 最后以任意字符序列结尾，“()”代表分组操作，这里就是把文件名做为分组，匹配完毕我们就可以通过Matcher
        // 类的group方法取到我们所定义的分组了。需要注意的这里的分组的索引值是从1开始的，所以取第一个分组的方法是m.group(1)而不是m.group(0)。
        String regEx = ".+/(.+)$";
        Pattern p = Pattern.compile(regEx);
        Matcher m = p.matcher(url);
        if (!m.find()) {
            // 格式错误，则随机生成个文件名
            return String.valueOf(System.currentTimeMillis());
        }
        return m.group(1);

    }
}
