$(document).ready(function() {
	// if (!window.jsonIds) {
	// //任务轨迹跟踪图时
	// setTimeout(function() {
	// if (stepIds != undefined && stepIds != '') {
	// var steps = stepIds.split(",");
	// for (var i = 0; i < steps.length; i++) {
	// var stepId = $.trim(steps[i]);
	// if (window.frames["AWS_PROCESS_TRACK"].$("#" + stepId).length > 0) {
	// window.frames["AWS_PROCESS_TRACK"].$("#" + stepId).css("z-index", 2);
	// }
	// }
	// }
	// }, 1000);
	// }
	// $("#title").css("width",$(window).width()-220);
	$("#menu").on("click", function() {
		$("#popbox").popbox({
			target : this,
			width : 380,
			height : 144
		});
		var frame = $("#AWS_PROCESS_TRACK").get(0);
		$(frame.contentWindow).off("click.tra").on("click.tra", function() {
			$("#popbox").popbox("close");
		});
	});
	try {
		if ($("#FormReturnZone").is(":visible")) {
			$(".headtitle").css("margin-left", "108px");
		}
		parent.parent.$("#taskReturnButton").css("top", "7.5px");
		if (parent.parent.$("#taskReturnButton").is(":visible")) {
			$(".headtitle").css("margin-left", "108px");
		}
	} catch(e) {
	}
});

//打开流程明细信息对话框
function openProcessTrackDetail(activityDefId, type, estimate) {
	try {
		if (type.indexOf("userTask") == -1 && type.indexOf("callActivityCallingProcess") == -1) {
			return;
		}
		var w = $(window).width() - 100;
		var h = $(window).height() - 150;
		var url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_BPM_FORM_TRACK_DEFAULT_DETAIL_OPEN&processInstId=" + $("#processInstId").val() + "&activityDefId=" + activityDefId + "&type=" + type ;
		var title = "详细信息";
		if(estimate){
			url += "&estimate="+estimate;
			title = "预计信息";
		}
		openSideTask(url, title, "720", true, "fast");
	} catch(e) {
	}
}

function openForm(form, instancId, workflowStepId, taskId) {
	if (taskId == null) {
		taskId = 0;
	}
	var sessionId = jQuery("#sid").val();
	//window打开时，要计算窗口的大小，适应屏幕大小，居中显示
	var newWin = getNewTarget();
	
	//计算弹出框的位置
	var iHeight = 580;
	var iWidth = 750;
	var iTop = (window.screen.availHeight - 30 - iHeight) / 2;
	//获得窗口的垂直位置;
	var iLeft = (window.screen.availWidth - 10 - iWidth) / 2;
	//获得窗口的水平位置;
	//需要调整url
	//./w?sid=7ab5b717-bde8-44a8-835d-d4edd94985f7&cmd=CLIENT_BPM_FORM_MAIN_PAGE_OPEN&processInstId=32a999aa-e7bd-47d2-91f0-76782c73f9a0&openState=2&taskInstId=9d5e97a8-99d9-4a2d-bc02-d11a48174365&lang=cn
	window.open("./w?sid=" + sessionId + "&cmd=CLIENT_BPM_FORM_TRACK_STEP_OPEN&processInstId=" + instancId + "&taskInstId=" + taskId, newWin, "height=" + iHeight + ", width=" + iWidth + ", top=" + iTop + ", left=" + iLeft + ",location=no,menubar=no,toolbar=no,status=no,directories=no,scrollbars=yes,resizable=yes");
	return false;
}

function openFormSide(form, instancId, workflowStepId, taskId) {
	if (taskId == null) {
		taskId = 0;
	}
	var sessionId = jQuery("#sid").val();
	var opt = {};
	$.AWSOpen("./w?sid=" + sessionId + "&cmd=CLIENT_BPM_FORM_TRACK_STEP_OPEN&processInstId=" + instancId + "&taskInstId=" + taskId, opt);
}

function getNewTarget() {
	var viewdate = new Date();
	var newWin = viewdate.getTime();
	return "iWork_" + newWin;
}

//跟踪流程处理过程
function openTrack(processInstId, ext) {
	var newwin = "TrackProcessInstance" + processInstId.replace(/\-/g,"");
	//需要调整url
	//var url = './w?sid=' + jQuery("#sid").val() + '&cmd=WorkFlow_Monitor_Track_List&id=' + processInstId;
	var url = './w?sid=' + jQuery("#sid").val() + '&cmd=CLIENT_BPM_FORM_TRACK_OPEN&processInstId=' + processInstId;
	if (ext != null) {
		url = ext.remoteTrackUrl;
	}
	if($.browser.isIE8){
		url+="&supportCanvas=false";
	}
	var w = screen.availWidth;
	var h = screen.availHeight;
	//window打开时，要计算窗口的大小，适应屏幕大小，居中显示
	var opt = {};
	$.AWSOpen(url, opt);
	// var mywin = window.open(url, newwin, 'location=no,menubar=no,toolbar=no,status=no,directories=no,scrollbars=yes,resizable=yes,left=0,top=0,width=' + w-102 + ',height=' + h-102 + '');
	// mywin.moveTo(0, 0);
	// mywin.resizeTo(w, h);
}

/**
 * 打开侧边栏并显示URL指定的内容
 * @param {String} url 需要打开的URL
 * @param {String} title 标题
 * @param {Object} sideWidth 侧边栏宽度，支持百分比和数值
 * @param {Boolean} isMode 是否遮罩
 * @param {Object} duration 侧边栏展开速度，默认值: slow， 三种预定速度的字符串(slow, normal, 或 fast)或表示动画时长的毫秒数值(如：1000)
 * @param {Function} complete 在动画完成时执行的函数，如果该函数未定义，则会使用默认的函数用来展示URL
 * @param {Function} closeCallback 侧边栏收起时的回调函数
 */
function openSideTask(url, title, sideWidth, isMode, duration, complete, closeCallback) {
	if (duration == undefined) {
		duration = "slow";
	}
	var closeCallback = function() {
		try {
			var onOffbtn = top.window.$(".awsui-upd-operate");
			if (onOffbtn.parent().css('right') == '0px') {
				onOffbtn.click();
			}
		} catch(e) {
		}
	}
	var defaultComplete = function() {
		var sideFrameWindow = document.getElementById('side_task_m_page_frame').contentWindow;
		sideFrameWindow.location = url;
	};
	if (complete == undefined) {
		complete = defaultComplete;
	} else if ( typeof (complete) == "function") {
		var comp = complete;
		complete = function() {
			defaultComplete();
			comp();
		};
	} else {
		complete = defaultComplete;
	}
	
	var op = $("#side_task_m_page").find(".aws-task-side-operate");
	//操作按钮
	var opW = op.width();
	//操作按钮的宽度
	var w = $(window).width();
	//父级窗口的宽度
	
	//	$("#side_task_m_page").find(".aws-task-side-top").css({"background":window.formRuntimeParam.awsFormSideTopBGColor});
	//	$("#side_task_m_page").find(".aws-task-side-operate").css({"background":window.formRuntimeParam.awsFormSideTopBGColor});
	
	if (sideWidth.indexOf("%") > -1) {
		var str = sideWidth.substring(0, sideWidth.length - 1);
		sideWidth = w * parseFloat(parseInt(str) / 100);
	}
	if (sideWidth >= (w - opW) || sideWidth == "100%") {
		sideWidth = w;
		op.css("left", "0");
	}
	
	var defaultCloseCallback = function() {
		if (isMode) {
			$("#window-mask").off("click.close");
			$.mask("close");
		}
		$("#side_task_m_page").animate({
			width : "0px"
		}, duration, function() {
			$("#side_task_m_page").hide();
			var sideFrameWindow = document.getElementById('side_task_m_page_frame').contentWindow;
			sideFrameWindow.location = "../commons/wait.htm";
		});
	};
	
	if (closeCallback == undefined) {
		closeCallback = defaultCloseCallback;
	} else if ( typeof (closeCallback) == "function") {
		var tmp = closeCallback;
		closeCallback = function() {
			tmp();
			defaultCloseCallback();
		};
	} else {
		closeCallback = defaultCloseCallback;
	}
	
	op.off("click").on("click", closeCallback);
	if (isMode) {
		$.mask();
		$("#window-mask").css("z-index", 2);
		$("#window-mask").off("click.close").on("click.close", function() {
			closeCallback();
		});
	}
	$(".aws-task-side-title").text(title);
	setTimeout(function() {
		$("#side_task_m_page").show();
		$("#side_task_m_page").animate({
			width : sideWidth
		}, duration, complete);
	}, 100);
}
