//这里定义页面需要的参数
//包括opDlgWidth，opDlgHeight，commentMaxLength，buttonAlignRight
var commentsLibBtnFlag;
$(document).ready(function () {
	$(".taskDiv").each(function (i) {
		var commentFilesBtnObj = $(this).find("#commentFilesBtn").eq(0);
		commentFilesBtnObj.attr("id", "commentFilesBtn" + i);
		AWSFormComment.init($(this), i);
	});
	
	function resizeText() {
		//必填项有span包围
		$("textarea").each(function () {
			if ($(this).parent().is("td")) {
				$(this).width($(this).parent().width() - 10);
			} else {
				$(this).width($(this).parent().parent().width() - 10);
			}
		});
	}
	
	$(window).resize(function () {
		resizeText();
	});
	resizeText();
	$("#dataList").height($(window).height() - 52);
	if ($("button[name=commentsLibBtn]").length > 0) {
		$("button[name=commentsLibBtn]").each(function () {
			$(this).parent().parent().show();
			//tr显示
		});
		$("button[name=commentsLibBtn]").click(function (event) {
			commentsLibBtnFlag = $(this);
			var taskDiv = commentsLibBtnFlag.parents('div.taskDiv');
			getCommentsLib($(taskDiv).find('input[name*=taskInstId]').val(), 'commentsLibBatchCB');
		});
	}
});
var AWSFormComment = {
	init: function (obj, i) {
		var processInstId = obj.find("#processInstId").eq(0).val();
		var taskInstId = obj.find("#taskInstId").eq(0).val();
		var commentId = obj.find("#commentId").eq(0).val();
		//boId
		var isCommentCreateObj = obj.find("#isCommentCreate").eq(0);
		var commentFilesObj = obj.find("#commentFiles").eq(0);
		var commentFilesBtnObj = obj.find("#commentFilesBtn" + i).eq(0);
		var appId = obj.find("#appId").eq(0).val();
		var newGroupValue = {
			boItemName: "commentFiles",
			processInstId: processInstId,
			taskInstId: taskInstId,
			commentId: commentId,
			isCommentCreate: isCommentCreateObj.val(),
			files: commentFilesObj.val()
		};
		commentFilesBtnObj.upfile({
			sid: $("#sid").val(),
			appId: appId,
			groupValue: awsui.encode(newGroupValue),
			fileValue: "__AWSCommentFile__",
			sizeLimit: 25 * 1024 * 1024,
			repositoryName: "!form-comment-file-",
			fileDomId: "commentFiles",
			boId: commentId,
			isShowProgress: false,
			done: function (e, data) {
				awsui.ajax.get("./w", {
					sid: $("#sid").val(),
					appId: appId,
					boItemName: "commentFiles",
					boId: commentId,
					cnt: 0,
					processInstId: processInstId,
					taskInstId: taskInstId,
					repositoryName: "!form-comment-file-",
					cmd: "CLIENT_UI_FILE_SAVE"
				}, function (datas) {
					AWSFormOpinionList.getOpinionMsgFiles(datas, "DOM_AWS_OPINION_MSG_Files", false, true, obj, i);
					isCommentCreateObj.val(false);
					var fileValue = commentFilesObj.val();
					// 上传成功将上传后的名称赋值给真正这个字段的值
					$.each(data.files, function (index, file) {
						fileValue = fileValue + "@@@@" + file.name;
					});
					if (fileValue.startWith("@@@@")) {
						fileValue = fileValue.substring(4, fileValue.length);
					}
					commentFilesObj.val(fileValue);
				});
			}
		});
	}
};
var AWSFormOpinionList = {
	init: function () {
		AWSFormOpinionList.getOpinionListHtml();
	},
	//json数组结构：
	//No 编号
	//ActivityName 节点名称
	//UserName 用户信息
	//UserPositionName 用户信息
	//UserDepartmentName 用户信息
	//ActionName 动作名称
	//CreateDate 动作名称
	//Msg 留言信息
	//Files 留言的附件信息
	// Files详细结构：
	// -- fileName;
	// -- fileSize;
	// -- createDate;
	// -- createUser;
	//如果存在SubProcessTitle的key，说明有子流程的记录，使用SubProcessArray这个key获取
	getOpinionListHtml: function () {
		for (var i = 0; i < opinionList.length; i++) {
			var opinion = opinionList[i];
			var tbody = $('#AWS_OPINION_TABLE').children("tbody");
			tbody.append('<tr id="tr' + i + '"></tr>');
			tbody.find('#tr' + i).append('<td align="center">' + opinion.No + '</td>');
			tbody.find('#tr' + i).append('<td align="center">' + opinion.ActivityName + '</td>');
			var userInfo = opinion.UserName;
			userInfo = userInfo + "<br><font color=gray>" + opinion.UserDepartmentName;
			if (opinion.UserPositionName.length > 0) {
				userInfo = userInfo + "(" + opinion.UserPositionName + ")";
			}
			userInfo = userInfo + "</font>";
			tbody.find('#tr' + i).append('<td align="center">' + userInfo + '</td>');
			tbody.find('#tr' + i).append('<td align="center">' + opinion.CreateDate + '</td>');
			tbody.find('#tr' + i).append('<td align="center" >' + opinion.ActionName + '</td>');
			var domId = "DOM_AWS_OPINION_MSG_Files" + i;
			tbody.find('#tr' + i).append('<td>' + opinion.Msg + '<span id="' + domId + '"></span></td>');
			var fileHtml = "";
			if (opinion.Files) {
				this.getOpinionMsgFiles(opinion.Files, domId, false, false);
			}
		}
	},
	getOpinionMsgFiles: function (files, domId, showDetail, showDel, obj, i) {
		//datas, "DOM_AWS_OPINION_MSG_Files", true, true,obj
		if (obj == null) {
			return;
		}
		var tableId = domId + "Table";
		var tableIdObj = obj.find("#" + tableId).eq(0);
		//dom
		var fileTable;
		var colDate = "style='width:150px;min-width:150px;max-width:150px;'";
		var colOther = "style='width:100px;min-width:100px;max-width:100px;'";
		var fileTableColCfg = "<col align='left' style='width:auto;'/>";
		if (showDetail) {
			fileTableColCfg += "<col align='center' " + colOther + "/>";
			fileTableColCfg += "<col align='center' " + colOther + "/>";
			fileTableColCfg += "<col align='center' " + colDate + "/>";
		}
		if (showDel) {
			fileTableColCfg += "<col align='center' style='width:60px;min-width:60px;max-width:60px;'/>";
		}
		if (tableIdObj.length > 0) {
			fileTable = tableIdObj;
		} else {
			fileTable = $("<table id='" + tableId + "' class='table table-bordered table-striped'>" + fileTableColCfg + "</table>");
		}
		if (showDetail) {
			var fileTableThead = "<thead>";
			fileTableThead += '<tr>';
			fileTableThead += '<th>' + 文件名 + '</th>';
			fileTableThead += '<th>' + 大小 + '</th>';
			fileTableThead += '<th>' + 上传人 + '</th>';
			fileTableThead += '<th>' + 上传时间 + '</th>';
			if (showDel) {
				fileTableThead += '<th>' + 操作 + '</th>';
			}
			fileTableThead += '</tr>';
			fileTableThead += '</thead>';
		}
		if (files.length > 0) {
			if (obj.find("#" + tableId + " thead").length == 0) {
				fileTable.append($(fileTableThead));
			}
		}
		var fileTableTbody;
		if (obj.find("#" + tableId + " tbody").length == 0) {
			fileTableTbody = $("<tbody></tbody>");
			fileTable.append(fileTableTbody);
		} else {
			fileTableTbody = obj.find("#" + tableId + " tbody").eq(0);
		}
		obj.find("#" + domId).eq(0).append(fileTable);
		fileTableTbody.html("");
		if (typeof (files) == 'string') {
			files = awsui.decode(files);
		}
		for (j = 0; j < files.length; j++) {
			var file = files[j];
			var id = file.id;
			var title = "";
			if (showDetail == false) {
				title = file.fileSize + ',' + file.createUser + ',' + file.createDate;
			}
			fileTableTbody.append('<tr id="tr' + id + '" num = ' + i + '></tr>');
			fileTableTbody.find('#tr' + id).append('<td><a href="' + file.downloadUrl + '">' + file.fileName + '</a></td>');
			if (showDetail) {
				fileTableTbody.find('#tr' + id).append('<td align="center">' + file.fileSize + '</td>');
				fileTableTbody.find('#tr' + id).append('<td align="center">' + file.createUser + '</td>');
				fileTableTbody.find('#tr' + id).append('<td align="center">' + file.createDate + '</td>');
			}
			if (showDel) {
				fileTableTbody.find('#tr' + id).append('<td align="center">' + file.removeUrl + '</td>');
			}
		}
	},
	removeFile: function (uuId, appId, boId, boItemName, fileName) {
		awsui.MessageBox.confirm(提示, 确定要删除吗 + "<br/>" + 文件名 + ":" + fileName, function () {
			awsui.ajax.request({
				url: './jd',
				type: 'POST',
				alert: false,
				data: {
					sid: $("#sid").val(),
					cmd: "CLIENT_BPM_TASK_FILE_ROVEME",
					uuId: uuId,
					appId: appId,
					fileName: fileName,
					boId: boId,
					boItemName: boItemName
				},
				success: function (r) {
					if (r.result == 'ok') {
						$.simpleAlert(r.msg, r.result, 800);
					}
					var tr = $("#tr" + uuId);
					var num = tr.attr("num");
					var commentFilesObj = $(".taskDiv").eq(num).find("#commentFiles").eq(0);
					var newValue = commentFilesObj.val();
					var table = tr.parent().parent();
					if (table.find("tr").length > 2 || true) {//不显示详细信息
						tr.remove();
					} else {
						table.remove();
					}
					if (newValue == fileName) {
						newValue = "";
					} else if (newValue.endWith(fileName)) {
						newValue = newValue.replace("@@@@" + fileName, "");
					} else {
						newValue = newValue.replace(fileName + "@@@@", "");
					}
					commentFilesObj.val(newValue);
				}
			});
		});
		return false;
	}
};

/**
 * 获取审核菜单的信息
 * @param {Object} commentZoneId
 */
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
	//非保存，办理操作时，只处理审核意见，不处理审核菜单
	//但是，扩展的保存时，不处理审核意见
	//if (parent.AWSFormMainUtil.checkExtendBtn()) {
	//	return commentInfo;
	//}
	if ($("#isMobile").val() == true || $("#isMobile").val() == 'true') {
		// commentZoneId = "#icon-check-div";
		// msg = parent.$(commentZoneId + " textarea[name='msg']").val();
		// parent.$(commentZoneId + " input[name='commentOption"+i+"']").each(function(index, element) {
		// if ($(element).prop("checked") == true) {
		// commentOption = $(element).val();
		// isSelected = true;
		// isValidateForm = $(element).attr("isValidateForm") == "true" ? true : false;
		// }
		// });
		// commentId = parent.$("#commentId").val();
		// isCommentCreate = parent.$("#isCommentCreate").val();
	} else {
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
	}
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

var AWSTaskExec = {
	curTask: -1,
	size: -1,
	taskDivs: null,
	openBatchDialog: function () {
		this.curTask = -1;
		this.taskDivs = $(".taskDiv:not(.complete):not(.noSecurity)");
		this.size = this.taskDivs.length;
		this.execBatchTask();
	},
	execBatchTask: function (msg) {
		this.curTask++;
		if (this.curTask < this.size) {
			var obj = this.taskDivs.eq(this.curTask);
			var titleA = $.trim(obj.find(".titleDiv").text());
			var title = titleA.length < 44 ? titleA : titleA.substring(0, 40) + "...";
			$(".transactTitle span").html(正在办理 + " " + (this.curTask + 1) + "/" + this.size + " [<span style=\"color: #ff1919;\" title=\"" + titleA + "\">" + title + "</span>]");
			AWSFormMainUI.enableButton();
			if (msg != null && $("#transact_frame").contents().find("#performerContent").length > 0) {
				$.simpleAlert(msg == "" ? 办理成功 : msg, "ok", 1000);
			}
			this.showTransactDlg(obj.find("#processInstId").eq(0).val(), obj.find("#taskInstId").eq(0).val(), obj.find("#taskState").eq(0).val(), obj.find("select[name=roleMap]").val());
		} else {
			AWSFormMainUI.enableButton();
			$(".transactTitle").text(办理完成);
			$("#dialog_toolbar_action").dialog('close');
			$.simpleAlert(批量处理完成, "ok", 2000, {
				model: true,
				callback: function () {
					//返回
					parent.parent.WorkbenchContentEvent.contentEvent.returnTaskListPage();
				}
			});
		}
		this.completeTask();
	},
	showTransactDlg: function (processInstId, taskInstId, openState, selectRole) {
		selectRole = selectRole ? selectRole : "";
		var url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_BPM_TASK_TRANSACT&isBatch=true&processInstId=" + processInstId + "&taskInstId=" + taskInstId + "&openState=" + openState + "&selectRole=" + selectRole;
		if (this.curTask == 0) {
			openDialog(doTaskTitle, url);
		} else {
			$("#transact_frame").attr("src", url);
		}
		//$("#dialog_toolbar_action").hide();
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
		var commentObjs = obj.find("input[name='commentOption" + i + "']");
		var commentSize = commentObjs.length;
		var checked = false;
		commentObjs.each(function (index, element) {
			if ($(element).prop("checked") == true) {
				checked = true;
			}
		});
		if ($("#isMobile").val() == true || $("#isMobile").val() == 'true') {
			// var commentZoneId = "#icon-check-div";
			// var optionLength = parent.$(commentZoneId + " input[name='commentOption']").length;
			// parent.$(commentZoneId + " input[name='commentOption']").each(function(index, element) {
			// if ($(element).prop("checked") == true) {
			// commentOption = $(element).val();
			// checked = true;
			// }
			// });
			// commentId = parent.$("#commentId").val();
			// if (commentId != undefined) {
			// if(optionLength>0){
			// opinionOptionRequired = true;
			// commentChecked = checked;
			// }
			// msg = parent.$(commentZoneId + " textarea[name='msg']").val();
			// opinionFileRequired = false;//parent.$("#commentFilesBtn").parent().hasClass("required");
			// files = parent.$("#commentFiles").val();
			// return checkCommentFn(commentChecked, commentOption, opinionOptionRequired, msg, opinionFileRequired, files);
			// }
		} else {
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
					opinionOptionRequired = msgObj.parent().hasClass("required");
					msg = msgObj.val();
					opinionFileRequired = obj.find("#commentFilesBtn").eq(0).parent().hasClass("required");
					files = obj.find("#commentFiles").eq(0).val();
					return checkCommentFn(commentChecked, commentOption, opinionOptionRequired, msg, opinionFileRequired, files, i);
				}
			}
		}
		return true;
	},
	handleAjaxRequestResult: function (r) {
		if (r.result == "ok") {
//			if (isMobile == undefined || isMobile == 'false' || isMobile == '') {
			AWSTaskExec.alertMessageAndCloseWindow(r.data.processInstId, r.data.processInstId, r.msg, r.type);
//			} else {
//				var deviceType = parent.$("#deviceType").val();
//				parent.$.simpleAlert("close");
//				if (deviceType == 'weixin') {
//					parent.$.simpleAlert(r.msg, "ok");
//					setTimeout(function () {
//						window.location.href = './w?sid=' + $("#sid").val() + '&cmd=com.actionsoft.apps.workbench_mobile_list_page';
//					}, 2000);
//					return;
//				} else if (deviceType == 'mobileweb') {
//					parent.$.simpleAlert(r.msg, "ok");
//					setTimeout(function () {
//						window.location.href = './w?sid=' + $("#sid").val() + '&cmd=com.actionsoft.apps.workbench_mobile_list_page&displayNav=show';
//					}, 2000);
//					return;
//				} else {
//					parent.$.simpleAlert(r.msg, "ok");
//					setTimeout(function () {
//						document.location = "http://closeFormPage/";
//					}, 2000);
//					return;
//				}
//			}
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

function openTrack(processInstId) {
	var url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_BPM_FORM_TRACK_OPEN" + "&processInstId=" + processInstId;
	openWindow(url);
}

function openForm(processInstId, taskInstId) {
	var url = "./w?sid=" + $("#sid").val() + "&cmd=com.actionsoft.apps.workbench_openFormPage&processInstId=" + processInstId + "&taskInstId=" + taskInstId;
	openWindow(url);
}

function openWindow(url) {
//	var sw = window.screen.availWidth;
//	var sh = window.screen.availHeight;
//	var w = sw;
//	var h = sh;
//	var l = (sw - w) / 2;
//	var t = (sh - h) / 2;
	var param = 'left=0,top=0,width=' + (screen.availWidth - 25) + ',height=' + (screen.availHeight - 100) + ',location=no,menubar=no,toolbar=no,status=no,directories=no,scrollbars=yes,resizable=no';
	var win = window.open('../commons/wait.htm', "blankwin", param);
	win.location = encodeURI(url);
	win.focus();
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
			$("#transact_frame").attr("src", "../commons/wait.htm");
			$.mask("close");
			$("#window-mask").remove();
		}
	});
	$("#transact_frame").attr("src", url);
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

/**
 * 批量办理的审批意见库回调函数
 * @param msg 意见留言
 * @param menus 审核菜单
 */
function commentsLibBatchCB(msg, menus) {
	msg = unescape(msg);
	menus = unescape(menus);
	var taskDiv = commentsLibBtnFlag.parents('div.taskDiv');
	$(taskDiv).find("textarea[name=msg]").val(msg);
	if (menus.indexOf(',') != -1) {//多个审核菜单
		var menuFlag = false;
		var menuArr = menus.split(',');
		for (var i = 0; i < menuArr.length; i++) {
			if (menuFlag) {
				break;
			}
			if ($(taskDiv).find('input[name*=commentOption][value=' + menuArr[i] + ']').length > 0) {
				$(taskDiv).find('input[name*=commentOption][value=' + menuArr[i] + ']').check("option", "checked", true);
				menuFlag = true;
			}
		}
	} else {//单个审核菜单
		$(taskDiv).find('input[name*=commentOption][value=' + menus + ']').check("option", "checked", true);
	}
	$("#commentsLibDialog").dialog("close");
}

function synchroMsg(obj) {
	var parObj = $(obj).parents('table');
	if (parObj.length > 0) {
		var msg = $($(parObj[0]).find('textarea'))[0].value;
		$('#dataList textarea').val(msg);
	}
}

function openForm(processInstId, taskInstId, openState) {
	var trackWin;
	var url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_BPM_FORM_MAIN_PAGE_OPEN" + "&processInstId=" + processInstId + "&taskInstId=" + taskInstId + "&openState=" + openState;
	var newwin = taskInstId.replace(/-/g, "");//IE8下，减号有问题
	if ($.browser.isIE8) {
		var param = 'width=' + (screen.availWidth - 15) + ',height=' + (screen.availHeight - 60) + ',location=no,menubar=no,toolbar=no,status=no,directories=no,scrollbars=yes,resizable=yes';
		trackWin = window.open(url, newwin, param);
	} else {
		trackWin = window.open(url, newwin);
	}
}

var participants = null;

function sendForm() {
	var len = $(window.frames['transact_frame'].document.getElementById('frmMain')).find('#participantsAddress').length;
	if ($('#multypleTaskUser').prop("checked") && participants == null && len > 0) {//第一个任务办理时，存储目标办理者
		window.frames['transact_frame'].checkSelectCount(window.frames['transact_frame'].document.getElementById('frmMain'), false);
		var ifromObj = window.frames['transact_frame'].document.getElementById('frmMain');
		participants = ifromObj.participants.value;
		$("#taskUsers").val(participants);
	}
	window.frames['transact_frame'].send();
}
