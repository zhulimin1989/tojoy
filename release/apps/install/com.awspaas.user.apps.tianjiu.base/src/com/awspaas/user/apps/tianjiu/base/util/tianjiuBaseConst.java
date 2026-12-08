package com.awspaas.user.apps.tianjiu.base.util;

public class tianjiuBaseConst {
    // 获取项目信息属性
    public static final String API_GET_PROJECT_URL = "https://bpm-console.tojoy.com/tojoy-form-engine/api/form/v1/app/3ae74d7a2c3da305929fc94c984e6f16/form/46d2c9da02394630931102c3839a31ba/get_data_list";
    public static final String API_POST_HTDATA_URL = "https://bpm-console.tojoy.com/tojoy-form-engine/api/form/v1/app/3ae74d7a2c3da305929fc94c984e6f16/form/aacdc72361be4bcd93ff6d6e58c8a084/create_data";
    public static final String API_POST_HTFILE_URL = "https://bpm-console.tojoy.com/tojoy-form-engine/api/form/v1/app/3ae74d7a2c3da305929fc94c984e6f16/form/aacdc72361be4bcd93ff6d6e58c8a084/upload_file";
    public static final String API_HEADER_TJ_APIKEY = "36f89ff7b715b43ce23245fb97af192e";
    /* 生产环境 */
    public static final String BPM_TASK_SCOPEID = "00000000-0000-0000-0000-000000000000";
    public static final String PAYMENT_ACTIVITYDEFID = "obj_c97da6bf678000019bd01f401f421c9d"; // 银企直连节点定义ID
    public static final String ROLE_EMPLOYEE = "03debcc2-ec3a-44bf-a733-6863ad29c5f5"; // 员工角色
    public static final String COMPANYID_TOJOY = "11656ab2-5901-4772-b198-216c3cd59d98"; // 天九共享控股集团有限公司ID
    public static final String COMPANYNO_TOJOY = "0001A810000000000H9Q"; // 天九共享控股集团有限公司NO
    public static final String BPM_DW_FORM_URL = "&cmd=CLIENT_DW_FORM_OPENPAGE&bindid=";
    public static final String HTTZ_DW_FORM_URL = "&processDefId=obj_9768f435498b4c9a908c3e4949af5ead&taskInstId=0";
    public static final String REFUND_DW_FORM_URL = "&processDefId=84f65478-5f33-48d6-9645-6d20a7cb59bf&taskInstId=0";
    public static final long TIME_OF_DURATION = 600;

    public static final String OARDSAPIID = "7a1cfda2-b611-4e67-bbf3-786e395c335d";  // 生产环境
    public static final String WEBSERVER = "http://bpm.tjos.com:8088/portal/r";  // 生产环境
    public static final String BPM_SSO_URL = "http://bpm.tjos.com:8088/portal/r/w?sid="; // 生成环境
    public static final String TOKEN_URL = "http://www.tjoS.com/seeyon/rest/token/Integration01/Tj654321";
    public static final String TODO_URL = "http://www.tjoS.com/seeyon/rest/kkTianjiu/addBacklog?token=";
    public static final String DONE_URL = "http://www.tjoS.com/seeyon/rest/kkTianjiu/updateBacklog?token=";
    public static final String OA_TODO_URL = "https://oa.tjos.com/api/sys-notify/sysNotifyTodoRestService/sendTodo?accountID=oa&accountPassword=oatodo";
//    public static final String NCC_DKKH_URL = "http://10.123.1.11:8080/service/SyncAbstractServlet";
//    public static final String NCC_SYNC_PMISS_URL = "http://10.123.1.11:8080/service/SyncPmisServlet";

    public static final String NCC_DKKH_URL = "http://10.90.0.5:8080/service/SyncAbstractServlet";//阿里云NCC
    public static final String NCC_SYNC_PMISS_URL = "http://10.90.0.5:8080/service/SyncPmisServlet";//阿里云NCC

    /* 测试环境 */
//    public static final String OARDSAPIID = "3e184210-5990-4fba-bd41-b21493c36a82";  // 测试环境
//    public static final String WEBSERVER = "http://bpmzt-test.tjos.com:8088/portal/r";
//    public static final String BPM_SSO_URL = "http://bpmzt-test.tjos.com:8088/portal/r/w?sid=";
//    public static final String TOKEN_URL = "http://tjtest.tjos.com/seeyon/rest/token/Integration01/Tj654321";
//    public static final String TODO_URL = "http://tjtest.tjos.com/seeyon/rest/kkTianjiu/addBacklog?token=";
//    public static final String DONE_URL = "http://tjtest.tjos.com/seeyon/rest/kkTianjiu/updateBacklog?token=";
//    public static final String OA_TODO_URL = "https://testoa.tjos.com/api/sys-notify/sysNotifyTodoRestService/sendTodo?accountID=oa&accountPassword=oatodo";
//    public static final String NCC_DKKH_URL = "http://10.6.8.135:8081/service/SyncAbstractServlet";
//    public static final String NCC_SYNC_PMISS_URL = "http://10.6.8.135:8081/service/SyncPmisServlet";

    // 福利数据导入审核人
    public static final String FL_CS_FSHANGSHI = "sungeye"; // 非上市初审
    public static final String FL_ZS_FSHANGSHI = "songxiujie"; // 非上市终审
    public static final String FL_CS_SHANGSHI = "wenxiaojing"; // 上市初审
    public static final String FL_ZS_SHANGSHI = "shangchunna"; // 上市终审
    // 分贝通API接口地址(生产:https://openapi.fenbeitong.com/、测试:https://openapi-fat2.fenbeijinfu.com/)
    public static final String FBT_API_URL = "https://openapi.fenbeitong.com/";
    // 分贝通获取access-token用的公司id(生产:5e7c68cd93c6d65126dfdeee、测试:64647376fb56a175dfa3fab7)
    public static final String FBT_TJ_APP_ID = "5e7c68cd93c6d65126dfdeee";
    // 分贝通获取access-token用的唯一标识(生产:5eb8aae03ce30d6b5f9a166f、测试:64647387c7ca504bf6d96095)
    public static final String FBT_TJ_APP_KEY = "5eb8aae03ce30d6b5f9a166f";
    // 专岗匹配的用途关键字
    public static final String ZG_FOR_YT_GJZ = "理财,汇兑,团建,离职,党建,会场,会议,车辆,捐赠,备用金,保证金,手续费,过路过桥,支付互助购商城销售采购成本,支付云商会员赠品采购成本,支付互助购自营采购成本,支付康老板销售采购成本,支付红顶鹿服装定制采购成本,支付康小虎商品采购成本,支付康养活动体检费,数字化费用";
}
