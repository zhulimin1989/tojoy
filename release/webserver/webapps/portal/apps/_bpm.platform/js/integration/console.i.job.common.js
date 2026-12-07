var logSize = 1000;
var totalJobSize;
$(document).ready(function () {
	$(".switch-job-info-panel-content").scroll(function () {
		$("#show-members-popbox").popbox("close");
	});
	
	$("#job-info-title").off("click").on("click", function () {
		$(this).siblings().removeClass('current');
		$(this).addClass('current');
		$("#jobinfo-tab-content").show();
		$("#joblog-tab-content").hide();
		$(".commonpage-bottom-toolbar").show();
		renderInfoEvent();
	});
	$("#job-log-title").off("click").on("click", function () {
		$("#joblog-tab-content").empty();
		$(this).siblings().removeClass('current');
		$(this).addClass('current');
		$("#jobinfo-tab-content").hide();
		$("#joblog-tab-content").show();
		//load log data
		loadScheduleLogData(0, logSize);
		$(".commonpage-bottom-toolbar").hide();
	});
	if (planId == "0" || planId == "") {
		$(".switch-job-info-panel").css("display", "none");
	} else {
		$(".switch-job-info-panel").css("display", "block");
		if (isLog != undefined && isLog != null && isLog == "1") {
			$("#jobinfo-tab-content").hide();
			$("#joblog-tab-content").show();
			$("#job-log-title").click();
		} else {
			$("#job-info-title").click();
		}
	}
	//$(".eachjobdef").hide();
	var jobType = $("input[name='jobGroup']").val();
	if (jobType == 'DEFAULT') {
	} else if (jobType == 'NativeCall') {
	} else if (jobType == 'SQL') {
	} else if (jobType == 'webservice') {
	} else if (jobType == 'http') {
	}
	//保存
	$(".savejobinfobtn").off("click").on("click", function () {
		applySchedule();
	});
	//保存
	$(".executejobinfobtn").off("click").on("click", function () {
		executeSchedule();
	});
	//取消 隐藏sidebar的样式
	$(".canceljobinfobtn").off("click").on("click", function () {
		var that = parent;
		if (parentSideBar == "1") {
			var rightContentFrames = window.top;
		}
		var w = $(window.parent.window).width();
		that.$(".awsui-sidebar").animate({
			'right': '-' + w + 'px'
		}, 1000);
		that.$.mask("close");
	});
	//渲染通知事件 check
	$(".eventshowcls").hide();
	$(".jobeventcheck").check();
	$(".jobeventcheck").on("ifChanged", function () {
		var notificationEvent = "";
		if ($("#notification-success").prop("checked")) {
			notificationEvent += "1,";
		}
		if ($("#notification-fail").prop("checked")) {
			notificationEvent += "2";
		}
		if (notificationEvent != "") {
			$(".eventshowcls").show();
			if ($("#notificationListSel").val() != null) {
				var selectNotification = $("#notificationListSel").val().toString().replace(" ", "");
				frmMain.notificationList.value = selectNotification;//给选择的列表赋值
				//根据选择的列表读取模板
				loadNotificationTemplateData(selectNotification);
			} else {
				frmMain.notificationList.value = "";
				$(".jobNoticeTemplatePanel").empty();
			}
		} else {
			$("#notificationListSel").select2("close");
			//$(".eventshowcls").find(".select2-search__field").focus();//fix bug BugID=51507
			$(".eventshowcls").hide();
		}
	});
	// if (planId == "0" || planId == "") {
	// 	$(".jobidpanel").css("display", "none");
	// } else {
	// 	$(".jobidpanel").css("display", "block").css("width", "300px").css("float", "left").css("color", "#888888").css("padding-left", "10px");
	// 	var html = "ID：" + planId;
	// 	$(".jobidpanel").html(html);
	// }
	renderInfoEvent();
});

function renderInfoEvent() {
	//size
	var infoTabH = $(window).height() - $("#jobinfo-tab-content").offset().top - $(".commonpage-bottom-toolbar").height();
	$("#jobinfo-tab-content").height(infoTabH);
	//job通知相关渲染
	jobNotificationEvent();
}

function jobNotificationEvent() {
	if (planId == "0" || planId == "") {
	} else {
		loadNotificationTemplateData(notificatonListVal);
		if (notificationEvent.indexOf("1") > -1) {
			$("#notification-success").check("check");
		}
		if (notificationEvent.indexOf("2") > -1) {
			$("#notification-fail").check("check");
		}
	}
	if (notificationEvent != undefined && notificationEvent != null && notificationEvent != "") {
		$(".eventshowcls").show();
	} else {
		$(".eventshowcls").hide();
	}
	//渲染通知列表select2
	var width = 200;
	width = $(".job-info-table").width();
	width = (width / 2) - 20;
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
			frmMain.notificationList.value = selectNotification;//给选择的列表赋值
			//根据选择的列表读取模板
			loadNotificationTemplateData(selectNotification);
		} else {
			frmMain.notificationList.value = "";
			$(".jobNoticeTemplatePanel").empty();
		}
		
	});
}

function loadNotificationTemplateData(selectNotification) {
	$.simpleAlert("正在加载，请稍候...", "loading", 2000);
	var sid = $("#sid").val();
	var url = './jd?sid=' + sid + '&cmd=CONSOLE_I_JOB_SCHEDULE_NOTIFICATION_TPL_DATA&t=' + Math.random();
	var params = {
		"notificationList": selectNotification
	};
	awsui.ajax.post(url, params, function (responseObject) {
		$.simpleAlert("close");
		if (responseObject['result'] == 'ok') {
			var mailTplList = responseObject["data"]["mailTplList"];
			var smsTplList = responseObject["data"]["smsTplList"];
			var dingdingTplList = responseObject["data"]["dingdingTplList"];
			var wechatTplList = responseObject["data"]["wechatTplList"];
			var feishuTplList = responseObject["data"]["feishuTplList"];
			renderNotificationTemplate(mailTplList, smsTplList, dingdingTplList, wechatTplList,feishuTplList);
		} else {
			$.simpleAlert(responseObject['msg'], responseObject['result']);
		}
	}, 'json');
}

function renderNotificationTemplate(mailTplList, smsTplList, dingdingTplList, wechatTplList,feishuTplList) {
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
	
	var notificationTemplate = frmMain.notificationTemplate.value;
	var notificationList = frmMain.notificationList.value;
	var notificationFlag = notificatonListVal == notificationList;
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

function loadJsFile(filename, parentContainer) {
	var links = $("<script  type='text/javascript' src='" + filename + "'/>");
	$(parentContainer).after(links);
}

function isInclude(name, type) {
	if (type == "js") {
		var JsFiles = document.getElementsByTagName("script");
		var strPrefix = "";
		name = name.toLowerCase().substring(3);
		for (var i = 0; i < JsFiles.length; i++) {
			var strScriptPath = JsFiles[i].src.toLowerCase();
			if (strScriptPath.indexOf(name) > -1) {
				return true;
			}
		}
	}
	if (type == "css") {
		var CssFiles = document.getElementsByTagName("link");
		var strPrefix = "";
		name = name.toLowerCase().substring(3);
		for (var i = 0; i < CssFiles.length; i++) {
			var strScriptPath1 = CssFiles[i].href.toLowerCase();
			if (strScriptPath1.indexOf(name) > -1) {
				return true;
			}
		}
	}
	return false;
}

function loadScheduleLogData(start, size, moreFlag) {
	if (moreFlag == undefined && moreFlag == null) {
		$.simpleAlert("正在加载，请稍候...", "loading", 2000);
	}
	var sid = $("#sid").val();
	var url = './jd?sid=' + sid + '&cmd=CONSOLE_I_JOB_SCHEDULE_LOGJSON&t=' + Math.random();
	var params = {
		"start": start,
		"size": size,
		"schedules": planId
	};
	awsui.ajax.post(url, params, function (responseObject) {
		if (moreFlag == undefined && moreFlag == null) {
			$.simpleAlert("close");
		}
		if (responseObject['result'] == 'ok') {
			//ajax请求
			var logList = responseObject["data"]["root"];
			totalJobSize = responseObject["data"]["totalRecords"];
			if (logList.length > 0) {
				renderScheduleLogData(logList, start, size);
			} else {
				if ($("#joblog-tab-content").find(".service-timeline-item").length > 0) {
					if ($("#joblog-tab-content").find(".jobloglist_load_more").length > 0) {
						$("#joblog-tab-content").find(".jobloglist_load_more").unbind("mouseenter");
						$("#joblog-tab-content").find(".jobloglist_load_more").addClass("jobloglist_showall_cls").html("已显示全部");
						$("#joblog-tab-content").find(".jobloglist_showall_cls").removeClass("jobloglist_load_more");
					}
					
				} else {
					jobLogNoData();
				}
			}
		} else {
			$.simpleAlert(responseObject['msg'], responseObject['result']);
		}
	}, 'json');
}

function jobLogNoData() {
	$("#joblog-tab-content").empty();
	var nodatahtml = "";
	nodatahtml += '<div class="awsui-message-page">';
	nodatahtml += '<div class="content">';
	nodatahtml += '<span class="icon" message-type="no_content"></span>';
	nodatahtml += '<span class="title">无数据</span>';
	nodatahtml += '</div>';
	nodatahtml += '</div>';
	$("#joblog-tab-content").append(nodatahtml);
	var logContentHeight = $(window).height() - $("#joblog-tab-content").offset().top;
	$("#joblog-tab-content").css("height", logContentHeight + "px");
	awsuiMessagePage();
}

function renderScheduleLogData(logList, start, size) {
	if ((start == undefined || start == "" || start == "0") && logList.length == 0) {
		jobLogNoData();
	}
	//$(".joblog-list-panel").empty();
	var html = "";
	html += '<ul style="padding-left:20px;">';
	if (logList.length > 0) {
		for (var i = 0; i < logList.length; i++) {
			var logInfo = logList[i];
			var info = logInfo.info;
			var rdate = logInfo.rdate;
			var type = logInfo.type;
			var status = logInfo.status;
			var scheduleName = logInfo.scheduleName;
			var translateTriggerRule = logInfo.translateTriggerRule;
			var instName = logInfo.instName;
			html += '<li class="service-timeline-item">';
			html += '	<i class="service-timeline-axis">';
			if (status != "7" && status != "9") {
				html += '	 <i class="awsui-iconfont logokicon">&#xe6d5;</i>';
			} else {
				html += '	 <i class="awsui-iconfont logerroricon">&#xe6d5;</i>';
			}
			html += '	</i> ';
			html += '	<div class="service-timeline-content service-text">';
			html += '	 <h3 class="service-timeline-title">' + rdate + ' ' + type + '定时器：' + scheduleName + '<div class="translate-trigger-rule-cls">' + translateTriggerRule + '</div> ';
			if (instName != "") {
				html += '	 <div class="instname-cls">' + instName + '</div>';
			}
			html += '	 </h3>';
			html += '      <p style="font-size:11px;">' + info + '</p> ';
			html += '    </div>';
			html += '</li>';
		}
	}
	html += '</ul>';
	//加载更多
	if ($(".jobloglist_load_more").length == 0) {
		$("#joblog-tab-content").append(html);
		var loadMoreHtml = "<div class='jobloglist_load_more'>加载更多</div>";
		$("#joblog-tab-content").append(loadMoreHtml);
		//load more event
		$(".jobloglist_load_more").mouseenter(function () {
			//hover时loading效果
			$(".jobloglist_load_more").html("<img src='../commons/img/waiting.gif' style='width:24px;'>");
			setTimeout(function () {
				start = start + size;
				loadScheduleLogData(start, size, "1");
			}, 1000);
		});
	} else {
		$("#joblog-tab-content").find(".jobloglist_load_more").html("加载更多");
		$(".jobloglist_load_more").before(html);
	}
	
	var logContentHeight = $(window).height() - $("#joblog-tab-content").offset().top;
	$("#joblog-tab-content").css("height", logContentHeight + "px");
}