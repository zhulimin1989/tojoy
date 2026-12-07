$(document).ready(function () {
	$("#urlLabel").atFormula({
		sid: frmMain.sid.value
	});
	initParams();
	initSelects();
	parent.getDesignViewList(document.getElementById('ccId').value);
	parent.urltool.init({
		dwViewId: $("#ccId").val(),
		button: $("#urlBtn")
	});
	$("#saveBtn").bind("click", function () {
		saveHandel();
	});
	$("#authBtn").bind("click", function () {
		acHandel();
	});
	initProccess();
	$("#title,#header,#footer").atFormula({
		sid: $("#sid").val()
	});
	$(window).off("scroll").on("scroll", function () {
		parent.changeTabScroll.writeTabScroll("designBase_Zone", $(this).scrollTop());
	});
	parent.changeTabScroll.focusTabScroll("designBase_Zone");
	if (!(typeof isReadOnlyAppAuth != "undefined" && isReadOnlyAppAuth)) {
		$('#proIcon').iconPicker({
			height: window.innerHeight * 0.5,
			type: 'background',
			background: $("#iconFontColor").val(),
			icon: iconFontCode,
			iconList: iconfontArray, //需要展示的字体库图标数组，数组结构参照：icon.array.js文档，如：var iconfontArray = [["公司", ""],["主页", "&#xe601;"]]
			callback: function (item, options) { //点击图标回调函数
				item.find(".awsui-iconfont").html(options.icon);
				$("#iconFontCode").val(options.icon);
				$("#iconFontColor").val(options.background);
			}
		});
	} else {
		$("#proIcon i").css("cursor", "default");
		$(".awsui-public-box-title").html('');
	}
	$("#proIcon").css("background", $("#iconFontColor").val());
	initFun();
	consolePropertiesListClickEvent.init("#initSwitch");
});

function initSwitchButtonsSimple(id, isChecked, changeEvt) {
	changeEvt = changeEvt == null ? function () {
	} : changeEvt;
	var op = getConsolePropertiesListSWStyle(changeEvt);
	if (id == 'kmsBtn' && !isKMSAppActive) {
		op.disabled = true;
	}
	var switchBtn = $("#" + id).switchButton(op);
	if (switchBtn) {
		switchBtn.changeStatus(isChecked);
	}
}

function initFun() {
	initSwitchButtonsSimple("isSecurityLayer", isSecurityLayer, function () {
	});
	initSwitchButtonsSimple("showHighSecurity", showHighSecurity, function () {
	});
	//传统布局 com.actionsoft.bpms.dw.exec.layout.LayoutA
	initSwitchButtonsSimple("layoutShowSwitch", !(highlayoutId == '' || highlayoutId == 'com.actionsoft.bpms.dw.exec.layout.LayoutA'), function () {
		if ($("#layoutShowSwitch").prop("checked") == true) {
			$("#layoutShowHiddenBtn").show();
			for (var m = 0; m < layoutArr.length; m++) {
				if (layoutArr[m]["active"]) {
					$("#layoutShowHidden").val(layoutArr[m]['id']);
					break;
				}
			}
		} else {
			$("#layoutShowHiddenBtn").hide();
			$("#layoutShowHidden").val("com.actionsoft.bpms.dw.exec.layout.LayoutA");
		}
		changeLayout($("#layoutShowHidden"));
	});
	changeLayout($("#layoutShowHidden"));
	if (typeof isReadOnlyAppAuth != "undefined" && isReadOnlyAppAuth) {
		layoutArr = [];
	} else {
		if (highlayoutId == '' || highlayoutId == 'com.actionsoft.bpms.dw.exec.layout.LayoutA' && layoutArr.length > 0) {
			layoutArr[0]['active'] = true;
		}
	}
	$('#layoutShowHidden-console-menu').downSelect([ // 每行对应的按钮列表
		{
			btnId: "layoutShowHiddenBtn",
			type: "radio",
			// id: highlayoutId,
			// name: layoutName,
			active: true,
			popbox: {
				width: 150,
				height: layoutArr.length * 27 + 3,
				dataList: layoutArr
			},
			callback: function (btnId, item) { //回调函数
				$("#layoutShowHidden").val(item.attr("id"));
				$('#' + btnId).find('.console-menu-btn-txt').text(item.find('.title').text());
				changeLayout($("#layoutShowHidden"));
			}
		}
	]);
	if (highlayoutId == '' || highlayoutId == 'com.actionsoft.bpms.dw.exec.layout.LayoutA') {
		$("#layoutShowHiddenBtn").hide();
	}
	if (typeof isReadOnlyAppAuth != "undefined" && isReadOnlyAppAuth) {
		$("#layoutShowHiddenBtn").unbind("mouseover");
		$("#layoutShowHiddenBtn .console-menu-btn-txt").html(layoutName);
	}
}

function initProccess() {
	$('#processAdministrator').css('width', 145);
	var currentObj = $('<pre>').hide().appendTo(document.body);
	$(currentObj).html($("#createUser").val()).css('font', "normal 13px");
	var width = currentObj.width();
	currentObj.remove();
	$('#createUserText').width(width + 10);
	$("#processAdministratorTeam").width($('#createUserText').parent().parent().width() - $('#createUserText').width());
	$("#processAdministratorTeam").css("margin-left", "-5px");
	$("#processAdministratorRole").width($('#createUserText').parent().parent().width() + 3);
	$("#processAdministratorRole").css("margin-top", "3px");
	$("#createUserText").next().css("border-left", "none");
	if (window.processDWInfo != "") {
		var processDWInfo = JSON.parse(unescape(window.processDWInfo));
		if (!$.isEmptyObject(processDWInfo)) {
			$("#baseInfoTitle").click(function () {
				try {
					var pWin = parent.parent.$("#bm_navigation")[0].contentWindow;
					pWin.tryExpandListNode({
						"appid": processDWInfo.appId,
						"capdId": processDWInfo.capdId,
						"category": processDWInfo.categoryName,
						"type": "BMPD"
					});
				} catch (e) {
				}
			});
		}
	}
}

function checkprocessAdministrator() {
	//校验用户名是否合法 是否存在
	var processAdministrator = $("#processAdministrator").val();
	if (processAdministrator != "") {
		var r = checkUser(processAdministrator);
		if (r == false) {
			return false;
		}
	}
	return true;
}

function checkUser(userIds) {
	var re = true;
	var sid = $("#sid").val();
	var params = {
		sid: sid,
		cmd: "CONSOLE_M_PROCESS_DESIGNER_CHECKUSER",
		userIds: userIds
	};
	$.ajax({
		url: "./jd",
		async: false,
		data: params,
		success: function (r) {
			var data = r.data;
			var msg = r.msg;
			var result = r.result;
			if (data.isExist == false) {
				$.simpleAlert(msg, result, 2000);
				re = false;
			}
		}
	});
	return re;
}

var layoutWidth;

function initParams() {
	layoutWidth = document.body.offsetWidth - 80;
	var layoutHeight = (/msie/.test(navigator.userAgent.toLowerCase()) ? document.body.offsetHeight : document.body.scrollHeight) - 2;
	var bodyWidth = document.body.clientWidth - 15;
	var layoutViewHeight = parseInt(layoutHeight - layoutHeight / 2) + parseInt(layoutHeight / 20);
	var ww = bodyWidth * 0.2;
}

function select2matcher(params, data) {
	if (params.term) {
		var val = params.term.toUpperCase();
		if (data.children) {
			var findChildren = [];
			for (var i = 0, size_i = data.children.length; i < size_i; i++) {
				var child = data.children[i];
				if (child.id.toUpperCase().indexOf(val) > -1 || child.text && child.text.toUpperCase().indexOf(val) > -1) {
					findChildren.push(child);
				}
			}
			if (findChildren.length > 0) {
				var newData = $.extend({}, data, true);
				newData.children = findChildren;
				return newData;
			} else {
				return null;
			}
		} else {
			if (data.id.toUpperCase().indexOf(val) > -1 || data.text && data.text.toUpperCase().indexOf(val) > -1) {
				return data;
			}
		}
		return null;
	}
	return data;
}

function initSelects() {
	$("#categoryName").select2({matcher: select2matcher});
	$("#viewShowHidden").select2({minimumResultsForSearch: "Infinity"});
	$("#category").select2({matcher: select2matcher});
	$("#dataView").select2({matcher: select2matcher});
	changeDataViewSel($("#category").get(0));
	$(window).resize(function () {
		// var width = $("#viewNamelabel").width() + 14;
		// $("#categoryName,#viewShowHidden,#layoutShowHidden,#category,#dataView").next().width(width);
	});
}

function changeLayout(obj) {
	var val = obj.val();
	if (val == 'com.actionsoft.bpms.dw.exec.layout.LayoutD' || (dwType == 2 && dwReportType == 4)) {
		$("#urlTR,#urlOrView").show();
		$(".viewUrlTR").hide();
	} else if (val == 'com.actionsoft.bpms.dw.exec.layout.LayoutE') {
		$("#urlTR").hide();
		$(".viewUrlTR,#urlOrView").show();
	} else {
		$("#urlTR").hide();
		$(".viewUrlTR,#urlOrView").hide();
	}
	var imgh = 250;
	var wheight = $(window).height();
	if (wheight > 677) {
		imgh = 400;
	} else if (wheight > 518) {
		imgh = (400 - 250) * (wheight / (677 - 518));
	}
//	$("#layoutPreview").html('<div style="width:' + layoutWidth + 'px;height:100%;text-align:center;margin:auto;padding-top: 12px;"><img height="' + imgh + '" id="PreviewLayoutImg" src="../apps/_bpm.platform/img/model/actionsoftworkflow.gif"/></div>');
//	var img = "";
//	if (obj.value.indexOf("LayoutA") > -1) {
//		img = "preview-layout-a.png";
//	} else if (obj.value.indexOf("LayoutB") > -1) {
//		img = "preview-layout-b.png";
//	} else if (obj.value.indexOf("LayoutC") > -1) {
//		img = "preview-layout-c.png";
//	} else if (obj.value.indexOf("LayoutD") > -1) {
//		img = "preview-layout-d.png";
//	} else if (obj.value.indexOf("LayoutE") > -1) {
//		img = "preview-layout-e.png";
//	} else if (obj.value.indexOf("LayoutF") > -1) {
//		img = "preview-layout-f.png";
//	}
//	document.getElementById("PreviewLayoutImg").src = "../apps/_bpm.platform/img/model/" + img;
}

function saveHandel() {
	var ccId = document.getElementById('ccId').value;
	var label = $("#viewNamelabel").val();
	var processGroupName = document.getElementById('processGroupName').value;
	var processGroupId = document.getElementById('processGroupId').value;
	var layoutId = document.getElementById('layoutId').value;
	//var defaultShow = $("#defaultShowHidden").val();
	var layout = $("#layoutShowHidden").val();
	var viewShow = $("#viewShowHidden").val();
	var URL = $("#urlLabel").val();
	URL = escape(URL);
	if (label.trim() == '') {
		$.simpleAlert("[" + 视图名称 + "]" + 不允许为空, "info", 2000);
		return;
	}
	if ($("#urlLabel").is(":visible") && URL.trim() == "") {
		$.simpleAlert("[URL]" + 不允许为空, "info", 2000);
		return;
	}
	if (!checkvalue2(视图名称, label.trim())) {
		return;
	}
	label = escape(label);
	var layoutECategoryType = $("#category").val();
	var layoutECategoryTypeLast = $("#dataView").val();
	if (layout.trim() == 'com.actionsoft.bpms.dw.exec.layout.LayoutE') {
		if (layoutECategoryType == "") {
			$.simpleAlert("[" + 模型分类 + "]" + 不允许为空, "info", 2000);
			return;
		}
		if (layoutECategoryTypeLast == "") {
			$.simpleAlert("[" + 嵌套视图名称 + "]" + 不允许为空, "info", 2000);
			return;
		}
	}
	var extendParam = {
		reportTitle: {
			title: $("#title").val(),
			header: $("#header").val(),
			footer: $("#footer").val()
		},
		master: $("#createUserText").html(),
		categoryName: $("#categoryName").val(),
		processDefId: $("#processDefId").val(),
		isSecurityLayer: $("#isSecurityLayer").prop("checked")
	}
	var param = {
		cmd: "CONSOLE_M_DW_DESIGN_VIEW_SAVE",
		sid: $("#sid").val(),
		ccId: ccId,
		label: label,
		extendParam: escape(JSON.stringify(extendParam)),
		//defaultShow : defaultShow,
		showHighSecurity: $("#showHighSecurity").prop("checked"),
		layoutId: layoutId,
		layout: layout,
		viewShow: viewShow,
		processGroupName: processGroupName,
		processGroupId: processGroupId,
		URL: URL,
		iconFontCode: $("#iconFontCode").val(),
		iconFontColor: $("#iconFontColor").val(),
		appId: $("#appId").val(),
		layoutECategoryType: layoutECategoryType,
		layoutECategoryTypeLast: layoutECategoryTypeLast,
		isManaged: $("#managed").prop("checked")
	};
	$("#saveBtn").attr("disabled", true);
	$("#saveBtn").addClass("disable");
	awsui.ajax.request({
		url: "./jd",
		type: "POST",
		dataType: "json",
		data: param,
		alert: false,
		success: function (ro) {
			$("#saveBtn").removeAttr("disabled");
			$("#saveBtn").removeClass("disable");
			if (ro.data.isSave == true) {
				parent.getDesignViewList(ccId);
				parent.initBottomTab(layout, dwReportType);
				parent.changeList(ccId, processGroupId, processGroupName);
				//刷新历史记录
				refreshHis('dw');
				//右侧标题修改成功，更新左侧标题
				$.simpleAlert(保存成功, "ok", 2000);
				return;
			} else {
				var msg = ro.msg;
				if (ro.data && ro.data.desc) {
					msg += "\n" + ro.data.desc;
				}
				$.simpleAlert(msg, "error", 2000);
				setTimeout(function () {
					parent.errorAfertRefresh(msg, window);
				}, 2000);
				return;
			}
		}
	});
}

function acHandel() {
	var id = document.getElementById('ccId').value;
	if (id == 0 || id == "") {
		$.simpleAlert(请填写数据并保存后再授权, "info", 2000);
		return;
	}
	var winSize = autoWinSize();
	var width = winSize.width < 640 ? 640 : winSize.width;
	parent.FrmDialog.open({
		title: 限定访问范围,
		closable: false,
		width: width,
		height: 410,
		url: "./w",
		data: {
			sid: $("input[name=sid]").val(),
			cmd: "CLIENT_COMMON_AC_ACTION_OPEN",
			resourceId: id,
			resourceType: "platform.dw"
		},
		buttons: [{
			text: 添加,
			cls: "blue",
			handler: function () {
				parent.FrmDialog.win().saveAC();
				//saveDwAc(id);
			}
		}, {
			text: 关闭,
			handler: function () {
				parent.FrmDialog.close();
			}
		}]
	});
}

function saveDwAc(id) {
	var param = {
		url: './jd',
		type: 'POST',
		dataType: "json",
		data: {
			cmd: "CONSOLE_M_DW_DESIGN_DWAC_SAVE",
			type: "dv",
			appId: document.getElementById('appId').value,
			dataViewId: id,
			processGroupId: document.getElementById('processGroupId').value
		},
		success: function (ro) {
			if (ro.msg != "") {
				if (ro.msg == 发生错误) {
					$.simpleAlert(ro.msg, "error");
				} else {
					$.simpleAlert(ro.msg, "ok", 2000);
				}
			} else {
				$.simpleAlert(没有存储字段变化, "info", 2000);
			}
		}
	}
	awsui.ajax.request(param);
}

function autoWinSize() {
	var clientHeight = document.documentElement.clientHeight - 100;
	var clientWidth = document.documentElement.clientWidth * 0.85;
	if (clientWidth < 600) {
		clientWidth = 600;
	}
	if (clientWidth > 800) {
		clientWidth = 800;
	}
	if (clientHeight < 200) {
		clientHeight = 200;
	}
	if (clientHeight > 496) {
		clientHeight = 496 + 19;
	}
	return {
		height: clientHeight,
		width: clientWidth
	}
}

function changeDataViewSel(obj) {
	var value = obj.value;
	if (value == "")
		return;
	var param = {
		url: './jd',
		type: 'POST',
		dataType: "json",
		data: {
			cmd: "CONSOLE_M_DW_DESIGN_LAYOUTE_DWDATA",
			appId: $('#appId').val(),
			sid: $("#sid").val(),
			dwViewId: $("#ccId").val(),
			processGroupId: $('#processGroupId').val(),
			appIdandCate: value
		},
		alert: false,
		success: function (ro) {
			if (ro.result == "ok") {
				var sel = $('#dataView');
				if (sel.hasClass("select2-hidden-accessible")) {
					sel.select2('destroy');
					sel.find("option").remove();
				}
				sel.html(ro.data.options);
				sel.select2({matcher: select2matcher});
				if (ro.data.default) {
					sel.val(ro.data.default).trigger("change");
				}
			}
		}
	}
	awsui.ajax.request(param);
}

function fixedSelect(selobj, width) {
	var lew = 0;
	if (isIE()) {
		iew = -2;
	}
	selobj.width(width - 12 + lew);
	selobj.prev().width(width - 19 + lew);
	selobj.parent().width(width - 10 + lew);
}
