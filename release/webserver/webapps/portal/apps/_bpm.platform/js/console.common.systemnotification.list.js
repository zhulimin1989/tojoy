function renderNotificationTemplate(target, tpls, radios, config) {
	var mailTplList = tpls.mailTplList, smsTplList = tpls.smsTplList, dingdingTplList = tpls.dingdingTplList, wechatTplList = tpls.wechatTplList;
	var feishuTplList = tpls.feishuTplList;
	var mailTplRadio = radios.mailTplRadio, smsTplRadio = radios.smsTplRadio, dingdingTplRadio = radios.dingdingTplRadio, wechatTplRadio = radios.wechatTplRadio;
	var feishuTplRadio = radios.feishuTplRadio;
	var isDelete = config.isDelete, emptyTip = config.emptyTip, ifLogin = config.ifLogin;
	$("#" + target + " .mailTplPanel").empty();
	if (mailTplList != undefined && mailTplList.length > 0) {
		var html = "";
		html += '<table cellspacing="0" cellpadding="0">';
		var deleteHtml = "";
		if (isDelete) {
			deleteHtml = '<div style="display:none" class="selectedDeleteBtn" onclick="deleteSelectedTpl(event,this,\'' + mailTplRadio + '\',\'' + emptyTip + '\');return false;"><i style="color:red" class="awsui-iconfont">&#58918;</i></div>';
		}
		var loginHtml = "";
		if (ifLogin) {
			loginHtml = "<div style='position:absolute;display:inline-block;right:0px'><input type=\"checkbox\" checked id=\"tplloginBtn\"/></div>";
		}
		html += '<tr class="tpl-header-tr mailheadercls"><td style="position:relative">邮件通知模板<div class="selectedMailTpl"></div>' + deleteHtml + loginHtml + '</td><td width="50px" align="right" style="padding-right:15px"><i class="awsui-iconfont hidepanelicon" style="font-size:16px">&#xe718;</i><i class="awsui-iconfont showpanelicon" style="font-size:16px">&#xe716;</i></td></tr>';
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
			html += '<div class="tplname"><input type="radio"  class="awsui-radio" name="' + mailTplRadio + '" id="mailradio_' + id + '"  tplname="' + name + '" value="' + id + '"  defaultFlag="' + isdefault + '"/><label class="awsui-radio-label" for="mailradio_' + id + '">' + name + '</label></div>';
			html += '</td>';
			html += '<td width="50px" align="right" style="padding-right:15px">';
			html += '<i class="awsui-iconfont viewtplicon viewmailicon" mailid="' + id + '"  style="padding-right:15px;font-size:16px" awsui-qtip="预览">&#59170;</i>';
			html += '<i class="awsui-iconfont edittplicon editmailicon" mailid="' + id + '"  awsui-qtip="编辑" style="font-size:16px;">&#58956;</i>';
			html += '</td>';
			html += '</tr>';
		}
		html += '</tbody>';
		html += '</table>';
		$("#" + target + " .mailTplPanel").append(html);
		//$("input[name='" + mailTplRadio + "']").check();
		$("#tplloginBtn").switchButton({
			showtextflag: true,//显示文字
			color: '#009688',//开背景色
			onColor: '#FFFFFF',
			offColor:'#FFFFFF',
			jackColor: '#FFFFFF',
			secondaryColor: '#D9422F',//关背景色
			ontext: "免登录",//开显示文字
			offtext: "登录",//关显示文字
			swwidth: 65,//宽度
			swheight: 17,//高度
			fontSize: 12//字体大小
		});
		$("input[name='" + mailTplRadio + "']").on("ifChecked", function () {
			var tplname = $(this).attr("tplname");
			$("#" + target + " .selectedMailTpl").html(tplname);
			$("#" + target + " .selectedMailTpl").attr("tmpId", $(this).val());
			$(this).parents(".noticeTemplatePanel").find(".selectedDeleteBtn").css("display", "inline-block");
		});
		//mail显示隐藏
		$("#" + target + " .mailheadercls").find(".showpanelicon").show();
		$("#" + target + " .mailheadercls").find(".hidepanelicon").hide();
		$("#" + target + " .mailheadercls").off("click").on("click", function (e) {
			var $target = $(e.target);
			if ($target.hasClass("switchery") || $target.parents(".switchery").length > 0) {
				return;
			}
			var tbody = $("#" + target + " .mailTplPanel").find(".mailtbodycls");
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
		$("#" + target + " .editmailicon").off("click").on("click", function () {
			var mailid = $(this).attr("mailid");
			openUpdateMailTemplate(mailid,target);
		});
		$("#" + target + " .viewmailicon").off("click").on("click", function () {
			var mailid = $(this).attr("mailid");
			openViewMailTemplate(mailid,target);
		});
	}
	$("#" + target + " .smsTplPanel").empty();
	if (smsTplList != undefined && smsTplList.length > 0) {
		var html = "";
		html += '<table cellspacing="0" cellpadding="0">';
		if (isDelete) {
			html += '<tr class="tpl-header-tr smsheadercls"><td>短信通知模板<div class="selectedSmsTpl">emptyTip</div><div style="display:none" class="selectedDeleteBtn" onclick="deleteSelectedTpl(event,this,\'' + smsTplRadio + '\',\'' + emptyTip + '\');return false;"><i style="color:red" class="awsui-iconfont" style="font-size:16px">&#58918;</i></div></td><td align="right" style="padding-right:15px"><i class="awsui-iconfont hidepanelicon" style="font-size:16px">&#xe718;</i><i class="awsui-iconfont showpanelicon" style="font-size:16px">&#xe716;</i></td></tr>';
		} else {
			html += '<tr class="tpl-header-tr smsheadercls"><td>短信通知模板<div class="selectedSmsTpl"></div></td><td align="right" style="padding-right:15px"><i class="awsui-iconfont hidepanelicon" style="font-size:16px">&#xe718;</i><i class="awsui-iconfont showpanelicon" style="font-size:16px">&#xe716;</i></td></tr>';
		}
		html += '<tbody class="smstbodycls">';
		for (var i = 0; i < smsTplList.length; i++) {
			var info = smsTplList[i];
			var id = info.id;
			var name = info.name;
			var isdefault = info.isDefault == 0 ? 1 : 0;
			html += '<tr class="each-sms-row each-tpl-row">';
			html += '<td>';
			html += '<div class="tplname"><input type="radio"  class="awsui-radio" name="' + smsTplRadio + '" id="smsradio_' + id + '" tplname="' + name + '" value="' + id + '" defaultFlag="' + isdefault + '"/><label class="awsui-radio-label" for="smsradio_' + id + '">' + name + '</label></div>';
			html += '</td>';
			html += '<td width="60px" align="right" style="padding-right:15px">';
			html += '<i class="awsui-iconfont  viewsmsicon viewtplicon" smsid="' + id + '" style="font-size:16px;padding-right:15px;">&#59170;</i>';
			html += '<i class="awsui-iconfont editsmsicon edittplicon"  smsid="' + id + '" style="font-size:16px;">&#58956;</i>';
			html += '</td>';
			html += '</tr>';
		}
		html += '</tbody>';
		html += '</table>';
		$("#" + target + " .smsTplPanel").append(html);
		$("input[name='" + smsTplRadio + "']").on("ifChecked", function () {
			var tplname = $(this).attr("tplname");
			$("#" + target + " .selectedSmsTpl").html(tplname);
			$(this).parents(".noticeTemplatePanel").find(".selectedDeleteBtn").css("display", "inline-block");
		});
		//sms显示隐藏
		$("#" + target + " .smsheadercls").find(".showpanelicon").show();
		$("#" + target + " .smsheadercls").find(".hidepanelicon").hide();
		$("#" + target + " .smsheadercls").off("click").on("click", function () {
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
		$("#" + target + " .editsmsicon").off("click").on("click", function () {
			var smsid = $(this).attr("smsid");
			openUpdateSmsTemplate(smsid,target);
		});
		$("#" + target + " .viewsmsicon").off("click").on("click", function () {
			var smsid = $(this).attr("smsid");
			openViewSmsTemplate(smsid,target);
		});
	}
	$("#" + target + " .dingTplPanel").empty();
	if (dingdingTplList != undefined && dingdingTplList.length > 0) {
		var html = "";
		html += '<table cellspacing="0" cellpadding="0">';
		html += '<tr class="tpl-header-tr dingheadercls"><td>钉钉通知<div class="selectedDingTpl"></div></td><td align="right" style="padding-right:15px"><i class="awsui-iconfont hidepanelicon" style="font-size:16px">&#xe718;</i><i class="awsui-iconfont showpanelicon" style="font-size:16px">&#xe716;</i></td></tr>';
		html += '<tbody class="dingtbodycls">';
		for (var i = 0; i < dingdingTplList.length; i++) {
			var info = dingdingTplList[i];
			var id = info.id;
			var name = info.name;
			name = "使用";
			html += '<tr class="each-ding-row each-tpl-row">';
			html += '<td>';
			html += '<div class="tplname"><input type="radio"  class="awsui-radio" name="' + dingdingTplRadio + '" id="dingradio_' + id + '" tplname="' + name + '" value="' + id + '" defaultFlag="1"/><label class="awsui-radio-label" for="dingradio_' + id + '">' + name + '</label></div>';
			html += '</td>';
			html += '<td width="40px">';
			//html += '<i class="awsui-iconfont viewtplicon" style="padding-right:5px;">&#59170;</i>';
			//html += '<i class="awsui-iconfont edittplicon">&#58956;</i>';
			html += '</td>';
			html += '</tr>';
		}
		html += '</tbody>';
		html += '</table>';
		$("#" + target + " .dingTplPanel").append(html);
		$("input[name='" + dingdingTplRadio + "']").on("ifChanged", function () {
			var tplname = $(this).attr("tplname");
			$("#" + target + " .selectedDingTpl").html(tplname);
		});
		//sms显示隐藏
		$("#" + target + " .dingheadercls").find(".showpanelicon").hide();
		$("#" + target + " .dingheadercls").find(".hidepanelicon").show();
		$("#" + target + " .dingTplPanel").find(".dingtbodycls").hide();
		$("#" + target + " .dingheadercls").off("click").on("click", function () {
			var tbody = $("#" + target + " .dingTplPanel").find(".dingtbodycls");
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
	$("#" + target + " .wechatTplPanel").empty();
	if (wechatTplList != undefined && wechatTplList.length > 0) {
		var html = "";
		html += '<table cellspacing="0" cellpadding="0">';
		html += '<tr class="tpl-header-tr wechatheadercls"><td>微信通知<div class="selectedWechatTpl"></div></td><td  align="right" style="padding-right:15px"><i class="awsui-iconfont hidepanelicon" style="font-size:16px">&#xe718;</i><i class="awsui-iconfont showpanelicon" style="font-size:16px">&#xe716;</i></td></tr>';
		html += '<tbody class="wechattbodycls">';
		for (var i = 0; i < wechatTplList.length; i++) {
			var info = wechatTplList[i];
			var id = info.id;
			var name = info.name;
			name = "使用";
			html += '<tr class="each-wechat-row each-tpl-row">';
			html += '<td>';
			html += '<div class="tplname"><input type="radio"  class="awsui-radio" name="' + wechatTplRadio + '" id="wechatradio_' + id + '" tplname="' + name + '" value="' + id + '" defaultFlag="1"/><label class="awsui-radio-label" for="wechatradio_' + id + '">' + name + '</label></div>';
			html += '</td>';
			html += '<td width="40px">';
			//html += '<i class="awsui-iconfont viewtplicon" style="padding-right:5px;">&#59170;</i>';
			//html += '<i class="awsui-iconfont edittplicon">&#58956;</i>';
			html += '</td>';
			html += '</tr>';
		}
		html += '</tbody>';
		html += '</table>';
		$("#" + target + " .wechatTplPanel").append(html);
		//$("input[name='" + wechatTplRadio + "']").check();
		$("input[name='" + wechatTplRadio + "']").on("ifChanged", function () {
			var tplname = $(this).attr("tplname");
			$("#" + target + " .selectedWechatTpl").html(tplname);
		});
		//sms显示隐藏
		$("#" + target + " .wechatheadercls").find(".showpanelicon").hide();
		$("#" + target + " .wechatheadercls").find(".hidepanelicon").show();
		$("#" + target + " .wechatTplPanel").find(".wechattbodycls").hide();
		$("#" + target + " .wechatheadercls").off("click").on("click", function () {
			var tbody = $("#" + target + " .wechatTplPanel").find(".wechattbodycls");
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
	$("#" + target + " .feishuTplPanel").empty();
	if (feishuTplList != undefined && feishuTplList.length > 0) {
		var html = "";
		html += '<table cellspacing="0" cellpadding="0">';
		html += '<tr class="tpl-header-tr feishuheadercls"><td>飞书通知<div class="selectedFeishuTpl"></div></td><td  align="right" style="padding-right:15px"><i class="awsui-iconfont hidepanelicon" style="font-size:16px">&#xe718;</i><i class="awsui-iconfont showpanelicon" style="font-size:16px">&#xe716;</i></td></tr>';
		html += '<tbody class="feishutbodycls">';
		for (var i = 0; i < feishuTplList.length; i++) {
			var info = feishuTplList[i];
			var id = info.id;
			var name = info.name;
			name = "使用";
			html += '<tr class="each-feishu-row each-tpl-row">';
			html += '<td>';
			html += '<div class="tplname"><input type="radio"  class="awsui-radio" name="' + feishuTplRadio + '" id="feishuradio_' + id + '" tplname="' + name + '" value="' + id + '" defaultFlag="1"/><label class="awsui-radio-label" for="feishuradio_' + id + '">' + name + '</label></div>';
			html += '</td>';
			html += '<td width="40px">';
			html += '</td>';
			html += '</tr>';
		}
		html += '</tbody>';
		html += '</table>';
		$("#" + target + " .feishuTplPanel").append(html);
		$("input[name='" + feishuTplRadio + "']").on("ifChanged", function () {
			var tplname = $(this).attr("tplname");
			$("#" + target + " .selectedFeishuTpl").html(tplname);
		});
		//sms显示隐藏
		$("#" + target + " .feishuheadercls").find(".showpanelicon").hide();
		$("#" + target + " .feishuheadercls").find(".hidepanelicon").show();
		$("#" + target + " .feishuTplPanel").find(".feishutbodycls").hide();
		$("#" + target + " .feishuheadercls").off("click").on("click", function () {
			var tbody = $("#" + target + " .feishuTplPanel").find(".feishutbodycls");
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
}

function openUpdateMailTemplate(id,target) {
	var opt = {
		url: "./w?sid=" + $("#sid").val() + "&cmd=com.actionsoft.apps.addons.mail_GET_EMAIL_TEMPLATE_PAGE&id=" + id,
		title: "修改模板",
		closeText: "收起",
		width: "70%",
		isMode: true,
		duration: "slow",
		color: "#fff",
		iframeId: "templatePage"
	};
	initSidebar(target,opt);
	
}

function openViewMailTemplate(id,target) {
	var opt = {
		url: "./w?sid=" + $("#sid").val() + "&cmd=com.actionsoft.apps.addons.mail_GET_EMAIL_PREVIEW_TEMPLATE_PAGE&id=" + id,
		title: "预览模板",
		closeText: "收起",
		width: "70%",
		isMode: true,
		duration: "slow",
		color: "#fff",
		iframeId: "templatePreviewPage"
	};
	initSidebar(target,opt);
}

function openUpdateSmsTemplate(id,target) {
	var opt ={
		url: "./w?sid=" + $("#sid").val() + "&cmd=com.actionsoft.apps.addons.sms_template_info_page&id=" + id,
		title: "修改模板",
		closeText: "收起",
		width: "70%",
		isMode: true,
		duration: "slow",
		color: "#fff",
		iframeId: "templatePage"
	};
	initSidebar(target,opt);
}

function openViewSmsTemplate(id,target) {
	var opt ={
		url: "./w?sid=" + $("#sid").val() + "&cmd=com.actionsoft.apps.addons.sms_preview_template&id=" + id,
		title: "预览模板",
		closeText: "收起",
		width: "70%",
		isMode: true,
		duration: "slow",
		color: "#fff",
		iframeId: "templatePreviewPage"
	};
	initSidebar(target,opt);
}
function initSidebar(target,opt) {
	if(typeof (target)!="undefined"&&target=="dataTrigger-notifyTpl"){
		$.openSidebar(opt);
	}else{
		window.top.$.openSidebar(opt);
	}
}
function deleteSelectedTpl(e, obj, tmpName, tip) {
	$(obj).prev().html(tip);
	$(obj).prev().attr("tmp", "");
	$("input[name='" + tmpName + "']").check("uncheck");
	$(obj).hide();
	e.preventDefault();
	e.stopPropagation();
}