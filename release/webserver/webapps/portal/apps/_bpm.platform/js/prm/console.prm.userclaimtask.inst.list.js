$(document).ready(function () {
    if (isIOBD == "true") {
        $("#iobd").append(iobd);
    } else {
        $("#iobd").attr("disabled", true).addClass("disable");
        $("#iobd").prev().css("color", "#BDBDBD");
    }
    if (isIOC == "true") {
        $("#ioc").append(ioc);
    } else {
        $("#ioc").attr("disabled", true).addClass("disable");
        $("#ioc").prev().css("color", "#BDBDBD");
    }
    if (isIOR == "true") {
        $("#ior").append(ior);
    } else {
        $("#ior").attr("disabled", true).addClass("disable");
        $("#ior").prev().css("color", "#BDBDBD");
    }
    if (isIOS == "true") {
        $("#ios").append(ios);
    } else {
        $("#ios").attr("disabled", true).addClass("disable");
        $("#ios").prev().css("color", "#BDBDBD");
    }
    //标题模糊搜索
    $("#barTitle").buttonedit({
        // onLiveSearch:barSearch,
        onSuperior: function (e) {
            $("#searchDiv").show();
            $("#controlState").customSelect();
            $("#iobd").customSelect();
            $("#ioc").customSelect();
            $("#ior").customSelect();
            $("#ios").customSelect();
            //日历控件
            $("#navigationInterval").width($("#ios").width());
            $("input[name='owner']").address({
                filter: {
                    "addressSetting": {
                        "choiceType": "single",
                        "delimiter": " ",
                        "filterClass": "",
                        "isDisplayMap": false,
                        "isDisplayOtherMap": false,
                        "layerFrom": "",
                        "layerTo": "",
                        "leafType": "user",
						"range": "department|position|role|team",
                        "rootDetpId": ""
                    },
                    "addressType": "user",
                    "isAdvMode": true,
                    "sourceField": "UID",
                    "targetField": "owner"
                }
            });
        }
    });
    //绑定回车事件
    $('#claimInstSearchConTable input[type=text],select').bind('keyup', function (event) {
        if (event.keyCode == "13") {
            claimInstSearch();
        }
    });
    $('#barTitle').bind('keyup', function (event) {
        if (event.keyCode == "13") {
            barSearch();
        }
    });
    //初始化日历选择控件
    var options = {
        callbackfun: datePickerCallback,
        showLeft: 340,
        showTop: -27,
        emptyBtn: true,
        emptyBtnCallbackfun: emptyBtnCallbackfun,
        isShowToday: true
    };
    $("#datePicker").datepickerRange(options);
    //侵入组建式写法，默认初始清空
    $('#emptyButton').trigger('click');
    window.onload = function () {
        if (parent.$("#tab_no").val() == "true") {
            parent.$("#tab_no").val("false");
        } else {
            $("#treePath:first").html(parent.parent.getTreePath(parent.parent.treeObj.getSelectedNode()));
            if ("root" != parent.parent.treeObj.getSelectedNode().type) {//左侧树选中根节点时不默认加载
                claimInstSearch(null, parent.parent.treeObj.getSelectedNode().type, parent.parent.getParam1(parent.parent.treeObj.getSelectedNode()));
			} else {
				try {
					if (parent.parent.openType == 'process') {
						// var frameObj = $("iframe[name=" + parent.parent.window.name + "]", parent.parent.parent.window.document);
						claimInstSearch(null, "BMPD", parent.parent.processDefId);
					}
				} catch (e) {
				}
			}
        }
    };
    // 阻止Dialog和功能窗口的滚动事件冒泡
    $('#popbox').mousewheel(function (e) {
        e.stopPropagation();
        // 阻止事件冒泡
    });
    //初始化搜索框
    $("#searchDiv").hide();
    //点击自动选中流程实例ID
    $('#processInstId').off('focus').on('focus', function () {
        this.select();
    });
});
var globalTitleType = "";

function barSearch() {
    globalTitleType = "barTitle";
    $("#title").val($("#barTitle").val());
    claimInstSearch();
}

function search() {
    globalTitleType = "title";
    $("#searchDiv").hide();
    claimInstSearch();
    $("#barTitle").val($("#title").val());
}

function searchArea() {
    if ($("#claimInstSearchConTable").is(":hidden")) {
        $("#claimInstSearchConTable").slideDown("normal", function () {
            $('#content_container').height($('#content_container').height() - 116);
            $("#searchSpanCls").removeClass("icon-down-arrow1").addClass("icon-up-arrow1");
            $("#searchSpanTit").text(收起条件区);
            $('#claimInstListTable').fixedHeaderTable();
        });
    } else {
        $("#claimInstSearchConTable").slideUp("normal", function () {
            $('#content_container').height($('#content_container').height() + 116);
            $("#searchSpanCls").removeClass("icon-up-arrow1").addClass("icon-down-arrow1");
            $("#searchSpanTit").text(展开条件区);
            $('#claimInstListTable').fixedHeaderTable();
        });
    }
}

function datePickerCallback(start, end) {
    $('#dateInterval').val(start + '&' + end);
}

function emptyBtnCallbackfun() {
    $('#dateInterval').val('');
}

function openFlexAddressTree2(targetUser) {
    var metaDataMapUUID = "<range>ORG</range><selector>OPTION</selector><root></root><sourceField>ORGUSER.UID</sourceField><targetField>" + targetUser + "</targetField><leafType>USER</leafType><layer>|</layer><filterClass></filterClass><delimiter> </delimiter>";
    var mail_user = '';
    var url = encodeURI('./w?sid=' + frmMain.sid.value + '&cmd=CLIENT_UI_ADVANCEADDRESS_OPEN&groupstyle=0&mail_user=' + mail_user + '&metaDataMapUUID=' + metaDataMapUUID);
    window.open(url, '_blank', 'left=50,top=50,width=360,height=380,location=no,menubar=no,toolbar=no,status=no,directories=no,scrollbars=no,resizable=no');
    return false;
}

function InstListSearch(start) {
    claimInstSearch(start);
}

//全局条件，避免当重新填写条件后，没有点击搜索，直接点击翻页，出现数据错误
var conditionGlobal = new Array();
//全局requestType，param
var requestTypeGlobal = '', paramGlobal = '';
//当前页码
var pageNO = 1;
//页条数
var limit = 20;

//搜索无执行人任务实例
function claimInstSearch(start_p, requestType_p, param_p, isCondition) {
    var start = 1;
    //点击左侧树，重新初始化全局标志
    if (requestType_p != 'undefined' && requestType_p != null && requestType_p != '' && param_p != null) {
        requestTypeGlobal = requestType_p;
        paramGlobal = param_p;
        conditionGlobal = new Array();
        pageNO = 1;
        //$('#barTitle').val("");
    } else {
        //翻页
        if (start_p != null && start_p != '') {
            start = start_p;
            isCondition = true;
        } else {
            if (globalTitleType == 'barTitle') {
                conditionGlobal = new Array();
                var temCon = new Object();
                temCon["name"] = "title";
                temCon["value"] = $('#barTitle').val();
                conditionGlobal[0] = temCon;
            } else if (globalTitleType == 'title') {
                var condition = $('#claimInstSearchConTable input[type=text],select,input[id=dateInterval]').serializeArray();
                conditionGlobal = condition;
            }
        }
    }
    if (isCondition) {
        var condition = $('#claimInstSearchConTable input[type=text],select,input[id=dateInterval]').serializeArray();
        conditionGlobal = condition;
    }
    setTimeout("searchAjax(" + start + "," + start_p + ")", 10);
}

function searchAjax(start, start_p) {
	$("#tr1").hide();
    $.simpleAlert(正在查询 + '...', 'loading', 'no');
	var appid = parent.parent.appId;
    awsui.ajax.request({
        type: "POST",
		url: "./jd?sid=" + encodeURIComponent($('#sid').val()) + "&cmd=CONSOLE_PRM_MAIN_CLAIMINST_SEARCH_HTML&appId=" + appid,
        data: "limit=" + limit + "&condition=" + encodeURIComponent(JSON.stringify(conditionGlobal)) + "&start=" + start + "&requestType=" + requestTypeGlobal + "&param1=" + encodeURIComponent(paramGlobal),
        dataType: "json",
        success: function (ro) {
        	$.simpleAlert("close");
        	var isNoData = false;
        	if (ro.data.html == "") {
        		isNoData = true;
				$("#tr1").show();
				$("#titleDIV").text(nodata);
			}
            $('#claimInstListTable tbody').html(ro.data.html);
        	if (!isNoData) {
        		$('#claimInstListTable').fixedHeaderTable();
        	}
            if (sumData == "" || start_p == null || start_p == "") {
                sumData = parseInt($('#sumData').val());
                if (isNaN(sumData)) {
                    sumData = 0;
                }
                pagination.loadPagination(pageNO - 1);
            } else {
                sumData = parseInt($('#sumData').val());
            }
            initTip();
            //改变tab上的无人执行数字
            $('#claimCount', parent.document).html(sumData);
        }
    });
}

function claimInstOperate(claimInstId, operationFlag,isMultiple) {
    var otherData = '';
    if (operationFlag == 'claim') {
        if(isMultiple){
            if ($.trim($('#claimUserMultiple').val()) == '') {
                $.simpleAlert('[' + 认领人 + ']' + 不允许为空, "info", 2000);
                return;
            }
        }else {
            if ($.trim($('#claimUser').val()) == '') {
                $.simpleAlert('[' + 认领人 + ']' + 不允许为空, "info", 2000);
                return;
            }
        }
        otherData = isMultiple ? $.trim($('#claimUserMultiple').val()) : $.trim($('#claimUser').val());
    }
    //$.simpleAlert("正在执行操作...", "loading", "no",{model:true});
    awsui.ajax.request({
        type: "POST",
        url: "./jd?sid=" + encodeURIComponent($('#sid').val()) + "&cmd=CONSOLE_PRM_MAIN_CLAIMINST_OPERATION_SVAE",
        data: "claimInstId=" + claimInstId + "&operationFlag=" + operationFlag + "&otherData=" + encodeURIComponent(otherData),
        dataType: "json",
        success: function (ro) {
            //$.simpleAlert("close");
            if (operationFlag == 'claim') {
                if (ro.result == 'ok') {
                    $('#taskClaimDialog').dialog('close');
                    $.simpleAlert(分配成功, "ok", 2000, {
                        model: true,
                        callback: function () {
                            sumData = "";//防止删除后，数目不变
                            claimInstSearch((pageNO - 1) * limit + 1);
                        }
                    });
                } else {
                    $.simpleAlert(ro.msg, "error", 2000);
                }
            }
        }
    });
}

function openClaimWindow(taskInstId,isMultiple) {
    $("input[name='claimUser']").val("");
    $("input[name='claimUserMultiple']").val("");
    $("#awsui-address-claimUser").find(".awsui-item").remove();
    $("#awsui-address-claimUserMultiple").find(".awsui-item").remove();
    $("#taskClaimDialog").dialog({
        title: 分配任务,
        height: 184,
        buttons: [{
            text: 确定,
            cls: "blue",
            handler: function () {
                claimInstOperate(taskInstId, 'claim',isMultiple);
            }
        }, {
            text: 取消,
            handler: function () {
                $("#taskClaimDialog").dialog('close');
            }
        }]
    });
    $("input[name='claimUser']").address({
        filter: {
            "addressSetting": {
                "choiceType": "single",
                "delimiter": " ",
                "filterClass": "",
				"isDisplayMap": true,
                "isDisplayOtherMap": false,
                "layerFrom": "",
                "layerTo": "",
                "leafType": "user",
				"range": "department|position|role|team",
                "rootDetpId": ""
            },
            "addressType": "user",
            "isAdvMode": true,
            "sourceField": "UID",
            "targetField": "claimUser"
        }
    });

    $("input[name='claimUserMultiple']").address({
        filter: {
            "addressSetting": {
                "choiceType": "multiple",
                "delimiter": " ",
                "filterClass": "",
                "isDisplayMap": true,
                "isDisplayOtherMap": false,
                "layerFrom": "",
                "layerTo": "",
                "leafType": "user",
                "range": "department|position|role|team",
                "rootDetpId": ""
            },
            "addressType": "user",
            "isAdvMode": true,
            "sourceField": "UID",
            "targetField": "claimUserMultiple"
        }
    });

    if(isMultiple){
        $("#claimUserMultipleSapn").show();
        $("#claimUserSapn").hide();
    }else {
        $("#claimUserSapn").show();
        $("#claimUserMultipleSapn").hide();
    }
}

function initTip() {
    /*$("*[oldtitle]").on("mouseover", function() {
        var options = {
            text : $(this).attr('oldtitle')
        };
        $(this).tooltip(options);
    });
    $("*[oldtitle]").on("mouseout", function() {
        $(this).tooltip('close');
    });*/
    $("*[titletip]").on("click", function () {
        var target = $(this);
        $("#popbox").children(":first").html($(this).attr('titletip'));
        $("#popbox").popbox({
            target: target,
            width: 450,
            height: 300
        });
    });
    /*$("*[titletip]").on("mouseUp", function() {
        $("#popbox").popbox('close');
    });*/
}

//重置表单
function resetCondition() {
    document.frmMain.reset();
    $('#controlState').customSelect("");
    $("#iobd").customSelect("");
    $("#ioc").customSelect("");
    $("#ior").customSelect("");
    $("#ios").customSelect("");
    $('#navigationIntervalStart,#navigationIntervalEnd').text('');
    $('#dateInterval').val('');
    //侵入组建式写法，默认初始清空
    $('#emptyButton').trigger('click');
}

//打开流程跟踪图
function openTrack(form, processInstId, mycmd) {
    var url = "./w?sid=" + encodeURIComponent($('#sid').val()) + "&cmd=" + mycmd + "&processInstId=" + processInstId;
    $('#trackFrame').attr("src", url);
    $('#trackDialog').dialog({
        title: 流程跟踪
    });
}
