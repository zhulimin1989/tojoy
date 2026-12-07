//=======================扩展按钮===========================
var butcolor; //按钮颜色对象
$(document).ready(function () {
	if (buttonOpType == "DW") {
		$("#processState").hide();
	}
	initBtnDlg();
	$("#butColorShow").keyup(function () {
		if ($.trim($("#butColorShow").val()) != '') {
			$("#colorContent input[type=radio]").check("uncheck");
			$("#butColor").val($.trim($("#butColorShow").val()));
		}
	});
	$("#colorContent input[type=radio]").on("ifChecked", function () {
		$("#butColorShow").val('');
		$("#butColor").val($(this).val());
	});
	consolePropertiesListClickEvent.init("#processState,#initisSaveForm,#dwExtendBtnInit");
	$("#toolbar-button").css("height", window.innerHeight - 42);
});

/*初始化扩展按钮边界页面*/
var activeTypeDataList = [{id: "Java", name: "Java", active: true}, {id: "JavaScript", name: "JavaScript"}];
var butTargetDataList = [{id: "b_Form", name: "Form提交", val: "Form提交", active: true}, {id: "b_Ajax", val: "Ajax", name: "Ajax"}];
var targetDataList = [{id: "target_blank", name: "新窗口", val: "_blank", active: true}, {id: "target_self", name: "当前窗口", val: "_self"}, {id: "target_parent", name: "父窗口", val: "_parent"}];
var showPositionDataList = [{id: "show", name: "显示在工具栏", active: true}, {id: "more", name: "显示在菜单中"}];
var isSaveFormSwitch, doOrdinarySwitch, doneSwitch, addSignSwitch, cirReadSwitch, noticeSwitch, afterOverProSwitch, shareProSwitch, allStatusSwitch;

function initBtnDlg() {
	if(window.isDingDingDaRuntime){
		$("#butExec").on("focus", function () {
			openUpgradeService("Java事件");
			$(this).blur();
		});
	}
	$('#btnActionType-console-menu').downSelect([ // 每行对应的按钮列表
			{
				btnId: "btnActionTypeBtn",
				type: "radio",
				active: true,
				popbox: {
					width: 140,
					dataList: activeTypeDataList
				},
				callback: function (btnId, item, data) { //回调函数
					if (data.id == 'JavaScript') {
						$("#butExec").off("focus");
						$(".java_op,.java_ajax").hide();
						$(".widnow_style").hide();
						$('#butExec').attr('placeholder', 'JavaScript源码，代码使用双引号，例：alert("hello");');
					} else {
						if(window.isDingDingDaRuntime){
							$("#butExec").on("focus", function () {
								openUpgradeService("Java事件");
								$(this).blur();
							});
						}
						$(".java_op").show();
						if ($("#butTarget").val() == 'Ajax') {
							$(".widnow_style").hide();
							$(".java_ajax").show();
						} else {
							$(".java_ajax").hide();
							$(".widnow_style").show();
						}
						$('#butExec').attr('placeholder', 抽象类 + ':com.actionsoft.bpms.bpmn.engine.listener.ValueListener');
					}
					$("#btnActionType").val(data.id);
					$('#' + btnId).find('.console-menu-btn-txt').text(item.find('.title').text());
				}
			}
		]
	);
	$('#btnStyle-console-menu').downSelect([ // 每行对应的按钮列表
			{
				btnId: "butTargetBtn",
				type: "radio",
				active: true,
				popbox: {
					width: 100,
					dataList: butTargetDataList
				},
				callback: function (btnId, item, data) { //回调函数
					if (data.id == 'b_Ajax') {
						$(".java_ajax").show();
						$(".widnow_style").hide();
						$("#targetBtn").css("visibility", "hidden");
					} else {
						$(".java_ajax").hide();
						$(".widnow_style").show();
						$("#targetBtn").css("visibility", "visible");
					}
					$("#butTarget").val(data.val);
					$('#' + btnId).find('.console-menu-btn-txt').text(item.find('.title').text());
				}
			}, {
				btnId: 'colorBtn',
				domId: "colorContent",
				name: "白色",
			active: true,
			popbox: {
				width: 100
			},
				callback: function (btnId, item) { //回调函数
					if (!$("#" + item.attr("id")).is(':visible')) {
						var text = "";
						if ($.trim($("#butColorShow").val()) != '') {
							text = $.trim($("#butColorShow").val());
						} else {
							var id = $("#colorContent input[type=radio]:checked").attr("id");
							text = $("#colorContent label[for=" + id + "]").html();
						}
						$('#' + btnId).find('.console-menu-btn-txt').text(text);
					}
				}
			},
			{
				btnId: "showPositionBtn",
				type: "radio",
				active: true,
				popbox: {
					width: 130,
					dataList: showPositionDataList
				},
				callback: function (btnId, item, data) { //回调函数
					$("#showPosition").val(data.id);
					if (data.id == 'show') {
						$("#colorBtn").show();
					} else {
						$("#colorBtn").hide();
					}
					$('#' + btnId).find('.console-menu-btn-txt').text(item.find('.title').text());
				}
			}, {
			btnId: "targetBtn",
			type: "radio",
			width: 94,
			active: true,
			popbox: {
				width: 100,
				dataList: targetDataList
			},
			callback: function (btnId, item, data) { //回调函数
				if (data.val == '_blank') {
					$(".widnow_style").show();
				} else {
					$(".widnow_style").hide();
				}
				$("#target").val(data.val);
				$('#' + btnId).find('.console-menu-btn-txt').text(item.find('.title').text());
			}
		}
		]
	);
	$("#btnActionType-console-menu").show();
	$("#btnStyle-console-menu").show();
	var op = getConsolePropertiesListSWStyle(function () {
	});
	doOrdinarySwitch = $("#doOrdinary").switchButton(op);
	doOrdinarySwitch.changeStatus(true);
	doneSwitch = $("#done").switchButton(op);
	addSignSwitch = $("#addSign").switchButton(op);
	cirReadSwitch = $("#cirRead").switchButton(op);
	noticeSwitch = $("#btnNotice").switchButton(op);
	afterOverProSwitch = $("#afterOverPro").switchButton(op);
	shareProSwitch = $("#sharePro").switchButton(op);
	allStatusSwitch = $("#allStatus").switchButton(op);
	isSaveFormSwitch = $("#isSaveForm").switchButton(op);
}

function authBut(sid, id, resource) {
	var dlg = FrmDialog.open({
		title: '权限',
		width: 800,
		height: window.innerHeight * 0.8,
		url: "./w",
		data: {
			sid: sid,
			cmd: "CLIENT_COMMON_AC_ACTION_OPEN",
			resourceId: id,
			resourceType: resource
		},
		buttons: [{
			text: 添加,
			cls: "blue",
			handler: function () {
				dlg.win().saveAC();
			}
		}, {
			text: 关闭,
			handler: function () {
				dlg.close();
			}
		}]
	});
}

function targetChange(target) {
	$dom("tstyle").style.display = target == STYLE_FORM ? "" : "none";
	$dom("rstyle").style.display = target == STYLE_FORM ? "none" : "";
	$dom("wstyle").style.display = target == STYLE_FORM && $v("target") == '_blank' ? "" : "none";
}

function isBlank(blank) {
	$dom("wstyle").style.display = $v("butTarget") == STYLE_FORM && blank == '_blank' ? "" : "none";
}

function checkCls() {
	if ($('#btnActionType').val() == 'Java') {
		var data = {
			sid: jQuery("input[name='sid']").get(0).value,
			cmd: "CONSOLE_M_PROCESS_USERTASK_BUTTON_EXEC_CHECK",
			butExec: $v("butExec"),
			appId: $("#appId").val()
		};
		jQuery.ajax({
			type: "POST",
			url: "./w",
			data: data,
			success: function (msg) {
				if (msg != "") {
					$.simpleAlert(msg, "info", "3000");
					$("#butExec").focus();
				}
			}
		});
	}
}

function selectChecked(form) {
	var x = "";
	for (var i = 0; i < form.elements.length; i++) {
		if ((true == form.elements[i].checked)
			&& (form.elements[i].type == 'checkbox')
			&& (form.elements[i].id != "isSave")) {
			x = (x + " " + form.elements[i].value);
		}
	}
	return x;
}

function checkNullIllegal(value, name) {
	if (value == "NO!SAVE" || value == "NO!TRANS") {
		return true;
	}
	if (value == "" && name != 执行动作) {
		$.simpleAlert("[" + name + "]" + 不允许为空, "info", 2000);
		return false;
	}
	if ($('#btnActionType option:selected').val() == 'Java') {
		if (checkSymbols(value)) {
			$.simpleAlert("[" + name + "]" + 不允许包含特殊符号 + "<br/>" + 不能包含 + "|'\"。、，+*/%^=\\!&:;~`#<>$", "info", 2000,
				{
					model: true
				});
			return false;
		}
	}
	return true;
}

var modobj; // 要修改的行对象
function saveButton() {
	if (jQuery('#butExec').val().indexOf("'") != -1) {
		$.simpleAlert("[" + 执行动作代码不允许包含单引号 + "：'", "info", 2000,
			{
				model: true
			});
		return false;
	}
	if (!checkNullIllegal($v("butName"), 名称)) {
		return;
	}
	if (!checkNullIllegal($v("butExec"), 执行动作)) {
		return;
	}
	if ($("#btnActionType").val() != 'JavaScript' && jQuery('#butTarget').val() != 'Ajax') {
		if (jQuery('#target').val() == '_blank') {
			if ($.trim($v("t")) == '') {
				$.simpleAlert("[" + 窗口外观 + "]" + 标题 + 不允许为空, "info", 2000);
				return;
			}
			var reg = new RegExp("^[1-9][0-9]*$");
			if (!reg.test(jQuery('#h').val())) {
				$.simpleAlert("[" + 窗口外观 + "]" + 的高度请填写正整数, "info", 2000);
				return;
			}
			if (!reg.test(jQuery('#w').val())) {
				$.simpleAlert("[" + 窗口外观 + "]" + 的宽度请填写正整数, "info", 2000);
				return;
			}
		} else {
			setWstyle();
		}
	} else {
		setWstyle();
	}
	var buttonModelUUID = '';
	// 向服务器发送cmd,请求一个UUID
	jQuery.ajax({
		type: "POST",
		async: false,
		url: './jd?sid=' + jQuery("input[name='sid']").get(0).value
		+ '&cmd=CONSOLE_M_PROCESS_USERTASK_BUTTON_SAVE',
		dataType: 'json',
		success: function (ro) {
			if (ro.result == "ok") {
				$("#extendBtnDlgPanel").dialog("close");
				buttonModelUUID = ro.data.uuid;
			}
		},
		error: function () {
			$.simpleAlert(请求出错, "info", 2000);
			return;
		}
	});
	var rwStatus = new Array();
	var reStatusId = new Array();
	if (buttonOpType == "DW") {
		rwStatus.push(jQuery('#doOrdinary').attr("text"));
		reStatusId.push("doOrdinary");
	} else {
		if ($("#doOrdinary").prop("checked")) {
			rwStatus.push(jQuery('#doOrdinary').attr("text"));
			reStatusId.push("doOrdinary");
		}
		if ($("#cirRead").prop("checked")) {
			rwStatus.push(jQuery('#cirRead').attr("text"));
			reStatusId.push("cirRead");
		}
		if ($("#addSign").prop("checked")) {
			rwStatus.push(jQuery('#addSign').attr("text"));
			reStatusId.push("addSign");
		}
		if ($("#btnNotice").prop("checked")) {
			rwStatus.push(jQuery('#btnNotice').attr("text"));
			reStatusId.push("notice");
		}
		if ($("#done").prop("checked")) {
			rwStatus.push(jQuery('#done').attr("text"));
			reStatusId.push("done");
		}
		if ($("#afterOverPro").prop("checked")) {
			rwStatus.push(jQuery('#afterOverPro').attr("text"));
			reStatusId.push("afterOverPro");
		}
		if ($("#allStatus").prop("checked")) {
			rwStatus.push(jQuery('#allStatus').attr("text"));
			reStatusId.push("allStatus");
		}
		if ($("#sharePro").prop("checked")) {
			rwStatus.push(jQuery('#sharePro').attr("text"));
			reStatusId.push("sharePro");
		}
	}
	var isSaveForm = false;
	var actionType = $('#btnActionType').val();
	if (actionType == 'Java') {
		isSaveForm = $("#isSaveForm").prop("checked");
	} else {
		$("#butColor").val('#fff');
	}
	var tarr = $v("target");
	var ref = {
		h: $v("h"),
		w: $v("w"),
		t: $v("t"),
		butColor: $("#butColor").val(),
		target: $v("target"),
		rwStatus: rwStatus,
		reStatusId: reStatusId,
		showPosition: $('#showPosition').val(),
		actionType: actionType
	};
	if (!jQuery(modobj).hasClass("add_btn")) {
		/*保存修改后信息操作*/
		var modVal = eval('(' + $("#ModifybutID").val() + ')');
		buttonModelUUID = modVal.jsonButtId;
		var modTr = jQuery(modobj).parent().parent().parent();
		var clazz = jQuery('#butExec').val().replace(/\"/g, '\\"');
		modTr.find(".console-opt-title").html(jQuery('#butName').val());
		var centerInfo = '';
		if (actionType == 'JavaScript') {
			centerInfo += 'JavaScript' + 执行;
		} else {
			centerInfo += (jQuery('#butExec').val() == "" ? "" : (jQuery('#butExec').val() + ",")) + (isSaveForm ? 执行前保存表单 : 执行前不保存表单) + ",";
			centerInfo += jQuery('#butTarget').val();
		}
		if (rwStatus != '') {
			centerInfo += "," + rwStatus;
		}
		modTr.find('.awsui-col-sm-8 .console-type').html(centerInfo);
		modTr.find("input[name=buttonJsonHidden]").val('{"id":"' + buttonModelUUID + '","label":"' + jQuery('#butName').val() + '","clazz":"' + clazz + '","beforeScript":"","isSaveForm":' + isSaveForm + ',"target":"' + jQuery('#butTarget').val() + '","returnType":"","afterScript":"","features":"' + escape(awsui.encode(ref)) + '"}');
	} else {
		/*添加操作*/
		var listHtml = '';
		var buttonDown = "<i onClick='butExecOrder(this,\"down\");return false;' class='awsui-iconfont order_icon'>&#xe707;</i>";
		var clazz = jQuery('#butExec').val().replace(/\"/g, '\\"');
		var newbutTarget = jQuery('#butTarget').val();
		if ($('#btnActionType option:selected').val() == 'JavaScript') {  //如果執行動作是javaScript,交互風格默認為JavaScript
			newbutTarget = '';
		}
		var buttonJson = '{"id":"' + buttonModelUUID + '","label":"' + jQuery('#butName').val() + '","clazz":"' + clazz + '","beforeScript":"","isSaveForm":' + isSaveForm + ',"target":"' + newbutTarget + '","returnType":"","afterScript":"","features":"' + escape(awsui.encode(ref)) + '"}';
		listHtml += "<div class='console-item'><div class='console-main'>";
		listHtml += (" <input type='hidden' name='buttonJsonHidden' value='" + buttonJson + "'/>");
		listHtml += "<div class='awsui-col-sm-2 awsui-col-md-2 awsui-col-xs-2'>";
		listHtml += "<span class='console-opt-title'>" + jQuery('#butName').val() + "</span></div>";
		listHtml += "<div class='awsui-col-sm-8 awsui-col-md-8 awsui-col-xs-8'><span class='console-type'>";
		if (actionType == 'JavaScript') {
			listHtml += ("JavaScript" + 执行);
		} else {
			listHtml += ((jQuery('#butExec').val() == "" ? "" : (jQuery('#butExec').val() + ",")) + (isSaveForm ? 执行前保存表单 : 执行前不保存表单) + ",");
			listHtml += newbutTarget + (newbutTarget.length > 0 ? "," : "");
		}
		listHtml += rwStatus;
		listHtml += "</span></div>";

		listHtml += "<div class='extend_op'><span>";
		listHtml += "<i onclick=\"modifyBut(this,'" + buttonModelUUID + "');return false;\" class='awsui-iconfont'>&#58934;</i>";
		listHtml += "<a onclick=\"authBut('" + jQuery("input[name='sid']").get(0).value + "','" + buttonModelUUID + "','" + buttonModelResource + "'); return false;\"  class='awsui-iconfont'>" +
			"<img src=\"../apps/_bpm.platform/img/model/primaryKey.gif\" align='absmiddle' border='0' style='display:inline-block;'></a>";
		listHtml += "<i onclick=\"btnRemovePro(this,'" + buttonModelUUID + "');return false;\" class='awsui-iconfont remove_icon'>&#58918;</i>";
		listHtml += "<span class='ordercls'>";
		listHtml += buttonListNum > 0 ? buttonDown : "";
		listHtml += "</span></span></div></div></div>";
		buttonListNum++;
		if (buttonOpType == 'DW') {
			jQuery('#dwExtendBtnPanel').append(listHtml);
		} else {
			jQuery('#extendBtnPanel').append(listHtml);
		}
		//重新设置排序按钮
		setOrderBut();
		var w = window.innerWidth;
		var btn = w - 30;
		var ww = btn * 0.666666667;
		if ($.browser.isIE) {
			ww = ww - 30;
		}
		$("#extendBtnPanel .awsui-col-sm-8").css('max-width', ww);
		$("#extendBtnPanel .awsui-col-sm-2").css('max-width', ww);
	}
	// initVal();
}

function initVal() {
	// 重新渲染一下checkbox
	$("#extendBtnDlgPanel #processState .console-opt-title").removeClass('console-txt-open');
	$("#btnActionTypeBtn").find(".console-menu-btn-txt").text("Java");
	$("#btnActionTypeBtn").find(".console-menu-btn-txt").attr("id", "Java");
	$("#btnActionType").val('Java');
	$("#butTargetBtn").find(".console-menu-btn-txt").text("Form提交");
	$("#butTargetBtn").find(".console-menu-btn-txt").attr("id", "b_Form");
	$("#butTarget").val('Form提交');
	$("#targetBtn").find(".console-menu-btn-txt").text("新窗口");
	$("#targetBtn").find(".console-menu-btn-txt").attr("id", "target_blank");
	$("#target").val('_blank');
	$("#showPositionBtn").find(".console-menu-btn-txt").text("显示在工具栏");
	$("#showPositionBtn").find(".console-menu-btn-txt").attr("id", "show");
	$("#showPosition").val('show');
	doOrdinarySwitch.changeStatus(true);
	doneSwitch.changeStatus(false);
	addSignSwitch.changeStatus(false);
	cirReadSwitch.changeStatus(false);
	noticeSwitch.changeStatus(false);
	afterOverProSwitch.changeStatus(false);
	shareProSwitch.changeStatus(false);
	allStatusSwitch.changeStatus(false);
	isSaveFormSwitch.changeStatus(false);
	$(".java_ajax").hide();
	$(".widnow_style,.java_op").show();
	$("#targetBtn").css("visibility", "visible");
	jQuery('#butName').val('');
	setWstyle();
	$("#butColor").val('#fff');
	$("#colorBtn").find(".console-menu-btn-txt").text("白色");
	$("#colorBtn").find(".console-menu-btn-txt").attr("id", "#fff");
	$("#colorBtn").show();
	$("#butColorShow").val('')
	$("#colorContent input#colorWhite").check("option", "checked", true);
	$('#butExec').attr('placeholder', 抽象类 + ':com.actionsoft.bpms.bpmn.engine.listener.ValueListener');
	$('#butExec').val('');
}

/*设置窗体值*/
function setWstyle() {
	jQuery('#t').val("");
	jQuery('#h').val("400");
	jQuery('#w').val("300");
}

/*排序*/
function butExecOrder(obj, upOrDown) {
	var mtr = jQuery(obj).parent().parent().parent().parent().parent();
	var mtrInnerHTML = mtr[0].innerHTML;
	var mind = mtrInnerHTML.indexOf('butExecOrder');
	var mhead = mtrInnerHTML.substring(0, mind);
	var mend = mtrInnerHTML.substring(mind, mtrInnerHTML.length);
	if (upOrDown == 'up') {
		var prvtr = mtr.prev();
		var prvInnerHTML = prvtr[0].innerHTML;
		var pmid = prvInnerHTML.indexOf('butExecOrder');
		var phead = prvInnerHTML.substring(0, pmid);
		var pend = prvInnerHTML.substring(pmid, prvInnerHTML.length);
		mtr[0].innerHTML = phead + mend;
		prvtr[0].innerHTML = mhead + pend;
	} else if (upOrDown == 'down') {
		var nexttr = mtr.next();
		var nextInnerHTML = nexttr[0].innerHTML;
		var nmid = nextInnerHTML.indexOf('butExecOrder');
		var nhead = nextInnerHTML.substring(0, nmid);
		var nend = nextInnerHTML.substring(nmid, nextInnerHTML.length);
		mtr[0].innerHTML = nhead + mend;
		nexttr[0].innerHTML = mhead + nend;
	}
}

/* 修改按钮新*/
function modifyBut(obj, butid) {
	initVal();
	modobj = obj; // 修改项标志赋值到全局变量
	if (butid != '') {
		modifyButOld(obj, butid);
		$("#extendBtnDlgPanel").attr("title", "编辑");
	} else {
		$("div[checkboxid=doOrdinary] .console-opt-title").addClass('console-txt-open');
		$("#extendBtnDlgPanel").attr("title", "添加");
	}
	$("#extendBtnDlgPanel").dialog({
		height: window.innerHeight * 0.87,
		width: window.innerWidth * 0.8,
		buttons: [
			{
				text: '确定', cls: "blue", handler: function () {
					saveButton();
					parent.enableAll();
				}
			},
			{
				text: '取消', handler: function () {
					$("#extendBtnDlgPanel").dialog("close");
					initVal();
					parent.enableAll();
				}
			}
		],
		onClose: function () {
		}
	});
	parent.disableAll();
}

/* 修改按钮 */
function modifyButOld(obj, butid) {
	jQuery('#t').val("");
	// 修改添加按钮为保
	var inputObj = $(obj).parents(".console-main").find("input[name=buttonJsonHidden]");
	var jsonButt = eval('(' + inputObj.val() + ')');
			var modVal = '{"jsonButtId":"' + jsonButt.id + '","modObj":""}';
			$("#ModifybutID").val(modVal);
			var butFeature = awsui.decode(unescape(jsonButt.features));
			if ("butColor" in butFeature) {
				if ($("#colorContent input[value=" + butFeature.butColor + "]").length > 0) {
					$("#colorContent input[value=" + butFeature.butColor + "]").check("option", "checked", true);
					var text = '';
					if (butFeature.butColor == '#fff') {
						text = '白色';
					} else if (butFeature.butColor == '#dc4f39') {
						text = '红色';
					} else if (butFeature.butColor == '#3383da') {
						text = '蓝色';
					} else if (butFeature.butColor == '#009b52') {
						text = '青色';
					}
					$('#colorBtn').find('.console-menu-btn-txt').text(text);
				} else {
					$("#colorContent input[type=radio]").check("uncheck");
					$("#butColorShow").val(butFeature.butColor)
					$('#colorBtn').find('.console-menu-btn-txt').text(butFeature.butColor);
				}
				$("#butColor").val(butFeature.butColor);
			}
			if (butFeature.showPosition == 'more') {
				$("#showPositionBtn").find(".console-menu-btn-txt").text("显示在菜单中");
				$("#showPositionBtn").find(".console-menu-btn-txt").attr("id", "more");
				$("#colorBtn").hide();
			} else {
				$("#showPositionBtn").find(".console-menu-btn-txt").text("显示在工具栏");
				$("#showPositionBtn").find(".console-menu-btn-txt").attr("id", "show");
				$("#colorBtn").show();
			}
	$("#showPosition").val(butFeature.showPosition);
	$("#butTarget").val(jsonButt.target);
			if (jsonButt.target == 'Ajax') {
				$("#butTargetBtn").find(".console-menu-btn-txt").text("Ajax");
				$("#butTargetBtn").find(".console-menu-btn-txt").attr("id", "b_Ajax");
				$(".java_ajax").show();
				$(".widnow_style").hide();
				$("#targetBtn").css("visibility", "hidden");
			} else {
				$("#butTargetBtn").find(".console-menu-btn-txt").text("Form" + 提交);
				$("#butTargetBtn").find(".console-menu-btn-txt").attr("id", "b_Form");
				$(".java_ajax").hide();
				$(".widnow_style").show();
				$("#targetBtn").css("visibility", "visible");
				$("#target").val(butFeature.target);
				if (butFeature.target == '_blank') {
					$("#targetBtn").find(".console-menu-btn-txt").text("新窗口");
					$("#targetBtn").find(".console-menu-btn-txt").attr("id", "target_blank");
					jQuery('#t').val(butFeature.t);
					jQuery('#h').val(butFeature.h);
					jQuery('#w').val(butFeature.w);
					$(".widnow_style").show();
				} else {
					if (butFeature.target == '_self') {
						$("#targetBtn").find(".console-menu-btn-txt").text("当前窗口");
						$("#targetBtn").find(".console-menu-btn-txt").attr("id", "target_self");
					} else {
						$("#targetBtn").find(".console-menu-btn-txt").text("父窗口");
						$("#targetBtn").find(".console-menu-btn-txt").attr("id", "target_parent");
					}
					$(".widnow_style").hide();
				}
			}
			if (butFeature.rwStatus != undefined) {
				var arrStatusID = butFeature.reStatusId.join(",");
				if (arrStatusID.indexOf("doOrdinary") > -1) {
					doOrdinarySwitch.changeStatus(true);
					$("div[checkboxid=doOrdinary] .console-opt-title").addClass('console-txt-open');
				} else {
					doOrdinarySwitch.changeStatus(false);
				}
				if (arrStatusID.indexOf("cirRead") > -1) {
					cirReadSwitch.changeStatus(true);
					$("div[checkboxid=cirRead] .console-opt-title").addClass('console-txt-open');
				}
				if (arrStatusID.indexOf("addSign") > -1) {
					addSignSwitch.changeStatus(true);
					$("div[checkboxid=addSign] .console-opt-title").addClass('console-txt-open');
				}
				if (arrStatusID.indexOf("notice") > -1) {
					noticeSwitch.changeStatus(true);
					$("div[checkboxid=btnNotice] .console-opt-title").addClass('console-txt-open');
				}
				if (arrStatusID.indexOf("done") > -1) {
					doneSwitch.changeStatus(true);
					$("div[checkboxid=done] .console-opt-title").addClass('console-txt-open');
				}
				if (arrStatusID.indexOf("afterOverPro") > -1) {
					afterOverProSwitch.changeStatus(true);
					$("div[checkboxid=afterOverPro] .console-opt-title").addClass('console-txt-open');
				}
				if (arrStatusID.indexOf("allStatus") > -1) {
					allStatusSwitch.changeStatus(true);
					$("div[checkboxid=allStatus] .console-opt-title").addClass('console-txt-open');
				}
				if (arrStatusID.indexOf("sharePro") > -1) {
					shareProSwitch.changeStatus(true);
					$("div[checkboxid=sharePro] .console-opt-title").addClass('console-txt-open');
				}
			}
			if ("actionType" in butFeature) {
				if (butFeature.actionType == 'Java') {
					$("#btnActionTypeBtn").find(".console-menu-btn-txt").text("Java");
					$("#btnActionTypeBtn").find(".console-menu-btn-txt").attr("id", "Java");
					if (jsonButt.isSaveForm == true) {
						isSaveFormSwitch.changeStatus(true);
					}
					$(".java_op").show();
					if (jsonButt.target == 'Ajax') {
						$(".widnow_style").hide();
					} else {
						$(".widnow_style").show();
					}
				} else {
					$('#butExec').attr('placeholder', 'JavaScript源码，代码使用双引号，例：alert("hello");');
					$("#btnActionTypeBtn").find(".console-menu-btn-txt").text("JavaScript");
					$("#btnActionTypeBtn").find(".console-menu-btn-txt").attr("id", "JavaScript");
					$(".java_op,.java_ajax,.widnow_style").hide();
				}
				$("#btnActionType").val(butFeature.actionType);
			} else {
				$(".java_op").show();
				$("#btnActionTypeBtn").find(".console-menu-btn-txt").text("Java");
				$("#btnActionTypeBtn").find(".console-menu-btn-txt").attr("id", "Java");
				if (jsonButt.isSaveForm == true) {
					isSaveFormSwitch.changeStatus(true);
				}
				$("#btnActionType").val('Java');
			}
			jQuery('#butName').val(jsonButt.label);
			jQuery('#butExec').val(jsonButt.clazz);
}

/*删除超时提醒*/
function btnRemovePro(obj, id) {
	var options = {
		title: 提示,
		content: 确定要删除吗,
		model: true,
		onConfirm: function () {
			jQuery(obj).parent().parent().parent().parent().remove();
			//删除隐藏域中的值（保存时以取隐藏域的值）
			commonRemoveOp();
		}
	};
	$.confirm(options);
}

/*删除超时提醒*/
function removePro(obj, id) {
	var options = {
		title: 提示,
		content: 确定要删除吗,
		model: true,
		onConfirm: function () {
			jQuery(obj).parent().parent().remove();
			commonRemoveOp(id);
		}
	};
	$.confirm(options);
}

function commonRemoveOp(id) {
	//删除隐藏域中的值（保存时以取隐藏域的值）
	var monitoringsStr = $("#monitorings").val();
	var monitoringsArr = JSON.parse(monitoringsStr);
	monitoringsArr = $.grep(monitoringsArr, function (monitoringObj, i) {
		return monitoringObj["id"] != id;
	});
	$("#monitorings").val(JSON.stringify(monitoringsArr));
	setOrderBut();  //排序
}

/*添加排序按钮*/
function setOrderBut() {
	var btnId = buttonOpType == "PROCESS" ? "extendBtnPanel" : "dwExtendBtnPanel";
	var tbo = jQuery('#' + btnId + ' .ordercls');
	var buttonUp = '<i onClick="butExecOrder(this,\'up\');return false;" class="awsui-iconfont order_icon">&#xe70f;</i>';
	var buttonDown = "<i onClick='butExecOrder(this,\"down\");return false;' class='awsui-iconfont order_icon'>&#xe707;</i>";
	var butitems = tbo.length;
	tbo.removeClass("up_down");
	if (butitems > 2) {
		tbo.addClass("up_down");
	}
	for (var k = 0; k < butitems; k++) {
		tbo[k].innerHTML = ((k > 0 & butitems > 1) ? buttonUp : "") + ((k < (butitems - 1)) ? buttonDown : "");
	}
}

/* 填充扩展按钮hidden */
function initButton() {
	var buttonAttrArray = new Array();
	var btnId = buttonOpType == "PROCESS" ? "extendBtnPanel" : "dwExtendBtnPanel";
	jQuery('#' + btnId + ' .console-item').each(function (index, element) {
		var hidden = jQuery(this).find('input[name=buttonJsonHidden]');
		if (hidden.length != 0) {
			buttonAttrArray.push(jQuery(hidden).val());
		}
	});
	jQuery('#buttons').val('[' + buttonAttrArray.toString() + ']');
}

//=======================扩展按钮结束===========================
