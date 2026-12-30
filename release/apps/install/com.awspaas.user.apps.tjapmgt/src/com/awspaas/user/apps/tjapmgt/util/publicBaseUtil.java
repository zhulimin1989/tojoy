package com.awspaas.user.apps.tjapmgt.util;

import java.io.BufferedReader;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.IOException;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.math.BigDecimal;
import java.net.HttpURLConnection;
import java.net.URL;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.text.SimpleDateFormat;
import java.util.Base64;
import java.util.Calendar;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

import net.sf.json.JSONArray;
import com.actionsoft.bpms.bo.engine.BO;
import com.actionsoft.bpms.bpmn.engine.core.delegate.ProcessExecutionContext;
import com.actionsoft.bpms.commons.database.RowMap;
import com.actionsoft.bpms.commons.formfile.model.delegate.FormFile;
import com.actionsoft.bpms.commons.mvc.view.ResponseObject;
import com.actionsoft.bpms.server.fs.DCContext;
import com.actionsoft.bpms.util.DBSql;
import com.actionsoft.bpms.util.UtilString;
import com.actionsoft.exception.BPMNError;
import com.actionsoft.sdk.local.SDK;
import com.alibaba.fastjson.JSON;
import com.alibaba.fastjson.JSONObject;
import com.alipay.sofa.common.profile.StringUtil;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

public class publicBaseUtil {

    private static final Logger log = LoggerFactory.getLogger(publicBaseUtil.class);

    public static String fpAmount(String filePath) throws IOException {
        String appKey = DBSql.getString("select APPKEY from BO_EU_FPMS");
        String appSecret = DBSql.getString("select APPSECRET from BO_EU_FPMS");
        if (isBlank(appKey)) {
            appKey = configValue("tjapmgt.ocr.appKey", "TJAPMGT_OCR_APPKEY", "");
        }
        if (isBlank(appSecret)) {
            appSecret = configValue("tjapmgt.ocr.appSecret", "TJAPMGT_OCR_APPSECRET", "");
        }
        if (isBlank(appKey) || isBlank(appSecret)) {
            throw new IOException("未配置发票OCR接口凭据(APPKEY/APPSECRET)");
        }

        String tokenUrl = endpoint("tjapmgt.ocr.tokenUrl", "TJAPMGT_OCR_TOKENURL", "/api/authen/token");
        String ocrPath = endpoint("tjapmgt.ocr.ocrUrl", "TJAPMGT_OCR_OCRURL", "/api/ocr-service/rest/RecoImg/v1/ocr");
        String checkUrl = endpoint("tjapmgt.ocr.checkUrl", "TJAPMGT_OCR_CHECKURL", "/api/open-recipt/V1/CheckInvoiceSingle");

        JSONObject tokenReq = new JSONObject();
        tokenReq.put("appKey", appKey.trim());
        tokenReq.put("appSecret", appSecret.trim());
        String tokenResp = syncSqdData(tokenReq.toJSONString(), tokenUrl, "POST");
        JSONObject tokenJson = JSON.parseObject(tokenResp);
        String accessToken = tokenJson == null ? null : tokenJson.getString("access_token");
        if (isBlank(accessToken)) {
            throw new IOException("获取发票OCR接口token失败: " + abbreviate(tokenResp, 200));
        }
        String ocrUrl = ocrPath + (ocrPath.contains("?") ? "&" : "?") + "access_token=" + URLEncoder.encode(accessToken, "UTF-8");

        byte[] pictureBytes = fetchSourceBytes(filePath);
        String picture = Base64.getEncoder().encodeToString(pictureBytes);
        String contentbody = "{\"uuid\":\"" + UUID.randomUUID().toString() + "\", \"picture\":\"" + picture + "\"}";
        String content = Base64.getEncoder().encodeToString(contentbody.getBytes(StandardCharsets.UTF_8));

        Map<String, Object> data = new HashMap<>();
        data.put("zipCode", "0");
        data.put("encryptCode", "0");
        data.put("dataExchangeId", generateRandom32Char());
        data.put("entCode", entCode());
        data.put("content", content);
        ObjectMapper objectMapper = new ObjectMapper();
        String jsonString = objectMapper.writeValueAsString(data);

        String ocrResp = syncSqdData(jsonString, ocrUrl, "POST");
        JSONObject returnStateInfo = JSON.parseObject(ocrResp);
        if (returnStateInfo == null) {
            throw new IOException("OCR接口返回为空");
        }
        String stateInfoJson = returnStateInfo.getString("returnStateInfo");
        if (!isBlank(stateInfoJson)) {
            JSONObject adjsoUserData = JSON.parseObject(stateInfoJson);
            if (adjsoUserData != null) {
                byte[] msgBytes = decodeQuietly(adjsoUserData.getString("returnMessage"));
                if (msgBytes != null) {
                    log.info("OCR returnMessage: {}", new String(msgBytes, StandardCharsets.UTF_8));
                }
            }
        }
        String ocrContent = returnStateInfo.getString("content");
        if (isBlank(ocrContent)) {
            throw new IOException("OCR接口返回缺少content: " + abbreviate(ocrResp, 200));
        }
        String result = decodeBase64ToText(ocrContent, "content");
        JSONObject resultUserData = JSON.parseObject(result);
        if (resultUserData == null) {
            throw new IOException("OCR接口返回content格式错误");
        }
        com.alibaba.fastjson.JSONArray jsonArray = JSON.parseArray(resultUserData.getString("invoice"));
        if (jsonArray == null || jsonArray.isEmpty()) {
            throw new IOException("OCR识别结果中无发票数据");
        }
        JSONObject rootObj = jsonArray.getJSONObject(0);
        if (rootObj == null) {
            throw new IOException("OCR识别结果中无发票数据");
        }
        String fpzl = safeString(rootObj.getString("FPLXDM"));
        JSONObject dataObj = rootObj.getJSONObject("data");
        if (dataObj == null) {
            throw new IOException("OCR识别结果缺少data节点");
        }
        String jym = safeString(dataObj.getString("JYM"));
        String fpdm = safeString(dataObj.getString("FPDM"));
        String kprq = safeString(dataObj.getString("KPRQ"));
        String fphm = safeString(dataObj.getString("FPHM"));
        String fpje = resolveOcrAmount(dataObj, fpzl, fpdm);
        if (isBlank(fpzl)) {
            throw new IOException("未能识别发票种类(FPLXDM为空)");
        }
        if (isBlank(fphm)) {
            throw new IOException("OCR识别结果缺少发票号码(FPHM)");
        }

        //以发票号码作为幂等键查询已保存的发票台账，避免重复调用外部查验接口
        RowMap cached = DBSql.getMap("select FPID,FPJE,PAYMENT_UNIT,PAYMENT_UNIT_ID,PAYEE,PAYEE_ID,BZ from BO_EU_FPTZ where FPID=?",
                new Object[]{fphm.trim()});
        if (cached != null && cached.getString("FPID") != null) {
            JSONObject cachedData = new JSONObject();
            cachedData.put("fphm", safeString(cached.getString("FPID")));
            cachedData.put("cyjg", "0001");
            cachedData.put("fpje", safeString(cached.getString("FPJE")));
            cachedData.put("gmfmc", safeString(cached.getString("PAYMENT_UNIT")));
            cachedData.put("gmfsbh", safeString(cached.getString("PAYMENT_UNIT_ID")));
            cachedData.put("xhfmc", safeString(cached.getString("PAYEE")));
            cachedData.put("xhfsbh", safeString(cached.getString("PAYEE_ID")));
            cachedData.put("bz", safeString(cached.getString("BZ")));
            JSONObject results = new JSONObject();
            results.put("success", true);
            results.put("code", "0000");
            results.put("message", "default success");
            results.put("data", cachedData);
            return results.toJSONString();
        }

        JSONObject checkReq = new JSONObject();
        checkReq.put("jym", jym);
        checkReq.put("fpje", fpje);
        checkReq.put("fpdm", fpdm);
        checkReq.put("kprq", kprq);
        checkReq.put("fphm", fphm);
        checkReq.put("fpzl", fpzl);
        String yzcontent = Base64.getEncoder().encodeToString(checkReq.toJSONString().getBytes(StandardCharsets.UTF_8));
        Map<String, Object> checkData = new HashMap<>();
        checkData.put("zipCode", "0");
        checkData.put("encryptCode", "0");
        checkData.put("dataExchangeId", generateRandom32Char());
        checkData.put("entCode", entCode());
        checkData.put("content", yzcontent);
        String checkBody = objectMapper.writeValueAsString(checkData);
        String checkQueryUrl = checkUrl + (checkUrl.contains("?") ? "&" : "?") + "access_token=" + URLEncoder.encode(accessToken, "UTF-8");
        String checkResp = syncSqdData(checkBody, checkQueryUrl, "POST");
        JSONObject checkJson = JSON.parseObject(checkResp);
        String resultContent = checkJson == null ? null : checkJson.getString("content");
        if (isBlank(resultContent)) {
            throw new IOException("发票查验接口返回缺少content: " + abbreviate(checkResp, 200));
        }
        String yzresult = decodeBase64ToText(resultContent, "content");
        if (JSON.parseObject(yzresult) == null) {
            throw new IOException("发票查验接口返回内容格式错误");
        }
        return yzresult;
    }

    private static String resolveOcrAmount(JSONObject dataObj, String fpzl, String fpdm) {
        String fpje = "";
        if (isBlank(fpzl)) {
            return fpje;
        }
        switch (fpzl) {
            case "01":
            case "02":
            case "08":
            case "16":
                String hjje = dataObj.getString("HJJE");
                if (!isBlank(hjje)) {
                    if ("16".equals(fpdm)) {
                        log.info("发票类型16：不含税金额={}", hjje);
                    }
                    fpje = formatAmount(hjje);
                }
                break;
            case "03":
                String dzbz = dataObj.getString("DZBZ");
                String fpbt = dataObj.getString("FPBT");
                if ("1".equals(dzbz) || (fpbt != null && fpbt.contains("电子发票"))) {
                    String jshj = dataObj.getString("JSHJ");
                    if (!isBlank(jshj)) {
                        fpje = formatAmount(jshj);
                    }
                } else {
                    String hjje03 = dataObj.getString("HJJE");
                    if (!isBlank(hjje03)) {
                        fpje = formatAmount(hjje03);
                    }
                }
                break;
            case "15":
                String jshj15 = dataObj.getString("JSHJ");
                if (!isBlank(jshj15)) {
                    fpje = formatAmount(jshj15);
                }
                break;
            case "21":
            case "22":
            case "72":
                String jshj212272 = dataObj.getString("JSHJ");
                if (!isBlank(jshj212272)) {
                    fpje = formatAmount(jshj212272);
                }
                break;
            case "61":
                String jshj61 = dataObj.getString("JSHJ");
                if (!isBlank(jshj61)) {
                    fpje = formatAmount(jshj61);
                }
                break;
            case "83":
                com.alibaba.fastjson.JSONArray fpmx = JSON.parseArray(dataObj.getString("FPMX"));
                if (fpmx != null && !fpmx.isEmpty()) {
                    JSONObject firstItem = fpmx.getJSONObject(0);
                    String je = firstItem == null ? null : firstItem.getString("JE");
                    if (!isBlank(je)) {
                        fpje = formatAmount(je);
                    }
                }
                String ze = dataObj.getString("ZE");
                if (!isBlank(ze)) {
                    fpje = formatAmount(ze);
                }
                break;
            default:
                fpje = "";
        }
        return fpje;
    }

    private static boolean isBlank(String s) {
        return s == null || s.trim().isEmpty();
    }

    private static String safeString(String s) {
        return s == null ? "" : s.trim();
    }

    private static String abbreviate(String s, int maxLen) {
        if (s == null) {
            return "";
        }
        return s.length() <= maxLen ? s : s.substring(0, maxLen) + "...";
    }

    private static String configValue(String propKey, String envKey, String defaultValue) {
        String value = System.getProperty(propKey);
        if (isBlank(value)) {
            value = System.getenv(envKey);
        }
        return isBlank(value) ? defaultValue : value.trim();
    }

    private static int intConfig(String propKey, String envKey, int defaultValue) {
        String value = configValue(propKey, envKey, "");
        if (isBlank(value)) {
            return defaultValue;
        }
        try {
            int parsed = Integer.parseInt(value);
            return parsed > 0 ? parsed : defaultValue;
        } catch (NumberFormatException e) {
            return defaultValue;
        }
    }

    private static long longConfig(String propKey, String envKey, long defaultValue) {
        String value = configValue(propKey, envKey, "");
        if (isBlank(value)) {
            return defaultValue;
        }
        try {
            long parsed = Long.parseLong(value);
            return parsed > 0 ? parsed : defaultValue;
        } catch (NumberFormatException e) {
            return defaultValue;
        }
    }

    private static String endpoint(String propKey, String envKey, String path) {
        String configured = configValue(propKey, envKey, "");
        if (!isBlank(configured)) {
            return configured;
        }
        String base = configValue("tjapmgt.ocr.apiBase", "TJAPMGT_OCR_APIBASE", "https://sandbox.ele-cloud.com");
        while (base.endsWith("/")) {
            base = base.substring(0, base.length() - 1);
        }
        return base + path;
    }

    private static String entCode() {
        return configValue("tjapmgt.ocr.entCode", "TJAPMGT_OCR_ENTCODE", "91110105335497258Y");
    }

    private static byte[] decodeQuietly(String base64) {
        if (isBlank(base64)) {
            return null;
        }
        try {
            return decodeSafe(base64);
        } catch (Exception e) {
            return null;
        }
    }

    private static String decodeBase64ToText(String base64, String fieldName) throws IOException {
        if (isBlank(base64)) {
            throw new IOException("接口返回缺少字段: " + fieldName);
        }
        try {
            byte[] bytes = decodeSafe(base64);
            if (bytes == null) {
                throw new IOException("接口返回字段为空: " + fieldName);
            }
            return new String(bytes, StandardCharsets.UTF_8);
        } catch (IllegalArgumentException e) {
            throw new IOException("接口返回Base64解码失败(" + fieldName + "): " + e.getMessage(), e);
        }
    }

    private static byte[] fetchSourceBytes(String filePath) throws IOException {
        if (isBlank(filePath)) {
            throw new IOException("发票附件地址为空");
        }
        if (filePath.startsWith("http://") || filePath.startsWith("https://")) {
            HttpURLConnection con = null;
            try {
                URL url = new URL(filePath);
                con = (HttpURLConnection) url.openConnection();
                con.setRequestMethod("GET");
                con.setConnectTimeout(HTTP_CONNECT_TIMEOUT_MS);
                con.setReadTimeout(HTTP_READ_TIMEOUT_MS);
                int status = con.getResponseCode();
                if (status < 200 || status >= 300) {
                    String errBody = "";
                    try (InputStream es = con.getErrorStream()) {
                        if (es != null) {
                            errBody = new String(readBytes(es, 4096), StandardCharsets.UTF_8);
                        }
                    }
                    throw new IOException("下载发票附件失败 HTTP " + status + ": " + abbreviate(errBody, 200));
                }
                try (InputStream inputStream = con.getInputStream()) {
                    return readBytes(inputStream, MAX_PICTURE_BYTES);
                }
            } finally {
                if (con != null) {
                    con.disconnect();
                }
            }
        }
        if (filePath.startsWith("file:")) {
            try (InputStream inputStream = new URL(filePath).openStream()) {
                return readBytes(inputStream, MAX_PICTURE_BYTES);
            }
        }
        File file = new File(filePath);
        if (!file.exists() || !file.isFile()) {
            throw new IOException("发票附件不存在: " + filePath);
        }
        if (file.length() > MAX_PICTURE_BYTES) {
            throw new IOException("发票附件大小超过限制: " + file.length());
        }
        return Files.readAllBytes(Paths.get(filePath));
    }

    private static byte[] readBytes(InputStream in, int maxBytes) throws IOException {
        if (in == null) {
            return new byte[0];
        }
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        byte[] buffer = new byte[8192];
        int total = 0;
        int nRead;
        while ((nRead = in.read(buffer)) != -1) {
            total += nRead;
            if (total > maxBytes) {
                throw new IOException("读取内容超过最大限制: " + maxBytes);
            }
            out.write(buffer, 0, nRead);
        }
        return out.toByteArray();
    }

    /**
     * 格式化金额，确保格式正确
     *
     * @param amount 原始金额字符串
     * @return 格式化后的金额
     */
    private static String formatAmount(String amount) {
        if (amount == null || amount.isEmpty()) {
            return "0.00";
        }

        try {
            // 移除可能存在的逗号分隔符
            amount = amount.replace(",", "");
            // 转换为BigDecimal确保精度
            BigDecimal decimal = new BigDecimal(amount);
            // 保留两位小数
            return decimal.setScale(2, BigDecimal.ROUND_HALF_UP).toString();
        } catch (Exception e) {
            // 如果解析失败，返回原始值
            return amount;
        }
    }

    // 生成32位随机字符串示例
    private static String generateRandom32Char() {
        return java.util.UUID.randomUUID().toString().replace("-", "");
    }

    public static byte[] decodeSafe(String base64Str) {
        if (base64Str == null || base64Str.isEmpty()) {
            return null;
        }

        // 1. 去除 Data URL 前缀 (如果存在)
        if (base64Str.contains(",")) {
            int index = base64Str.indexOf(",");
            // 简单判断是否是 data URI 格式
            if (index < 100 && base64Str.substring(0, index).contains("base64")) {
                base64Str = base64Str.substring(index + 1);
            }
        }

        // 2. 去除所有空白字符 (空格, 换行, 制表符等)
        base64Str = base64Str.replaceAll("\\s+", "");

        // 3. 检查并修正填充符 '='
        // 标准 Base64 只允许 A-Za-z0-9+/=
        // URL Safe Base64 只允许 A-Za-z0-9-_=
        // 这里假设是标准 Base64，如果不是，请根据业务调整正则或解码器
        int paddingNeeded = (4 - (base64Str.length() % 4)) % 4;
        if (paddingNeeded > 0) {
            base64Str += "====".substring(0, paddingNeeded);
        }

        // 4. 尝试解码
        try {
            // 优先尝试标准解码器
            return Base64.getDecoder().decode(base64Str);
        } catch (IllegalArgumentException e) {
            // 如果标准解码失败，可能是 URL Safe 编码，尝试 URL Safe 解码器
            try {
                return Base64.getUrlDecoder().decode(base64Str);
            } catch (IllegalArgumentException ex) {
                throw new IllegalArgumentException("Invalid Base64 input: " + ex.getMessage(), ex);
            }
        }
    }

    public static boolean NumberCheck(String fpje) {
        boolean isRain = false;

        try {
            // 1. 将字符串转换为 double 类型
            double number = Double.parseDouble(fpje);

            // 2. 判断正负
            if (number > 0) {
                log.info("{} 是正数", fpje);
                isRain = true;
            } else if (number < 0) {
                log.info("{} 是负数", fpje);
            } else {
                log.info("{} 是零", fpje);
            }
        } catch (NumberFormatException e) {
            // 如果字符串不是合法的数字格式（如 "abc"），会进入这里
            log.info("字符串格式错误，无法转换为数字: {}", e.getMessage());
        }
        return isRain;
    }


    public boolean execute(ProcessExecutionContext ctx) throws Exception {
        JSONObject joFkbxMData = new JSONObject();


        BO boFkbxM = ctx.getBO("BO_EU_APMGT_DGM");
        String uuid = boFkbxM.getString("DOCUMENT_NUMBER");
        // 附件
        JSONArray jaFjs = new JSONArray();
        List<FormFile> lsFF = SDK.getBOAPI().getFiles(boFkbxM.getId(), "ATTACHMENT_NAME");
        if (!lsFF.isEmpty()) {
            for (int m = 0; m < lsFF.size(); m++) {
                JSONObject joFjData = new JSONObject();
                FormFile iform = lsFF.get(m);
                DCContext dccFile = SDK.getBOAPI().getFileDCContext(iform);
//	                joFjData.put("filename", boFkbxM.get("ATTACHMENT_NAME")); // 附件名称
                joFjData.put("filename", "单据_" + dccFile.getFileName()); // 附件名称
                joFjData.put("fileurl", dccFile.getDownloadURL().substring(1));
                String Url = "D:/64dce2c6-4369-4754-9496-f0296f3ed400.png";
                URL url = new URL(Url);

//	                File url = new File(Url);
                try (InputStream inputStream = url.openStream();
                     ByteArrayOutputStream byteArrayOutputStream = new ByteArrayOutputStream()) {

                    byte[] buffer = new byte[4096];
                    int bytesRead;
                    while ((bytesRead = inputStream.read(buffer)) != -1) {
                        byteArrayOutputStream.write(buffer, 0, bytesRead);
                    }
                    byte[] imageBytes = byteArrayOutputStream.toByteArray();
                    log.info("imageBytes:{}", Base64.getEncoder().encodeToString(imageBytes));
                }
            }
            // 附件信息
            joFkbxMData.put("annexs", jaFjs);

            JSONObject joParaData = new JSONObject();
            joParaData.put("data", joFkbxMData);
            joParaData.put("billtype", "yf");
            // 调用UCR识别接口
            String strCode = "";
//	         strCode = syncSqdData(joParaData.toString());
            if ("0".equals(strCode)) {
                return true;
            } else {
                throw new Exception(strCode);
            }
        }
        return false;
    }


    private static final int MAX_RETRIES = intConfig("tjapmgt.ocr.maxRetries", "TJAPMGT_OCR_MAXRETRIES", 3);
    private static final long BASE_DELAY_MS = longConfig("tjapmgt.ocr.retryDelayMs", "TJAPMGT_OCR_RETRYDELAYMS", 1000L);
    private static final int HTTP_CONNECT_TIMEOUT_MS = intConfig("tjapmgt.ocr.connectTimeoutMs", "TJAPMGT_OCR_CONNECTTIMEOUTMS", 5000);
    private static final int HTTP_READ_TIMEOUT_MS = intConfig("tjapmgt.ocr.readTimeoutMs", "TJAPMGT_OCR_READTIMEOUTMS", 15000);
    private static final int MAX_PICTURE_BYTES = intConfig("tjapmgt.ocr.maxPictureBytes", "TJAPMGT_OCR_MAXPICTUREBYTES", 20 * 1024 * 1024);

    /**
     * 大象云接口调用（配置超时、有限重试、正确关闭响应流并向上抛出错误）
     */
    private static String syncSqdData(String jsonInputString, String urlStr, String setRequestMethod) throws IOException {
        if (isBlank(urlStr)) {
            throw new IOException("接口地址为空");
        }
        String method = isBlank(setRequestMethod) ? "POST" : setRequestMethod.trim();
        String requestBody = jsonInputString == null ? "" : jsonInputString;
        IOException lastException = null;
        for (int attempt = 1; attempt <= MAX_RETRIES; attempt++) {
            HttpURLConnection con = null;
            try {
                URL url = new URL(urlStr);
                con = (HttpURLConnection) url.openConnection();
                con.setRequestMethod(method);
                con.setConnectTimeout(HTTP_CONNECT_TIMEOUT_MS);
                con.setReadTimeout(HTTP_READ_TIMEOUT_MS);
                con.setRequestProperty("Content-Type", "application/json; utf-8");
                con.setRequestProperty("Accept", "application/json");
                boolean doOutput = !"GET".equalsIgnoreCase(method);
                con.setDoOutput(doOutput);
                if (doOutput) {
                    byte[] input = requestBody.getBytes(StandardCharsets.UTF_8);
                    try (OutputStream os = con.getOutputStream()) {
                        os.write(input, 0, input.length);
                    }
                }

                int status = con.getResponseCode();
                boolean success = status >= 200 && status < 300;
                String responseBody;
                try (InputStream stream = success ? con.getInputStream() : con.getErrorStream()) {
                    responseBody = readStreamText(stream);
                }
                if (success) {
                    return responseBody;
                }
                IOException httpEx = new IOException("接口HTTP错误 " + status + ": " + abbreviate(responseBody, 200));
                boolean retryable = status >= 500 || status == 429;
                if (!retryable || attempt >= MAX_RETRIES) {
                    throw httpEx;
                }
                lastException = httpEx;
            } catch (IOException e) {
                String msg = e.getMessage();
                if (msg != null && msg.startsWith("接口HTTP错误")) {
                    throw e;
                }
                lastException = e;
                if (attempt >= MAX_RETRIES) {
                    throw e;
                }
            } finally {
                if (con != null) {
                    con.disconnect();
                }
            }
            sleepBeforeRetry(attempt);
        }
        if (lastException != null) {
            throw lastException;
        }
        throw new IOException("接口调用失败");
    }

    private static String readStreamText(InputStream in) throws IOException {
        if (in == null) {
            return "";
        }
        StringBuilder response = new StringBuilder();
        try (BufferedReader br = new BufferedReader(new InputStreamReader(in, StandardCharsets.UTF_8))) {
            String responseLine;
            while ((responseLine = br.readLine()) != null) {
                response.append(responseLine.trim());
            }
        }
        return response.toString();
    }

    private static void sleepBeforeRetry(int attempt) throws IOException {
        long multiplier = 1L << Math.min(attempt - 1, 5);
        long delay = BASE_DELAY_MS * multiplier;
        try {
            Thread.sleep(delay);
        } catch (InterruptedException ie) {
            Thread.currentThread().interrupt();
            throw new IOException("接口重试等待被中断", ie);
        }
    }


    public String htEHYtb(String BINDID) {
        ResponseObject ro = ResponseObject.newOkResponse();

        String sqls = "";
        String sqls1 = "";
        try {

            sqls = " AND NVL( CON_NO ,MA_CON_NO )  in (select SPDH from BO_EU_ZXTB_Z   where bindid='" + BINDID + "'  )";
            sqls1 = " AND SPDH in (select SPDH from BO_EU_ZXTB_Z   where bindid='" + BINDID + "'  )";
            lshttb(sqls, sqls1);


        } catch (Exception ex) {
            ro.err(ex);
        }

        return ro.toString();


    }


    public void lshttb(String sqls, String sqls1) {

        //执行跟踪的补偿事件

        String sql = "";
        List<RowMap> dataList = null;

        //获取需要补偿的合同
        sql = "SELECT NVL( CON_NO ,MA_CON_NO ) AS HTDH,ID,BINDID  from BO_TJ_HTSQJL  where  BINDID in (SELECT ID FROM  WFC_PROCESS WHERE CONTROLSTATE = 'end' or  CONTROLSTATE = 'active'  ) " + sqls;
        dataList = DBSql.getMaps(sql);
        if (dataList != null && !dataList.isEmpty()) {
            for (RowMap rowMap : dataList) {
                String strHtbh = rowMap.getString("HTDH"); //审批单号
                String BINDID = rowMap.getString("BINDID");//流程实例Id
                //已付累计金额
                String strJehjSql = DBSql.getString("SELECT SUM(FKJEHJ) AS FKJEHJ FROM (" +
                        " SELECT SUM( CASE WHEN M.FKTYPE = '1' THEN M.FKJEHJ ELSE ( - 1 * M.FKJEHJ ) END ) AS FKJEHJ" +
                        " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P" +
                        " WHERE M.BINDID = P.ID" +
                        " AND   P.CONTROLSTATE = 'end' AND M.PROCESSDEFID  in ('obj_fd6a8933299e4d4481e7dbd75ed0dadc','obj_6078c19f550143a19e936e40ca95f464') " +
                        " AND M.HTDH = '" + strHtbh + "'" +
                        " GROUP BY M.HTDH" +
                        " UNION ALL" +
                        " SELECT SUM( CASE WHEN M.PAYMENT_TYPE = '1' THEN M.TOTAL_PAYMENT ELSE ( - 1 * M.TOTAL_PAYMENT ) END ) AS FKJEHJ" +
                        " FROM BO_EU_APMGT_DGM M,WFC_PROCESS P" +
                        " WHERE M.BINDID = P.ID" +
                        " AND  P.CONTROLSTATE = 'end'    " +
                        " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
                        " GROUP BY M.CONTRACT_NUMBER )");
                //已付累计金额员工
                String strJehjSqlYG = DBSql.getString("SELECT SUM(FKJEHJ) AS FKJEHJ FROM (" +
                        " SELECT SUM( CASE WHEN M.FKTYPE = '1' THEN M.FKJEHJ ELSE ( - 1 * M.FKJEHJ ) END ) AS FKJEHJ" +
                        " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P" +
                        " WHERE M.BINDID = P.ID" +
                        " AND   P.CONTROLSTATE = 'end' AND M.PROCESSDEFID  in ('obj_fd6a8933299e4d4481e7dbd75ed0dadc','obj_6078c19f550143a19e936e40ca95f464') " +
                        " AND M.HTDH = '" + strHtbh + "'" +
                        " GROUP BY M.HTDH" +
                        " UNION ALL" +
                        " SELECT SUM( CASE WHEN M.PAYMENT_TYPE = '1' THEN M.TOTAL_PAYMENT ELSE ( - 1 * M.TOTAL_PAYMENT ) END ) AS FKJEHJ" +
                        " FROM BO_EU_APMGT_YGM M,WFC_PROCESS P" +
                        " WHERE M.BINDID = P.ID" +
                        " AND  P.CONTROLSTATE = 'end'    " +
                        " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
                        " GROUP BY M.CONTRACT_NUMBER )");
                //冲销总额
                String cxJehjSql = DBSql.getString("SELECT SUM(BXJEHJ) AS BXJEHJ FROM (" +
                        " SELECT SUM( CASE WHEN M.YFTYPE = '1' THEN M.BXJEHJ ELSE ( - 1 * M.BXJEHJ ) END ) AS BXJEHJ" +
                        " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P" +
                        " WHERE M.BINDID = P.ID" +
                        " AND   P.CONTROLSTATE = 'end' AND M.PROCESSDEFID  in ('obj_fd6a8933299e4d4481e7dbd75ed0dadc','obj_6078c19f550143a19e936e40ca95f464') " +
                        " AND M.HTDH = '" + strHtbh + "'" +
                        " GROUP BY M.HTDH" +
                        " UNION ALL" +
                        " SELECT SUM( CASE WHEN M.REIMBURSEMENT_TYPE = '1' THEN M.TOTAL_REIMBURSEMENT ELSE ( - 1 * M.TOTAL_REIMBURSEMENT ) END ) AS BXJEHJ" +
                        " FROM BO_EU_APMGT_DGM M,WFC_PROCESS P" +
                        " WHERE M.BINDID = P.ID" +
                        " AND  P.CONTROLSTATE = 'end'   " +
                        " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
                        " GROUP BY M.CONTRACT_NUMBER )");
                //冲销总额
                String cxJehjSqlYG = DBSql.getString("SELECT SUM(BXJEHJ) AS BXJEHJ FROM (" +
                        " SELECT SUM( CASE WHEN M.YFTYPE = '1' THEN M.BXJEHJ ELSE ( - 1 * M.BXJEHJ ) END ) AS BXJEHJ" +
                        " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P" +
                        " WHERE M.BINDID = P.ID" +
                        " AND   P.CONTROLSTATE = 'end' AND M.PROCESSDEFID  in ('obj_fd6a8933299e4d4481e7dbd75ed0dadc','obj_6078c19f550143a19e936e40ca95f464') " +
                        " AND M.HTDH = '" + strHtbh + "'" +
                        " GROUP BY M.HTDH" +
                        " UNION ALL" +
                        " SELECT SUM( CASE WHEN M.REIMBURSEMENT_TYPE = '1' THEN M.TOTAL_REIMBURSEMENT ELSE ( - 1 * M.TOTAL_REIMBURSEMENT ) END ) AS BXJEHJ" +
                        " FROM BO_EU_APMGT_YGM M,WFC_PROCESS P" +
                        " WHERE M.BINDID = P.ID" +
                        " AND  P.CONTROLSTATE = 'end'   " +
                        " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
                        " GROUP BY M.CONTRACT_NUMBER )");

                String strJehjYG = (strJehjSqlYG == null || "null".equals(strJehjSqlYG) || strJehjSqlYG.isEmpty()) ? "0" : strJehjSqlYG;
                String cxJehjYG = (cxJehjSqlYG == null || "null".equals(cxJehjSqlYG) || cxJehjSqlYG.isEmpty()) ? "0" : cxJehjSqlYG;
                if (strJehjSql == null || strJehjSql.isEmpty()) {
                    strJehjSql = "0";
                }
                if (cxJehjSql == null || cxJehjSql.isEmpty()) {
                    cxJehjSql = "0";
                }
                if (strJehjSqlYG == null || strJehjSqlYG.isEmpty()) {
                    strJehjYG = "0";
                }
                if (cxJehjSqlYG == null || cxJehjSqlYG.isEmpty()) {
                    cxJehjYG = "0";
                }

                BigDecimal bdTmp1 = new BigDecimal(strJehjSql);
                BigDecimal bdTmp2 = new BigDecimal(strJehjYG);
                BigDecimal bdTmp3 = bdTmp1.add(bdTmp2);
                strJehjSql = bdTmp3 + "";
                bdTmp1 = new BigDecimal(cxJehjSql);
                bdTmp2 = new BigDecimal(cxJehjYG);
                bdTmp3 = bdTmp1.add(bdTmp2);
                cxJehjSql = bdTmp3 + "";
                if (!strJehjSql.equals("null") && !strJehjSql.isEmpty()) {
                    DBSql.update("update  BO_TJ_HTSQJL  set OCCURRED_AMT='" + strJehjSql + "' where BINDID='" + BINDID + "'");
                    //冲销总额
                    DBSql.update("update  BO_TJ_HTSQJL  set INVOICE_AMT='" + cxJehjSql + "' where BINDID='" + BINDID + "'");
                    //已付累计金额
                    Double OCCURRED_AMT = Double.parseDouble(strJehjSql);
                    //冲销总额
                    Double INVOICE_AMT = Double.parseDouble(cxJehjSql);
                    //应冲金额
                    Double UNINVOICED_AMT = OCCURRED_AMT - INVOICE_AMT;
                    DBSql.update("update  BO_TJ_HTSQJL  set YSLJ_AMT='" + UNINVOICED_AMT + "' where BINDID='" + BINDID + "'");

                    //资金计划金额

                    String CON_AMTSql = DBSql.getString("SELECT NVL(SUM(FK_AMT), 0)  from  BO_TJ_FK_PLAN  where BINDID='" + BINDID + "'");
                    Double CON_AMT = Double.parseDouble(StringUtil.isNotEmpty(CON_AMTSql) ? CON_AMTSql : "0");
                    //可用金额
                    Double KYYE = CON_AMT - OCCURRED_AMT;
                    DBSql.update("update  BO_TJ_HTSQJL  set KYYE='" + KYYE + "' where BINDID='" + BINDID + "'");
                } else {
                    strJehjSql = "0";
                    DBSql.update("update  BO_TJ_HTSQJL  set OCCURRED_AMT='" + strJehjSql + "' where BINDID='" + BINDID + "'");
                    //冲销总额
                    DBSql.update("update  BO_TJ_HTSQJL  set INVOICE_AMT='" + cxJehjSql + "' where BINDID='" + BINDID + "'");
                    //已付累计金额
                    Double OCCURRED_AMT = Double.parseDouble(strJehjSql);
                    //冲销总额
                    Double INVOICE_AMT = Double.parseDouble(cxJehjSql);
                    //应冲金额
                    Double UNINVOICED_AMT = OCCURRED_AMT - INVOICE_AMT;
                    DBSql.update("update  BO_TJ_HTSQJL  set YSLJ_AMT='" + UNINVOICED_AMT + "' where BINDID='" + BINDID + "'");

                    //资金计划金额
                    String CON_AMTSql = DBSql.getString("SELECT NVL(SUM(FK_AMT), 0)  from  BO_TJ_FK_PLAN  where BINDID='" + BINDID + "'");
                    Double CON_AMT = Double.parseDouble(StringUtil.isNotEmpty(CON_AMTSql) ? CON_AMTSql : "0");
                    //可用金额
                    Double KYYE = CON_AMT - OCCURRED_AMT;
                    DBSql.update("update  BO_TJ_HTSQJL  set KYYE='" + KYYE + "' where BINDID='" + BINDID + "'");
                    //更新
                    DBSql.update(" update BO_EU_HTMX_Z set CON_AMT='" + CON_AMT + "' ,ZFPHJ_AMT='" + OCCURRED_AMT + "' ,INVOICE_AMT='" + INVOICE_AMT + "' where HTBINDID='" + BINDID + "'");
                }

                String ETSql = "SELECT CREATEDATE,FKJEHJ,BXJEHJ,DJBH FROM (" +
                        " SELECT M.CREATEDATE,M.FKJEHJ,M.BXJEHJ,M.DJBH" +
                        " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P" +
                        " WHERE M.BINDID = P.ID" +
                        " AND   P.CONTROLSTATE = 'end' AND M.PROCESSDEFID  in ('obj_fd6a8933299e4d4481e7dbd75ed0dadc','obj_6078c19f550143a19e936e40ca95f464')  " +
                        " AND M.HTDH = '" + strHtbh + "'" +
                        " " +
                        " UNION ALL" +
                        " SELECT  M.CREATEDATE,M.TOTAL_PAYMENT AS FKJEHJ,M.TOTAL_REIMBURSEMENT AS BXJEHJ,M.DOCUMENT_NUMBER AS DJBH" +
                        " FROM BO_EU_APMGT_DGM M,WFC_PROCESS P" +
                        " WHERE M.BINDID = P.ID" +
                        " AND  P.CONTROLSTATE = 'end'  AND M.PROCESSDEFID in ('obj_e51d4f13cde74312abada482104e0c27','obj_865d8b46b8ac483c9c4d7020db7d8e86','obj_38af3ac728c4486a984d1f07b21f7be9')" +
                        " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
                        ")";


                List<RowMap> dataLists = DBSql.getMaps(ETSql);
                if (dataLists != null && !dataLists.isEmpty()) {
                    for (RowMap rowMaps : dataLists) {
                        BO boSjfkjl = new BO();
                        String DJBH = rowMaps.getString("DJBH");
                        String DJBHSTATE = DBSql.getString("SELECT COUNT(*) FROM BO_TJ_SJFKJL where DJBH='" + DJBH + "' and BINDID='" + BINDID + "'");
                        if ("0".equals(DJBHSTATE)) {
                            //获取对公付款主表信息
                            boSjfkjl.set("DJBH", rowMaps.getString("DJBH"));
                            boSjfkjl.set("FKJEHJ", rowMaps.getString("FKJEHJ"));
                            boSjfkjl.set("BXJEHJ", rowMaps.getString("BXJEHJ"));
                            SDK.getBOAPI().create("BO_TJ_SJFKJL", boSjfkjl, BINDID, "admin");
                        }
                    }
                }
            }
        }
        log.info("UpdateExecutionTrackingPassJob: 四月份以前旧的流程补偿结束  ");

        //获取需要补偿的合同
        sql = "SELECT  SPDH,ID,BINDID FROM BO_EU_TJHTGLP_SPD WHERE BINDID in (SELECT ID FROM  WFC_PROCESS WHERE CONTROLSTATE = 'end' or  CONTROLSTATE = 'active'  ) " + sqls1;
        dataList = DBSql.getMaps(sql);
        if (dataList != null && !dataList.isEmpty()) {
            for (RowMap rowMap : dataList) {
                //审批单号
                String strHtbh = rowMap.getString("SPDH");
                //流程实例Id
                String BINDID = rowMap.getString("BINDID");
                //已付累计金额
                String strJehjSql = DBSql.getString("SELECT SUM(FKJEHJ) AS FKJEHJ FROM (" +
                        " SELECT SUM( CASE WHEN M.FKTYPE = '1' THEN M.FKJEHJ ELSE ( - 1 * M.FKJEHJ ) END ) AS FKJEHJ" +
                        " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P" +
                        " WHERE M.BINDID = P.ID" +
                        " AND   P.CONTROLSTATE = 'end' AND M.PROCESSDEFID  in ('obj_fd6a8933299e4d4481e7dbd75ed0dadc','obj_6078c19f550143a19e936e40ca95f464') " +
                        " AND M.HTDH = '" + strHtbh + "'" +
                        " GROUP BY M.HTDH" +
                        " UNION ALL" +
                        " SELECT SUM( CASE WHEN M.PAYMENT_TYPE = '1' THEN M.TOTAL_PAYMENT ELSE ( - 1 * M.TOTAL_PAYMENT ) END ) AS FKJEHJ" +
                        " FROM BO_EU_APMGT_DGM M,WFC_PROCESS P" +
                        " WHERE M.BINDID = P.ID" +
                        " AND  P.CONTROLSTATE = 'end'    " +
                        " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
                        " GROUP BY M.CONTRACT_NUMBER )");
                //已付累计金额员工
                String strJehjSqlYG = DBSql.getString("SELECT SUM(FKJEHJ) AS FKJEHJ FROM (" +
                        " SELECT SUM( CASE WHEN M.FKTYPE = '1' THEN M.FKJEHJ ELSE ( - 1 * M.FKJEHJ ) END ) AS FKJEHJ" +
                        " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P" +
                        " WHERE M.BINDID = P.ID" +
                        " AND   P.CONTROLSTATE = 'end' AND M.PROCESSDEFID  in ('obj_fd6a8933299e4d4481e7dbd75ed0dadc','obj_6078c19f550143a19e936e40ca95f464') " +
                        " AND M.HTDH = '" + strHtbh + "'" +
                        " GROUP BY M.HTDH" +
                        " UNION ALL" +
                        " SELECT SUM( CASE WHEN M.PAYMENT_TYPE = '1' THEN M.TOTAL_PAYMENT ELSE ( - 1 * M.TOTAL_PAYMENT ) END ) AS FKJEHJ" +
                        " FROM BO_EU_APMGT_YGM M,WFC_PROCESS P" +
                        " WHERE M.BINDID = P.ID" +
                        " AND  P.CONTROLSTATE = 'end'    " +
                        " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
                        " GROUP BY M.CONTRACT_NUMBER )");
                //冲销总额
                String cxJehjSql = DBSql.getString("SELECT SUM(BXJEHJ) AS BXJEHJ FROM (" +
                        " SELECT SUM( CASE WHEN M.YFTYPE = '1' THEN M.BXJEHJ ELSE ( - 1 * M.BXJEHJ ) END ) AS BXJEHJ" +
                        " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P" +
                        " WHERE M.BINDID = P.ID" +
                        " AND   P.CONTROLSTATE = 'end' AND M.PROCESSDEFID  in ('obj_fd6a8933299e4d4481e7dbd75ed0dadc','obj_6078c19f550143a19e936e40ca95f464') " +
                        " AND M.HTDH = '" + strHtbh + "'" +
                        " GROUP BY M.HTDH" +
                        " UNION ALL" +
                        " SELECT SUM( CASE WHEN M.REIMBURSEMENT_TYPE = '1' THEN M.TOTAL_REIMBURSEMENT ELSE ( - 1 * M.TOTAL_REIMBURSEMENT ) END ) AS BXJEHJ" +
                        " FROM BO_EU_APMGT_DGM M,WFC_PROCESS P" +
                        " WHERE M.BINDID = P.ID" +
                        " AND  P.CONTROLSTATE = 'end'   " +
                        " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
                        " GROUP BY M.CONTRACT_NUMBER )");
                //冲销总额
                String cxJehjSqlYG = DBSql.getString("SELECT SUM(BXJEHJ) AS BXJEHJ FROM (" +
                        " SELECT SUM( CASE WHEN M.YFTYPE = '1' THEN M.BXJEHJ ELSE ( - 1 * M.BXJEHJ ) END ) AS BXJEHJ" +
                        " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P" +
                        " WHERE M.BINDID = P.ID" +
                        " AND   P.CONTROLSTATE = 'end' AND M.PROCESSDEFID  in ('obj_fd6a8933299e4d4481e7dbd75ed0dadc','obj_6078c19f550143a19e936e40ca95f464') " +
                        " AND M.HTDH = '" + strHtbh + "'" +
                        " GROUP BY M.HTDH" +
                        " UNION ALL" +
                        " SELECT SUM( CASE WHEN M.REIMBURSEMENT_TYPE = '1' THEN M.TOTAL_REIMBURSEMENT ELSE ( - 1 * M.TOTAL_REIMBURSEMENT ) END ) AS BXJEHJ" +
                        " FROM BO_EU_APMGT_YGM M,WFC_PROCESS P" +
                        " WHERE M.BINDID = P.ID" +
                        " AND  P.CONTROLSTATE = 'end'   " +
                        " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
                        " GROUP BY M.CONTRACT_NUMBER )");

                String strJehjYG = (strJehjSqlYG == null || "null".equals(strJehjSqlYG) || strJehjSqlYG.isEmpty()) ? "0" : strJehjSqlYG;
                String cxJehjYG = (cxJehjSqlYG == null || "null".equals(cxJehjSqlYG) || cxJehjSqlYG.isEmpty()) ? "0" : cxJehjSqlYG;
                if (strJehjSql == null || strJehjSql.isEmpty()) {
                    strJehjSql = "0";
                }
                if (cxJehjSql == null || cxJehjSql.isEmpty()) {
                    cxJehjSql = "0";
                }
                if (strJehjSqlYG == null || strJehjSqlYG.isEmpty()) {
                    strJehjYG = "0";
                }
                if (cxJehjSqlYG == null || cxJehjSqlYG.isEmpty()) {
                    cxJehjYG = "0";
                }

                BigDecimal bdTmp1 = new BigDecimal(strJehjSql);
                BigDecimal bdTmp2 = new BigDecimal(strJehjYG);
                BigDecimal bdTmp3 = bdTmp1.add(bdTmp2);
                strJehjSql = bdTmp3 + "";
                bdTmp1 = new BigDecimal(cxJehjSql);
                bdTmp2 = new BigDecimal(cxJehjYG);
                bdTmp3 = bdTmp1.add(bdTmp2);
                cxJehjSql = bdTmp3 + "";

                log.info("UpdateExecutionTrackingPassJob: 补偿开始 审批单号（strHtbh）：{}   BINDID：{}", strHtbh, BINDID);

                if (!strJehjSql.equals("null") && !strJehjSql.isEmpty()) {

                    DBSql.update("update  BO_EU_TJHTGLP_SPD  set OCCURRED_AMT='" + strJehjSql + "' where BINDID='" + BINDID + "'");
                    //冲销总额
                    DBSql.update("update  BO_EU_TJHTGLP_SPD  set INVOICE_AMT='" + cxJehjSql + "' where BINDID='" + BINDID + "'");
                    //已付累计金额
                    Double OCCURRED_AMT = Double.parseDouble(strJehjSql);

                    //应冲金额
                    Double INVOICE_AMT = Double.parseDouble(cxJehjSql);
                    Double UNINVOICED_AMT = OCCURRED_AMT - INVOICE_AMT;
                    DBSql.update("update  BO_EU_TJHTGLP_SPD  set UNINVOICED_AMT='" + UNINVOICED_AMT + "' where BINDID='" + BINDID + "'");
                    //资金计划金额

                    String CON_AMTSql = DBSql.getString("SELECT CON_AMT  from  BO_EU_TJHTGLP_SPD  where BINDID='" + BINDID + "'");
                    Double CON_AMT = Double.parseDouble(StringUtil.isNotEmpty(CON_AMTSql) ? CON_AMTSql : "0");
                    //可用金额
                    Double KYYE = CON_AMT - OCCURRED_AMT;
                    DBSql.update("update  BO_EU_TJHTGLP_SPD  set KYYE='" + KYYE + "' where BINDID='" + BINDID + "'");

                    String ETSql = "SELECT CREATEDATE,FKJEHJ,BXJEHJ,DJBH FROM (" +
                            " SELECT M.CREATEDATE,M.FKJEHJ,M.BXJEHJ,M.DJBH" +
                            " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P" +
                            " WHERE M.BINDID = P.ID" +
                            " AND   P.CONTROLSTATE = 'end' AND M.PROCESSDEFID  in ('obj_fd6a8933299e4d4481e7dbd75ed0dadc','obj_6078c19f550143a19e936e40ca95f464')  " +
                            " AND M.HTDH = '" + strHtbh + "'" +
                            " " +
                            " UNION ALL" +
                            " SELECT  M.CREATEDATE,M.TOTAL_PAYMENT AS FKJEHJ,M.TOTAL_REIMBURSEMENT AS BXJEHJ,M.DOCUMENT_NUMBER AS DJBH" +
                            " FROM BO_EU_APMGT_DGM M,WFC_PROCESS P" +
                            " WHERE M.BINDID = P.ID" +
                            " AND  P.CONTROLSTATE = 'end'  AND M.PROCESSDEFID in ('obj_e51d4f13cde74312abada482104e0c27','obj_865d8b46b8ac483c9c4d7020db7d8e86','obj_38af3ac728c4486a984d1f07b21f7be9')" +
                            " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
                            " UNION ALL " +
                            " SELECT  M.CREATEDATE,M.TOTAL_PAYMENT AS FKJEHJ,M.TOTAL_REIMBURSEMENT AS BXJEHJ,M.DOCUMENT_NUMBER AS DJBH" +
                            " FROM BO_EU_APMGT_YGM M,WFC_PROCESS P" +
                            " WHERE M.BINDID = P.ID" +
                            " AND  P.CONTROLSTATE = 'end'  AND M.PROCESSDEFID in ('obj_e51d4f13cde74312abada482104e0c27','obj_865d8b46b8ac483c9c4d7020db7d8e86','obj_38af3ac728c4486a984d1f07b21f7be9')" +
                            " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
                            ")";

                    List<RowMap> dataLists = DBSql.getMaps(ETSql);
                    if (dataLists != null && !dataLists.isEmpty()) {
                        for (RowMap rowMaps : dataLists) {
                            BO boZfr = new BO();
                            String DJBH = rowMaps.getString("DJBH");
                            String DJBHSTATE = DBSql.getString("SELECT  COUNT(*) FROM BO_EU_TJHTGLS_ZFR where DJBH='" + DJBH + "' and BINDID='" + BINDID + "'");
                            if ("0".equals(DJBHSTATE)) {
                                boZfr.set("DJBH", rowMaps.getString("DJBH"));
                                boZfr.set("FKJEHJ", rowMaps.getString("FKJEHJ"));
                                boZfr.set("BXJEHJ", rowMaps.getString("BXJEHJ"));
                                boZfr.set("FK_DATE", rowMaps.getString("CREATEDATE"));
                                boZfr.set("STATE", "T");
                                SDK.getBOAPI().create("BO_EU_TJHTGLS_ZFR", boZfr, BINDID, "admin");
                            }
                        }
                    }
                } else {
                    strJehjSql = "0";
                    DBSql.update("update  BO_EU_TJHTGLP_SPD  set OCCURRED_AMT='" + strJehjSql + "' where BINDID='" + BINDID + "'");
                    //冲销总额
                    DBSql.update("update  BO_EU_TJHTGLP_SPD  set INVOICE_AMT='" + cxJehjSql + "' where BINDID='" + BINDID + "'");
                    //已付累计金额
                    Double OCCURRED_AMT = Double.parseDouble(strJehjSql);
                    //应冲金额
                    Double INVOICE_AMT = Double.parseDouble(cxJehjSql);
                    Double UNINVOICED_AMT = OCCURRED_AMT - INVOICE_AMT;
                    DBSql.update("update  BO_EU_TJHTGLP_SPD  set UNINVOICED_AMT='" + UNINVOICED_AMT + "' where BINDID='" + BINDID + "'");
                    //资金计划金额

                    String CON_AMTSql = DBSql.getString("SELECT CON_AMT  from  BO_EU_TJHTGLP_SPD  where BINDID='" + BINDID + "'");
                    Double CON_AMT = Double.parseDouble(StringUtil.isNotEmpty(CON_AMTSql) ? CON_AMTSql : "0");
                    //可用金额
                    Double KYYE = CON_AMT - OCCURRED_AMT;
                    DBSql.update("update  BO_EU_TJHTGLP_SPD  set KYYE='" + KYYE + "' where BINDID='" + BINDID + "'");

                    DBSql.update(" update BO_EU_HTMX_Z set CON_AMT='" + CON_AMT + "' ,ZFPHJ_AMT='" + OCCURRED_AMT + "' ,INVOICE_AMT='" + cxJehjSql + "' where HTBINDID='" + BINDID + "'");
                    String ETSql = "SELECT CREATEDATE,FKJEHJ,BXJEHJ,DJBH FROM (" +
                            " SELECT M.CREATEDATE,M.FKJEHJ,M.BXJEHJ,M.DJBH" +
                            " FROM BO_TJ_YC_FKBX_M M,WFC_PROCESS P" +
                            " WHERE M.BINDID = P.ID" +
                            " AND   P.CONTROLSTATE = 'end' AND M.PROCESSDEFID  in ('obj_fd6a8933299e4d4481e7dbd75ed0dadc','obj_6078c19f550143a19e936e40ca95f464')  " +
                            " AND M.HTDH = '" + strHtbh + "'" +
                            " " +
                            " UNION ALL" +
                            " SELECT  M.CREATEDATE,M.TOTAL_PAYMENT AS FKJEHJ,M.TOTAL_REIMBURSEMENT AS BXJEHJ,M.DOCUMENT_NUMBER AS DJBH" +
                            " FROM BO_EU_APMGT_DGM M,WFC_PROCESS P" +
                            " WHERE M.BINDID = P.ID" +
                            " AND  P.CONTROLSTATE = 'end'  AND M.PROCESSDEFID in ('obj_e51d4f13cde74312abada482104e0c27','obj_865d8b46b8ac483c9c4d7020db7d8e86','obj_38af3ac728c4486a984d1f07b21f7be9')" +
                            " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
                            " UNION ALL " +
                            " SELECT  M.CREATEDATE,M.TOTAL_PAYMENT AS FKJEHJ,M.TOTAL_REIMBURSEMENT AS BXJEHJ,M.DOCUMENT_NUMBER AS DJBH" +
                            " FROM BO_EU_APMGT_YGM M,WFC_PROCESS P" +
                            " WHERE M.BINDID = P.ID" +
                            " AND  P.CONTROLSTATE = 'end'  AND M.PROCESSDEFID in ('obj_e51d4f13cde74312abada482104e0c27','obj_865d8b46b8ac483c9c4d7020db7d8e86','obj_38af3ac728c4486a984d1f07b21f7be9')" +
                            " AND M.CONTRACT_NUMBER = '" + strHtbh + "'" +
                            ")";


                    List<RowMap> dataLists = DBSql.getMaps(ETSql);
                    if (dataLists != null && !dataLists.isEmpty()) {
                        for (RowMap rowMaps : dataLists) {
                            BO boZfr = new BO();
                            String DJBH = rowMaps.getString("DJBH");
                            String DJBHSTATE = DBSql.getString("SELECT  COUNT(*)  from  BO_EU_TJHTGLS_ZFR where DJBH='" + DJBH + "' and BINDID='" + BINDID + "'");
                            if ("0".equals(DJBHSTATE)) {
                                boZfr.set("DJBH", rowMaps.getString("DJBH"));
                                boZfr.set("FKJEHJ", rowMaps.getString("FKJEHJ"));
                                boZfr.set("BXJEHJ", rowMaps.getString("BXJEHJ"));
                                boZfr.set("FK_DATE", rowMaps.getString("CREATEDATE"));
                                boZfr.set("STATE", "T");
                                SDK.getBOAPI().create("BO_EU_TJHTGLS_ZFR", boZfr, BINDID, "admin");
                            }
                        }
                    }
                }
            }
        }
        log.info("UpdateExecutionTrackingPassJob: 四月份开始新的流程补偿结束  ");
    }

    //根据所传的字符串转化为日期 月份加1
    public static String mounthP(String dateString) {
        SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM");
        String newDateString = "";
        try {
            // 将字符串转换为日期
            Date date = sdf.parse(dateString);
            // 使用Calendar来增加月份
            Calendar calendar = Calendar.getInstance();
            calendar.setTime(date);
            // 增加1个月
            calendar.add(Calendar.MONTH, 1);
            // 将增加月份后的日期转换回字符串
            newDateString = sdf.format(calendar.getTime());
            log.info("新的日期字符串: {}", newDateString);
        } catch (Exception e) {
            e.printStackTrace();
        }
        return newDateString;
    }

    public static String MINGANWZ(String FK_WHERE, String ts) {
        if (!UtilString.isEmpty(FK_WHERE)) {
            String strMgzfSql = "select MINGANWZ from BO_TJ_MINGANWZ_DA where CLOSED=0";
            List<RowMap> lsMgzf = DBSql.getMaps(strMgzfSql, new Object[]{});
            StringBuilder strMgzfMsg = new StringBuilder();
            for (RowMap rmMgzf : lsMgzf) {
                String strMgzf = rmMgzf.getString("MINGANWZ");
                if (FK_WHERE.contains(strMgzf)) {
                    strMgzfMsg.append(strMgzf);
                    strMgzfMsg.append("、");
                }
            }
            if (strMgzfMsg.length() > 0) {
                strMgzfMsg = new StringBuilder(strMgzfMsg.substring(0, strMgzfMsg.length() - 1));
                strMgzfMsg = new StringBuilder(ts + "字段包含“" + strMgzfMsg + "”等敏感文字，删除后再提交！");
                throw new BPMNError(strMgzfMsg.toString());
            }
        }
        return FK_WHERE;
    }


    public static void saveAfterZX(String bindId, String tableName) throws Exception {
        baseUtil.BudgetSheet sheet = baseUtil.BudgetSheet.load(tableName, bindId,
                baseUtil.BudgetSheet.MONTH_COLS_PUB, new String[]{"HJ", "HJM"});
        if (sheet == null) {
            return;
        }
        // 标准父项=子项汇总块
        sheet.applyStandardBlocks(baseUtil.BudgetSheet.PUB_STANDARD_BLOCKS);
        // 3.4 行 = 正项汇总 - 负项汇总
        sheet.applyFormula("=3.4", baseUtil.BudgetSheet.POS_3_4, baseUtil.BudgetSheet.NEG_3_4,
                baseUtil.BudgetSheet.MONTH_COLS_PUB);
        // 所有行 HJ = 12 个月份列之和
        sheet.applyRowSum("HJ", baseUtil.BudgetSheet.MONTH_COLS_PUB, null);
        // 2.3 行 = 2.1 行 - 2.2 行（HJ 及 12 个月份列）
        String[] cols23Hj = {"HJ", "ONE", "TWO", "THREE", "FOUR", "FIVE", "SIX", "SEVEN", "EIGHT", "NINE",
                "TEN", "ELEVEN", "TWELVE"};
        sheet.applyFormula("in:2.3", new String[]{"2.1"}, new String[]{"2.2"}, cols23Hj);
        // 2.3 行 = 2.1 行 - 2.2 行（HJM 及 12 个月份列）
        String[] cols23Hjm = {"HJM", "ONE", "TWO", "THREE", "FOUR", "FIVE", "SIX", "SEVEN", "EIGHT", "NINE",
                "TEN", "ELEVEN", "TWELVE"};
        sheet.applyFormula("in:2.3", new String[]{"2.1"}, new String[]{"2.2"}, cols23Hjm);
        // 3.10 行 = 正项汇总 - 负项汇总
        sheet.applyFormula("=3.10", baseUtil.BudgetSheet.POS_3_10, baseUtil.BudgetSheet.NEG_3_10,
                baseUtil.BudgetSheet.MONTH_COLS_PUB);
        // 3.11 行 = 2.1.3；3.13 行 = 2.2.2
        sheet.applyFormula("in:3.11", new String[]{"2.1.3"}, null, baseUtil.BudgetSheet.MONTH_COLS_PUB);
        sheet.applyFormula("in:3.13", new String[]{"2.2.2"}, null, baseUtil.BudgetSheet.MONTH_COLS_PUB);
        // 3.15 行 = 正项汇总 - 负项汇总
        sheet.applyFormula("=3.15", baseUtil.BudgetSheet.POS_3_15, baseUtil.BudgetSheet.NEG_3_15,
                baseUtil.BudgetSheet.MONTH_COLS_PUB);
        // 4.4 行 = 正项汇总 - 负项汇总
        sheet.applyFormula("=4.4", baseUtil.BudgetSheet.POS_4_4, baseUtil.BudgetSheet.NEG_4_4,
                baseUtil.BudgetSheet.MONTH_COLS_PUB);
        // 汇总父级 BM 行清零
        String[] resetCols = {"ONE", "TWO", "THREE", "FOUR", "FIVE", "SIX", "SEVEN", "EIGHT", "NINE", "TEN",
                "ELEVEN", "TWELVE", "HJ"};
        sheet.applyZero("in:2,1,3,4", resetCols);
        sheet.flush();
    }

    public static void saveAfterJT(String bindId, String tableName, String tableNameM) throws Exception {
        //未来一个月
        String ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.3.1')");
        //未来两个月
        String TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.3.1')");
        //未来三个月
        String THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.3.1')");
        //未来四个月
        String FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.3.1')");
        //未来五个月
        String FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.3.1')");
        //未来六个月
        String SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.3.1')");
        //未来七个月
        String SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.3.1')");
        //未来八个月
        String EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.3.1')");
        //未来九个月
        String NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.3.1')");
        //未来十个月
        String TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.3.1')");
        //未来十一个月
        String ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.3.1')");
        //未来十二个月
        String TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.3.1')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM ='2.1.3' ");


        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.4.1','2.1.4.2','2.1.4.3','2.1.4.4','2.1.4.5','2.1.4.6')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM ='2.1.4' ");


        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.5.1','2.1.5.2')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.5.1','2.1.5.2')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.5.1','2.1.5.2')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.5.1','2.1.5.2')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.5.1','2.1.5.2')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.5.1','2.1.5.2')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.5.1','2.1.5.2')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.5.1','2.1.5.2')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.5.1','2.1.5.2')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.5.1','2.1.5.2')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.5.1','2.1.5.2')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.5.1','2.1.5.2')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM ='2.1.5' ");

        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.6.1','2.1.6.2','2.1.6.3')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM ='2.1.6' ");

        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.7.1','2.1.7.2','2.1.7.3','2.1.7.4','2.1.7.5','2.1.7.6','2.1.7.7','2.1.7.8','2.1.7.9')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM ='2.1.7' ");


        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.1.1','2.1.8.1.2')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM ='2.1.8.1' ");

        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.2.1','2.1.8.2.2')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM ='2.1.8.2' ");

        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.3.1','2.1.8.3.2','2.1.8.3.3','2.1.8.3.4')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM ='2.1.8.3' ");


        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.4.1')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.4.1')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.4.1')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.4.1')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.4.1')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.4.1')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.4.1')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.4.1')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.4.1')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.4.1')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.4.1')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.4.1')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM ='2.1.8.4' ");

        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.5.1','2.1.8.5.2','2.1.8.5.3','2.1.8.5.4','2.1.8.5.5','2.1.8.5.6')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM ='2.1.8.5' ");


        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.6.1','2.1.8.6.2','2.1.8.6.3','2.1.8.6.4','2.1.8.6.5','2.1.8.6.6','2.1.8.6.7','2.1.8.6.8','2.1.8.6.9')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM ='2.1.8.6' ");


        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.8.1','2.1.8.2','2.1.8.3','2.1.8.4','2.1.8.5','2.1.8.6')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM ='2.1.8' ");


        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9','2.1.7','2.1.8','2.1.9')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1.1','2.1.2','2.1.3','2.1.4','2.1.5','2.1.6','2.1.7','2.1.8','2.1.9')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM ='2.1' ");

        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.1.1','2.2.1.1.2')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM ='2.2.1.1' ");

        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.2.1','2.2.1.2.2','2.2.1.2.3','2.2.1.2.4')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM ='2.2.1.2' ");


        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.1.1')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.1.1')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.1.1')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.1.1')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.1.1')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.1.1')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.1.1')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.1.1')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.1.1')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.1.1')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.1.1')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.1.1')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM in ('2.2.1.3.1.1') ");

        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.2.1','2.2.1.3.1.2.2','2.2.1.3.1.2.3','2.2.1.3.1.2.4','2.2.1.3.1.2.5','2.2.1.3.1.2.6','2.2.1.3.1.2.7','2.2.1.3.1.2.8','2.2.1.3.1.2.9','2.2.1.3.1.2.10','2.2.1.3.1.2.11','2.2.1.3.1.2.12','2.2.1.3.1.2.13','2.2.1.3.1.2.14','2.2.1.3.1.2.15')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM in ('2.2.1.3.1.2') ");


        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM in ('2.2.1.3.1.3') ");


        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.4.1','2.2.1.3.1.4.2','2.2.1.3.1.4.3','2.2.1.3.1.4.4','2.2.1.3.1.4.5','2.2.1.3.1.4.6','2.2.1.3.1.4.7','2.2.1.3.1.4.8','2.2.1.3.1.4.9','2.2.1.3.1.4.10','2.2.1.3.1.4.11')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM in ('2.2.1.3.1.4') ");

        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.5.1','2.2.1.3.1.5.2','2.2.1.3.1.5.3','2.2.1.3.1.5.4')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM in ('2.2.1.3.1.5') ");


        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.6.1','2.2.1.3.1.6.2')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.3.1','2.2.1.3.1.3.2')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM in ('2.2.1.3.1.6') ");

        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1.1','2.2.1.3.1.2','2.2.1.3.1.3','2.2.1.3.1.4','2.2.1.3.1.5','2.2.1.3.1.6')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM in ('2.2.1.3.1') ");

        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.1.1')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.1.1')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.1.1')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.1.1')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.1.1')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.1.1')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.1.1')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.1.1')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.1.1')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.1.1')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.1.1')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.1.1')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM in ('2.2.1.3.2.1') ");

        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.2.1','2.2.1.3.2.2.2','2.2.1.3.2.2.3','2.2.1.3.2.2.4','2.2.1.3.2.2.5','2.2.1.3.2.2.6','2.2.1.3.2.2.7')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM in ('2.2.1.3.2.2') ");

        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.3.1','2.2.1.3.2.3.2','2.2.1.3.2.3.3')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM in ('2.2.1.3.2.3') ");


        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.4.1','2.2.1.3.2.4.2')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM in ('2.2.1.3.2.4') ");


        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.2.1','2.2.1.3.2.2','2.2.1.3.2.3','2.2.1.3.2.4')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM in ('2.2.1.3.2') ");

        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.1.1','2.2.1.3.3.1.2','2.2.1.3.3.1.3','2.2.1.3.3.1.4','2.2.1.3.3.1.5','2.2.1.3.3.1.6')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM in ('2.2.1.3.3.1') ");

        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.2.1')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.2.1')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.2.1')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.2.1')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.2.1')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.2.1')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.2.1')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.2.1')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.2.1')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.2.1')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.2.1')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.2.1')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM in ('2.2.1.3.3.2') ");

        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.3.1','2.2.1.3.3.3.2','2.2.1.3.3.3.3','2.2.1.3.3.3.4','2.2.1.3.3.3.5','2.2.1.3.3.3.6','2.2.1.3.3.3.7','2.2.1.3.3.3.8')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM in ('2.2.1.3.3.3') ");

        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.4.1')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.4.1')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.4.1')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.4.1')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.4.1')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.4.1')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.4.1')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.4.1')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.4.1')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.4.1')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.4.1')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.4.1')");

        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM in ('2.2.1.3.3.4') ");

        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.5.1','2.2.1.3.3.5.2','2.2.1.3.3.5.3','2.2.1.3.3.5.4')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM in ('2.2.1.3.3.5') ");


        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.6.1','2.2.1.3.3.6.2','2.2.1.3.3.6.3','2.2.1.3.3.6.4')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM in ('2.2.1.3.3.6') ");


        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.7.1','2.2.1.3.3.7.2','2.2.1.3.3.7.3','2.2.1.3.3.7.4','2.2.1.3.3.7.5','2.2.1.3.3.7.6','2.2.1.3.3.7.7','2.2.1.3.3.7.8')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM in ('2.2.1.3.3.7') ");

        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.8.1','2.2.1.3.3.8.2','2.2.1.3.3.8.3','2.2.1.3.3.8.4','2.2.1.3.3.8.5','2.2.1.3.3.8.6','2.2.1.3.3.8.7','2.2.1.3.3.8.8','2.2.1.3.3.8.9','2.2.1.3.3.8.10','2.2.1.3.3.8.11')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM in ('2.2.1.3.3.8') ");


        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.9.1','2.2.1.3.3.9.2','2.2.1.3.3.9.3','2.2.1.3.3.9.4','2.2.1.3.3.9.5','2.2.1.3.3.9.6','2.2.1.3.3.9.7','2.2.1.3.3.9.8','2.2.1.3.3.9.9','2.2.1.3.3.9.10','2.2.1.3.3.9.11')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM in ('2.2.1.3.3.9') ");

        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.10.1','2.2.1.3.3.10.2','2.2.1.3.3.10.3')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM in ('2.2.1.3.3.10') ");

        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.11.1','2.2.1.3.3.11.2','2.2.1.3.3.11.3')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM in ('2.2.1.3.3.11') ");

        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.12.1','2.2.1.3.3.12.2','2.2.1.3.3.12.3','2.2.1.3.3.12.4')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM in ('2.2.1.3.3.12') ");

        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.13.1','2.2.1.3.3.13.2','2.2.1.3.3.13.3','2.2.1.3.3.13.4','2.2.1.3.3.13.5','2.2.1.3.3.13.6','2.2.1.3.3.13.7')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM in ('2.2.1.3.3.13') ");


        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.3.1','2.2.1.3.3.2','2.2.1.3.3.3','2.2.1.3.3.4','2.2.1.3.3.5','2.2.1.3.3.6','2.2.1.3.3.7','2.2.1.3.3.8','2.2.1.3.3.9','2.2.1.3.3.10','2.2.1.3.3.11','2.2.1.3.3.12','2.2.1.3.3.13')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM in ('2.2.1.3.3') ");


        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.1.1','2.2.1.3.4.1.2')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM in ('2.2.1.3.4.1') ");


        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.2.1','2.2.1.3.4.2.2')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM in ('2.2.1.3.4.2') ");


        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.3.1','2.2.1.3.4.3.2','2.2.1.3.4.3.3','2.2.1.3.4.3.4','2.2.1.3.4.3.5','2.2.1.3.4.3.6','2.2.1.3.4.3.7','2.2.1.3.4.3.8','2.2.1.3.4.3.9','2.2.1.3.4.3.10','2.2.1.3.4.3.11','2.2.1.3.4.3.12','2.2.1.3.4.3.13')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM in ('2.2.1.3.4.3') ");


        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.1','2.2.1.3.4.2','2.2.1.3.4.3','2.2.1.3.4.4','2.2.1.3.4.5','2.2.1.3.4.6','2.2.1.3.4.7')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM in ('2.2.1.3.4') ");

        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3.1','2.2.1.3.2','2.2.1.3.3','2.2.1.3.4','2.2.1.3.5','2.2.1.3.6','2.2.1.3.7')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM in ('2.2.1.3') ");

        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.1','2.2.1.2','2.2.1.3','2.2.1.4','2.2.1.5','2.2.1.6','2.2.1.7')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM in ('2.2.1') ");


        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.2.1','2.2.2.2','2.2.2.3','2.2.2.4','2.2.2.5','2.2.2.6','2.2.2.7')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM in ('2.2.2') ");


        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM in ('2.2.3') ");

        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM in ('2.2.3') ");


        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.3.1','2.2.3.2','2.2.3.3','2.2.3.4','2.2.3.5','2.2.3.6','2.2.3.7')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM in ('2.2.3') ");

        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.1.1','2.2.6.1.2','2.2.6.1.3')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM in ('2.2.6.1') ");

        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.2.1','2.2.6.2.2','2.2.6.2.3')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM in ('2.2.6.2') ");


        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.3.1','2.2.6.3.2','2.2.6.3.3','2.2.6.3.4')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM in ('2.2.6.3') ");


        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.4.1','2.2.6.4.2','2.2.6.4.3')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM in ('2.2.6.4') ");


        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.5.1','2.2.6.5.2','2.2.6.5.3','2.2.6.5.4','2.2.6.5.5','2.2.6.5.6')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM in ('2.2.6.5') ");


        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.6.1','2.2.6.6.2','2.2.6.6.3','2.2.6.6.4','2.2.6.6.5','2.2.6.6.6','2.2.6.6.7','2.2.6.6.8')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM in ('2.2.6.6') ");


        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.6.1','2.2.6.2','2.2.6.3','2.2.6.4','2.2.6.5','2.2.6.6','2.2.6.7','2.2.6.8')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM in ('2.2.6') ");


        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1','2.2.2','2.2.3','2.2.4','2.2.5','2.2.6','2.2.7','2.2.8')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM in ('2.2') ");

        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM in ('2') ");

        DBSql.update("UPDATE   " + tableName + "  SET ONE= (SELECT SUM(ONE)   from   " + tableName + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(ONE)   from   " + tableName + "  WHERE BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='" + bindId + "' AND BM='3.4'");
        DBSql.update("UPDATE   " + tableName + "  SET TWO= (SELECT SUM(TWO)   from   " + tableName + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(TWO)   from   " + tableName + "  WHERE BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='" + bindId + "' AND BM='3.4'");
        DBSql.update("UPDATE   " + tableName + "  SET THREE= (SELECT SUM(THREE)   from   " + tableName + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(THREE)   from   " + tableName + "  WHERE BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='" + bindId + "' AND BM='3.4'");
        DBSql.update("UPDATE   " + tableName + "  SET FOUR= (SELECT SUM(FOUR)   from   " + tableName + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(FOUR)   from   " + tableName + "  WHERE BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='" + bindId + "' AND BM='3.4'");
        DBSql.update("UPDATE   " + tableName + "  SET FIVE= (SELECT SUM(FIVE)   from   " + tableName + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(FIVE)   from   " + tableName + "  WHERE BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='" + bindId + "' AND BM='3.4'");
        DBSql.update("UPDATE   " + tableName + "  SET SIX= (SELECT SUM(SIX)   from   " + tableName + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(SIX)   from   " + tableName + "  WHERE BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='" + bindId + "' AND BM='3.4'");
        DBSql.update("UPDATE   " + tableName + "  SET SEVEN= (SELECT SUM(SEVEN)   from   " + tableName + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(SEVEN)   from   " + tableName + "  WHERE BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='" + bindId + "' AND BM='3.4'");
        DBSql.update("UPDATE   " + tableName + "  SET EIGHT= (SELECT SUM(EIGHT)   from   " + tableName + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(EIGHT)   from   " + tableName + "  WHERE BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='" + bindId + "' AND BM='3.4'");
        DBSql.update("UPDATE   " + tableName + "  SET NINE= (SELECT SUM(NINE)   from   " + tableName + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(NINE)   from   " + tableName + "  WHERE BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='" + bindId + "' AND BM='3.4'");
        DBSql.update("UPDATE   " + tableName + "  SET TEN= (SELECT SUM(TEN)   from   " + tableName + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(TEN)   from   " + tableName + "  WHERE BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='" + bindId + "' AND BM='3.4'");
        DBSql.update("UPDATE   " + tableName + "  SET ELEVEN= (SELECT SUM(ELEVEN)   from   " + tableName + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(ELEVEN)   from   " + tableName + "  WHERE BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='" + bindId + "' AND BM='3.4'");
        DBSql.update("UPDATE   " + tableName + "  SET TWELVE= (SELECT SUM(TWELVE)   from   " + tableName + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(TWELVE)   from   " + tableName + "  WHERE BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='" + bindId + "' AND BM='3.4'");

        DBSql.update("UPDATE " + tableNameM + "  SET HJ = (SELECT HJ FROM " + tableNameM + " WHERE BM = '2.1'  and  BINDID='" + bindId + "') - (SELECT HJ FROM " + tableNameM + " WHERE BM = '2.2'  and  BINDID='" + bindId + "') WHERE   BINDID='" + bindId + "' and BM in ('2.3')");
        DBSql.update("UPDATE " + tableNameM + "  SET ONE = (SELECT ONE FROM " + tableNameM + " WHERE BM = '2.1'  and  BINDID='" + bindId + "') - (SELECT ONE FROM " + tableNameM + " WHERE BM = '2.2'  and  BINDID='" + bindId + "') WHERE   BINDID='" + bindId + "' and BM in ('2.3')");
        DBSql.update("UPDATE " + tableNameM + "  SET TWO = (SELECT TWO FROM " + tableNameM + " WHERE BM = '2.1'  and  BINDID='" + bindId + "') - (SELECT TWO FROM " + tableNameM + " WHERE BM = '2.2'  and  BINDID='" + bindId + "') WHERE   BINDID='" + bindId + "' and BM in ('2.3')");
        DBSql.update("UPDATE " + tableNameM + "  SET THREE = (SELECT THREE FROM " + tableNameM + " WHERE BM = '2.1'  and  BINDID='" + bindId + "') - (SELECT THREE FROM " + tableNameM + " WHERE BM = '2.2'  and  BINDID='" + bindId + "') WHERE   BINDID='" + bindId + "' and BM in ('2.3')");
        DBSql.update("UPDATE " + tableNameM + "  SET FOUR = (SELECT FOUR FROM " + tableNameM + " WHERE BM = '2.1'  and  BINDID='" + bindId + "') - (SELECT FOUR FROM " + tableNameM + " WHERE BM = '2.2'  and  BINDID='" + bindId + "') WHERE   BINDID='" + bindId + "' and BM in ('2.3')");
        DBSql.update("UPDATE " + tableNameM + "  SET FIVE = (SELECT FIVE FROM " + tableNameM + " WHERE BM = '2.1'  and  BINDID='" + bindId + "') - (SELECT FIVE FROM " + tableNameM + " WHERE BM = '2.2'  and  BINDID='" + bindId + "') WHERE   BINDID='" + bindId + "' and BM in ('2.3')");
        DBSql.update("UPDATE " + tableNameM + "  SET SIX = (SELECT SIX FROM " + tableNameM + " WHERE BM = '2.1'  and  BINDID='" + bindId + "') - (SELECT SIX FROM " + tableNameM + " WHERE BM = '2.2'  and  BINDID='" + bindId + "') WHERE   BINDID='" + bindId + "' and BM in ('2.3')");
        DBSql.update("UPDATE " + tableNameM + "  SET SEVEN = (SELECT SEVEN FROM " + tableNameM + " WHERE BM = '2.1'  and  BINDID='" + bindId + "') - (SELECT SEVEN FROM " + tableNameM + " WHERE BM = '2.2'  and  BINDID='" + bindId + "') WHERE   BINDID='" + bindId + "' and BM in ('2.3')");
        DBSql.update("UPDATE " + tableNameM + "  SET EIGHT = (SELECT EIGHT FROM " + tableNameM + " WHERE BM = '2.1'  and  BINDID='" + bindId + "') - (SELECT EIGHT FROM " + tableNameM + " WHERE BM = '2.2'  and  BINDID='" + bindId + "') WHERE   BINDID='" + bindId + "' and BM in ('2.3')");
        DBSql.update("UPDATE " + tableNameM + "  SET NINE = (SELECT NINE FROM " + tableNameM + " WHERE BM = '2.1'  and  BINDID='" + bindId + "') - (SELECT NINE FROM " + tableNameM + " WHERE BM = '2.2'  and  BINDID='" + bindId + "') WHERE   BINDID='" + bindId + "' and BM in ('2.3')");
        DBSql.update("UPDATE " + tableNameM + "  SET TEN = (SELECT TEN FROM " + tableNameM + " WHERE BM = '2.1'  and  BINDID='" + bindId + "') - (SELECT TEN FROM " + tableNameM + " WHERE BM = '2.2'  and  BINDID='" + bindId + "') WHERE   BINDID='" + bindId + "' and BM in ('2.3')");
        DBSql.update("UPDATE " + tableNameM + "  SET ELEVEN = (SELECT ELEVEN FROM " + tableNameM + " WHERE BM = '2.1'  and  BINDID='" + bindId + "') - (SELECT ELEVEN FROM " + tableNameM + " WHERE BM = '2.2'  and  BINDID='" + bindId + "') WHERE   BINDID='" + bindId + "' and BM in ('2.3')");
        DBSql.update("UPDATE " + tableNameM + "  SET TWELVE = (SELECT TWELVE FROM " + tableNameM + " WHERE BM = '2.1'  and  BINDID='" + bindId + "') - (SELECT TWELVE FROM " + tableNameM + " WHERE BM = '2.2'  and  BINDID='" + bindId + "') WHERE   BINDID='" + bindId + "' and BM in ('2.3')");
        DBSql.update("update " + tableNameM + " set  HJ=ONE+TWO+THREE+FOUR+FIVE+SIX+SEVEN+EIGHT+NINE+TEN+ELEVEN+TWELVE  where  BINDID='" + bindId + "'");


        DBSql.update("UPDATE   " + tableNameM + "  SET ONE= (SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(ONE)   from   " + tableNameM + "  WHERE BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='" + bindId + "' AND BM='3.4'");
        DBSql.update("UPDATE   " + tableNameM + "  SET TWO= (SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(TWO)   from   " + tableNameM + "  WHERE BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='" + bindId + "' AND BM='3.4'");
        DBSql.update("UPDATE   " + tableNameM + "  SET THREE= (SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(THREE)   from   " + tableNameM + "  WHERE BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='" + bindId + "' AND BM='3.4'");
        DBSql.update("UPDATE   " + tableNameM + "  SET FOUR= (SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='" + bindId + "' AND BM='3.4'");
        DBSql.update("UPDATE   " + tableNameM + "  SET FIVE= (SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='" + bindId + "' AND BM='3.4'");
        DBSql.update("UPDATE   " + tableNameM + "  SET SIX= (SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(SIX)   from   " + tableNameM + "  WHERE BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='" + bindId + "' AND BM='3.4'");
        DBSql.update("UPDATE   " + tableNameM + "  SET SEVEN= (SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='" + bindId + "' AND BM='3.4'");
        DBSql.update("UPDATE   " + tableNameM + "  SET EIGHT= (SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='" + bindId + "' AND BM='3.4'");
        DBSql.update("UPDATE   " + tableNameM + "  SET NINE= (SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(NINE)   from   " + tableNameM + "  WHERE BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='" + bindId + "' AND BM='3.4'");
        DBSql.update("UPDATE   " + tableNameM + "  SET TEN= (SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(TEN)   from   " + tableNameM + "  WHERE BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='" + bindId + "' AND BM='3.4'");
        DBSql.update("UPDATE   " + tableNameM + "  SET ELEVEN= (SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='" + bindId + "' AND BM='3.4'");
        DBSql.update("UPDATE   " + tableNameM + "  SET TWELVE= (SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('2.2.1.3','2.2.6.6','2.2.5.3','2.2.6.3.3','2.2.6.3.4'))-(SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE BINDID='" + bindId + "' AND BM in ('2.2.1.3.4.3.8','2.1.6','4.2','4.3'))   where  BINDID='" + bindId + "' AND BM='3.4'");


        DBSql.update("UPDATE " + tableNameM + "  SET HJM = (SELECT HJM FROM " + tableNameM + " WHERE BM = '2.1'  and  BINDID='" + bindId + "') - (SELECT HJM FROM " + tableNameM + " WHERE BM = '2.2'  and  BINDID='" + bindId + "') WHERE   BINDID='" + bindId + "' and BM in ('2.3')");
        DBSql.update("UPDATE " + tableNameM + "  SET ONE = (SELECT ONE FROM " + tableNameM + " WHERE BM = '2.1'  and  BINDID='" + bindId + "') - (SELECT ONE FROM " + tableNameM + " WHERE BM = '2.2'  and  BINDID='" + bindId + "') WHERE   BINDID='" + bindId + "' and BM in ('2.3')");
        DBSql.update("UPDATE " + tableNameM + "  SET TWO = (SELECT TWO FROM " + tableNameM + " WHERE BM = '2.1'  and  BINDID='" + bindId + "') - (SELECT TWO FROM " + tableNameM + " WHERE BM = '2.2'  and  BINDID='" + bindId + "') WHERE   BINDID='" + bindId + "' and BM in ('2.3')");
        DBSql.update("UPDATE " + tableNameM + "  SET THREE = (SELECT THREE FROM " + tableNameM + " WHERE BM = '2.1'  and  BINDID='" + bindId + "') - (SELECT THREE FROM " + tableNameM + " WHERE BM = '2.2'  and  BINDID='" + bindId + "') WHERE   BINDID='" + bindId + "' and BM in ('2.3')");
        DBSql.update("UPDATE " + tableNameM + "  SET FOUR = (SELECT FOUR FROM " + tableNameM + " WHERE BM = '2.1'  and  BINDID='" + bindId + "') - (SELECT FOUR FROM " + tableNameM + " WHERE BM = '2.2'  and  BINDID='" + bindId + "') WHERE   BINDID='" + bindId + "' and BM in ('2.3')");
        DBSql.update("UPDATE " + tableNameM + "  SET FIVE = (SELECT FIVE FROM " + tableNameM + " WHERE BM = '2.1'  and  BINDID='" + bindId + "') - (SELECT FIVE FROM " + tableNameM + " WHERE BM = '2.2'  and  BINDID='" + bindId + "') WHERE   BINDID='" + bindId + "' and BM in ('2.3')");
        DBSql.update("UPDATE " + tableNameM + "  SET SIX = (SELECT SIX FROM " + tableNameM + " WHERE BM = '2.1'  and  BINDID='" + bindId + "') - (SELECT SIX FROM " + tableNameM + " WHERE BM = '2.2'  and  BINDID='" + bindId + "') WHERE   BINDID='" + bindId + "' and BM in ('2.3')");
        DBSql.update("UPDATE " + tableNameM + "  SET SEVEN = (SELECT SEVEN FROM " + tableNameM + " WHERE BM = '2.1'  and  BINDID='" + bindId + "') - (SELECT SEVEN FROM " + tableNameM + " WHERE BM = '2.2'  and  BINDID='" + bindId + "') WHERE   BINDID='" + bindId + "' and BM in ('2.3')");
        DBSql.update("UPDATE " + tableNameM + "  SET EIGHT = (SELECT EIGHT FROM " + tableNameM + " WHERE BM = '2.1'  and  BINDID='" + bindId + "') - (SELECT EIGHT FROM " + tableNameM + " WHERE BM = '2.2'  and  BINDID='" + bindId + "') WHERE   BINDID='" + bindId + "' and BM in ('2.3')");
        DBSql.update("UPDATE " + tableNameM + "  SET NINE = (SELECT NINE FROM " + tableNameM + " WHERE BM = '2.1'  and  BINDID='" + bindId + "') - (SELECT NINE FROM " + tableNameM + " WHERE BM = '2.2'  and  BINDID='" + bindId + "') WHERE   BINDID='" + bindId + "' and BM in ('2.3')");
        DBSql.update("UPDATE " + tableNameM + "  SET TEN = (SELECT TEN FROM " + tableNameM + " WHERE BM = '2.1'  and  BINDID='" + bindId + "') - (SELECT TEN FROM " + tableNameM + " WHERE BM = '2.2'  and  BINDID='" + bindId + "') WHERE   BINDID='" + bindId + "' and BM in ('2.3')");
        DBSql.update("UPDATE " + tableNameM + "  SET ELEVEN = (SELECT ELEVEN FROM " + tableNameM + " WHERE BM = '2.1'  and  BINDID='" + bindId + "') - (SELECT ELEVEN FROM " + tableNameM + " WHERE BM = '2.2'  and  BINDID='" + bindId + "') WHERE   BINDID='" + bindId + "' and BM in ('2.3')");
        DBSql.update("UPDATE " + tableNameM + "  SET TWELVE = (SELECT TWELVE FROM " + tableNameM + " WHERE BM = '2.1'  and  BINDID='" + bindId + "') - (SELECT TWELVE FROM " + tableNameM + " WHERE BM = '2.2'  and  BINDID='" + bindId + "') WHERE   BINDID='" + bindId + "' and BM in ('2.3')");


        DBSql.update("UPDATE   " + tableNameM + "  SET ONE= (SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(ONE)   from   " + tableNameM + "  WHERE BINDID='" + bindId + "' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='" + bindId + "' AND BM='3.10'");
        DBSql.update("UPDATE   " + tableNameM + "  SET TWO= (SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(TWO)   from   " + tableNameM + "  WHERE BINDID='" + bindId + "' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='" + bindId + "' AND BM='3.10'");
        DBSql.update("UPDATE   " + tableNameM + "  SET THREE= (SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(THREE)   from   " + tableNameM + "  WHERE BINDID='" + bindId + "' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='" + bindId + "' AND BM='3.10'");
        DBSql.update("UPDATE   " + tableNameM + "  SET FOUR= (SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE BINDID='" + bindId + "' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='" + bindId + "' AND BM='3.10'");
        DBSql.update("UPDATE   " + tableNameM + "  SET FIVE= (SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE BINDID='" + bindId + "' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='" + bindId + "' AND BM='3.10'");
        DBSql.update("UPDATE   " + tableNameM + "  SET SIX= (SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(SIX)   from   " + tableNameM + "  WHERE BINDID='" + bindId + "' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='" + bindId + "' AND BM='3.10'");
        DBSql.update("UPDATE   " + tableNameM + "  SET SEVEN= (SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE BINDID='" + bindId + "' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='" + bindId + "' AND BM='3.10'");
        DBSql.update("UPDATE   " + tableNameM + "  SET EIGHT= (SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE BINDID='" + bindId + "' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='" + bindId + "' AND BM='3.10'");
        DBSql.update("UPDATE   " + tableNameM + "  SET NINE= (SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(NINE)   from   " + tableNameM + "  WHERE BINDID='" + bindId + "' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='" + bindId + "' AND BM='3.10'");
        DBSql.update("UPDATE   " + tableNameM + "  SET TEN= (SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(TEN)   from   " + tableNameM + "  WHERE BINDID='" + bindId + "' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='" + bindId + "' AND BM='3.10'");
        DBSql.update("UPDATE   " + tableNameM + "  SET ELEVEN= (SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE BINDID='" + bindId + "' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='" + bindId + "' AND BM='3.10'");
        DBSql.update("UPDATE   " + tableNameM + "  SET TWELVE= (SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('3.1','3.5','3.7','3.8'))-(SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE BINDID='" + bindId + "' AND BM in ('3.2','3.3','3.4','3.6','3.9'))   where  BINDID='" + bindId + "' AND BM='3.10'");

        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM ='2.1.3'");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM ='2.1.3'");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM ='2.1.3'");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM ='2.1.3'");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM ='2.1.3'");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM ='2.1.3'");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM ='2.1.3'");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM ='2.1.3'");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM ='2.1.3'");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM ='2.1.3'");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM ='2.1.3'");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM ='2.1.3'");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM in ('3.11') ");

        //未来一个月
        ONE = DBSql.getString("SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM ='2.2.2'");
        //未来两个月
        TWO = DBSql.getString("SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM ='2.2.2'");
        //未来三个月
        THREE = DBSql.getString("SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM ='2.2.2'");
        //未来四个月
        FOUR = DBSql.getString("SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM ='2.2.2'");
        //未来五个月
        FIVE = DBSql.getString("SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM ='2.2.2'");
        //未来六个月
        SIX = DBSql.getString("SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM ='2.2.2'");
        //未来七个月
        SEVEN = DBSql.getString("SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM ='2.2.2'");
        //未来八个月
        EIGHT = DBSql.getString("SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM ='2.2.2'");
        //未来九个月
        NINE = DBSql.getString("SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM ='2.2.2'");
        //未来十个月
        TEN = DBSql.getString("SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM ='2.2.2'");
        //未来十一个月
        ELEVEN = DBSql.getString("SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM ='2.2.2'");
        //未来十二个月
        TWELVE = DBSql.getString("SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM ='2.2.2'");
        DBSql.update("update " + tableNameM + " set  ONE='" + ONE + "',TWO='" + TWO + "',THREE='" + THREE + "',FOUR='" + FOUR + "',FIVE='" + FIVE + "',SIX='" + SIX + "',SEVEN='" + SEVEN + "',EIGHT='" + EIGHT + "',NINE='" + NINE + "',TEN='" + TEN + "',ELEVEN='" + ELEVEN + "',TWELVE='" + TWELVE + "' where  BINDID='" + bindId + "' and BM in ('3.13') ");


        DBSql.update("UPDATE   " + tableNameM + "  SET ONE= (SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(ONE)   from   " + tableNameM + "  WHERE BINDID='" + bindId + "' AND BM in ('3.13','3.14'))   where  BINDID='" + bindId + "' AND BM='3.15'");
        DBSql.update("UPDATE   " + tableNameM + "  SET TWO= (SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(TWO)   from   " + tableNameM + "  WHERE BINDID='" + bindId + "' AND BM in ('3.13','3.14'))   where  BINDID='" + bindId + "' AND BM='3.15'");
        DBSql.update("UPDATE   " + tableNameM + "  SET THREE= (SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(THREE)   from   " + tableNameM + "  WHERE BINDID='" + bindId + "' AND BM in ('3.13','3.14'))   where  BINDID='" + bindId + "' AND BM='3.15'");
        DBSql.update("UPDATE   " + tableNameM + "  SET FOUR= (SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE BINDID='" + bindId + "' AND BM in ('3.13','3.14'))   where  BINDID='" + bindId + "' AND BM='3.15'");
        DBSql.update("UPDATE   " + tableNameM + "  SET FIVE= (SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE BINDID='" + bindId + "' AND BM in ('3.13','3.14'))   where  BINDID='" + bindId + "' AND BM='3.15'");
        DBSql.update("UPDATE   " + tableNameM + "  SET SIX= (SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(SIX)   from   " + tableNameM + "  WHERE BINDID='" + bindId + "' AND BM in ('3.13','3.14'))   where  BINDID='" + bindId + "' AND BM='3.15'");
        DBSql.update("UPDATE   " + tableNameM + "  SET SEVEN= (SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE BINDID='" + bindId + "' AND BM in ('3.13','3.14'))   where  BINDID='" + bindId + "' AND BM='3.15'");
        DBSql.update("UPDATE   " + tableNameM + "  SET EIGHT= (SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE BINDID='" + bindId + "' AND BM in ('3.13','3.14'))   where  BINDID='" + bindId + "' AND BM='3.15'");
        DBSql.update("UPDATE   " + tableNameM + "  SET NINE= (SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(NINE)   from   " + tableNameM + "  WHERE BINDID='" + bindId + "' AND BM in ('3.13','3.14'))   where  BINDID='" + bindId + "' AND BM='3.15'");
        DBSql.update("UPDATE   " + tableNameM + "  SET TEN= (SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(TEN)   from   " + tableNameM + "  WHERE BINDID='" + bindId + "' AND BM in ('3.13','3.14'))   where  BINDID='" + bindId + "' AND BM='3.15'");
        DBSql.update("UPDATE   " + tableNameM + "  SET ELEVEN= (SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE BINDID='" + bindId + "' AND BM in ('3.13','3.14'))   where  BINDID='" + bindId + "' AND BM='3.15'");
        DBSql.update("UPDATE   " + tableNameM + "  SET TWELVE= (SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('3.10','3.11','3.12'))-(SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE BINDID='" + bindId + "' AND BM in ('3.13','3.14'))   where  BINDID='" + bindId + "' AND BM='3.15'");

        DBSql.update("UPDATE   " + tableNameM + "  SET ONE= (SELECT SUM(ONE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('3.15','4.1'))-(SELECT SUM(ONE)   from   " + tableNameM + "  WHERE BINDID='" + bindId + "' AND BM in ('4.2','4.3'))   where  BINDID='" + bindId + "' AND BM='4.4'");
        DBSql.update("UPDATE   " + tableNameM + "  SET TWO= (SELECT SUM(TWO)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('3.15','4.1'))-(SELECT SUM(TWO)   from   " + tableNameM + "  WHERE BINDID='" + bindId + "' AND BM in ('4.2','4.3'))   where  BINDID='" + bindId + "' AND BM='4.4'");
        DBSql.update("UPDATE   " + tableNameM + "  SET THREE= (SELECT SUM(THREE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('3.15','4.1'))-(SELECT SUM(THREE)   from   " + tableNameM + "  WHERE BINDID='" + bindId + "' AND BM in ('4.2','4.3'))   where  BINDID='" + bindId + "' AND BM='4.4'");
        DBSql.update("UPDATE   " + tableNameM + "  SET FOUR= (SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('3.15','4.1'))-(SELECT SUM(FOUR)   from   " + tableNameM + "  WHERE BINDID='" + bindId + "' AND BM in ('4.2','4.3'))   where  BINDID='" + bindId + "' AND BM='4.4'");
        DBSql.update("UPDATE   " + tableNameM + "  SET FIVE= (SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('3.15','4.1'))-(SELECT SUM(FIVE)   from   " + tableNameM + "  WHERE BINDID='" + bindId + "' AND BM in ('4.2','4.3'))   where  BINDID='" + bindId + "' AND BM='4.4'");
        DBSql.update("UPDATE   " + tableNameM + "  SET SIX= (SELECT SUM(SIX)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('3.15','4.1'))-(SELECT SUM(SIX)   from   " + tableNameM + "  WHERE BINDID='" + bindId + "' AND BM in ('4.2','4.3'))   where  BINDID='" + bindId + "' AND BM='4.4'");
        DBSql.update("UPDATE   " + tableNameM + "  SET SEVEN= (SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('3.15','4.1'))-(SELECT SUM(SEVEN)   from   " + tableNameM + "  WHERE BINDID='" + bindId + "' AND BM in ('4.2','4.3'))   where  BINDID='" + bindId + "' AND BM='4.4'");
        DBSql.update("UPDATE   " + tableNameM + "  SET EIGHT= (SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('3.15','4.1'))-(SELECT SUM(EIGHT)   from   " + tableNameM + "  WHERE BINDID='" + bindId + "' AND BM in ('4.2','4.3'))   where  BINDID='" + bindId + "' AND BM='4.4'");
        DBSql.update("UPDATE   " + tableNameM + "  SET NINE= (SELECT SUM(NINE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('3.15','4.1'))-(SELECT SUM(NINE)   from   " + tableNameM + "  WHERE BINDID='" + bindId + "' AND BM in ('4.2','4.3'))   where  BINDID='" + bindId + "' AND BM='4.4'");
        DBSql.update("UPDATE   " + tableNameM + "  SET TEN= (SELECT SUM(TEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('3.15','4.1'))-(SELECT SUM(TEN)   from   " + tableNameM + "  WHERE BINDID='" + bindId + "' AND BM in ('4.2','4.3'))   where  BINDID='" + bindId + "' AND BM='4.4'");
        DBSql.update("UPDATE   " + tableNameM + "  SET ELEVEN= (SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('3.15','4.1'))-(SELECT SUM(ELEVEN)   from   " + tableNameM + "  WHERE BINDID='" + bindId + "' AND BM in ('4.2','4.3'))   where  BINDID='" + bindId + "' AND BM='4.4'");
        DBSql.update("UPDATE   " + tableNameM + "  SET TWELVE= (SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE  BINDID='" + bindId + "' AND BM in ('3.15','4.1'))-(SELECT SUM(TWELVE)   from   " + tableNameM + "  WHERE BINDID='" + bindId + "' AND BM in ('4.2','4.3'))   where  BINDID='" + bindId + "' AND BM='4.4'");


        DBSql.update("update " + tableNameM + " set  ONE='0',TWO='0',THREE='0',FOUR='0',FIVE='0',SIX='0',SEVEN='0',EIGHT='0',NINE='0',TEN='0',ELEVEN='0',TWELVE='0',HJ='0' where  BINDID='" + bindId + "' and BM in ('2','1','3','4') ");


        DBSql.update("update " + tableNameM + " set  HJ=ONE+TWO+THREE+FOUR+FIVE+SIX+SEVEN+EIGHT+NINE+TEN+ELEVEN+TWELVE  where  BINDID='" + bindId + "'");


//			        //未来一个月
//			         ONE=DBSql.getString("SELECT SUM(ONE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
//			        //未来两个月
//			         TWO=DBSql.getString("SELECT SUM(TWO)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
//			        //未来三个月
//			         THREE=DBSql.getString("SELECT SUM(THREE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
//			        //未来四个月
//			         FOUR=DBSql.getString("SELECT SUM(FOUR)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
//			        //未来五个月
//			         FIVE=DBSql.getString("SELECT SUM(FIVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
//			        //未来六个月
//			         SIX=DBSql.getString("SELECT SUM(SIX)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
//			        //未来七个月
//			         SEVEN=DBSql.getString("SELECT SUM(SEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
//			        //未来八个月
//			         EIGHT=DBSql.getString("SELECT SUM(EIGHT)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
//			        //未来九个月
//			         NINE=DBSql.getString("SELECT SUM(NINE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
//			        //未来十个月
//			         TEN=DBSql.getString("SELECT SUM(TEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
//			        //未来十一个月
//			         ELEVEN=DBSql.getString("SELECT SUM(ELEVEN)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
//			        //未来十二个月
//			         TWELVE=DBSql.getString("SELECT SUM(TWELVE)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.8')");
//			        DBSql.update("update "+tableNameM+" set  ONE='"+ONE+"',TWO='"+TWO+"',THREE='"+THREE+"',FOUR='"+FOUR+"',FIVE='"+FIVE+"',SIX='"+SIX+"',SEVEN='"+SEVEN+"',EIGHT='"+EIGHT+"',NINE='"+NINE+"',TEN='"+TEN+"',ELEVEN='"+ELEVEN+"',TWELVE='"+TWELVE+"' where  BINDID='"+bindId+"' and BM in ('2') ");
//


//
//		        DBSql.update("update "+tableNameM+" set  HJ=ONE+TWO+THREE+FOUR+FIVE+SIX+SEVEN+EIGHT+NINE+TEN+ELEVEN+TWELVE  where  BINDID='"+bindId+"'");
//			    String HJywjh =DBSql.getString("SELECT sum(HJ)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('1.1','1.2')");
//			    DBSql.update("update "+tableNameM+" set  HJ='"+HJywjh+"'  where  BINDID='"+bindId+"' AND BM ='1'");
//			    String HJzjjh =DBSql.getString("SELECT sum(HJ)   from   "+tableNameM+"  WHERE  BINDID='"+bindId+"' AND BM in ('2.1','2.2','2.3')");
//			    DBSql.update("update "+tableNameM+" set  HJ='"+HJzjjh+"'  where  BINDID='"+bindId+"' AND BM ='2'");
    }

}
