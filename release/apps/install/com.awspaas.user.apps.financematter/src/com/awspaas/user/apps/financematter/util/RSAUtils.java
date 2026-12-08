package com.awspaas.user.apps.financematter.util;

import com.alibaba.fastjson.JSONObject;
import okhttp3.OkHttpClient;
import okhttp3.Request;
import okhttp3.RequestBody;
import okhttp3.Response;

import java.net.URLEncoder;
import java.nio.charset.Charset;
import java.security.KeyFactory;
import java.security.PrivateKey;
import java.security.PublicKey;
import java.security.Signature;
import java.security.spec.PKCS8EncodedKeySpec;
import java.security.spec.X509EncodedKeySpec;
import java.util.Collection;
import java.util.Collections;
import java.util.Date;
import java.util.concurrent.TimeUnit;

public class RSAUtils {
    /**
     * 加密算法RSA
     */
    public static final String KEY_ALGORITHM = "RSA";

    /**
     * 签名算法
     */
    public static final String SIGNATURE_ALGORITHM = "MD5withRSA";

    /**
     * 获取公钥的key
     */
    private static final String PUBLIC_KEY = "MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQCoXnjMsilPGFbH0dALC8DMD27clF02smBijfumitpXcirNF6JPgU6vj40MzNQJiM9gR4BAEzwker2LhHRJ1+SIVxiElHgLG+GE3btSsOwltqtjN7fQ+0qp078ttQkTr2DcdcrUW8vuHmuxAhFljQ4utOM/RRGD3ERgzLIUlI1A4QIDAQAB";

    /**
     * 获取私钥的key
     */
    private static final String PRIVATE_KEY = "MIICdQIBADANBgkqhkiG9w0BAQEFAASCAl8wggJbAgEAAoGBAKheeMyyKU8YVsfR0AsLwMwPbtyUXTayYGKN+6aK2ldyKs0Xok+BTq+PjQzM1AmIz2BHgEATPCR6vYuEdEnX5IhXGISUeAsb4YTdu1Kw7CW2q2M3t9D7SqnTvy21CROvYNx1ytRby+4ea7ECEWWNDi604z9FEYPcRGDMshSUjUDhAgMBAAECgYBKAn0HPal64zACVfAlat0s1fvdajovOOm1aMQdyRuBJOY7kQ//8s8rzOYroj3ykvjVUZjGka32Ox3mniqf6w7BRlVRPQwKYpz/LfcLdrLetDqzOkN2esSo3NhZ5fiEVJTftR7rh4bjd4eXuObwTzx+2HauMvwcdN9QFY09Op2KIQJBAPhB6q4h/YY04+Ye7tpCxt0eBu/TIoVU89MAp024yGWbKMZOeLRMFTjcYg+6IE1kehKM5iqssQNVkBsZR2OmL2cCQQCtnroneuIo6PgrhfvH47BB5t6MFN/0wkeVq3vTbBIDql1c48pJSCf24P+/GI6hlYhfCSeb1KfB3aNdhQNvXgh3AkBaXiQ/HsBaigYrTjdD2+rnsnZz9jcqsbHPrP05nXnVApXlGct2VfujpxVLBEWd5mVJO2DNR+9nd03tj1YdP/EhAkBSYcOg4h0YHltLg5rR4UcMLjkhLPKLl/gRm7n4uwndNWRxpCCjHxrfeSnBCiz7nRGFTrm9pm0nfzx6LphPqsXHAkAHHf0tTY1oOXBUtKXYFLeK1JYRM9DE0d5ptN2nzqv69qFjD8OOpwhmhlncOgIEBF6Hy0/KuxwEUyMssQQO+LZ1";

    /**
     * RSA最大加密明文大小
     */
    private static final int MAX_ENCRYPT_BLOCK = 117;

    /**
     * RSA最大解密密文大小
     */
    private static final int MAX_DECRYPT_BLOCK = 128;

    /**
     * 用私钥对信息生成数字签名
     *
     * @param data       已加密数据
     * @param privateKey 私钥(BASE64编码)
     * @return
     * @throws Exception
     */
    public static String sign(byte[] data, String privateKey) throws Exception {
        byte[] keyBytes = Base64.decode((privateKey));
        PKCS8EncodedKeySpec pkcs8KeySpec = new PKCS8EncodedKeySpec(keyBytes);
        KeyFactory keyFactory = KeyFactory.getInstance(KEY_ALGORITHM);
        PrivateKey privateK = keyFactory.generatePrivate(pkcs8KeySpec);
        Signature signature = Signature.getInstance(SIGNATURE_ALGORITHM);
        signature.initSign(privateK);
        signature.update(data);
        return Base64.encode(signature.sign());
    }

    /**
     * 校验数字签名
     *
     * @param data      已加密数据
     * @param publicKey 公钥(BASE64编码)
     * @param sign      数字签名
     * @return
     * @throws Exception
     */
    public static boolean verify(byte[] data, String publicKey, String sign)
            throws Exception {
        byte[] keyBytes = Base64.decode(publicKey);
        X509EncodedKeySpec keySpec = new X509EncodedKeySpec(keyBytes);
        KeyFactory keyFactory = KeyFactory.getInstance(KEY_ALGORITHM);
        PublicKey publicK = keyFactory.generatePublic(keySpec);
        Signature signature = Signature.getInstance(SIGNATURE_ALGORITHM);
        signature.initVerify(publicK);
        signature.update(data);
        return signature.verify(Base64.decode(sign));
    }
}
