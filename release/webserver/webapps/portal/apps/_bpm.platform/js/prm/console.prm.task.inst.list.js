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
	$("#innerTableNoData").css("width", window.innerWidth + "px");
	$("#activityType").append("<option value=\"userTask\">" + 人工任务 + "(userTask)</option>");
	$("#activityType").append("<option value=\"serviceTask\">" + 服务任务 + "(serviceTask)</option>");
	$("#activityType").append("<option value=\"manualTask\">" + 手工任务 + "(manualTask)</option>");
	$("#activityType").append("<option value=\"scriptTask\">" + 脚本任务 + "(scriptTask)</option>");
	$("#activityType").append("<option value=\"businessRuleTask\">" + 业务规则任务 + "(businessRuleTask)</option>");
	$("#activityType").append("<option value=\"sendTask\">" + 发送任务 + "(sendTask)</option>");
	$("#activityType").append("<option value=\"receiveTask\">" + 接受任务 + "(receiveTask)</option>");
	$("#activityType").append("<option value=\"callActivity\">" + 调用子流程 + "(callActivity)</option>");
	$("#activityType").append("<option value=\"catchEvent\">" + 捕获中间事件 + "(catchEvent)</option>");
	$("#activityType").append("<option value=\"throwEvent\">" + 抛出中间事件 + "(throwEvent)</option>");
	$("#activityType").append("<option value=\"endEvent\">" + 结束事件 + "(endEvent)</option>");
	//标题模糊搜索
	$("#barTitle").buttonedit({
		// onLiveSearch: barSearch,
		onSuperior: function (e) {
			$("#searchDiv").show();
			$("#claimType").customSelect();
			$("#activityType").customSelect();
			$("#iobd").customSelect();
			$("#ioc").customSelect();
			$("#ior").customSelect();
			$("#ios").customSelect();
			$("#taskState").customSelect();
			$("#controlState").customSelect();
			//日历控件
			$("#navigationInterval").width($("#ios").width());
			$("input[name='owner']").address({
				filter: {
					"addressSetting": {
						"allUser" : true,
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
			$("input[name='target']").address({
				filter: {
					"addressSetting": {
						"allUser" : true,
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
					"targetField": "target"
				}
			});
		}
	});
	//$("#claimUser").buttonedit({
	//  onClick : function(){
	//     openmailtree(document.frmMain, 'claimUser');
	//}
	//});
	//绑定回车事件
	$('#taskInstSearchConTable input[type=text],select').bind('keyup', function (event) {
		if (event.keyCode == "13") {
			taskInstSearch();
		}
	});
	$('#barTitle').bind('keyup', function (event) {
		if (event.keyCode == "13") {
			barSearch();
		}
	})
	//初始化日历选择控件
	var options = {
		callbackfun: datePickerCallback,
		showLeft: 340,
		showTop: -27,
		emptyBtn: true,
		emptyBtnCallbackfun: emptyBtnCallbackfun,
		isShowToday: true
	}
	$("#datePicker").datepickerRange(options);
	var options = {
		editable: false,
		width: $("#title").outerWidth() - 5,
		multiple: false,
		data: archivelist
	};
	$("#archives").combobox(options);
	//侵入组建式写法，默认初始清空
	$('#emptyButton').trigger('click');
	window.onload = function () {
		if (parent.$("#tab_task").val() == "true") {
			parent.$("#tab_task").val("false");
		} else {
			$("#treePath:first").html(parent.parent.getTreePath(parent.parent.treeObj.getSelectedNode()));
			if ("root" != parent.parent.treeObj.getSelectedNode().type) {//左侧树选中根节点时不默认加载
				taskInstSearch(null, parent.parent.treeObj.getSelectedNode().type, parent.parent.getParam1(parent.parent.treeObj.getSelectedNode()));
			} else {
				try {
					if (parent.parent.openType == 'process') {
						// var frameObj = $("iframe[name=" + parent.parent.window.name + "]", parent.parent.parent.window.document);
						taskInstSearch(null, "BMPD", parent.parent.processDefId);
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
	$("input[name='targetcontrol']").on("ifChanged", function () {
		if ($("#addtarget").prop("checked")) {
			$(".add").show();
			$(".delete").hide();
			// $("#targetaddresstr").show();
			// $("#targetcheckboxtr").hide();
			$(".add_advice").show();
		} else {
			$(".add").hide();
			$(".delete").show();
			// $("#targetaddresstr").hide();
			// $("#targetcheckboxtr").show();
			$(".add_advice").hide();
		}
	});
	$("#opBtns").css("min-width", "305px");
});
var globalTitleType = "";

function barSearch() {
	globalTitleType = "barTitle";
	$("#title").val($("#barTitle").val());
	taskInstSearch();
}

function search() {
	globalTitleType = "title";
	$("#searchDiv").hide();
	taskInstSearch();
	$("#barTitle").val($("#title").val());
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
	taskInstSearch(start);
}

//全局条件，避免当重新填写条件后，没有点击搜索，直接点击翻页，出现数据错误
var conditionGlobal = new Array();
//全局requestType，param
var requestTypeGlobal = '', paramGlobal = '';
//当前页码
var pageNO = 1;
//页条数
var limit = 20;

//搜索任务实例
function taskInstSearch(start_p, requestType_p, param_p, isCondition) {//alert(requestType_p+"-"+param_p);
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
				var condition = $('#taskInstSearchConTable input[type=text],select,input[id=dateInterval]').serializeArray();
				conditionGlobal = condition;
			}
		}
	}
	if (isCondition) {
		var condition = $('#taskInstSearchConTable input[type=text],select,input[id=dateInterval]').serializeArray();
		conditionGlobal = condition;
	}else {
		pageNO = 1;
	}
	//start_p = 1;
	setTimeout("searchAjax(" + start + "," + start_p + ")", 10);
}

function initChkAll() {
	$("#checkboxAll").on("ifChanged", function () {
		if ($(this).prop("checked")) {
			$("input.taskchk").prop("checked", true);
			$("input.taskchk").check("update");
			showBtnFun();
		} else {
			$("#batchRemove,#batchCancel,#batchSuspend,#batchResume,#batchTerminate").hide();
			$("input.taskchk").prop("checked", false);
			$("input.taskchk").check("update");
		}
	});
}

function showBtnFun() {
	if ($("input.taskchk:checked").length <= 1) {
		$("#batchRemove,#batchSuspend,#batchResume,#batchTerminate").hide();
	} else {
		var deleteShow = true, cancelShow = true, suspendShow = true, resumeShow = true, terminateShow = true;
		$("input.taskchk:checked").each(function () {
			var opera = $(this).parents('tr').find(".operate");
			if (opera.find('.operation[opType=delete]').length == 0) {
				deleteShow = false;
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
	$("#batchRemove,#batchSuspend,#batchResume,#batchTerminate").hide();
	$.simpleAlert(正在查询 + '...', 'loading', 'no');
	var appid = parent.parent.appId;
	awsui.ajax.request({
		type: "POST",
		url: "./jd?sid=" + encodeURIComponent($('#sid').val()) + "&cmd=CONSOLE_PRM_MAIN_TASKINST_SEARCH_HTML&appId=" + appid,
		data: "limit=" + limit + "&condition=" + encodeURIComponent(JSON.stringify(conditionGlobal)) + "&start=" + start + "&requestType=" + requestTypeGlobal + "&param1=" + encodeURIComponent(paramGlobal),
		dataType: "json",
		success: function (ro) {
			$.simpleAlert("close");
			var isNoData = false;
        	if (ro.data.html == "") {
				$("#innerTableNoData").css("width", window.innerWidth + "px");
        		isNoData = true;
				$("#tr1").show();
				$("#titleDIV").text(nodata);
			}
			$('#taskInstListTable tbody').html(ro.data.html);
			openSizeBarFun();
			var isReadOnlyAppAuth = ro.data.isReadOnlyAppAuth;
			if (isReadOnlyAppAuth != undefined && isReadOnlyAppAuth) {
				$("#taskOrProcessOp").hide();
			}
			$("input.taskchk").check();
			setTimeout(function (args) {
				$("th.tdchk").html('').append("<input id=\"checkboxAll\" class=\"awsui-checkbox\" type=\"checkbox\"/>");
				$("#checkboxAll").check();
				initChkAll();
				if (isReadOnlyAppAuth != undefined && isReadOnlyAppAuth) {
					$("input[type=checkbox]").attr("disabled", 'disabled');
					$("input[type=checkbox]").parent().addClass("disable");
				}
			}, 10);
			$("input.taskchk").on("ifChanged", function () {
				showBtnFun();
				if ($("input.taskchk:checked").length == $("input.taskchk").length) {
					$("#checkboxAll").prop("checked", true);
					$("#checkboxAll").check("update");
				}
			});
			$("input.taskchk").on("ifUnchecked", function () {
				$("#checkboxAll").prop("checked", false);
				$("#checkboxAll").check("update");
			});
			if (!isNoData) {
				$('#taskInstListTable').fixedHeaderTable();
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

//批量任务实力实例操作
function batchTaskInstOp(operationFlag) {
	var taskInstIds = "";
	$("input.taskchk:checked").each(function () {
		taskInstIds += $(this).val() + ",";
	});
	if (taskInstIds.length > 0) {
		taskInstIds = taskInstIds.substring(0, taskInstIds.length - 1);
	}
	taskInstOperate(taskInstIds, operationFlag);
}
function taskInstOperate(taskInstId, operationFlag) {
	var otherData = '';
	if (operationFlag == 'delete') {
		awsui.MessageBox.confirm(提示, 确认删除该任务实例吗, function () {
			doTaskInstOperate(taskInstId, operationFlag, otherData);
		}, function () {
		});
	} else if (operationFlag == 'suspend') {
		awsui.MessageBox.confirm(提示, 确认挂起该任务实例吗, function () {
			doTaskInstOperate(taskInstId, operationFlag, otherData);
		}, function () {
		});
	} else if (operationFlag == 'resume') {
		awsui.MessageBox.confirm(提示, 确认恢复该任务实例吗, function () {
			doTaskInstOperate(taskInstId, operationFlag, otherData);
		}, function () {
		});
	} else if (operationFlag == 'transfer') {
		$("#participant").val("");
		$("#opinion").val("");
		dialogWidth = 600;
		if ($(window).width() < 600) {
			dialogWidth = $(window).width() - 20;
		}
		$("#taskTransferDialog").dialog({
			title: 移交任务,
			width: dialogWidth,
			height: 220,
			buttons: [{
				text: 确定,
				cls: "blue",
				handler: function () {
					createDelegateTask(document.frmMain, taskInstId);
				}
			}, {
				text: 取消,
				handler: function () {
					$("#taskTransferDialog").dialog('close');
				}
			}]
		});
		$("input[name='participant']").address({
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
				"targetField": "participant"
			}
		});
		$("input[name='participant']").trigger("change");
	} else if (operationFlag == 'claim') {
		if ($.trim($('#claimUser').val()) == '') {
			$.simpleAlert('[' + 认领人 + ']' + 不允许为空, "info", 2000);
			return;
		}
		otherData = $.trim($('#claimUser').val());
		doTaskInstOperate(taskInstId, operationFlag, otherData);
	} else if (operationFlag == 'jump') {
		parent.$("#dialog_c_m_page_area").css({height: 400});
		$("#BTN_Default_Action").text(下一步);
		var width = $(window).width() - 50;
		if (width > 800) {
			width = 800;
		}
		var url = './w?sid=' + $('#sid').val() + '&cmd=CLIENT_BPM_TASK_URGE_TASK_PAGE&taskInstId=' + taskInstId;
		$("#dialog_toolbar_action").dialog({
			title: 任务跳转,
			width: width,
			model: true,
			onClose: function () {
				$("#dialog_toolbar_action_page_frame").attr("src", "../commons/wait.htm");
				cancleJump(taskInstId);
			}
		});
		$('#dialog_toolbar_action_page_frame').attr('src', url);
		return;
	} else if (operationFlag == 'retry') {
		awsui.MessageBox.confirm(提示, 确认重试执行该任务实例吗, function () {
			doTaskInstOperate(taskInstId, operationFlag, otherData);
		}, function () {
		});
	} else if (operationFlag == 'ignore') {
		awsui.MessageBox.confirm(提示, 确认忽略该任务实例吗, function () {
			doTaskInstOperate(taskInstId, operationFlag, otherData);
		}, function () {
		});
	} else if (operationFlag == 'cancel') {
		if ($.trim($('#taskCancelReason').val()) == '') {
			$.simpleAlert('[' + 取消原因 + ']' + 不允许为空, "info", 2000);
			return;
		}
		otherData = $('#taskCancelReason').val();
		doTaskInstOperate(taskInstId, operationFlag, otherData);
	}
}

//特事特办  确认页面点击取消
function cancleJump(taskInstId) {
	awsui.ajax.request({
		alert: false,
		type: "POST",
		url: "./jd?sid=" + encodeURIComponent($('#sid').val()) + "&cmd=CLIENT_BPM_TASK_URGECANCEL_TASK_PAGE&taskInstId=" + taskInstId,
		dataType: "json",
		success: function (ro) {
			$('#dialog_toolbar_action').dialog('close');
		}
	});
}

function doTaskInstOperate(taskInstId, operationFlag, otherData) {
	// $.simpleAlert(正在执行操作 + "...", "loading",{
	//    model:true
	//});
	awsui.ajax.request({
		type: "POST",
		url: "./jd?sid=" + encodeURIComponent($('#sid').val()) + "&cmd=CONSOLE_PRM_MAIN_TASKINST_OPERATION_SAVE",
		data: "taskInstId=" + taskInstId + "&operationFlag=" + operationFlag + "&otherData=" + encodeURIComponent(otherData),
		dataType: "json",
		success: function (ro) {
			//$.simpleAlert("close");
			$("#batchRemove,#batchSuspend,#batchResume,#batchTerminate").hide();
			if (awsui.ajax.ok(ro)) {
				if (operationFlag == 'delete') {
					sumData = "";//防止删除后，数目不变
					$.simpleAlert(删除成功, "ok", {
						callback: function () {
							taskInstSearch(1);
						}
					});
				} else if (operationFlag == 'suspend') {
					$.simpleAlert(挂起成功, "ok", {
						callback: function () {
							taskInstSearch((pageNO - 1) * limit + 1);
						}
					});
				} else if (operationFlag == 'resume') {
					$.simpleAlert(恢复成功, "ok", {
						callback: function () {
							taskInstSearch((pageNO - 1) * limit + 1);
						}
					});
				} else if (operationFlag == 'claim') {
					$.simpleAlert(分配成功, "ok", {
						callback: function () {
							taskInstSearch((pageNO - 1) * limit + 1);
						}
					});
					$('#taskClaimDialog').dialog('close');
				} else if (operationFlag == 'retry') {
					$.simpleAlert(重试成功, "ok", {
						callback: function () {
							taskInstSearch((pageNO - 1) * limit + 1);
						}
					});
				} else if (operationFlag == 'ignore') {
					$.simpleAlert(忽略成功, "ok", {
						callback: function () {
							taskInstSearch((pageNO - 1) * limit + 1);
						}
					});
				} else if (operationFlag == 'cancel') {
					$.simpleAlert(取消成功, "ok", {
						callback: function () {
							taskInstSearch((pageNO - 1) * limit + 1);
						}
					});
					$('#taskCancelDialog').dialog('close');
				}
			} else {
				if (operationFlag == 'cancel') {
					$('#taskCancelDialog').dialog('close');
				} else if (operationFlag == 'claim') {
					$('#taskClaimDialog').dialog('close');
				}
				if (ro.data && ro.data.successSize > 0) {
					if (operationFlag == 'delete') {
						sumData = "";//防止删除后，数目不变
					}
					taskInstSearch((pageNO - 1) * limit + 1);
				} else {
					$("input.taskchk:checked").check("uncheck");
				}
			}
		}
	});
}

function openClaimWindow(taskInstId) {
	$("input[name='claimUser']").val("").trigger("change.render");
	$("#taskClaimDialog").dialog({
		title: 分配任务,
		height: 140,
		buttons: [{
			text: 确定,
			cls: "blue",
			handler: function () {
				claimInstOperate(taskInstId, 'claim');
			}
		}, {
			text: 取消,
			handler: function () {
				$("input[name='claimUser']").val("").trigger("change.render");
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
			"targetField": "claimUser"
		}
	});
}

function claimInstOperate(claimInstId, operationFlag) {
	var otherData = '';
	if (operationFlag == 'claim') {
		if ($.trim($('#claimUser').val()) == '') {
			$.simpleAlert('[' + 认领人 + ']' + 不允许为空, "info", 2000);
			return;
		}
		otherData = $.trim($('#claimUser').val());
	}
	//$.simpleAlert(正在执行操作 + "...", "loading", "no",{model:true});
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
					$("input[name='claimUser']").val("").trigger("change.render");
					$.simpleAlert(分配成功, "ok", 2000, {
						model: true,
						callback: function () {
							sumData = "";//防止删除后，数目不变
							//改变tab上的无人执行数字
							var claimCount = parent.$('#claimCount').html();
							claimCount = claimCount > 0 ? claimCount - 1 : 0;
							$('#claimCount', parent.document).html(claimCount);
							taskInstSearch((pageNO - 1) * limit + 1);
						}
					});
				} else {
					$.simpleAlert(ro.msg, "error", 2000);
				}
			}
		}
	});
}

//重置表单
function resetCondition() {
	document.frmMain.reset();
	$("#owner").trigger("change");
	$("#target").trigger("change");
	$('#claimType').customSelect("");
	$('#activityType').customSelect("");
	$('#controlState').customSelect("");
	$('#taskState').customSelect("");
	$("#iobd").customSelect("");
	$("#ioc").customSelect("");
	$("#ior").customSelect("");
	$("#ios").customSelect("");
	$('#navigationIntervalStart,#navigationIntervalEnd').text('');
	$('#dateInterval').val('');
	//侵入组建式写法，默认初始清空
	$('#emptyButton').trigger('click');
}

//打开取消窗口
function openCancelWindow(taskInstId) {
	$('#taskCancelReason').val('');
	$("#taskCancelDialog").dialog({
		title: 取消任务,
		height: 180,
		buttons: [{
			text: 确定,
			cls: "blue",
			handler: function () {
				taskInstOperate(taskInstId, 'cancel');
			}
		}, {
			text: 取消,
			handler: function () {
				$("#taskCancelDialog").dialog('close');
			}
		}]
	});
}

//人工任务类型为待办时，对应的任务实例状态为活动、挂起和出错
var removedControlStateOptions = new Array();

function changeTaskState() {
	if ($("#taskState").val() == "1") {
		$("#controlState option").each(function (index, domEle) {
			if (domEle.value != '' && domEle.value != 'active' && domEle.value != 'suspend' && domEle.value != 'error') {
				if (removedControlStateOptions.length != 5) {
					removedControlStateOptions[removedControlStateOptions.length] = domEle;
				}
				$(domEle).remove();
			}
		});
		if ($("#controlState").val() != 'active' && $("#controlState").val() != 'suspend' && $("#controlState").val() != 'error') {
			$("#controlState").customSelect("");
		}
	} else {
		if ($("#controlState option").length == 4) {
			for (var i = 0; i < removedControlStateOptions.length; i++) {
				$("#controlState").append(removedControlStateOptions[i]);
			}
		}
	}
}

//执行移交动作
function createDelegateTask(form, taskInstId) {
	if ($("#participant").val() == '') {
		$.simpleAlert("[" + 移交给 + "]" + 不允许为空, "info", 2000);
		return false;
	}
	if ($("#opinion").val() == '') {
		$.simpleAlert("[" + 原因 + "]" + 不允许为空, "info", 2000);
		return false;
	}
	$.ajax({
		type: "POST",
		url: "./jd",
		data: {
			taskInstId: taskInstId,
			sid: $("#sid").val(),
			participant: $("#participant").val(),
			cmd: "CONSOLE_PRM_TASK_TRANSFER_SAVE",
			opinion: $("#opinion").val()
		},
		success: function (ro) {
			if (ro.result == 'ok') {
				$.simpleAlert(移交成功, "ok", 2000, {
					callback: function () {
						taskInstSearch((pageNO - 1) * limit + 1);
					}
				});
				$('#taskTransferDialog').dialog('close');
			} else {
				$.simpleAlert(移交失败 + "," + ro.msg, "error", 2000);
			}
		}
	});
}

function openLog(title, taskInstId) {
	title = title || 日志;
	var dlg = FrmDialog.open({
		title: title,
		width: 600,
		height: 350,
		url: "./w",
		data: {
			sid: $("#sid").val(),
			cmd: 'CONSOLE_PRM_TASK_LOG',
			taskInstId: taskInstId
		}
	});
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
			height: 320
		});
	});
	/*$("*[titletip]").on("mouseUp", function() {
	 $("#popbox").popbox('close');
	 });*/
}

var AWSTaskExec = {
	//跳转成功
	alertMessageAndCloseWindow: function (processInstId, taskInstId, msg) {
		AWSFormMainUI.enableButton();
		$("#dialog_toolbar_action").dialog("close");
		//错误情况处理
		$.simpleAlert(msg, "ok", {
			model: true,
			callback: function () {
				sumData = "";//防止删除后，数目不变
				taskInstSearch((pageNO - 1) * limit + 1);
			}
		});
	},
	//点击跳转按钮时，该任务已结束或不能执行跳转任务
	alertMessageNotCloseWindow: function (processInstId, taskInstId, msg) {
		$("#dialog_toolbar_action").dialog("close");
		//错误情况处理
		$.simpleAlert(msg, "warning", {
			model: true
		});
	},
	handleAjaxRequestResult: function (r) {
		AWSFormMainUI.enableButton();
		$("#dialog_toolbar_action").dialog("close");
		//错误情况处理
		$.simpleAlert(r.msg, r.result, {
			model: true,
			callback: function () {
				sumData = "";//防止删除后，数目不变
				taskInstSearch((pageNO - 1) * limit + 1);
			}
		});
	}
};
var AWSFormMainUI = {
	//跳转前
	disableButton: function () {
		$(".dlg-close").hide();
		disableAll("dialog_toolbar_action");
	},
	//跳转后
	enableButton: function () {
		$(".dlg-close").show();
		enableAll("dialog_toolbar_action");
	}
};

function dialog_toolbar_action_page_frame_send() {
	$("#dialog_toolbar_action_page_frame")[0].contentWindow.send();
}
var originalTargets = [];
var sequential;

//实例控制
function taskInstControl(taskInstId) {
	$("#targetaddress").val("").trigger("change");
	$("#addtarget").check("option", "checked", true);
	originalTargets = [];
	//查询当前任务有几个办理人
	awsui.ajax.request({
		type: "POST",
		url: "./jd?sid=" + $('#sid').val() + "&cmd=CONSOLE_PRM_MAIN_TASKINST_GETTARGET",
		data: "taskInstId=" + taskInstId,
		dataType: "json",
		success: function (ro) {
			var targetCheckbox = "";
			var targets = ro.data.targets;
			sequential = ro.data.sequential;
			originalTargets = ro.data.originalTargets;
			for (var i = 0; i < targets.length; i++) {
				targetCheckbox += '<input class="awsui-checkbox" name="targetsub" id="target' + i + '" value="' + targets[i].uid + '" type="checkbox">' +
					'<label class="awsui-checkbox-label" for="target' + i + '">' + targets[i].userName + '</label>';
			}
			$("#targetcheckboxtd").html(targetCheckbox);
			$("input[type='checkbox']").check();
		}
	});
	var options = {
		filter: {
			addressType: "user",
			isAdvMode: true,
			addressSetting: {
				layerFrom: "",
				layerTo: "",
				range: "department|position|role|team",
				delimiter: " ",
				choiceType: "multiple",
				leafType: "user"
			},
			sourceField: "UID",
			targetField: "targetaddress"
		}
	};
	$("#targetaddress").address(options);
	$("#taskControlDialog").dialog({
		title: 实例控制,
		height: 320,
		buttons: [{
			text: 确定,
			cls: "blue sure",
			handler: function () {
				var targets = "";
				var operate = "add";
				var commentMsg =$("#targetadvice_input").val();
				if ($("#addtarget").prop("checked")) {
					if ($("#targetaddress").val() == '') {
						$.simpleAlert("请选择办理人");
						return;
					}
					targets = $("#targetaddress").val();
					var targetsArr = targets.split(" ");
					for (var i = 0; i < originalTargets.length; i++) {
						for (var j = 0; j < targetsArr.length; j++) {
							if (originalTargets[i] == targetsArr[j]) {
								$.simpleAlert("办理人【" + targetsArr[j] + "】重复");
								return;
							}
						}
					}
					if (commentMsg == '' || commentMsg == undefined) {
						$.simpleAlert(留言不允许为空, "info", 2000);
						return;
					}
				} else {
					operate = "delete";
					$("input[name='targetsub']:checked").each(function () {
						targets += $(this).val() + " ";
					});
					if (targets == '') {
						if ($("#targetaddress").val() == '') {
							$.simpleAlert("请选择办理人");
							return;
						}
					} else {
						targets = targets.substring(0, targets.length - 1);
					}
					if (sequential == "async") {
						var length = $("input[name='targetsub']").length;
						var checkedLen = $("input[name='targetsub']:checked").length;
						if (length == checkedLen) {
							$.simpleAlert("至少保留一个办理人");
							return;
						}
					}
				}
				$("#taskControlDialog").find(".sure").attr("disabled", "disabled");
				awsui.ajax.request({
					type: "POST",
					url: "./jd?sid=" + $('#sid').val() + "&cmd=CONSOLE_PRM_MAIN_TASKINST_CHANGETARGET",
					data: {
						taskInstId: taskInstId,
						operate: operate,
						commentMsg:commentMsg,
						targets: targets
					},
					dataType: "json",
					ok: function (ro) {
						$.simpleAlert("操作成功", "ok", 2000, {
							callback: function () {
								$("#taskControlDialog").find(".sure").removeAttr("disabled");
								$("#taskControlDialog").dialog('close');
							}
						});
					},
					err: function (r) {
						$.simpleAlert(r.msg, r.result);
						$("#taskControlDialog").find(".sure").removeAttr("disabled");
					}
				});
			}
		}, {
			text: 取消,
			handler: function () {
				$("#taskControlDialog").dialog('close');
			}
		}]
	});
}
