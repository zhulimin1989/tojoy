$(function () {
	checkNotifyContent();
	//页面加载完毕后触发change事件
	$("select[name='auditMenuName']").change();
	$("#auditMenuName").select2({minimumResultsForSearch: -1});
	$("#userTasksInput").select2({
		multiple: true,
		data: userTaskIdsData
	});
	initSelectDown();
	$("#notice").check("check");
	$("input[name='messageType']").on("ifChanged", function () {
		$("#t_taskTitle").hide();
		if ($(this).attr("id") == "notice") {
			$("#notify-notifyTpl .noticeTemplatePanel").hide();
			$("#t_taskTitle").show();
		} else if ($(this).attr("id") == "mail") {
			$("#notify-notifyTpl .noticeTemplatePanel").hide();
			$("#notify-notifyTpl .mailTplPanel").show();
			if ($("input[name='notify-mailradiogroup']:checked").length == 0) {
				$("input[name='notify-mailradiogroup'][defaultflag='1']").check("check");
			}
		} else if ($(this).attr("id") == "message") {
			$("#notify-notifyTpl .noticeTemplatePanel").hide();
			$("#notify-notifyTpl .smsTplPanel").show();
			if ($("input[name='notify-smsradiogroup']:checked").length == 0) {
				$("input[name='notify-smsradiogroup'][defaultflag='1']").check("check");
			}
		} else if ($(this).attr("id") == "enterpriseWechat") {
			$("#notify-notifyTpl .noticeTemplatePanel").hide();
			$("#notify-notifyTpl .wechatTplPanel").show();
			// $("#wechatradio_jobwechat").check("check");
			if ($("input[name='notify-wechatradiogroup']:checked").length == 0) {
				$("input[name='notify-wechatradiogroup'][defaultflag='1']").check("check");
			}
		} else if ($(this).attr("id") == "dingTalk") {
			$("#notify-notifyTpl .noticeTemplatePanel").hide();
			$("#notify-notifyTpl .dingTplPanel").show();
			// $("#dingradio_jobding").check("check");
			if ($("input[name='notify-dingdingradiogroup']:checked").length == 0) {
				$("input[name='notify-dingdingradiogroup'][defaultflag='1']").check("check");
			}
		} else if ($(this).attr("id") == "feishu") {
			$("#notify-notifyTpl .noticeTemplatePanel").hide();
			$("#notify-notifyTpl .feishuTplPanel").show();
			// $("#feishuradio_jobfeishu").check("check");
			if ($("input[name='notify-feishuradiogroup']:checked").length == 0) {
				$("input[name='notify-feishuradiogroup'][defaultflag='1']").check("check");
			}
		}
	});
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
		target: $("div[name=messageUserDiv]"),
		inputId: "messageUser2",
		data: null
	});
});
var messagePolicyList = {};
var userTasksInputList = {};

function checkNotifyContent() {
	if ($("#listMessageTable").find(".datas_list_content_row").length == 0) {//无数据
		$("#no-notify-data").show();
		$("#notifyPolicy_list").hide();
		$("#toolbar-notifyPolicy").css("overflow", "hidden");
	} else {
		$("#no-notify-data").hide();
		$("#notifyPolicy_list").show();
		$("#toolbar-notifyPolicy").css("overflow", "hidden");
	}
}

function initSelectDown() {
	messagePolicyList = {
		btnId: "messagePolicyBtn",
		name: "请选择通知范围",
		type: "radio",//单选类型的
		active: true,
		width: 200,
		direction: "right",
		popbox: {
			width: 200,
			dataList: []
		},
		callback: function (btnId, item) {
			$("#" + btnId).find(".console-menu-btn-txt").text(item.find('.title').text());
			var id = item.attr("id");
			$("#messagePolicy").val(id);
			if (id == -2) {//指定节点的已办人员
				$('#userTasksInputBtn').css("visibility", "visible");
				$('#menu12').hide();
				$('#menu13').hide();
			} else if (id == -1) {//指定的用户
				$('#userTasksInputBtn').css("visibility", "hidden");
				$('#menu12').show();
				$('#menu13').hide();
			} else if (id == -100) {//自定义事件
				if(window.isDingDingDaRuntime){
					openUpgradeService("Java事件");
					return;
				}
				$('#userTasksInputBtn').css("visibility", "hidden");
				$('#menu12').hide();
				$('#menu13').show();
			} else {
				$('#menu12').hide();
				$('#userTasksInputBtn').css("visibility", "hidden");
				$('#menu13').hide();
			}
		}
	};
	$("#messagePolicy option").each(function () {
		if ($(this).attr("value") != '') {
			var data = {};
			data.id = $(this).attr("value");
			data.name = $(this).html();
			messagePolicyList.popbox.dataList.push(data);
		}
	});
	userTasksInputList = {
		btnId: "userTasksInputBtn",
		name: "发送至",
		type: "checkbox",//单选类型的
		active: true,
		direction: "right",
		width: 200,
		popbox: {
			title: "勾选发送节点",
			selectAllBtn:true,
			width: 380,
			dataList: []
		},
		callback: function (btnId, checkboxIdArr) {
			var nameArr = [];
			var idArr = [];
			$.each(this.popbox.dataList, function (i, el) {
				$.each(checkboxIdArr, function (j, item) {
					var id = item.substring(item.indexOf("_") + 1, item.length);
					if (id == el.id) {
						nameArr.push(el.name);
						idArr.push(el.id);
					}
				});
			});
			if (nameArr.length == 0) {
				$('#' + btnId).find('.console-menu-btn-txt').text("发送至");
			} else {
				$.unique(idArr);//去重
				$('#' + btnId).find('.console-menu-btn-txt').text(nameArr[0] + "(" + idArr.length + ")");
			}
			$("#userTasksInput").val(idArr).trigger("change");
		}
	};
	$("#userTasksInput option").each(function () {
		if ($(this).attr("value") != '') {
			var data = {};
			data.id = $(this).attr("value");
			data.name = $(this).html();
			userTasksInputList.popbox.dataList.push(data);
		}
	});
	$('#messagePolicySelectDown').downSelect([
		messagePolicyList,
		userTasksInputList
	]);
	$('#userTasksInputBtn').css("visibility", "hidden");
}

function changeAuditMenuName(obj) {
	if (obj.value == "adhoc") {
		$("#taskTitle").val("[" + 沟通完毕 + "]:@username(@taskTarget(@taskid))" + 的沟通任务 + ":@taskTitle," + 办理完毕);
		if (window["taskTitle_Codemirror"]) {
			window["taskTitle_Codemirror"].setValue("[" + 沟通完毕 + "]:@username(@taskTarget(@taskid))" + 的沟通任务 + ":@taskTitle," + 办理完毕);
		}
	} else {
		$("#taskTitle").val("[" + 任务通知 + "]:@taskTitle," + 已办理完毕);
		if (window["taskTitle_Codemirror"]) {
			window["taskTitle_Codemirror"].setValue("[" + 任务通知 + "]:@taskTitle," + 已办理完毕);
		}
		$("#messagePolicy").val("");
		if (messagePolicyList.popbox && messagePolicyList.popbox.dataList) {
			var messagePolicyDataList = messagePolicyList.popbox.dataList;
			for (var i = 0; i < messagePolicyDataList.length; i++) {
				var d = messagePolicyDataList[i];
				if (d.id == "-3") {
					d.active = false;
					$("#messagePolicyBtn").find(".console-menu-btn-txt").text(d.name);
					d.disabled = true;
				} else {
					d.active = false;
					d.disabled = false;
				}
			}
			$("#messagePolicyBtn").find(".console-menu-btn-txt").text("请选择通知范围");
			$("#messagePolicyBtn").find(".console-menu-btn-txt").attr("id", "");
			$('#menu12').hide();
			$('#menu13').hide();
		}
		if (userTasksInputList.popbox && userTasksInputList.popbox.dataList) {
			var userTasksInputDataList = userTasksInputList.popbox.dataList;
			for (var i = 0; i < userTasksInputDataList.length; i++) {
				var d = userTasksInputDataList[i];
				d.active = false;
			}
			$("#userTasksInputBtn").find(".console-menu-btn-txt").text("发送至");
			$("#userTasksInputBtn").find(".console-menu-btn-txt").attr("id", "");
			$('#userTasksInputBtn').css("visibility", "hidden");
		}
	}
	$("#messagePolicy option").each(function () {
		if (isIE()) {
			if (obj.value == "adhoc") {
				if ($(this).val() == "-3") {
					if ($(this).parent().hasClass('ieflag')) {
						$(this).unwrap();
					}
				} else {
					if (!$(this).parent().hasClass('ieflag')) {
						$(this).wrap("<span class='ieflag' style='display: none'></span>");
					}
				}
			} else {
				if ($(this).val() == "-3") {
					if (!$(this).parent().hasClass('ieflag')) {
						$(this).wrap("<span class='ieflag' style='display: none'></span>");
					}
				} else {
					if ($(this).parent().hasClass('ieflag')) {
						$(this).unwrap();
					}
				}
			}
		} else {
			if (obj.value == "adhoc") {
				$(this).val() == "-3" ? $(this).show() : $(this).hide();
			} else {
				$(this).val() == "-3" ? $(this).hide() : $(this).show();
			}
		}
	});
	try {
		if (obj.value == "adhoc") { //只有一个沟通时赋值
			$("#messagePolicy").val(-3).trigger("change");
			var messagePolicyDataList = messagePolicyList.popbox.dataList;
			for (var i = 0; i < messagePolicyDataList.length; i++) {
				var d = messagePolicyDataList[i];
				if (d.id == "-3") {
					d.active = true;
					$("#messagePolicyBtn").find(".console-menu-btn-txt").text(d.name);
					$("#messagePolicyBtn").find(".console-menu-btn-txt").attr("id", d.id);
					d.disabled = false;
				} else {
					d.active = false;
					d.disabled = true;
				}
			}
		}
	} catch (e) {
	}
}

function isIE() {
	if (!!window.ActiveXObject || "ActiveXObject" in window)
		return true;
	else
		return false;
}

function changeMessageAction(form) {
	if (form.messagePolicy.value == -2) {//指定节点的已办人员
		$('#userTasksInputBtn').css("visibility", "visible");
		$('#menu12').hide();
		$('#menu13').hide();
	} else if (form.messagePolicy.value == -1) {//指定的用户
		$('#userTasksInputBtn').css("visibility", "hidden");
		$('#menu12').show();
		$('#menu13').hide();
	} else if (form.messagePolicy.value == -100) {//自定义事件
		$('#userTasksInputBtn').css("visibility", "hidden");
		$('#menu12').hide();
		$('#menu13').show();
	} else {
		$('#menu12').hide();
		$('#userTasksInputBtn').css("visibility", "hidden");
		$('#menu13').hide();
	}
	if ($("select[name='auditMenuName']").val() == "adhoc") {
		$("#messageUser").val("adhoc");
	} else {
		$("#messageUser").val("");
	}
}

function openmailtree(form, mail_target, mycmd) {
	form.cmd.value = mycmd;
	form.groupstylevalue.value = '';
	form.mail_target.value = mail_target;
	form.mail_user.value = form.messageUser.value;
	var iHeight = 380;
	var iWidth = 660;
	var iTop = (window.screen.availHeight - 30 - iHeight) / 2;
	//获得窗口的垂直位置;
	var iLeft = (window.screen.availWidth - 10 - iWidth) / 2;
	//获得窗口的水平位置;
	window.open('../commons/wait.htm', 'openmailtree', 'left=' + iLeft + ',top=' + iTop + ',width=' + iWidth + ',height=' + iHeight + ',location=no,menubar=no,toolbar=no,status=no,directories=no,scrollbars=no,resizable=no');
	form.target = "openmailtree";
	form.submit();
	return false;
}

//新写或加新方法整理到此对象中
var notifyPolicyRender = {
	resstCodemirror: function () {
		if (window["taskTitle_Codemirror"]) {
			window["taskTitle_Codemirror"].setValue("[" + 任务通知 + "]:@taskTitle," + 已办理完毕);
			window["messageUser2_Codemirror"].setValue("");
		}
	},
	openAdd: function (title) {
		notifyPolicyRender.resetFormArea();
		var height = $(window).height() - 50;
		$("#notifyPolicy-detail-dialog").dialog({
			height: height,
			title: title,
			onClose: function () {
				notifyPolicyRender.resstCodemirror();
				
			},
			buttons: [
				{
					text: '确定', cls: "blue", handler: function () {
						notifyPolicyRender.add();
						parent.enableAll();
					}
				},
				{
					text: '取消', handler: function () {
						$("#taskTitle").val("[" + 任务通知 + "]:@taskTitle," + 已办理完毕);
						notifyPolicyRender.resstCodemirror();
						$("#notifyPolicy-detail-dialog").dialog("close");
						parent.enableAll();
					}
				}
			]
		});
		setTimeout(function () {
			window["taskTitle_Codemirror"].refresh();
			window["messageUser2_Codemirror"].refresh();
		}, 100);
		parent.disableAll();
	},
	edit: function (obj, index) {
		var json = JSON.parse($(obj).closest("tr").find("input[name=messageModel]").val());
		$("#auditMenuName").val(json.auditMenuName).trigger("change");
		changeAuditMenuName($("#auditMenuName")[0]);
		$("input[name=messageType][value='" + json.notifyType + "']").check("check");
		if (json.notifyType == "") {
			$("#notify-notifyTpl .noticeTemplatePanel").hide();
			$("#notify-notifyTpl .mailTplPanel").hide();
			$("#notify-notifyTpl .smsTplPanel").hide();
			$("#notify-notifyTpl .wechatTplPanel").hide();
			$("#notify-notifyTpl .dingTplPanel").hide();
		} else if (json.notifyType == "mail") {
			$("#notify-notifyTpl .noticeTemplatePanel").hide();
			$("#notify-notifyTpl .mailTplPanel").show();
		} else if (json.notifyType == "message") {
			$("#notify-notifyTpl .noticeTemplatePanel").hide();
			$("#notify-notifyTpl .smsTplPanel").show();
		} else if (json.notifyType == "enterpriseWechat") {
			$("#notify-notifyTpl .noticeTemplatePanel").hide();
			$("#notify-notifyTpl .wechatTplPanel").show();
			$("input[name='notify-wechatradiogroup']").check("check");
		} else if (json.notifyType == "dingTalk") {
			$("#notify-notifyTpl .noticeTemplatePanel").hide();
			$("#notify-notifyTpl .dingTplPanel").show();
			$("input[name='notify-dingdingradiogroup']").check("check");
		} else if (json.notifyType == "feishu") {
			$("#notify-notifyTpl .noticeTemplatePanel").hide();
			$("#notify-notifyTpl .feishuTplPanel").show();
			$("input[name='notify-feishuradiogroup']").check("check");
		}
		//changeMessageType($("#messageType")[0]);
		if (json.rangeType == "Users") {
			json.messagePolicy = -1
		} else if (json.rangeType == "Tasks") {
			$("#userTasksInput").val(json.range.split(",")).trigger("change");
			json.messagePolicy = -2
		} else {
			json.messagePolicy = json.rangeType;
		}
		$("#messagePolicy").val(json.messagePolicy).trigger("change");
		if (json.rangeType == "Users") {
			$("#messageUser").val(json.range);
			addressAtFx.setVal(
				$("div[name=messageUserDiv]"),
				{value: json.range}
			);
		} else {
			$("#messageUser").val("");
			addressAtFx.setVal(
				$("div[name=messageUserDiv]"),
				{value: ""}
			);
		}
		var messagePolicyDataList = messagePolicyList.popbox.dataList;
		for (var i = 0; i < messagePolicyDataList.length; i++) {
			var d = messagePolicyDataList[i];
			if (d.id == json.messagePolicy) {
				d.active = true;
				$("#messagePolicyBtn").find(".console-menu-btn-txt").text(d.name);
				$("#messagePolicyBtn").find(".console-menu-btn-txt").attr("id", d.id);
			} else {
				d.active = false;
			}
		}
		var userTasksInputDataList = userTasksInputList.popbox.dataList;
		var activeArr = [];
		var activeIdArr = [];
		for (var i = 0; i < userTasksInputDataList.length; i++) {
			var d = userTasksInputDataList[i];
			if (json.range.indexOf(d.id) > -1) {
				d.active = true;
				activeArr.push(d.name);
				activeIdArr.push(d.id);
			} else {
				d.active = false;
			}
		}
		if (activeArr.length > 0) {
			$("#userTasksInputBtn").find(".console-menu-btn-txt").text(activeArr[0] + "(" + activeArr.length + ")");
			$("#userTasksInputBtn").find(".console-menu-btn-txt").attr("id", activeIdArr.join(","));
		} else {
			$("#userTasksInputBtn").find(".console-menu-btn-txt").text("发送至");
			$("#userTasksInputBtn").find(".console-menu-btn-txt").attr("id", "");
		}
		$("#taskTitle").val(json.notifyTitle);
		initFormulaEditor(json.notifyTitle, window["taskTitle_Codemirror"]);
		$("#notifyPolicy_mailNo").val(json.mailTemplate);
		$("#notify_msgTemplate").val(json.msgTemplate);
		if (json.mailTemplate != '') {
			$("input[name='notify-mailradiogroup'][value='" + json.mailTemplate + "']").check("check");
		} else {
			$("input[name='notify-mailradiogroup']").check("uncheck");
		}
		if (json.msgTemplate != '') {
			$("input[name='notify-smsradiogroup'][value='" + json.msgTemplate + "']").check("check");
		} else {
			$("input[name='notify-smsradiogroup']").check("uncheck");
		}
		$("#notify_className").val(json.className);
		var height = $(window).height() - 50;
		$("#notifyPolicy-detail-dialog").dialog({
			height: height,
			title: 修改,
			onClose: function () {
				if ($("#id-awsui-win-frm-2013address_dialog").is(":visible")) {
					$("#id-awsui-win-frm-2013address_dialog").remove();
				}
			},
			buttons: [
				{
					text: 确定, cls: "blue", handler: function () {
						notifyPolicyRender.save(index);
					}
				},
				{
					text: 取消, handler: function () {
						$("#notifyPolicy-detail-dialog").dialog("close");
					}
				}
			]
		});
		setTimeout(function () {
			window["messageUser2_Codemirror"].refresh();
			window["taskTitle_Codemirror"].refresh();
		}, 100);
	},
	add: function () {
		var data = this.getData();
		if (data === false) {
			return;
		}
		this.buildTableHtml(data, false);
		notifyPolicyRender.resstCodemirror();
	},
	save: function (index) {
		var data = this.getData();
		if (data === false) {
			return;
		}
		for (var i = 0, size_i = data.length; i < size_i; i++) {
			var datum = data[i];
			if (datum.name == "listMessageMaxNum") {
				datum.value = index;
				break;
			}
		}
		this.buildTableHtml(data, true, index);
		$("#notify_button1").show();
		$("#notify_button2").data("index", null);
		$("#notify_button2").hide();
	},
	getData: function () {
		var frmMessage = $dom('frmMessage');
		var notifyType = $("input[name='messageType']:checked").val();
		if (notifyType == "mail") {
			if ($("input[name='notify-mailradiogroup']:checked").length == 0) {
				$.simpleAlert("[" + 邮件模板 + "]" + 不允许为空, "info");
				return false;
			}
			$("#notifyPolicy_mailNo").val($("input[name='notify-mailradiogroup']:checked").val());
		} else if (notifyType == "message") {
			if ($("input[name='notify-smsradiogroup']:checked").length == 0) {
				$.simpleAlert("[" + 短信模板 + "]" + 不允许为空, "info");
				return false;
			}
			$("#notify_msgTemplate").val($("input[name='notify-smsradiogroup']:checked").val());
		}
		if (frmMessage.messagePolicy.value == "") {
			$.simpleAlert("[" + 通知范围 + "]" + 不允许为空, "info");
			return false;
		}
		if ($("select[name='auditMenuName']").val() != "adhoc") {
			if ($("select[name='messagePolicy']").val() == '-100') {
				if ($("#notify_className").val() == "") {
					$.simpleAlert("[" + Java类名 + "]" + 不允许为空, "info");
					return false;
				}
			} else if ($("select[name='messagePolicy']").val() != '-3') {
				if (($("#userTasksInput").val() == null || $("#userTasksInput").val() == "") && $dom('menu12').style.display == 'none') {
					$.simpleAlert("[" + 发送至 + "]" + 不允许为空, "info");
					return false;
				}
				if ($("#messageUser2").val() == "" && $dom('userTasksInputBtn').style.display == 'none') {
					$.simpleAlert("[" + 发送至 + "]" + 不允许为空, "info");
					return false;
				}
			}
		}
		$("#messageUser").val($("#messageUser2").val());
		var taskTitle = $("#taskTitle").val();
		if (taskTitle == null || taskTitle == "") {
			$.simpleAlert("[" + 通知标题 + "]" + 不允许为空, "info");
			return false;
		}
		try {
			frmMessage.stepList.value = $("#userTasksInput").val();
		} catch (e) {
		}
		frmMessage.userTaskList.value = JSON.stringify(parent.BPMNBiz.getTasksList("userTask,"));
		return $('#frmMessage').serializeArray();
	},
	buildTableHtml: function (data, isEdit, index) {
		var frmMessage = $dom('frmMessage');
		$.ajax({
			type: "POST",
			url: "./w?sid=" + $("#sid").val() + '&cmd=CONSOLE_M_PROCESS_USERTASK_MESSAGE_CREATE',
			data: data,
			success: function (msg) {
				if (isEdit) {
					$(msg).replaceAll($("#listMessageTable .datas_list_content_row[index=" + index + "]"));
				} else {
					$('#listMessageTable').append(msg);
					$("#listMessageMaxNum").val(parseInt($('#listMessageMaxNum').val()) + 1);
				}
				checkNotifyContent();
				$("#notifyPolicy-detail-dialog").dialog("close");
			}
		});
	},
	resetFormArea: function () {
		$("#taskTitle").css("width", "100%");
		$("input[name=messageType][id='notice']").check("check");
		$("input[name='notify-mailradiogroup']").check("uncheck");
		$("input[name='notify-smsradiogroup']").check("uncheck");
		frmMessage.reset();
		$("#userTasksInput").val("").trigger("change");
		$('#frmMessage input[type=checkbox]').removeAttr('checked');
		//重新渲染一下checkbox
		$("#listMessageTable :checkbox").each(function () {
			if ($(this).is(":visible") == true) {
				$(this).check();
			}
		});
		var messagePolicyDataList = messagePolicyList.popbox.dataList;
		for (var i = 0; i < messagePolicyDataList.length; i++) {
			var data = messagePolicyDataList[i];
			if (data.active) {
				data.active = false;
			}
		}
		$("#messagePolicyBtn").find(".console-menu-btn-txt").text("请选择通知范围");
		$("#messagePolicyBtn").find(".console-menu-btn-txt").attr("id", "");
		$('#menu12').hide();
		$('#menu13').hide();
		var userTasksInputListDataList = userTasksInputList.popbox.dataList;
		for (var i = 0; i < userTasksInputListDataList.length; i++) {
			var data = userTasksInputListDataList[i];
			if (data.active) {
				data.active = false;
			}
		}
		$("#userTasksInputBtn").find(".console-menu-btn-txt").text("请选择发送至");
		$("#userTasksInputBtn").find(".console-menu-btn-txt").attr("id", "");
		$('#userTasksInputBtn').css("visibility", "hidden");
		$("#menu12").hide();
		$("#menu13").hide();
		$("#auditMenuName").val("").trigger("change");
		$("#notice").check("check");
		$("#notify-notifyTpl .noticeTemplatePanel").hide();
	},
	remove: function (obj) {
		var options = {
			title: 提示,
			content: 确定要删除吗,
			model: true,
			onConfirm: function () {
				jQuery(obj).parents(".datas_list_content_row").remove();
				checkNotifyContent();
			}
		};
		$.confirm(options);
	}
}

function doAddMessage() {
}

function changeMessageType(obj) {
	if (obj.value == 'mail' || obj.value == 'email') {
		$('#mailZone1').show();
		$('#notifyTitleTrid').hide();
		$('#notifyPolicy_msgTemplateIDTr').hide();
	} else if (obj.value == "message") {
		$('#mailZone1').hide();
		$('#notifyTitleTrid').hide();
		$('#notifyPolicy_msgTemplateIDTr').show();
	} else {
		$('#mailZone1').hide();
		$('#notifyTitleTrid').show();
		$('#notifyPolicy_msgTemplateIDTr').hide();
	}
}

/*填充通知hidden*/
function initMessage() {
	var messageModelArray = new Array();
	$('#listMessageTable tr').each(function (index, element) {
		var messageModel = $(element).find('input[name=messageModel]');
		if (messageModel.length != 0) {
			messageModelArray.push(messageModel.val());
		}
	});
	$("#notifyPolicys").val('[' + messageModelArray.toString() + ']');
}
