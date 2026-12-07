jQuery(document).ready(function () {
	$('#notifyRange').val(notifyRange);
	$('#notifyRangeShow').val(notifyShow);
	if (window.isYijingWechat) {
		$("#notifyRangeShowDiv").html(notifyShowWWOpen);
	}
	if (!window["notifyUsers_Codemirror"]) {
		var contextData = {};
		contextData.data = [];
		contextData.appId = parent.$("#appId").val();
		contextData.processDefId = parent.$("#processDefId").val();
		var options = {
			sid: sessionId,
			inDialog: true,
			defaultValue: $('#notifyUsers').val(),
			contextData: contextData,
			targetWindow: parent.parent,
			id: "notifyUsers"
		}
		$("#notifyUsers").awsFormula(options);
	}
	jQuery("#isNotifyAll").check("option", "checked", isNotifyAll);
	jQuery("#isNotifyInstanceOwner").check("option", "checked", isNotifyInstanceOwner);
	var w = $(".notifyRangeShowPanel").width() - 10;
	$("#notifyRangeShow").width(w);
	$("#notifyRangeShowDiv").width(w - 25);
	//通知范围
	var opts = {
		title: 通知范围,
		width: $(".notifyRangeShowPanel").width(),
		resourceType: "platform.companyAdmin",
		defAssignmentTypes: 'department,user',
		clearField: 'notifyRange',
		isClearData: true,
		okHandler: function () {
			var data = window.frames["id-awsui-win-frm-2013-frmAC_FRAMEDLG"].getSelectedNode();
			if (data && data != false) {
				var datas = data.split(";");
				var ids = "";
				var name = "";
				var nameopendata = "";
				for (var i = 0; i < datas.length; i++) {
					var nodes = datas[i];
					var node = nodes.split("|");
					var type = '';
					var orgtype = node[1];
					if (orgtype == 'user') {
						type = 'U';
						nameopendata += "<ww-open-data type=\"userName\" openid=\"" + node[2] + "\"></ww-open-data>,";
					} else if (orgtype == 'department') {
						type = 'D';
						nameopendata += "<ww-open-data type=\"departmentName\" openid=\"" + node[2] + "\"></ww-open-data>,";
					}
					var val = node[0] + "|" + type + ' ';
					ids += val;
					name = name + node[2] + ",";
				}
				ids = ids.substr(0, ids.length - 1);
				name = name.substr(0, name.length - 1);
				nameopendata = nameopendata.substr(0, nameopendata.length - 1);
				$("#notifyRangeShow").val(name);
				if (window.isYijingWechat) {
					$("#notifyRangeShowDiv").html(nameopendata);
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
				$("#notifyRange").val(ids);
			} else {
				$("#notifyRangeShow").val("");
				$("#notifyRange").val("");
				$("#notifyRangeShowDiv").html("");
			}
			FrmDialog.close();
		}
	};
	$("#notifyRangeShow").acAddress(opts);// 调用ac地址簿
	$(".awsui-buttonedit-wrap .removeAll").css("z-index", "100");
	$("#notifyRangeShowDiv").hover(function () {
		$(this).prev().find(".removeAll").show();
	}, function () {
		$(this).prev().find(".removeAll").hide();
	})
	if (window.isYijingWechat) {
		$(".removeAll").on("click", function () {
			$("#notifyRangeShowDiv").html("");
		});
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

	initEndEventSwitchButton();
});
var isNotifyInstanceOwnerSwBtn;
var isNotifyAllSwBtn;

function initEndEventSwitchButton() {
	//发起者
	isNotifyInstanceOwnerSwBtn = initSwitchButtonsSimpleEndEvent("isNotifyInstanceOwner", isNotifyInstanceOwner);
	//所有参与者
	isNotifyAllSwBtn = initSwitchButtonsSimpleEndEvent("isNotifyAll", isNotifyAll);
	consolePropertiesListClickEvent.init("#endEventContent");
}

function initSwitchButtonsSimpleEndEvent(id, isChecked) {
	var op = getConsolePropertiesListSWStyle();
	var switchBtn = $("#" + id).switchButton(op);
	switchBtn.changeStatus(isChecked);
	var consoleOptTitle = $("div[itemname=" + id + "]").find(".console-opt-title");
	if (isChecked) {
		consoleOptTitle.addClass("console-txt-open");
	} else {
		consoleOptTitle.removeClass("console-txt-open");
	}
	itemBindSwitchNameForExtendAttr(id);
	return switchBtn;
}

//item绑定switch对象
function itemBindSwitchNameForExtendAttr(id) {
	$(".console-item[itemname=" + id + "]").attr("checkboxname", id + "SwBtn");
}