var time = 0;//自上次刷新后时间
var statisticalChart1;
var statisticalChart2;
var statisticalChart3;
var statisticalChart4;
var statisticalChart5;
$(document).ready(function () {
    //触发常用区域的resize
    resizeAlwaysUsed();
    //概览-	左边活跃人数
    getActiveUsers();
    //资源
    showResource();
    //高级账户
    showUsers();
    //最近运维
    recentOperation();
    //开发者新闻
    developerNews();
    //SLA告警
    selSLA();
    //概览-	右边图
    showGailan();
    var timeInterval = self.setInterval("intervalFun()", 1000 * 60);//1分钟判断一次
    $(window).resize(function () {
        resizeChart();
        resizeSla();
        resizeUser();
        resizeAlwaysUsed();
        resizeNews();
    });
    // 阻止Dialog和功能窗口的滚动事件冒泡
    $('#dialog_toolbar_action').mousewheel(function (e) {
        return false;
        // 阻止事件冒泡
    });
    //概览 右侧点击事件
    //服务质量监控
    if ($('.content-left-item-children', parent.window.document).find('div[tit="obj_71b829e1fe0e42fea7efa0ac207215a7"]').length > 0) {
        $('#statisticalChart4,#statisticalChart5').off('click').on('click', function () {
            $(this).attr('url', "./w?sid=" + $('#sid').val() + "&cmd=CONSOLE_SLA_HOME");
            window.parent.content.redirect('obj_71b829e1fe0e42fea7efa0ac207215a7', 'obj_fead799c3a0883bf7421de14471d4232', $(this));
        });
    }
    //实力运维
    if ($('.content-left-item-children', parent.window.document).find('div[ptit="instanceManage"]').length > 0) {
        $('#statisticalChart2,#statisticalChart3').off('click').on('click', function () {
            $(this).attr('url', "./w?sid=" + $('#sid').val() + "&cmd=CONSOLE_PRM_PORTAL_OPEN");
            window.parent.content.redirect('obj_021a2ecfd67a40cf8b52670906951812', 'instanceManage', $(this));
        });
    }
    $('#statisticalChart1').off('click').on('click', function () {
		$(this).attr('url', "./w?sid=" + $('#sid').val() + "&cmd=CONSOLE_ADMIN_AMC_APPLICATION_MANAGEMENT&currentPath=appManager");
        window.parent.content.redirect('obj_bcc9b728ffef41f1a12d81da2249493c', 'obj_bcc9b728ffef41f1a12d81da2249493c', $(this));
    });
    //常用点击事件
    var tits = ['obj_d6da5ecc355e460682e3d50f09eb8f47', 'obj_adb6dc511f7642bda0e71cc803ecf45b'];
    //业务建模
    if ($('.content-left-item-children', parent.window.document).find('div[tit="obj_adb6dc511f7642bda0e71cc803ecf45b"]').length > 0) {
        $('.item_div[tit="obj_adb6dc511f7642bda0e71cc803ecf45b"]').addClass('pointer');
        $('.item_div[tit="obj_adb6dc511f7642bda0e71cc803ecf45b"]').off('click').on('click', function () {
            $(this).attr('url', "./w?sid=" + $('#sid').val() + "&cmd=CONSOLE_M_BM_PORTAL&createNewModelByAppId=" + $(this).attr('param'));
            window.parent.content.redirect('obj_adb6dc511f7642bda0e71cc803ecf45b', 'bmportal', $(this));
        });
    }

 //新建应用
    if ($('.content-left-item-children', parent.window.document).find('div[tit="obj_bcc9b728ffef41f1a12d81da2249493c"]').length > 0) {
        $('.item_div[tit="obj_bcc9b728ffef41f1a12d81da2249493c"]').addClass('pointer');
        $('.item_div[tit="obj_bcc9b728ffef41f1a12d81da2249493c"]').off('click').on('click', function () {
			var currentPath = "appManager";
			$(this).attr('url', "./w?sid=" + $('#sid').val() + "&cmd=CONSOLE_ADMIN_AMC_APPLICATION_MANAGEMENT&currentPath="+currentPath+"&showCreateApp=true");
           // $(this).attr('url', "./w?sid=" + $('#sid').val() + "&cmd=CONSOLE_ADMIN_AMC_APPLICATION_DEVELOP&param={navIndex:" + $(this).attr('navIndex') + "}");
			if (window.parent.isYijingCloud && $(this).attr("op") == "createApp") {
                window.parent.showCreateAppDialogForYijing();
            }else{
                window.parent.content.redirect('obj_bcc9b728ffef41f1a12d81da2249493c', 'obj_bcc9b728ffef41f1a12d81da2249493c', $(this));
            }

        });
    }

    //分发应用
    if ($('.content-left-item-children', parent.window.document).find('div[tit="obj_d6da5ecc355e460682e3d50f09eb8f47"]').length > 0) {
        $('.item_div[tit="obj_d6da5ecc355e460682e3d50f09eb8f47"]').addClass('pointer');
        $('.item_div[tit="obj_d6da5ecc355e460682e3d50f09eb8f47"]').off('click').on('click', function () {
			var currentPath = "appDistribute";
			$(this).attr('url', "./w?sid=" + $('#sid').val() + "&cmd=CONSOLE_ADMIN_AMC_APPLICATION_MANAGEMENT&currentPath="+currentPath);
	
           // $(this).attr('url', "./w?sid=" + $('#sid').val() + "&cmd=CONSOLE_ADMIN_AMC_APPLICATION_DEVELOP&param={navIndex:" + $(this).attr('navIndex') + "}");
			if (window.parent.isYijingCloud && $(this).attr("op") == "createApp") {
                window.parent.showCreateAppDialogForYijing();
            }else{
                window.parent.content.redirect('obj_d6da5ecc355e460682e3d50f09eb8f47', 'obj_fead799c3a08827271c12fb481382947', $(this));
            }

        });
    }
    //定时器 配置
    if ($('.content-left-item-children', parent.window.document).find('div[tit="obj_a589651192ab4697af04be46b79412ff"]').length > 0) {
        $('.item_div[tit="obj_a589651192ab4697af04be46b79412ff"]').addClass('pointer');
        $('.item_div[tit="obj_a589651192ab4697af04be46b79412ff"]').off('click').on('click', function () {
            $(this).attr('url', "./w?sid=" + $('#sid').val() + "&cmd=CONSOLE_I_JOB_SCHEDULE_LIST&optType=mainPageEnter");
            window.parent.content.redirect('obj_a589651192ab4697af04be46b79412ff', 'job', $(this));
        });
    }
    //新建连接 配置
    if ($('.content-left-item-children', parent.window.document).find('div[tit="obj_a48df516fbff483e87b9271e746f2cba"]').length > 0) {
        $('.item_div[tit="obj_a48df516fbff483e87b9271e746f2cba"]').addClass('pointer');
        $('.item_div[tit="obj_a48df516fbff483e87b9271e746f2cba"]').off('click').on('click', function () {
            $(this).attr('url', "./w?sid=" + $('#sid').val() + "&cmd=CONSOLE_I_CC_MAIN&optType=mainPageEnter");
            window.parent.content.redirect('obj_a48df516fbff483e87b9271e746f2cba', 'cc', $(this));
        });
    }
    $(".item_div").hover(function () {
        $(this).stop(true, false).animate({
            marginLeft: '5px',
            marginRight: '5px',
            marginTop: '-5px'
        }, 'fast');
        $(this).addClass('hasshadow');
    }, function () {
        $(this).stop(true, false).animate({
            marginTop: '0px'
        }, 'fast');
        $(this).removeClass('hasshadow');
    });
    showStat();
});

function getActiveUsers() {
    if (!parent.$(".content-right-head-center span").first().hasClass("ac")) {
        return;
    }
    awsui.ajax.request({
        type: "POST",
        url: "./jd?sid=" + $('#sid').val() + "&cmd=CONSOLE_DASHBOARD_ACTIVEUSERS",
        dataType: "json",
        success: function (ro) {
            //活跃用户总数
            var totalOnline = ro.data.totalOnline;
            var pcDecimal = ro.data.pcDecimal;
            var tabletDecimal = ro.data.tabletDecimal;
            var mobileDecimal = ro.data.mobileDecimal;
            var pcPercent = ro.data.pcPercent;
            var tabletPercent = ro.data.tabletPercent;
            var mobilePercent = ro.data.mobilePercent;
            $("#totalOnline").html(totalOnline);
            var concurrent = ro.data.concurrent;
            if (concurrent != null) {
                $("#totalOnline").siblings("span:last").html(位活跃用户 + " & <span style='font-weight:bold;'>" + concurrent + "</span>" + AWS_MAIN_并发);
            }
            var width = document.all.mainD.offsetWidth;
            $("#pcD").css("width", width * pcDecimal);
            $("#tabletD").css("width", width * tabletDecimal);
            $("#mobileD").css("width", width * mobileDecimal);
            $("#pcD").attr("title", pcPercent);
            $("#tabletD").attr("title", tabletPercent);
            $("#mobileD").attr("title", mobilePercent);
        }
    });
}

function intervalFun() {
    time++;
    if (time == 5) {
        $("#labSpan").html("5" + 分钟之前有);
    }
    if (time == 10) {
        getActiveUsers();
        $("#labSpan").html(此时此刻有);
        time = 0;
    }
}

function selSLA() {
    awsui.ajax.request({
        type: "POST",
        url: "./jd?sid=" + $('#sid').val() + "&cmd=CONSOLE_DASHBOARD_SLA",
        dataType: "json",
        success: function (ro) {
            $("#SLA").html(ro.data.slaHtml);
            resizeSla();
        }
    });
}

function openDetail(id) {
    $("#S" + id).removeClass("noreadStyle");
    var url = "./w?sid=" + $("#sid").val() + "&cmd=CONSOLE_DASHBOARD_SLA_DETAIL&id=" + id;
    $("#dialog_toolbar_action").dialog({
        title: 详细说明,
        width: $(document).width() * 0.6,
        height: 560,
        model: true,
        onClose: function () {
            $("#dialog_toolbar_action_page_frame").attr("src", "../commons/wait.htm");
        }
    });
    $('#dialog_toolbar_action_page_frame').attr('src', url);
}

//高级账户
var size = 0, ysize = 0;
var lefthei = 140;
var ywh = 140;

function showUsers() {
    awsui.ajax.request({
        type: "POST",
        url: "./jd?sid=" + $('#sid').val() + "&cmd=CONSOLE_DASHBOARD_MAIN_GET_LEVEL_USER",
        ok: function (ro) {
            var arrayC = ro.data.consoleJson;
            $("#userCount").html("(" + arrayC.length + AWS_MAIN_人 + ")");
            size = arrayC.length;
            for (var i = 0; i < arrayC.length; i++) {
                var user = arrayC[i];
                $("#userUl").append("<li class='liStyle'><span class='awsui-user-profile' userid='" + user.uid + "'><span style='width:64px;white-space: nowrap;overflow: hidden;text-overflow: ellipsis;display:inline-block'>" + user.name + "</span></span></li>");
            }
            var arrayG = ro.data.groupJson;
            for (var i = 0; i < arrayG.length; i++) {
                var groupname = arrayG[i].name + " (" + arrayG[i].count + AWS_MAIN_人 + ")";
				$("#groupUl").append("<li style='min-height: 30px'>- " + groupname + "</li>");
            }
        },
        err: function () {
            alert('err');
        }
    });
}

//开发者新闻
function developerNews() {
    awsui.ajax.request({
        type: "POST",
        url: "./jd?sid=" + $('#sid').val() + "&cmd=CONSOLE_DASHBOARD_MAIN_DEVELOPER_NEWS",
        ok: function (ro) {
            var list = ro.data.list
            var panel = $('#newsContent ul');
            panel.empty();
            var len = list.length;
            if (len > 10) {
                len = 10;
            }
            for (var i = 0; i < len; i++) {
                var obj = list[i];
                var html = "";
                html = "<li><span class='yellowline'></span><span class='info'><a target='_blank' href='" + obj.link + "'>" + obj.title
                    + "</a></span><div class='time'><span>" + obj.par1 + "</span><span>" + obj.par2 + "</span></div></li>";
                panel.append(html);
            }
            //计算最近运维  高级账户 展示高度
            var gh = len * 51;
            lefthei = gh + 61;
            var leftAllH = lefthei + 351;
            if (leftAllH > ywh) {
                $('.div_blank').css('height', (leftAllH + 110) + 'px');
            } else {
                if (ywh <= 484) {
                    ywh = 630;
                }
                $('.div_blank').css('height', ywh + 'px');
            }
        },
        err: function (r) {
        }
    });
}

//最近运维
function recentOperation() {
    awsui.ajax.request({
        type: "POST",
        url: "./jd?sid=" + $('#sid').val() + "&cmd=CONSOLE_DASHBOARD_MAIN_RECENT_OPERATION",
        ok: function (ro) {
            var list = ro.data.list
            var operat = $('#operat');
            for (var m = 0; m < list.length; m++) {
                var mod = list[m];
                var id = mod.id;
                var appName = mod.appName;
                var appId = mod.appId ? mod.appId : "";
                var operate = mod.operate;
                var opeDate = mod.opeDate;
                var ophtm = "<section><span class='point-time point-color'></span><aside><div class='optimeRight' id='slaDiv'><span class='fontStyle opstyle' id='" + id + "'  ><span class='op_object_name' title='" + appName + "'>" + appName + "</span><span class='op_object'>" + appId + "</span></span><span class='operate'>" + operate + "</span><span class='timeStyle' title='" + opeDate.substring(0, opeDate.indexOf('#')) + "'>" + opeDate.substring(opeDate.indexOf('#') + 1) + "</span><div></aside></section>";
                operat.append(ophtm);
            }
            $(".opstyle").css("width", $(".optimeRight").width() - 160);
            ysize = list.length;
            ywh = ysize * 49 + 49;
            var leftAllH = lefthei + 351;
            if (leftAllH > ywh) {
                $('.div_blank').css('height', (leftAllH + 110) + 'px');
            } else {
                if (ywh <= 484) {
                    ywh = 630;
                }
                $('.div_blank').css('height', ywh + 'px');
            }
        },
        err: function (r) {
            alert('err');
        }
    });
}

//资源
function showResource() {
    var width = $("#processDIV").get(0).offsetWidth;
    if (activeDefSize >= maxDefSize) {
        $("#processD").css("width", width);
    } else {
        $("#processD").css("width", width * (parseFloat(activeDefSize / maxDefSize)));
    }
    // if(activeDefSize==0){
    $("#processDIV").attr("awsui-qtip", 上限是 + maxDefSize);
    // }else{
    // $("#processDIV").attr("awsui-qtip",上限是+maxDefSize);
    // }
    if (maxUser == -1) {
        $("#userSpan").css("display", "block");
        $("#regDIV").css("display", "none");
    } else {
        $("#userSpan").css("display", "none");
        $("#regDIV").css("display", "block");
        if (userSize >= maxUser) {
            $("#regD").css("width", width);
        } else {
            $("#regD").css("width", width * (parseFloat(userSize / maxUser)));
        }
        if (userSize == 0) {
            $("#regDIV").attr("awsui-qtip", 上限是 + maxUser);
        } else {
            $("#regD").attr("awsui-qtip", 上限是 + maxUser);
        }
    }
    var haveSize = parseInt(mobileSize) + parseInt(tabletSize);
    $("#moveD").html(haveSize);
    if (haveSize >= mdSize) {
        $("#moveD").css("width", width);
    } else {
        $("#moveD").css("width", width * (parseFloat(haveSize / mdSize)));
    }
    if (haveSize == 0) {
        $("#moveDIV").attr("awsui-qtip", 上限是 + mdSize);
    } else {
        $("#moveD").attr("awsui-qtip", 上限是 + mdSize);
    }
}

//概览
function showGailan() {
    // var options = getOption1(['#45b97c','#FF7800','#ADADAD','#EBEBEB']);
    // $("#statisticalChart1").chart(options,undefined,'white');
    // options = getOption2(['#45b97c','#FF7800','#ADADAD','#EBEBEB']);
    // $("#statisticalChart2").chart(options,undefined,'white');
    // options = getOption3(['#45b97c','#FF7800','#ADADAD','#EBEBEB']);
    // $("#statisticalChart3").chart(options,undefined,'white');
    // options = getOption4(['#45b97c','#FF7800','#EBEBEB']);
    // $("#statisticalChart4").chart(options,undefined,'white');
    // options = getOption5(['#45b97c','#d93a49','#FF7800','#EBEBEB']);
    // $("#statisticalChart5").chart(options,undefined,'white');
    //echarts3.0实现版本
    resizeChart();
    statisticalChart1 = echarts.init(document.getElementById('statisticalChart1'));
    statisticalChart1.setOption(getOption1(['#45b97c', '#FF7800', '#ADADAD', '#EBEBEB']));
    statisticalChart2 = echarts.init(document.getElementById('statisticalChart2'));
    statisticalChart2.setOption(getOption2([ '#45b97c', '#FF7800', '#ADADAD', '#EBEBEB' ], "loading..."));
    statisticalChart3 = echarts.init(document.getElementById('statisticalChart3'));
    statisticalChart3.setOption(getOption3([ '#45b97c', '#FF7800', '#ADADAD', '#EBEBEB' ], "loading..."));
    statisticalChart4 = echarts.init(document.getElementById('statisticalChart4'));
    statisticalChart4.setOption(getOption4(['#45b97c', '#FF7800', '#EBEBEB']));
    statisticalChart5 = echarts.init(document.getElementById('statisticalChart5'));
    statisticalChart5.setOption(getOption5(['#45b97c', '#d93a49', '#FF7800', '#EBEBEB']));
}

function showStat(){
    awsui.ajax.request({
        type: "GET",
        url: "./jd?sid=" + $('#sid').val() + "&cmd=CONSOLE_DASHBOARD_MAIN_INST_DATA",
        ok: function (r) {
        	totalProcess = r.data.totalProcess;
        	activeProcess = r.data.activeProcess;
        	finishedProcess = r.data.finishedProcess;
        	totalTask = r.data.totalTask;
        	activeTask = r.data.activeTask;
        	finishedTask = r.data.finishedTask;
        	
            statisticalChart2 = echarts.init(document.getElementById('statisticalChart2'));
            statisticalChart2.setOption(getOption2(['#45b97c', '#FF7800', '#ADADAD', '#EBEBEB']));
            statisticalChart3 = echarts.init(document.getElementById('statisticalChart3'));
            statisticalChart3.setOption(getOption3(['#45b97c', '#FF7800', '#ADADAD', '#EBEBEB']));
        }
    });
}

//显示环形图
function getOption1(color) {
    flag = true;
    var noAppsSize = 0;
    if (activeAppSize == 0 && suspendAppSize == 0 && offLineAppsSize == 0) {
        noAppsSize = 1;
        flag = false;
    }
    var options = {
        color: color,
        backgroundColor: 'rgba(0,0,0,0)',
        calculable: false,
        series: [{
            name: 运行状况,
            type: 'pie',
            radius: ['60%', '80%'],
            center: ['52.5%', '47.5%'],
            avoidLabelOverlap: false,
            label: {
                normal: {
                    show: false,
                    position: 'center',
                    formatter: "\n\n\n{b}:{c}" + AWS_MAIN_个
                },
                emphasis: {
                    show: true,
                    textStyle: {
                        fontSize: '11',
                        fontWeight: 'normal'
                    }
                }
            },
            data: [{
                value: activeAppSize,
                name: 启动
            }, {
                value: suspendAppSize,
                name: 停用
            }, {
                value: offLineAppsSize,
                name: 脱机
            }, {
                value: noAppsSize,
                name: '',
                label: {
                    normal: {
                        show: true,
                        position: 'center',
                        textStyle: {
                            color: '#000'
                        },
                        formatter: 应用 + "\n(" + totalApps + AWS_MAIN_个 + ")"
                    }
                }
            }]
        }], loadSuccess: chartLoaded1
    };
    return options;
}

//显示环形图
function getOption2(color, title) {
	title = title || 流程实例 + "\n(" + totalProcess + AWS_MAIN_个 + ")";
    flag = true;
    var noProcess = 0;
    if (isNaN(suspendProcess)) {
        suspendProcess = 0;
    }
    if (activeProcess == 0 && suspendProcess == 0 && finishedProcess == 0) {
        noProcess = 1;
        flag = false;
    }
    var options = {
        color: color,
        backgroundColor: 'rgba(0,0,0,0)',
        calculable: false,
        series: [{
            name: 运行状况,
            type: 'pie',
            radius: ['60%', '80%'],
            center: ['52.5%', '47.5%'],
            avoidLabelOverlap: false,
            label: {
                normal: {
                    show: false,
                    position: 'center',
                    formatter: "\n\n\n {b}:{c}" + AWS_MAIN_个
                },
                emphasis: {
                    show: true,
                    textStyle: {
                        fontSize: '11',
                        fontWeight: 'normal'
                    }
                }
            },
            data: [{
                value: activeProcess,
                name: 活动
            }, {
                value: suspendProcess,
                name: 挂起
            }, {
                value: finishedProcess,
                name: 结束
            }, {
                value: noProcess,
                name: '',
                label: {
                    normal: {
                        show: true,
                        position: 'center',
                        textStyle: {
                            color: '#000'
                        },
                        formatter: title
                    }
                }
            }]
        }], loadSuccess: chartLoaded2
    };
    return options;
}

//显示环形图
function getOption3(color, title) {
	title = title || 任务实例 + "\n(" + totalTask + AWS_MAIN_个 + ")";
    flag = true;
    var noTask = 0;
    if (isNaN(suspendTask)) {
        suspendTask = 0;
    }
    if (activeTask == 0 && suspendTask == 0 && finishedTask == 0) {
        noTask = 1;
        flag = false;
    }
    var options = {
        color: color,
        backgroundColor: 'rgba(0,0,0,0)',
        calculable: false,
        series: [{
            name: 运行状况,
            type: 'pie',
            radius: ['60%', '80%'],
            center: ['52.5%', '47.5%'],
            avoidLabelOverlap: false,
            label: {
                normal: {
                    show: false,
                    position: 'center',
                    formatter: "\n\n\n {b}:{c}" + AWS_MAIN_个
                },
                emphasis: {
                    show: true,
                    textStyle: {
                        fontSize: '11',
                        fontWeight: 'normal'
                    }
                }
            },
            data: [{
                value: activeTask,
                name: 活动
            }, {
                value: suspendTask,
                name: 挂起
            }, {
                value: finishedTask,
                name: 结束
            }, {
                value: noTask,
                name: '',
                label: {
                    normal: {
                        show: true,
                        position: 'center',
                        textStyle: {
                            color: '#000'
                        },
                        formatter: title
                    }
                }
            }]
        }], loadSuccess: chartLoaded3
    };
    return options;
}

//显示环形图
function getOption4(color) {
    flag = true;
    var noPool = 0;
    if (idlePool == 0 && activePool == 0) {
        noPool = 1;
        flag = false;
    }
    var options = {
        color: color,
        backgroundColor: 'rgba(0,0,0,0)',
        calculable: false,
        series: [{
            name: 运行状况,
            type: 'pie',
            radius: ['60%', '80%'],
            center: ['52.5%', '47.5%'],
            avoidLabelOverlap: false,
            label: {
                normal: {
                    show: false,
                    position: 'center',
                    formatter: "\n\n\n {b}:{c}" + AWS_MAIN_个
                },
                emphasis: {
                    show: true,
                    textStyle: {
                        fontSize: '11',
                        fontWeight: 'normal'
                    }
                }
            },
            labelLine: {
                normal: {
                    show: false
                }
            },
            data: [{
                value: idlePool,
                name: 闲置
            }, {
                value: activePool,
                name: 活动
            }, {
                value: noPool,
                name: '',
                label: {
                    normal: {
                        show: true,
                        position: 'center',
                        textStyle: {
                            color: '#000'
                        },
                        formatter: 数据库连接 + "\n" + 池 + "(" + totalPool + AWS_MAIN_个 + ")"
                    }
                }
            }]
        }], loadSuccess: chartLoaded4
    };
    return options;
}

//显示环形图
function getOption5(color) {
    flag = true;
    var noMem = 0;
    if (freeMemSize == 0 && usedMemSize == 0 && usedMemSize == otherMemSize) {
        noMem = 1;
        flag = false;
    }
    var options = {
        color: color,
        backgroundColor: 'rgba(0,0,0,0)',
        calculable: false,
        series: [
            {
                name: 运行状况,
                type: 'pie',
                radius: ['60%', '80%'],
                center: ['52.5%', '47.5%'],
                avoidLabelOverlap: false,
                label: {
                    normal: {
                        show: false,
                        position: 'center',
                        formatter: "\n\n\n {b}:{c}g"
                    },
                    emphasis: {
                        show: true,
                        textStyle: {
                            fontSize: '11',
                            fontWeight: 'normal'
                        }
                    }
                },
                labelLine: {
                    normal: {
                        show: false
                    }
                },
                data: [{
                    value: freeMemSize,
                    name: 剩余可用
                }, {
                    value: usedMemSize,
                    name: 'JVM' + 占用
                }, {
                    value: otherMemSize,
                    name: 其他占用
                }, {
                    value: noMem,
                    name: 内存,
                    label: {
                        normal: {
                            show: true,
                            position: 'center',
                            textStyle: {
                                color: '#000'
                            },
                            formatter: 内存 + "\n(" + totalMemSize + "g)"
                        }
                    }
                }]
            }
        ],
        loadSuccess: chartLoaded5
    };
    return options;
}

function chartLoaded1(chart) {
    statisticalChart1 = chart;
}

function chartLoaded2(chart) {
    statisticalChart2 = chart;
}

function chartLoaded3(chart) {
    statisticalChart3 = chart;
}

function chartLoaded4(chart) {
    statisticalChart4 = chart;
}

function chartLoaded5(chart) {
    statisticalChart5 = chart;
}

function resizeAlwaysUsed() {
    var itemW = $('.always_used_div table td').width();
    $('.always_used_div td').width(itemW);
    if ((itemW - 3) <= 102) {
        $('.item_div .op_name').width(itemW - 3);
    }
}

function resizeNews() {
    var wid = $('#newsContent').width();
    $('.info').css('max-width', (wid - 135) + 'px');
}

function resizeSla() {
    //告警
    var slaWidth = $(".timeRight").width() - 125;
    $(".fontStyle").css("width", slaWidth);
    //运维
    $(".opstyle").css("width", $(".optimeRight").width() - 160);
}

function resizeChart() {
    //告警宽度
    $("#slaD").width($("#resourceSla").width() - $("#resourceD").width() - 40);
    //最近操作宽度
    $("#optionD").width($("#serviceLasted").width() - $("#serverD").width() - 40);
    var tabWidth = $("#contentDiv").width() - $("#userCountInfo").width() - 80;
    $("#tableId").width(tabWidth);
    $(".statisticalChart").width((tabWidth - 10) / 5);
    $(".statisticalChart").height((tabWidth - 10) / 5);
    if (statisticalChart1 != null) {
        statisticalChart1.resize();
        statisticalChart2.resize();
        statisticalChart3.resize();
        statisticalChart4.resize();
        statisticalChart5.resize();
    }
    //服务与高级账户 分割线宽度
    $("#dividerD,#dividerC").width($("#serverD").width() + 22);
}

function resizeUser() {
    if (lefthei > ywh) {
        $('.div_blank').css('height', (lefthei + 110) + 'px');
    } else {
        $('.div_blank').css('height', ywh + 'px');
    }
}
