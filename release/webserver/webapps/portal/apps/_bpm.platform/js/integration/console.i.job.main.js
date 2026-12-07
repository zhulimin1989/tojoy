var vtype = 0;//0定时器 1 log
var totalJobSize;
var jobSize = 30;
var logSize = 1000;
var startFlag = 0;
var totalJobLogSize;
$(document).ready(function () {
	$("#job-layout").layout({
		head: {target: "#job-layout-head", height: "50px"},
		right: {target: "#job-layout-right"}
	});
	//当前页面位置
	vtype = $(".switch-job-tr-panel-item.current").attr("vtype");
	$("#job-tab-title").off("click").on("click", function () {
		$(this).siblings().removeClass('current');
		$(this).addClass('current');
		$("#job-tab-content").show();
		$("#log-tab-content").hide();
		vtype = 0;
		jobListResize();
	});
	$("#log-tab-title").off("click").on("click", function () {
		$(this).siblings().removeClass('current');
		$(this).addClass('current');
		$("#job-tab-content").css("display", "none");
		$("#log-tab-content").css("display", "block");
		vtype = 1;
		$(".joblog-list-panel").empty();
		getJobLogListData(0, logSize);
	});
	initCanvas();
	//注册job事件
	registerJobEvent();
	//注册job log事件
	registerJobLogEvent();
	// 页面resize
	$(window).off("resize.joblist").on("resize.joblist", function () {
		jobListResize();
	});
});

function loadJobList(type) {
	$(".job-list-panel").empty();
	getJobListData("", jobSize);
	if (type != undefined && type != null && type != "refresh") {
		//子页面保存后重现刷新列表并隐藏sidebar
		if (parentSideBar == "1") {
			parent.$(".awsui-sidebar").hide();
			parent.$.mask("close");
		} else {
			$(".awsui-sidebar").hide();
		}
	}
	
}

function registerJobEvent() {
	var jHeight = $(window).height() - $(".job-list-panel").offset().top;
	$(".job-list-panel").css("height", jHeight + "px");
	//filter
	initAppList();
	$("select").addClass("txt");
	$("input[type='password']").addClass("txt");
	$("input[type='radio']").addClass("awsui-radio");
	$("input[type='checkbox']").addClass("awsui-checkbox");
	$("#jobName").css("margin-top", "12px").css("height", "24px").css("line-height", "24px");
	$("#jobName").buttonedit({
		onClick: searchJob,
		width: 150,
		onLiveSearch : function(e) {
			searchJob();
		}
	});
	//$("#jobName").css("margin-top", "12px").css("height", "24px").css("line-height", "24px");
	//$("#jobName").on("input", searchJob);
	$("#jobType").select2({
		minimumResultsForSearch: "Infinity"
	});
	$('#jobType,#appTypeSel').on("change", searchJob);
	selType('DEFAULT', '常规Job', 'd1');
	//load job list
	//getJobListData("", jobSize);
	//刷新按钮
	$(".refreshjobbtn").off("click").on("click", function () {
		$(".job-list-panel").empty();
		getJobListData("", jobSize, true);
		//$.simpleAlert('已刷新', "info", 1000);
	});
	//新建
	$(".newjobbtn").off("click").on("click", function () {
		add();
	});
	//如果参数是true  默认打开新建框
	if (showCreateDialog != undefined && showCreateDialog == "true") {
		add();
	}
}

function registerJobLogEvent() {
	resizeJobLogSize();
	//$("input[name='logTypeGroup']").check();
	$("input[name='logTypeGroup']").on("ifChecked", function () {
		$(".joblog-list-panel").empty();
		getJobLogListData(0, logSize);
	});
	initLogAppList();
	//filter
	$(".date-flag-btn-group").off("click").on("click", function () {
		$(".joblog-list-panel").empty();
		$(".date-flag-btn-group").removeClass("currentDate");
		$(this).addClass("currentDate");
		var dateFlag = $(this).attr("dateflag");
		getJobLogListData(0, logSize, dateFlag);
	});
	var jHeight = $(window).height() - $(".joblog-list-panel").offset().top;
	$(".joblog-list-panel").css("height", jHeight + "px");
	//log刷新按钮
	$(".refreshjoblogbtn").off("click").on("click", function () {
		$(".joblog-list-panel").empty();
		getJobLogListData(0, logSize, "1", true);
		$(".date-flag-btn-group").removeClass("currentDate");
		$("#todaybtn").addClass("currentDate");
	});
	
}

function stopPropagationForJob(event) {
	event.stopPropagation();
}

function resizeJobLogSize() {
	var jHeight = $(window).height() - $(".joblog-list-panel").offset().top;
	$(".joblog-list-panel").css("height", jHeight + "px");
}

function getJobListData(start, size, refreshFlag, moreFlag) {
	if (moreFlag == undefined && moreFlag == null) {
		$.simpleAlert("正在加载，请稍候...", "loading", 2000);
	}
	var sid = $("#sid").val();
	var url = './jd?sid=' + sid + '&cmd=CONSOLE_I_JOB_SCHEDULE_LIST_DATA&t=' + Math.random();
	var jobType = $("#jobType").val();
	var jobName = $("#jobName").val();
	var appId = $("#appTypeSel").val();
	var params = {
		"start": start,
		"size": size,
		"jobType": jobType,
		"jobName": jobName,
		"appId": appId
	};
	awsui.ajax.post(url, params, function (responseObject) {
		if (moreFlag == undefined && moreFlag == null) {
			$.simpleAlert("close");
		}
		
		if (responseObject['result'] == 'ok') {
			var jobList = responseObject["data"]["jobList"];
			totalJobSize = responseObject["data"]["totalRecords"];
			if (jobList.length > 0) {
				renderJobListData(jobList, start, size);
			} else {
				if ($(".job-list-panel").find(".job-item-box").length > 0) {
					if ($(".job-list-panel").find(".joblist_load_more").length > 0) {
						$(".job-list-panel").find(".joblist_load_more").unbind("mouseenter");
						$(".job-list-panel").find(".joblist_load_more").addClass("joblist_showall_cls").html("已显示全部");
						$(".job-list-panel").find(".joblist_showall_cls").removeClass("joblist_load_more");
					}
					
				} else {
					jobNoData();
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

function jobNoData() {
	$(".job-list-panel").empty();
	var nodatahtml = "";
	nodatahtml += '<div class="awsui-message-page">';
	nodatahtml += '<div class="content">';
	nodatahtml += '<span class="icon" message-type="no_content"></span>';
	nodatahtml += '<span class="title">无数据</span>';
	nodatahtml += '</div>';
	nodatahtml += '</div>';
	$(".job-list-panel").append(nodatahtml);
	awsuiMessagePage();
}

function jobLogNoData() {
	$(".joblog-list-panel").empty();
	var nodatahtml = "";
	nodatahtml += '<div class="awsui-message-page">';
	nodatahtml += '<div class="content">';
	nodatahtml += '<span class="icon" message-type="no_content"></span>';
	nodatahtml += '<span class="title">无数据</span>';
	nodatahtml += '</div>';
	nodatahtml += '</div>';
	$(".joblog-list-panel").append(nodatahtml);
	awsuiMessagePage();
}

function renderJobListData(jobList, start, size) {
	if ((start == undefined || start == "" || start == "0") && jobList.length == 0) {
		jobNoData();
	}
	//$(".job-list-panel").empty();
	var html = "";
	html += '';
	if (jobList.length > 0) {
		for (var i = 0; i < jobList.length; i++) {
			var info = jobList[i];
			var id = info.id;
			var groupType = info.groupType;
			var name = info.name;
			var appId = info.appId;
			var appName = info.appName;
			var createDate = info.createDate;
			var ioc = info.ioc;
			var isSystem = info.isSystem;
			var translateTriggerRule = info.translateTriggerRule;
			var statusManager = info.statusManager;
			var readonlyAppAuth = info.readonlyAppAuth;
			var desc = info.desc;
			html += '<div class="awsui-layout-box awsui-public-box job-item-box"  scheduleid="' + id + '" grouptype="' + groupType + '"  name="' + name + '">';
			html += '	<div class="awsui-public-box-main">';
			html += '		<div class="awsui-public-box-left">';
			html += '			<i class="awsui-iconfont awsui-public-box-icon">' + ioc + '</i>';
			html += '		</div>';
			html += '		<div class="awsui-public-box-right">';
			html += '		 <div class="awsui-public-box-line1">';
			html += '		 	<div class="awsui-public-box-line1-title" scheduleid="' + id + '" grouptype="' + groupType + '"  name="' + name + '" >' + name + '<div class="translate-trigger-rule-cls">' + translateTriggerRule + '</div></div>';
			html += '		 	<div class="awsui-public-box-line1-toolbar">';
			html += '			<i class="awsui-iconfont joblogbtnicon hovershow" scheduleid="' + id + '"  grouptype="' + groupType + '"  isSystem="' + isSystem + '"  name="' + name + '">&#59190;</i>';
			if (!(typeof readonlyAppAuth != "undefined" && readonlyAppAuth)) {
				html += '			<i class="awsui-iconfont jobdeletebtn hovershow" scheduleid="' + id + '" grouptype="' + groupType + '"  isSystem="' + isSystem + '"  name="' + name + '">&#58918;</i>';
				//html += '			<span class="switchery-panel"><input type="checkbox" checked="checked" id="switchery' + id + '" class="jobswitchery" scheduleid="' + id + '" /></span>';
				html += '			<span class="switchery-panel">' + statusManager + '</span>';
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
	//if ($(".joblist_load_more").length == 0) {
	if ($(".joblist_load_more").length > 0) {
		$(".job-list-panel").find(".joblist_load_more").before(html);
		if (jobList.length >= jobSize) {
			$(".job-list-panel").find(".joblist_load_more").html("加载更多");
		} else {
			$(".job-list-panel").find(".joblist_load_more").unbind("mouseenter");
			$(".job-list-panel").find(".joblist_load_more").addClass("joblist_showall_cls").html("已显示全部");
			$(".job-list-panel").find(".joblist_showall_cls").removeClass("joblist_load_more");
		}
	} else {
		$(".job-list-panel").append(html);
		if (jobList.length < jobSize) {
			var loadMoreHtml = $("<div class='joblist_showall_cls'>已显示全部</div>");
			$(".job-list-panel").append(loadMoreHtml);
		}
	}
	if (totalJobSize > start && jobList.length >= size) {
		var loadMoreHtml = $("<div class='joblist_load_more'>加载更多</div>");
		$(".job-list-panel").find(".joblist_load_more").remove();
		$(".job-list-panel").append(loadMoreHtml);
		//load more event
		loadMoreHtml.mouseenter(function () {
			//hover时loading效果
			$(".joblist_load_more").html("<img src='../commons/img/waiting.gif' style='width:24px;'>");
			setTimeout(function () {
				if (start == "") {
					start = 0;
				}
				start = parseInt(start) + size;
				getJobListData(start, jobSize, null, "1")
			}, 1000);
		});
	}
	//行上 删除按钮
	$(".jobdeletebtn").off("click").on("click", function (e) {
		var scheduleId = $(this).attr("scheduleid");
		var isSystem = $(this).attr("issystem");
		var name = $(this).attr("name");
		if (isSystem == "false") {
			isSystem = false;
		} else if (isSystem == "true") {
			isSystem = true;
		}
		btnRemoveHandle(name, scheduleId, isSystem);
		stopPropagationForJob(e);
		return false;
	});
	//行上 日志按钮
	$(".joblogbtnicon").off("click").on("click", function (e) {
		var scheduleId = $(this).attr("scheduleid");
		var grouptype = $(this).attr("grouptype");
		var name = $(this).attr("name");
		addSchedule(scheduleId, grouptype, $(this), name, "1");
		stopPropagationForJob(e);
		return false;
	});
	$(".switchery-panel,.awsui-public-box-line2").off("click").on("click", function (e) {
		stopPropagationForJob(e);
		return false;
	});
	
	
	//each box
	$(".job-item-box").box({
		height: 150
	});
	//size
	var rWidth = $(".awsui-public-box-main").width() - $(".awsui-public-box-left").width()-1;
	$(".awsui-public-box-right").css("width", rWidth + "px");
	//switchery
	$(".jobswitchery").each(function (i, ele) {
		var swOption = {
			showtextflag: true,//显示文字
			color: '#5FB878',//开背景色
			secondaryColor: '#f5f5f5',//关背景色
			jackColor: '#FFFFFF',//按钮色
			onColor: '#fff', //开字体颜色
			offColor: '#000',//关字体颜色
			ontext: "开启",//开显示文字
			offtext: "关闭",//关显示文字
			swwidth: 60,//宽度
			swheight: 18,//高度
			fontSize: 13//字体大小
		};
		var scheduleid = $(this).attr("scheduleid");
		$("#switchery" + scheduleid).switchButton(swOption);
	});
	//sidebar
	$(".job-item-box").off("click").on("click", function (e) {
		var scheduleId = $(this).attr("scheduleid");
		var grouptype = $(this).attr("grouptype");
		var name = $(this).attr("name");
		addSchedule(scheduleId, grouptype, $(this), name);
	});
	//hover show
	$(".job-item-box").mouseenter(function () {
		$(this).find(".hovershow").show();
	}).mouseleave(function () {
		$(this).find(".hovershow").hide();
	});
}

/**
 *
 * @param dateFlag 1 今天  2 昨天 3 最近两周  4 最近一个月
 */
function getJobLogListData(start, size, dateFlag, refreshFlag, moreFlag) {
	if (moreFlag == undefined && moreFlag == null) {
		$.simpleAlert("正在加载，请稍候...", "loading", 2000);
	}
	var sid = $("#sid").val();
	var url = './jd?sid=' + sid + '&cmd=CONSOLE_I_JOB_SCHEDULE_ALL_LOGJSON&t=' + Math.random();
	var startTime = "";
	var endTime = "";
	var jobType = 1;
	var defaultMailTypeFlag = 0;
	if ($("#logtype1").prop("checked")) {
		jobType = 1;
	}
	if ($("#logtype2").prop("checked")) {
		jobType = 2;
	}
	if ($("#logtype3").prop("checked")) {
		jobType = 3;
	}
	var dataFlagVal = dateFlag;
	if (dateFlag == undefined || dateFlag == "" || dateFlag == "") {
		dataFlagVal = $(".currentDate").attr("dateflag");
	}
	var appId = $("#appIdForLog").val();
	var jobGroup = "";
	var params = {
			"start": start,
			"size": size,
			"startTime": startTime,
			"endTime": endTime,
		"dateFlag": dataFlagVal,
		"jobType": jobType,
		"jobGroup": jobGroup,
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
			startFlag = responseObject["data"]["startFlag"];
			if (logList.length > 0) {
				renderJobLogListData(logList, size);
			} else {
				if ($("#joblog-list-panel").find(".service-timeline-item").length > 0) {
					if ($("#joblog-list-panel").find(".jobloglist_load_more").length > 0) {
						$("#joblog-list-panel").find(".jobloglist_load_more").unbind("mouseenter");
						$("#joblog-list-panel").find(".jobloglist_load_more").addClass("jobloglist_showall_cls").html("已显示全部");
						$("#joblog-list-panel").find(".jobloglist_showall_cls").removeClass("jobloglist_load_more");
					}
				} else {
					jobLogNoData();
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

function renderJobLogListData(logList, size) {
	//$(".joblog-list-panel").empty();
	var html = "";
	html += '<ul style="padding-left:10px;">';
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
			//html += '	 <h3 class="service-timeline-title">' + rdate + ' ' + type + '定时器：' + scheduleName + '<div class="translate-trigger-rule-cls">' + translateTriggerRule + '</div><div class="instname-cls">' + instName + '</div></h3>';
			html += '	 <h3 class="service-timeline-title">' + rdate + ' ' + type + '定时器：' + scheduleName + '<div class="translate-trigger-rule-cls">' + translateTriggerRule + '</div> ';
			if (instName != "") {
				html += '	 <div class="instname-cls">' + instName + '</div>';
			}
			html += '      <p style="font-size:11px;">' + info + '</p> ';
			html += '    </div>';
			html += '</li>';
		}
	}
	html += '</ul>';
	//加载更多
	if ($(".jobloglist_load_more").length == 0) {
		$("#joblog-list-panel").append(html);
		var loadMoreHtml = "<div class='jobloglist_load_more'>加载更多</div>";
		$("#joblog-list-panel").append(loadMoreHtml);
		//load more event
		$(".jobloglist_load_more").mouseenter(function () {
			//hover时loading效果
			$(".jobloglist_load_more").html("<img src='../commons/img/waiting.gif' style='width:24px;'>");
			setTimeout(function () {
				//$(".jobloglist_load_more").hide();
				//start = start + size;
				getJobLogListData(startFlag, size, null, null, "1");
			}, 1000);
		});
	} else {
		$("#joblog-list-panel").find(".jobloglist_load_more").html("加载更多");
		$(".jobloglist_load_more").before(html);
	}
	
	
	var jHeight = $(window).height() - $(".joblog-list-panel").offset().top;
	$(".joblog-list-panel").css("height", jHeight + "px");
	
	
}

function initAppList() {
	awsui.ajax.request({
		type: "POST",
		url: "./w?sid=" + frmMain.sid.value + "&cmd=CONSOLE_I_JOB_SCHEDULE_APPLIST&appName=",
		data: '',
		dataType: "json",
		success: function (r) {
			for (let i = 0; i < r.length; i++) {
				if(r[i].id===targetAppId){
					r[i]["selected"]=true
					break
				}
			}
			var options = {
				placeholder: choseApplication,
				data: r,
				allowClear: true,
				templateResult: formatState,
			};
			if(targetAppId!==""){
				$("#appTypeSel").select2($.extend({}, options,{disabled:true}));
			}else{
				$("#appTypeSel").select2(options);
				$('#appTypeSel').on('select2:select', function (evt) {
					$("#appId").val(evt.params.data.id);
				});
			}
			getJobListData("", jobSize);
		}
	});
}

function initLogAppList() {
	awsui.ajax.request({
		type: "POST",
		url: "./w?sid=" + frmMain.sid.value + "&cmd=CONSOLE_I_JOB_SCHEDULE_APPLIST&appName=",
		data: '',
		dataType: "json",
		success: function (r) {
			for (let i = 0; i < r.length; i++) {
				if(r[i].id===targetAppId){
					r[i]["selected"]=true
					break
				}
			}
			var options = {
				placeholder: choseApplication,
				data: r,
				allowClear: true,
				templateResult: formatState,
			};
			 if(targetAppId!==""){
				 $("#appTypeSelForLog").select2($.extend({}, options,{disabled:true}));
				 $("#appIdForLog").val(targetAppId);
				 getJobLogListData(0, logSize);
			 }else{
				 $("#appTypeSelForLog").select2(options);
			 }
			$('#appTypeSelForLog').on('select2:select', function (evt) {
				$("#appIdForLog").val(evt.params.data.id);
				$(".joblog-list-panel").empty();
				getJobLogListData(0, logSize);
			});
			$('#appTypeSelForLog').on('select2:unselect', function (evt) {
				$("#appIdForLog").val("");
				$(".joblog-list-panel").empty();
				getJobLogListData(0, logSize);
			});
			
		}
	});
}


var divs = ['DEFAULT', 'webservice', 'http', 'SQL'];
// 添加click事件
function selType(param, title, id) {
	for (var i = 1; i <= divs.length; i++) {
		$("#divimg_" + divs[i - 1]).removeClass("divimg");
		$("#div_" + divs[i - 1]).attr("onmouseout", "mouseout('d" + i + "')");
		$("#d" + i).removeAttr("style");
		$("#d" + i).removeAttr("class");
	}
	$("#type").val(param);
	$("#typeName").val(title);
	$("#divimg_" + param).addClass("divimg");
	$("#div_" + param).removeAttr("onmouseout");
	$("#" + id).addClass("awsui-boxs");
	$("#" + id).attr("style", "background-color:#EEF1F0;height: 110px;width: 155px;margin:auto auto;");
}

function refreshCurrList(callback) {
	$(".job-list-panel").empty();
	getJobListData("", jobSize);
}


function searchJob() {
	$(".job-list-panel").empty();
	getJobListData("", jobSize);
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

function jobListResize() {
	if (vtype == 0) {
		//size
		var rWidth = $(".awsui-public-box-main").width() - $(".awsui-public-box-left").width()-1;
		$(".awsui-public-box-right").css("width", rWidth + "px");
	}
}

function add() {
	var buttons = [
		{
			text: '确定', cls: "blue", handler: function () {
				var appName = $("#appName").val();
				var type = $("#type").val();
				var typeName = $("#typeName").val();
				if (appName == '') {
					$.simpleAlert(applicationNameIsNotEmpty, "info", 2000);
					return;
				}
				var app = loadAppList();
				var flags = false;
				for (var i = 0; i < app.length; i++) {
					if (app[i].id == appName) {
						flags = true;
						break;
					}
				}
				if (!flags) {
					parent.$.simpleAlert(job_translate_inputApplicationName, "info", 2000);
					return
				}
				var t = false;
				for (var i = 0; i < divs.length; i++) {
					var c = $("#divimg_" + divs[i]).attr("class");
					if (typeof(c) != 'undefined') {
						t = true;
					}
				}
				if (!t) {
					$.simpleAlert(job_translate_choseJobType, "info", 2000);
					return;
				}
				$("#add-schedule-dlg").dialog("close");
				addSchedule('0', type, null, typeName);
			}
		},
		{
			text: '取消', handler: function () {
				$("#add-schedule-dlg").dialog("close")
			}
		}
	];
	$("#add-schedule-dlg").dialog({
		title: newTitle,
		height: 430,
		width: 800,
		buttons: buttons
	});
	searchAppName();
}

function addSchedule(schedule, jobType, obj, jobName, isLog) {
	var waitingPage = "../commons/wait.htm";
	$("#jobinfoiframe").attr("src", waitingPage);
	closeMenu();
	var parentSideBar = 1;
	var isNew = schedule == "0";
	var title = isNew ? newTitle + jobName : job_translate_jobEid + jobName;
	var sid = document.getElementsByName("sid")[0].value;
	var url = "./w?sid=" + sid + "&cmd=CONSOLE_I_JOB_SCHEDULE_OPEN&planId=" + schedule + "&jobType=" + jobType + "&appId=" + $("#appId").val() + "&parentSideBar=" + parentSideBar;
	if (isLog != undefined && isLog != null && isLog == "1") {
		url += "&isLog=" + isLog;
	}
	var docurl = "https://docs.awspaas.com/reference-guide/aws-paas-job-reference-guide/index.html";
	if (jobType == 'DEFAULT') {
		docurl = "https://docs.awspaas.com/reference-guide/aws-paas-job-reference-guide/scheduler_management/create_job.html";
	} else if (jobType == 'NativeCall') {
		docurl = "https://docs.awspaas.com/reference-guide/aws-paas-job-reference-guide/scheduler_management/create_native_call_job.html";
	} else if (jobType == 'SQL') {
		docurl = "https://docs.awspaas.com/reference-guide/aws-paas-job-reference-guide/scheduler_management/create_sql_job.html";
	} else if (jobType == 'webservice') {
		docurl = "https://docs.awspaas.com/reference-guide/aws-paas-job-reference-guide/scheduler_management/create_soap_job.html";
	} else if (jobType == 'http') {
		docurl = "https://docs.awspaas.com/reference-guide/aws-paas-job-reference-guide/scheduler_management/create_http_job.html";
	}
	
	var width = "70%";
	var options = {
		url: url,
		title: title,
		closeText: packUp,
		width: width,
		isMode: true,
		topZone: "show",
		duration: "slow",
		buttons: [{
			id: "sidebar-job-docurl",
			//text: "文档说明",
			text: '<i class="awsui-iconfont" style="font-size:18px;color:#333;margin-right: 0px;line-height: 47px;">&#58921;</i>',
			display: true,
			click: function () {
				window.open(docurl);
			}
		}
		],
		iframeId: "jobinfoiframe",
		closeCallback: function () {
			$("#jobinfoiframe").attr("src", waitingPage);
		}
	};
	if (parentSideBar == "1") {
		try {
			parent.$.openSidebar(options);
			//parent.$("#sidebar-job-docurl").html('<i class="awsui-iconfont" style="font-size:18px;color:#333;">&#58921;</i>');
			parent.$("#sidebar-job-docurl").find("i").attr("awsui-qtip", "文档说明");
			parent.$(".awsui-sidebar-operate").off("click").on("click", function () {
				parent.$("#jobinfoiframe").attr("src", waitingPage);
				defaultJobCloseCallback();
			});
		}catch (e) {
			//钉钉环境中父页面不是jQuery 版本
			$.openSidebar(options);
			$(".awsui-sidebar-operate").off("click").on("click", function () {
				$("#jobinfoiframe").attr("src", waitingPage);
				$.mask("close");
				var w = $(window).width();
				$(".awsui-sidebar").animate({
					'right':   '-'+w + 'px'
				}, 1000);
			});
		}
	}
	
	return false;
}

function defaultJobCloseCallback() {
	parent.$.mask("close");
	var w = $(window).width();
	parent.$(".awsui-sidebar").animate({
		'right': '-' + w + 'px'
	}, 1000);
}


// 关闭菜单
function closeMenu() {
	$("#add-contextmenu").menu("close");
}

function changeText(r) {
	if (awsui.ajax.ok(r)) {
		$(".jobAdd").text(saveUse);
	} else if (r.data.planId != null) {
		$(".jobAdd").prop("disabled", true).addClass("disable");
	}
}

function searchAppName() {
	//$('#appName').val('').trigger('change');
	var key = 'CC_CREATE_APPLIST';
	var width = $("#appContent").width();
	awsui.ajax.request({
		type: "POST",
		url: "./w?sid=" + frmMain.sid.value + "&cmd=CONSOLE_I_JOB_SCHEDULE_APPLIST&appName=" + key,
		data: '',
		dataType: "json",
		success: function (r) {
			var options = {
				placeholder: choseApplication,
				allowClear: true,
				data: r,
				width: width,
				templateResult: formatState,
				disabled:targetAppId!=""?true:false,
			};
			$("#appName").select2(options);
			$('#appName').on('select2:select', function (evt) {
				$("#appId").val(evt.params.data.id);
			});
			if (targetAppId) {
				$("#appName").val(targetAppId).trigger("change");
				$("#appId").val(targetAppId);
				//targetAppId = "";
			}
		}
	});
}

function mouseover(id) {
	$("#" + id).addClass("awsui-boxs");
	$("#" + id).attr("style", "background-color:#EEF1F0;height: 110px;width: 155px;margin:auto auto;");
}

function mouseout(id) {
	$("#" + id).removeAttr("class");
	$("#" + id).removeAttr("style");
}

// 绘制六边形背景图
function initCanvas() {
	for (var i = 1; i <= divs.length; i++) {
		var canvas = document.getElementById("myCanvas" + i);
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

function loadAppList() {
	var data = null;
	awsui.ajax.request({
		url: './w',
		type: 'post',
		async: false,
		data: {
			sid: frmMain.sid.value,
			cmd: 'CONSOLE_I_JOB_SCHEDULE_APPLIST',
			appName: ''
		},
		error: function (XMLHttpRequest, textStatus, errorThrown) {
			$.simpleAlert(job_translate_requestError, 'info', 2000, {model: true});
			return false;
		},
		success: function (datas, options) {
			data = datas;
		}
	});
	return eval("(" + data + ")");
}

function pause(schedule, isPause) {
	awsui.MessageBox.confirm(job_translate_reminder, job_translate_confirm + (isPause ? job_translate_run : job_translate_pause) + job_translate_task, function () {
		awsui.ajax.request({
			url: './jd',
			method: 'POST',
			data: {
				sid: frmMain.sid.value,
				cmd: 'CONSOLE_I_JOB_SCHEDULE_PAUSE',
				tasks: schedule,
				isPause: isPause
			},
			success: function (r) {
				refreshCurrList();
			}
		});
	});
}

function interrupt(schedule) {
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		data: {
			sid: frmMain.sid.value,
			cmd: 'CONSOLE_I_JOB_SCHEDULE_INTERRUPT',
			tasks: schedule
		},
		success: function (r) {
			refreshCurrList();
		}
	});
}

function schedule(schedule, isSchedule) {
	awsui.MessageBox.confirm(job_translate_reminder, job_translate_confirm_job_task, function () {
		awsui.ajax.request({
			url: './jd',
			method: 'POST',
			data: {
				sid: frmMain.sid.value,
				cmd: 'CONSOLE_I_JOB_SCHEDULE_SCHEDULE',
				tasks: schedule,
				isSchedule: isSchedule
			},
			success: function (r) {
				refreshCurrList();
			}
		});
	});
}



function btnRemoveHandle(name, id, isSystem) {
	if (isSystem) {
		$.simpleAlert(job_translate_lock_task+"：[" + name + "]"+job_translate_d_delete, "info", 2000);
		return;
	}
	awsui.MessageBox.confirm(job_translate_reminder, job_translate_confirm_delete, function () {
		awsui.ajax.request({
			url: './jd',
			method: 'POST',
			data: {
				sid: frmMain.sid.value,
				cmd: 'CONSOLE_I_JOB_SCHEDULE_REMOVE',
				tasks: id
			},
			success: function (r) {
				refreshCurrList();
			}
		});
	})
}

function delSchedule() {
	var schedules = getSelectList();
	var sys = getSysSelectList();
	if (schedules == "") {
		if (sys.length > 0) {
			$.simpleAlert(job_translate_lock_task+"：[" + sys + "]"+job_translate_d_delete, "info", 2000);
		} else {
			$.simpleAlert(job_translate_chose_delete_remark, "info", 2000);
		}
		return;
	}
	awsui.MessageBox.confirm(job_translate_reminder, (sys.length > 0 ? job_translate_lock_task+"：[" + sys + "]"+job_translate_d_delete+"，" : "") + job_translate_confirm_delete, function () {
		awsui.ajax.request({
			url: './jd',
			method: 'POST',
			data: {
				sid: frmMain.sid.value,
				cmd: 'CONSOLE_I_JOB_SCHEDULE_REMOVE',
				tasks: schedules
			},
			success: function (r) {
				refreshCurrList();
			}
		});
	})
}