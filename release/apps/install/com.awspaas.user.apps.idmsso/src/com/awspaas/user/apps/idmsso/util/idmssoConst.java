package com.awspaas.user.apps.idmsso.util;

public class idmssoConst {
    /*生产环境地址*/
    public static final String IDM_CLIENT_ID = "K3k8sxau4E";
    public static final String IDM_CLIENT_SECRET = "cbd9932e-59e4-4819-94b0-b30a7eaba5a1";
    public static final String IDM_CWZT_TARGET_URL = "http://bpm.tjos.com:8088/portal/r/or?cmd=CLIENT_USER_HOME&oauthName=idm";
    public static final String IDM_LOA_TARGET_URL = "http://bpm.tjos.com:8088/portal/r/or?cmd=CLIENT_USER_HOME&oauthName=loa";
    //public static final String CWZT_DD_YM = "http://bpm.tjos.com:8088/portal/r/or?";
    public static final String CWZT_DD_YM = "http://bpm.tjos.com:8088/portal/r/w?";
    public static final String CWZT_OA_YM = "http://bpm.tjos.com:8088/portal/r/ov?";
    public static final String IDM_CODE_URL = "https://tjsso.tjos.com/profile/oauth2/authorize?client_id=";
    public static final String IDM_TOKEN_URL = "https://tjsso.tjos.com/profile/oauth2/accessToken?client_id=";
    public static final String IDM_UID_URL = "https://tjsso.tjos.com/profile/oauth2/profile?access_token=";
    public static final String OA_TODO_URL = "https://oa.tjos.com/api/sys-notify/sysNotifyTodoRestService/sendTodo";
    public static final String OA_DELETETODO_URL = "https://oa.tjos.com/api/sys-notify/sysNotifyTodoRestService/deleteTodo";
    public static final String OA_DONE_URL = "https://oa.tjos.com/api/sys-notify/sysNotifyTodoRestService/setTodoDone";
    /*测试环境地址*/
   // public static final String IDM_CLIENT_ID = "HN3XVRav2i";
   // public static final String IDM_CLIENT_SECRET = "bb7bbcf1-cb04-44be-9313-6d29c02aa9a0";
//    public static final String IDM_CWZT_TARGET_URL = "http://10.6.13.101:8088/portal/r/or?cmd=CLIENT_USER_HOME&oauthName=idm";
//    public static final String IDM_LOA_TARGET_URL = "http://10.6.13.101:8088/portal/r/or?cmd=CLIENT_USER_HOME&oauthName=loa";
//    public static final String CWZT_DD_YM = "http://10.6.13.101:8088/portal/r/or?";
//    public static final String CWZT_OA_YM = "http://10.6.13.101:8088/portal/r/ov?";
//    public static final String IDM_CODE_URL = "https://4a.tjos.com/profile/oauth2/authorize?client_id=";
//    public static final String IDM_TOKEN_URL = "https://4a.tjos.com/profile/oauth2/accessToken?client_id=";
//    public static final String IDM_UID_URL = "https://4a.tjos.com/profile/oauth2/profile?access_token=";
//    public static final String OA_TODO_URL = "https://testoa.tjos.com/api/sys-notify/sysNotifyTodoRestService/sendTodo";
//    public static final String OA_DELETETODO_URL = "https://testoa.tjos.com/api/sys-notify/sysNotifyTodoRestService/deleteTodo";
//    public static final String OA_DONE_URL = "https://testoa.tjos.com/api/sys-notify/sysNotifyTodoRestService/setTodoDone";
//
    public static final String BPM_TASK_SCOPEID = "00000000-0000-0000-0000-000000000000";
    /**
     * 连接超时时间（秒）。原值600秒会让流程事件线程/定时任务长时间阻塞，这里统一收敛为合理值，
     * 失败由调用方异步重试或记录日志，不再拖垮工作流事件线程。
     */
    public static final long CONNECT_TIME_OF_DURATION = 3;
    /**
     * 读/写超时时间（秒）
     */
    public static final long TIME_OF_DURATION = 10;
    /**
     * 单次请求整体超时时间（秒）
     */
    public static final long CALL_TIME_OF_DURATION = 15;
}
