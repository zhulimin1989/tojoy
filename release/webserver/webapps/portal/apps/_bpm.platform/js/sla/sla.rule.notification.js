var notificatonList;
$(function () {
});

function setSlaNotification(obj) {
	registerSlaNotificatonEvent(obj);
	$("#notificationForm")[0].reset();
	$("#sla-notification-dlg").dialog({
		title: "SLA通知列表", model: true, draggable: true, width: 550, height: 400,
		buttons: [{
			text: "保存", cls: "blue", handler: function () {
				//处理保存dialog
				var pobj = $(obj).parents(".sla-alarm-box");
				var p = $(obj).parents(".sla-alarm-box").find(".rule-title-left p");
				var add = p.find("input").attr("type") == 'text';
				var notificationlist = $("#notificationListSel").val();
				var notificationtpl = "";
				if (notificationlist != null && notificationlist != "") {
					//选中的通知模板
					var selectedNotificationTemplate = "";
					$("input[name='mailradiogroup']").each(function (i, ele) {
						if ($(ele).prop("checked")) {
							selectedNotificationTemplate += "mail:" + $(ele).val() + ",";
						}
					});
					$("input[name='smsradiogroup']").each(function (i, ele) {
						if ($(ele).prop("checked")) {
							selectedNotificationTemplate += "sms:" + $(ele).val() + ",";
						}
					});
					$("input[name='dingradiogroup']").each(function (i, ele) {
						if ($(ele).prop("checked")) {
							selectedNotificationTemplate += "ding:" + $(ele).val() + ",";
						}
					});
					$("input[name='wechatradiogroup']").each(function (i, ele) {
						if ($(ele).prop("checked")) {
							selectedNotificationTemplate += "wechat:" + $(ele).val() + ",";
						}
					});

					$("input[name='feishuradiogroup']").each(function (i, ele) {
						if ($(ele).prop("checked")) {
							selectedNotificationTemplate += "feishu:" + $(ele).val() + ",";
						}
					});
					if (selectedNotificationTemplate.length > 0) {
						selectedNotificationTemplate = selectedNotificationTemplate.substring(0, selectedNotificationTemplate.length - 1);
					}
					notificationtpl = selectedNotificationTemplate;
				}
				
				if (!add) {
					awsui.ajax.request({
						url: "./jd",
						data: {
							sid: $("#sid").val(),
							cmd: "CONSOLE_SLA_ALARM_CONF",
							data: awsui.encode({
								name: p.find("input").val(),
								notificationlist: notificationlist,
								notificationtpl: notificationtpl
							}),
							op: "SlaNotification"
						},
						ok: function () {
							pobj.find(".notificationlist").val(notificationlist);
							pobj.find(".notificationtpl").val(notificationtpl);
						},
						err: function () {
							window.location.reload(true);
						}
					});
				} else {
					//
				}
				$("#sla-notification-dlg").dialog("close");
				
			}
		},
			{
				text: "关闭", handler: function () {
					$("#sla-notification-dlg").dialog("close");
				}
			}
			/*,
			{
				text: "清除选中的模板", cls: 'leftalign', handler: function () {
					$("input[name='mailradiogroup']").each(function (i, ele) {
						$(ele).check("option", "checked", false);
					});
					$("input[name='smsradiogroup']").each(function (i, ele) {
						$(ele).check("option", "checked", false);
					});
					$("input[name='dingradiogroup']").each(function (i, ele) {
						$(ele).check("option", "checked", false);
					});
					$("input[name='wechatradiogroup']").each(function (i, ele) {
						$(ele).check("option", "checked", false);
					});
				}
			}*/
		],
		onClose: function () {
			$(".jobNoticeTemplatePanel").empty();
			notificationForm.notificationTemplate.value = "";
			notificationForm.notificationList.value = "";
		}
	});
	$(".awsui-dialog .dlg-content").css("margin", "0px");
	$(".awsui-dialog .dlg-content").css("border", "none");
	$(".awsui-dialog .dlg-title").css("margin-bottom", "5px");
}

function registerSlaNotificatonEvent(obj) {
	getNotificationListData(obj);
}

function getNotificationListData(obj) {
	var params = {};
	var sid = $("#sid").val();
	var url = './jd?sid=' + sid + '&cmd=CONSOLE_SLA_ALARM_NOTIFICATION_LIST';
	awsui.ajax.post(url, params, function (responseObject) {
		if (responseObject['result'] == 'ok') {
			notificatonList = responseObject["data"]["notificationList"];
			renderSlaNotificationListSel(obj);
		} else {
			$.simpleAlert(responseObject['msg'], responseObject['result']);
		}
	}, 'json');
}

function renderSlaNotificationListSel(obj) {
	
	//渲染通知列表select2
	var width = 500;
	var notificationOpt = {
		width: width,
		separator: ",",
		data: notificatonList,
		allowClear: true,
		placeholder: "请选择系统通知列表",
		multiple: false
	};
	//通知列表事件
	var notificationSelect2 = $("#notificationListSel").select2(notificationOpt);
	notificationSelect2.on("change", function (e) {
		if ($("#notificationListSel").val() != null) {
			var selectNotification = $("#notificationListSel").val().toString().replace(" ", "");
			document.notificationForm.notificationList.value = selectNotification;//给选择的列表赋值
			//根据选择的列表读取模板
			loadNotificationTemplateData(obj, selectNotification);
		} else {
			document.notificationForm.notificationList.value = "";
			$(".jobNoticeTemplatePanel").empty();
		}
	});
	var notificationtpl = $(obj).parents(".sla-alarm-box").find(".notificationtpl").val();
	var notificationlist = $(obj).parents(".sla-alarm-box").find(".notificationlist").val();
	if (notificationlist == null || notificationlist == "") {
		$("#notificationListSel").val("").trigger("change");
	} else {
		$("#notificationListSel").val(notificationlist).trigger("change");
		notificationForm.notificationTemplate.value = notificationtpl;
		notificationForm.notificationList.value = notificationlist;
	}
	
	
}

function loadNotificationTemplateData(obj, selectNotification) {
	var sid = $("#sid").val();
	var url = './jd?sid=' + sid + '&cmd=CONSOLE_SLA_NOTIFICATION_TPL_DATA&t=' + Math.random();
	var params = {
		"notificationList": selectNotification
	};
	awsui.ajax.post(url, params, function (responseObject) {
		if (responseObject['result'] == 'ok') {
			var mailTplList = responseObject["data"]["mailTplList"];
			var smsTplList = responseObject["data"]["smsTplList"];
			var dingdingTplList = responseObject["data"]["dingdingTplList"];
			var wechatTplList = responseObject["data"]["wechatTplList"];
			var feishuTplList = responseObject["data"]["feishuTplList"];
			renderNotificationTemplate(obj, mailTplList, smsTplList, dingdingTplList, wechatTplList,feishuTplList);
		} else {
			$.simpleAlert(responseObject['msg'], responseObject['result']);
		}
	}, 'json');
}

function renderNotificationTemplate(pobj, mailTplList, smsTplList, dingdingTplList, wechatTplList,feishuTplList) {
	$(".mailTplPanel").empty();
	if (mailTplList != undefined && mailTplList.length > 0) {
		var html = "";
		html += '<table cellspacing="0" cellpadding="0">';
		html += '<tr class="tpl-header-tr mailheadercls"><td>邮件通知模板<div class="selectedMailTpl"></div></td><td width="40" align="right"><i class="awsui-iconfont hidepanelicon">&#xe718;</i><i class="awsui-iconfont showpanelicon">&#xe716;</i></td></tr>';
		html += '<tbody class="mailtbodycls">';
		for (var i = 0; i < mailTplList.length; i++) {
			var info = mailTplList[i];
			var id = info.id;
			var name = info.name;
			var isdefault = info.isdefault;
			var isvalid = info.valid;
			var checkedFlag = false;
			html += '<tr class="each-mail-row each-tpl-row">';
			html += '<td>';
			html += '<div class="tplname"><input type="radio"  class="awsui-radio" name="mailradiogroup" id="mailradio_' + id + '"  tplname="' + name + '" value="' + id + '"  defaultFlag="' + isdefault + '"/><label class="awsui-radio-label" for="mailradio_' + id + '">' + name + '</label></div>';
			html += '</td>';
			html += '<td width="40">';
			html += '<i class="awsui-iconfont viewtplicon viewmailicon" mailid="' + id + '"  style="padding-right:15px;" awsui-qtip="预览">&#59170;</i>';
			html += '<i class="awsui-iconfont edittplicon editmailicon" mailid="' + id + '"  awsui-qtip="编辑" >&#58956;</i>';
			html += '</td>';
			html += '</tr>';
		}
		html += '</tbody>';
		html += '</table>';
		$(".mailTplPanel").append(html);
		$("input[name='mailradiogroup']").check();
		$("input[name='mailradiogroup']").on("ifChanged", function () {
			var tplname = $(this).attr("tplname");
			$(".selectedMailTpl").html("（" + tplname + "）");
		});
		//mail显示隐藏
		$(".mailheadercls").find(".showpanelicon").show();
		$(".mailheadercls").find(".hidepanelicon").hide();
		$(".mailheadercls").off("click").on("click", function () {
			var tbody = $(".mailTplPanel").find(".mailtbodycls");
			if (tbody.is(":visible") == true) {
				tbody.hide();
				$(this).find(".showpanelicon").hide();
				$(this).find(".hidepanelicon").show();
			} else {
				tbody.show();
				$(this).find(".showpanelicon").show();
				$(this).find(".hidepanelicon").hide();
			}
		});
		$(".editmailicon").off("click").on("click", function () {
			var mailid = $(this).attr("mailid");
			openUpdateMailTemplate(mailid);
		});
		$(".viewmailicon").off("click").on("click", function () {
			var mailid = $(this).attr("mailid");
			openViewMailTemplate(mailid);
		});
	}
	$(".smsTplPanel").empty();
	if (smsTplList != undefined && smsTplList.length > 0) {
		var html = "";
		html += '<table cellspacing="0" cellpadding="0">';
		html += '<tr class="tpl-header-tr smsheadercls"><td>短信通知模板<div class="selectedSmsTpl"></div></td><td width="40" align="right"><i class="awsui-iconfont hidepanelicon">&#xe718;</i><i class="awsui-iconfont showpanelicon">&#xe716;</i></td></tr>';
		html += '<tbody class="smstbodycls">';
		for (var i = 0; i < smsTplList.length; i++) {
			var info = smsTplList[i];
			var id = info.id;
			var name = info.name;
			var isdefault = info.isDefault;
			html += '<tr class="each-sms-row each-tpl-row">';
			html += '<td>';
			html += '<div class="tplname"><input type="radio"  class="awsui-radio" name="smsradiogroup" id="smsradio_' + id + '" tplname="' + name + '" value="' + id + '" defaultFlag="' + isdefault + '"/><label class="awsui-radio-label" for="smsradio_' + id + '">' + name + '</label></div>';
			html += '</td>';
			html += '<td width="40">';
			html += '<i class="awsui-iconfont  viewsmsicon viewtplicon" smsid="' + id + '" style="padding-right:15px;">&#59170;</i>';
			html += '<i class="awsui-iconfont editsmsicon edittplicon"  smsid="' + id + '" >&#58956;</i>';
			html += '</td>';
			html += '</tr>';
		}
		html += '</tbody>';
		html += '</table>';
		$(".smsTplPanel").append(html);
		$("input[name='smsradiogroup']").check();
		$("input[name='smsradiogroup']").on("ifChanged", function () {
			var tplname = $(this).attr("tplname");
			$(".selectedSmsTpl").html("（" + tplname + "）");
		});
		//sms显示隐藏
		$(".smsheadercls").find(".showpanelicon").show();
		$(".smsheadercls").find(".hidepanelicon").hide();
		$(".smsheadercls").off("click").on("click", function () {
			var tbody = $(".smsTplPanel").find(".smstbodycls");
			if (tbody.is(":visible") == true) {
				tbody.hide();
				$(this).find(".showpanelicon").hide();
				$(this).find(".hidepanelicon").show();
			} else {
				tbody.show();
				$(this).find(".showpanelicon").show();
				$(this).find(".hidepanelicon").hide();
			}
		});
		$(".editsmsicon").off("click").on("click", function () {
			var smsid = $(this).attr("smsid");
			openUpdateSmsTemplate(smsid);
		});
		$(".viewsmsicon").off("click").on("click", function () {
			var smsid = $(this).attr("smsid");
			openViewSmsTemplate(smsid);
		});
	}
	$(".dingTplPanel").empty();
	if (dingdingTplList != undefined && dingdingTplList.length > 0) {
		var html = "";
		html += '<table cellspacing="0" cellpadding="0">';
		html += '<tr class="tpl-header-tr dingheadercls"><td>钉钉通知<div class="selectedDingTpl"></div></td><td width="40" align="right"><i class="awsui-iconfont hidepanelicon">&#xe718;</i><i class="awsui-iconfont showpanelicon">&#xe716;</i></td></tr>';
		html += '<tbody class="dingtbodycls">';
		for (var i = 0; i < dingdingTplList.length; i++) {
			var info = dingdingTplList[i];
			var id = info.id;
			var name = info.name;
			name = "使用";
			html += '<tr class="each-ding-row each-tpl-row">';
			html += '<td>';
			html += '<div class="tplname"><input type="radio"  class="awsui-radio" name="dingradiogroup" id="dingradio_' + id + '" tplname="' + name + '" value="' + id + '" defaultFlag="1"/><label class="awsui-radio-label" for="dingradio_' + id + '">' + name + '</label></div>';
			html += '</td>';
			html += '<td width="40">';
			//html += '<i class="awsui-iconfont viewtplicon" style="padding-right:5px;">&#59170;</i>';
			//html += '<i class="awsui-iconfont edittplicon">&#58956;</i>';
			html += '</td>';
			html += '</tr>';
		}
		html += '</tbody>';
		html += '</table>';
		$(".dingTplPanel").append(html);
		$("input[name='dingradiogroup']").check();
		$("input[name='dingradiogroup']").on("ifChanged", function () {
			var tplname = $(this).attr("tplname");
			$(".selectedDingTpl").html("（" + tplname + "）");
		});
		//sms显示隐藏
		$(".dingheadercls").find(".showpanelicon").hide();
		$(".dingheadercls").find(".hidepanelicon").show();
		$(".dingTplPanel").find(".dingtbodycls").hide();
		$(".dingheadercls").off("click").on("click", function () {
			var tbody = $(".dingTplPanel").find(".dingtbodycls");
			if (tbody.is(":visible") == true) {
				tbody.hide();
				$(this).find(".showpanelicon").hide();
				$(this).find(".hidepanelicon").show();
			} else {
				tbody.show();
				$(this).find(".showpanelicon").show();
				$(this).find(".hidepanelicon").hide();
			}
		});
	}
	$(".wechatTplPanel").empty();
	if (wechatTplList != undefined && wechatTplList.length > 0) {
		var html = "";
		html += '<table cellspacing="0" cellpadding="0">';
		html += '<tr class="tpl-header-tr wechatheadercls"><td>微信通知<div class="selectedWechatTpl"></div></td><td width="40" align="right"><i class="awsui-iconfont hidepanelicon">&#xe718;</i><i class="awsui-iconfont showpanelicon">&#xe716;</i></td></tr>';
		html += '<tbody class="wechattbodycls">';
		for (var i = 0; i < wechatTplList.length; i++) {
			var info = wechatTplList[i];
			var id = info.id;
			var name = info.name;
			name = "使用";
			html += '<tr class="each-wechat-row each-tpl-row">';
			html += '<td>';
			html += '<div class="tplname"><input type="radio"  class="awsui-radio" name="wechatradiogroup" id="wechatradio_' + id + '" tplname="' + name + '" value="' + id + '" defaultFlag="1"/><label class="awsui-radio-label" for="wechatradio_' + id + '">' + name + '</label></div>';
			html += '</td>';
			html += '<td width="40">';
			//html += '<i class="awsui-iconfont viewtplicon" style="padding-right:5px;">&#59170;</i>';
			//html += '<i class="awsui-iconfont edittplicon">&#58956;</i>';
			html += '</td>';
			html += '</tr>';
		}
		html += '</tbody>';
		html += '</table>';
		$(".wechatTplPanel").append(html);
		$("input[name='wechatradiogroup']").check();
		$("input[name='wechatradiogroup']").on("ifChanged", function () {
			var tplname = $(this).attr("tplname");
			$(".selectedWechatTpl").html("（" + tplname + "）");
		});
		//sms显示隐藏
		$(".wechatheadercls").find(".showpanelicon").hide();
		$(".wechatheadercls").find(".hidepanelicon").show();
		$(".wechatTplPanel").find(".wechattbodycls").hide();
		$(".wechatheadercls").off("click").on("click", function () {
			var tbody = $(".wechatTplPanel").find(".wechattbodycls");
			if (tbody.is(":visible") == true) {
				tbody.hide();
				$(this).find(".showpanelicon").hide();
				$(this).find(".hidepanelicon").show();
			} else {
				tbody.show();
				$(this).find(".showpanelicon").show();
				$(this).find(".hidepanelicon").hide();
			}
		});
	}

	//feishu
	$(".feishuTplPanel").empty();
	if (feishuTplList != undefined && feishuTplList.length > 0) {
		var html = "";
		html += '<table cellspacing="0" cellpadding="0">';
		html += '<tr class="tpl-header-tr feishuheadercls"><td>飞书通知<div class="selectedFeishuTpl"></div></td><td width="40" align="right"><i class="awsui-iconfont hidepanelicon">&#xe718;</i><i class="awsui-iconfont showpanelicon">&#xe716;</i></td></tr>';
		html += '<tbody class="feishutbodycls">';
		for (var i = 0; i < feishuTplList.length; i++) {
			var info = feishuTplList[i];
			var id = info.id;
			var name = info.name;
			name = "使用";
			html += '<tr class="each-feishu-row each-tpl-row">';
			html += '<td>';
			html += '<div class="tplname"><input type="radio"  class="awsui-radio" name="feishuradiogroup" id="feishuradio_' + id + '" tplname="' + name + '" value="' + id + '" defaultFlag="1"/><label class="awsui-radio-label" for="feishuradio_' + id + '">' + name + '</label></div>';
			html += '</td>';
			html += '<td width="40">';
			//html += '<i class="awsui-iconfont viewtplicon" style="padding-right:5px;">&#59170;</i>';
			//html += '<i class="awsui-iconfont edittplicon">&#58956;</i>';
			html += '</td>';
			html += '</tr>';
		}
		html += '</tbody>';
		html += '</table>';
		$(".feishuTplPanel").append(html);
		$("input[name='feishuradiogroup']").check();
		$("input[name='feishuradiogroup']").on("ifChanged", function () {
			var tplname = $(this).attr("tplname");
			$(".selectedFeishuTpl").html("（" + tplname + "）");
		});
		//sms显示隐藏
		$(".feishuheadercls").find(".showpanelicon").hide();
		$(".feishuheadercls").find(".hidepanelicon").show();
		$(".feishuTplPanel").find(".feishutbodycls").hide();
		$(".feishuheadercls").off("click").on("click", function () {
			var tbody = $(".feishuTplPanel").find(".feishutbodycls");
			if (tbody.is(":visible") == true) {
				tbody.hide();
				$(this).find(".showpanelicon").hide();
				$(this).find(".hidepanelicon").show();
			} else {
				tbody.show();
				$(this).find(".showpanelicon").show();
				$(this).find(".hidepanelicon").hide();
			}
		});
	}


	var notificationTemplate = notificationForm.notificationTemplate.value;
	var notificationList = notificationForm.notificationList.value;
	var notificationFlag = $(pobj).next(".notificationlist").val() == notificationList;
	if (notificationTemplate != "" && notificationFlag) {
		$("input[name='mailradiogroup']").each(function (i, ele) {
			var eachid = $(ele).val();
			var tplname = $(ele).attr("tplname");
			if (notificationTemplate.indexOf(eachid) > -1) {
				$(ele).check("option", "checked", true);
				$(".selectedMailTpl").html("（" + tplname + "）");
			}
		});
		$("input[name='smsradiogroup']").each(function (i, ele) {
			var eachid = $(ele).val();
			var tplname = $(ele).attr("tplname");
			if (notificationTemplate.indexOf(eachid) > -1) {
				$(ele).check("option", "checked", true);
				$(".selectedSmsTpl").html("（" + tplname + "）");
			}
		});
		$("input[name='dingradiogroup']").each(function (i, ele) {
			var eachid = $(ele).val();
			var tplname = $(ele).attr("tplname");
			if (notificationTemplate.indexOf(eachid) > -1) {
				$(ele).check("option", "checked", true);
				$(".selectedDingTpl").html("（" + tplname + "）");
			}
		});
		$("input[name='wechatradiogroup']").each(function (i, ele) {
			var eachid = $(ele).val();
			var tplname = $(ele).attr("tplname");
			if (notificationTemplate.indexOf(eachid) > -1) {
				$(ele).check("option", "checked", true);
				$(".selectedWechatTpl").html("（" + tplname + "）");
			}
		});

		$("input[name='feishuradiogroup']").each(function (i, ele) {
			var eachid = $(ele).val();
			var tplname = $(ele).attr("tplname");
			if (notificationTemplate.indexOf(eachid) > -1) {
				$(ele).check("option", "checked", true);
				$(".selectedFeishuTpl").html("（" + tplname + "）");
			}
		});

	} else {
		$("input[name='mailradiogroup']").each(function (i, ele) {
			var tplname = $(ele).attr("tplname");
			if ($(ele).attr("defaultflag") == "1") {
				$(ele).check("option", "checked", true);
				$(".selectedMailTpl").html("（" + tplname + "）");
			} else {
				$(ele).check("option", "checked", false);
			}
		});
		$("input[name='smsradiogroup']").each(function (i, ele) {
			var tplname = $(ele).attr("tplname");
			if ($(ele).attr("defaultflag") == "0") {
				$(ele).check("option", "checked", true);
				$(".selectedSmsTpl").html("（" + tplname + "）");
			} else {
				$(ele).check("option", "checked", false);
			}
		});
		$("input[name='dingradiogroup']").each(function (i, ele) {
			var tplname = $(ele).attr("tplname");
			if ($(ele).attr("defaultflag") == "1") {
				$(ele).check("option", "checked", true);
				$(".selectedDingTpl").html("（" + tplname + "）");
			} else {
				$(ele).check("option", "checked", false);
			}
		});
		$("input[name='wechatradiogroup']").each(function (i, ele) {
			var tplname = $(ele).attr("tplname");
			if ($(ele).attr("defaultflag") == "1") {
				$(ele).check("option", "checked", true);
				$(".selectedWechatTpl").html("（" + tplname + "）");
			} else {
				$(ele).check("option", "checked", false);
			}
		});

		$("input[name='feishuradiogroup']").each(function (i, ele) {
			var tplname = $(ele).attr("tplname");
			if ($(ele).attr("defaultflag") == "1") {
				$(ele).check("option", "checked", true);
				$(".selectedFeishuTpl").html("（" + tplname + "）");
			} else {
				$(ele).check("option", "checked", false);
			}
		});
	}
}

$(document).ready(function () {
});

function openUpdateMailTemplate(id) {
	var sid = $("#sid").val();
	$.openSidebar({
		url: "./w?sid=" + sid + "&cmd=com.actionsoft.apps.addons.mail_GET_EMAIL_TEMPLATE_PAGE&id=" + id,
		title: "修改模板",
		closeText: "收起",
		width: "80%",
		isMode: true,
		duration: "slow",
		color: "#fff",
		iframeId: "templatePage"
	});
}

function openViewMailTemplate(id) {
	var sid = $("#sid").val();
	$.openSidebar({
		url: "./w?sid=" + sid + "&cmd=com.actionsoft.apps.addons.mail_GET_EMAIL_PREVIEW_TEMPLATE_PAGE&id=" + id,
		title: "预览模板",
		closeText: "收起",
		width: "80%",
		isMode: true,
		duration: "slow",
		color: "#fff",
		iframeId: "templatePreviewPage"
	});
}

function openUpdateSmsTemplate(id) {
	var sid = $("#sid").val();
	$.openSidebar({
		url: "./w?sid=" + sid + "&cmd=com.actionsoft.apps.addons.sms_template_info_page&id=" + id,
		title: "修改模板",
		closeText: "收起",
		width: "80%",
		isMode: true,
		duration: "slow",
		color: "#fff",
		iframeId: "templatePage"
	});
}

function openViewSmsTemplate(id) {
	var sid = $("#sid").val();
	$.openSidebar({
		url: "./w?sid=" + sid + "&cmd=com.actionsoft.apps.addons.sms_preview_template&id=" + id,
		title: "预览模板",
		closeText: "收起",
		width: "80%",
		isMode: true,
		duration: "slow",
		color: "#fff",
		iframeId: "templatePreviewPage"
	});
}


