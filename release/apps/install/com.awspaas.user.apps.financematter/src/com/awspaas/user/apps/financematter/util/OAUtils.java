package com.awspaas.user.apps.financematter.util;

import com.alibaba.fastjson.JSONObject;
import okhttp3.*;

import java.net.URLEncoder;
import java.nio.charset.Charset;
import java.util.Objects;
import java.util.concurrent.TimeUnit;

public class OAUtils {
    /**
     * 获取公钥的key
     */
    private static final String PUBLIC_KEY = "MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQCoXnjMsilPGFbH0dALC8DMD27clF02smBijfumitpXcirNF6JPgU6vj40MzNQJiM9gR4BAEzwker2LhHRJ1+SIVxiElHgLG+GE3btSsOwltqtjN7fQ+0qp078ttQkTr2DcdcrUW8vuHmuxAhFljQ4utOM/RRGD3ERgzLIUlI1A4QIDAQAB";
    private static final String DEV_PUBLIC_KEY = "MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQCPvqEm0CDeo+iBXKM1aahhVyoC1lQPaC1LkIbsF86oz9k9M50GVsrHccW5JP1y6Fkyh+J/lqEtLrOi2yM0XUFfl6qFg9qHMkff6UgeO6QSFbmEgf9tPrawds41W2U07xP9cnR+sEgDrz39EgHp/UKGxOBhPq+Q/LkwbxEzwFaPqQIDAQAB";

    /**
     * 获取私钥的key
     */
    private static final String PRIVATE_KEY = "MIICdQIBADANBgkqhkiG9w0BAQEFAASCAl8wggJbAgEAAoGBAKheeMyyKU8YVsfR0AsLwMwPbtyUXTayYGKN+6aK2ldyKs0Xok+BTq+PjQzM1AmIz2BHgEATPCR6vYuEdEnX5IhXGISUeAsb4YTdu1Kw7CW2q2M3t9D7SqnTvy21CROvYNx1ytRby+4ea7ECEWWNDi604z9FEYPcRGDMshSUjUDhAgMBAAECgYBKAn0HPal64zACVfAlat0s1fvdajovOOm1aMQdyRuBJOY7kQ//8s8rzOYroj3ykvjVUZjGka32Ox3mniqf6w7BRlVRPQwKYpz/LfcLdrLetDqzOkN2esSo3NhZ5fiEVJTftR7rh4bjd4eXuObwTzx+2HauMvwcdN9QFY09Op2KIQJBAPhB6q4h/YY04+Ye7tpCxt0eBu/TIoVU89MAp024yGWbKMZOeLRMFTjcYg+6IE1kehKM5iqssQNVkBsZR2OmL2cCQQCtnroneuIo6PgrhfvH47BB5t6MFN/0wkeVq3vTbBIDql1c48pJSCf24P+/GI6hlYhfCSeb1KfB3aNdhQNvXgh3AkBaXiQ/HsBaigYrTjdD2+rnsnZz9jcqsbHPrP05nXnVApXlGct2VfujpxVLBEWd5mVJO2DNR+9nd03tj1YdP/EhAkBSYcOg4h0YHltLg5rR4UcMLjkhLPKLl/gRm7n4uwndNWRxpCCjHxrfeSnBCiz7nRGFTrm9pm0nfzx6LphPqsXHAkAHHf0tTY1oOXBUtKXYFLeK1JYRM9DE0d5ptN2nzqv69qFjD8OOpwhmhlncOgIEBF6Hy0/KuxwEUyMssQQO+LZ1";
    ;
    private static final String DEV_PRIVATE_KEY = "MIICdgIBADANBgkqhkiG9w0BAQEFAASCAmAwggJcAgEAAoGBAI++oSbQIN6j6IFcozVpqGFXKgLWVA9oLUuQhuwXzqjP2T0znQZWysdxxbkk/XLoWTKH4n+WoS0us6LbIzRdQV+XqoWD2ocyR9/pSB47pBIVuYSB/20+trB2zjVbZTTvE/1ydH6wSAOvPf0SAen9QobE4GE+r5D8uTBvETPAVo+pAgMBAAECgYAhkIrCrGCwfCeDZWU6yKQnrpnBtdhFDLde6K2InXqFEpuQXefxnfyVm6xmsgt4dGa3lOE/l6WlDj2l7nOG+6uS0/tPBI4sXt3ju9f49mjoTjYn5cLfArh9Te8QswIS7S+P04kRb4esBXh5dCU2an6xkYjpOWrtA476uCR7nZsZHQJBAMoNlMRn5SbY8Qmu+GCz2ejKopD1Pu5kNUb6QuVFrOBK8e6EiutJfzi1Hwn37D3zkUw7iUZImdCXErFi7b1ftasCQQC2H6RiJfutNnJh79Kfkfl1HCYUQfVXrKpa1NK5y3QyRos4k3noRfkxnuI0BkSdeye4eQj65GyENdFn15j3y1P7AkBQNh4F7nzQ9DSUNIrT0PJD8RWiWEm4V72yxK0D2aosjHQIzUNc7pt7xqNg0LRPT78xtTzk0vOFFEROeUiJ8lHrAkAY5Bg2ZdSQ5tkZM4rIzk2WyOMXb7BVbD7YLTAjvn/CA0wxzk4iBbY6JunpjFXCZDuYhcpJaADAzQ4ysA+zBjITAkEArWmSwWBE3HbWM1l0rDoOPjkRXj1uUfCQ4Y0Y5lc8eYH1yfKJTc479a5j+QhYMuzJMx0FxTkK31ASjBw4Vkaujg==";
    private static final String ADDAPICODE = "a6e12efb578dfc8173d6473b4b3e971f";
    private static final String UPDATEAPICODE = "e30c5e5a53b7bf7bf3b97c4c73783d87";
    private static final String CANCELAPICODE = "0fae5d23880096678f7fe13a7f849828";
    private static final String DEVADDAPICODE = "4614195bdc8fcf02f42f2896e3a72c21";
    private static final String DEVUPDATEAPICODE = "7a4228aec44c05056060fe2ef4758f76";
    private static final String DEVCANCELAPICODE = "ec968cc32d628fae4d42462801f4279b";
    private static final String ENTCODE = "8a9962d9870cb9509f5056e492f2b32e";
    private static final String DEVENTCODE = "dbe1dabe8e98f140139578e1d245af6a";


    private static final String URL = "https://api.mokahr.com/api-platform/hcm/oapi/v2/absence/business/";
    private static final String ADDMETHOD = "thirdPartTripAdd";
    private static final String UPDATEMETHOD = "thirdPartTripUpdate";
    private static final String CANCELMETHOD = "thirdPartTripCancel";
    private static final String AUTHUSER = "8a9962d9870cb9509f5056e492f2b32e";

    private static String getUrl(String method) throws Exception {
        long millis = System.currentTimeMillis();
        String apiCode;
        switch (method) {
            case ADDMETHOD:
                apiCode = DEVADDAPICODE;
                break;
            case UPDATEMETHOD:
                apiCode = DEVUPDATEAPICODE;
                break;
            case CANCELMETHOD:
                apiCode = DEVCANCELAPICODE;
                break;
            default:
                apiCode = null;
                break;
        }
        if (apiCode == null) {
            return null;
        }
        String url = URL + method + "?";
        String urlParam = "apiCode=" + apiCode +
                "&entCode=" + DEVENTCODE +
                "&nonce=" + millis / 1000 +
                "&timestamp=" + millis;
        String sign = RSAUtils.sign(urlParam.getBytes(), DEV_PRIVATE_KEY);
        boolean status = RSAUtils.verify(urlParam.getBytes(), DEV_PUBLIC_KEY, sign);
        url = url + urlParam + "&sign=" + URLEncoder.encode(sign, "UTF-8");
        return status ? url : null;
    }

    public static Response postUtil(String method, JSONObject param) throws Exception {
        String url = getUrl(method);
        if (Objects.nonNull(url)) {
            MediaType mediaType = MediaType.parse("application/json");
            RequestBody rb = RequestBody.create(mediaType,param.toJSONString());
            Request request = new Request.Builder()
                    .url(url)
                    .addHeader("Content-Type", "application/json")
                    .post(rb)
                    .build();

            BasicAuthInterceptor basicAuthInterceptor = new BasicAuthInterceptor(AUTHUSER, "");
            OkHttpClient okHttpClient = new OkHttpClient.Builder()
                    .addInterceptor(basicAuthInterceptor)
                    .connectTimeout(30, TimeUnit.SECONDS)
                    .readTimeout(30, TimeUnit.SECONDS)
                    .build();
            return okHttpClient.newCall(request).execute();
        } else {
            return null;
        }
    }
}
