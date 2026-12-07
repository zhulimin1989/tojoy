var vtype = 0;//0定时器 1 log
var totalCcSize;
var ccSize = 30;
var logSize = 1000;
var startFlag = 0;
var startFlagForLog = 0;
var param = {};
$(document).ready(function () {
	$("#cc-layout").layout({
		head: {target: "#cc-layout-head", height: "50px"},
		right: {target: "#cc-layout-right"}
	});
	//当前页面位置
	vtype = $(".switch-cc-tr-panel-item.current").attr("vtype");
	$("#cc-tab-title").off("click").on("click", function () {
		$(this).siblings().removeClass('current');
		$(this).addClass('current');
		$("#cc-tab-content").show();
		$("#log-tab-content").hide();
		$("#doc-tab-content").hide();
		vtype = 0;
		ccListResize();
	});
	$("#log-tab-title").off("click").on("click", function () {
		$(this).siblings().removeClass('current');
		$(this).addClass('current');
		$("#cc-tab-content").css("display", "none");
		$("#log-tab-content").css("display", "block");
		$("#doc-tab-content").hide();
		vtype = 1;
		$(".cclog-list-panel").empty();
		$("#ccSelForLog").val("");
		getCcLogListData(0, logSize);
		$("#ccSelForLog").val("").trigger("change");
	});
	$("#doc-tab-title").off("click").on("click", function () {
		$(this).siblings().removeClass('current');
		$(this).addClass('current');
		$("#cc-tab-content").css("display", "none");
		$("#log-tab-content").css("display", "none");
		$("#doc-tab-content").css("display", "block");
		vtype = 2;
		//服务文档
		renderServiceDoc();
	});
	//注册cc事件
	registerCcEvent();
	//注册cc log事件
	registerCcLogEvent();
	// 页面resize
	$(window).off("resize.cclist").on("resize.cclist", function () {
		ccListResize();
	});
	initCompEvent();
});

function registerCcEvent() {
	//list检索appinit
	initAppList();
	initCanvas();
	selType('jdbc', 'Database', 'd1');
	ApplicationManagement.init();
	var jHeight = $(window).height() - $(".cc-list-panel").offset().top;
	$(".cc-list-panel").css("height", jHeight + "px");
	//filter
	getCcListData("", ccSize);
	$(".refreshccbtn").off("click").on("click", function () {
		$(".cc-list-panel").empty();
		startFlag = 0;
		getCcListData("", ccSize, true);
		//$.simpleAlert('已刷新', "info", 1000);
	});
	//新建
	$(".newccbtn").off("click").on("click", function () {
		openAddDialog();
	});
	$("#searchServiceName").css("margin-top", "12px").css("height", "24px").css("line-height", "24px").css("outline", "none");
	$("#searchServiceName").buttonedit({
		onClick: searchCC,
		onLiveSearch : function(e) {
			searchCC();
		}
	});
	//$("#searchServiceName").on("input", searchCC);
	$("#SearchServiceType").off("click").on("click", function () {
		loadServiceList();
	});
}

function searchCC() {
	param["name"] = $("#searchServiceName").val();
	param["serviceId"] = $("#searchServiceId").val();
	param["appId"] = $("#searchAppId").val();
	startFlag = 0;
	loadCcDataList();
}

function registerCcLogEvent() {
	resizeCcLogSize();
	//$("input[name='logTypeGroup']").check();
	$("input[name='logTypeGroup']").on("ifChecked", function () {
		$(".cclog-list-panel").empty();
		getCcLogListData(0, logSize);
	});
	//initLogAppList();
	//filter
	$(".date-flag-btn-group").off("click").on("click", function () {
		$(".cclog-list-panel").empty();
		$(".date-flag-btn-group").removeClass("currentDate");
		$(this).addClass("currentDate");
		var dateFlag = $(this).attr("dateflag");
		getCcLogListData(0, logSize, dateFlag);
	});
	var jHeight = $(window).height() - $(".cclog-list-panel").offset().top;
	$(".cclog-list-panel").css("height", jHeight + "px");
	//log刷新按钮
	$(".refreshcclogbtn").off("click").on("click", function () {
		$(".cclog-list-panel").empty();
		getCcLogListData(0, logSize, "1", true);
		$(".date-flag-btn-group").removeClass("currentDate");
		$("#todaybtn").addClass("currentDate");
	});
	getCcListForSelect2();
}

function getCcListForSelect2() {
	//初始化搜索框 开始
	awsui.ajax.request({
		type: "POST",
		url: "./w?sid=" + sid + "&cmd=CONSOLE_I_CC_GET_LIST_BY_NAME&ccName=" + '',
		data: '',
		dataType: "json",
		success: function (r) {
			var options = {
				placeholder: '请选择一个服务',
				allowClear: true,
				data: r,
				width: 200,
				templateResult: formatCCState,
			};
			$("#ccSelForLog").select2(options);
			$('#ccSelForLog').on('select2:select', function (evt) {
				$(".cclog-list-panel").empty();
				getCcLogListData(0, logSize);
			});
		}
	});
}

function resizeCcLogSize() {
	var jHeight = $(window).height() - $(".cclog-list-panel").offset().top;
	$(".cclog-list-panel").css("height", jHeight + "px");
}

/**
 *
 * @param dateFlag 1 今天  2 昨天 3 最近两周  4 最近一个月
 */
function getCcLogListData(start, size, dateFlag, refreshFlag, moreFlag) {
	if (moreFlag == undefined && moreFlag == null) {
		$.simpleAlert("正在加载，请稍候...", "loading", 2000);
	}
	var sid = $("#sid").val();
	var url = './jd?sid=' + sid + '&cmd=CONSOLE_I_CC_ALL_LOGJSON&t=' + Math.random();
	var startTime = "";
	var endTime = "";
	var ccType = 1;
	var defaultMailTypeFlag = 0;
	if ($("#cctype1").prop("checked")) {
		ccType = 1;
	}
	if ($("#cctype2").prop("checked")) {
		ccType = 2;
	}
	if ($("#cctype3").prop("checked")) {
		ccType = 3;
	}
	var dataFlagVal = dateFlag;
	if (dateFlag == undefined || dateFlag == "" || dateFlag == "") {
		dataFlagVal = $(".currentDate").attr("dateflag");
	}
	var appId = $("#appIdForLog").val();
	var ccId = $("#ccSelForLog").val();
	var params = {
			"start": start,
			"size": size,
			"startTime": startTime,
			"endTime": endTime,
			"dateFlag": dataFlagVal,
			"ccType": ccType,
		"ccId": ccId,
			"appId": appId
		}
	;
	awsui.ajax.post(url, params, function (responseObject) {
		if (moreFlag == undefined && moreFlag == null) {
			$.simpleAlert("close");
		}
		if (responseObject['result'] == 'ok') {
			//ajax请求
			var logList = responseObject["data"]["root"];
			startFlagForLog = responseObject["data"]["startFlag"];
			if (logList.length > 0) {
				renderCcLogListData(logList, size);
			} else {
				if ($("#cclog-list-panel").find(".service-timeline-item").length > 0) {
					if ($("#cclog-list-panel").find(".ccloglist_load_more").length > 0) {
						$("#cclog-list-panel").find(".ccloglist_load_more").unbind("mouseenter");
						$("#cclog-list-panel").find(".ccloglist_load_more").addClass("ccloglist_showall_cls").html("已显示全部");
						$("#cclog-list-panel").find(".ccloglist_showall_cls").removeClass("ccloglist_load_more");
					}
				} else {
					ccLogNoData();
				}
			}
			if (refreshFlag != undefined && refreshFlag != null && refreshFlag != "") {
				$.simpleAlert('已刷新', "info", 1000);
			}
		} else {
			$.simpleAlert(responseObject['msg'], responseObject['result']);
		}
	}, 'json');
}

function ccLogNoData() {
	$(".cclog-list-panel").empty();
	var nodatahtml = "";
	nodatahtml += '<div class="awsui-message-page">';
	nodatahtml += '<div class="content">';
	nodatahtml += '<span class="icon" message-type="no_content"></span>';
	nodatahtml += '<span class="title">无数据</span>';
	nodatahtml += '</div>';
	nodatahtml += '</div>';
	$(".cclog-list-panel").append(nodatahtml);
	awsuiMessagePage();
}

function renderCcLogListData(logList, size) {
	var html = "";
	html += '<ul style="padding-left:10px;">';
	if (logList.length > 0) {
		for (var i = 0; i < logList.length; i++) {
			var logInfo = logList[i];
			var info = logInfo.info;
			var rdate = logInfo.rdate;
			var type = logInfo.type;
			var status = logInfo.status;
			var ccName = logInfo.ccName;
			var translateTriggerRule = logInfo.translateTriggerRule;
			var instName = logInfo.instName;
			var ccType = logInfo.ccType;
			html += '<li class="service-timeline-item">';
			html += '	<i class="service-timeline-axis">';
			if (status != "7" && status != "9") {
				html += '	 <i class="awsui-iconfont logokicon">&#xe6d5;</i>';
			} else {
				html += '	 <i class="awsui-iconfont logerroricon">&#xe6d5;</i>';
			}
			html += '	</i> ';
			html += '	<div class="service-timeline-content service-text">';
			//html += '	 <h3 class="service-timeline-title">' + rdate + ' ' + type + '定时器：' + scheduleName + '<div class="translate-trigger-rule-cls">' + translateTriggerRule + '</div><div class="instname-cls">' + instName + '</div></h3>';
			html += '	 <h3 class="service-timeline-title">' + rdate + '  CC：' + ccName + '<div class="translate-trigger-rule-cls">' + ccType + '</div> ';
			if (instName != "") {
				html += '	 <div class="instname-cls">' + instName + '</div>';
			}
			info = htmlEscape(info);
			html += '      <div style="font-size:11px;" class="cclogdesc">' + info + '</div>';
			html += '    </div>';
			html += '</li>';
		}
	}
	html += '</ul>';
	//加载更多
	if ($(".ccloglist_load_more").length == 0) {
		$("#cclog-list-panel").append(html);
		var loadMoreHtml = "<div class='ccloglist_load_more'>加载更多</div>";
		$("#cclog-list-panel").append(loadMoreHtml);
		//load more event
		$(".ccloglist_load_more").mouseenter(function () {
			//hover时loading效果
			$(".ccloglist_load_more").html("<img src='../commons/img/waiting.gif' style='width:24px;'>");
			setTimeout(function () {
				getCcLogListData(startFlagForLog, size, null, null, "1");
			}, 1000);
		});
	} else {
		$("#cclog-list-panel").find(".ccloglist_load_more").html("加载更多");
		$(".ccloglist_load_more").before(html);
	}
	var jHeight = $(window).height() - $(".cclog-list-panel").offset().top;
	$(".cclog-list-panel").css("height", jHeight + "px");
	$('.service-timeline-item a').each(function () {
		var thisHref = $(this).attr('href');
		if (thisHref != undefined) {
			$(this).attr('target', "_blank");
		}
	});
}

function loadCcDataList(type) {
	$(".cc-list-panel").empty();
	getCcListData("", ccSize);
	$(".cc-list-panel").empty();
	if (type != undefined && type != null && type != "refresh") {
		//子页面保存后重现刷新列表并隐藏sidebar
		parent.$(".awsui-sidebar").hide();
		parent.$.mask("close");
	}
}

/**
 * CC新建窗口
 */
function openAddDialog() {
	var buttons = [{
		text: '确定',
		cls: "blue",
		handler: function () {
			var appName = $("#appName").val();
			if (appName == '') {
				$.simpleAlert("[应用名称]不允许为空", "info", 2000);
				return;
			}
			var app = getappIdList('add');
			var flags = false;
			for (var i = 0; i < app.length; i++) {
				if (app[i].value == $("#appName").val()) {
					flags = true;
					break;
				}
			}
			if (!flags) {
				$.simpleAlert("请输入正确的应用名称", "info", 2000);
				return
			}
			var t = false;
			for (var i = 0; i < comps.length; i++) {
				var c = $("#divimg_" + comps[i]).attr("class");
				if (typeof(c) != 'undefined') {
					t = true;
				}
			}
			if (!t) {
				$.simpleAlert("请选择适配器类型", "info", 2000);
				return;
			}
			var app = $("#appName").val();
			var appid = $("#appId").val();
			var cid = "";
			var itemId = $("#type").val();
			var itemName = $("#itemName").val();
			$("#add-cc-dlg").dialog("close");
			addCCs(cid, appid, itemId, itemName);
		}
	}, {
		text: '取消',
		handler: function () {
			$("#add-cc-dlg").dialog("close")
		}
	}];
	$("#add-cc-dlg").dialog({
		title: '新建',
		height: 500,
		width: 910,
		buttons: buttons
	});
}

/**
 * 获得所有的app信息 json
 */
function getappIdList(purpose) {
	var data = null;
	awsui.ajax.request({
		url: './w',
		type: 'post',
		async: false,
		data: {
			sid: sid,
			cmd: 'CONSOLE_I_CC_GET_APPS',
			purpose: purpose
		},
		error: function (XMLHttpRequest, textStatus, errorThrown) {
			$.simpleAlert('网络有问题请求失败', 'info', 2000, {model: true});
			return false;
		},
		success: function (datas, options) {
			data = datas;
		}
	});
	return eval("(" + data + ")");
}

function addCCs(categoryId, appId, itmeId, itemName) {
	if (itmeId == 'ws') {
		//soap服务先弹出来对话框填写基本信息后打开sidebar
		openDlg(categoryId, appId, itmeId, itemName);
	} else {
		//edit('', itmeId, '新建：' + itemName, appId);
		openCcPage('', itmeId, itemName, appId);
	}
}

function openDlg(categoryId, appId, itmeId, itemName) {
	var buttons = [{
		text: '确 定',
		cls: "blue",
		handler: function () {
			var win = FrmDialog.win();
			saveCCPage(win, function () {
				var id = win.$("#id").val();
				openCcPage(id, itmeId, itemName, appId);
				FrmDialog.close();
				var rightContentFrames = window.top.$("#frmMain").find(".content-right-content-frames[tit=cc]");
				that = rightContentFrames[0].contentWindow;
				that.loadCcDataList("refresh");
			}, true);
		}
	}, {
		text: '取 消',
		handler: function () {
			FrmDialog.close();
		}
	}];
	FrmDialog.open({
		title: "新建" + itemName,
		width: 850,
		height: 480,
		buttons: buttons,
		url: "./w",
		data: {
			sid: sid,
			cmd: 'CONSOLE_I_CC_DESIGN_OPEN',
			id: '',
			appId: appId,
			type: itmeId,
			operat: 'create'
		}
	});
}

function getCcListData(start, size, refreshFlag, moreFlag) {
	if (moreFlag == undefined && moreFlag == null) {
		$.simpleAlert("正在加载，请稍候...", "loading", 2000);
	}
	var sid = $("#sid").val();
	var url = './jd?sid=' + sid + '&cmd=CONSOLE_I_CC_SERVICE_GET_DATA&t=' + Math.random();
	var service = "";
	var filter = awsui.encode(param);
	var params = {
		"start": start,
		"size": size,
		"filter": filter,
		"service": service
	};
	awsui.ajax.post(url, params, function (responseObject) {
		if (moreFlag == undefined && moreFlag == null) {
			$.simpleAlert("close");
		}
		if (responseObject['result'] == 'ok') {
			var ccList = responseObject["data"]["ccList"];
			totalCcSize = responseObject["data"]["totalRecords"];
			if (ccList.length > 0) {
				renderCcListData(ccList, start, size);
			} else {
				if ($(".cc-list-panel").find(".cc-item-box").length > 0) {
					if ($(".cc-list-panel").find(".cclist_load_more").length > 0) {
						$(".cc-list-panel").find(".cclist_load_more").unbind("mouseenter");
						$(".cc-list-panel").find(".cclist_load_more").addClass("cclist_showall_cls").html("已显示全部");
						$(".cc-list-panel").find(".cclist_showall_cls").removeClass("cclist_load_more");
					}
				} else {
					ccNoData();
				}
			}
			if (refreshFlag != undefined && refreshFlag != null && refreshFlag != "") {
				$.simpleAlert('已刷新', "info", 1000);
			}
		} else {
			$.simpleAlert(responseObject['msg'], responseObject['result']);
		}
	}, 'json');
}

function ccListResize() {
	if (vtype == 0) {
		//size
		var rWidth = $(".awsui-public-box-main").width() - $(".awsui-public-box-left").width()-1;
		$(".awsui-public-box-right").css("width", rWidth + "px");
	}
}

function renderServiceDoc() {
	var docH = $(window).height() - $("#cc-layout-right").offset().top;
	$("#doc-tab-content").empty();
	var iframeHtml = "";
	var docUrl = "./w?sid=" + sid + "&cmd=CONSOLE_I_CC_OVERVIEW";
	iframeHtml += '<iframe src="' + docUrl + '" style="width:100%;height:' + docH + 'px;" width="100%" frameborder="0" scrolling="auto" marginwidth="10" marginheight="10" allowfullscreen="true" webkitallowfullscreen="true" ></iframe>';
	$("#doc-tab-content").html(iframeHtml);
}

function stopPropagationForCC(event) {
	event.stopPropagation();
}

function ccNoData() {
	$(".cc-list-panel").empty();
	var nodatahtml = "";
	nodatahtml += '<div class="awsui-message-page">';
	nodatahtml += '<div class="content">';
	nodatahtml += '<span class="icon" message-type="no_content"></span>';
	nodatahtml += '<span class="title">无数据</span>';
	nodatahtml += '</div>';
	nodatahtml += '</div>';
	$(".cc-list-panel").append(nodatahtml);
	awsuiMessagePage();
}

function renderCcListData(ccList, start, size) {
	if ((start == undefined || start == "" || start == "0") && ccList.length == 0) {
		ccNoData();
	}
	var html = "";
	html += '';
	if (ccList.length > 0) {
		for (var i = 0; i < ccList.length; i++) {
			var info = ccList[i];
			var id = info.id;
			var type = info.type;
			var cctype = info.ccType;
			var name = info.name;
			var appId = info.appId;
			var appName = info.appName;
			var createDate = info.createTime;
			var ioc = info.ioc;
			var isSystem = info.isSystem;
			var statusManager = info.statusManager;
			var desc = info.desc;
			var status = info.status;
			var readonlyAppAuth = info.readonlyAppAuth;
			html += '<div class="awsui-layout-box awsui-public-box cc-item-box"  ccid="' + id + '" cctype="' + cctype + '"  name="' + name + '"  appid="' + appId + '">';
			html += '	<div class="awsui-public-box-main">';
			html += '		<div class="awsui-public-box-left">';
			html += '			<i class="awsui-iconfont awsui-public-box-icon">' + ioc + '</i>';
			html += '		</div>';
			html += '		<div class="awsui-public-box-right">';
			html += '		 <div class="awsui-public-box-line1">';
			html += '		 	<div class="awsui-public-box-line1-title" ccid="' + id + '" grouptype="' + cctype + '"  name="' + name + '"   appid="' + appId + '">' + name + '<div class="translate-trigger-rule-cls">' + type + '</div></div>';
			html += '		 	<div class="awsui-public-box-line1-toolbar">';
			if (cctype == "wsprovider" && !readonlyAppAuth) {
				html += status;
			}
			if (cctype == "ws" || cctype == "wsprovider") {
				html += '			<i class="awsui-iconfont cclogbtnicon hovershow" ccid="' + id + '"  cctype="' + cctype + '"  isSystem="' + isSystem + '"  name="' + name + '">&#59190;</i>';
			}
			if (!readonlyAppAuth) {
				html += '			<i class="awsui-iconfont ccdeletebtn hovershow" ccid="' + id + '" cctype="' + cctype + '"  isSystem="' + isSystem + '"  name="' + name + '">&#58918;</i>';
			}
			html += '		 	</div>';
			html += '		 </div>';
			html += '		 <div class="awsui-public-box-line2">' + id + '</div>';
			html += '		 <div class="awsui-public-box-line3">' + desc + '</div>';
			html += '		 <div class="awsui-public-box-line4">' + appName + '(' + appId + ')&nbsp; &nbsp;创建日期 : ' + createDate + '</div>';
			html += '		</div>';
			html += '	</div>';
			html += '</div>';
		}
	}
	//加载更多
	//if ($(".cclist_load_more").length == 0) {
	if ($(".cclist_load_more").length > 0) {
		$(".cc-list-panel").find(".cclist_load_more").before(html);
		if (ccList.length >= ccSize) {
			$(".cc-list-panel").find(".cclist_load_more").html("加载更多");
		} else {
			$(".cc-list-panel").find(".cclist_load_more").unbind("mouseenter");
			$(".cc-list-panel").find(".cclist_load_more").addClass("cclist_showall_cls").html("已显示全部");
			$(".cc-list-panel").find(".cclist_showall_cls").removeClass("cclist_load_more");
		}
	} else {
		$(".cc-list-panel").append(html);
		if (ccList.length < ccSize) {
			var loadMoreHtml = $("<div class='cclist_showall_cls'>已显示全部</div>");
			$(".cc-list-panel").append(loadMoreHtml);
		}
	}
	if (totalCcSize > start && ccList.length >= size) {
		var loadMoreHtml = $("<div class='cclist_load_more'>加载更多</div>");
		$(".cc-list-panel").find(".cclist_load_more").remove();
		$(".cc-list-panel").append(loadMoreHtml);
		//load more event
		loadMoreHtml.mouseenter(function () {
			//hover时loading效果
			$(".cclist_load_more").html("<img src='../commons/img/waiting.gif' style='width:24px;'>");
			setTimeout(function () {
				if (start == "") {
					start = 0;
				}
				start = parseInt(start) + size;
				getCcListData(start, ccSize, null, "1")
			}, 1000);
		});
	}
	registerCCListEvent();
}

function registerCCListEvent() {
	//each box
	$(".cc-item-box").box({
		height: 150
	});
	//size
	var rWidth = $(".awsui-public-box-main").width() - $(".awsui-public-box-left").width()-1;
	$(".awsui-public-box-right").css("width", rWidth + "px");
	//sidebar
	$(".cc-item-box").off("click").on("click", function (e) {
		var ccid = $(this).attr("ccid");
		var cctype = $(this).attr("cctype");
		var name = $(this).attr("name");
		var appid = $(this).attr("appid");
		openCcPage(ccid, cctype, name, appid);
	});
	//hover show
	$(".cc-item-box").mouseenter(function () {
		$(this).find(".hovershow").show();
	}).mouseleave(function () {
		$(this).find(".hovershow").hide();
	});
	$(".ccdeletebtn").off("click").on("click", function (e) {
		var ccid = $(this).attr("ccid");
		var cctype = $(this).attr("cctype");
		var name = $(this).attr("name");
		var appid = $(this).attr("appid");
		btnRemoveHandle(ccid);
		stopPropagationForCC(e);
		return false;
	});
	//行上 日志按钮
	$(".cclogbtnicon").off("click").on("click", function (e) {
		var ccid = $(this).attr("ccid");
		var cctype = $(this).attr("cctype");
		var name = $(this).attr("name");
		var appid = $(this).attr("appid");
		openCcPage(ccid, cctype, name, appid, "1");
		stopPropagationForCC(e);
		return false;
	});
	$(".awsui-public-box-line2").off("click").on("click", function (e) {
		stopPropagationForCC(e);
		return false;
	});
	$(".statusa").off("click").on("click", function (e) {
		stopPropagationForCC(e);
		return false;
	});
}

//服务开启关闭事件
function changeStatus(status, obj, id) {
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		data: {
			sid: sid,
			cmd: 'CONSOLE_I_CC_SERVICE_SWITCH',
			id: id
		},
		success: function (r) {
			if (awsui.ajax.ok(r)) {
				if (status == 'on') {
					//$(obj).attr("class","box-icon off");
					$(obj).empty().append("<span><i class='awsui-iconfont' style='font-size:17px;color:#868686;cursor:pointer;'>&#58967;</i></span>");
					$(obj).attr("title", "点击启动服务");
					$(obj).attr("onclick", "changeStatus('off',this,\"" + id + "\")");
				} else {
					//$(obj).attr("class","box-icon start");
					$(obj).empty().append("<span><i class='awsui-iconfont' style='font-size:17px;color:#63d966;cursor:pointer;'>&#58968;</i></span>");
					$(obj).attr("title", "点击关闭服务");
					$(obj).attr("onclick", "changeStatus('on',this,\"" + id + "\")");
				}
			}
		}
	})
	stopPropagationForCC(e);
	return false;
}

function getDocUrlByType(type) {
	var docUrl = "";
	if (type == "jdbc") {
		docUrl = "https://docs.awspaas.com/reference-guide/aws-paas-cc-reference-guide/tech-adapters/rds.html";
	} else if (type == "ws") {
		docUrl = "https://docs.awspaas.com/reference-guide/aws-paas-cc-reference-guide/tech-adapters/soap.html";
	} else if (type == "http") {
		docUrl = "https://docs.awspaas.com/reference-guide/aws-paas-cc-reference-guide/tech-adapters/http.html";
	} else if (type == "jms") {
		docUrl = "https://docs.awspaas.com/reference-guide/aws-paas-cc-reference-guide/tech-adapters/jms.html";
	} else if (type == "ftp") {
		docUrl = "https://docs.awspaas.com/reference-guide/aws-paas-cc-reference-guide/tech-adapters/ftp.html";
	} else if (type == "nativecall") {
		docUrl = "https://docs.awspaas.com/reference-guide/aws-paas-cc-reference-guide/tech-adapters/natvie_call.html";
	} else if (type == "ldap") {
		docUrl = "https://docs.awspaas.com/reference-guide/aws-paas-cc-reference-guide/tech-adapters/ldap.html";
	} else if (type == "redis") {
		docUrl = "https://docs.awspaas.com/reference-guide/aws-paas-cc-reference-guide/tech-adapters/redis.html";
	} else if (type == "mongoDB") {
		docUrl = "https://docs.awspaas.com/reference-guide/aws-paas-cc-reference-guide/tech-adapters/mongodb.html";
	} else if (type == "hbase") {
		docUrl = "https://docs.awspaas.com/reference-guide/aws-paas-cc-reference-guide/tech-adapters/hbase.html";
	} else if (type == "zookeeper") {
		docUrl = "https://docs.awspaas.com/reference-guide/aws-paas-cc-reference-guide/tech-adapters/zookeeper.html";
	} else if (type == "kafka") {
		docUrl = "https://docs.awspaas.com/reference-guide/aws-paas-cc-reference-guide/tech-adapters/kafka.html";
	} else if (type == "sap") {
		docUrl = "https://docs.awspaas.com/reference-guide/aws-paas-cc-reference-guide/appadpter/sap.html";
	} else if (type == "jde") {
		docUrl = "https://docs.awspaas.com/reference-guide/aws-paas-cc-reference-guide/appadpter/jde.html";
	} else if (type == "wsprovider") {
		docUrl = "https://docs.awspaas.com/reference-guide/aws-paas-cc-reference-guide/service-center/service_regist.html";
	} else if (type == "wspolicy") {
		docUrl = "https://docs.awspaas.com/reference-guide/aws-paas-cc-reference-guide/service-center/service_policy.html";
	} else if (type == "sysidentity") {
		docUrl = "https://docs.awspaas.com/reference-guide/aws-paas-cc-reference-guide/service-center/secret_identity.html";
	} else if (type == "keystore") {
		docUrl = "https://docs.awspaas.com/reference-guide/aws-paas-cc-reference-guide/service-center/key_store.html";
	} else if (type == "servicetask") {
		docUrl = "https://docs.awspaas.com/reference-guide/aws-paas-cc-reference-guide/service-center/process_service.html";
	}
	return docUrl;
}

function openCcPage(id, type, name, appId, isLog) {
	//var sid = document.getElementsByName("sid")[0].value;
	var url = "./w?sid=" + sid + "&cmd=CONSOLE_I_CC_DESIGN_OPEN&operat=edit&id=" + id;
	if (appId != null) {
		url += "&appId=" + appId;
	}
	if (type != null && type != "") {
		url += "&type=" + type;
	}
	if (isLog != undefined && isLog != null && isLog == "1") {
		url += "&isLog=" + isLog;
	}
	if (name == null || name == undefined) {
		name = "";
	}
	var waitingPage = "../commons/wait.htm";
	$("#ccinfoiframe").attr("src", waitingPage);
	closeMenu();
	var parentSideBar = 1;
	var isNew = id == "";
	var title = isNew ? "新建" + name : "编辑" + name;
	/*
	var url = "./w?sid=" + sid + "&cmd=CONSOLE_I_CC_DESIGN_OPEN&id=" + ccid + "&operat=edit&type=" + type;
	var isLog = "0";
	if (isLog != undefined && isLog != null && isLog == "1") {
		url += "&isLog=" + isLog;
	}
	*/
	var docurl = "https://docs.awspaas.com/reference-guide/aws-paas-cc-reference-guide/introduction/README.html";
	docurl = getDocUrlByType(type);
	var width = "70%";
	var options = {
		url: url,
		title: title,
		closeText: "收起",
		width: width,
		isMode: true,
		topZone: "show",
		duration: "slow",
		buttons: [{
			id: "sidebar-cc-docurl",
			//text: "文档说明",
			text: '<i class="awsui-iconfont" style="font-size:20px;color:#333;margin-right: -70px;">&#58921;</i>',
			display: true,
			click: function () {
				window.open(docurl);
			}
		}
		],
		iframeId: "ccinfoiframe",
		closeCallback: function () {
			$("#ccinfoiframe").attr("src", waitingPage);
		}
	};
	if (parentSideBar == "1") {
		parent.$.openSidebar(options);
		parent.$("#sidebar-cc-docurl").find("i").attr("awsui-qtip", "文档说明");
		parent.$(".awsui-sidebar-operate").off("click").on("click", function () {
			parent.$("#ccinfoiframe").attr("src", waitingPage);
			defaultCCCloseCallback();
		});
	}
	return false;
}

function defaultCCCloseCallback() {
	parent.$.mask("close");
	var w = $(window).width();
	parent.$(".awsui-sidebar").animate({
		'right': '-' + w + 'px'
	}, 1000);
}

function initAppList() {
	awsui.ajax.request({
		url: './jd',
		type: 'post',
		dataType: "json",
		data: {
			sid: sid,
			cmd: 'CONSOLE_I_CC_GET_APPS',
			purpose: "query1"
		},
		success: function (r) {
			$.each(r, function (index, obj) {
				obj.text = obj.label;
			});
			var options = {
				placeholder: '请选择一个应用',
				data: r,
				height: 21,
				allowClear: true,
				templateResult: formatState
			};
			$("#SearchAppType").select2(options);
			$('#SearchAppType').on('select2:select', function (e) {
				selApp(this, e.params.data.id);
			});
			$('#SearchAppType').on('select2:unselect', function (e) {
				$(".cc-list-panel").empty();
				param["name"] = $("#searchServiceName").val();
				param["serviceId"] = $("#searchServiceId").val();
				param["appId"] = "";
				$("#searchAppId").val("");
				startFlag = 0;
				loadCcDataList();
			});
		}
	});
}

function selApp(object, id) {
	if (object == '应用类型') {
		$("#apType").html("应用类型");
	} else {
		$("#apType").html(object.innerHTML);
	}
	$("#searchAppId").val(id);
	var name = $("#searchServiceName").val();
	var serviceId = $("#searchServiceId").val();
	var searchAppId = $("#searchAppId").val();
	param["name"] = name;
	param["serviceId"] = serviceId;
	param["appId"] = searchAppId;
	loadCcDataList();
	if (serviceId != '' && searchAppId != '') {
		$("#adds").attr("awsui-qtip", "text:'新建" + $("#serviceName").val() + "',position:'bottom'");
		$("#adds").show();
	} else {
		$("#adds").hide();
	}
}

function initCanvas() {
	for (var i = 1; i <= comps.length; i++) {
		var canvas = document.getElementById("myCanvas" + i);
		if (canvas) {
			if (canvas.getContext) {
				var ctx = canvas.getContext('2d');
				ctx.beginPath(); // 开始路径绘制
				ctx.moveTo(15, 0); // 设置路径起点，坐标为(20,20)
				ctx.lineTo(45, 0); // 绘制一条到(45, 0)的直线
				ctx.lineTo(60, 26);
				ctx.lineTo(45, 52);
				ctx.lineTo(15, 52);
				ctx.lineTo(0, 26);
				ctx.lineTo(15, 0);
				ctx.lineWidth = 1.0; // 设置线宽
				ctx.strokeStyle = "green"; // 设置线的颜色
				ctx.stroke(); // 进行线的着色，这时整条线才变得可见
				ctx.closePath();
			}
		}
	}
}

//添加click事件
function selType(param, itemName, d) {
	$(".divimg").removeClass("divimg");
	$(".awsui-boxs-select").removeClass("awsui-boxs-select");
	$("#divimg_" + param).addClass("divimg");
	$("#type").val(param);
	$("#itemName").val(itemName);
	$("#" + d).addClass("awsui-boxs-select");
}

function formatState(state) { // select2的前缀实现方法
	if (!state.id) {
		return state.text;
	}
	var $state = $(
		'<span>' + state.imgs + state.text + '</span>'
	);
	return $state;
};

function formatCCState(state) { // select2的前缀实现方法
	if (!state.id) {
		return state.text;
	}
	var $state = $(
		'<span><i class="awsui-iconfont">' + state.ioc + '</i>&nbsp;' + state.text + '</span>'
	);
	return $state;
};


// 关闭菜单
function closeMenu() {
	$("#add-contextmenu").menu("close");
}

var ApplicationManagement = {
	init: function () {
		//初始化搜索框 开始
		awsui.ajax.request({
			type: "POST",
			url: "./w?sid=" + frmMain.sid.value + "&cmd=CONSOLE_I_CC_GET_APPNAMES&appName=" + 'CC_CREATE_APPLIST',
			data: '',
			dataType: "json",
			success: function (r) {
				var options = {
					placeholder: '请选择一个应用',
					allowClear: true,
					data: r,
					width: 706,
					templateResult: formatState,
				};
				$("#appName").select2(options);
				$('#appName').on('select2:select', function (evt) {
					$("#appId").val(evt.params.data.id);
				});
				if (targetAppId) {
					$("#appName").val(targetAppId).trigger("change");
					$("#appId").val(targetAppId);
					targetAppId = "";
				}
			}
		});
	},
	searcherLlistener: function (id, val, callback) {
		jQuery("#" + id).combobox({
			listHeight: 220,
			width: 705,
			source: "./w?sid=" + sid + "&cmd=CONSOLE_I_CC_GET_APPNAMES" + "&appName=" + val,
			valueField: 'id',
			select: function (event, ui) {
				$("#appId").val(ui.data.id);
			},
		});
		//注册回车事件
		jQuery("#" + id).bind("keyup", function (event) {
			//ApplicationManagement.serarchInstalledApp();
		});
	},
	serarchInstalledApp: function (mykey) {
		var key = jQuery("#appName").val();
		if (mykey) {
			key = mykey;
		}
		awsui.ajax.request({
			type: "POST",
			url: "./w?sid=" + sid + "&cmd=CONSOLE_I_CC_GET_APPNAMES" + "&appName=" + key,
			data: '',
			dataType: "json",
			success: function (r) {
			}
		});
	},
}


function mouseover(id) {
	$("#" + id).addClass("awsui-boxs");
	$("#" + id).attr("style", "background-color:#EEF1F0;height: 110px;width: 155px;margin:auto auto;");
}

function mouseout(id) {
	$("#" + id).removeAttr("class");
	$("#" + id).removeAttr("style");
}


function loadServiceList() {
	var apphtml = "";
	var count = 0
	var itemList = getItemByCategory($("#searchAppId").val(), '');
	apphtml += "<li onclick=selService('服务类型','') >服务类型</li>";
	for (var i = 0; i < itemList.length; i++) {
		if (typeof(itemList[i].pid) == 'undefined') {
			var isAutoLogin = "";
			var img = "";
			if (itemList[i].name == '登录连接桥') {
				isAutoLogin = "onclick=selService(this,'" + itemList[i].id + "') "
				img = "<img src='" + itemList[i].icon + "'  style='width:12px;height:16px;' />&nbsp;";
			}
			apphtml += "<li id='" + itemList[i].id + "' " + isAutoLogin + " >" + img + itemList[i].name;
			var nodehtml = "<ul id='p_" + itemList[i].id + "' style='width:210px;left:-193px;' class='awsui-menu extend-menu' >";
			for (var j = 0; j < itemList.length; j++) {
				if (typeof(itemList[j].pid) != 'undefined' && itemList[i].id == itemList[j].pid) {
					nodehtml += "<li id='" + itemList[j].id + "' onclick=selService(this,'" + itemList[j].id + "') ><i class='awsui-iconfont'>" + itemList[j].icon + "</i>&nbsp;" + itemList[j].name + "</li>";
					count++;
				}
			}
			if (count > 0) {
				apphtml += "  <span class='awsui-right-arrow'></span>";
				count = 0;
			}
			nodehtml += "</ul>";
			apphtml += nodehtml;
			apphtml += "</li>";
		}
	}
	$("#serviceList").html(apphtml);
	$("#serviceList").menu({
		target: $("#SearchServiceType")
	})
}

/**
 * 获得某个分类下的子项目信息
 */
function getItemByCategory(appid, cid) {
	var data = null;
	awsui.ajax.request({
		url: './w',
		type: 'post',
		async: false,
		data: {
			sid: sid,
			cmd: 'CONSOLE_I_CC_GET_APP_ITMESLIST',
			appid: appid,
			cid: cid
		},
		error: function (XMLHttpRequest, textStatus, errorThrown) {
			$.simpleAlert('网络有问题请求失败', 'info', 2000, {model: true});
			return false;
		},
		success: function (datas, options) {
			data = datas;
		}
	});
	return eval("(" + data + ")");
}

function selService(object, id) {
	$("#p_" + object.id).hide();
	$("#serviceList").menu("close")
	if (object == '服务类型') {
		$("#SearchServiceType").html("<span class='icon icon-menu'></span><span class='title' >服务类型</span></span>");
	} else {
		$("#SearchServiceType").html(object.innerHTML);
	}
	$("#searchServiceId").val(id);
	$("#serviceName").val(object.innerText);
	var name = $("#searchServiceName").val();
	var serviceId = $("#searchServiceId").val();
	var searchAppId = $("#searchAppId").val();
	param["name"] = name;
	param["serviceId"] = serviceId;
	param["appId"] = searchAppId;
	loadCcDataList();
	if (serviceId != '' && searchAppId != '') {
		$("#adds").attr("awsui-qtip", "text:'新建" + object.innerText + "',position:'bottom'");
		$("#adds").show();
	} else {
		$("#adds").hide();
	}
}

/**
 * 删除grid记录
 * @return {Boolean}
 */
function btnRemoveHandle(id) {
	awsui.MessageBox.confirm("提示", "确定要删除吗？", function () {
		awsui.ajax.request({
			url: './jd',
			method: 'POST',
			data: {
				sid: sid,
				cmd: 'CONSOLE_I_CC_DESIGN_DELETE',
				idLists: id
			},
			success: function (r) {
				$.simpleAlert(r.msg, r.result, 1000, {model: true});
				loadCcDataList();
			}
		});
	})
}

function initCompEvent() {
	$(".div-type").hover(function () {
		$(this).parent().addClass("awsui-boxs");
	}, function () {
		$(this).parent().removeClass("awsui-boxs");
	});
}