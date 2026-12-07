var modifyTitleIcon = '<a class="dwbtn" onclick="modifyViewTitle();" style="margin-left:3px"><i class="awsui-iconfont" style="font-size:14px;color:#127bbd;display:inline-block;">&#58934;</i>';
var tempeId;
var deleteidentify = 0;
var workflow_bo = "1";
var workflow_fl = "0";
var calenderTab;
var zones = [{
	name: 基本信息,
	c: "dwViewId",
	tabType: 0,
	index: "designBase_Zone"
}, {
	name: 数据源,
	c: "dataGridId",
	tabType: 1,
	index: "designDatalistZone"
}, {
	name: 图形,
	tabType: 8,
	index: "designChartZone"
}, {
	name: 工具条,
	c: "toolBarId",
	tabType: 2,
	index: "designToolbarZone"
}, {
	name: 查询器,
	c: "searcherId",
	tabType: 3,
	index: "designSearcherZone"
}, {
	name: Java程序,
	tabType: 5,
	index: "designBusinessEventZone"
}, {
	name: JavaScript脚本,
	tabType: 6,
	index: "designJavascriptEventZone"
}, {
	name: 外部资源,
	tabType: 7,
	index: "designJsCssZone"
}];

//跟据openZone返回标签，如果不存在则返回默认
function getDefaultZone(layout, dwType, dwReportType, openZone) {
	if (layout == "d" || layout == "e" || layout.indexOf("LayoutD") > -1 || layout.indexOf("LayoutE") > -1) {
		//designBase_Zone
		return zones[0];
	}
	if (layout == "f" || layout.indexOf("LayoutF") > -1) {
		//单页布局不显示searcher
		if (openZone == "designSearcherZone") {
			return zones[1]; //designDatalistZone
		}
	}
	var isChartReport = dwType == 2 && dwReportType == 3;
	var isURLReport = dwType == 2 && dwReportType == 4;
	if (isChartReport) {
		for (var i = 0, size = zones.length; i < size; i++) {
			var zone = zones[i];
			if (zone.index == openZone) {
				//如果符合要求则返回openZone
				return zone;
			}
		}
	} else {
		for (var i = 0, size = zones.length; i < size; i++) {
			if (zones[i].index == "designChartZone") {
				continue;
			}
			if (isURLReport && zones[i].index == "designToolbarZone") {
				continue;
			}
			if (zones[i].index == openZone) {
				//如果符合要求则返回openZone
				return zones[i];
			}
		}
	}
	return zones[1]; //designDatalistZone
}

function getCookieId() {
	var processGroupId = window.processGroupId ? window.processGroupId : $("#processGroupId").val();
	var dwViewId = window.dwViewId ? window.dwViewId : $("#dwViewId").val();
	return "AWS_DW_" + processGroupId + "_" + dwViewId;
}

function getDwCookie() {
	try {
		return getCookie(getCookieId());
	} catch (e) {
		//console.log("cookie出现错误，请清除cookie");
		return undefined;
	}
}

var changeTabScroll = {
	scrollObj: {},
	init: function () {
		if (parent.bmtabs) {
			var that = this;
			parent.bmtabs.tabObj.off("scrollCustom.DWTabScroll" + DWId).on("scrollCustom.DWTabScroll" + DWId, function (evt, obj) {
				if (obj.focusTab.attr("index").indexOf(DWId) > -1) {
					that.focusTabScroll($("#awsui-tabs .awsui-tabs-items.current").attr("index"));
				}
			});
		}
	},
	focusTabScroll: function (index) {
		var scrollTop = this.scrollObj[index];
		if (scrollTop) {
			if($("#" + index).length > 0 && $("#" + index)[0].contentWindow != null){
				$("#" + index)[0].contentWindow.scroll(0, scrollTop);
			}
		}
	},
	writeTabScroll: function (index, top) {
		if ($("#" + index).is(":visible")) {
			this.scrollObj[index] = top;
		}
	}
}
$(document).ready(function () {
	if (isReadOnlyAppAuth) {
		$("input[type=checkbox]").attr('disabled', 'disabled');
	} else {
		if (!isDeploy && dwType != 2) {
			$("#not_deploy_tip").show();
		}
	}
	$("#closeDeploy").off("click").on('click', function (e) {
		e.stopPropagation();
		$("#not_deploy_tip").hide();
	});
	$("#not_deploy_tip").bind("click", function () {
		dataWindowToFunc(document.getElementById('dwViewId').value);
		return false;
	});
	if (noHasView) {
		$.simpleAlert(正在创建默认数据窗口模型请稍候 + "...", "loading", {
			model: true
		});
		var type = document.getElementById("engineType").value;
		var processGroupName = document.getElementById('processGroupName').value;
		var processGroupId = document.getElementById('processGroupId').value;
		var appId = document.getElementById('appId').value;
		var group = "";
		if (type == workflow_fl) {//如果当前为流程
			group = "com.actionsoft.bpms.dw.design.dataview.MyTaskDataView|" + 我的待办视图;
		} else {
			group = "com.actionsoft.bpms.dw.design.dataview.CommonDataView|" + 普通视图;
		}
		var label = 首页;
		awsui.ajax.request({
			url: './jd',
			type: 'POST',
			dataType: "json",
			async: false,
			alert: false,
			data: {
				sid: $("#sid").val(),
				cmd: "CONSOLE_M_DW_DESIGN_CONTINUOUS_SAVE",
				label: label,
				appId: appId,
				dwType: dwType,
				dwReportType: dwReportType_default,
				categoryName: categoryName,
				group: group,
				processGroupName: processGroupName,
				processGroupId: processGroupId
			},
			success: function (ro) {
				$.simpleAlert("close");
				if (ro.result == "ok" || ro.result == "warning") {
					var msg = ro.result == "warning" ? ro.msg : 创建成功;
					$.simpleAlert(msg, ro.result, 2000);
					try {
						parent.$("#bm_navigation").contents().find("iframe[index='AWS_BM_Main_Workspace_Frame_ID']").get(0).contentWindow.refreshThisPage();
					} catch (e) {
					}
					$("#dwViewId").val(ro.data.dwViewId);
					$("#defaultDwViewId").val(ro.data.dwViewId);
					$("#toolBarId").val(ro.data.toolBarId);
					$("#dataGridId").val(ro.data.dataGridId);
					$("#searcherId").val(ro.data.searcherId);
					initDesignView();
					getDesignViewList(ro.data.dwViewId, true, function () {
						//openDesignZone(ro.data.dwViewId, ro.data.toolbarId, ro.data.searchId, ro.data.gridId, ro.data.dwViewId);
					});
				} else {
					var msg = ro.msg;
					if (ro.data && ro.data.desc) {
						msg += "\n" + ro.data.desc;
					}
					$.simpleAlert(msg, ro.result, 2000);
					setTimeout(function () {
						parent.errorAfertRefresh(msg, window);
					}, 2000);
				}
			}
		});
	} else {
		initDesignView();
	}
	//控制是否显示tab
	initShow();
	dragBind();
	$("body").attr("unselectable", "on").attr("onselectstart", "return false;").css({
		"-moz-user-select": "none",
		"-webkit-user-select": "none"
	});
	changeTabScroll.init();
});

function initDesignView() {
	//iframe作为tab的index和iframe的id,被设计成相同的值,方便使用
	var tabP = getDwCookie();
	var activeTabIdHistory; //暂时用不到
	var layout = "";
	var dwReportType = -1;
	var checks = $("#designList").find("input[name=viewc]");
	if (checks.length > 0) {
		check = checks.find(":checked").length > 0 ? checks.find(":checked") : checks.eq(0);
		layout = check.attr("layoutType");
		if (dwType == 2) {
			dwReportType = check.attr("dwReportType");
		}
	}
	var iframe = "";
	if (tabP != null && tabP.indexOf("|") > -1) {
		iframe = tabP.split("|")[0];
	}
	iframe = getDefaultZone(layout, dwType, dwReportType, iframe)["index"];
//	if ( typeof (tabP) == 'undefined' || typeof (tabP) == undefined || layout == "d" || layout == "e" || dwReportType == 4 ||dwReportType == 5) {
//		iframe = 'designBase_Zone';
//		activeTabIdHistory = 0;
//	} else {
//		iframe = tabP.split("|")[0];
//		activeTabIdHistory = tabP.split("|")[1];
//	}
//	if(iframe == 'designChartZone' &&dwReportType!=3){
//		iframe = 'designBase_Zone';
//	}
//	if ( typeof (activeTabIdHistory) == 'undefined') {
//		activeTabIdHistory = 0;
//	}
	var windowOptions = {
		left: {
			target: "#leftDiv",
			title: "<div id='titleBar' style='cursor: pointer'></div>",
			closable: false,
			dragable: false
		},
		separater: {
			target: "#sepDiv"
		},
		right: {
			target: "#rightDiv"
		}
	}
	$(window).layout(windowOptions);
	calenderTab = awsui.tabs.init($("#awsui-tabs"), {
		contentPanel: $("#tabs-panel"),
		tabPosition: "bottom",
		onClick: function (newtab) {
			var index = newtab.index;
			var tabItemDom = calenderTab.getTabItem(index);
			setCookie(getCookieId(), newtab.index + "|" + tabItemDom.index() + "|" + newtab.tabType);
			if (tabItemDom.attr("index") == index) {
				for (var i = 0, size = zones.length; i < size; i++) {
					if (zones[i].index == index) {
						activatePanel(zones[i].index, zones[i].tabType, zones[i].c ? $("#" + zones[i].c).val() : 0);
					}
				}
			}
			return true;
		}
	});
	for (var i = 0, size = zones.length; i < size; i++) {
		var name = zones[i].index == "designDatalistZone" ? (isCommonGrid() ? 数据源 : 数据视图) : zones[i].name;
		calenderTab.addTab({
			item: {
				title: name,
				index: zones[i].index,
				tabType: zones[i].tabType
			},
			close: false
		});
	}
	$("#awsui-tabs").find('div[index=' + iframe + ']').trigger("click");
	//toolbar
	bindEvent();
	$("#deployBtn").bind("click", function () {
		dataWindowToFunc(document.getElementById('dwViewId').value);
		return false;
	});
	var processDefId = document.getElementById("processDefId").value;
	var processGroupId = document.getElementById("processGroupId").value;
	var processGroupName = document.getElementById("processGroupName").value;
	var sid = document.getElementById("sid").value;
	var engineType = document.getElementById("engineType").value;
	var a;
	if (dwType != 2 && engineType == "1") {
		var clickstr = "onclick=\"editingTheProgramDatan('" + viewTitle + "','" + processDefId + "','iconBMWF2','./w?sid=" + sid + "&cmd=CONSOLE_M_DW_DESIGN_DATASCHEME_PAGE&appId=" + $("#appId").val() + "&processGroupName=" + encodeURI(processGroupName) + "&processGroupId=" + processGroupId + "&title=" + encodeURI(viewTitle) + "&processDefId=" + processDefId + "');return false;\"";
		a = "<a  class='dwbtn' style='margin-right: 12px;' title='" + 编辑数据方案 + "' " + clickstr + ">" + "<img src='../commons/js/jquery/themes/default/ui/images/dataedit.png'/>" + "<span class='title'>" + 数据方案 + "</span></a>";
		a = $(a);
		//如果是英文
		if (数据方案.indexOf("a") > -1) {
			a.css({
				"margin-right": 1,
				"padding-left": 0,
				"padding-right": 2
			});
		}
	}
	$("#titleBar").html((isReadOnlyAppAuth ? "" : modifyTitleIcon) + '<span id="viewTitle" class="viewTitle" awsui-qtip="' + viewTitle + '">' + viewTitle + '</span></a>');
	$("#toolbarDiv").prepend(a);
	//高度计算
	$("#design").css("max-height", $("#leftDiv").height() - $(".awsui-layout-left-title").height() - $("#toolbarDiv").height() - $(".bottomBtn").height() - 14 - 20);
}

//模型分类，重构后已废弃（包括cmd/java方法），暂时保留170609
function openSetDwModelParam() {
	var buttons = [{
		text: 确定,
		cls: "blue",
		handler: function () {
			var proper = FrmDialog.win().getPropertiesVal();
			awsui.ajax.request({
				url: './jd',
				type: 'POST',
				dataType: "json",
				alert: false,
				data: {
					cmd: 'CONSOLE_M_DW_DESIGN_REPORT_PROPERTIES_SAVE',
					sid: $('#sid').val(),
					processGroupId: $('#processGroupId').val(),
					appId: $("#appId").val(),
					params: escape(JSON.stringify(proper))
				},
				success: function (r) {
					if (r.result == "ok") {
						setTimeout(function () {
							$.simpleAlert(保存成功, r.result, 2000);
						}, 1);
						FrmDialog.close();
					} else {
						$.simpleAlert(保存失败, r.result);
					}
				}
			});
		}
	}, {
		text: 关闭,
		handler: function () {
			FrmDialog.close();
		}
	}]
	FrmDialog.open({
		height: 260,
		width: 600,
		title: 属性设置,
		buttons: buttons,
		url: './w',
		data: {
			cmd: 'CONSOLE_M_DW_DESIGN_REPORT_PROPERTIES_OPEN',
			sid: $('#sid').val(),
			processGroupId: $('#processGroupId').val(),
			appId: $("#appId").val(),
			dwViewId: dwViewId ? dwViewId : ""
		},
		id: "AWS_DW_REPORT_VIEW_PROPERTIES_Dialog"
	});
}

function bindEvent() {
	$(".awsui-checkbox").check();
	$(".delete").bind("click", function (e) {
		deleteHandel($(this).attr("value"), $(this).attr("name"));
		e.stopPropagation();
	});
	$(".copy").bind("click", function (e) {
		initNewWin($(this).attr("value"));
		e.stopPropagation();
	});
	$(".preview").each(function (e) {
		previewDw($(this), false, e, false);
	});
	$("#newBtn").bind("click", function () {
		initNewWin();
	});
	$(".imgDiv").hover(function (e) {
		if ($("#mousetip").is(":visible")) {
			$(this).parent().removeClass("hover").addClass("out");
			$("#mousetip").data("curTd", $(this));
			return;
		}
		$(this).parent().removeClass("out").addClass("hover");
	}, function (e) {
		if ($("#mousetip").is(":visible")) {
			$(this).parent().removeClass("hover").addClass("out");
			return;
		}
		$(this).parent().removeClass("hover").addClass("out");
	});
	$("input[name=viewc]").on("ifClicked", function (e) {
		saveHandel($(this), $(this).attr("value"), $(this).prop("checked"));
	});
}

function initShow() {
	initBottomTab($("#layoutName").val(), dwReportType_default);
}

function initBottomTab(layout, reportType) {
	if (layout.indexOf("LayoutF") > -1) {
		//单页布局不显示查询器
		$("#awsui-tabs > div").find("div[index]").each(function () {
			if ($(this).attr("index") == "designSearcherZone") {
				$(this).hide();
			} else {
				$(this).show();
			}
		});
	} else if (layout.indexOf("LayoutD") > -1 || layout.indexOf("LayoutE") > -1) {
		$("#awsui-tabs > div").find("div[index!='designBase_Zone']").each(function () {
			$(this).hide();
		});
		return;
	} else {
		$("#awsui-tabs > div").find("div[index]").each(function () {
			$(this).show();
		});
	}
	if (reportType == 3) {
		$("#awsui-tabs > div").find("div[index=designChartZone]").show();
	} else {
		$("#awsui-tabs > div").find("div[index=designChartZone]").hide();
	}
	if (reportType == 4) { //链接报表不显示工具条
		$("#awsui-tabs > div").find("div[index=designToolbarZone]").hide();
	} else {
		$("#awsui-tabs > div").find("div[index=designToolbarZone]").show();
	}
}

/*
 * 切换标签页 ccId:当前编辑的组件id tabType：当前编辑的tab类型 iframeZoneId：iframe的id
 */
function activatePanel(iframeZoneId, tabType, ccId) {
	if (iframeZoneId == 'designJavascriptEventZone' || iframeZoneId == 'designJsCssZone') {
		$("#not_deploy_tip").hide();
	} else {
		if (!isReadOnlyAppAuth && !isDeploy && dwType != 2) {
			$("#not_deploy_tip").show();
		}
	}
	var appId = document.getElementById('appId').value;
	var url = "./w";
	var html = "<form action='" + url + "' method='post' target='_self' id= 'dwopenform'>"
	html += "<input  name='cmd' type='hidden' value='CONSOLE_M_DW_DESIGN_ZONE_OPEN'/>";
	html += "<input  name='processGroupName' type='hidden' value='" + $("#processGroupName").val() + "'/>";
	html += "<input  name='ccId' type='hidden' value='" + ccId + "'/>";
	html += "<input  name='appId' type='hidden' value='" + appId + "'/>";
	html += "<input  name='processGroupId' type='hidden' value='" + $("#processGroupId").val() + "'/>";
	html += "<input  name='dwViewId' type='hidden' value='" + $("#dwViewId").val() + "'/>";
	html += "<input  name='sid' type='hidden' value='" + $("#sid").val() + "'/>";
	html += "<input  name='tabType' type='hidden' value='" + tabType + "'/>";
	html += "</form>";
	if (isIE()) {
		var doc = $("#" + iframeZoneId)[0].contentWindow.document;
		doc.write(html);
		doc.getElementById("dwopenform").submit();
	} else {
		setTimeout(function () {
			var doc = $("#" + iframeZoneId)[0].contentWindow.document;
			doc.write(html);
			doc.getElementById("dwopenform").submit();
		}, 300);
	}
}

function getDesignViewList(dwViewId, isRefresh, callback) {
	var tt = document.getElementById("designListZone");
	if (tt) {
		document.getElementById("designListZone").style.display = "";
	}
	if (isRefresh) {
		var appId = document.getElementById("appId").value;
		awsui.ajax.request({
			url: './w',
			type: 'POST',
			async: false,
			data: "sid=" + encodeURIComponent(document.getElementById('sid').value) + "&cmd=CONSOLE_M_DW_DESIGN_LIST&ccId=" + encodeURIComponent(dwViewId) + "&appId=" + encodeURIComponent(appId) + "&processGroupName=" + encodeURIComponent(document.getElementById('processGroupName').value) + "&processGroupId=" + document.getElementById('processGroupId').value,
			success: function (msg) {
				var html = msg;
				$('#design').html(msg);
				bindEvent();
				dragBind();
				tempeId = html.split("'")[3];
				if (deleteidentify == 1) {
					getRemainView(tempeId);
					deleteidentify = 0;
				}
				selectdDwViewId = '';
				if (html.indexOf(不存在数据窗口模型配置信息) > -1) {
					openDesignZone("", "", "", "", "");
				}
				if (callback != undefined) {
					setTimeout(callback, 300);
				}
			}
		});
	}
}

function changeSelect(obj) {
	$("td.tdSel").removeClass("select");
	$(obj).parent().parent().addClass("select");
}

function openDesignZone(tmpDwViewId, tmpToolbarId, tmpSearcherId, tmpDataGridId, defaultId, layoutName, reportType) {
	document.getElementById('dwViewId').value = tmpDwViewId;
	document.getElementById('toolBarId').value = tmpToolbarId;
	document.getElementById('dataGridId').value = tmpDataGridId;
	document.getElementById('searcherId').value = tmpSearcherId;
	layoutName = layoutName == null ? "LayoutA" : layoutName;
	var tabType = 0;
	var iframe = 'designBase_Zone';
	var tabP = getDwCookie();
	var activeTabIdHistory; //用不到
	var tabType;
	if (tabP != null && tabP.indexOf("|") > -1) {
		iframe = tabP.split("|")[0];
	}
	var zone = getDefaultZone(layoutName, dwType, reportType, iframe);
	tabType = zone.tabType;
	iframe = zone.index;
	var appId = document.getElementById('appId').value;
	var url = encodeURI("./w?sid=" + document.getElementById('sid').value + "&cmd=CONSOLE_M_DW_DESIGN_ZONE_OPEN" + "&appId=" + appId + "&ccId=" + document.getElementById('dwViewId').value + "&dwViewId=" + document.getElementById('dwViewId').value + "&processGroupName=" + document.getElementById('processGroupName').value + "&processGroupId=" + document.getElementById('processGroupId').value + "&tabType=" + tabType);
	document.getElementById(iframe).src = url;
	// $("#awsui-tabs").find('div[index=' + iframe + ']').trigger("click");
	initBottomTab(layoutName, reportType);
	calenderTab.focusTab($("#awsui-tabs > div").find("div[index='" + iframe + "']").eq(0));
	defaultSelectedId = tmpDwViewId;
	return false;
}

function getRemainView(dwViewId) {
	awsui.ajax.request({
		url: './w',
		type: 'POST',
		data: "sid=" + encodeURIComponent(document.getElementById('sid').value) + "&cmd=CONSOLE_M_DW_DESIGN_REMAINVIEW_OPEN&dwViewId=" + encodeURIComponent(dwViewId) + "&processGroupName" + encodeURIComponent(document.getElementById('processGroupName').value + "&processGroupId=" + document.getElementById('processGroupId').value),
		success: function (defaultDwViewId) {
			//此处无ｇｅｔＣｏｍｐｏｎｅｔＩｄ方法，暂时预留，如果必须，需根据场景进行实现
			var tmpDwViewId = getComponentId('dwViewId', defaultDwViewId);
			var tmpToolbarId = getComponentId('toolBarId', defaultDwViewId);
			var tmpSearcherId = getComponentId('searcherId', defaultDwViewId);
			var tmpDataGridId = getComponentId('dataGridId', defaultDwViewId);
			openDesignZone(tmpDwViewId, tmpToolbarId, tmpSearcherId, tmpDataGridId);
		}
	});
}

function initNewWin(dwViewId) {
	var buttons = [{
		text: 确定,
		cls: "blue",
		handler: function () {
			var vlabel = FrmDialog.win().$('#label').val();
			var vgroup = FrmDialog.win().$('#group').val();
			var dwViewId = FrmDialog.win().$('#selSelects').val();
			var reportType = FrmDialog.win().$('#reportType').val();
			var isCopy = dwViewId == null || dwViewId == "" ? false : true;
			//FrmDialog.win().$('#copy').prop("checked");
			var type = FrmDialog.win().$('#selSelects :selected').attr("type");
			creatUserView(vlabel, vgroup, isCopy, type, dwViewId, reportType);
		}
	}, {
		text: 关闭,
		handler: function () {
			FrmDialog.close();
		}
	}]
	FrmDialog.open({
		height: 178,
		width: 400,
		title: dwViewId ? 复制视图 : 新建视图,
		buttons: buttons,
		url: './w',
		data: {
			cmd: 'CONSOLE_M_DW_DESIGN_NEW_OPEN',
			sid: $('#sid').val(),
			processGroupId: $('#processGroupId').val(),
			appId: $("#appId").val(),
			dwViewId: dwViewId ? dwViewId : ""
		},
		id: "AWS_USERWORK_VIEW_NEW_Dialog"
	});
}

// 创建数据窗口模型
function creatUserView(vlabel, vgroup, isCopy, type, dwViewId, reportType) {
	var label = vlabel;
	var group = vgroup;
	var processGroupName = $('#processGroupName').val();
	var processGroupId = $('#processGroupId').val();
	if (type == "sql" && isCopy && group.indexOf("CommonDataView") == -1) {
		$.simpleAlert(将复制的视图为数据源视图分类只能选择普通视图, "info", 3200);
		return;
	}
	if (label.trim() == '') {
		$.simpleAlert("[" + 视图名称 + "]" + 不允许为空, "info", 2000);
		return;
	}
	if (!checkvalue2(视图名称, label.trim())) {
		return;
	}
	awsui.ajax.request({
		url: "./jd",
		type: "POST",
		dataType: "json",
		alert: false,
		data: {
			processGroupId: processGroupId,
			processGroupName: processGroupName,
			sid: $("#sid").val(),
			cmd: 'CONSOLE_M_DW_DESIGN_SAVE',
			appId: $("#appId").val(),
			dwReportType: reportType,
			label: label,
			group: group,
			isCopy: isCopy,
			dwViewId: dwViewId
		},
		success: function (r) {
			if (r.result == "ok") {
				$.simpleAlert(保存成功, "ok", 2000);
				FrmDialog.close();
				var data = r.data;
				var tmpDwViewId = data.dwViewId;
				var tmpToolbarId = data.toolBarId;
				var tmpSearcherId = data.searcherId;
				var tmpDataGridId = data.dataGridId;
				openDesignZone(tmpDwViewId, tmpToolbarId, tmpSearcherId, tmpDataGridId, null, null, reportType);
				getDesignViewList(tmpDwViewId, true);
				$("#design").scrollTop($("#design").get(0).scrollHeight - $("#design").height());
			} else {
				var msg = r.msg;
				if (r.data && r.data.desc) {
					msg += "\n" + r.data.desc;
				}
				$.simpleAlert(msg, "error", 2000);
				setTimeout(function () {
					parent.errorAfertRefresh(msg, window);
				}, 2000);
			}
		}
	});
}

function deleteHandel(id, name) {
	var options = {
		title: 提示,
		content: 确定要删除视图 + "[" + name + "]" + "？",
		onConfirm: function () {
			deleteRequest(id);
		}
	};
	$.confirm(options);
}

function deleteRequest(id) {
	$.ajax({
		url: "./jd",
		type: "POST",
		dataType: "json",
		data: {
			cmd: "CONSOLE_M_DW_DESIGN_REMOVE",
			sid: $('#sid').val(),
			ccId: id,
			processGroupName: $("#processGroupName").val(),
			processGroupId: $("#processGroupId").val(),
			appId: $("#appId").val()
		},
		alert: false,
		success: function (ro) {
			if (ro.result == 'ok') {
				$.simpleAlert(删除成功, "ok", 2000);
				getDesignViewList('', true, function () {
					$("#designList td:last").find(".formDiv").click();
				});
				deleteidentify = 1;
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
		}
	});
}

function dataWindowToFunc(dwViewId) {
	var raw = "./w?sid=@sid&cmd=CLIENT_DW_PORTAL&processGroupId=" + $('#processGroupId').val() + "&appId=" + $('#appId').val();
	var url = './w?sid=' + document.getElementById('sid').value + '&cmd=CONSOLE_COMMON_NAVIGATION_DESIGN_DEPLOY_OPEN&url=' + encodeURIComponent(raw) + "&functionName=" + encodeURIComponent(viewTitle);
	sid = $("#sid").val();
	var appId = frmMain.appId.value;
	deployFunction(url, true, appId, categoryName);
}

function doAjax(params, successCB, failedCB) {
	params['sid'] = $('#sid').val();
	awsui.ajax.request({
		url: './jd',
		type: 'POST',
		data: params,
		dataType: "json",
		alert: false,
		success: function (ro) {
			var data = ro.data;
			if (ro.result == "ok") {
				if (successCB != null) {
					successCB(ro)
				}
			} else {
				var msg = ro.msg;
				if (ro.data && ro.data.desc) {
					msg += "\n" + ro.data.desc;
				}
				$.simpleAlert(msg, "error", 2000);
				if (failedCB != null) {
					failedCB(ro);
				}
				setTimeout(function () {
					parent.errorAfertRefresh(msg, window);
				}, 2000);
			}
		}
	});
}

// 打开编辑数据方案tab页
function editingTheProgramDatan(tabTitle, processDefId, iconClassName, url) {
	var frameName = "AWS_BM_Tab_WF" + processDefId;
	var tabId = frameName;
	var htmlSrc = url;
	parent.createViewTab(tabId, "<img src='../commons/js/jquery/themes/default/ui/images/dataedit.png' style='height: 13px;'>&nbsp;" + tabTitle + "-" + 数据方案, iconClassName, htmlSrc, frameName);
}

function modifyViewTitle() {
	$("#titleName").val(viewTitle);
	jQuery('#extendCode').val(extendCode);
	$("#modifyViewTitleDialog").dialog({
		buttons: [{
			text: 确定,
			cls: "blue",
			handler: function () {
				if ($("#titleName").val() == "") {
					$.simpleAlert("[" + 标题名称 + "]" + 不允许为空, "info", 2000);
					return false;
				}
				if (checkSymbols($("#titleName").val())) {
					$.simpleAlert("[" + 标题名称 + "]" + 不允许包含 + "|'\"。、，+*/%^=\\!&:;~`#<>$" + 等字符, "info", 2000);
					return false;
				}
				if ($("#extendCode").val().length > 2000) {
					$.simpleAlert("[" + 扩展代码 + "]" + 不允许超过 + "2000" + 个字符, "info", 2000);
					return false;
				}
				awsui.ajax.request({
					url: './jd',
					data : {
						sid : $("#sid").val(),
						cmd : "CONSOLE_M_DW_DESIGN_TITLE_SAVE",
						titleId : $("#titleId").val(),
						title : $("#titleName").val(),
						extendCode : $("#extendCode").val(),
						appId : $("#appId").val(),
						processGroupName : $("#processGroupName").val(),
						processGroupId : $("#processGroupId").val()
					},
					dataType: "json",
					success: function (ro) {
						if (ro.data.success == true) {
							// 修改成功，回填值
							viewTitle = jQuery('#titleName').val();
							extendCode = jQuery('#extendCode').val();
							jQuery("#viewTitle").html(viewTitle)
							setTimeout(function () {
								$.simpleAlert(保存成功, "ok", 2000)
							}, 1);
							$("#modifyViewTitleDialog").dialog('close');
							parent.setCurrentTabName("<span><i class='awsui-iconfont' style='color:#5bc376;font-size: 16px;padding-right: 5px;'>&#59804;</i> " + viewTitle + "</span>");
							parent.refreshNavAndList();
							var dwNotify = ro.data.dwNotify;
							if (dwNotify != undefined) {
								$.notification({
									title: dwNotify.title,
									description: dwNotify.description,
									icon: "&#xe75e;",
									delay: 20000,
									fontSize: 45
								});
							}
						} else {
							setTimeout(function () {
								$.simpleAlert(保存失败, "ok", 2000)
							}, 1);
						}
					}
				});
			}
		}, {
			text: 取消,
			handler: function () {
				$("#modifyViewTitleDialog").dialog('close');
			}
		}],
		onClose: function () {
			$(".aws_i18n_settting_inputDiv").popbox('close');
		}
	});
	$("#titleName").i18n({
		uiType: "input",
		noresize: true,
		metadataType: $.awsui.i18nHelp.metadataType.META_KEY_DW_NAME,
		keyID: DWId
	});
}

function dragBind() {
	if (typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth) {
		return false;
	}
	if ($("td").length < 2) {
		return;
	}
	$("#fgx").width($("#designListZone").width());
	var CYHEI = 4;
	$("td").off("mousedown.drag").on("mousedown.drag", function (event) {
		if (event.buttons == 2) {//屏蔽右键
			return;
		}
		var tdo = $(this);
		//$("#design");
		var tdoIndx = tdo.attr("dvindx");
		var changeDivId = tdo.attr("dvId")
		var tdoH = tdo.height();
		//记录开始的坐标
		var scrollT = $("#design").scrollTop();
		var beginY = tdo.offset().top + scrollT;
		$(document).off("mousemove.drag").on("mousemove.drag", function (movee) {
			var moveO = findParentTd($(movee.target), 0);
			if (moveO == null) {
				return;
			}
			$("body").css("cursor", "move");
			//如果超出范围则进行拖拽程序
			var ms = movee.pageY + $("#design").scrollTop();
			if ((beginY < ms && (beginY + tdoH) > ms) || moveO.attr("dvindx") == tdoIndx) {
				//移动到本身时
				if ($("#mousetip").css("display") != "none") {
					setCYDIV("center");
					$("#dodvindx").val("");
					$("#changeTarget").val("");
					$("#mousetip").html(不交换位置);
					$("#mousetip").css({
						"display": "block",
						top: movee.pageY + 5,
						left: movee.pageX + 15
					});
				}
			} else {
				//移动到本身以外时
				//禁止选中文字
				setCursor($("body"), false);
				var dvindx = moveO.attr("dvindx");
				//判断是哪个地方的上方或下方
				if (dvindx != null) {
					var moveOt = moveO.offset().top;
					var moveOh = moveO.height();
					//判断是上方插入，还是下方插入的数值1
					var num = movee.pageY - moveOt;
					//判断是上方插入，还是下方插入的数值2
					var num2 = moveOh - CYHEI * 2;
					if (num <= CYHEI) {
						//此元素的上方位置
						$("#changeTarget").val("");
						if (setCYDIV("up", dvindx, moveOt, tdoIndx)) {
							$("#mousetip").html(不交换位置);
						} else {
							$("#mousetip").html(移动到此处位置);
						}
						$("#mousetip").css({
							"display": "block",
							top: movee.pageY + 5,
							left: movee.pageX + 15
						});
					} else if (num >= num2 + CYHEI) {
						//此元素的下方位置
						$("#changeTarget").val("");
						if (setCYDIV("down", dvindx, moveOt + moveOh, tdoIndx)) {
							$("#mousetip").html(不交换位置);
						} else {
							$("#mousetip").html(移动到此处位置);
						}
						$("#mousetip").css({
							"display": "block",
							top: movee.pageY + 5,
							left: movee.pageX + 15
						});
					} else {
						//此元素的中间位置
						setCYDIV("center");
						$("#dodvindx").val("");
						$("#changeTarget").val(moveO.attr("dvid"));
						//此处加入交换的数据 id
						$("#mousetip").html(与 + $("td[dvindx=" + dvindx + "]").attr("dvname") + 交换位置);
						$("#mousetip").css({
							"display": "block",
							top: movee.pageY + 5,
							left: movee.pageX + 15
						});
					}
				}
			}
		});
		$(document).off("mouseup.drag").on("mouseup.drag", function (event) {
			setCursor($("body"), true);
			$("#fgx").hide();
			$("#mousetip").css({
				"display": "none"
			});
			$(document).off("mousemove.drag");
			$(document).off("mouseup.drag");
			if ($("#dodvindx").val() == "" && $("#changeTarget").val() == "") {
				if ($("#mousetip").data("curTd") != null)
					$("#mousetip").data("curTd").parent().removeClass("out").addClass("hover");
				return false;
			}
			//此处处理存储
			var selectDvId = "";
			if ($(".select.default").length > 0) {
				selectDvId = $(".select.default").attr("dvid");
			} else {
				selectDvId = $(".select").attr("dvid");
			}
			var param = {
				cmd: "CONSOLE_M_DW_DESIGN_ORDER_SAVE",
				//要交换位置的id
				changeDivId: changeDivId,
				//插入的位置序号
				dvindex: $("#dodvindx").val(),
				//与之交换位置的id
				changeTarget: $("#changeTarget").val(),
				selectDvId: selectDvId,
				processGroupId: $("#processGroupId").val(),
				appId: $("#appId").val()
			}
			$("#dodvindx").val("");
			$("#changeTarget").val("");
			doAjax(param, function (ro) {
				$("#design").html(ro.data.html);
				bindEvent();
				dragBind();
			});
			return false;
		});
	});
}

function findParentTd(obj, i) {
	if (i == 6) {
		return;
	}
	if (obj.is("td")) {
		return obj;
	} else {
		i++;
		return findParentTd(obj.parent(), i);
	}
}

function setCursor(obj, isSel) {
	if (isSel) {
		obj.css({
			"cursor": "default"
		});
	} else {
		obj.css({
			"cursor": "move"
		});
	}
}

//不显示时返回true
function setCYDIV(type, dvindx, top, tdoindx) {
	if (type == "center") {
		$("#fgx").hide();
		return;
	}
	var dvindxnum = parseInt(dvindx, 10);
	var tdindxnum = parseInt(tdoindx, 10);
	var fgxt = top;
	if (type == "down") {
		dvindxnum++;
		//fgxt++;
	}
	var isShowfgxt = dvindxnum;
	if (type == "up") {
		isShowfgxt--;
		fgxt--;
	}
	//如果还是原来位置则不显示
	if (isShowfgxt == tdindxnum) {
		$("#dodvindx").val("");
		$("#fgx").hide();
		return true;
	}
	$("#dodvindx").val(dvindxnum);
	$("#fgx").css({
		"display": "block",
		top: fgxt
	});
}

function saveHandel(check, ccId, defaultShow) {
	var param = {
		cmd: "CONSOLE_M_DW_DESIGN_VIEW_SAVE",
		sid: $("#sid").val(),
		processGroupName: $("#processGroupName").val(),
		processGroupId: $("#processGroupId").val(),
		appId: $("#appId").val(),
		ccId: ccId,
		defaultShow: !defaultShow ? 1 : 0
	}
	awsui.ajax.request({
		url: "./jd",
		type: "POST",
		dataType: "json",
		data: param,
		async: false,
		alert: false,
		success: function (ro) {
			if (ro.data.isSave == true) {
				setDefaultCheck(check);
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
		}
	});
}

function setDefaultCheck(obj) {
	if (obj.prop("checked")) {
		obj.parent().parent().attr("awsui-qtip", 设为默认);
		obj.parent().parent().parent().parent().parent().removeClass("default");
		return;
	}
	$("input[name=viewc]").each(function () {
		if ($(this).is(obj)) {
			obj.check("option", "checked", true);
			obj.parent().parent().attr("awsui-qtip", $(this).prop("checked") ? 默认 : 设为默认);
			$(this).parent().parent().parent().parent().parent().addClass("default");
		} else {
			if ($(this).prop("checked")) {
				$(this).check("option", "checked", false);
				obj.parent().parent().attr("awsui-qtip", $(this).prop("checked") ? 默认 : 设为默认);
				$(this).parent().parent().parent().parent().parent().removeClass("default");
			}
		}
	});
}

/**
 *  右侧标题修改成功更新左侧标题
 * @param {Object} dwViewId
 * @param {Object} processGroupName
 */
function changeList(dwViewId, processGroupId, processGroupName) {
	var appId = $("#appId").val();
	awsui.ajax.request({
		url: './w',
		type: 'POST',
		data: {
			sid: document.getElementById('sid').value,
			cmd: "CONSOLE_M_DW_DESIGN_LIST",
			ccId: dwViewId,
			appId: appId,
			processGroupId: processGroupId,
			processGroupName: processGroupName
		},
		success: function (msg) {
			$('#design').html(msg);
			bindEvent();
			dragBind();
		}
	});
}

function errorAfertRefresh(msg, win) {
	if (msg.indexOf(模型受管操作被拒绝) > -1) {
		win.location.reload();
	}
}

function isCommonGrid(dwReportType) {
	return dwType == 2;
}

function previewDw(btn, isMobile, evt, isDo) {
	if (!isDo) {
		btn.mousedown(function (e1) {
			var flag = false;
			var stop = setTimeout(function () {
				flag = true;
				btn.find("svg[name=mobile]").show();
				btn.find("svg[name=pc]").hide();
			}, 800);
			btn.mouseup(function (e2) {
				btn.off("mouseup");
				if (flag) {
					previewDw(btn, true, evt, true);
				} else {
					previewDw(btn, false, evt, true);
				}
				btn.find("svg[name=pc]").show();
				btn.find("svg[name=mobile]").hide();
				clearTimeout(stop);
				e2.stopPropagation();
				e2.preventDefault();
				return false;
			});
			e1.stopPropagation();
			e1.preventDefault();
			return false;
		});
		return false;
	}
	var ccId = btn.attr("value");
	ccId = ccId == null ? $(".tdSel.select").attr("dvid") : ccId;
	var sid = isMobile ? $("#sidm").val() : $("#sid").val();
	var url = "./w?sid=" + sid + "&cmd=CLIENT_DW_PORTAL&processGroupId=" + $("#processGroupId").val() + "&appId=" + $("#appId").val() + "&dwViewId=" + ccId;
	var newWin = "BlankWin_" + (new Date());
	var sw = window.screen.availWidth - 10;
	var sh = window.screen.availHeight - 60;
	var w = sw;
	var h = sh;
	var l = (sw - w) / 2;
	var t = (sh - h) / 2;
	var win;
	// if ($.browser.isIE8) {
	// 	win = window.open('../commons/wait.htm', newWin, 'left=' + l + ',top=' + t + ',width=' + w + ',height=' + h);
	// } else {
	// 	win = window.open('../commons/wait.htm', newWin);
	// }
	// win.location = encodeURI(url);
	// win.focus();
	getTarget(0, window.parent);
	var opt = {
		target: relateFormTarget
	}
	if(window.dwdevstate){
		window.open(encodeURI(url));
	}else{
		$.AWSOpen(encodeURI(url), opt);
	}
}

var relateFormTarget;
var getTarget = function (num, targetTmp) {
	num++;
	if (num > 15) {
		relateFormTarget = window.parent;
		return false;
	}
	if (targetTmp.homePageId && targetTmp.firstPageId) {
		relateFormTarget = targetTmp;
		return false;
	} else if (targetTmp.forceChangePwd) {
		relateFormTarget = targetTmp;
		return false;
	} else {
		getTarget(num, targetTmp.parent);
	}
}
var urltool = {
	init: function (opt) {
		var dwViewId = opt.dwViewId, button = opt.button;
		this.overallHead = window.urlHead + "/r/w";
		this.relativeHead = "./w";
		this.url = "&cmd=CLIENT_DW_PORTAL&processGroupId=" + $("#processGroupId").val() + "&appId=" + $("#appId").val() + "&dwViewId=" + dwViewId;
		var that = this;
		button.bind("click", function () {
			that.openURL();
		});
		$("#overallUrl").on("ifChanged", function () {
			that.setText();
			$("#urlText").focus();
			$("#urlText").select();
		});
		$("#includeSearcher").on("ifChanged", function () {
			that.setText();
			$("#urlText").focus();
			$("#urlText").select();
		});
		$("#includeToolbar").on("ifChanged", function () {
			that.setText();
			$("#urlText").focus();
			$("#urlText").select();
		});
		$("#hideTitle").on("ifChanged", function () {
			that.setText();
			$("#urlText").focus();
			$("#urlText").select();
		});
		$("#urlText").click(function () {
			$(this).focus();
			$(this).select();
		});
		$(".showURLInfo").click(function () {
			that.showInfo();
		});
		$("#currentSID").on("ifChanged", function () {
			that.setText();
			$("#urlText").focus();
			$("#urlText").select();
		});
	},
	showInfo: function () {
		$("#showURLconditionDiv").css({
			top: $(window).height() / 2 - 500 / 2,
			left: $(window).width() / 2 - 640 / 2,
			width: 600
		});
		$("#showURLconditionDiv").show().find("div").show();
	},
	setText: function (reset) {
		var str = $("#overallUrl").prop("checked") ? this.overallHead : this.relativeHead;
		if (reset || $.trim($("#urlText").val()) == "") {
			str = str + ($("#currentSID").prop("checked") ? ("?sid=" + $("#sid").val()) : "?sid=@sid");
			str += this.url;
			str += $("#includeSearcher").prop("checked") ? "&hideSearcher=true" : "";
			str += $("#includeToolbar").prop("checked") ? "&hideToolbar=true" : "";
			str += $("#hideTitle").prop("checked") ? "&hideTitle=true" : "";
		} else {
			var params = this.getParams($("#urlText").val());
			params.sid = $("#currentSID").prop("checked") ? $("#sid").val() : "@sid";
			if ($("#includeSearcher").prop("checked")) {
				params.hideSearcher = true;
			} else if (params.hideSearcher) {
				delete params.hideSearcher;
			}
			if ($("#includeToolbar").prop("checked")) {
				params.hideToolbar = true;
			} else if (params.hideToolbar) {
				delete params.hideToolbar;
			}
			if ($("#hideTitle").prop("checked")) {
				params.hideTitle = true;
			} else if (params.hideTitle) {
				delete params.hideTitle;
			}
			params.sid = $("#currentSID").prop("checked") ? $("#sid").val() : "@sid";
			str += "?";
			var i = 0;
			for (var k in params) {
				if (i != 0) {
					str += "&";
				}
				str += k + "=" + params[k];
				i++;
			}
		}
		$("#urlText").val(str);
	},
	getParams: function (url) {
		var params = {};
		try {
			var ps = url.split("?")[1].split("&");
			for (var i = 0, size_i = ps.length; i < size_i; i++) {
				var paramStr = ps[i];
				var map = paramStr.split("=");
				if (map.length == 2) {
					params[map[0]] = map[1];
				}
			}
		} catch (e) {
		}
		return params;
	},
	openURL: function () {
		this.setText(true);
		$("#show_URL_Dialog").dialog({
			buttons: [{
				text: 关闭,
				handler: function () {
					$("#showURLconditionDiv").hide();
					$("#show_URL_Dialog").dialog("close");
				}
			}]
		});
	}
};
