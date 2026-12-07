$(document).ready(function () {
	$("#addBtn").bind("click", function () {
		handleAdd();
	});
	refreshTextAreaContent();
	parent.getDesignViewList(document.getElementById('dwViewId').value);
	parent.urltool.init({
		dwViewId: $("#dwViewId").val(),
		button: $("#urlBtn")
	});
	var width = $("#classname").outerWidth();
	fixedSelect($("#triggerId"), width);
	fixedSelect($("#formattingId"), width);
	$(window).off("scroll").on("scroll", function () {
		parent.changeTabScroll.writeTabScroll("designBusinessEventZone", $(this).scrollTop());
	});
});

function changeTrigger(obj) {
	var triggerValue = obj.value;
	if (triggerValue == "") {
		$("#showInfo").hide();
	} else {
		$("#showInfo").show();
	}
	if (triggerValue == 'customize_comp') {
		$("#formatObjTr").show();
	} else {
		$("#formatObjTr").hide();
	}
}

function handleAdd() {
	var classname = $("#classname").val();
	var dwViewId = $("#dwViewId").val();
	var processGroupName = $("#processGroupName").val();
	var processGroupId = $("#processGroupId").val();
	var triggerValue = $("#triggerId").val();
	var formattingObject = $("#formattingId").val();
	if (classname == null || !(classname.length > 0)) {
		$.simpleAlert("[Java" + 类名 + "]" + 不允许为空, "info", 2000);
		return false;
	}
	if (classname != "" && !checkClassLink(classname)) {
		$.simpleAlert("[Java" + 类名 + "]" + 格式不正确, "info", 2000);
		return;
	}
	if (triggerValue == null || !(triggerValue.length > 0)) {
		$.simpleAlert("[" + 触发器类型 + "]" + 不允许为空, "info", 2000);
		return false;
	}
	if ((triggerValue == 'customize_comp') && (formattingObject == null || !(formattingObject.length > 0))) {
		$.simpleAlert("[" + 格式化对象 + "]" + 不允许为空, "info", 2000);
		return false;
	}
	disableAll();
	awsui.ajax.request({
		url: './jd',
		type: 'POST',
		dataType: "json",
		alert: false,
		data: {
			sid: document.getElementById('sid').value,
			cmd: "CONSOLE_M_DW_REGISTER_SAVE",
			classname: classname,
			formattingObject: formattingObject,
			dwViewId: dwViewId,
			appId: $("#appId").val(),
			processGroupName: processGroupName,
			processGroupId: processGroupId,
			triggerValue: triggerValue
		},
		success: function (ro) {
			enableAll();
			if (ro.result == "ok") {
				$.simpleAlert(注册 + "Java" + 触发器成功, "ok", 2000);
			} else if (ro.result == "warning") {
				$.simpleAlert(ro.msg, "info", 3000);
			} else {
				var msg = ro.msg;
				if (ro.data && ro.data.desc) {
					msg += "\n" + ro.data.desc;
				}
				$.simpleAlert(msg, "error", 2000);
				setTimeout(function () {
					parent.errorAfertRefresh(msg, window);
				}, 2000);
			}
			refreshTextAreaContent();
		}
	});
}

function refreshTextAreaContent() {
	var dwViewId = document.getElementById('dwViewId').value;
	var processGroupName = document.getElementById('processGroupName').value;
	var processGroupId = document.getElementById('processGroupId').value;
	awsui.ajax.request({
		url: './w',
		type: 'POST',
		data: {
			sid: document.getElementById('sid').value,
			cmd: "CONSOLE_M_DW_REGISTERCONTENT_DATA_HTML",
			dwViewId: dwViewId,
			processGroupName: processGroupName,
			processGroupId: processGroupId,
			appId: $("#appId").val()
		},
		success: function (msg) {
			document.getElementById("textareaContent").innerHTML = msg;
			if (isReadOnlyAppAuth) {
				$("#textareaContent button").remove();
			}
			parent.changeTabScroll.focusTabScroll("designBusinessEventZone");
		}
	});
}

function discharge(triggerValue, classname, formattingObjects) {
	var confirm = function (input) {
		disableAll();
		var dwViewId = document.getElementById('dwViewId').value;
		var processGroupName = document.getElementById('processGroupName').value;
		var processGroupId = document.getElementById('processGroupId').value;
		var dischargeName = document.getElementById('LoginName').innerHTML;
		awsui.ajax.request({
			url: './jd',
			type: 'POST',
			dataType: "json",
			alert: false,
			data: {
				sid: document.getElementById('sid').value,
				cmd: "CONSOLE_M_DW_EVENTTRIGGER_REMOVE",
				dwViewId: dwViewId,
				appId: $("#appId").val(),
				processGroupName: processGroupName,
				processGroupId: processGroupId,
				dischargeName: classname,
				formattingObject: formattingObjects,
				triggerValue: triggerValue
			},
			success: function (r) {
				enableAll();
				if (r.result = "ok") {
					$.simpleAlert(卸载成功, "ok", 2000);
				} else {
					$.simpleAlert(卸载失败 + "：" + r.msg, "error");
				}
				refreshTextAreaContent();
			}
		});
	}
	awsui.MessageBox.confirm(提示, 确认要卸载这个类吗 + "？", confirm);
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

//检查类名是否合法
function checkClassLink(classNam) {
	classNam = $.trim(classNam);
	var classes = classNam.split(".");
	var exp = /^[A-Za-z\$]+.*/;
	var exp2 = /[~!@#%\^\&\*\(\)\-\=\{\}\[\]\+\\|:;"'<>,\.\/\?]/g
	var isok = true;
	for (var i = 0; i < classes.length; i++) {
		if (!exp.test(classes[i]) || exp2.test(classes[i])) {
			isok = false;
			break;
		}
	}
	return isok;
}

//接口提示信息
function showUseInfo() {
	var showtype = $("#triggerId").val();
	var showFunc = function (id) {
		$("div[example=true]").each(function () {
			if ($(this).attr("id") == id) {
				$(this).show();
			} else {
				$(this).hide();
			}
		});
	}
	if (showtype == "format_sql") {
		showFunc("sqlfor");
	} else if (showtype == "customize_comp") {
		showFunc("uifor");
	} else if (showtype == "format_grid") {
		showFunc("gridfor");
	} else if (showtype == "before_delete") {
		showFunc("beforeDeletefor");
	} else if (showtype == "after_delete") {
		showFunc("afterDeletefor");
	} else if (showtype == "before_load") {
		showFunc("loadfor");
	} else if (showtype == "custom_grid_data") {
		showFunc("custom_grid_data_for");
	} else {
		$.simpleAlert(请选择 + "[" + 触发器类型 + "]", "info", 2000);
		return false;
	}
	var auto = autoWinSize();
	$("#showUseInfo").dialog({
		height: auto.height,
		width: auto.width,
		scrollDiv: $("#content"),
		buttons: [{
			text: 秒懂,
			cls: "blue",
			handler: function () {
				$("#showUseInfo").dialog("close");
			}
		}]
	});
	$("#content").css({
		height: auto.height - 111,
		padding: "11px"
	});
	$(".dialog-wrap.dlg-content").css({"padding-bottom": "1px"});
}

function autoWinSize() {
	var clientHeight = document.documentElement.clientHeight - 100;
	var clientWidth = document.documentElement.clientWidth * 0.85;
	var ex = getExplorer();
	var exheight = 24;
	if ("Firefox" == ex) {
		exheight += 10;
	}
	if ("IE" == ex) {
		exheight += 15;
	}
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
		clientHeight = 496 + exheight;
	}
	return {
		height: clientHeight,
		width: clientWidth
	}
}
