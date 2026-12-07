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
	//定位唯独图片位置
	$("#innerTableNoData").css("width", window.innerWidth + "px");
    //标题模糊搜索
    $("#barTitle").buttonedit({
        // onLiveSearch: barSearch,
        onSuperior: function (e) {
            $('#searchDiv').show();
            $("#controlState").customSelect();
            $("#iobd").customSelect();
            $("#ioc").customSelect();
            $("#ior").customSelect();
            $("#ios").customSelect();
            //日历控件
			$("#navigationInterval").width($("#ios").width() - 12);
			$("#processInstId").width($("#ios").width() - 12);
			$("#title").width($("#ios").width() - 12);
			$("#businessKey").width($("#ios").width() - 12);
			$("#archives_Tip").width($("#ios").width());
            $("input[name='createUser']").address({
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
                    "targetField": "createUser"
                }
            });
			$("#createUser").parent().width($("#ios").width() - 5);
			$("#navigationInterval").width($("#ios").width());
        }
    });

    //绑定回车事件
    $('#processInstSearchConTable input[type=text],select').bind('keyup', function (event) {
        if (event.keyCode == "13") {
            search();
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
        showLeft: 175,
        showTop: -27,
        emptyBtn: true,
        emptyBtnCallbackfun: emptyBtnCallbackfun,
        isShowToday: true
    };
    $("#datePicker").datepickerRange(options);
	var options = {
        editable: false,
        width : $("#title").outerWidth() - 5,
        multiple: false,
        data: archivelist
    };
    $("#archives").combobox(options);
    //$("#archives").width();
    //侵入组建式写法，默认初始清空
    $('#emptyButton').trigger('click');
    window.onload = function () {
        if (parent.$("#tab_process").val() == "true") {
            parent.$("#tab_process").val("false");
        } else {
            var treeNodeType = parent.parent.treeObj.getSelectedNode().type;
            var treePath = parent.parent.getTreePath(parent.parent.treeObj.getSelectedNode());
            if (parent.parent.isProcessListShowDW === false && ("root" == treeNodeType || "BMApp" == treeNodeType || "BMCategory" == treeNodeType)) {
                treePath += '（' + 不显示DW + '）';
            }
            $("#treePath:first").html(treePath);
            if ("root" != parent.parent.treeObj.getSelectedNode().type) {//左侧树选中根节点时不默认加载
                processInstSearch(null, parent.parent.treeObj.getSelectedNode().type, parent.parent.getParam1(parent.parent.treeObj.getSelectedNode()));
			} else {
				try {
                    processInstSearch(null, "BMPD", parent.parent.processDefId);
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
    //点击自动选中流程实例ID、业务系统主键
    $('#processInstId,#businessKey').off('focus').on('focus', function () {
        this.select();
    });
    isCancelProcessSettingSB = $("#isCancelProcessSettingSB").switchButton({
        showtextflag: true, //显示文字
        ontext: 生效, //开显示文字
        offtext: 失效, //关显示文字
        swwidth: 70, //宽度
        swheight: 24//高度
    });
	$("#opBtns").css("min-width", "305px");
});
var isCancelProcessSettingSB;//重置流程-是否应用流程撤销配置
var globalTitleType = "";

function barSearch() {
    globalTitleType = "barTitle";
    $("#title").val($("#barTitle").val());
    processInstSearch();
}

function search() {
    globalTitleType = "title";
    $("#searchDiv").hide();
    processInstSearch();
    $("#barTitle").val($("#title").val());
}

function datePickerCallback(start, end) {
    $('#dateInterval').val(start + '&' + end);
}

function emptyBtnCallbackfun() {
    $('#dateInterval').val('');
}

function InstListSearch(start) {
    processInstSearch(start);
}

//全局条件，避免当重新填写条件后，没有点击搜索，直接点击翻页，出现数据错误
var conditionGlobal = new Array();
//全局requestType，param
var requestTypeGlobal = '', paramGlobal = '';
//当前页码
var pageNO = 1;
//页条数
var limit = 20;

//搜索流程实例
function processInstSearch(start_p, requestType_p, param_p, isCondition) {
    var start = 1;//alert(start_p+"="+requestType_p+"="+param_p+"="+isCondition);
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
                var condition = $('#processInstSearchConTable input[type=text],select,input[id=dateInterval]').serializeArray();
                conditionGlobal = condition;
            }
        }
    }
    if (isCondition) {
        var condition = $('#processInstSearchConTable input[type=text],select,input[id=dateInterval]').serializeArray();
        conditionGlobal = condition;
    }
    setTimeout("searchAjax(" + start + "," + start_p + ")", 10);
}

function initChkAll() {
	$("#checkboxAll").on("ifChanged", function () {
		if ($(this).prop("checked")) {
			$("input.procchk").prop("checked", true);
			$("input.procchk").check("update");
			showBtnFun();
		} else {
			$("#batchRemove,#batchCancel,#batchSuspend,#batchResume,#batchTerminate").hide();
			$("input.procchk").prop("checked", false);
			$("input.procchk").check("update");
		}
	});
}

function showBtnFun() {
	if ($("input.procchk:checked").length <= 1) {
		$("#batchRemove,#batchCancel,#batchSuspend,#batchResume,#batchTerminate").hide();
	} else {
		var deleteShow = true, cancelShow = true, suspendShow = true, resumeShow = true, terminateShow = true;
		$("input.procchk:checked").each(function () {
			var opera = $(this).parents('tr').find(".operate");
			if (opera.find('.operation[opType=delete]').length == 0) {
				deleteShow = false;
			}
			if (opera.find('.operation[opType=cancel]').length == 0) {
				cancelShow = false;
			}
			if (opera.find('.operation[opType=suspend]').length == 0) {
				suspendShow = false;
			}
			if (opera.find('.operation[opType=resume]').length == 0) {
				resumeShow = false;
			}
			if (opera.find('.operation[opType=terminate]').length == 0) {
				terminateShow = false;
			}
		});
		if (deleteShow) {
			$("#batchRemove").show();
		} else {
			$("#batchRemove").hide();
		}
		if (cancelShow) {
			$("#batchCancel").show();
		} else {
			$("#batchCancel").hide();
		}
		if (suspendShow) {
			$("#batchSuspend").show();
		} else {
			$("#batchSuspend").hide();
		}
		if (resumeShow) {
			$("#batchResume").show();
		} else {
			$("#batchResume").hide();
		}
		if (terminateShow) {
			$("#batchTerminate").show();
		} else {
			$("#batchTerminate").hide();
		}
	}
}

function openSizeBarFun() {
	$("a.operation[sidebar]").off('click').on('click', function () {
		var url = $(this).attr("url");
		if (url) {
			window.top.$.openSidebar({
				url: url,
				title: "",
				width: "80%",
				isMode: false,
				iframeId: $(this).attr("instId"),
				onClose: function () {
				}
			});
		}
	});
}

function searchAjax(start, start_p) {
	$("#tr1").hide();
    $.simpleAlert(正在查询 + '...', 'loading', 'no');
	$("#batchRemove,#batchCancel,#batchSuspend,#batchResume,#batchTerminate").hide();
	var appid = parent.parent.appId;
    awsui.ajax.request({
        type: "POST",
		url: "./jd?sid=" + encodeURIComponent($('#sid').val()) + "&cmd=CONSOLE_PRM_MAIN_PROCESSINST_SEARCH_HTML&appId=" + appid,
        data: "limit=" + limit + "&condition=" + encodeURIComponent(JSON.stringify(conditionGlobal)) + "&start=" + start + "&requestType=" + requestTypeGlobal + "&param1=" + encodeURIComponent(paramGlobal),
        dataType: "json",
        success: function (ro) {
        	$.simpleAlert("close");
        	var isNoData = false;
        	if (ro.data.html == "") {
        		isNoData = true;
				$("#tr1").show();
				$("#titleDIV").text(nodata);
				$("#innerTableNoData").css("width", window.innerWidth + "px");
			}
            $('#processInstListTable tbody').html(ro.data.html);
			openSizeBarFun();
			$("input.procchk").check();
			var isReadOnlyAppAuth = ro.data.isReadOnlyAppAuth;
			if (isReadOnlyAppAuth != undefined && isReadOnlyAppAuth) {
				$("#taskOrProcessOp").hide();
			}
			setTimeout(function (args) {
				$("th.pchk").html('').append("<input class=\"awsui-checkbox\" id=\"checkboxAll\" value=\"\" type=\"checkbox\"/>");
				$("input#checkboxAll").check();
				initChkAll();
				if (isReadOnlyAppAuth != undefined && isReadOnlyAppAuth) {
					$("input[type=checkbox]").attr("disabled", 'disabled').addClass("disable");
					$("input[type=checkbox]").parent().addClass("disable");
				}
			}, 10);
			$("input.procchk").on("ifChanged", function () {
				showBtnFun();
				if ($("input.procchk:checked").length == $("input.procchk").length) {
					$("#checkboxAll").prop("checked", true);
					$("#checkboxAll").check("update");
				}
			});
			$("input.procchk").on("ifUnchecked", function () {
				$("#checkboxAll").prop("checked", false);
				$("#checkboxAll").check("update");
			});
			if (!isNoData) {
				$('#processInstListTable').fixedHeaderTable();
			}
			initTip();
			if (sumData == "" || start_p == null || start_p == "") {
				sumData = parseInt($('#sumData').val());
				if (isNaN(sumData)) {
					sumData = 0;
				}
				pagination.loadPagination(pageNO - 1);
			} else {
				sumData = parseInt($('#sumData').val());
			}
			//bindWWOpenData
			if (window.isYijingWechat) {
				var querySelector = document.querySelectorAll('ww-open-data');
				try {
					if (self.frameElement && self.frameElement.tagName == "IFRAME") {
						top.window.WWOpenData.bindAll(querySelector);
					} else {
						window.WWOpenData.bindAll(querySelector);
					}
				} catch (e) {
					console.log("WWOpenData.bind不存在");
				}
			}
		}
    });
}

//批量流程实例操作
function batchProcessInstOp(operationFlag) {
	var processInstIds = "";
	$("input.procchk:checked").each(function () {
		processInstIds += $(this).val() + ",";
	});
	if (processInstIds.length > 0) {
		processInstIds = processInstIds.substring(0, processInstIds.length - 1);
	}
	processInstOperate(processInstIds, operationFlag);
}

//流程实例相关操作
function processInstOperate(processInstId, operationFlag, ext1) {
    var otherData = '';
    if (operationFlag == 'delete') {
        awsui.MessageBox.confirm(提示,  确认删除该流程实例吗, function () {
            doProcessInstOperate(processInstId, operationFlag, otherData);
        }, function () {
        });
    } else if (operationFlag == 'take') {
        awsui.MessageBox.confirm(提示, 确认补发该流程实例吗, function () {
        	var str = "<select id='selSEQ' class='awsui-select' style='opacity:1;margin-left:6px;'>";
        	$.each(ext1, function(index, obj){
	        		str += "<option value='" + obj.id + "'>" + obj.text + "</option>";
        	});
        	str += "</select>";
        	$.confirm({
        		title : 提示,
				width : 360,
        		content : 补发分支 + str,
        		onConfirm:function(){
        			 doProcessInstOperate(processInstId, operationFlag, $("#selSEQ").val());
        		},
        		onClose:function(){}
        	});
        }, function () {
        });
    } else if (operationFlag == 'suspend') {
        awsui.MessageBox.confirm(提示, 确认挂起该流程实例吗, function () {
            doProcessInstOperate(processInstId, operationFlag, otherData);
        }, function () {
        });
    } else if (operationFlag == 'resume') {
        awsui.MessageBox.confirm(提示, 确认恢复该流程实例吗, function () {
            doProcessInstOperate(processInstId, operationFlag, otherData);
        }, function () {
        });
    } else if (operationFlag == 'terminate') {
        awsui.MessageBox.confirm(提示, 确认终止该流程实例吗, function () {
            doProcessInstOperate(processInstId, operationFlag, otherData);
        }, function () {
        });
    } else if (operationFlag == 'cancel') {
        awsui.MessageBox.confirm(提示, 确认取消该流程实例吗, function () {
            doProcessInstOperate(processInstId, operationFlag, otherData);
        }, function () {
        });
    } else if (operationFlag == 'restart') {
        if ($.trim($('#processResetReason').val()) == '') {
            $.simpleAlert("[" + 重置原因 + "]" + 不允许为空, "info", 2000);
            return;
        }
        var otherDataJO = {processResetReason: $('#processResetReason').val(), isCancelProcessSetting: $('#isCancelProcessSettingSB')[0].checked};
        doProcessInstOperate(processInstId, operationFlag, JSON.stringify(otherDataJO));
    } else if (operationFlag == 'reactive') {
        if ($('#activitySelect option:selected').attr('type') == 'userTask' && $.trim($('#targetUser').val()) == '') {
            $.simpleAlert('[' + 执行人 + ']' + 不允许为空, "info", 2000);
            return;
        }
        if ($.trim($('#reactiveReason').val()) == '') {
            $.simpleAlert('[' + 复活原因 + ']' + 不允许为空, "info", 2000);
            return;
        }
        var option = $('#activitySelect option:selected');
		otherData = {};
		otherData.activitySelect = $('#activitySelect').val();
		otherData.targetUser = (option.attr('type') == 'userTask' ? $('#targetUser').val() : "");
		// otherData.compensationClazz = $('#compensationClazz').val();
		otherData.isClearHistory = $('#isClearHistory:checked').length == 1 ? "true" : "false";
		otherData.reactiveReason = $('#reactiveReason').val();
		doProcessInstOperate(processInstId, operationFlag, JSON.stringify(otherData));
    }
}

function doProcessInstOperate(processInstId, operationFlag, otherData) {
	$.simpleAlert(正在执行操作 + "...", "loading", "no", {model: true});
    awsui.ajax.request({
        type: "POST",
        url: "./jd?sid=" + $('#sid').val() + "&cmd=CONSOLE_PRM_MAIN_PROCESSINST_OPERATION_SAVE",
        data: "processInstId=" + processInstId + "&operationFlag=" + operationFlag + "&otherData=" + encodeURIComponent(otherData),
        dataType: "json",
        success: function (ro) {
			$.simpleAlert("close");
			$("#batchRemove,#batchCancel,#batchSuspend,#batchResume,#batchTerminate").hide();
            if (awsui.ajax.ok(ro)) {
                if (operationFlag == 'delete') {
                    sumData = "";//防止删除后，数目不变
                    $.simpleAlert(删除成功, "ok", {
                        callback: function () {
							processInstSearch(1);
                        }
                    });
                } else if (operationFlag == 'suspend') {
                    $.simpleAlert(挂起成功, "ok", {
                        callback: function () {
                            processInstSearch((pageNO - 1) * limit + 1);
                        }
                    });
                } else if (operationFlag == 'resume') {
                    $.simpleAlert(恢复成功, "ok", {
                        callback: function () {
                            processInstSearch((pageNO - 1) * limit + 1);
                        }
                    });
                } else if (operationFlag == 'terminate') {
                    $.simpleAlert(终止成功, "ok", {
                        callback: function () {
                            processInstSearch((pageNO - 1) * limit + 1);
                        }
                    });
                } else if (operationFlag == 'cancel') {
                    $.simpleAlert(取消成功, "ok", {
                        callback: function () {
                            processInstSearch((pageNO - 1) * limit + 1);
                        }
                    });
                } else if (operationFlag == 'restart') {
                    $.simpleAlert(重置成功, "ok", {
                        callback: function () {
                            processInstSearch((pageNO - 1) * limit + 1);
                        }
                    });
                    $('#processResetDialog').dialog('close');
                } else if (operationFlag == 'reactive') {
                    $.simpleAlert(复活成功, "ok", {
                        callback: function () {
                            processInstSearch((pageNO - 1) * limit + 1);
                        }
                    });
                    $('#processReactiveDialog').dialog('close');
                }
            } else {
				if (operationFlag == 'delete') {
					sumData = "";//防止删除后，数目不变
				}
                processInstSearch((pageNO - 1) * limit + 1);
                if (operationFlag == 'reactive') {
                    $('#processReactiveDialog').dialog('close');
                } else if (operationFlag == 'restart') {
                    $('#processResetDialog').dialog('close');
                }
            }
			if (operationFlag == 'take') {
				awsui.ajax.alert(ro, false);
			}
        }
    });
}

//打开重置窗口
function openResetWindow(processInstId) {
    $('#processResetReason').val('');
    isCancelProcessSettingSB.changeStatus(true);
    $("#processResetDialog").dialog({
        title: 重置流程,
        height: 210,
        buttons: [{
            text: 确定,
            cls: "blue",
            handler: function () {
                processInstOperate(processInstId, 'restart');
            }
        }, {
            text: 取消,
            handler: function () {
                $("#processResetDialog").dialog('close');
            }
        }]
    });
}

//打开复活窗口
function openReactiveWindow(processInstId) {
    $.simpleAlert(正在打开复活窗口 + "...", "loading", "no", {
        model: true
    });
    awsui.ajax.request({
        type: "POST",
        url: "./jd?sid=" + encodeURIComponent($('#sid').val()) + "&cmd=CONSOLE_PRM_MAIN_PROCESSINST_REACTIVE_DATA_HTML",
        data: "processInstId=" + processInstId,
        dataType: "json",
        success: function (ro) {
            $.simpleAlert("close");
            $("#processReactiveDialog").dialog({
                title: 复活流程,
                height: 320,
                buttons: [{
                    text: 确定,
                    cls: "blue",
                    handler: function () {
                        processInstOperate(processInstId, 'reactive');
                    }
                }, {
                    text: 取消,
                    handler: function () {
                        $("#processReactiveDialog").dialog('close');
                    }
                }]
            });
            $('#processReactiveTable').html(ro.data.html);
			$("#activitySelect").select2({minimumResultsForSearch: -1, width: "100%"});
            $("#isClearHistory").check();
            //$('#activitySelect').trigger('onchange');
            $("input[name='targetUser']").address({
                filter: {
                    "addressSetting": {
                        "choiceType": "single",
                        "delimiter": " ",
                        "filterClass": "",
						"isDisplayMap": true,
						"isMapFormat": true,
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
                    "targetField": "targetUser",
                }
            });
            activitySelectChange();
        }
    });
}

//复活流程-----检查补偿实现类
function checkCompensationClazz() {
    var className = $.trim($('#compensationClazz').val());
    if (className == '') {
        return;
    }
    awsui.ajax.request({
        alert: false,
        type: "POST",
        url: "./w?sid=" + encodeURIComponent($('#sid').val()) + "&cmd=CONSOLE_PRM_MAIN_PROCESSINST_REACTIVE_COMPENSATIONCLAZZ_QUERY",
        data: "className=" + className,
        dataType: "json",
        success: function (ro) {
            $('#compensationClazzSpan').html(ro.msg);
        }
    });
}

//复活流程------节点切换
function activitySelectChange() {
    var option = $('#activitySelect option:selected');
    if (option.attr('type') != 'userTask') {
        $('#targetUser').parent().parent().parent().parent().hide();
    } else {
        $('#targetUser').parent().parent().parent().parent().show();
    }
}

//打开子流程窗口
function openSubProcessWindow(processInstId) {
    var url = "./w?sid=" + encodeURIComponent($('#sid').val()) + "&cmd=CONSOLE_PRM_MAIN_SUBPROCESSINST_DATA_HTML&processInstId=" + processInstId;
    $('#subProcessFrame').attr("src", url);
    $('#subProcessDialog').dialog({
        height: $(window).height() - 100
    });
}

//打开流程图片窗口
function openProcessBigImg(processDefId, appId) {
    var params = {
        appId: appId,
        sid: $("#sid").val(),
        cmd: "CONSOLE_M_PROCESS_DESIGNER_PNG_URL_QUERY",
        processDefId: processDefId,
        versionId: ""
    };
    awsui.ajax.request({
        url: "./w",
        data: params,
        success: function (data) {
            var width, height;
            if ($(document).width() < 1100) {
                width = 650;
            } else {
                width = $(window).width() * 0.8;
            }
            width = width > 1000 ? 1000 : width;
            $("#processBigImgDialog").dialog({
                title: 流程图,
                width: width
            });
            $("#bigimg").attr("src", data + "&r=" + Math.random());
        }
    });
}

//打开流程跟踪图
function openTrack(form, processInstId, mycmd) {
    var url = "./w?sid=" + encodeURIComponent($('#sid').val()) + "&cmd=" + mycmd + "&processInstId=" + processInstId + "&sourceApp=prm";
    $('#trackFrame').attr("src", url);
    $('#trackDialog').dialog({
        title: 流程跟踪
    });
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
            height: 260
        });
        $(".processInstId").off("click").on("click", function () {
        });
    });
    /*$("*[titletip]").on("mouseUp", function() {
     $("#popbox").popbox('close');
     });*/
}
