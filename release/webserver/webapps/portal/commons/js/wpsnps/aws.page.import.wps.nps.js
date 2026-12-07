var wps_open_platform_appid = '';
var wps_group_id = '';
var wps_paid_status = '';
var wps_trail_process = '';
var wps_group_role = '';
var wps_account_id = '';
var wps_group_num = '';
var wps_app_name = '';
var wps_src = '';
var wpsRequestParamsInitSuccess = false;
function initWpsNpsParams(callback) {
    try {
        if(typeof(top.window.dw2) !="undefined"){
            awsui.ajax.request({
                type: "POST",
                url: "./jd",
                data: {
                    sid: $("#sid").val(),
                    cmd: "CLIENT_BPM_FORM_WPS_NPS_PARAMS",
                    appId: $("#appId").val()
                },
                success: function (r) {
                    if (r.result == 'ok' && typeof (r.data) != 'undefined') {
                        try {
                            wps_open_platform_appid = r.data.wpsAppId;
                            wps_group_id = r.data.partnerId;
                            wps_paid_status = r.data.subject;
                            wps_trail_process = r.data.isRenew;
                            wps_group_role = r.data.isManager;
                            wps_account_id = r.data.openId;
                            wps_group_num = r.data.activateMembers;
                            wps_app_name = r.data.appWPSName;
                            top.window.wps.getLaunchOptions({
                                complete: (res) => {
                                    if (res.code === 0) {
                                        if(typeof(res.data.src) != "undefined" && res.data.src != ''){
                                            wps_src = res.data.src;
                                        }else {
                                            wps_src = res.data.scene;
                                        }
                                        wpsRequestParamsInitSuccess = true;
                                        callback();
                                    }
                                }
                            })
                        } catch (e) {
                        }
                    }
                }
            });
        }
    } catch (e) {
    }
}

/*
调用WPS埋点方法
eventName 动作名称
pageUrl 页面url
func 功能-菜单编号
element 元素名称,只有导入和导出动作使用。导入-import  导出export
num 数据量
module 功能模块
 */
function wpsNpsEvent(eventName, pageUrl, func, element, num, module,key2) {
    try {
        if (typeof(top.window.dw2) !="undefined" && wpsRequestParamsInitSuccess) {
            var params = {
                "_open_platform_appid": wps_open_platform_appid,
                "_group_id": wps_group_id,
                "_paid_status": wps_paid_status,
                "_trail_process": wps_trail_process,
                "_group_role": wps_group_role,
                "_account_id": wps_account_id,
                "_group_num": wps_group_num,
                "_app_name": wps_app_name,
                "src": wps_src,
                "page": "",
                "func": "",
                "element": "",
                "num": "",
                "module": "",
                "key1":"",
                "key2":"",
                "action":""
            };
            if (typeof (pageUrl) != 'undefined' && pageUrl != '') {
                params.page = pageUrl;
            } else {
                params.page = window.location.href;
            }
            if (typeof (func) != 'undefined' && func != '') {
                params.func = func;
            }
            if (typeof (element) != 'undefined' && element != '') {
                params.element = element;
            }
            if (typeof (num) != 'undefined' && num != '') {
                params.num = num;
            }
            if (typeof (module) != 'undefined' && module != '') {
                params.module = module;
            }
            if (typeof (key2) != 'undefined' && key2 != '') {
                params.key2 = key2;
            }
            if (typeof (eventName) != 'undefined' && eventName != '') {
                params.action = eventName;
            }
            if(top.window.isExperience){
                params.key1 = "test";
            }
            top.window.dw2.onEvent('yanhuang_moban', params);
        } else {
            initWpsNpsParams(function () {
                if (typeof(top.window.dw2) !="undefined" && wpsRequestParamsInitSuccess) {
                    var params = {
                        "_open_platform_appid": wps_open_platform_appid,
                        "_group_id": wps_group_id,
                        "_paid_status": wps_paid_status,
                        "_trail_process": wps_trail_process,
                        "_group_role": wps_group_role,
                        "_account_id": wps_account_id,
                        "_group_num": wps_group_num,
                        "_app_name": wps_app_name,
                        "src": wps_src,
                        "page": "",
                        "func": "",
                        "element": "",
                        "num": "",
                        "module": "",
                        "key1":"",
                        "key2":"",
                        "action":""
                    };
                    if (typeof (pageUrl) != 'undefined' && pageUrl != '') {
                        params.page = pageUrl;
                    } else {
                        params.page = window.location.href;
                    }
                    if (typeof (func) != 'undefined' && func != '') {
                        params.func = func;
                    }
                    if (typeof (element) != 'undefined' && element != '') {
                        params.element = element;
                    }
                    if (typeof (num) != 'undefined' && num != '') {
                        params.num = num;
                    }
                    if (typeof (module) != 'undefined' && module != '') {
                        params.module = module;
                    }
                    if (typeof (key2) != 'undefined' && key2 != '') {
                        params.key2 = key2;
                    }
                    if (typeof (eventName) != 'undefined' && eventName != '') {
                        params.action = eventName;
                    }
                    if(top.window.isExperience){
                        params.key1 = "test";
                    }
                    top.window.dw2.onEvent('yanhuang_moban', params);
                }
            });
        }
    } catch (e) {
    }
}