$(document).ready(function () {
	checkMonitoringContent();
	$("#calcType").select2({minimumResultsForSearch: -1});
	$("#costList").select2({minimumResultsForSearch: -1});
	$("#taskNodeId").select2({minimumResultsForSearch: -1});
	$("#costPolicy").select2({minimumResultsForSearch: -1});
	$("#mailNo").select2({minimumResultsForSearch: -1});
	$("#monthOfYear").select2({minimumResultsForSearch: -1});
	$("#dayOfYear").select2({minimumResultsForSearch: -1});
	$("#hour").select2({minimumResultsForSearch: -1});
	$("#minute").select2({minimumResultsForSearch: -1});
	$("#monthOfSession").select2({minimumResultsForSearch: -1});
	$("#dayOfSession").select2({minimumResultsForSearch: -1});
	$("#costList").trigger('change');
	$("input[name='type_Trigger']").check("check");
	//是否安装com.actionsoft.apps.addons.tasktimeout
	if (isTaskTimeoutAppActive == true) {
		$("#taskTimeoutAppDiv i").html("&#59035;").css("color", "green");
		$("#taskTimeoutAppDiv span").text(任务超时监控 + 已启动);
	}
	//是否安装com.actionsoft.apps.addons.mail
	if (isMailAppActive == true) {
		$("#mailAppDiv i").html("&#59035;").css("color", "green");
		$("#mailAppDiv span").text(邮件通知 + 已启动);
	}
	var selectDownHeight = document.documentElement.clientHeight / 2-50;
	if (selectDownHeight > 215) {
		selectDownHeight = 220;
	}
	costPolicyList = {
		btnId: "costPolicyBtn",
		name: "请选择执行动作",
		direction: "right",
		type: "radio",//单选类型的
		active: true,
		width: 180,
		popbox: {
			width: 200,
			height: selectDownHeight,
			title: "勾选执行动作",
			selectAllBtn: true,//单选时无效
			dataList: []
		},
		callback: function (btnId, item) {
			$("#" + btnId).find(".console-menu-btn-txt").text(item.find('.title').text());
			var id = item.attr("id");
			$("#costPolicy").val(id);
			if (id == '-100') {
				if(window.isDingDingDaRuntime){
					openUpgradeService("Java事件");
					return;
				}
				$('#bizClazzZone').show();
				$('#mailZone').hide();
				//$("#mailNoBtn").hide();
				$("#mailNoBtn").show();
				$("#mailNoBtn").css("visibility", "hidden");
				$('#taskNodesTr').hide();
				$('#taskNodesTr2').hide();
				$('#taskNodesBtn').hide();
				$('#excuteSqlTr').hide();
				$("#t_costPolicy").css("height", "90px");
			} else if (id == '-6') {
				$('#bizClazzZone').hide();
				$("#mailNoBtn").show();
				$("#mailNoBtn").css("visibility", "visible");
				$('#taskNodesTr').hide();
				$('#taskNodesTr2').hide();
				$('#taskNodesBtn').hide();
				$('#excuteSqlTr').hide();
				$("#t_costPolicy").css("height", "35px");
			} else if (id == '-10') {
				$('#bizClazzZone').hide();
				$('#mailZone').hide();
				$("#mailNoBtn").hide();
				$('#taskNodesBtn').show();
				$('#taskNodesTr2').show();
				$('#excuteSqlTr').hide();
				$("#t_costPolicy").css("height", "90px");
			} else if (id == '-20') {
				if(window.isDingDingDaRuntime){
					openUpgradeService("SQL数据源");
					return;
				}
				$('#bizClazzZone').hide();
				$('#mailZone').hide();
				//$("#mailNoBtn").hide();
				$("#mailNoBtn").show();
				$("#mailNoBtn").css("visibility", "hidden");
				$('#taskNodesTr').hide();
				$('#taskNodesTr2').hide();
				$('#taskNodesBtn').hide();
				$('#excuteSqlTr').show();
				$("#t_costPolicy").css("height", "90px");
			} else {
				$('#bizClazzZone').hide();
				$('#mailZone').hide();
				//$("#mailNoBtn").hide();
				$("#mailNoBtn").show();
				$("#mailNoBtn").css("visibility", "hidden");
				$('#taskNodesTr').hide();
				$('#taskNodesTr2').hide();
				$('#taskNodesBtn').hide();
				$('#excuteSqlTr').hide();
				$("#t_costPolicy").css("height", "35px");
			}
		}
	};
	$("#costPolicy option").each(function () {
		if ($(this).attr("value") != '') {
			var data = {};
			data.id = $(this).attr("value");
			data.name = $(this).html();
			costPolicyList.popbox.dataList.push(data);
		}
	});
	$("#taskTimeout-notifyTpl").css("max-height", document.documentElement.clientHeight / 2 - 65);
	mailNoList = {
		btnId: "mailNoBtn",
		name: "请选择通知模板",
		active: true,
			width: 200,
		//设置btnId按钮的宽度
		domId: "taskTimeout-notifyPanel",
		direction: "right",
		popbox: {
			width: "500px"
		},
		callback: function (btnId, item) {
		}
	}
	/*var hasMailOption = false;
	$("#mailNo option").each(function () {
		if ($(this).attr("value") != '') {
			hasMailOption = true;
			var data = {};
			data.id = $(this).attr("value");
			data.name = $(this).html();
			mailNoList.popbox.dataList.push(data);
		}
	});
	if (!hasMailOption) {
		var data = {};
		data.id = "";
		data.name = "暂无邮件模板";
		data.disabled = true;
		mailNoList.popbox.dataList.push(data);
	}*/
	taskNodesList = {
		btnId: "taskNodesBtn",
		name: "请选择节点",
		type: "radio",//单选类型的
		active: true,
		width: 180,
		direction: "right",
		popbox: {
			width: 200,
			title: "勾选节点",
			selectAllBtn: true,//单选时无效
			dataList: []
		},
		callback: function (btnId, item) {
			$("#" + btnId).find(".console-menu-btn-txt").text(item.find('.title').text());
			var id = item.attr("id");
			$("#taskNodeId").val(id).trigger("change");
		}
	}
	$("#taskNodeId option").each(function () {
			if ($(this).attr("value") != '') {
				var data = {};
				data.id = $(this).attr("value");
				data.name = $(this).html();
				taskNodesList.popbox.dataList.push(data);
			}
		}
	);
	downSelect.push(costPolicyList);
	downSelect.push(mailNoList);
	downSelect.push(taskNodesList);
	$('#console-content').downSelect(downSelect);
	initTaskTimeoutTpl();
	$("#mailNoBtn").css("visibility", "hidden");
	$("#taskNodesBtn").hide();
	$("#taskTargetBtnTemp").hide();
	var userOptions = {
		filter: {
			addressType: "user",
			isAdvMode: true,
			addressSetting: {
				range: "department|position|role|team",
				delimiter: " ",
				choiceType: "multiple",
				leafType: "user"
			},
			sourceField: "UID,USERNAME",
			targetField: "taskTarget2"
		},
		isLiveSearch: false
	};
	addressAtFx.init({
		sid: $("#sid").val(),
		addressSet: userOptions,
		target: $("div[name=taskTargetDiv]"),
		inputId: "taskTarget2",
		data: null
	});
})
;
var downSelect = [];
var costPolicyList = {};
var mailNoList = {};
var taskNodesList = {};

function initTaskTimeoutTpl() {
	$("input[name='taskTimeout-messageType']").on("ifChanged", function () {
		var messageTypes = "";
		$("input[name='taskTimeout-messageType']:checked").each(function () {
			messageTypes += $("label[for='" + $(this).attr("id") + "']").html() + ",";
		});
		if (messageTypes.length > 0) {
			messageTypes = messageTypes.substring(0, messageTypes.length - 1);
		} else {
			messageTypes = "请选择通知模板";
		}
		$("#mailNoBtn").find(".console-menu-btn-txt").html(messageTypes);
		if ($(this).prop("checked")) {
			if ($(this).val() == "mail") {
				if ($("input[name='taskTimeout_mailradiogroup']:checked").length == 0) {
					$("input[name='taskTimeout_mailradiogroup'][defaultflag='1']").check("check");
				}
			} else if ($(this).val() == "message") {
				if ($("input[name='taskTimeout_smsradiogroup']:checked").length == 0) {
					$("input[name='taskTimeout_smsradiogroup'][defaultflag='1']").check("check");
				}
			} else if ($(this).val() == "dingTalk") {
				if ($("input[name='taskTimeout_dingdingradiogroup']:checked").length == 0) {
					$("input[name='taskTimeout_dingdingradiogroup'][defaultflag='1']").check("check");
				}
			} else if ($(this).val() == "enterpriseWechat") {
				if ($("input[name='taskTimeout_wechatradiogroup']:checked").length == 0) {
					$("input[name='taskTimeout_wechatradiogroup'][defaultflag='1']").check("check");
				}
			} else if ($(this).val() == "feishu") {
				if ($("input[name='taskTimeout_feishuradiogroup']:checked").length == 0) {
					$("input[name='taskTimeout_feishuradiogroup'][defaultflag='1']").check("check");
				}
			}
		} else {
			if ($(this).val() == "mail") {
				$("input[name='taskTimeout_mailradiogroup']").check("uncheck");
				$("#taskTimeout-notifyTpl .selectedMailTpl").html("");
			} else if ($(this).val() == "message") {
				$("input[name='taskTimeout_smsradiogroup']").check("uncheck");
				$("#taskTimeout-notifyTpl .selectedSmsTpl").html("");
			} else if ($(this).val() == "dingTalk") {
				$("input[name='taskTimeout_dingdingradiogroup']").check("uncheck");
				$("#taskTimeout-notifyTpl .selectedDingTpl").html("");
			} else if ($(this).val() == "enterpriseWechat") {
				$("input[name='taskTimeout_wechatradiogroup']").check("uncheck");
				$("#taskTimeout-notifyTpl .selectedWechatTpl").html("");
			} else if ($(this).val() == "feishu") {
				$("input[name='taskTimeout_feishuradiogroup']").check("uncheck");
				$("#taskTimeout-notifyTpl .selectedFeishuTpl").html("");
			}
		}
	});
	$("input[name='taskTimeout_mailradiogroup']").on("ifChecked", function () {
		$("input[name='taskTimeout-messageType'][value='mail']").check("check");
	});
	$("input[name='taskTimeout_smsradiogroup']").on("ifChecked", function () {
		$("input[name='taskTimeout-messageType'][value='message']").check("check");
	});
	$("input[name='taskTimeout_dingdingradiogroup']").on("ifChecked", function () {
		$("input[name='taskTimeout-messageType'][value='dingTalk']").check("check");
	});
	$("input[name='taskTimeout_wechatradiogroup']").on("ifChecked", function () {
		$("input[name='taskTimeout-messageType'][value='enterpriseWechat']").check("check");
	});
	$("input[name='taskTimeout_feishuradiogroup']").on("ifChecked", function () {
		$("input[name='taskTimeout-messageType'][value='feishu']").check("check");
	});
	//不可用的隐藏
	if (messageType_disableMail.indexOf("disabled") > -1) {
		$("#taskTimeout-notifyTpl .mailTplPanel").hide();
	}
	if (messageType_disableSMS.indexOf("disabled") > -1) {
		$("#taskTimeout-notifyTpl .smsTplPanel").hide();
	}
	if (messageType_disableWechat.indexOf("disabled") > -1) {
		$("#taskTimeout-notifyTpl .wechatTplPanel").hide();
	}
	if (messageType_disableDingDing.indexOf("disabled") > -1) {
		$("#taskTimeout-notifyTpl .dingTplPanel").hide();
	}
	if (messageType_disableFeishu.indexOf("disabled") > -1) {
		$("#taskTimeout-notifyTpl .feishuTplPanel").hide();
	}
	//根据通知类型和模板的json初始化显示
	/*var notifyConfig = $("#notifyConfig").val();
	if (notifyConfig != "") {
		var notifyConfigJson = JSON.parse(notifyConfig);
		if (notifyConfigJson.taskCC) {
			var taskCCArr = notifyConfigJson.taskCC;
			for (var i = 0; i < taskCCArr.length; i++) {
				var json = taskCCArr[i];
				var notifyType = json.notifyType;
				var templateId = json.templateId;
				if (notifyType == "mail") {
					$("input[name='taskcc-messageType'][value='" + notifyType + "']").check("check");
					$("input[name='taskcc_mailradiogroup'][value='" + templateId + "']").check("check");
				} else if (notifyType == "message") {
					$("input[name='taskcc-messageType'][value='" + notifyType + "']").check("check");
					$("input[name='taskcc_smsradiogroup'][value='" + templateId + "']").check("check");
				} else if (notifyType == "dingTalk") {
					$("input[name='taskcc-messageType'][value='" + notifyType + "']").check("check");
					$("input[name='taskcc_dingdingradiogroup']").check("check");
				} else if (notifyType == "enterpriseWechat") {
					$("input[name='taskcc-messageType'][value='" + notifyType + "']").check("check");
					$("input[name='taskcc_wechatradiogroup']").check("check");
				}
			}
		}
	}*/
}
function checkMonitoringContent() {
	if ($("#constTable").find("tr").length == 0) {//无数据
		$("#no-monitoring-data").show();
		$("#monitoring-content").hide();
		$("#toolbar-monitoring").css("overflow", "hidden");
	} else {
		$("#no-monitoring-data").hide();
		$("#monitoring-content").show();
		$("#toolbar-monitoring").css("overflow", "auto");
	}
}

function changeCostList(obj) {
	$("#cost").val(obj.value);
	if (window["cost_Codemirror"]) {
		window["cost_Codemirror"].setValue(obj.value);
	}
	if (obj.value == '') {
		$("#type_Trigger1").check("option", "checked", true);
		document.getElementById('costZone').style.display = '';
		document.getElementById('costList').style.width = ($(obj).parent().width() - 352) + "px";
		$("#t_s_costTime").removeClass("awsui-col-xs-12").removeClass("awsui-col-md-12").removeClass("awsui-col-md-12");
		$("#t_s_costTime").addClass("awsui-col-xs-7").addClass("awsui-col-md-7").addClass("awsui-col-md-7");
		$("#t_constZone").show();
	} else {
		document.getElementById('costZone').style.display = 'none';
		document.getElementById('costList').style.width = '100%';
		$("#t_s_costTime").removeClass("awsui-col-xs-7").removeClass("awsui-col-md-7").removeClass("awsui-col-md-7");
		$("#t_s_costTime").addClass("awsui-col-xs-12").addClass("awsui-col-md-12").addClass("awsui-col-md-12");
		$("#t_constZone").hide();
	}
}

function calcTypeOnChange(obj) {
	var bizTime = $dom('bizTime');
	if (obj.value == '2') {
		// bizTime.style.display = '';
		$(bizTime).next().show();
		$dom('t_costTime').style.display = '';
		$dom('t_costTrigger').style.display = 'none';
		//$dom('t_triggerTime').style.display = 'none';
		//$("#bizTime").css("width", "100%");
		$("#t_calcType").removeClass("awsui-col-xs-12").removeClass("awsui-col-md-12").removeClass("awsui-col-md-12");
		$("#t_calcType").addClass("awsui-col-xs-5").addClass("awsui-col-md-5").addClass("awsui-col-md-5");
		$("#t_bizTime").show();
	} else if (obj.value == '3') {
		bizTime.style.display = 'none';
		$(bizTime).next().hide();
		$dom('t_costTime').style.display = 'none';
		$dom('t_costTrigger').style.display = '';
		//$dom('t_triggerTime').style.display = '';
		$dom('costList').value = "-101";
		$dom('costZone').style.display = "none";
		$dom('cost').value = "-101";
		$("#t_calcType").removeClass("awsui-col-xs-5").removeClass("awsui-col-md-5").removeClass("awsui-col-md-5");
		$("#t_calcType").addClass("awsui-col-xs-12").addClass("awsui-col-md-12").addClass("awsui-col-md-12");
		$("#t_bizTime").hide();
	} else {
		bizTime.style.display = 'none';
		$(bizTime).next().hide();
		$dom('t_costTime').style.display = '';
		$dom('t_costTrigger').style.display = 'none';
		//$dom('t_triggerTime').style.display = 'none';
		$("#t_calcType").removeClass("awsui-col-xs-5").removeClass("awsui-col-md-5").removeClass("awsui-col-md-5");
		$("#t_calcType").addClass("awsui-col-xs-12").addClass("awsui-col-md-12").addClass("awsui-col-md-12");
		$("#t_bizTime").hide();
	}
}

//新写或加新方法整理到此对象中
var monitoringRender = {
	init: function () {
	},
	resetCodeMirror: function () {
		if (window["bizRule_Codemirror"]) {
			window["bizRule_Codemirror"].setValue("");
			window["cost_Codemirror"].setValue("");
			window["excuteSql_Codemirror"].setValue("");
			window["taskTarget2_Codemirror"].setValue("");
		}
	},
	openAdd: function (title) {
		this.resetFormArea();
		var height = $(window).height() - 50;
		$("#monitoring-detail-dialog").dialog({
			
			height: height,
			onClose: function () {
				monitoringRender.resetCodeMirror();
				if ($("#id-awsui-win-frm-2013address_dialog").is(":visible")) {
					$("#id-awsui-win-frm-2013address_dialog").remove();
				}
			},
			title: title,
			buttons: [
				{
					text: '确定', cls: "blue", handler: function () {
						monitoringRender.add();
						parent.enableAll();
					}
				},
				{
					text: '取消', handler: function () {
						monitoringRender.resetCodeMirror();
						$("#monitoring-detail-dialog").dialog("close");
						parent.enableAll();
					}
				}
			]
		});
		parent.disableAll();
	},
	resetFormArea: function () {
		var obj = $("input[name=type_Trigger][value='0']");
		obj.check("option", "checked", true);
		frmMain7.reset();
		$("#t_costTrigger").hide();
		//$("#t_triggerTime").hide();
		$("#bizTime").hide();
		$("#bizTime").next().hide();
		$("#taskNodeIdTr").hide();
		$("#taskNodeIdTr2").hide();
		$("#excuteSqlTr").hide();
		$("#costZone").hide();
		$("#bizClazzZone").hide();
		$("#mailZone").hide();
		$("#t_costTime").show();
		$dom('dayDiv').style.display = '';
		$dom('weekDiv').style.display = 'none';
		$dom('monthDiv').style.display = 'none';
		$dom('quarterDiv').style.display = 'none';
		$dom('yearDiv').style.display = 'none';
		$dom('hhmmssDiv').style.display = '';
		$("#costList").width($("#calcType").width());
		$("#costList").val(-100).trigger('change');
		$("#calcType").val(0).trigger('change');
		$("#costPolicy").val("").trigger('change');
		$("#hour").val("12").trigger('change');
		$("#minute").val("30").trigger('change');
		$("#mailNoBtn").show();
		$("#mailNoBtn").css("visibility", "hidden");
		$("#taskNodesBtn").hide();
		$("#mailNo").val("");
		var costPolicyDataList = costPolicyList.popbox.dataList;
		for (var i = 0; i < costPolicyDataList.length; i++) {
			var data = costPolicyDataList[i];
			if (data.active) {
				data.active = false;
			}
		}
		/*var mailNoDataList = mailNoList.popbox.dataList;
		for (var i = 0; i < mailNoDataList.length; i++) {
			var data = mailNoDataList[i];
			if (data.active) {
				data.active = false;
			}
		}*/
		//清空通知模板
		$("input[name='taskTimeout-messageType']").check("uncheck");
		var taskNodesDataList = taskNodesList.popbox.dataList;
		for (var i = 0; i < taskNodesDataList.length; i++) {
			var data = taskNodesDataList[i];
			if (data.active) {
				data.active = false;
			}
		}
		$("#costPolicyBtn").find(".console-menu-btn-txt").text("请选择执行动作");
		$("#costPolicyBtn").find(".console-menu-btn-txt").attr("id", "");
		$("#taskNodesBtn").find(".console-menu-btn-txt").text("请选择节点");
		$("#taskNodesBtn").find(".console-menu-btn-txt").attr("id", "");
	},
	edit: function (index) {
		var data = this.getTableRowData(index);
		setCostTriggerRule(data.tiggerCron);
		$("#calcType").val(data.calcType).trigger("change");
		$("#bizTime").val(data.advanceDuration);
		initFormulaEditor(data.advanceDuration, window["bizTime_Codemirror"]);
		if (data.duration == "-100" || data.duration == "-101") {
			$("#costList").val(data.duration).trigger("change");
		} else {
			$("#costList").val("").trigger("change");
		}
		$("#cost").val(data.duration);
		initFormulaEditor(data.duration, window["cost_Codemirror"]);
		$("#costPolicy").val(data.actionType).trigger("change");
		$("#taskNodeId").val(data.taskNodeId);
		$("#taskTarget").val(data.taskTarget);
		addressAtFx.setVal(
			$("div[name=taskTargetDiv]"),
			{value: data.taskTarget}
		);
		$("#excuteSql").val(data.excuteSql);
		$("#bizRule").val(data.advanceRule);
		initFormulaEditor(data.advanceRule, window["bizRule_Codemirror"]);
		initFormulaEditor(data.excuteSql, window["excuteSql_Codemirror"]);
		
		$("#costPoint").val(data.score);
		$("#bizClazz").val(data.advanceEventClazz);
		//$("#mailNo").val(data.mailTemplate);
		if (data.mailTemplate != '' && data.mailTemplate.indexOf("[") > -1) {//最新的结构
			var taskTimeoutConfig = JSON.parse(data.mailTemplate);
			for (var i = 0; i < taskTimeoutConfig.length; i++) {
				var json = taskTimeoutConfig[i];
				var notifyType = json.notifyType;
				var templateId = json.templateId;
				if (notifyType == "mail") {
					$("input[name='taskTimeout-messageType'][value='" + notifyType + "']").check("check");
					$("input[name='taskTimeout_mailradiogroup'][value='" + templateId + "']").check("check");
				} else if (notifyType == "message") {
					$("input[name='taskTimeout-messageType'][value='" + notifyType + "']").check("check");
					$("input[name='taskTimeout_smsradiogroup'][value='" + templateId + "']").check("check");
				} else if (notifyType == "dingTalk") {
					$("input[name='taskTimeout-messageType'][value='" + notifyType + "']").check("check");
					$("input[name='taskTimeout_dingdingradiogroup']").check("check");
				} else if (notifyType == "enterpriseWechat") {
					$("input[name='taskTimeout-messageType'][value='" + notifyType + "']").check("check");
					$("input[name='taskTimeout_wechatradiogroup']").check("check");
				} else if (notifyType == "feishu") {
					$("input[name='taskTimeout-messageType'][value='" + notifyType + "']").check("check");
					$("input[name='taskTimeout_feishuradiogroup']").check("check");
				}else if (notifyType == "systemNotice") {
					$("input[name='taskTimeout-messageType'][value='" + notifyType + "']").check("check");
				}
			}
		} else if (data.mailTemplate != '' && data.mailTemplate.indexOf("[") == -1) {//历史值
			$("input[name='taskTimeout-messageType'][value='mail']").check("check");
			$("input[name='taskTimeout_mailradiogroup'][value='" + data.mailTemplate + "']").check("check");
		}
		if (data.actionType == '-6') {
			$("#mailNoBtn").show();
			$("#mailNoBtn").css("visibility", "visible");
			$("#taskNodesBtn").hide();
			$("#t_costPolicy").css("height", "35px");
		} else if (data.actionType == '-10') {
			$("#taskNodesBtn").show();
			$("#taskNodesBtn").css("visibility", "visible");
			$("#mailNoBtn").hide();
		}
		var costPolicyDataList = costPolicyList.popbox.dataList;
		for (var i = 0; i < costPolicyDataList.length; i++) {
			var d = costPolicyDataList[i];
			if (d.id == data.actionType) {
				d.active = true;
				$("#costPolicyBtn").find(".console-menu-btn-txt").text(d.name);
				$("#costPolicyBtn").find(".console-menu-btn-txt").attr("id", d.id);
			} else {
				d.active = false;
			}
		}
		/*var mailNoDataList = mailNoList.popbox.dataList;
		for (var i = 0; i < mailNoDataList.length; i++) {
			var d = mailNoDataList[i];
			if (d.id == data.mailTemplate) {
				d.active = true;
				$("#mailNoBtn").find(".console-menu-btn-txt").text(d.name);
				$("#mailNoBtn").find(".console-menu-btn-txt").attr("id", d.id);
			} else {
				d.active = false;
			}
		}*/
		var taskNodesDataList = taskNodesList.popbox.dataList;
		for (var i = 0; i < taskNodesDataList.length; i++) {
			var d = taskNodesDataList[i];
			if (d.id == data.taskNodeId) {
				d.active = true;
				$("#taskNodesBtn").find(".console-menu-btn-txt").text(d.name);
				$("#taskNodesBtn").find(".console-menu-btn-txt").attr("id", d.id);
			} else {
				d.active = false;
			}
		}
		var height = $(window).height() - 50;
		$("#monitoring-detail-dialog").dialog({
			height: height,
			title: "修改",
			onClose: function () {
				monitoringRender.resetCodeMirror();
				if ($("#id-awsui-win-frm-2013address_dialog").is(":visible")) {
					$("#id-awsui-win-frm-2013address_dialog").remove();
				}
			},
			buttons: [
				{
					text: '确定', cls: "blue", handler: function () {
						monitoringRender.save(index);
					}
				},
				{
					text: '取消', handler: function () {
						monitoringRender.resetCodeMirror();
						$("#monitoring-detail-dialog").dialog("close");
					}
				}
			]
		});
		setTimeout(function () {
			window["bizRule_Codemirror"].refresh();
			window["cost_Codemirror"].refresh();
			window["excuteSql_Codemirror"].refresh();
			window["taskTarget2_Codemirror"].refresh();
		});
	},
	save: function (index) {
		if (index == null) {
			throw ("编辑时index未获取到");
		}
		var jsons = this.getEditData();
		if (jsons === false || jsons == null) {
			return;
		}
		var datas = [];
		this.getTableData(datas, index, jsons);
		this.renderTable(datas);
		this.resetCodeMirror();
	},
	add: function () {
		var jsons = this.getEditData();
		if (jsons === false || jsons == null) {
			return;
		}
		var datas = [];
		datas.push(jsons);
		this.getTableData(datas);
		this.renderTable(datas);
		this.resetCodeMirror();
	},
	remove: function (obj, id) {
		var options = {
			title: 提示,
			content: 确定要删除吗,
			model: true,
			onConfirm: function () {
				jQuery(obj).parent().parent().remove();
				commonRemoveOp(id);
				checkMonitoringContent();
			}
		};
		$.confirm(options);
	},
	renderTable: function (datas) {
		var that = this;
		$.ajax({
			type: "POST",
			url: "./jd",
			data: {
				sid: sessionId,
				cmd: "CONSOLE_M_PROCESS_USERTASK_CONST_CREATE_DATA_JSON",
				processDefId: $("#processDefId").val(),
				elementId: $("#elementId").val(),
				extendParamJson: escape(JSON.stringify(datas))
			},
			success: function (msg) {
				var data = msg.data;
				$("#constTable tbody").text("");
				$("#constTable tbody").append(data.html);
				checkMonitoringContent();
				$("#monitorings").val(awsui.encode(data.json));
				//重新渲染一下checkbox
				$("#constTable :checkbox").each(function () {
					if ($(this).is(":visible") == true) {
						$(this).check();
					}
				});
				$("#monitoring-detail-dialog").dialog("close");
				that.resetFormArea();
			}
		});
	},
	getEditData: function () {
		var frmMain = $dom('frmMain7');
		if ($("#costList").val() == "") {
			if (frmMain.cost.value == "") {
				$.simpleAlert("[" + 执行时间 + "]" + 不允许为空, "info", 2000);
				return false;
			}
		}
		if (frmMain.costPolicy.value == "") {
			$.simpleAlert("[" + 执行动作 + "]" + 不允许为空, "info", 2000);
			return false;
		}
		if ((frmMain.costPolicy.value == "-100") && frmMain.bizClazz.value == "") {
			$.simpleAlert("[BizEvent]" + 不允许为空, "info", 2000);
			return false;
		}
		/*if (frmMain.costPolicy.value == "-6" && frmMain.mailNo.value == "") {
			$.simpleAlert(请选择邮件模板, "info", 2000);
			return false;
		}*/
		if (frmMain.costPolicy.value == "-6") {
			if ($("input[name='taskTimeout-messageType']:checked").length == 0) {
				$.simpleAlert(请选择通知模板, "info", 2000);
				return false;
			} else {
				if ($("input[name='taskTimeout-messageType'][id='taskTimeout_notifyMail']").prop("checked")) {
					if ($("input[name='taskTimeout_mailradiogroup']:checked").length == 0) {
						$.simpleAlert("邮件通知模板不能为空", "info", 2000);
						return false;
					}
				}
				if ($("input[name='taskTimeout-messageType'][id='taskTimeout_notifysms']").prop("checked")) {
					if ($("input[name='taskTimeout_smsradiogroup']:checked").length == 0) {
						$.simpleAlert("短信通知模板不能为空", "info", 2000);
						return false;
					}
				}
			}
		}
		if (frmMain.costPolicy.value == "-10" && $("#taskNodeId").val() == "") {
			$.simpleAlert(请选择节点, "info", 2000);
			return false;
		}
		if (frmMain.costPolicy.value == "-10" && $("#taskTarget2").val() == "") {
			$.simpleAlert(请选择指定参与者, "info", 2000);
			return false;
		}
		if (frmMain.costPolicy.value == "-20" && $("#excuteSql").val() == "") {
			$.simpleAlert(SQL语句不允许为空, "info", 2000);
			return false;
		}
		if (frmMain.calcType.value == "3") {
			var flag = triggerChecked();
			if (flag) {
				$("#frmMain7").get(0).costText.value = getCostTriggerRule();
			} else {
				return false;
			}
		} else if (frmMain.calcType.value == "2") {
			var bizTime = $("#bizTime").val();
			if (bizTime == '') {
				$.simpleAlert(计时方案业务数据不允许为空, "info", 2000);
				$("#bizTime").focus();
				return false;
			}
		}
		var duration = $("#cost").val();
		if (duration == "") {
			duration = "0";
		}
		var actionType = $("#costPolicy").val();
		if (actionType == "") {
			actionType = 0;
		}
		var calcType = $("#calcType").val();
		if (calcType == "") {
			calcType = 0;
		}
		var score = $("#costPoint").val();
		if (score == "") {
			score = 0;
		}
		var reg = new RegExp("^[1-9]+[0-9]*$", "g");
		if (score != 0 && !reg.test(score)) {
			$.simpleAlert(绩效扣分必须是正整数, "info", 2000);
			return false;
		}
		var advanceDuration = $("#bizTime").val();
		//替换:为空格，防止检查失败
		if (!checkValue(advanceDuration.replace(/:/g, " "), "[" + 计时方案 + "]" + 不允许包含 + "|'\"。、，+*/%^=\\!&:;~`#<>$" + 等字符)) {
			return false;
		}
		var advanceRule = $("#bizRule").val();
		if (!checkValue(advanceRule, "[" + 业务条件 + "]" + 不允许包含 + "|'\"。、，+*/%^=\\!&:;~`#<>$" + 等字符, false, $("#bizRule").get(0))) {
			return false;
		}
		var advanceEventClazz = $("#bizClazz").val();
		if (!checkValue(advanceEventClazz, "[BizEvent]" + 不允许包含 + "|'\"。、，+*/%^=\\!&:;~`#<>$" + 等字符)) {
			return false;
		}
		//var mailTo = $("#mailTo").val();
		var mailTo = "";
		//if(!checkValue(mailTo,"[收件人]不允许包含|'\"。、，+*/%^=\\!&:;~`#<>$等字符")){
		//    return false;
		// }
		//var costPolicy = $('#costPolicy').val();
		//if(costPolicy == '-2'){
		//  var emailReg = new RegExp('^[a-zA-Z0-9_-]+@[a-zA-Z0-9_-]+(\.[a-zA-Z0-9_-]+)+$');
		//if(!emailReg.test(mailTo)){
		//$.simpleAlert("[收件人]邮件格式不正确", "info", 2000);
		// return false;
		//}
		//}
		//taskNodeId从if中拿出来，解决Bug #54619 时限，跳转指定节点设置后没存上
		var taskNodeId = $("#taskNodeId").val();
		var mailTemplate = "";
		var taskTarget = $("#taskTarget2").val();
		if (!$("#mailNoBtn").is(":hidden")) {
			var tiggerCron = $("#costText").val();
			//var taskNodeId = $("#taskNodeId").val();
			var excuteSql = $("#excuteSql").val();
			var taskTimeoutConfig = [];
			if ($("input[name='taskTimeout-messageType']:checked").length > 0) {
				$("input[name='taskTimeout-messageType']:checked").each(function () {
					var notify = {};
					notify.notifyType = $(this).val();
					if ($(this).val() == "mail") {
						notify.templateId = $("input[name='taskTimeout_mailradiogroup']:checked").val();
					} else if ($(this).val() == "message") {
						notify.templateId = $("input[name='taskTimeout_smsradiogroup']:checked").val();
					}
					taskTimeoutConfig.push(notify);
				});
			}
			mailTemplate = awsui.encode(taskTimeoutConfig);
		}
		var jsons = {
			duration: duration,
			actionType: actionType,
			calcType: calcType,
			score: score,
			advanceDuration: advanceDuration,
			advanceRule: advanceRule,
			advanceEventClazz: advanceEventClazz,
			mailTo: mailTo,
			mailTemplate: mailTemplate,
			excuteSql: excuteSql,
			taskNodeId: taskNodeId,
			taskTarget: taskTarget,
			tiggerCron: tiggerCron
		}
		return jsons;
	},
	getTableRowData: function (i) {
		var id = $("#tempId_" + (i + 1)).val();
		var tempCalcType = $("#tempCalcType_" + (i + 1)).val();
		var tempActionType = $("#tempActionType_" + (i + 1)).val();
		var tempAdvanceDuration = $("#tempAdvanceDuration_" + (i + 1)).val();
		var tempAdvanceEventClazz = $("#tempAdvanceEventClazz_" + (i + 1)).val();
		var tempAdvanceRule = $("#tempAdvanceRule_" + (i + 1)).val();
		var tempDuration = $("#tempDuration_" + (i + 1)).val();
		var tempMailTemplate = $("#tempMailTemplate_" + (i + 1)).val();
		var tempMailTo = $("#tempMailTo_" + (i + 1)).val();
		var tempScore = $("#tempScore_" + (i + 1)).val();
		var tempgetTiggerCron = $("#tempgetTiggerCron_" + (i + 1)).val();
		var tempTaskNodeId = $("#tempTaskNodeId_" + (i + 1)).val();
		var tempTaskTarget = $("#tempTaskTarget_" + (i + 1)).val();
		var tempExcuteSql = $("#tempExcuteSql_" + (i + 1)).val();
		return {
			id: id,
			duration: tempDuration,
			actionType: tempActionType,
			calcType: tempCalcType,
			score: tempScore,
			advanceDuration: tempAdvanceDuration,
			advanceRule: tempAdvanceRule,
			advanceEventClazz: tempAdvanceEventClazz,
			mailTo: tempMailTo,
			excuteSql: tempExcuteSql,
			taskNodeId: tempTaskNodeId,
			mailTemplate: tempMailTemplate,
			taskTarget: tempTaskTarget,
			tiggerCron: tempgetTiggerCron
		}
	},
	getTableData: function (datas, index, newEditData) {
		if ($("#constTable tbody tr").length > 0) {
			var that = this;
			$("#constTable tbody tr").each(function (i) {
				if (i != index) {
					datas.push(that.getTableRowData(i));
				} else {
					datas.push(newEditData);
				}
			});
		}
	}
}

function doCostDelete() {
	var frmMain = $dom('frmMain7');
	var selectList = selectChecked(frmMain);
	if (selectList == '') {
		$.simpleAlert(请选择要删除的记录, "info", 2000);
		return false;
	} else {
		var options = {
			title: 提示,
			content: 确定要删除吗,
			model: false,
			onConfirm: function () {
				sendConstAjax(selectList);
			}
		};
		$.confirm(options);
	}
}

function sendConstAjax(idList) {
	$.mask();
	$.simpleAlert(正在处理请求请稍候 + "...", "loading", "no");
	awsui.ajax.request({
		type: "post",
		url: "../r/w",
		data: {
			sid: $dom('sid').value,
			cmd: 'CONSOLE_M_PROCESS_USERTASK_CONST_REMOVE',
			idList: idList,
			processDefId: $("#processDefId").val(),
			constSets: $("#monitorings").val()
		},
		dataType: "json",
		success: function (msg) {
			data = JSON.parse(msg);
			$("#monitorings").val(data.constSets);
			$(".consttr").remove();
			$("#constTable").append(data.html);
			jQuery.mask("close");
			jQuery.simpleAlert("close");
		}
	});
}

function isNumber(obj, title) {
	if (isNaN(obj.value)) {
		$.simpleAlert(title + 不是数值类型, "info", 2000);
		obj.focus();
		return false;
	}
}

//trigger action...
function $v(id) {
	var obj = document.getElementById(id) ? document.getElementById(id) : document.getElementsByName(id)[0];
	return obj.value;
}

// 显示层
function showCycleDiv(key) {
	switch (key) {
		case '0': {
			$dom('dayDiv').style.display = '';
			$dom('weekDiv').style.display = 'none';
			$dom('monthDiv').style.display = 'none';
			$dom('quarterDiv').style.display = 'none';
			$dom('yearDiv').style.display = 'none';
			$dom('hhmmssDiv').style.display = '';
			break;
		}
		case '1': {
			$dom('dayDiv').style.display = 'none';
			$dom('weekDiv').style.display = '';
			$dom('monthDiv').style.display = 'none';
			$dom('quarterDiv').style.display = 'none';
			$dom('yearDiv').style.display = 'none';
			$dom('hhmmssDiv').style.display = '';
			break;
		}
		case '2': {
			$dom('dayDiv').style.display = 'none';
			$dom('weekDiv').style.display = 'none';
			$dom('monthDiv').style.display = '';
			$dom('quarterDiv').style.display = 'none';
			$dom('yearDiv').style.display = 'none';
			$dom('hhmmssDiv').style.display = '';
			break;
		}
		case '3': {
			$dom('dayDiv').style.display = 'none';
			$dom('weekDiv').style.display = 'none';
			$dom('monthDiv').style.display = 'none';
			$dom('quarterDiv').style.display = '';
			$dom('yearDiv').style.display = 'none';
			$dom('hhmmssDiv').style.display = '';
			break;
		}
		case '4': {
			$dom('dayDiv').style.display = 'none';
			$dom('weekDiv').style.display = 'none';
			$dom('monthDiv').style.display = 'none';
			$dom('quarterDiv').style.display = 'none';
			$dom('yearDiv').style.display = '';
			$dom('hhmmssDiv').style.display = '';
			break;
		}
	}
}

function setCostTriggerRule(data) {
	var arr = data.split(":");
	if (arr.length > 1) {
		var obj = $("input[name=type_Trigger][value=" + arr[0] + "]");
		obj.check("option", "checked", true);
		showCycleDiv(arr[0]);
		switch (arr[0]) {
			case '0': {
				$("#hour").val(arr[1]).trigger("change");
				$("#minute").val(arr[2]).trigger("change");
				break;
			}
			case '1': {
				$("#daysOfWeek").val(arr[1]).trigger("change");
				$("#hour").val(arr[2]).trigger("change");
				$("#minute").val(arr[3]).trigger("change");
				break;
			}
			case '2': {
				$("#daysOfMonth").val(arr[1]).trigger("change");
				$("#hour").val(arr[2]).trigger("change");
				$("#minute").val(arr[3]).trigger("change");
				break;
			}
			case '3': {
				$("#monthOfSession").val(arr[1]).trigger("change");
				$("#dayOfSession").val(arr[2]).trigger("change");
				$("#hour").val(arr[3]).trigger("change");
				$("#minute").val(arr[4]).trigger("change");
				break;
			}
			case '4': {
				$("#monthOfYear").val(arr[1]).trigger("change");
				$("#dayOfYear").val(arr[2]).trigger("change");
				$("#hour").val(arr[3]).trigger("change");
				$("#minute").val(arr[4]).trigger("change");
				break;
			}
		}
	}
}

function getCostTriggerRule() {
	var ruleType = getCostRuleType();
	var rule = ruleType;
	switch (ruleType) {
		case '0': {
			rule += ":" + $v("hour");
			rule += ":" + $v("minute");
			break;
		}
		case '1': {
			rule += ":" + $v("daysOfWeek");
			rule += ":" + $v("hour");
			rule += ":" + $v("minute");
			break;
		}
		case '2': {
			rule += ":" + $v("daysOfMonth");
			rule += ":" + $v("hour");
			rule += ":" + $v("minute");
			break;
		}
		case '3': {
			rule += ":" + $v("monthOfSession");
			rule += ":" + $v("dayOfSession");
			rule += ":" + $v("hour");
			rule += ":" + $v("minute");
			break;
		}
		case '4': {
			rule += ":" + $v("monthOfYear");
			rule += ":" + $v("dayOfYear");
			rule += ":" + $v("hour");
			rule += ":" + $v("minute");
			break;
		}
	}
	return rule;
}

// 取得频率规则类型
function getCostRuleType() {
	var ruleTypes = document.getElementsByName('type_Trigger');
	var key;
	for (var i = 0; i < ruleTypes.length; i++) {
		if (ruleTypes[i].checked == true) {
			key = ruleTypes[i].value;
			break;
		}
	}
	return key;
}

function triggerChecked() {
	var key = getCostRuleType();
	// 除了AWS启动时规则其他都校验小时，分钟
	if (!checkNull($dom('hour'), 小时必填)) {
		return false;
	}
	if (!checkNull($dom('minute'), 分钟必填)) {
		return false;
	}
	if (key == '1' && !checkDayStr($dom('daysOfWeek'), 每周设置, 1, 7)) {
		return false;
	}
	if (key == '2' && !checkDayStr($dom('daysOfMonth'), 每月设置, 1, 31)) {
		return false;
	}
	return true;
}

function checkDayStr(obj, text, minNum, maxNum) {
	var numbers = obj.value.split(",");
	var mn = 0 + minNum;
	var mx = 0 + maxNum;
	for (var i = 0; i < numbers.length; i++) {
		var num = parseInt(numbers[i]);
		if (isNaN(num)) {
			$.simpleAlert(text + 必须为逗号分割的数字, "info", 2000);
			return false;
		}
		if (num < minNum || num > maxNum) {
			var myInfo = 每周天数字必须在 + minNum + 到 + maxNum + 之内;
			$.simpleAlert(myInfo, "info", 2000);
			return false;
		}
	}
	if (!checkSort(numbers)) {
		$.simpleAlert(请从小到大录入, "info", 2000);
		return false;
	}
	return true;
}

function checkNull(obj, msg) {
	if (obj.value == "") {
		alert(msg);
		obj.focus();
		return false;
	} else {
		return true;
	}
}

// 检测数字
function checkNanN(x) {
	if (!isNaN(x)) {
		return true;
	} else {
		return false;
	}
}

// 检测排序,是否从小到大排列
function checkSort(arryObj) {
	var mn = -1;
	var mx;
	for (var i = 0; i < arryObj.length; i++) {
		if (mn < parseInt(arryObj[i])) {
			mn = parseInt(arryObj[i]);
		} else {
			return false;
		}
	}
	return true;
}

function checkRadio(r, v) {
	for (var i = 0; i < r.length; i++) {
		if (r[i].value == v) {
			r[i].checked = true;
			break;
		}
	}
}

//删除超时提醒
function removeCost(obj, id) {
	var options = {
		title: 提示,
		content: 确定要删除吗,
		model: true,
		onConfirm: function () {
			$(obj).parent().parent().remove();
			//删除隐藏域中的值（保存时以取隐藏域的值）
			var monitoringsStr = $("#monitorings").val();
			var monitoringsArr = JSON.parse(monitoringsStr);
			monitoringsArr = $.grep(monitoringsArr, function (monitoringObj, i) {
				return monitoringObj["id"] != id;
			});
			$("#monitorings").val(JSON.stringify(monitoringsArr));
		}
	};
	$.confirm(options);
}
