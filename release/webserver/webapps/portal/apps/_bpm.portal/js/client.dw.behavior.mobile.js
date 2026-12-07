
//兼容pc调用
DWtreeHelp = {
	init: function () {
	}
};
(function () {
	FrmDialog = FrmDialog ? FrmDialog : {};
	FrmDialog.close = function () {
		popWin.close();
	}
	if($.browser.isFirefox){
		$("head").append("<style>#dw_centerGrid,#viewMenuDiv {overflow:hidden !important;}</style>")
	}
})();
$(document).ready(function () {
	if($("#dw_centerGrid .awsui-message-page").length > 0){
		DWMobile.resize();
		return;
	}
	if (viewType != "com.actionsoft.bpms.dw.exec.layout.LayoutE" && viewType != "com.actionsoft.bpms.dw.exec.layout.LayoutD" && dwReportType != 4) {
		DWMobile.init();
	} else {
		$("#viewMenuDiv button.DW_view.unselect").on("tap", function () {
			changeView(this);
		});
		DWMobile.resize();
		$(window).resize(function () {
			DWMobile.resize();
		})
	}
});
//版本1.0
var popWin = {
	openerCount: 0,
	targetingObj: {},
	lastTarget: null,
	tempIds: [],//临时用
	open: function (obj) {
		this.zindex = obj.zindex ? obj.zindex : 10;
		var id = obj.id ? obj.id : ("win" + Date.parse(new Date()) / 1000 + this.openerCount);
		var target = obj.target;
		this.lastTarget = this.targetingObj[id] = target;
		this.mask(id);
		if (obj.css) {
			target.css(obj.css);
		}
		target.show();
		target.data("wid", id);
		target.data("closecallback", obj.closecallback);
		if (obj.callback) {
			obj.callback();
		}
		if (obj.closeMinDelay) { //关闭最小延迟
			target.closeNoReady = true;
			setTimeout(function () {
				target.closeNoReady = false;
			}, obj.closeMinDelay);
		}
		return id;
	},
	close: function (obj) {
		obj = obj ? obj : {target: this.lastTarget};
		if (obj.target == null) {
			obj.target = obj.id == null ? this.lastTarget : this.targetingObj[obj.id];
		}
		if (obj.target == null) {
			return;
		}
		obj.id = obj.id ? obj.id : obj.target.data("wid"); //可能无用
		var target = this.targetingObj[obj.id]; //可能无用
		if (!target || target.closeNoReady) {
			return;
		}
		if (obj.id && target) {
			var ishide = true;
			if (target.data("closecallback")) {
				ishide = target.data("closecallback")();
			}
			if (ishide == null || ishide == true) {
				target.hide();
			}
			target.data("wid", null);
			target.data("closecallback", null);
			this.mask(obj.id, "close");
		}
	},
	createMask: function (obj) {//用于只打开一个临时mask
		var id = "win" + Date.parse(new Date()) / 1000 + this.openerCount;
		this.targetingObj[id] = true;
		this.tempIds.push(id);
		obj = obj ? obj : {};
		obj.clickToClose = false;
		this.mask(id, null, obj);
	},
	closeMask: function () { //用于只打开一个临时mask
		this.mask(this.tempIds[this.tempIds.length - 1], "close");
		this.tempIds.splice(this.tempIds.length - 1, this.tempIds.length);
	},
	mask: function (id, method, obj) {
		if (!this.targetingObj[id]) {
			return;
		}
		var maskid = "dw_m_mask" + id;
		if (method == "close") {
			delete this.targetingObj[id];
			this.openerCount--;
			$("#" + maskid).fadeOut(200, function () {
				$(this).remove();
			})
		} else {
			this.openerCount++;
			var zind = this.zindex - 1 + this.openerCount;
			var mask = $("<div id=\"" + maskid + "\" class=\"dw_m_mask\" style=\"z-index:" + zind + ";height:" + $(window).height() + "px;width:" + $(window).width() + "px;display:none;\"/>");
			if (obj && obj.css) {
				mask.css(obj.css);
			}
			$("body").append(mask);
			mask.fadeIn(200);
			setTimeout(function () {
				$("#" + maskid).on("tap", function (e) {
					if (obj == null || obj.clickToClose !== false) {
						popWin.close({id: id});
					}
					e.stopPropagation();
					e.preventDefault();
					return false;
				});
			}, 100);//延迟避免冒泡
		}
	},
	extend: {
		moveOpen: function (obj) {
			var delay = obj.delay;
			var ps = obj.target;
			var outcss = obj.outcss;
			var incss = obj.incss;
			var that = this;
			if (this.noReady) {
				return;
			}
			if (!obj.target.data("isMoveBody") && !obj.target.parent().is("body")) {
				ps.appendTo($("body"));
				obj.target.data("isMoveBody", true);
			}
			if (ps.is(":hidden")) {
				this.noReady = true;
				popWin.open({
					target: ps,
					closeMinDelay: delay,
					css: outcss,
					callback: function () {
						if (obj.callback) {
							obj.callback();
						}
					},
					closecallback: function () {
						setTimeout(function () {
							ps.css(incss);
						}, 1);
						setTimeout(function () {
							ps.hide();
							that.noReady = false;
						}, delay);
						if (obj.closecallback) {
							obj.closecallback();
						}
						return false;
					}
				});
			} else {
				popWin.close({
					target: ps
				});
			}
		}
	}
}

function changeView(obj) {
	var dwViewId = $(obj).attr("dvid");
	$(obj).removeClass("unselect").addClass("select");
	$("#viewMenuDiv").find("button.select").removeClass("select").addClass("unselect");
	var url = encodeURI("./w?sid=" + sessionId + "&cmd=CLIENT_DW_PORTAL&processGroupName=" + processGroupName + "&processGroupId=" + processGroupId + "&dwViewId=" + dwViewId);
	window.location = url;
	return false;
}

// 以后再加任何参数都放在param里
function openPage(target, id, title, url, w, h, sw, m, buttons, e) {
	var targetType = null;
	if (typeof target == "object") {
		targetType = target.target, id = target.id != null ? target.id : id, title = target.title != null ? target.title : title, url = target.url != null ? target.url : url, w = target.w != null ? target.w : w, h = target.h != null ? target.h : h, sw = target.sw != null ? target.sw : sw, m = target.m != null ? target.m : m, buttons = target.buttons != null ? target.buttons : buttons, e = target.e != null ? target.e : e;
	} else {
		targetType = target;
	}
	var head = window.location.origin + window.location.pathname.substring(0, window.location.pathname.indexOf("/w"));
	if (awsWebview.isMobileAWSApp()) {
		$(document).off("visibilitychange.closeToRefresh").on("visibilitychange.closeToRefresh", () => {
			if (document.visibilityState == "visible") {
				DWMobile.dataModel.refreshData({isRecovery: true});
			}
		});
		url = url.replace("./", head + "/");
		if (!this.dw_open_web_view) {
			this.dw_open_web_view = true;
			awsWebview.openWebview(url, true);
		}
		var that = this;
		setTimeout(function () {
			that.dw_open_web_view = false;
		}, 500);
	} else if (window.dd || window.dingtalk) {
		url = url.replace("./", head + "/");
		$(document).off("visibilitychange.closeToRefresh").on("visibilitychange.closeToRefresh", () => {
			if (document.visibilityState == "visible") {
				DWMobile.dataModel.refreshData({isRecovery: true});
			}
		});
		var win = parent.dd && parent.dd.biz ? parent : window;
		if(window.top != null && parentwindow.top && window.top.dd.biz){
			win = window.top;
		}
		win.dd.biz.util.openLink({
			url: url,//要打开链接的地址
			onSuccess: function (result) {
				/**/
			},
			onFail: function (err) {
			}
		});
	}
//	else if (window.tt && tt.miniProgram) {
//		url = url.replace("./", head[0] + "/");
//		url = encodeURIComponent(url);
//		tt.miniProgram.navigateTo({
//			url: "../out/icons?url=" + url,
//		});
//	}
	else {
		// var urlarr = window.location.href.split("?");
		// var cookieUrl = urlarr[0] + "?sid=" + sessionId + "&cmd=CLIENT_DW_PORTAL&processGroupId=" + processGroupId + "&appId=" + $("#appId").val() + "&dwViewId=" + dwViewId
		// //企业微信访问
		//setCookie("mobile-weixin-parent-window-url",cookieUrl);
		//企业微信访问
		setCookie("mobile-weixin-parent-window-url", window.location.href);
		setCookie("mobile-weixin-list", "mobile-weixin-list");
		var target = $("#dw_mobile_target");
		target.find("iframe").css({height: $(window).height(), width: $(window).width()})
		popWin.open({
			target: target,
			css: {
				"width": $(window).width(),
				"height": $(window).height(),
				"z-index": 12,
				"background-color": "white",
				"position": "absolute",
				"top": 0,
				"left": 0
			},
			closecallback: function () {
				//alert(3)
			}
		});
		target.find("#dw_mobile_target_frame").attr("src", url);
	}
	e = window.event ? window.event : e;
	if (e != null && e.stopPropagation != null) {
		e.stopPropagation();
	}
}

/**
 * 设置Cookie
 */
function setCookie(cookieName, cookieValue, expires, path, domain, secure) {
	var Days = 30;
	var exp = new Date();
	exp.setTime(exp.getTime() + Days * 24 * 60 * 60 * 1000);
	document.cookie = cookieName + "=" + escape(cookieValue) + ";expires=" + exp.toGMTString();
}

/*
 * 系统预置的行为，打开一个表单
 */
function openForm(rowData, target, processDefId, activityDefId, bindid, boName, title, w, h, sw, m, e) {
	if (typeof target == "object") {
		processDefId = target.processDefId != null ? target.processDefId : processDefId;
		activityDefId = target.activityDefId != null ? target.activityDefId : activityDefId;
		bindid = target.bindid != null ? target.bindid : bindid;
		boName = target.boName != null ? target.boName : boName;
		title = target.title != null ? target.title : title;
		w = target.w != null ? target.w : w;
		h = target.h != null ? target.h : h;
		sw = target.sw != null ? target.sw : sw;
		m = target.m != null ? target.m : m;
		e = target.e != null ? target.e : e;
	}
	var url = "./w?sid=" + sessionId;
	url += "&cmd=CLIENT_DW_FORM_OPENPAGE";
	url += "&bindid=" + bindid;
	url += "&dwId=" + dwId;
	url += "&dwViewId=" + dwViewId;
	url += "&processDefId=" + processDefId;
	taskInstId = rowData._TASKID;
	if (taskInstId == null && rowData.AWS_DW_FIXED_COLUMN_TASKID != null) {
		taskInstId = rowData.AWS_DW_FIXED_COLUMN_TASKID;
	}
	url += "&taskInstId=" + (taskInstId == null ? "" : taskInstId);
	targetWin = 'newMessage' + bindid;
	var param = buildTargetParam(target, targetWin, title, url, w, h, sw, m, null, e);
	openPage(param);
}

function buildTargetParam(target, id, title, url, w, h, sw, m, buttons, e) {
	// 为兼容旧参数
	if (typeof target == "object") {
		target.id = id;
		target.url = url;
		return target;
	}
	return {
		target: target,
		id: id,
		title: title,
		w: w,
		url: url,
		h: h,
		sw: sw,
		m: m,
		buttons: buttons,
		e: e
	}
}

function openReadonlyForm(rowData, target, processDefId, activityDefId, bindid, boName, title, w, h, sw, m, e) {
	if (typeof target == "object") {
		processDefId = target.processDefId != null ? target.processDefId : processDefId, activityDefId = target.activityDefId != null ? target.activityDefId : activityDefId, bindid = target.bindid != null ? target.bindid : bindid, boName = target.boName != null ? target.boName : boName, title = target.title != null ? target.title : title, w = target.w != null ? target.w : w, h = target.h != null ? target.h : h, sw = target.sw != null ? target.sw : sw, m = target.m != null ? target.m : m, e = target.e != null ? target.e : e;
	}
	var url = "./w?sid=" + sessionId;
	url += "&cmd=CLIENT_DW_FORM_READONLYPAGE";
	url += "&bindid=" + bindid;
	url += "&dwId=" + dwId;
	url += "&dwViewId=" + dwViewId;
	url += "&processDefId=" + processDefId;
	taskInstId = rowData._TASKID;
	if (taskInstId == null && rowData.AWS_DW_FIXED_COLUMN_TASKID != null) {
		taskInstId = rowData.AWS_DW_FIXED_COLUMN_TASKID;
	}
	url += "&taskInstId=" + (taskInstId == null ? "" : taskInstId);
	targetWin = 'newMessage' + bindid;
	var param = buildTargetParam(target, targetWin, title, url, w, h, sw, m, null, e);
	openPage(param);
}

// 修改表单
function openModifyForm(rowData, target, processDefId, activityDefId, bindid, boName, title, w, h, sw, m, e) {
	if (typeof target == "object") {
		processDefId = target.processDefId != null ? target.processDefId : processDefId, activityDefId = target.activityDefId != null ? target.activityDefId : activityDefId, bindid = target.bindid != null ? target.bindid : bindid, boName = target.boName != null ? target.boName : boName, title = target.title != null ? target.title : title, w = target.w != null ? target.w : w, h = target.h != null ? target.h : h, sw = target.sw != null ? target.sw : sw, m = target.m != null ? target.m : m, e = target.e != null ? target.e : e;
	}
	var styleState = rowData.AWS_DW_FIXED_COLUMN_STYLE;
	var taskstate = rowData._TASKSTATE;
	if (taskstate != null && taskstate == "4") {
		openForm(rowData, target, processDefId, activityDefId, bindid, boName, title, w, h, sw, m, e);
		return;
	}
	var url = "./w?sid=" + sessionId;
	url += "&cmd=CLIENT_DW_FORM_MODIFYPAGE";
	url += "&bindid=" + bindid;
	url += "&dwId=" + dwId;
	url += "&dwViewId=" + dwViewId;
	url += "&processDefId=" + processDefId;
	taskInstId = rowData._TASKID;
	if (taskInstId == null && rowData.AWS_DW_FIXED_COLUMN_TASKID != null) {
		taskInstId = rowData.AWS_DW_FIXED_COLUMN_TASKID;
	}
	url += "&taskInstId=" + (taskInstId == null ? "" : taskInstId);
	targetWin = 'newMessage' + bindid;
	var param = buildTargetParam(target, targetWin, title, url, w, h, sw, m, null, e);
	openPage(param);
}

// 在指定位置打开表单
function openById(openstate, target, id) {
	if (target != undefined && target != null && target != "") {
		var myiframe = document.getElementById(target);
		var sid = document.getElementById("sid").value;
		myiframe.src = encodeURI("./w?sid=" + sid + "&cmd=WorkFlow_Execute_Worklist_BindReport_Open&id=" + id + "&openstate=0&task_id=0");
	}
	$("#singleDlg").dialog("close");
}

function addData(processDefId, taskTarget) {
	var menus = $("#more-contextmenu li");
	if (menus.length == 0) {
		$.simpleAlert("当前流程可能没有授予启动权限，请检查", "error", 2000, {
			model: true
		});
		return;
	} else if (menus.length == 1) {
		processDefId = menus.attr("id");
		taskTarget = taskTarget == null ? $("#" + processDefId).attr("target") : taskTarget;
	} else if (menus.length > 1 && processDefId == null) {
		$("#more-contextmenu").css("z-index", -1).show();
		var menu = $("#more-contextmenu");
		menu.css({
			"max-height": 300,
			"overflow": "auto"
		});
		popWin.open({
			target: menu,
			css: {
				"z-index": 22,
				"top": ($(window).height() - menu.outerHeight()) / 2,
				"left": ($(window).width() - menu.outerWidth()) / 2,
			},
			closecallback: function () {
			}
		});
		return false;
	}
	$("#more-contextmenu").hide();
//校验是否存在导入任务
	var isImport = false;
	if (dataBaseType == "sqlserver") {
		awsui.ajax.request({
			url: './jd',
			dataType: "json",
			data: {
				sid: sessionId,
				cmd: "CLIENT_DW_DATA_IMPORT_RUNNING_CHECK",
				dwId: dwId,
				dwViewId: dwViewId
			},
			alert: false,
			async: false,
			success: function (res) {
				isImport = res.data.isImport;
			}
		});
	}
	if (isImport) {
		$.simpleAlert(存在正在导入的任务请稍后新建, "info", 3000);
		return;
	}
	processDefId = processDefId.replace("n_edit_", "");
	var addCmd = 'CLIENT_BPM_WORKLIST_PROCESSINST_CREATE_AJAX';
	if (engineType == 0) {
		addCmd = 'CLIENT_BPM_WORKLIST_PROCESSINST_CREATE_AJAX_PREPAGE';
	}
	targetWin = 'newMessage' + new Date().getTime();
	var url = "./w?sid=" + sessionId + "&cmd=" + addCmd;
	url += "&processDefId=" + processDefId;
	url += "&processGroupId=" + processGroupId;
	if (!(window.dd || window.dingtalk)) {
		url += "&title=" + encodeURI(processGroupName);
	}
	awsui.ajax.request({
		type: "POST",
		url: "./w",
		async: false,
		data: {
			cmd: addCmd,
			sid: $("#sid").val(),
			processGroupId: processGroupId,
			processDefId: processDefId,
			title: encodeURI(processGroupName)
		},
		success: function (url) {
			openPage({
				id: targetWin,
				url: url
			});
		}
	});
	// openPage({
	// 	id: targetWin,
	// 	url: url
	// });
}

function openUrlByFrame(iframeZoneId, param, isFrame) {
	if (isFrame == null) {
		isFrame = true;
	}
	var frame;
	var $obj;
	if (isFrame) {
		var pf = $("#" + iframeZoneId);
		if (pf.length == 0) {
			$.simpleAlert("打不开此链接，原因：不存在此iframe，请联系管理员", "info", 2000);
			return false;
		}
		frame = pf[0].contentWindow;
	} else {
		frame = iframeZoneId;
	}
	var acurl = param.action ? param.action : "./w";
	var html = "<form action='" + acurl + "' method='post' target='_self' id= 'dwopenform'>"
	$.each(param, function (key) {
		if (key == "action" || key == "needTarget") {
			return true;
		}
		html += "<input  name='" + key + "' type='hidden'/>";
	});
	html += "</form>";
	var setValuesAndSubmit = function (form) {
		var i = 0;
		var inputs = form.getElementsByTagName("input");
		$.each(param, function (key, val) {
			var val = param[key];
			if (key == "action" || key == "needTarget") {
				return true;
			}
			if (typeof val == "object") {
				val = JSON.stringify(param[key]);
			}
			inputs[i].value = val;
			i++;
		});
		form.submit()
	}
	if (param.needTarget) {
		$("body").append(html);
		setValuesAndSubmit($("#dwopenform").attr("target", iframeZoneId).get(0));
	} else {
		if (isFrame) {
			frame.document.write(html);
		} else {
			var nodep = document.createElement('div');
			nodep.innerHTML = html;
			frame.document.body.appendChild(nodep);
		}
		setTimeout(function () {
			setValuesAndSubmit(frame.document.getElementById("dwopenform"));
		}, 1);
	}
}

function doCasadeWidth() {
	if ($('.awsui-selectdiv').length > 0) {
		$(".dw_mobile_data").each(function () {
			var num = $(this).find('.like_condtion').length;
			var widthp = $(this).width();
			var numC = $(this).find('.awsui-select-span').length;
			var initWidth = (widthp - 5 * num - (numC * 11)) / numC;
			$(this).find('.awsui-select-span').css('width', initWidth).css('min-width', initWidth);
		});
	}
	if ($('.dw_mobile_data').length > 0) {
		$(".dw_mobile_data").each(function () {
			var widthD = $(this).width();
			var linkD = $(this).find('.dw_mobile_data_link').width();
			var inputNum = $(this).find('.awsui-input').length;
			var widthInput = "calc(" + 100 / inputNum + "% - " + (linkD + 2) / inputNum + "px)"
			$(this).find('.awsui-input').css('width', widthInput).css('min-width', widthInput);
		});
	}
}

function doCascade(id, level) {
	var nowObj = $("#" + id + level);
	if (nowObj.val() == null) {
		nowObj.customSelect('');
		return;
	}
	var nextObj = $("#" + id + (level + 1));
	if (nowObj.val() != "") {
		var params = {
			value: nowObj.val(),
			sid: sessionId,
			cmd: "CLIENT_DW_SEARCHER_CASCADE",
			appId: $("#appId").val(),
			dwViewId: dwViewId,
			level: level,
			searcherId: id,
			processGroupId: processGroupId
		};
		var ajax = {
			url: './jd',
			dataType: "json",
			data: params,
			alert: false,
			// async : false,
			success: function (res) {
				if (res.result == "ok") {
					var options = res.data.options;
					var defalut = res.data.defalut;
					// 更改数据显示
					var html = "<option value=''>请选择</option>";
					var isSelect = false;
					for (var i in options) {
						if (!isSelect) {
							isSelect = options[i].value == defalut ? true : false;
						}
						html += "<option value='" + options[i].value + "'>" + options[i].name + "</option>";
					}
					nextObj.html(html);
					// 初始化后续的组件为空
					var i = level;
					while (1 == 1) {
						var childrenObj = $("#" + id + (++i));
						if (childrenObj.length == 0) {
							break;
						}
						childrenObj.customSelect("");
					}
					if (isSelect) {
						nextObj.customSelect(defalut);
						if (!res.data.isLast) {
							doCascade(id, level + 1);
						}
					}
				}
			}
		}
		awsui.ajax.request(ajax);
	} else {
		while (1 == 1) {
			var childrenObj = $("#" + id + (++level));
			if (childrenObj.length == 0) {
				break;
			}
			childrenObj.customSelect("");
		}
	}
}

//兼容地址簿
var mobileChooseDivShow = {
	openMobileDialog: function () {
		var win = parent.$ !== undefined ? parent : window;
		if ($("#grid_data_open_frame_mobile").length > 0) {
			win = win.$ !== undefined ? win : window;
		}
		var src = win.$("#grid_data_open_frame_mobile").attr('src');
		if (src == '') {
			$("#frmMain").hide();
		} else {
			win.$("#grid_data_open_div").hide();
		}
		win.$("#boItemNameSearch_div").show();
	},
	close: function (isSelf) {
		var win = parent.$ !== undefined ? parent : window;
		win.$("#boItemNameSearch_div").hide();
		win.$("#boItemNameSearch_div").html("");
		var src = win.$("#grid_data_open_frame_mobile").attr('src');
		if (src == '') {
			$("#frmMain").show();
		} else {
			win.$("#grid_data_open_div").show();
		}
	}
};
var DWmobileUIPlugIn = {
	initAll: function () {
		for (var i in xmlConfig) {
			DWmobileUIPlugIn.init("xml", {boItemName: xmlConfig[i][0], config: xmlConfig[i][1]});
		}
		for (var i in addressConfig) {
			DWmobileUIPlugIn.init("address", {boItemName: addressConfig[i][0], config: addressConfig[i][1]});
		}
		for (var i in treeDictConfig) {
			DWmobileUIPlugIn.init("dictTree", {boItemName: treeDictConfig[i][0], config: treeDictConfig[i][1]});
		}
	},
	init: function (type, options) {
		if ($(".awsui-dw-dataPlugIn").length == 0) {
			var html = [];
			html.push("<div class=\"awsui-dw-dataPlugIn\">");
			html.push("<div class=\"awsui-dw-dataPlugIn-toolbar\">");
			html.push("<div class=\"awsui-dw-dataPlugIn-t-l\">");
			html.push("<div class=\"awsui-dw-dataPlugIn-btn\" name=\"p-back\">返回</div>");
			html.push("</div>");
			html.push("<div class=\"awsui-dw-dataPlugIn-t-r\">");
			html.push("<div class=\"awsui-dw-dataPlugIn-btn\" name=\"p-clear\">清空</div>");
			html.push("<div class=\"awsui-dw-dataPlugIn-btn\"  name=\"p-ok\">确定</div>");
			html.push("</div>");
			html.push("</div>");
			html.push("<div class=\"awsui-dw-dataPlugIn-content\">");
			html.push("</div>");
			html.push("</div>");
			$("body").append(html.join(""));
			this.bindEvent();
		}
		if (type == "xml") {
			this.dict.init(options, this);
		} else if (type == "address") {
			this.address.init(options, this);
		} else if (type == "dictTree") {
			this.dictTree.init(options, this);
		}
	},
	openPlug: function () {
		popWin.open({
			target: $(".awsui-dw-dataPlugIn"),
			css: {
				"z-index": 22
			},
			closecallback: function () {
			}
		});
	},
	bindEvent: function () {
		var that = this;
		$("div.awsui-dw-dataPlugIn-btn[name=p-back]").on("tap", function (e) {
			popWin.close({
				target: $(".awsui-dw-dataPlugIn")
			});
			e.stopPropagation();
			e.preventDefault();
			return false;
		});
		$("div.awsui-dw-dataPlugIn-btn[name=p-clear]").on("tap", function (e) {
			that.clearBack();
			popWin.close();
			e.stopPropagation();
			e.preventDefault();
			return false;
		});
	},
	dictTree: {
		init: function (options, superObj) {
			var boItemName = options.boItemName;
			$("#" + boItemName + "VAL").off("tap").on("tap", function () {
				if ($("#" + boItemName + "VAL").attr("disabled")) {
					return;
				}
				$("#" + boItemName).blur();
				treeDictMobile.init(boItemName, options.config);
			});
		}
	},
	dict: {
		init: function (options, superObj) {
			this.bindEvent(options, superObj);
		},
		bindEvent: function (options, superObj) {
			var boItemName = options.boItemName, config = unescape(options.config);
			$("#" + boItemName).attr("readonly", true);
			var configo = JSON.parse(config);
			var okbtn = $("div.awsui-dw-dataPlugIn-btn[name=p-ok]");
			$("#" + boItemName).on("tap", function () {
				if (configo.multiple) {
					okbtn.show();
					okbtn.off("tap").on("tap", function (e) {
						$("#awsui-dw-dataPlugIn-xml-frame")[0].contentWindow.getFormValue();
						popWin.close();
						e.stopPropagation();
						e.preventDefault();
						return false;
					});
				} else {
					okbtn.hide();
				}
				superObj.clearBack = function () {
					$("#" + boItemName).val("");
				}
				var configVal = config;
				var param = {
					cmd: "CLIENT_UI_XMLDICT_OPEN",
					sid: sessionId,
					config: configVal,
					appId: $("#appId").val(),
					pageIndex: "1",
					// bindValue: "",
					// boId: "",
					// processInstId: $("#processInstId").val(),
					// taskInstId: $("#taskInstId").val(),
					containerType: !configo.multiple ? "common" : "multichoice"
				};
				$(".awsui-dw-dataPlugIn-content").html("<iframe  id='awsui-dw-dataPlugIn-xml-frame' frameborder=0 style='width:100%;height:100%'></iframe>");
				openUrlByFrame("awsui-dw-dataPlugIn-xml-frame", param, true);
				superObj.openPlug();
			})
		}
	},
	address: {
		init: function (options, superObj) {
			var boItemName = options.boItemName, config = options.config, dom = $("#" + boItemName);
			dom.addClass("dw-s-address");
			if (dom.attr("type") == 'hidden') {
				return;
			}
			if (config) {
				config.callback = function () {
					popWin.close();
				}
				if (config.addressType == "user") {
					config.sourceField = config.sourceField == "not" || config.sourceField == null || config.sourceField == "" ? "USERNAME" : config.sourceField;
					config.targetField = boItemName;
				} else {
					config.deptSourceField = config.deptSourceField == "not" || config.deptSourceField == null || config.deptSourceField == "" ? "DEPTNAME" : config.deptSourceField;
					config.deptTargetField = boItemName;
				}
				if (config.isKV) {
					if (config.addressType == "user") {
						config.sourceField = "USERNAME,UID";
						config.targetField = boItemName + "," + boItemName.substring(0, boItemName.length - 4);
					} else {
						config.deptSourceField = "DEPTNAME,DEPTID";
						config.deptTargetField = boItemName + "," + boItemName.substring(0, boItemName.length - 4);
					}
					config.isClearData = true;
					config.clearField = boItemName + "|" + boItemName.substring(0, boItemName.length - 4);
				}
				var addressType = config.addressType;
				var isAdvMode = config.isAdvMode;
				config.isSelf = true;
				if (addressType == "user" && !isAdvMode) { // 普通地址簿
					dom.address({
						isSelf: true,
						"isLiveSearch": false,
						"filter": {
							"isAdvMode": false,
							"isAddTeam": true,
							"addressSetting": {
								"choiceType": config.addressSetting.choiceType,
								"delimiter": config.addressSetting.delimiter,
								"isMapFormat": false}
						}
					});
				} else if ((addressType == "user" && isAdvMode) || addressType == "dept") { // 高级地址簿和部门地址簿
					dom.address({
						filter: config
					});
				}
				if (config.addressSetting && config.addressSetting.delimiter) { // 增加分隔符，被级联使用
					dom.data("separator", config.addressSetting.delimiter);
				} else {
					dom.data("separator", " ");
				}
			}
			dom.attr("readonly", "readonly");
			$(".awsui-address").width("calc(100% - 10px)");
			this.bindEvent(options, superObj);
		},
		bindEvent: function (options, superObj) {
			// var boItemName = options.boItemName,config = options.config;
			// var configo = config;
			// var okbtn = $("div.awsui-dw-dataPlugIn-btn[name=p-ok]");
			// if(!configo.multiSelect){
			// 	okbtn.hide();
			// }else{
			// 	okbtn.show();
			// 	okbtn.off("tab").on("tab",function(){
			// 		$("#awsui-dw-dataPlugIn-xml-frame")[0].contentWindow.getFormValue();
			// 		popWin.close();
			// 	});
			// }
			// $("#"+boItemName).on("tap",function(){
			// 	superObj.clearBack = function(){
			// 		$("#"+boItemName).val("");
			// 	}
			// 	superObj.openPlug();
			// })
		}
	}
}

function removeData(option) {
	var mycmd = 'CLIENT_DW_BODATA_REMOVE';
	if (option != null && option.cmd != null) {
		mycmd = option.cmd;
	}
	var selectList = "";
	if (isSingleRecord) {
		var processInstId = document.getElementById("processInstId").value;
		selectList = " " + processInstId + "|true|1|0|" + "ID";
	} else {
		selectList = getGridSelectedDel();
	}
	var newselectList = [];
	var newselectListId = [];
	var al = "";
	var t = selectList.split(" ");
	if (t.length > 0) {
		for (var i = 1; i < t.length; i++) {
			if (t[i].indexOf("|")) {
				var m = t[i].split('|');
				if (m[1] == "false") { // 不允许删除记录
					var msg = "", lineIndx = m[2] - 1 + 2;
					if (m[3] == "1") {
						msg = "您选择的第 " + lineIndx + "行流程不允许删除";
					} else if (m[3] == "2") {
						msg = "您选择的第 " + lineIndx + "行流程已开始，不允许删除";
					} else if (m[3] == "3") {
						msg = "您选择的第 " + lineIndx + "行为流程通知，不允许删除";
					} else {
						msg = "您选择的第 " + lineIndx + "行数据不允许删除";
					}
					al += msg;
					if (i != t.length - 1) {
						al += "<br/>";
					}
				} else {
					newselectList.push(m[0]);
					newselectListId.push(m[4]);
				}
			}
		}
		if (al != "") {
			$.simpleAlert(al, "info", 1700 + t.length * 300);
			return;
		}
	}
	if (selectList == "") {
		$.simpleAlert('请选择一条以上的数据', 'info');
		return false;
	} else if (newselectList == '') {
		return false;
	} else {
		var msginfo = "确定要删除选定的记录吗";
		if (option != null && option.msginfo != null) {
			msginfo = option.msginfo;
		}
		awsui.MessageBox.confirm("提示", msginfo, function () {
			// 判断是否当前页为空
			var isPre = false, dataModel;
			if ($grid) {
				dataModel = $grid.awsGrid("option").dataModel;
				var datasnow = dataModel.data;
				var curPage = dataModel.curPage
				if (datasnow.length == newselectList.length && curPage > 1) {
					isPre = true;
				}
			}
			var params = {};
			params['sid'] = sessionId;
			params['cmd'] = mycmd;
			params['bindid'] = newselectList + "";
			params['id'] = newselectListId + "";
			params['boName'] = boName;
			params['processGroupId'] = processGroupId;
			params['dwViewId'] = dwViewId;
			params['appId'] = $("#appId").val();
			var ajax = {
				url: './jd',
				timeout: 600000,
				dataType: "json",
				data: params,
				alert: false,
				success: function (res) {
					if (res.result == "ok") {
						$.simpleAlert('删除成功', 'ok', 2000);
						DWMobile.dataModel.deleteRows({
							ids: newselectListId
						});
						popWin.close();
						if (option != null && option.callback != null) {
							option.callback(res);
						}
					} else {
						$.simpleAlert('删除失败：<br>' + res.msg, 'error', 3000);
					}
				},
				error: function (data, ioArgs) {
					$.simpleAlert('数据加载失败！请查看log日志', 'error');
				}
			}
			awsui.ajax.request(ajax);
		});
	}
}

// 不允许删除时显示复选框
function getGridSelectedDel() {
	var list = "";
	var selectedItems = getGridSelectedRows();
	var rPP = $grid ? $grid.awsGrid("option").pageModel.rPP : -1; //兼容卡片
	if (selectedItems.length) {
		for (var i = 0; i < selectedItems.length; i++) {
			var selectedobj = selectedItems[i], selectedItem = selectedobj.rowData, rowIndx = selectedobj.rowIndx;
			if (selectedItem !== null && getGridFieldValue(selectedItem, "AWS_DW_SELECTED_ID")) {
				var styleInfo = getGridFieldValue(selectedItem, "AWS_DW_FIXED_COLUMN_STYLE");
				var no = rPP == -1 ? rowIndx : (rowIndx % rPP);
				list += " " + selectedItem.AWS_DW_SELECTED_ID + "|" + styleInfo.isCanDelete + "|" + no + "|" + styleInfo.dMsg + "|" + selectedItem._ID;
			} // end if
		}
	}// end if
	return list;
}

/**
 * 树形手机数据字典
 */

var treeDictMobile = {
	config: null,
	data: null, //key 值 映射
	multiselect: false,
	separator: null,
	multData: null, //多选选中值
	isGetLeaf: false,
	isGetParent: false,
	fillBackFieldsConfig: null,
	scrollTop: 0,
	init: function (boItemName, config) {
		this.scrollTop = $("body").scrollTop();
		this.config = config;
		this.data = {};
		this.multiselect = this.config.multiselect ? true : false;
		this.isGetLeaf = this.config.mappingRule.indexOf("leaf") > -1 ? true : false;
		this.isGetParent = this.config.mappingRule.indexOf("parent") > -1 ? true : false;
		this.fillBackFieldsConfig = this.config.fillBackFields.split("|");
		this.multData = [];
		if (this.multiselect) {
			this.separator = this.config.separator;
			this.initHtmlData();
		}
		var isMobile = $("#isMobile").val();
		if (isMobile || isMobile == 'true') {
			//$("#boItemNameSearch_div").html("");
			//$("#boItemNameSearch_div").show('slide-in-right', 150);
			var that = this;
			var fn = function (r, listHtml) {
				//parent.$("#mainFormPage").hide();
				var listH = $(window).height() - 78;
				var html = "<header class='mui-bar mui-bar-nav' id='userHeader'>";
				html += "<button type=\"button\" class=\"mui-action-back mui-btn mui-btn-blue mui-btn-link mui-btn-nav mui-pull-left\"   id=\"chooseUserBack\"><span class=\"mui-icon mui-icon-left-nav\" style=\"padding-right:0;color:#4d4d4d\"></span><span style=\"color:#343434;\">" + 返回 + "</span></button>";
				if (that.multiselect) {
					html += "<button type=\"button\" id=\"setTreeValue\" class=\"mui-btn mui-btn-blue mui-btn-link mui-pull-right\">" + 确定 + "</button>";
					html += "<button type=\"button\" id=\"editTreeDatas\" class=\"mui-btn mui-btn-blue mui-btn-link mui-pull-right\" style='display: none'>" + 编辑选中数据 + "</button>";
				}
				html += "</header>";
				html += "<div class='treeDictDiv'>";
				html += "<div class='path'></div>";
				html += "<div class='ulList' style='height:" + listH + "px'>";
				html += "<ul class='mui-table-view'>";
				html += listHtml;
				html += "</ul></div></div>";
				var win = parent.$ !== undefined ? parent : window;
				if ($("#grid_data_open_frame_mobile").length > 0) {
					win = win.$ !== undefined ? win : window;
				}
				win.$("#boItemNameSearch_div").html(html);
				mobileChooseDivShow.openMobileDialog();
				that.setPath(-1);
				win.$("#chooseUserBack").off("click").on("click", function () {
					var spans = win.$("#boItemNameSearch_div .treeDictDiv span[pathId]");
					if (spans.length == 1) {
						that.close();
					} else {
						spans.eq(spans.length - 2).click();
					}
				});
				win.$("#editTreeDatas").off("click").on("click", function () {
					that.editTreeDatas();
				});
				win.$("#setTreeValue").off("click").on("click", function () {
					that.getValue();
				});
				that.isShowEditBtn();
			};
			this.getTreeDictHtml(-1, "/", fn);
		}
	},
	buildNoIDKey: function (data) {
		var key = "";
		for (var s = 0; s < this.fillBackFieldsConfig.length; s++) {
			if (s != 0) {
				key += "|";
			}
			key += data[this.fillBackFieldsConfig[s]];
		}
		return key;
	},
	initHtmlData: function () {
		var fBFs = this.fillBackFieldsConfig;
		var datay = [];
		var length = 0;
		for (var i = 0; i < fBFs.length; i++) {
			var filed = fBFs[i];
			var fval = $("#" + filed).val();
			var fdval = fval;
			if ($("#" + filed + "VAL").length > 0) {
				fdval = $("#" + filed + "VAL").val();
			}
			if (fval == "") {
				return;
			}
			var fv = fval.split(this.separator);
			var fd = fdval.split(this.separator);
			if (length == 0) {
				length = fv.length;
			} else if (length != fv.length) {
				//如果各个字段值的数量不对应，则不提供回显功能
				return;
			}
			for (var j = 0; j < fv.length; j++) {
				var val = fv[j];
				if (!datay[j]) {
					datay[j] = {};
				}
				datay[j][filed] = val;
			}
		}
		for (var i = 0; i < datay.length; i++) {
			var key = this.buildNoIDKey(datay[i]);
			this.data[key] = {
				fillBackFields: datay[i],
				displayFieldValue: fd[i] ? fd[i] : datay[i]
			};
			this.multData.push({
				value: key,
				displayVal: fd[i] ? fd[i] : key
			});
		}
	},
	getTreeDictHtml: function (pid, name, fn) {
		var that = this;
		awsui.ajax.request({
			type: "POST",
			url: "./jd",
			dataType: "json",
			alert: false,
			data: {
				sid: $("#sid").val(),
				config: BASE64.encoder(escape(JSON.stringify(that.config))),
				pid: pid,
				cmd: 'CLIENT_UI_TREEDICTIONARY_FILLBACK_LOADDATA',
				formData: "{\"" + this.fillBackFieldsConfig[0] + "\":\"" + $("#" + this.fillBackFieldsConfig[0]).val() + "\"}"
			},
			ok: function (r) {
				var isAllPath = that.config.allPath;
				var displayField = that.config.displayField;
				var html = "";
				if (r.result == "ok" && r.data.data != null) {
					for (var i = 0; i < r.data.data.length; i++) {
						var tdata = that.data[r.data.data[i]["pid"]];
						if (isAllPath) {
							var cfillbackFields = r.data.data[i].fillBackFields;
							var childNode = r.data.data[i];
							$.each(cfillbackFields, function (k, v) {
								cfillbackFields[k] = tdata != null ? (tdata.fillBackFields[k] + that.config.allPathSeparator + v.split("^")[1]) : v;
							});
							// 添加节点绝对路径展示值  用于回填展示
							var newDisplayFieldVal = "";//
							if (displayField != undefined && displayField != "" && tdata != null) {
								newDisplayFieldVal = tdata['displayFieldValue'] + that.config.allPathSeparator + childNode.displayFieldValue;
								childNode.displayFieldValue = newDisplayFieldVal;
							}
						}
						var d = r.data.data[i];
						if (that.multiselect) {
							var mcls = "mui-table-view-cell mui-indexed-list-item mui-checkbox mui-left mui-address-li";
							var inputextend = " style='top:6px;left:13px;' ";
							var checkVal = d.id;
							if (d.getFieldValue && d.getFieldValue != '') {
								checkVal = d.getFieldValue;
							}
							var check = that.isCheck(checkVal, name, d.fillBackFields);
							if (d.isLeaf) {
								if (that.isGetLeaf) {
									html += "<li class='" + mcls + " leaf ' checkVal='" + checkVal + "' value='" + d.id + "' pid='" + (d.pid != null ? d.pid : -1) + "'><div class='tree-dict-div'><input name='listCheck' type='checkbox' " + check + inputextend + "><span style='margin-left:23px;' class='tree-dict-normal'>" + d.name + "</span><div></li>";
								} else {
									html += "<li class='mui-table-view-cell  leaf simple' checkVal='" + checkVal + "' value='" + d.id + "' pid='" + (d.pid != null ? d.pid : -1) + "'><span class='tree-dict-normal'>" + d.name + "</span></li>";
								}
							} else {
								//是否可选非叶子节点
								if (that.isGetParent) {
									var sh = "<div class=''tree-dict-div'><input name='listCheck' type='checkbox'" + check + inputextend + "><a class='tree-dict-p' style='margin-left: 23px;'>" + d.name + "</a></div>";
									html += "<li class='" + mcls + "  branches' checkVal='" + checkVal + "'  value='" + d.id + "' pid='" + (d.pid != null ? d.pid : -1) + "'>" + sh + "</li>";
								} else {
									html += "<li class='mui-table-view-cell  branches ' checkVal='" + checkVal + "'  value='" + d.id + "' pid='" + (d.pid != null ? d.pid : -1) + "'><a class='tree-dict-p simple'>" + d.name + "</a></li>";
								}
							}
							check = "<div class=''tree-dict-div'><input name='listCheck' type='checkbox' checked></div>";
						} else {
							if (d.isLeaf) {
								html += "<li class='mui-table-view-cell  leaf simple' checkVal='" + checkVal + "' value='" + d.id + "' pid='" + (d.pid != null ? d.pid : -1) + "'><span class='tree-dict-normal'>" + d.name + "</span></li>";
							} else if (that.isGetParent) {
								html += "<li class='mui-table-view-cell  branches' checkVal='" + checkVal + "'  value='" + d.id + "' pid='" + (d.pid != null ? d.pid : -1) + "'><a class='tree-dict-p fdict'>" + d.name + "</a><div class='parentGetValDiv'></div></li>";
							} else {
								html += "<li class='mui-table-view-cell  branches' checkVal='" + checkVal + "' value='" + d.id + "' pid='" + (d.pid != null ? d.pid : -1) + "'><a class='tree-dict-p fdict'>" + d.name + "</a></li>";
							}
						}
						that.data[d.id] = d;
					}
					if (fn) {
						fn(r.data, html);
					}
					that.treeDictMobileBind();
				}
			},
			err: function (r) {
				$.simpleAlert(r.msg, r.result);
			}
		});
	},
	isCheck: function (val, name, data) {
		var key = this.buildNoIDKey(data);
		var win = parent.$ !== undefined ? parent : window;
		for (var i = 0; i < this.multData.length; i++) {
			if (this.multData[i].value == val) {
				return "checked";
			}
			if (!this.multData[i].path && this.multData[i].value == key) {
				//删除原来的id
				//data[val] = this.data[key];
				delete this.data[key];
				var path = win.$("#boItemNameSearch_div .treeDictDiv .path").text();
				this.multData[i].value = val;
				this.multData[i].path = path + name;
				return "checked";
			}
		}
		return "";
	},
	treeDictMobileBind: function () {
		var that = this;
		var win = parent.$ !== undefined ? parent : window;
		if (this.isGetLeaf) {
			win.$("#boItemNameSearch_div .treeDictDiv .leaf").off("click").on("click", function (e) {
				if (that.multiselect) {
					if ($(e.target).is("input")) {
						return true;
					}
					var inp = $(this).find("input");
					inp.prop("checked", inp.prop("checked"));
					that.checkToDo(inp);
				} else {
					that.getValue($(this).attr("value"));
				}
			});
		} else {
			win.$("#boItemNameSearch_div .treeDictDiv .leaf").off("click").on("click", function (e) {
				$.simpleAlert("叶子节点不允许回填");
			});
		}
		win.$("#boItemNameSearch_div .treeDictDiv .branches").off("click").on("click", function (e) {
			if (that.multiselect && $(e.target).is("input")) {
				return true;
			}
			var id = $(this).attr("value");
			var name = $(this).find("a").text();
			that.getTreeDictHtml(id, name, function (data, html) {
				win.$("#boItemNameSearch_div .treeDictDiv .mui-table-view").html(html);
				that.setPath(id, name);
			});
		});
		if (that.multiselect) {
			win.$("#boItemNameSearch_div .treeDictDiv input").off("change").on("change", function (e) {
				var isMuiCome = "mui" == (e.originalEvent && e.originalEvent.detail ? e.originalEvent.detail[0] : null);
				if (isMuiCome && that.isGetParent && !$(this).parent().parent().hasClass("leaf")) {
					//变相防止父节点冒泡（点击进入下一层级时会点中checkbox）
					$(this).prop("checked", !$(this).prop("checked"));
					return true;
				}
				that.checkToDo($(this));
			});
		} else if (that.isGetParent) {
			win.$("#boItemNameSearch_div .treeDictDiv .parentGetValDiv").off("click").on("click", function (e) {
				that.getValue($(this).parent().attr("value"));
				that.close();
				return false;
			});
		}
	},
	checkToDo: function (obj) {
		var lio = obj.parent().parent();
		var val = lio.attr("value");
		var checkVal = lio.attr("checkVal");
		var win = parent.$ !== undefined ? parent : window;
		if (!checkVal) {
			checkVal = val;
		}
		if (obj.prop("checked")) {
			var path = win.$("#boItemNameSearch_div .treeDictDiv .path").text();
			this.multData.push({
				value: val,
				path: path
			});
		} else {
			for (var i = 0; i < this.multData.length; i++) {
				if (this.multData[i].value == val || this.multData[i].value == checkVal) {
					this.multData.splice(i, 1);
					break;
				}
			}
		}
		this.isShowEditBtn();
	},
	setPath: function (id, name) {
		var html = "";
		let win = parent.$ !== undefined ? parent : window;
		var obj = win.$("#boItemNameSearch_div .treeDictDiv span[pathId='" + id + "']");
		if (obj.length == 0) {
			var that = this;
			if (id == -1) {
				html += "<span pathId=" + id + ">/</span>";
			} else {
				html += win.$("#boItemNameSearch_div .treeDictDiv .path").html() + "<span pathId=" + id + ">" + name + "/</span>";
			}
			win.$("#boItemNameSearch_div .treeDictDiv .path").html(html);
			var tspans = win.$("#boItemNameSearch_div .treeDictDiv .path span");
			tspans.off("click").on("click", function () {
				if ($(this).is(tspans.eq(tspans.length - 1))) {
					return;
				}
				var id = $(this).attr("pathId");
				var name = $(this).text().replace(/\/$/g, "");
				that.getTreeDictHtml(id, name, function (data, html) {
					win.$("#boItemNameSearch_div .treeDictDiv .mui-table-view").html(html);
					that.setPath(id, name);
				});
			});
		} else {
			obj.nextAll().remove();
		}
	},
	close: function () {
//		mobileDialogOpen.chooseUserBack();
		mobileChooseDivShow.close();
		$("body").scrollTop(treeDictMobile.scrollTop);
	},
	isShowEditBtn: function () {
		var win = parent.$ !== undefined ? parent : window;
		if (this.multData.length > 0) {
			win.$("#editTreeDatas").show();
		} else {
			win.$("#editTreeDatas").hide();
		}
	},
	editTreeDatas: function () {
		var win = parent.$ !== undefined ? parent : window;
		if (this.multData.length == 0) {
			return;
		}
		var listHtml = "";
		var mcls = "mui-table-view-cell mui-indexed-list-item mui-checkbox mui-left mui-address-li";
		var inputextend = " style='top:6px;left:13px;' ";
		for (var i = 0; i < this.multData.length; i++) {
			var d = this.multData[i];
			var name = "";
			if (d.path) {
				name = this.data[d.value].name;
			} else {
				name = d.displayVal;
			}
			listHtml += "<li class='" + mcls + "' value='" + d.value + "'><div class='tree-dict-div'><input name='listCheck' type='checkbox' " + inputextend + "><span style='margin-left:23px;' class='tree-dict-normal '>" + name + "</span><div></li>";
		}
		if (win.$("#editTreeDatas_div").length > 0) {
			win.$("#editTreeDatas_div .treeDictDiv .mui-table-view").html(listHtml);
		} else {
			var html = "<div id='editTreeDatas_div' class='mui-search-div' style='display: none;'><header class='mui-bar mui-bar-nav' id='userHeader'>";
			html += "<button type=\"button\" class=\"mui-action-back mui-btn mui-btn-blue mui-btn-link mui-btn-nav mui-pull-left\"   id=\"treeEditBack\"><span class=\"mui-icon mui-icon-left-nav\" style=\"padding-right:0;color:#4d4d4d\"></span><span style=\"color:#343434;\">" + 返回 + "</span></button>";
			html += "<button type=\"button\" id=\"deleteTreeData\" class=\"mui-btn mui-btn-blue mui-btn-link mui-pull-right\">" + 删除 + "</button>";
			html += "</header>";
			html += "<div class='treeDictDiv'>";
			html += "<div class='path'>" + 编辑选中数据 + "</div>";
			html += "<div class='ulList' style='height:auto'>";
			html += "<ul class='mui-table-view'>";
			html += listHtml;
			html += "</ul></div></div></div>";
			win.$("#boItemNameSearch_div").parent().append(html);
		}
		var that = this;
		win.$("#treeEditBack").off("click").on("click", function () {
			that.editTreeDatasBack();
		});
		win.$("#deleteTreeData").off("click").on("click", function () {
			win.$("#editTreeDatas_div .treeDictDiv input:checked").each(function () {
				var lio = $(this).parent().parent();
				for (var i = 0; i < that.multData.length; i++) {
					if (that.multData[i].value == lio.attr("value") || that.multData[i].value == lio.attr("checkval")) {
						that.multData.splice(i, 1);
						break;
					}
				}
				lio.remove();
			});
			if (that.multData.length == 0) {
				that.editTreeDatasBack();
			}
		});
		win.$("#boItemNameSearch_div").hide();
		win.$("#editTreeDatas_div").show();
	},
	editTreeDatasBack: function () {
		var win = parent.$ !== undefined ? parent : window;
		win.$("#editTreeDatas_div").hide();
		var that = this;
		//如果页面有选中的节点但被删除，取消选中
		win.$("#boItemNameSearch_div .treeDictDiv input:checked").each(function () {
			var val = $(this).parent().parent().attr("value");
			var checkVal = $(this).parent().parent().attr("checkval");
			if (!checkVal) {//避免回填值是其他字段，比较的字段固定为id
				checkVal = val;
			}
			var uncheck = true;
			for (var i = 0; i < that.multData.length; i++) {
				if (that.multData[i].value == val || that.multData[i].value == checkVal) {
					uncheck = false;
					break;
				}
			}
			if (uncheck) {
				$(this).prop("checked", false);
			}
		});
		this.isShowEditBtn();
		win.$("#boItemNameSearch_div").show();
	},
	getValue: function (val, isGrid) {
		var win = parent.$ !== undefined ? parent : window;
		if (isMobile) { // 手机表单先关闭当前页面，防止simpleAlert位置不对
			this.close();
		}
		var selectNodeArray = [];
		if (this.multiselect) {
			for (var i = 0; i < this.multData.length; i++) {
				selectNodeArray.push(this.data[this.multData[i].value]);
			}
		} else {
			selectNodeArray[0] = this.data[val];
		}
		isGrid = isGrid ? true : false;
		var valueData = {};
		var displayValueData = {};
		var separator = this.separator;
		
		function buildValueData(x, value) {
			if (valueData[x]) {
				valueData[x] += separator + value;
			} else {
				valueData[x] = value;
			}
		}
		
		function buildDisplayValueData(x, value) {
			if (displayValueData[x]) {
				displayValueData[x] += separator + value;
			} else {
				displayValueData[x] = value;
			}
		}
		
		if (selectNodeArray.length == 0) {
			for (var s = 0; s < this.fillBackFieldsConfig.length; s++) {
				buildValueData(this.fillBackFieldsConfig[s], "");
			}
		}
		for (var m = 0; m < selectNodeArray.length; m++) {
			var selectNode = selectNodeArray[m];
			var fillBackValue = selectNode.fillBackFields;
			var config = this.config;
			for (var x in fillBackValue) {
				var temp = false;  // 当前判断结果
				var value = fillBackValue[x].indexOf("^") > -1 ? fillBackValue[x].split("^")[1] : fillBackValue[x]; // 要回填的值
				var fillBackDisplayValue = value;
				var sourveField = fillBackValue[x].split("^")[0];  // 要回填的源字段名
				if ($("#" + x).attr("componentid") == "AWSUI.TreeDictionary") {
					fillBackDisplayValue = selectNode.displayFieldValue;
					if (fillBackDisplayValue == "" || fillBackDisplayValue == undefined) {
						fillBackDisplayValue = value;
					}
				}
				if (!isGrid) {
					if (config.mappingRule == "") {
						buildValueData(x, value);
						buildDisplayValueData(x + "VAL", fillBackDisplayValue);
					} else {
						var mapping = config.mappingRule;
						var rules = mapping.split(";");
						var msg = "";
						if (mapping.indexOf("parent") > -1) {
							if (!selectNode.isLeaf) {
								temp = true;
							} else {
								if (config.multiselect == true) {
								} else {
									msg = "叶子节点";
								}
							}
						}
						if (temp == false && mapping.indexOf("leaf") > -1) {
							if (selectNode.isLeaf) {
								temp = true;
							} else {
								if (config.multiselect == true) {
								} else {
									msg = "非叶子节点";
								}
							}
						}
						if (temp == false && config.multiselect != true) {
							win.$.simpleAlert(msg + "不允许被回填", "info", 1000, {
								model: true
							});
						}
						if (temp == true && mapping.indexOf(":") > 0) {
							for (var j = 0; j < rules.length; j++) {
								if (rules[j].indexOf(":") > 0) {
									var filterNode = rules[j];
									var filterFile = filterNode.split(":")[0];
									var filterValue = filterNode.split(":")[1];
									if (sourveField == filterFile && filterValue == value) {
										temp = true;
									} else {
										temp = false;
										if (config.multiselect) {
											break;
										}
										win.$.simpleAlert("当前节点不允许被回填", "info", 1000, {
											model: true
										});
									}
								}
							}
						}
						if (temp == true) {
							buildValueData(x, value);
							buildDisplayValueData(x + "VAL", fillBackDisplayValue);
							hasTrueValue = true;
						}
					}
				}
			}
		}
		if (!isGrid) {
			$.each(valueData, function (key, value) {
				$("#" + key).val(value).trigger("change");
				$("#" + key + "VAL").val(displayValueData[key + "VAL"]);
			});
			this.close();
		} else {
			//return awsui.encode(json);
		}
	}
};

function noSupport2() {
	$.simpleAlert("当前视图处于SQL数据源，请自定义开发该行为", "info", 2000);
}