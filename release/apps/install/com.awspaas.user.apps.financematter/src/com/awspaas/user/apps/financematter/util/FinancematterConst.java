package com.awspaas.user.apps.financematter.util;

public class FinancematterConst {
    public static final String SIGN_PATERNERKEY = "AeIbyDebWgBCKVlu"; // 加密串
    public static final String SIGN_TYPE = "HMAC-SHA256"; // 加密算法
    // 审批回调接口地址(测试:https://test-intermediate-attracted.datatojoy.com/api/projectRefundInfo/check)
    public static final String REFUNDINFO_CHECK_URL = "https://intermediate-attracted.datatojoy.com/api/projectRefundInfo/check";
    public static final String REFUND_XS_PROCESSDEFID = "obj_12a3a78faa33441c8dff6edfa9bbc906";
    public static final String REFUND_CP_PROCESSDEFID = "obj_9e1ff0199e164af495af04bbdd93b898";
    // 分贝通差旅申请单模版ID(生产:6465c786e3fe256763e63ef6、测试:646473906a75bf430ea453a9)
    public static final String FBT_TRIP_FORM_ID = "6465c786e3fe256763e63ef6";
    public static final String FBT_CARS_FORM_ID = "649eb11cbd3d164cc78ac48b";
    // 分贝通API接口地址(生产:https://openapi.fenbeitong.com/、测试:https://openapi-fat2.fenbeijinfu.com/)
    public static final String FBT_API_URL = "https://openapi.fenbeitong.com/";
    // 分贝通获取access-token用的公司id(生产:5e7c68cd93c6d65126dfdeee、测试:64647376fb56a175dfa3fab7)
    public static final String FBT_TJ_APP_ID = "5e7c68cd93c6d65126dfdeee";
    // 分贝通获取access-token用的唯一标识(生产:5eb8aae03ce30d6b5f9a166f、测试:64647387c7ca504bf6d96095)
    public static final String FBT_TJ_APP_KEY = "5eb8aae03ce30d6b5f9a166f";
    public static final String CLY_GB_ZGCD = "10000"; // 中国编码
    public static final long TIME_OF_DURATION = 600;
}
