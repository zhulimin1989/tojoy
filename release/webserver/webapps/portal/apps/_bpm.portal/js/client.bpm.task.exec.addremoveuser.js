$(document).ready(function () {
	if (addFlag == "false" && removeFlag == "false") {
		//设置项 add false  remove false
		var processInstId = $("input[name='processInstId']").val();
		var taskInstId = $("input[name='taskInstId']").val();
		parent.AWSTaskExec.alertMessage(processInstId, taskInstId, "无法添加或删除办理人，请联系管理员更改实例控制设置项", "warning", function () {
			try {
				parent.$("#aws-form-container").show();
				parent.$("#MD_Div").remove();
			} catch (e) {
			}
		});
		return false;
	}
	initMobileAddress();//初始化mobile的地址本
	if (!isMobile) {
		$("input[name='targetcontrol']").on("ifChanged", function () {
			if ($("#addtarget").prop("checked")) {
				$(".add").show();
				$(".delete").hide();
				$(".add_advice").show();
			} else {
				$(".add").hide();
				$(".delete").show();
				$(".add_advice").hide();
			}
		});
	}
	if (isMobile) {
		$("input[name='targetcontrol']").click(function () {
			if ($("#addtarget").prop("checked")) {
				$(".add").show();
				$(".delete").hide();
				$(".add_advice").show();
			} else {
				$(".add").hide();
				$(".delete").show();
				$(".add_advice").hide();
			}
		});
	}
	var taskInstId = $("input[name='taskInstId']").val();
	$("#targetaddress").val("").trigger("change");
	$("#addtarget").check("option", "checked", true);
	originalTargets = [];
	//查询当前任务有几个办理人
	var url = "./jd?sid=" + $('#sid').val() + "&cmd=CLIENT_BPM_MAIN_TASKINST_GETTARGET";
	awsui.ajax.request({
		type: "POST",
		url: url,
		data: "taskInstId=" + taskInstId,
		dataType: "json",
		success: function (ro) {
			var targets = ro.data.targets;
			globalTargets = targets
			sequential = ro.data.sequential;
			originalTargets = ro.data.originalTargets;
			for (var i = 0; i < targets.length; i++) {
				var targetCheckbox = "";
				var eachUid = targets[i].uid;
				//串行多实例  删除办理人时，可以删除当前办理者
				//并行多实例  删除办理人时，不可以删除当前办理人     在删除页面显示出所有的办理者，当前办理者显示为灰色，不可以删除
				if (!isMobile) {
					targetCheckbox += '<input class="awsui-checkbox" name="targetsub" id="target' + i + '" value="' + targets[i].uid + '" type="checkbox">' +
						'<label class="awsui-checkbox-label" for="target' + i + '">' + targets[i].userName + '</label>';
				} else {
					targetCheckbox += '<div class="mui-input-row mui-checkbox mui-left" style="display:inline-block;width:50%;vertical-align:top;">' +
						'<label> ' + targets[i].userName + '</label>' +
						'<input type="checkbox" name="targetsub" id="target' + i + '" value="' + targets[i].uid + '">' +
						'</div>';
				}
				$("#targetcheckboxtd").append(targetCheckbox);
				if (!isMobile) {
					$("input[type='checkbox']").check();
				}
				if (sequentialFlag == "1" && eachUid == userId) {
					// 并行多实例  删除办理人时，不可以删除当前办理人     在删除页面显示出所有的办理者，当前办理者显示为灰色，不可以删除
					$("#target" + i).check("disable")
				}
			}
			/*
			  if(!isMobile){
				$("input[type='checkbox']").check();
			}
			*/
		}
	});
	var options = {
		filter: {
			addressType: "user",
			isAdvMode: true,
			addressSetting: {
				range: "department|position|role|team",
				delimiter: " ",
				choiceType: "multiple",
				leafType: "user"
			},
			sourceField: "UID",
			targetField: "targetaddress"
		},
		inDialog: true,//是否在dialog内部
		dialogId: "taskControlDialog",//若地址簿在iframe下,应当配置dialogId来定位回填多个target
		callback: function (e) {
			//过滤选择的
			// var selectUser = "";
			// var selectUserArr;
			// selectUser = $("#targetaddress").val();
			// var selectUserArr = selectUser.split(" ");
			// for (var i = 0; i < selectUserArr.length; i++) {
			// 	var eachUid = selectUserArr[i];
			// 	var flag = chargeExist(eachUid);
			// 	if (flag) {
			// 		//需要移除重复的
			// 		$(".awsui-item[sourceid='" + eachUid + "']").find(".awsui-item-del").click();
			// 	}
			// }
		}
	};
	var addressSetting = awsui.decode(BASE64.decoder($("#addressSetting").val()));
	if(typeof(addressSetting.addmoveAdrSetting) != "undefined"){
		addressSetting.addmoveAdrSetting.delimiter = " ";
		addressSetting.addmoveAdrSetting.choiceType = "multiple";
		addressSetting.addmoveAdrSetting.leafType = "user";
		options.filter.addressSetting = addressSetting.addmoveAdrSetting;
	}
	$("#targetaddress").address(options);
	parent.$("#BTN_Default_Action").text(确定);
	parent.$("#BTN_Default_Action").attr("onclick", "dialog_toolbar_action_page_frame_send();return false;");
	if (isMobile) {
		parent.$(".mui-btn-execute").text(确定);
	}
	/**
	 * 控制添加删除项显示隐藏
	 */
	if (addFlag == "true" && removeFlag == "true") {
		$(".optiontrcls").show();
	} else if (addFlag == "true" && removeFlag == "false") {
		parent.$(".ui-draggable-handle").text(增加人员);
		$(".optiontrcls").hide();
		$("#addtarget").check("check");
		if (!isMobile) {
			$(".addresspanel").css("max-height", "100px");
		} else {
			$(".add").show();
			$(".delete").hide();
		}
	} else if (addFlag == "false" && removeFlag == "true") {
		parent.$(".ui-draggable-handle").text(减少人员);
		$(".optiontrcls").hide();
		$("#deletetarget").check("check");
		if (!isMobile) {
			$(".deleteaddresspanel").css("max-height", "100px");
		} else {
			$(".add").hide();
			$(".delete").show();
		}
	} else {
	}
});

function chargeExist(uid) {
	var flag = false;
	for (var i = 0; i < globalTargets.length; i++) {
		var eachUid = globalTargets[i].uid;
		if (eachUid == uid) {
			flag = true;
			break;
		}
	}
	return flag;
}

function send() {
	if (isMobile) {
		var chooseUsers = selectChecked(frmMain);
		$("#participant").val(chooseUsers);
	}
	return taskControlOkBtn(frmMain);
}

function initMobileAddress() {
	$("#appId").val(parent.$("#appId").val());
	var opt = {valueField: "displayField", listHeight: 150, searchAppendSpace: true};
	var obj = $("#participant");
	obj.attr("placeholder", 请输入接收人地址);
	var addrOpt = {};
	var defaultOpt = {
		filter: {
			addressSetting: {

			}
		}
	};
	var addressSetting = $("#addressSetting").val();
	var filterClass = $("#filterClass").val();
	addressSetting = awsui.decode(BASE64.decoder(addressSetting));
	if (typeof (addressSetting.addmoveAdrSetting) != "undefined") {
		defaultOpt.filter.addressSetting = addressSetting.addmoveAdrSetting;
	}
	defaultOpt.filter.sourceField = "UID";
	defaultOpt.filter.transType = "CC";
	defaultOpt.filter.targetField = "participant";
	defaultOpt.filter.addressSetting.choiceType = "multiple";
	defaultOpt.inDialog = true;
	addrOpt = $.extend(addrOpt, defaultOpt, true);
	addrOpt.filter.processInstId = $("input[name='processInstId']").val();
	addrOpt.filter.taskInstId = $("input[name='taskInstId']").val();
	if (addrOpt.filter.readonly) {
		obj.attr("readonly", true);
	}
	addrOpt.filter.isAddTeam = true;
	if (!(addrOpt && addrOpt.filter && addrOpt.filter.addressSetting && addrOpt.filter.addressSetting.filterClass)) {
		if (filterClass) {
			addrOpt.filter.addressSetting.filterClass = filterClass;
		} else {
			new LiveSearch("participant", document.getElementsByName('sid').value, opt);
		}
	}
	obj.address(addrOpt);
	obj.next().bind("click", function () {
		$(this).focus();
	});
	addressConfig = addrOpt;
}

// 实例控制 确定
function taskControlOkBtn(form) {
	var targets = "";
	var operate = "add";
	var commentMsg = $("#targetadvice_input").val();
	if ($("#addtarget").prop("checked")) {
		if (isMobile) {
			if (form.participant.value == '') {
				$.simpleAlert("请选择办理人", "info", 2000);
				parent.$("div[name=toolbar] button").removeAttr('disabled');
				return false;
			} else {
				targets = form.participant.value;
			}
			if (commentMsg == '' || commentMsg == undefined) {
				$.simpleAlert(留言不允许为空, "info", 2000);
				parent.$("div[name=toolbar] button").removeAttr('disabled');
				return false;
			}
		} else {
			if ($("#targetaddress").val() == '' || $("#targetaddress").val() == undefined) {
				$.simpleAlert("请选择办理人");
				return;
			}
			targets = $("#targetaddress").val();
			var targetsArr = targets.split(" ");
			for (var i = 0; i < originalTargets.length; i++) {
				for (var j = 0; j < targetsArr.length; j++) {
					if (originalTargets[i] == targetsArr[j]) {
						$.simpleAlert("办理人【" + targetsArr[j] + "】重复");
						return;
					}
				}
			}
			if (commentMsg == '' || commentMsg == undefined) {
				$.simpleAlert(留言不允许为空, "info", 2000);
				return;
			}
		}
	} else {
		operate = "delete";
		$("input[name='targetsub']:checked").each(function () {
			targets += $(this).val() + " ";
		});
		if (targets == '') {
			$.simpleAlert("请选择办理人");
			if (isMobile) {
				parent.$("div[name=toolbar] button").removeAttr('disabled');
			}
			return;
		} else {
			targets = targets.substring(0, targets.length - 1);
		}
		if (sequential == "async") {
			var length = $("input[name='targetsub']").length;
			var checkedLen = $("input[name='targetsub']:checked").length;
			if (length == checkedLen) {
				if (isMobile) {
					parent.$("div[name=toolbar] button").removeAttr('disabled');
				}
				$.simpleAlert("至少保留一个办理人");
				return;
			}
		}
	}
	$("#taskControlDialog").find(".sure").attr("disabled", "disabled");
	var transfer = {};
	var taskInstId = $("input[name='taskInstId']").val();
	var processInstId = $("input[name='processInstId']").val();
	var isAdhocSecondaryConfirm = $("#isAdhocSecondaryConfirm").val();
	
	function sendRequest(transferUserArray) {
		if(typeof(transferUserArray) != "undefined" && transferUserArray.length > 0){
			var participants = targets.split(" ");
			for(var i=0;i<participants.length;i++){
				$.each(transferUserArray, function(index,transferUser){
					if(transferUser.firstUserId == participants[i]){
						transfer[transferUser.transferUserId] = transferUser.firstUserId;
						participants[i] = transferUser.transferUserId;
					}
				})
			}
			targets = participants.join(" ");
		}
		awsui.ajax.request({
			type: "POST",
			url: "./jd?sid=" + $('#sid').val() + "&cmd=CLIENT_BPM_MAIN_TASKINST_CHANGETARGET",
			data: {
				taskInstId: taskInstId,
				operate: operate,
				targets: targets,
				commentMsg: commentMsg,
				transfer:encodeURIComponent(awsui.encode(transfer))
			},
			beforeSend: function () {
				parent.AWSFormMainUI.disableButton();
			},
			dataType: "json",
			ok: function (r) {
				if (r.result == "ok") {
					if (r.data && r.data.commentId) {
						$("#commentId", parent.document).val(r.data.commentId);
						$("#isCommentCreate", parent.document).val(r.data.isCommentCreate);
					}
					parent.AWSTaskExec.alertMessage(processInstId, taskInstId, "操作成功", null, function () {
						try {
							parent.$("#aws-form-container").show();
							parent.$("#MD_Div").remove();
						} catch (e) {
						}
					});
				} else {
					// 错误情况处理
					parent.AWSFormMainUI.enableButton();
					if (isMobile) {
						parent.$("div[name=toolbar] button").removeAttr('disabled');
					}
					parent.AWSTaskExec.alertMessage(processInstId, taskInstId, "操作失败", null);
				}
			},
			err: function (r) {
				//$.simpleAlert(r.msg, r.result);
				parent.AWSFormMainUI.enableButton(); //有错误时 把按钮置于可用状态 不要置灰
				if (isMobile) {
					parent.$("div[name=toolbar] button").removeAttr('disabled');
				}
				$("#taskControlDialog").find(".sure").removeAttr("disabled");
			}
		});
	}
	
	if (operate == "add") {
		var processInstId = form.processInstId.value;
		if (isAdhocSecondaryConfirm == "true") {//二次确认
			showTransferDlg(targets,processInstId,"CLIENT_BPM_TASK_TRANSFER_USER_DATA",addremoveSecondConfirm);
			function addremoveSecondConfirm(transferUserArray){
				if(typeof(transferUserArray) != "undefined" && transferUserArray.length > 0){
					var participants = targets.split(" ");
					for(var i=0;i<participants.length;i++){
						$.each(transferUserArray, function(index,transferUser){
							if(transferUser.firstUserId == participants[i]){
								participants[i] = transferUser.transferUserId;
							}
						})
					}
					targets = participants.join(" ");
				}
				awsui.ajax.request({
					type: "POST",
					url: "./jd?sid=" + $('#sid').val() + "&cmd=CLIENT_BPM_TASK_CHECK_DUPLICATES",
					data: "processInstId=" + form.processInstId.value + "&taskInstId=" + form.taskInstId.value + "&participants=" + encodeURIComponent(targets) + "&operate=adduser",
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
								sendRequest();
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
			showTransferDlg(targets,processInstId,"CLIENT_BPM_TASK_TRANSFER_USER_DATA",sendRequest);
		}
	} else {
		sendRequest();
	}
}