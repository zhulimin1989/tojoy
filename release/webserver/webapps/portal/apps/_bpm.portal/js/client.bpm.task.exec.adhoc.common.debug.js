/*!
 * =====================================================
 * AWS表单委托，传阅，沟通，特事特办运行库文件
 * v1.0 (http://www.actionsoft.com.cn)
 * 发布后文件名：client.bpm.task.exec.adhoc.common.js
 * =====================================================
 */
var commentSettingInheritParentPage = (parent.formRuntimeParam == undefined || parent.formRuntimeParam.commentSettingInheritParent == undefined) ? true : parent.formRuntimeParam.commentSettingInheritParent;//默认继承父页面的审核菜单的配置
var width;
var height;
var sign;
var team;
var addressWidth;
$(document).ready(function () {
	var isMobile = $("#isMobile").val() == "true";
	width = $(window).width();
	height = $(window).height();
	// $("#contentDiv").height(height - ($(".awsui-toolbar").length > 0 ? $(".awsui-toolbar").outerHeight() : 37));
	sign = "<span class='required'><input type='text' id='sign' name='participant' class ='awsui-input'></span>";
	team = "<span class='required'><input type='text' id='team' name='participant' class ='awsui-input'></span>";
	$("input[name='activeType']").on("ifChecked", changeActiveType);
	if (!isMobile) {
		changeActiveType();
	} else {
		initMobileChangeType();
		//var val = $(".sliders .slider").eq(0).attr("value");
		//scrollRadio.setValue(val);
		var condition = $("#condition").val();
		if (!condition) {
			condition = "";
		}
		doChangeActiveType($(".mui-control-item.mui-active").attr("value"), condition.trim());
		// 防止iOS上弹出软键盘，再关闭软键盘后，按钮焦点不准确的问题
		try {
			$("textarea[name='msg']").off("blur").on("blur", function () {
				parent.$('html,body').scrollTop(0);
			});
		} catch (e) {
		}
	}
	AWSFormComment.init("commentFiles");
	parent.$("#BTN_Default_Action").text(发送);
	parent.$("#BTN_Default_Action").attr("onclick", "dialog_toolbar_action_page_frame_send();return false;");
	// 取消事件，删除全部相关附件
	parent.$("#BTN_Default_Close").removeAttr("onclick");
	parent.$("#BTN_Default_Close").off("click").on("click", function () {
		parent.$('#dialog_toolbar_action').dialog('close');
		if ($("#performerContent").length > 0) {//特事特办才删除附件
			awsui.ajax.get("./jd", {
				sid: frmMain.sid.value,
				boId: $("#commentId").val(),
				taskInstId: frmMain.taskInstId.value,
				cmd: "CLIENT_BPM_TASK_CC_CANCEL",
				success: function () {
				}
			});
		}
	});
	if (commentSettingInheritParentPage  && document.title != "传阅") {
		var item;
		var requiredFn = function (item) {
			var span = $("<span class='required'></span>");
			if (!item.parent().is("span")) {
				item.after(span);
				span.append(item);
			}
		};
		if (parent.$("#opinionOptionRequired").val() == "true") {
			item = $("#msg");
			if(isMobile){
				var span = $("<span class='requiredMobile'></span>");
				item.after(span);
				span.append(item);
			}else {
				requiredFn(item);
			}
		}
		if (parent.$("#opinionFileRequired").val() == "true") {
			item = $("#commentFiles");
			requiredFn(item);
		}
		if (parent.$("#opinionFile").is(":hidden") || (window.isShowOpFile && isShowOpFile == "none")) {
			$(".adhocFiles").hide();
			$("#delegateFiles").hide();
		}
	}
	//搜索
	$("#condition").keydown(function (e) {
		if (event.keyCode == 13) {
			click();
		}
	});
});

function click() {
	var condition = $("#condition").val().trim();
	//searcher(1, condition, consoleType);
	var activeType = $('input[name="activeType"]:checked').val();
	if (activeType == 0) {
		if (condition == "") {
			treeJsonAjax("read", condition);
		} else {
			searchTreeJsonAjax("read", condition);
		}
	} else if (activeType == 1) {
		if (condition == "") {
			treeJsonAjax("Dept", condition);
		} else {
			searchTreeJsonAjax("Dept", condition);
		}
	}
}

function IEOrEdgeScroll($obj) {
	var agent = navigator.userAgent.toLowerCase();
	//window.event? window.event.returnValue = false : evt.preventDefault();
	if (agent.indexOf("msie 8") > -1 || agent.indexOf("msie 9") > -1) {
		$obj.on("mousewheel.ak DOMMouseScroll.ak", function (e) {
			if (e.deltaY > 0) {
				this.scrollTop -= 18;
				window.event.returnValue = false;
				return false;
			}
			if (e.deltaY < 0) {
				this.scrollTop += 18;
				window.event.returnValue = false;
				return false;
			}
		});
		$("body").off("mousewheel.ak DOMMouseScroll.ak").on("mousewheel.ak DOMMouseScroll.ak", function (e) {
			return false;
		});
	} else if (agent.indexOf("edge") > -1 || !!window.ActiveXObject || "ActiveXObject" in window) {
		var height = $obj.outerHeight();
		$obj.on("mousewheel.ak DOMMouseScroll.ak", function (e) {
			window.isTopToIf = true;
			if (this.scrollTop == 0 && e.deltaY > 0) {
				window.isTopToIf = false;
				return false;
			}
			if (this.scrollTop == this.scrollHeight - height && e.deltaY < 0) {
				window.isTopToIf = false;
				return false;
			}
		});
		$("body").off("mousewheel.ak DOMMouseScroll.ak").on("mousewheel.ak DOMMouseScroll.ak", function (e) {
			if (!window.isTopToIf) {
				return false;
			}
			window.isTopToIf = false;
		});
	}
}

// 传阅 发送执行
function createCCTask(form, mycmd) {
	if (form.participant.value == '') {
		$.simpleAlert(请输入接收人地址, "info", 2000);
		enableSendBut(isMobile)
		return false;
	}
	var title = form.title.value != undefined ? form.title.value : $("span[name='title']").text();
	if ($.trim(title) == '') {
		$.simpleAlert(请输入标题, "info", 2000);
		enableSendBut(isMobile)
		return false;
	}
	var ccFlag;//内部传阅状态
	if ($("#ccchk").prop("checked")) {
		ccFlag = true;
	} else {
		ccFlag = false;
	}
	var mailFlag;//邮件通知状态
	if ($("#mailchk").prop("checked")) {
		mailFlag = true;
	} else {
		mailFlag = false;
	}
	if (ccFlag == "0" && mailFlag == "0") {
		$.simpleAlert(请选择一种传阅方式, "info", 2000);
		enableSendBut(isMobile)
		return false;
	}
	var transfer = {};
	var participant = $("input[name=participant][display!=none]").val();
	var processInstId = form.processInstId.value;
	showTransferDlg(participant,processInstId,"CLIENT_BPM_TASK_TRANSFER_USER_DATA",sendCCHandler);
	function sendCCHandler(transferUserArray){
		if (typeof (transferUserArray) != "undefined" && transferUserArray.length > 0) {
			var participants = participant.split(" ");
			for (var i = 0; i < participants.length; i++) {
				var ccParticipant = participants[i];
				if (participants[i].indexOf("<") > -1) {
					ccParticipant = participants[i].substring(0,participants[i].indexOf("<"))
				}
				$.each(transferUserArray, function (index, transferUser) {
					if (transferUser.firstUserId == ccParticipant) {
						transfer[transferUser.transferUserId] = transferUser.firstUserId;
						participants[i] = transferUser.transferUserId;
					}
				})
			}
			participant = participants.join(" ");
		}
		var commentInfo = {"msg":""};
        commentInfo.msg = $("#msg").val();
		awsui.ajax.request({
			type: "POST",
			url: "./jd?sid=" + $('#sid').val() + "&cmd=" + mycmd,
			data: "processInstId=" + form.processInstId.value + "&taskInstId=" + form.taskInstId.value + "&participant=" + encodeURIComponent(participant) + "&title=" + encodeURIComponent($.trim(title)) + "&commentInfo=" + encodeURIComponent(JSON.stringify(commentInfo)) + "&ccFlag=" + ccFlag + "&mailFlag=" + mailFlag+"&transfer="+encodeURIComponent(awsui.encode(transfer)),
			dataType: "json",
			loadingText: 正在处理,
			alert: false,
			beforeSend: function () {
				parent.AWSFormMainUI.disableButton();
			},
			success: function (r) {
				if (r.result == "ok") {
					parent.AWSTaskExec.alertMessage(r.data.processInstId, r.data.taskInstId, r.msg, undefined, function () {
						try {
							parent.$("#aws-form-container").show();
							parent.$("#MD_Div").remove();
						} catch (e) {
						}
					});
				} else {
					// 错误情况处理
					parent.AWSFormMainUI.enableButton();
					enableSendBut(isMobile);
					parent.AWSFormUI.showErrorMsg(r);
					//$.simpleAlert(r.msg, r.result);
				}
			}
		});
	}
	return false;
}

//补签发送执行
function createReissueTask(form, mycmd) {
	var userExtMsg = "";
	var userExtActionName = "";
	//表单外部定义js文件，方法名规定为
	/*function setCommentInfo() {
        return {
            actionName: "",
            msg: ""
        }
    }*/
	if (isExitsFunction(parent.setCommentInfo)) {
		var msgJson = parent.setCommentInfo();
		if (msgJson != "" && typeof (msgJson) != undefined) {
			if (typeof (msgJson.msg) != undefined) {
				userExtMsg = msgJson.msg;
			}
			if (typeof (msgJson.actionName) != undefined) {
				userExtActionName = msgJson.actionName;
			}
		}
	}
	if (form.participant.value == '') {
		$.simpleAlert(请输入接收人地址, "info", 2000);
		enableSendBut(isMobile)
		return false;
	}
	function isRequired(id) {
		var p1match = $("#" + id).parent();
		if (p1match.hasClass("required") || p1match.hasClass("requiredMobile")) {
			return true;
		}
		return p1match.parent().hasClass("requiredMobile");
	}

	if (form.msg.value.trim().length == 0 && isRequired("msg")) {
		$.simpleAlert(留言不允许为空, "info", 2000);
		enableSendBut(isMobile);
		return false;

	}
	if (form.msg.value.trim().length > parent.formRuntimeParam.commentMaxLength) {
		$.simpleAlert(留言不允许超过 + parent.formRuntimeParam.commentMaxLength + 个字符, "info", 2000);
		enableSendBut(isMobile);
		return false;
	}
	if (isRequired("commentFiles")) {
		var noFile = false;
		if (isMobile) {
			if ($("#DOM_AWS_OPINION_MSG_FilesTable").length == 0 || $("#DOM_AWS_OPINION_MSG_FilesTable").find(".comment_file_item").length == 0) {
				noFile = true;
			}
		} else {
			if ($("#AWS_OPINION_MSG_Files,#DOM_AWS_OPINION_MSG_FilesTable").length == 0 || $("#AWS_OPINION_MSG_Files,#DOM_AWS_OPINION_MSG_FilesTable").find(".comment_file_item").length == 0) {
				noFile = true;
			}
		}
		if (noFile) {
			$.simpleAlert(请为留言上传附件, "info", 2000);
			enableSendBut(isMobile);
			return false;
		}
	}
	var commentInfo = {};
	var transfer = {};
	var msg = form.msg.value.trim().replace(/\%/g, "%25");
	if (form.msg.value.trim().length == 0) {
		msg = userExtMsg;
	}
	var actionName = $("#actionName").val();
	if (actionName != "" && typeof (actionName) != "undefined") {
		userExtActionName = actionName;
	}
	commentInfo["msg"] = msg;
	commentInfo["commentId"] = form.commentId.value;
	commentInfo["isCommentCreate"] = form.isCreate.value;
	commentInfo["hasFiles"] = $("#DOM_AWS_OPINION_MSG_FilesTable .comment_file_item").length > 0;
	commentInfo["actionName"] = userExtActionName;
	var participant = $("input[name=participant][display!=none]").val();
	var processInstId = form.processInstId.value;
	showTransferDlg(participant, processInstId, "CLIENT_BPM_TASK_TRANSFER_USER_DATA", sendReissueHandler);
	function sendReissueHandler(transferUserArray){
		if(typeof(transferUserArray) != "undefined" && transferUserArray.length > 0){
			var participants = participant.split(" ");
			for(var i=0;i<participants.length;i++){
				$.each(transferUserArray, function(index,transferUser){
					if(transferUser.firstUserId == participants[i]){
						transfer[transferUser.transferUserId] = transferUser.firstUserId;
						participants[i] = transferUser.transferUserId;
					}
				})
			}
			participant = participants.join(" ");
		}
		awsui.ajax.request({
			type: "POST",
			url: "./jd?sid=" + $('#sid').val() + "&cmd=" + mycmd,
			data: "processInstId=" + form.processInstId.value + "&taskInstId=" + form.taskInstId.value + "&participant=" + encodeURIComponent(participant) + "&commentInfo=" + awsui.encode(commentInfo)+"&transfer="+encodeURIComponent(awsui.encode(transfer)),
			dataType: "json",
			loadingText: 正在处理,
			alert: false,
			beforeSend: function () {
				parent.AWSFormMainUI.disableButton();
			},
			success: function (r) {
				if (r.result == "ok") {
					parent.AWSTaskExec.alertMessageAndCloseWindow(r.data.processInstId, r.data.taskInstId, r.msg);
				} else {
					// 错误情况处理
					parent.AWSFormMainUI.enableButton();
					enableSendBut(isMobile)
					parent.AWSFormUI.showErrorMsg(r);
				}
			}
		});
	}
	return false;
}

function isExitsFunction(funcName) {
	try {
		if (typeof(eval(funcName)) == "function") {
			return true;
		}
	} catch (e) {
	}
	return false;
}

function delegateTaskEnable() {
	if ($("#isMobile").val() == 'true') {
		enableSendBut(true);
	} else {
		parent.enableAll();
	}
}

function enableSendBut(isMobile) {
	if (isMobile) {
		parent.$('[name=MD-Toolbar]').find('button').removeAttr('disabled');
	}
}

// 执行委托动作
function createDelegateTask(form, mycmd) {
	if (form.participant.value.trim() == '') {
		$.simpleAlert(委办人不允许为空, "info", 2000);
		delegateTaskEnable();
		return false;
	}
	if (form.opinion.value.trim() == '') {
		$.simpleAlert(委托原因不允许为空, "info", 2000);
		delegateTaskEnable();
		return false;
	}
	if (form.opinion.value.trim().length > parent.formRuntimeParam.commentMaxLength) {
		$.simpleAlert(委托原因不允许超过 + parent.formRuntimeParam.commentMaxLength + 个字符, "info", 2000);
		delegateTaskEnable();
		return false;
	}
	var title = form.title.value != undefined ? form.title.value : $("span[name='title']").text();
	if ($.trim(title) == '') {
		$.simpleAlert(标题不允许为空, "info", 2000);
		delegateTaskEnable();
		return false;
	}
	if ($("#commentFiles").parent().hasClass("required") && $("#AWS_OPINION_MSG_Files,#DOM_AWS_OPINION_MSG_Files").find(".comment_file_item").length == 0) {
		$.simpleAlert(请上传附件, "info", 2000);
		delegateTaskEnable();
		return false;
	}
	var opinion = form.opinion.value.trim();
	var isAdhocSecondaryConfirm = $("#isAdhocSecondaryConfirm").val();

	function changeUserSend() {
		awsui.ajax.request({
			type: "POST",
			url: "./jd?sid=" + $('#sid').val() + "&cmd=" + mycmd,
			data: "processInstId=" + form.processInstId.value + "&taskInstId=" + form.taskInstId.value + "&participant=" + encodeURIComponent(form.participant.value) + "&opinion=" + encodeURIComponent(opinion) + "&commentId=" + form.commentId.value,
			dataType: "json",
			loadingText: 正在处理,
			alert: false,
			beforeSend: function () {
				parent.AWSFormMainUI.disableButton();
			},
			success: function (r) {
				if (r.result == "ok") {
					parent.AWSTaskExec.alertMessageAndCloseWindow(r.data.processInstId, r.data.taskInstId, r.msg);
				} else {
					// 错误情况处理
					parent.AWSFormMainUI.enableButton();
					delegateTaskEnable();
					parent.AWSFormUI.showErrorMsg(r);
				}
			}
		});
	}

	if (isAdhocSecondaryConfirm == "true") {//二次确认
		awsui.ajax.request({
			type: "POST",
			url: "./jd?sid=" + $('#sid').val() + "&cmd=CLIENT_BPM_TASK_CHECK_DUPLICATES",
			data: "processInstId=" + form.processInstId.value + "&taskInstId=" + form.taskInstId.value + "&participants=" + encodeURIComponent(form.participant.value) + "&operate=change",
			beforeSend: function () {
				parent.AWSFormMainUI.disableButton();
			},
			dataType: "json",
			loadingText: 正在处理,
			alert: false,
			success: function (r) {
				if (r.result == "ok") {
					if (r.data.isDuplicate || r.data.isComplete) {
						parent.AWSFormMainUI.enableButton();
						$.simpleAlert(r.msg, "info", 3000);
					} else {
						changeUserSend();
					}
				} else {
					// 错误情况处理
					parent.AWSFormMainUI.enableButton();
					$.simpleAlert(r.msg, r.result);
				}
			}
		});
	} else {
		changeUserSend();
	}
	return false;
}

var AWSFormComment = {
	init: function (boItemNameValue) {
		var newGroupValue = {
			boItemName: boItemNameValue,
			processInstId: frmMain.processInstId.value,
			taskInstId: frmMain.taskInstId.value,
			commentId: $("#commentId").val(),
			isCommentCreate: $("#isCreate").val(),
			files: $("#files").val()
		};
		$("#commentFiles").upfile({
			sid: $("#sid").val(),
			appId: $("#appId").val(),
			groupValue: awsui.encode(newGroupValue),
			fileValue: "__AWSCommentFile__",
			sizeLimit: new Number($("#fileSizeMax").val()) * 1024 * 1024,
			repositoryName: "!form-comment-file-",
			fileDomId: "files",
			boId: $("#commentId").val(),
			isShowProgress: false,
			done: function (e, data) {
				awsui.ajax.request({
					url: './jd',
					type: 'POST',
					alert: false,
					data: {
						sid: frmMain.sid.value,
						appId: frmMain.appId.value,
						boItemName: boItemNameValue,
						boId: $("#commentId").val(),
						cnt: 0,
						processInstId: frmMain.processInstId.value,
						taskInstId: frmMain.taskInstId.value,
						repositoryName: "!form-comment-file-",
						cmd: "CLIENT_UI_FILE_SAVE"
					},
					success: function (datas) {
						AWSFormComment.getOpinionMsgFiles(datas, "DOM_AWS_OPINION_MSG_Files");
						$("#isCreate").val(false);
					}
				});
			}
		});
	},
	getOpinionMsgFiles: function (files, domId) {
		var showDetail = true, showDel = true;
		if ($("#DOM_AWS_OPINION_MSG_FilesTable").length > 0) {
			$("#DOM_AWS_OPINION_MSG_FilesTable").remove();
		}
		if ($("#isMobile").val() == "true") {
			var html = "";
			if (typeof (files) == 'string') {
				files = awsui.decode(files);
			}
			html += "<div id='DOM_AWS_OPINION_MSG_FilesTable'  style='table-layout:fixed;width:100%;'>";
			for (j = 0; j < files.length; j++) {
				var file = files[j];
				var id = file.id;
				html += "<div class='comment_file_item aws-form-file-comment-item' name=\"tr" + id + "\" num=\"" + j + "\">\n";
				html += "<div class='aws-form-file-comment-name'>" + file.downloadBtn + "</div>";
				html += "<div class='aws-form-file-mobile-comment-bottom'>";
				html += "<span class='aws-form-file-mobile-comment-info' style='padding-bottom:4px;color: #cecece;'>";
				if (showDetail) {
					html += file.createUser + "(" + file.createDate + ")";
				}
				html += "</span>";
				if (showDel) {
					html += "<span class='aws-form-file-comment-operate'>" + file.removeUrl + "</span>";
				}
				html += "</div>";
				html += "</div>";
			}
			html += "</div>";
			$("#DOM_AWS_OPINION_MSG_FilesDiv").append(html);
		} else {
			var tableId = domId + "Table";
			if ($("#" + tableId).length > 0) {
				fileTable = $("#" + tableId);
			} else {
				fileTable = $("<div id='" + tableId + "'></div>");
				$("#" + domId).append(fileTable);
			}
			for (j = 0; j < files.length; j++) {
				var fileTableTbody = "";
				var infoHtm = "<span class='aws-form-comment-file-info info_panel'>";
				var editorHtm = "<span class='aws-form-comment-file-editor editor_panel'>";
				var fileNameHtm = "<span class='filename_panel'>";
				var file = files[j];
				var id = file.id;
				var title = "";
				if (showDetail == false) {
					title = file.fileSize + ',' + file.createUser + ',' + file.createDate;
				}
				fileNameHtm += "<div class='comment_file_name'>" + file.downloadBtn + "</div>";
				if (showDetail) {
					infoHtm += file.fileSize;
					infoHtm += "&nbsp;&nbsp;" + file.createUser;
					infoHtm += "(" + file.createDate + ")";
				}
				editorHtm += "<span>" + file.downloadUrl + "</span>";
				if (showDel) {
					editorHtm += "<span>" + file.removeUrl + "</span>";
				}
				infoHtm += "</span>";
				editorHtm += "</span>";
				fileNameHtm += "</span>";
				fileTableTbody += '<div class="comment_file_item" id="tr' + id + '">' + fileNameHtm + infoHtm + editorHtm + "</div>";
				fileTable.append($(fileTableTbody));
			}
		}
	}
};
var AWSFormOpinionList = {
	removeFile: function (uuId, appId, boId, boItemName, fileName) {
		awsui.MessageBox.confirm(提示, 确定要删除吗 + "<br/>" + 文件名 + fileName, function () {
			awsui.ajax.request({
				url: './jd',
				type: 'POST',
				alert: false,
				data: {
					sid: frmMain.sid.value,
					cmd: "CLIENT_BPM_TASK_FILE_ROVEME",
					uuId: uuId,
					appId: appId,
					fileName: fileName,
					boId: boId,
					boItemName: boItemName
				},
				success: function (r) {
					if (r.result == 'ok') {
						$.simpleAlert(r.msg, r.result, 2000, {
							model: true
						});
					}
					if ($("#isMobile").val() == "true") {
						$("div[name=tr" + uuId + "]").remove();
					} else {
						$("#tr" + uuId).remove();
					}
					var newValue = $("#files").val();
					if (newValue == fileName) {
						newValue = "";
					} else if (newValue.endWith(fileName)) {
						newValue = newValue.replace("@@@@" + fileName, "");
					} else {
						newValue = newValue.replace(fileName + "@@@@", "");
					}
					$("#files").val(newValue);
				}
			});
		});
	}
};
// 展示tree 人员列表
var checkTree;
var AWSTree = {
	init: function (data0) {
		var setting = {
			checkbox: true,
			showTitle: true,
			checkInherit: false,
			event: {
				onCheck: this.onCheck
			}
		};
		var data = data0;
		setting.dataModel = {
			data: data
		};
		setting.event.beforeExpand = clickDepartment;
		checkTree = awsui.tree.init($("#tree"), setting);
	},
	onCheck: function (node) {
		var curNode = checkTree.getNodeById($(node).val());
		// 点击的当前节点
		if (!$(node).prop("checked")) {
			if (curNode.type == 'user') {
				recursiveDelNode(curNode, 0);
			} else {
				recursiveDelNode(curNode, 1);
			}
		} else {
			recursiveAddNode(curNode);
		}
	}
};

// 选中
function recursiveAddNode(curNode) {
	if (curNode.type == 'Department') {
		if (curNode.leader != "") {
			mailList().options[mailList().options.length] = new Option(curNode.leader, curNode.param1);
			$("#personDiv").append("<span sid='" + curNode.param1 + "' class='sid' onclick=changeClass('" + curNode.param1 + "')>" + curNode.name + "</span> ");
		} else {
			$.simpleAlert("(" + curNode.name + ")" + 没有默认的会签人员, "info", 2000);
		}
	} else if (curNode.type == 'user') {
		addOption(curNode);
	}
}

function changeClass(param1) {
}

// 取消选中
function recursiveDelNode(curNode, type) {
	if (curNode.type == 'Department') {
		if (curNode.leader != "") {
			$("#selectMail option[value='" + curNode.param1 + "']").remove();
			// 删除Select中Value='3'的Option
			$("#personDiv span[sid='" + curNode.param1 + "']").remove();
			//
		}
	} else if (curNode.type == 'user') {// 用户节点
		deleteOption(curNode, type);
	}
}

// 向隐藏域添加已选人员
function addOption(node) {
	var uid = node.UID;
	var uname = node.USERNAME;
	var flag = false;
	for (var y = 0; y < mailList().length; y++) {
		var value = mailList().options[y].value;
		if (value == uid) {
			flag = true;
			break;
		}
	}
	if (!flag) {// 如果隐藏域中还没有该人账号则加入
		mailList().options[mailList().options.length] = new Option(uid, uid);
		var type = getCheckActiveType();
		if (type == 0) {
			$("#personDiv").append("<span sid='" + uid + "' class='sid' onclick=changeClass('" + uid + "')>" + uname + "</span> ");
		} else if (type == 1) {
			$("#personDiv").append("<span sid='" + uid + "' class='sid' onclick=changeClass('" + uid + "')>" + node.DEPTNAME + "/" + uname + "</span> ");
		}
	}
}

// 去掉隐藏域中取消选中的账号
function deleteOption(node, type) {
	var uid = node.UID;
	var id_ = "AWS_NODE_OU_ID_" + node.uuid;
	var nodes = checkTree.config.treeObj.find("input[value^='" + id_ + "']:checked");
	if (type == 1) {// 如果是点击部门取消选择
		if (nodes.length > 1) {
			return;
		}
	} else {// 点击人员取消选择
		if (nodes.length > 0) {
			return;
		}
	}
	$("#selectMail option[value='" + uid + "']").remove();
	// 删除Select中Value='3'的Option
	$("#personDiv span[sid='" + uid + "']").remove();
	//
	return;
}

/**
 * 递归全部展开
 *
 * @param {}
 *            curNode
 */
function expandChildNode(curNode) {
	// mouseUp(curNode);
	var itemId = checkTree.config.treeObj.find("[tbindex='" + curNode.id + "']");
	checkTree.expandNode(itemId, true);
	var nodes = checkTree.getChildrenByPid(curNode.id);
	if (nodes.length > 0) {
		for (var j = 0; j < nodes.length; j++) {
			var node = nodes[j];
			if (node.type != 'user') {
				expandChildNode(node);
			}
		}
	}
}

/**
 * 加载部门树节点
 */
function clickDepartment(treeNode) {
	var activeType = getCheckActiveType();
	var condition = $("#condition").val().trim();
	if (activeType == 1) {
		if (treeNode.requestType == 'Department') {
			var sid = $("#sid").val();
			var id = treeNode.id;
			var dataModel = {
				url: "./w?sid=" + sid,
				method: "POST",
				dataType: "text",
				params: {
					requestType: "Dept_1",
					param1: treeNode.param1, // 部门id
					param2: treeNode.param2, // 单位id
					param3: treeNode.id, // 树节点id
					condition: condition,
					cmd: 'CLIENT_BPM_TASK_ADHOC_TASK_JSONTREE'
				}
			};
			var childNode = checkTree.getData(dataModel);
			checkTree.buildChilren(childNode, treeNode);
		}
	}
}

function treeJsonAjax(requestType, condition) {
	awsui.ajax.get("./w", {
		sid: $("#sid").val(),
		cmd: 'CLIENT_BPM_TASK_ADHOC_TASK_JSONTREE',
		requestType: requestType,
		param1: "0",
		param2: "",
		param3: "",
		condition: condition
	}, function (data) {
		var data0 = eval('(' + data + ')');
		if (condition != "" && condition.length > 0) {
			for (var key in data0) {
			}
		}
		if (checkTree == null) {
			AWSTree.init(data0);
		} else {
			var dataModel = {
				data: data0
			};
			checkTree.refresh(dataModel);
		}
		/*//遍历
		var depIds = [];
		for(var key in data0){
			if(data0[key+1].uid.indexOf(condition) > -1 || data0[key+1].username.indexOf(condition) > -1){
				depIds.push(id);
			}
		}
		//
		for(var index in depIds){
			var nodes = checkTree.getChildrenByPid(depIds[index]);
			if (nodes.length > 0) {
				for (var j = 0; j < nodes.length; j++) {
					var node = nodes[j];
					if (node.type != 'user') {
						expandChildNode(node);
					}
				}
			}
		}*/
	});
}

function searchTreeJsonAjax(requestType, condition) {
	awsui.ajax.get("./w", {
		sid: $("#sid").val(),
		cmd: 'CLIENT_BPM_TASK_ADHOC_TASK_SEARCH_JSONTREE',
		requestType: requestType,
		param1: "0",
		param2: "",
		param3: "",
		condition: condition
	}, function (data) {
		var data0 = eval('(' + data + ')');
		if (checkTree == null) {
			AWSTree.init(data0);
		} else {
			var dataModel = {
				data: data0
			};
			checkTree.refresh(dataModel);
		}
		//展开树节点
		//所有遍历
	});
}

// 沟通 -部门阅办、会签、自由加签、自由协同之间切换
function changeActiveType() {
	var addrConfig = $("#addressConfig").val();
	var activeType = getCheckActiveType();
	var condition = $("#condition").length > 0 ? $("#condition").val().trim() : "";
	var titleType = '';
	if (activeType == 0 || activeType == 1) {
		$("#msg").height("60px");
		$("#companyTree_search").show();
	}
	if (activeType == 2 || activeType == 3) {
		var isIE8 = $.browser.isIE8;
		$("#msg").height("100px");
		$("#companyTree_search").hide();
	}
	if ($('input[name="activeType"]:visible').length == 1) {
		$("div.awsui-toolbar").hide();
	}
	doChangeActiveType(activeType, condition);
}

function addressInit(boItemName, config) {// 地址簿
	if ($("#" + boItemName).attr("type") == 'hidden') {
		return;
	}
	if (config) {
		var addressType = config.addressType;
		var isAdvMode = config.isAdvMode;
		if (addressType == "user" && !isAdvMode) {// 普通地址簿
			var isAddTeamVal = config.isAddTeam;
			if (isAddTeamVal) {
				$("#" + boItemName).address({filter: {isAddTeam: isAddTeamVal}});
			} else {
				$("#" + boItemName).address();
			}
		} else if ((addressType == "user" && isAdvMode) || addressType == "dept") {// 高级地址簿和部门地址簿
			config.processInstId = $("input[name='processInstId']").val();
			config.taskInstId = $("input[name='taskInstId']").val();
			if (config.readonly) {
				$("#" + boItemName).attr("readonly", true);
			}
			$("#" + boItemName).address({
				filter: config
			});
		}
	}
}

function doChangeActiveType(activeType, condition) {
	var addrConfig = $("#addressConfig").val();
	var filterClass = $("#filterClass").val();
	var isMobile = $("#isMobile").val() == "true";
	var listHeight = $(window).height() * 0.5;
	if (activeType == 0) {
		titleType = 阅办;
		$('#titleType').val("(" + titleType + ")");
		if (isMobile) {
			addressConfig.filter.transType = "";
			if ($("#ybsign").length == 0) {
				var placeholder = $("input[name=participant]").attr("placeholder");
				$("#participantSpan").html("<input   placeholder=\"" + placeholder + "\" readonly style=\"padding-left:21px\" id=\"ybsign\" name=\"participant\"  type='text'>");
			}
			addressInit('ybsign', {
				"placeholder": "",
				"addressType": "user",
				"isAdvMode": false
			});
			return;
		}
		$("#personList").show();
		$("#personDiv").html("");
		// if ($("#receivePerson").is(":visible")) {
		$("#participantId").html("");
		$("#receivePerson span").hide();
		$("#receivePerson").hide();
		// }
		treeJsonAjax("read", condition);
		mailList().options.length = 0;
		parent.$("#dialog_toolbar_action").dialog("option", "title", titleType);
	} else if (activeType == 1) {
		titleType = 会签;
		$('#titleType').val("(" + titleType + ")");
		if (isMobile) {
			addressConfig.filter.transType = "";
			if ($("#hqsign").length == 0) {
				var placeholder = $("input[name=participant]").attr("placeholder");
				$("#participantSpan").html("<input   placeholder=\"" + placeholder + "\" readonly style=\"padding-left:21px\" id=\"hqsign\" name=\"participant\"  type='text'>");
			}
			addressInit('hqsign', {
				"placeholder": "",
				"addressType": "user",
				"isAdvMode": false
			});
			return;
		}
		$("#personList").show();
		$("#personDiv").html("");
		// if ($("#receivePerson").is(":visible")) {
		$("#participantId").html("");
		$("#receivePerson span").hide();
		$("#receivePerson").hide();
		// }
		treeJsonAjax("Dept", condition);
		mailList().options.length = 0;
		parent.$("#dialog_toolbar_action").dialog("option", "title", titleType);
	} else if (activeType == 2) {
		titleType = 加签;
		$('#titleType').val("(" + titleType + ")");
		if (isMobile) {
			var signAdrSetting = addressConfig.signAdrSetting;
			if (signAdrSetting != "" && typeof(signAdrSetting) != "undefined") {
				addressConfig.filter = addressConfig.signAdrSetting.filter;
			}
			addressConfig.filter.transType = "WORKSIGNATURE";
			if ($("#sign").length == 0) {
				var placeholder = $("input[name=participant]").attr("placeholder");
				$("#participantSpan").html("<input   placeholder=\"" + placeholder + "\" style=\"padding-left:21px\" id=\"sign\" name=\"participant\"  type='text'>");
			}
			addressInit('sign', {
				"placeholder": "",
				"addressType": "user",
				"isAdvMode": false,
				"isAddTeam": true
			});
			return;
		}
		//以下是PC
		$("#personList").hide();
		parent.$("#dialog_toolbar_action").dialog("option", "title", titleType);
		if ($("#sign").length == 0) {
			$("#receivePerson").show();
			$("#participantId").html(sign);
			addressWidth = $("input[name='participant']").parent().parent().width() - 10;
			$("input[name='participant']").css("width", addressWidth);
			var addrOpt = {};
			//地址簿配置
			addrOpt.inDialog = true;
			if (addrConfig != "") {
				addrConfig = awsui.decode(BASE64.decoder(addrConfig));
			}
			var signAdrSetting = addrConfig.signAdrSetting;
			if (signAdrSetting != "" && typeof(signAdrSetting) != "undefined") {
				signAdrSetting.filter.sourceField = "UID";
				signAdrSetting.filter.targetField = "sign";
				signAdrSetting.filter.addressSetting.choiceType = "multiple";
				signAdrSetting.filter.processInstId = $("input[name='processInstId']").val();
				signAdrSetting.filter.taskInstId = $("input[name='taskInstId']").val();
				signAdrSetting.filter.isAddTeam = true;
				signAdrSetting.filter.transType = "WORKSIGNATURE";
				addrOpt = $.extend(addrOpt, signAdrSetting, true);
			}else if (addrConfig && addrConfig.forRange.indexOf("adr_sign") >= 0) {
				addrConfig.filter.sourceField = "UID";
				addrConfig.filter.targetField = "sign";
				addrConfig.filter.addressSetting.choiceType = "multiple";
				addrConfig.filter.processInstId = $("input[name='processInstId']").val();
				addrConfig.filter.taskInstId = $("input[name='taskInstId']").val();
				addrConfig.filter.isAddTeam = true;
				addrConfig.filter.transType = "WORKSIGNATURE";
				addrOpt = $.extend(addrOpt, addrConfig, true);
			} else {
                var addrConfig = {};
                var filter = {};
                filter.isAddTeam = true;
                addrConfig.filter = filter;
                addrConfig.filter.addressSetting = {choiceType:"multiple"};
                addrConfig.filter.sourceField = "UID";
                addrConfig.filter.targetField = "sign";
                addrConfig.filter.processInstId = $("input[name='processInstId']").val();
                addrConfig.filter.taskInstId = $("input[name='taskInstId']").val();
                addrConfig.filter.isAddTeam = true;
                addrConfig.filter.transType = "WORKSIGNATURE";
                addrOpt = $.extend(addrOpt, addrConfig, true);
			}
			if (addrOpt.filter && addrOpt.filter.readonly) {
				$("#sign").attr("readonly", true);
				addrOpt.filter.readonly = false;
			}
			if (!(addrOpt && addrOpt.filter && addrOpt.filter.addressSetting && addrOpt.filter.addressSetting.filterClass)) {
				if (filterClass) {
					addrOpt.filter.addressSetting.filterClass = filterClass;
				} else {
					new LiveSearch("participant", document.getElementsByName('sid').value, {
						valueField: "displayField",
						searchAppendSpace: true,
						listHeight: listHeight
					});
				}
			}
			$("#sign").address(addrOpt);
		} else {
			$("#team").parent().hide();
			$("#sign").parent().show();
		}
		$("#receivePerson span").show();
	} else if (activeType == 3) {
		titleType = 协同;
		$('#titleType').val("(" + titleType + ")");
		if (isMobile) {
			var teamAdrSetting = addressConfig.signAdrSetting;
			if (teamAdrSetting != "" && typeof (teamAdrSetting) != "undefined") {
				addressConfig.filter = addressConfig.teamAdrSetting.filter;
			}
			addressConfig.filter.transType = "COOPERATEWITH";
			if ($("#team").length == 0) {
				var placeholder = $("input[name=participant]").attr("placeholder");
				$("#participantSpan").html("<input   placeholder=\"" + placeholder + "\" style=\"padding-left:21px\" id=\"team\" name=\"participant\"  type='text'>");
			}
			addressInit('team', {
				"placeholder": "",
				"addressType": "user",
				"isAdvMode": false,
				"isAddTeam": true
			});
			return;
		}
		//以下是PC
		$("#personList").hide();
		$("#receivePerson span").show();
		parent.$("#dialog_toolbar_action").dialog("option", "title", titleType);
		if ($("#team").length == 0) {
			$("#receivePerson").show();
			$("#participantId").html(team);
			addressWidth = $("input[name='participant']").parent().parent().width() - 10;
			$("input[name='participant']").css("width", addressWidth);
			var addrOpt = {};
			//地址簿配置
			addrOpt.inDialog = true;
			if (addrConfig != "") {
				addrConfig = awsui.decode(BASE64.decoder(addrConfig));
			}
			var teamAdrSetting = addrConfig.teamAdrSetting;
			if (teamAdrSetting != "" && typeof (teamAdrSetting) != "undefined") {
				addrConfig.filter = addrConfig.teamAdrSetting.filter;
				teamAdrSetting.filter.sourceField = "UID";
				teamAdrSetting.filter.targetField = "team";
				teamAdrSetting.filter.addressSetting.choiceType = "multiple";
				teamAdrSetting.filter.processInstId = $("input[name='processInstId']").val();
				teamAdrSetting.filter.taskInstId = $("input[name='taskInstId']").val();
				teamAdrSetting.filter.isAddTeam = true;
				teamAdrSetting.filter.transType = "COOPERATEWITH";
				addrOpt = $.extend(true, addrOpt, teamAdrSetting);
			} else if (addrConfig && addrConfig.forRange.indexOf("adr_team") >= 0) {
				addrConfig.filter.sourceField = "UID";
				addrConfig.filter.targetField = "team";
				addrConfig.filter.addressSetting.choiceType = "multiple";
				addrConfig.filter.processInstId = $("input[name='processInstId']").val();
				addrConfig.filter.taskInstId = $("input[name='taskInstId']").val();
				addrConfig.filter.isAddTeam = true;
				addrConfig.filter.transType = "COOPERATEWITH";
				addrOpt = $.extend(true, addrOpt, addrConfig);
			} else {
				var addrConfig = {filter: {}};
				addrConfig.filter.isAddTeam = true;
				addrConfig.filter.addressSetting = {choiceType:"multiple"};
				addrOpt = $.extend(addrOpt, addrConfig, true);
			}
			if (addrOpt.filter && addrOpt.filter.readonly) {
				$("#team").attr("readonly", true);
				addrOpt.filter.readonly = false;
			}
			if (!(addrOpt && addrOpt.filter && addrOpt.filter.addressSetting && addrOpt.filter.addressSetting.filterClass)) {
				if (filterClass) {
					addrOpt.filter.addressSetting.filterClass = filterClass;
				} else {
					new LiveSearch("participant", document.getElementsByName('sid').value, {
						valueField: "displayField",
						searchAppendSpace: true,
						listHeight: listHeight
					});
				}
			}
			$("#team").address(addrOpt);
		} else {
			$("#sign").parent().hide();
			$("#team").parent().show();
		}
	}
}

// 获取接收人列表
function mailList() {
	return frmMain.selectMail;
}

// 沟通 获取radio选中值
function getCheckActiveType() {
	return $('input[name="activeType"]:checked').val();
}

function showFile(obj) {
	if ($("#DOM_AWS_OPINION_MSG_Files").css("display") == "none") {
		// $("#legend0").css("display", "none");
		$("#DOM_AWS_OPINION_MSG_Files").show();
		obj.src = "../commons/img/up16.png";
	} else {
		// $("#legend0").css("display", "block");
		$("#DOM_AWS_OPINION_MSG_Files").css("display", "none");
		obj.src = "../commons/img/down16.png";
	}
}

// 沟通 发送
function createAdHocTask(form, mycmd) {
	var type = -1;
	var isMobile = $("#isMobile").val() == "true";
	if (!isMobile) {
		type = $('input[name="activeType"]:checked').val();
	} else {
		// 0部门阅办 1会签 2自由加签 3协同
		type = $(".mui-control-item.mui-active").attr("value");
	}
	var participantVal = "";
	var titleType = $('#titleType').val();
	var title = $("#title").val();
	var msg = 请输入接收人地址;
	if (type == 0 || type == 1) {
		if (!isMobile) {
			$("#selectMail option").each(function () {// 遍历全部option
				var txt = $(this).text();
				// 获取option的内容
				participantVal += txt + " ";
			});
		} else {
			participantVal = form.participant.value;
		}
		msg = type == 0 ? 请选择阅办人员 : 请选择会签人员;
		// form.participant.value = participantVal;
	} else if (type == 2 || type == 3) {
		participantVal = form.participant.value;
	}
	if (participantVal == '') {
		$.simpleAlert(msg, "info", 2000);
		enableSendBut(isMobile);
		return false;
	}

	function isRequired(id) {
		var p1match = $("#" + id).parent();
		if (p1match.hasClass("required") || p1match.hasClass("requiredMobile")) {
			return true;
		}
		return p1match.parent().hasClass("requiredMobile");
	}

	if (form.msg.value.trim().length == 0 && isRequired("msg")) {
		$.simpleAlert(留言不允许为空, "info", 2000);
		enableSendBut(isMobile);
		return false;
	}
	if (isRequired("commentFiles")) {
		var noFile = false;
		if (isMobile) {
			if ($("#DOM_AWS_OPINION_MSG_FilesTable").length == 0 || $("#DOM_AWS_OPINION_MSG_FilesTable").find(".comment_file_item").length == 0) {
				noFile = true;
			}
		} else {
			if ($("#AWS_OPINION_MSG_Files,#DOM_AWS_OPINION_MSG_FilesTable").length == 0 || $("#AWS_OPINION_MSG_Files,#DOM_AWS_OPINION_MSG_FilesTable").find(".comment_file_item").length == 0) {
				noFile = true;
			}
		}
		if (noFile) {
			$.simpleAlert(请为留言上传附件, "info", 2000);
			enableSendBut(isMobile);
			return false;
		}
	}
	if (form.msg.value.trim().length > parent.formRuntimeParam.commentMaxLength) {
		$.simpleAlert(留言不允许超过 + parent.formRuntimeParam.commentMaxLength + 个字符, "info", 2000);
		enableSendBut(isMobile);
		return false;
	}
	title = titleType + title;
	var commentInfo = {};
	var transfer = {};
	commentInfo["msg"] = form.msg.value.trim().replace(/\%/g, "%25");
	commentInfo["commentId"] = form.commentId.value;
	commentInfo["isCommentCreate"] = form.isCreate.value;
	commentInfo["hasFiles"] = $("#DOM_AWS_OPINION_MSG_FilesTable .comment_file_item").length > 0;
	parent.AWSFormMainUI.disableButton();
	var isAdhocSecondaryConfirm = $("#isAdhocSecondaryConfirm").val();

	function sendAdhoc(transferUserArray) {
		if (typeof (transferUserArray) != "undefined" && transferUserArray.length > 0) {
			var participants = participantVal.split(" ");
			for (var i = 0; i < participants.length; i++) {
				$.each(transferUserArray, function (index, transferUser) {
					if (transferUser.firstUserId == participants[i]) {
						transfer[transferUser.transferUserId] = transferUser.firstUserId;
						participants[i] = transferUser.transferUserId;
					}
				})
			}
			participantVal = participants.join(" ");
		}
		awsui.ajax.request({
			type: "POST",
			url: "./jd?sid=" + $('#sid').val() + "&cmd=" + mycmd,
			data: "processInstId=" + form.processInstId.value + "&taskInstId=" + form.taskInstId.value + "&participant=" + encodeURIComponent(participantVal) + "&title=" + encodeURIComponent(form.title.value) + "&commentInfo=" + awsui.encode(commentInfo) + "&type=" + type+"&transfer="+encodeURIComponent(awsui.encode(transfer)),
			dataType: "json",
			loadingText: 正在处理,
			alert: false,
			success: function (r) {
				if (r.result == "ok") {
					parent.AWSTaskExec.alertMessageAndCloseWindow(r.data.processInstId, r.data.taskInstId, r.msg);
				} else {
					// 错误情况处理
					$.simpleAlert("close");
					parent.AWSFormMainUI.enableButton();
					enableSendBut(isMobile);
					parent.AWSFormUI.showErrorMsg(r);
				}
			}
		});
	}

	if (isAdhocSecondaryConfirm == "true") {//二次确认
		if(type == 2){
			var processInstId = form.processInstId.value;
			showTransferDlg(participantVal,processInstId,"CLIENT_BPM_TASK_TRANSFER_USER_DATA",adhocSecondConfirm);
		}else{
			adhocSecondConfirm();
		}
		function adhocSecondConfirm(transferUserArray){
			if(typeof(transferUserArray) != "undefined" && transferUserArray.length > 0){
				var participants = participantVal.split(" ");
				for(var i=0;i<participants.length;i++){
					$.each(transferUserArray, function(index,transferUser){
						if(transferUser.firstUserId == participants[i]){
							participants[i] = transferUser.transferUserId;
						}
					})
				}
				participantVal = participants.join(" ");
			}
			awsui.ajax.request({
				type: "POST",
				url: "./jd?sid=" + $('#sid').val() + "&cmd=CLIENT_BPM_TASK_CHECK_DUPLICATES",
				data: "processInstId=" + form.processInstId.value + "&taskInstId=" + form.taskInstId.value + "&participants=" + encodeURIComponent(participantVal) + "&operate=adhoc",
				dataType: "json",
				loadingText: 正在处理,
				alert: false,
				success: function (r) {
					if (r.result == "ok") {
						if (r.data.isDuplicate || r.data.isComplete) {
							parent.AWSFormMainUI.enableButton();
							$.simpleAlert(r.msg, "info", 3000);
						} else {
							sendAdhoc();
						}
					} else {
						// 错误情况处理
						parent.AWSFormMainUI.enableButton();
						$.simpleAlert(r.msg, r.result);
					}
				}
			});
		}
	} else {
		if(type == 2){
			var processInstId = form.processInstId.value;
			showTransferDlg(participantVal,processInstId,"CLIENT_BPM_TASK_TRANSFER_USER_DATA",sendAdhoc);
		}else {
			sendAdhoc();
		}
	}
	return false;
}

// 特事特办 点击下一步
function nextStep(form, mycmd) {
	var commentInfo = {};
	commentInfo["msg"] = form.urgeContent.value;
	commentInfo["commentId"] = form.commentId.value.trim();
	commentInfo["commentOption"] = 特事特办;
	commentInfo["isCommentCreate"] = form.isCreate.value;
	commentInfo["files"] = form.files.value;
	commentInfo["hasFiles"] = $("#DOM_AWS_OPINION_MSG_FilesTable .comment_file_item").length > 0;
	form.action = "./w";
	form.cmd.value = mycmd;
	form.target = "";
	form.toStepId.value = form.selectJumpStep.value;
	form.commentInfo.value = awsui.encode(commentInfo);
	if ($("#isMobile").val() == "true") {
		$.mask();
		parent.$("#frmMainUrge").remove();
		var html = "<form action=\"./w\" method=\"post\" name=\"frmMainUrge\" id=\"frmMainUrge\">" + $("#hiddenValue").html() + "</form>";
		parent.$("body").append($(html));
		parent.$("#frmMainUrge").get(0).target = "dialog_toolbar_extend_btn_action_page_frame_mobile";
		parent.$("#frmMainUrge").submit();
		//parent.mobileDialog.close();
	} else {
		form.submit();
	}
	return false;
}

// 执行完毕动作
function adhocOkTask(form, mycmd) {
	if (form.msg.value.trim().length == 0 && $("#msg").parent().hasClass("required")) {
		$.simpleAlert(留言不允许为空, "info", 2000);
		if (parent.$("#isMobile").val() == 'true') {
			enableSendBut(true);
		} else {
			parent.enableAll();
		}
		return false;
	}
	if ($("#commentFiles").parent().hasClass("required")) {
		var b = false;
		if ($("#AWS_OPINION_MSG_Files").length > 0 && $("#AWS_OPINION_MSG_Files").find(".comment_file_item").length == 0) {
			b = true;
		} else if ($("#DOM_AWS_OPINION_MSG_Files").length > 0 && $("#DOM_AWS_OPINION_MSG_FilesTable").find(".comment_file_item").length == 0) {
			b = true;
		}
		if (b) {
			$.simpleAlert(请为留言上传附件, "info", 2000);
			if (parent.$("#isMobile").val() == 'true') {
				enableSendBut(true);
			} else {
				parent.enableAll();
			}
			return false;
		}
	}
	var commentInfo = {};
	commentInfo["msg"] = form.msg.value.replace(/\%/g, "%25");
	commentInfo["commentId"] = form.commentId.value;
	commentInfo["isCommentCreate"] = form.isCreate.value;
	commentInfo["commentOption"] = form.actionName.value;
	commentInfo["hasFiles"] = $("#DOM_AWS_OPINION_MSG_FilesTable .comment_file_item").length > 0;
	awsui.MessageBox.confirm(提示, 确定要完毕吗, function () {
		awsui.ajax.request({
			url: "./jd",
			method: 'POST',
			dataType: 'json',
			alert: false,
			data: {
				sid: form.sid.value,
				cmd: mycmd,
				processInstId: form.processInstId.value,
				taskInstId: form.taskInstId.value,
				commentInfo: awsui.encode(commentInfo)
			},
			success: function (r) {
				if (r.result == "ok") {
					parent.AWSTaskExec.alertMessageAndCloseWindow(r.data.processInstId, r.data.taskInstId, r.msg);
				} else {
					//错误情况处理
					$.simpleAlert("close");
					parent.AWSFormMainUI.enableButton();
					if (parent.$("#isMobile").val() == 'true') {
						enableSendBut(true);
					} else {
						parent.enableAll();
					}
					parent.AWSFormUI.showErrorMsg(r);
				}
			}
		});
	}, function () {
		if (parent.$("#isMobile").val() == 'true') {
			enableSendBut(true);
		} else {
			parent.enableAll();
		}
	}, function () {
		if (parent.$("#isMobile").val() == 'true') {
			enableSendBut(true);
		} else {
			parent.enableAll();
		}
	});
	return false;
}

function mobileOpenUrl(openType, url) {
	parent.mobileOpenUrl(openType, url);
}

function initMobileChangeType() {
	var links = $("#sliderSegmentedControl .mui-control-item");
	var nums = links.length;
	$("#sliderProgressBar").width((100 / nums) + "%");
	links.off("tap").on("tap", function () {
		if ($(this).is(links.find(".mui-active"))) {
			return false;
		}
		var beforeNum = $(this).index(".mui-control-item");
		links.removeClass("mui-active");
		$(this).addClass("mui-active");
		$("#sliderProgressBar").css({
			"transform": "translate3d(" + (beforeNum * $(this).width()) + "px, 0px, 0px) translateZ(0px)"
		});
		doChangeActiveType($(this).attr("value"));
	});
}