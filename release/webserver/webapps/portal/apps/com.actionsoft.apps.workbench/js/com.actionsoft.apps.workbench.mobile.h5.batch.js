document.write('<script type="text/javascript" src="../commons/js/api/processFormAPI.js?v=' + aws_js_version + '12"></script>');//版本号再awsui.js中定义
if (window.navigator.userAgent.indexOf('DingTalk') > -1) {
	if (window.navigator.userAgent.indexOf('NebulaSDK') > -1) {
		//钉钉小程序：UCBS/2.13.2.100_191118145047 ChannelId(154) NebulaSDK/1.8.100112 Nebula AliApp(DingTalk/5.0.15) com.alibaba.android.rimet/12953641 Channel/700219 language/zh-CN
		document.write('<script src="https://appx/web-view.min.js"' + '>' + '<' + '/' + 'script>');
	} else {
		//钉钉微应用：AliApp(DingTalk/5.0.15) com.alibaba.android.rimet/12953641 Channel/700219 language/zh-CN UT4Aplus/0.2.25
		document.write('<script type="text/javascript" src="https://g.alicdn.com/dingding/dingtalk-jsapi/2.7.13/dingtalk.open.js"></script>');
	}
}
//飞书
if (navigator.userAgent.indexOf("Lark") > -1) {
	document.write('<script type="text/javascript" src="https://s0.pstatp.com/ee/lark/js_sdk/h5-js-sdk-1.4.5.js"></script>');
	$(function () {
		try {
			//隐藏右上角按钮
			window.h5sdk.ready(function () {
				window.h5sdk.biz.navigation.setRight({
					show: false
				});
			})
		} catch (e) {
		}
	})
}
mui.init({
	pullRefresh: {
		container: '#dataList',
		up: {
			contentrefresh: '正在加载...',
			callback: pullupRefresh
		}
	}
});
$(document).ready(function () {
	if (true) {
		$(".showBoForm").show();
	}
	var deviceType = $("#deviceType").val();
	if (deviceType == 'mobile' || window.dd || navigator.userAgent.indexOf("Lark") > -1) {
		$("#home-icon").hide();
	}
	//回到待办列表
	$("#home-icon").off('click').on('click', function () {
		var cmd = "com.actionsoft.apps.workbench_mobile_h5_list_page";
		window.location.href = "./w?sid=" + $("#sid").val() + "&cmd=" + cmd + "&listType=todo&displayNav=show";
	});
	//点击办理
	$("#batchComplete").on('click', function () {
		saveComment();
	});
	//关闭表单
	$(".close_form").on('click', function () {
		$("#open_form_div").hide();
		$("#open_form_div_frame").attr("src", "../commons/wait.htm");
	});
	if ($(".mui-table-view-chevron").find('.taskDiv').length <= 0) {
		$(".nodata").show();
	}
});

function saveComment() {
	$(".taskDiv").removeClass("error");
	var isError = false;
	$(".taskDiv").each(function (i) {
		if ($(this).hasClass("complete") || $(this).hasClass("noSecurity")) {
			return true;
		}
		if (!AWSTaskExec.checkCommentInfo($(this), i)) {
			isError = true;
			return false;
		}
	});
	if (isError) {
		return;
	}
	//获取数据
	var datas = new Array();
	$(".taskDiv").each(function (i) {
		if ($(this).hasClass("complete") || $(this).hasClass("noSecurity")) {
			return true;
		}
		datas.push(getCommentInfoBatch($(this), i));
	});
	if (datas.length == 0) {
		$.simpleAlert(对不起无可批量办理的任务, "info", 2000);
		return false;
	}
	//保存数据
	awsui.ajax.request({
		url: './jd',
		type: 'POST',
		dataType: 'json',
		alert: false,
		data: {
			sid: $("#sid").val(),
			cmd: 'com.actionsoft.apps.workbench_saveComment',
			commentInfos: JSON.stringify(datas),
		},
		success: function (r) {
			//执行窗口
			if (r.result == "ok") {
				AWSTaskExec.openBatchDialog();
			} else {
				$.simpleAlert(r.msg, "error", 2000);
			}
		}
	});
}

function getCommentInfoBatch(obj, i) {
	//commentZoneId = '#ActionsoftCommentZone';
	var commentInfo = {};
	var isSelected = false;
	var isValidateForm = true;
	var commentOption = "";
	var msg = "";
	var commentId = "";
	var isCommentCreate = true;
	var processInstId = "";
	var taskInstId = "";
	//表单内或者执行窗口
	msg = obj.find("textarea[name='msg']").val();
	obj.find("input[name='commentOption" + i + "']").each(function (index, element) {
		if ($(element).prop("checked") == true) {
			commentOption = $(element).val();
			isSelected = true;
			isValidateForm = $(element).attr("isValidateForm") == "true" ? true : false;
		}
	});
	commentId = obj.find("#commentId").val();
	isCommentCreate = obj.find("#isCommentCreate").val();
	processInstId = obj.find("#processInstId").val();
	taskInstId = obj.find("#taskInstId").val();
	commentInfo["msg"] = msg;
	commentInfo["isSelected"] = isSelected;
	commentInfo["isValidateForm"] = isValidateForm;
	commentInfo["commentOption"] = commentOption;
	commentInfo["commentId"] = commentId == undefined ? "" : commentId;
	commentInfo["isCommentCreate"] = isCommentCreate;
	commentInfo["processInstId"] = processInstId;
	commentInfo["taskInstId"] = taskInstId;
	return commentInfo;
}

var AWSFormMainUI = {
	//跳转前
	disableButton: function () {
		$(".dlg-close").hide();
		disableAll("dialog_toolbar_action");
	},
	//跳转后
	enableButton: function () {
		$(".dlg-close").show();
		enableAll("dialog_toolbar_action");
	}
};
var AWSTaskExec = {
	curTask: -1,
	size: -1,
	taskDivs: null,
	openBatchDialog: function () {
		this.curTask = -1;
		this.taskDivs = $(".taskDiv");
		this.size = this.taskDivs.length;
		this.execBatchTask();
	},
	execBatchTask: function (msg) {
		this.curTask++;
		if (this.curTask < this.size) {
			var obj = this.taskDivs.eq(this.curTask);
			var titleA = $.trim(obj.find(".batch_title").text());
			var title = titleA.length < 44 ? titleA : titleA.substring(0, 40) + "...";
			$(".batch_content span").html("正在办理" + " " + (this.curTask + 1) + "/" + this.size + " [<span style=\"color: #ff1919;\" title=\"" + titleA + "\">" + title + "</span>]");
			// AWSFormMainUI.enableButton();
			if (msg != null && $("#dialog_toolbar_extend_btn_action_page_frame_mobile").contents().find("#performerContent").length > 0) {
				$.simpleAlert(msg == "" ? "办理成功" : msg, "ok", 1000);
			}
			this.showTransactDlg(obj.find("#processInstId").eq(0).val(), obj.find("#taskInstId").eq(0).val(), obj.find("#taskState").eq(0).val(), obj.find("select[name=roleMap]").val());
		} else {
			$("#transact_div").show();
			$("#dialog_toolbar_action").dialog('close');
			$.simpleAlert("批量处理完成", "ok", 3000, { //53046 git批量办理，最后一节点办理结束，没有批量办理结束的提示 可能是延迟时间有点短
				model: true,
				callback: function () {
					var deviceType = $("#deviceType").val();
					var cookieVal = getCookie("h5_batch");
					if (cookieVal != "undefined" && cookieVal == "h5_batch") {
						//}if (deviceType == 'mobileweb'||deviceType == 'weixin') {//回到待办列表
						window.location.href = './w?sid=' + $("#sid").val() + '&cmd=com.actionsoft.apps.workbench_mobile_list_page&displayNav=show&listType=todo';
						return;
					} else {
						//DW-mobile浏览器
						try {
							awsWebview.backRefresh();
						} catch (e) {
						}
						try {
							awsWebview.closeCurrentWebview();
						} catch (e) {
						}
						// return;
					}
					AWSFormMainAPI.closeFormPage();
				}
			});
		}
		this.completeTask();
	},
	showTransactDlg: function (processInstId, taskInstId, openState, selectRole) {
		//展示选择人员对话框 将主页面遮罩
		$.mask();
		selectRole = selectRole ? selectRole : "";
		var url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_BPM_TASK_TRANSACT&isBatch=true&processInstId=" + processInstId + "&taskInstId=" + taskInstId + "&openState=" + openState + "&selectRole=" + selectRole;
		$(".transactTitle").show();
		$("#dialog_toolbar_extend_btn_action_page_frame_mobile").remove();
		var iframeHtml = "<iframe id=\"dialog_toolbar_extend_btn_action_page_frame_mobile\" name=\"dialog_toolbar_extend_btn_action_page_frame_mobile\" src=\""+url+"\" frameborder=\"0\" width=\"100%\" style=\"height: calc(100% - 35px);\"></iframe>";
		$("#transact_div").show();
		$("#transact_div").append(iframeHtml);
	},
	alertMessageAndCloseWindow: function (processInstId, taskInstId, msg, type) {
		msg = "";
		this.execBatchTask(msg);
	},
	alertMessageNotCloseWindow: function (processInstId, taskInstId, msg) {
		$.simpleAlert("close");
		//关掉“正在办理”的提示
		var errorMsg = "";
		var isBPMNErr = false;
		var isException = false;
		var isForbiddenException = false;
		//判断msg是否是一个对象
		if (typeof (msg) == "object") {
			if (msg.data && msg.data.BPMNErr === true) {
				isBPMNErr = true;
				errorMsg = msg.data.exceptionMsg;
			} else if (msg.data && msg.data.exceptionMsg != undefined) {
				isException = true;
				errorMsg = msg.data.exceptionMsg;
			} else if (msg.data && msg.data.AWSForbiddenException === true) {
				isForbiddenException = true;
				errorMsg = msg.data.exceptionMsg;
			}
		}
		if (isBPMNErr) {
			$("#dialog_toolbar_action").dialog("close");
			if (msg.data.alert) {
				awsui.MessageBox.alert(提示, errorMsg);
			}
			return;
		}
		if (isException) {
			$("#dialog_toolbar_action").dialog("close");
			$.simpleAlert(errorMsg, "error", {
				model: true
			});
			return;
		}
		//错误情况处理
		$.simpleAlert(msg, "error", {
			model: true
		});
	},
	completeTask: function () {
		if (this.curTask != 0) {
			var completeDiv = this.taskDivs.eq(this.curTask - 1);
			completeDiv.find("textarea").attr("readonly", "readonly");
			completeDiv.find("input:radio").check("disable");
			completeDiv.find("button").attr("disable", "disable");
			completeDiv.find("button").addClass("disable");
			completeDiv.addClass("complete");
			$(completeDiv).remove();
		}
	},
	alertMessage: function (processInstId, taskInstId, msg, type, callback) {
		$.simpleAlert("close");
		//关掉“正在办理”的提示
		AWSFormMainUI.enableButton();
		if (type == undefined) {
			type = "ok";
		}
		var delay = 2000;
		if (msg.length > 30) {
			delay = 3000;
		}
		//这里判断一下是否需要控制显示，使用$("#processDefId").val()可获取流程定义ID
		var processDefId = $("#processDefId").val();
		var isFind = false;
		if (window.notAlertProcessDefIdArray == undefined) {
			window.notAlertProcessDefIdArray = [];
		}
		for (var i = 0, j = window.notAlertProcessDefIdArray.length; i < j; i++) {
			var pdId = window.notAlertProcessDefIdArray[i];
			if (pdId != null && pdId == processDefId) {
				isFind = true;
				break;
			}
		}
		;
		if (isFind) {
			callback();
		} else {
			$.simpleAlert(msg, type, delay, {
				model: true,
				callback: callback
			});
		}
	},
	/**
	 * 校验审核菜单
	 */
	checkCommentInfo: function (obj, i) {
		var msgObj = obj.find("#msg").eq(0);
		var gotoCommentZone = function (isMsg) {
			try {
				var pos = obj.offset().top;
				$("html,body").animate({
					scrollTop: pos
				}, 1000);
				if (isMsg) {
					msgObj.focus();
				}
			} catch (e) {
			}
		};
		var commentChecked;
		var commentOption;
		var opinionOptionRequired;
		var msg;
		var opinionFileRequired;
		var files;
		var checkCommentFn = function (commentChecked, commentOption, opinionOptionRequired, msg, opinionFileRequired, files, i) {
			if ((commentChecked != undefined && commentChecked == false) || commentOption == "") {
				$.simpleAlert(请选择审核菜单, "info", {
					callback: gotoCommentZone
				});
				$(".taskDiv").eq(i).addClass("error");
				return false;
			}
			if (opinionOptionRequired == true && msg != undefined && msg.length == 0) {
				$.simpleAlert("[" + 意见留言 + "]" + 不允许为空, "info", {
					callback: gotoCommentZone
				});
				$(".taskDiv").eq(i).addClass("error");
				return false;
			}
			if (msg != undefined && msg.length > 0 && msg.length > parent.commentMaxLength) {
				$.simpleAlert(意见留言不允许超过 + parent.commentMaxLength + 字, "info", {
					callback: gotoCommentZone
				});
				$(".taskDiv").eq(i).addClass("error");
				return false;
			}
			if (opinionFileRequired == true && files != undefined && files.length == 0) {
				$.simpleAlert(请为审核意见上传附件, "info", {
					callback: gotoCommentZone
				});
				$(".taskDiv").eq(i).addClass("error");
				return false;
			}
			return true;
		};
		var commentObjs = obj.find("input[type='radio']");
		var commentSize = commentObjs.length;
		var checked = false;
		commentObjs.each(function (index, element) {
			if ($(element).prop("checked") == true) {
				checked = true;
			}
		});
		if (commentSize == 0) {//没有审核菜单
			opinionOptionRequired = msgObj.parent().hasClass("required");
			msg = msgObj.val();
			opinionFileRequired = obj.find("#commentFilesBtn").eq(0).parent().hasClass("required");
			files = obj.find("#commentFiles").eq(0).val();
			return checkCommentFn(null, null, opinionOptionRequired, msg, opinionFileRequired, files, i);
		} else {
			//表单内
			var commentIdStr = obj.find("#commentId").eq(0).val();
			if (commentIdStr != undefined) {
				commentChecked = checked;
				opinionOptionRequired = msgObj.parent().prev().hasClass("required");
				msg = msgObj.val();
				opinionFileRequired = obj.find("#commentFilesBtn").eq(0).parent().hasClass("required");
				files = obj.find("#commentFiles").eq(0).val();
				return checkCommentFn(commentChecked, commentOption, opinionOptionRequired, msg, opinionFileRequired, files, i);
			}
		}
		return true;
	},
	handleAjaxRequestResult: function (r) {
		if (r.result == "ok") {
//			if (isMobile == undefined || isMobile == 'false' || isMobile == '') {
			AWSTaskExec.alertMessageAndCloseWindow(r.data.processInstId, r.data.processInstId, r.msg, r.type);
		} else {
			// 错误情况处理
			$.simpleAlert("close");
			if (isMobile == undefined || isMobile == 'false' || isMobile == '') {
				AWSFormMainUI.enableButton();
				AWSTaskExec.alertMessageNotCloseWindow(r.data.processInstId, r.data.processInstId, r.msg);
			} else {
				$.simpleAlert(r.msg, r.result);
			}
		}
	}
};

function cancelExecute() {
	parent.$("#form_nav").show();
	parent.$("#dialog_toolbar_extend_btn_action_page_frame_mobile").attr("src", "");
	parent.$("#send_nav").hide();
	$(".transactTitle").hide();
	$("#transact_div").hide();
	$.mask("close");
	parent.$.mask("close");
	//parent.$("#dialog_toolbar_extend_btn_action_page_frame_mobile").height();
}

function openDialog(title, url, onCloseEvent, w, h) {
	var isMobile = $("#isMobile").val();
	if (w == undefined) {
		w = 900;
	}
	if ((w + 100) >= $(window).width()) {
		w = $(window).width() - 100;
	}
	if (h == undefined) {
		h = 600;
	}
	if ((h + 150) >= $(window).height()) {
		h = $(window).height() - 150;
	}
	$("#transact_div").css({
		height: h - 82
	});
	if (isMobile == 'true') {
		w = $(window).width();
		h = 300;
	}
	$("#dialog_toolbar_action").height(h);
	$("#dialog_toolbar_action").dialog({
		title: title,
		width: w,
		height: h,
		model: true,
		onClose: function () {
			if (typeof (onCloseEvent) == "function") {
				onCloseEvent();
			}
			$("#dialog_toolbar_extend_btn_action_page_frame_mobile").attr("src", "../commons/wait.htm");
			$.mask("close");
			$("#window-mask").remove();
		}
	});
	$("#dialog_toolbar_extend_btn_action_page_frame_mobile").attr("src", url);
}

//同步审批意见`
function synchroMsg(obj) {
	var parObj = $(obj).parents('.taskDiv');
	if (parObj.length > 0) {
		var msg = $($(parObj[0]).find('textarea'))[0].value;
		$('.batch-content textarea').val(msg);
	}
}

//查看表单
function showBoForm(obj) {
	var processInstId = $(obj).attr("processInstId");
	var taskInstId = $(obj).attr("taskInstId");
	var openState = $(obj).attr("openState");
	var url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_BPM_FORM_MAIN_PAGE_OPEN" + "&processInstId=" + processInstId + "&taskInstId=" + taskInstId + "&openState=" + openState;
	//$("#open_form_div").show();
	//$("#open_form_div_frame").attr("src", url);
	//TODO
	window.webkit.messageHandlers.openWebview.postMessage([url, true]);
	//awsWebview.openWebview(url,true);
}

/**
 * 上拉加载具体业务实现
 */
function pullupRefresh() {
	searchTaskList($("#search-title").val(), 'up');
}

function searchTaskList(title, up) {
	$(".nodata").hide();
	if (up == undefined) {
		count = 0;
	}
	$.ajax({
		type: "post", //使用get方法访问后台
		dataType: "json", //返回json格式的数据
		url: "../r/jd", //要访问的后台地址
		data: "cmd=com.actionsoft.apps.workbench_mobile_h5_listdata&sid=" + $("#sid").val() + "&title=" + title + "&start=" + count + "&listType=" + $("#listType").val() + "&PCmenuID=" + PCmenuID, //要发送的数据
		//complete :function(){$("#load").hide();},//AJAX请求完成时隐藏loading提示
		success: function (msg) {//msg为返回的数据，在这里做数据绑定
			if (up) {
				count = count + 10;
				mui('#dataList').pullRefresh().endPullupToRefresh((msg.data.isEnd));
				//参数为true代表没有更多数据了。
				$(".mui-table-view").append(msg.data.taskListHtml);
			} else {
				count = 10;
				mui('#dataList').pullRefresh().endPullupToRefresh(false);
				if (msg.data.taskListHtml == '') {
					//$(".mui-table-view").html("<div class='mui-pull-caption mui-pull-caption-nomore' style='height:40px;line-height:40px;text-align:center;width:100%;' >没有更多数据了</div>");
					$(".nodata").show();
				} else {
					$(".mui-table-view").html(msg.data.taskListHtml);
				}
			}
			$(".task-head-photo").each(function (i, v) {
				$(v).off('tap').on('tap', function () {
					var taskInstId = $(this).attr("taskInstId");
					chooseDeleteTask(taskInstId);
				});
			});
			$(".mui-media-body").each(function (i, v) {
				$(v).off('tap').on('tap', function () {
					openMobileTask($(this).attr("url"), $(this).attr("processInstId"));
				});
			});
		}
	});
}

function openMobileTask(url, processInstId) {
	if (url != "") {
		setCookie("mobile-weixin-list-mobile", $("#listType").val());
		window.location.href = url;
	} else {
		openTrackTask(processInstId);
	}
}

function openTrackTask(processInstId) {
	$.ajax({
		type: "post", //使用get方法访问后台
		dataType: "json", //返回json格式的数据
		url: "../r/jd", //要访问的后台地址
		data: "cmd=CLIENT_BPM_WORKLIST_TASK_GET_TASKINSTID&sid=" + $("#sid").val() + "&processInstId=" + processInstId, //要发送的数据
		//complete :function(){$("#load").hide();},//AJAX请求完成时隐藏loading提示
		success: function (msg) {//msg为返回的数据，在这里做数据绑定
			var taskInstId = msg.data.taskInstId;
			if (taskInstId != "") {
				var url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_BPM_FORM_MAIN_PAGE_OPEN" + "&processInstId=" + processInstId + "&taskInstId=" + taskInstId + "&openState=" + 2;
				openMobileTask(url, "");
			} else {
				$.simpleAlert("任务实例不存在");
			}
		}
	});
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

/**
 * 获取Cookie
 * @param {Object} cookieName
 */
function getCookie(cookieName) {
	if (document.cookie != '') {
		var cookieNames = document.cookie.split(';');
		for (i = 0; i < cookieNames.length; i++) {
			if (cookieNames[i].indexOf(cookieName) > -1) {
				return unescape(cookieNames[i].split('=')[1]);
			}
		}
	}
}