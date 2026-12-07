/*!
 * =====================================================
 * AWS表单办理时刻运行库文件
 * v1.0 (http://www.actionsoft.com.cn)
 * 发布后文件名：client.bpm.task.exec.performer.common.js
 * =====================================================
 */
var autoSendTime = formRuntimeParam.autoSendTime * 1000;
var isAutoSend = formRuntimeParam.isAutoSend;
var singleUserSelected = formRuntimeParam.singleUserSelected == undefined ? false : formRuntimeParam.singleUserSelected;
var userDisabled = false;
var isSingle = false;
if (parent.$("#isMobile").val() == "true") {
	document.write("<script type='text/javascript' src='../commons/plug-in/mui/js/mui.min.js'></script>");
	document.write("<script type='text/javascript' src='../commons/plug-in/mui/js/mui.indexedlist.js'></script>");
	document.write("<link rel='stylesheet' type='text/css' href='../commons/plug-in/mui/css/mui.min.css'/>");
	document.write("<link rel='stylesheet' type='text/css' href='../commons/plug-in/mui/css/mui.indexedlist.css'/>");
	document.write("<link rel='stylesheet' type='text/css' href='../commons/plug-in/mui/css/mui.send.css'/>");
	document.write("<link rel='stylesheet' type='text/css' href='../apps/_bpm.portal/css/client.bpm.form.mobile.common.css'/>");
	document.write("<script type='text/javascript' src='../apps/_bpm.portal/js/client.bpm.form.mobile.execute.js?v=6.3.1.0626'></script>");
	parent.$.mask();
	parent.$(".window-mask").css("height", screen.height + "px");
	//parent.$("#dialog_toolbar_extend_btn_action_page_frame_mobile").height(0);
}

function initSingleUser(isMobile) {
	//根据参数控制是否默认选中单人办理的时候
	var selector = isSingle ? "radio" : "checkbox";
	var humanSelector = isMobile == 'false' ? "#humanPerformerSpan,#potentialOwnerSpan" : "#personsSpan";
	var checkBoxs = $(humanSelector).find("input[type=" + selector + "]");
	if (checkBoxs.length == 1) {
		if (singleUserSelected) {
			var checkBox = checkBoxs[0];
			if (!$(checkBox).is(':checked')) {
				$(checkBox).check("option", "checked", true);
				if (isMobile == 'true') {
					$("<span class='mui-user-op_img mobile-default-selected'></span>").insertBefore($(checkBox));
				}
				//如果设置设置了自动发送则强制设置为true，否则不设置
				if (formRuntimeParam.isAutoSend) {
					isAutoSend = true;
				}
			}
		} else {
			isAutoSend = false;
		}
	} else {
		// 候选人大于一人，并且是单选时，不自动发送
		if (isSingle) {
			isAutoSend = false;
		}
	}
}

function initAddress(choiceType) {
	var advModelOpt = {
		callback: null,
		isAddTeam: true,
		filter: {
			addressType: "user",//地址簿类型
			isAdvMode: true,//是否启用高级模式
			isAddTeam: true,
			addressSetting: {
				rootDetpId: "",
				isDisplayMap: true,
				isMapFormat: true,
				isDisplayOtherMap: false,
				layerFrom: "",
				layerTo: "",
				range: "department|position|role|team",//department:仅显示部门； role:仅显示角色；team:仅显示团队
				delimiter: " ",
				choiceType: choiceType,//single:单选; multiple:多选
				leafType: "user"//,//叶子节点类型,user:用户; dept:部门
				// filterClass: filterClass//过滤事件
			},
			sourceField: "UID",
			targetField: "participantsAddress"
		},
		valueType: 0, //0:aliasname; 1:uid; 2:username
		separator: " ", //逗号 空格……分隔符
		inDialog: true, //是否在dialog内部
		target: null, //回填对象
		isGrid: false, //在grid中打开
		gridId: "", //初始化grid的jquery对象
		gridRowIndx: 0//grid行索引
	};
	if (choiceType == "single") {
		var defaultPersion = $("#participantsAddress").val().split(" ");
		if (defaultPersion.length > 1) {
			$("#participantsAddress").val(defaultPersion[0])
		}
	}
	if (addressSetting && addressSetting.range) { // 执行自定义办理人
		var opt = {
			filter: {
				addressSetting: addressSetting,
				companyList: addressSetting.companyList
			},
			inDialog: true
		};
		if (filterClass != "") {
			opt.filter.addressSetting.filterClass = filterClass;
		}
		opt = $.extend(true, advModelOpt, opt);
		opt.filter.processInstId = $("input[name='processInstId']").val();
		opt.filter.taskInstId = $("input[name='taskInstId']").val();
		if (addressSetting.readonly) {
			$("#participantsAddress").attr("readonly", true);
		}
		$("#participantsAddress").address(opt);
	} else {
		advModelOpt.filter.processInstId = $("input[name='processInstId']").val();
		advModelOpt.filter.taskInstId = $("input[name='taskInstId']").val();
		if (JSON.stringify(addressSetting) != "{}") {
			advModelOpt.filter.addressSetting = $.extend(true, advModelOpt.filter.addressSetting, addressSetting);
		}
		var titleWidth = $("#titleTR input").width();
		$("#titleTR input").width(titleWidth); //100%变成固定px值
		$("#participantsAddress").width(titleWidth);
		$("#participantsAddress").address(advModelOpt); // 使用默认配置
	}
}

$(function () {
	isSingle = $("#loopCardinality").val() == "1";
	var isMobile = $("#isMobile").val();
	if (isAutoSend == undefined) {
		isAutoSend = true;
	}
	$("#appId").val(parent.$("#appId").val());
	//如果候选人没有，不显示这一选项
	parent.enableAll();
	if (isMobile == 'false') {
		var choiceType = "single";
		//PC端逻辑
		if ($("#loopCardinality").val() != "1") {//参与者一人时，地址簿为单选模式
			$("#selectButtonGroup").show();
			choiceType = "multiple";
		}
		parent.$("#dialog_toolbar_action").show();
		$("#mobile-div").remove();
		if ($.trim($(potentialOwnerSpan).text()) == '') {
			$("#potentialOwnerTR").hide();
		}
		if (!parent.AWSTaskExec.execBatchTask) {
			parent.$.simpleAlert("close");
		}
		parent.$.mask();
		parent.$("#BTN_Default_Action").text(发送);
		parent.$("#BTN_Default_Action").attr("onclick", "dialog_toolbar_action_page_frame_send();return false;");
		if ($("#participantsAddress:visible").length > 0) {
			var sid = document.getElementsByName("sid").value;
			var url = "./jd?sid=" + (sid ? sid : document.getElementsByName("sid")[0].value) + "&cmd=CLIENT_COMMON_LIVESEARCH_DATA_JSON&param1=processInstId&param2=" + $("input[name='processInstId']").val() + "&opt=" + {searchAppendSpace: true, valueField: "displayField", listHeight: 140};
			new LiveSearch("participantsAddress", document.getElementsByName('sid').value, {searchAppendSpace: true, valueField: "displayField", listHeight: 140}, url);
			setTimeout(function () {
				initAddress(choiceType);
			}, 50);
			$("#humanPerformerSpan").css({
				"overflow-y": "visible"
			});
		}
		initCheckEvent();
		//计算高度
		var initHeight = function () {
			$("#humanPerformerSpan").height($("#humanPerformerSpan").height() + 1);
			$("#potentialOwnerSpan").height($("#potentialOwnerSpan").height() + 1);
			// var wheight = document.documentElement.clientHeight;
			var wheight = $(window).height();
			$("#performerContent").height(wheight - $("div.awsui-toolbar").outerHeight() - 25);
			IEOrEdgeScroll($("#performerContent"));
		}
		if ($.browser.isIE8) {
			setTimeout(function () {
				initHeight();
			}, 5);
		} else {
			initHeight();
		}
		if (window.isDefaultSelected == undefined) {
			isAutoSend = false;
		} else {
			if (window.isDefaultSelected == false) {
				isAutoSend = false;
			}
		}
		initSingleUser(isMobile);
		if (formRuntimeParam.notFindUserManualSelect === true) {
			if ($("#humanPerformerSpan").length > 0 && trim($("#humanPerformerSpan").text()) == '' && $("#potentialOwnerSpan").length > 0 && trim($("#potentialOwnerSpan").text()) == '') {
				//如果执行人和候选人都没有，显示手动选择的地址簿
				$("#humanPerformerSpan").height(30);
				$("#humanPerformerSpan").css({
					"width": "100%",
					"padding": 0,
					"overflow": "hidden"
				});
				var img = "<span class=\"awsui-iconfont\" style=\"font-size:16px;font-weight:bold;color:#ee9930;cursor: pointer;\" onclick='showErrorReport()'>&#58905;</span>";
				$("#humanPerformerTR").children("td:first").append(" ").append(img);
				var address = $("<input type='text' id='participantsAddress' name='participantsAddress' class='txt' value=''/>");
				$("#humanPerformerSpan").append(address);
				$("#humanPerformerTR").show();
				var choiceType = $("#loopCardinality").val() == "1" ? "single" : "multiple";
				if (parent.$("#securityLayer") && parent.$("#securityLayer").length > 0 && parent.$("#securityLayer").attr("ishighsec") == 'true') {
					filterClass = 'com.actionsoft.bpms.commons.model.HighSecurityLevelFilter';
					$("#appId").val(parent.$("#appId").val());
				}
				setTimeout(function () {
					initAddress(choiceType);
				}, 5);
				var initWidth = function () {
					$("#humanPerformerSpan").css({
						"width": $("#humanPerformerSpan").parent().width() + 15
					});
				}
				if ($.browser.isIE8) {
					setTimeout(function () {
						initWidth();
					}, 10);
				} else {
					initWidth();
				}
				$("#selectButtonGroup").hide();
			}
		}
		// 如果是候选人显示，并且有单选按钮的人员，则显示清除按钮
		if ($("#potentialOwnerTR").is(":visible") && $("#potentialOwnerSpan input[type=radio]:enabled").length > 0) {
			$("#btn_clear").removeClass("hide");
		}
	} else {
		if (isAutoSend) {
			mobileMask();
		}
		$("#mobile-div").show();
		$("#pc-div").remove();
		parent.$("#send_nav").show();
		if (trim($("#personsSpan").text()) == '') {
			if (formRuntimeParam.notFindUserManualSelect === true) {
				var choiceDiv = "<div style='float:left;'><span class=\"mui-icon mui-icon-plus\" id=\"addPerson\" style='font-size:60px;' onclick=\"choosePerson('','')\"></span></div>"
				$("#personsSpan").html(choiceDiv);
				var address = $("<input type='hidden' id='participantsAddress' name='participantsAddress' class='txt' value=''/>");
				$("#personsSpan").append(address);
			} else {
				if ($("#notFindUser").length > 0) {
					$("#notFindUser").show();
					$("#send-button").attr("disabled", "disabled");
					$("#send-button").addClass("disable");
				}
			}
		}
		var throttle = function (handler, wait) {
			var lastTime = 0;
			return function () {
				var nowTime = new Date().getTime();
				if (nowTime - lastTime > wait) {
					handler.apply(this, arguments);
					lastTime = nowTime;
				}
			}
		}
		var sendf = function () {
			mobileMask();
			disableAll();
			send();
		}
		document.getElementById('send-button').addEventListener('tap', throttle(sendf, 10000), false);
		// $("#send-button").off("tap").on("tap", function () {
		// 	mobileMask();
		// 	disableAll();
		// 	send();
		// });
		parent.$.simpleAlert("close");
		initSingleUser(isMobile);
		var users = $("input[type='checkbox']");
		if (isSingle) {
			users = $("input[type='radio']");
		}
		for (var i = 0; i < users.length; i++) {
			var checkBox = users[i];
			if ($(checkBox).attr("disabled")) {
				userDisabled = true;
			}
			if (!$(checkBox).is(':checked')) {//默认不选中
				isAutoSend = false;
				$("#mobile-mask").remove();
				$("<span class='mui-user-op_img'></span>").insertBefore($(checkBox));
			} else {//默认选中
				$(checkBox).attr("checked", "checked");
				$(checkBox).check("option", "checked", true);
				if ($(checkBox).siblings("span").length == 0) {
					$("<span class='mui-user-op_img mobile-default-selected'></span>").insertBefore($(checkBox));
				}
			}
		}
		if (!isSingle) {
			$('#deleteTitle').html('(' + 点击头像可勾选或者取消勾选办理人 + ')');
			$("#autoSendProcess").parent().hide();//隐藏自动发送
		}
		if (userDisabled) {
			$("#deleteTitle").hide();
		}
		parent.$("#dialog_toolbar_extend_btn_action_page_frame_mobile").height($("#mobile-div").height());
		var height = screen.height - $("#mobile-div").height();
		var mobileH = $("#mobile-div").height();
		var minHei = mobileH;
		if (mobileH > screen.height - 250) {
			minHei = screen.height - 250;
		}
		$("#mobile-div").css("min-height", minHei + "px");
		parent.$(".window-mask").css("height", height + "px");
		$("#mobile-choose-user").css("max-height", (screen.height - 220) + "px");
	}
	if (isAutoSend) {
		setTimeout("autoSend()", 200);
	}
	//批量办理时隐藏关闭按钮
	if (isMobile && $("#isBatch").val() == "1") {
		$("#sendDiv").find('.mui-icon-cancel').hide();
	}
	//批量办理
	if (parent.$('#multypleTaskUser').length > 0) {
		if ($(parent.$('#multypleTaskUser')).prop('checked')) {
			var participants = parent.$("#taskUsers").val();
			if (participants.length > 0) {
				var userArr = participants.split(" ");
				var addressUser = '';
				var boboxIndex = '';
				for (var i = 0; i < userArr.length; i++) {
					var attr = "checkbox";
					if ($("#loopCardinality").val() == "1") {
						attr = "radio";
					}
					var humanSelector = $("#isMobile").val() == 'false' ? "#humanPerformerSpan,#potentialOwnerSpan" : "#personsSpan";
					var flag = false;
					$(humanSelector).find("input[type=" + attr + "]").each(function (index, element) {
						if (userArr[i] == element.defaultValue) {
							flag = true;
							$(element).check("option", "checked", true);
							boboxIndex += index + '_index' + ",";
						} else {
							if (boboxIndex.indexOf(index + "_index") < 0) {
								$(element).check("option", "checked", false);
							}
						}
					});
					if (!flag) {
						addressUser += userArr[i] + " ";
					}
				}
				if (addressUser.length > 0) {
					$('#participantsAddress').val($.trim(addressUser));
				}
			}
		}
	}
});

function mobileMask() {
	if ($("#mobile-mask").length == 0) {
		$("body").append("<div id='mobile-mask' style='top:0;left:0;width:10000px;height:10000px;position: fixed;z-index: 1000;'></div>")
	}
	$("#mobile-mask").off("tap").on("tap", function (event) {
		breakClick(false);
		event.stopPropagation();
	});
}

function initCheckEvent() {
	$("#humanPerformerSpan,#potentialOwnerSpan").find("input[type='checkbox']").on("ifChecked", function () {
		checkSelectCount(frmMain, false);
	});
}

function IEOrEdgeScroll($obj) {
	var agent = navigator.userAgent.toLowerCase();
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

function showErrorMsg(r) {
	var isMobile = $("#isMobile").val();
	var container = isMobile == "true" ? parent : window;
	var msg = r.msg;
	if (msg.indexOf("(errorCode") > 0) {
		msg = msg.substring(0, msg.lastIndexOf("(errorCode"));
	}
	if (r.data.BPMNErr) {
		container.awsui.MessageBox.alert("", msg);
	} else {
		container.$.simpleAlert(msg, r.result);
	}
}

function checkSelectCount(form, isAuto) {
	var isMobile = $("#isMobile").val();
	var container = isMobile == "true" ? parent : window;
	var selectList = selectChecked(form);
	if (form.participantsAddress) {//路由方案1使用
		var tmp2 = $.trim(selectList);
		var tmp1 = form.participantsAddress.value.trim();
		var tmp3 = tmp1 + " " + tmp2;
		tmp3 = $.trim(tmp3);
		if (tmp1 == '' && tmp2 == '') {
			container.$.simpleAlert(办理人不允许为空, "info");
			enableAll();
			return false;
		}
		form.participants.value = tmp3;
	} else {//其余路由方案判断处理
		var tmp = $.trim(selectList);
		if (tmp == '') {
			container.$.simpleAlert(办理人不允许为空, "info");
			enableAll();
			return false;
		}
		form.participants.value = tmp;
	}
	var performerSum = 0;
	var participants = form.participants.value.replace(/<[^>]+>/g, "");
	var tmp_array = participants.split(" ");
	for (var i = 0; i < tmp_array.length; i++) {
		if (tmp_array[i] != '') {
			performerSum++;
		}
	}
	var muli = 0;
	if (form.loopCardinality.value.length > 0) {
		muli = new Number(form.loopCardinality.value);
		if (muli >= 0 && performerSum > muli) {
			if (isAuto) {
				breakClick(true);
			}
			container.$.simpleAlert(该节点只允许指定 + form.loopCardinality.value + 个人办理, "info");
			return false;
		}
	}
	return true;
}

function send() {
	completeTask(frmMain, 'CLIENT_BPM_TASK_TRANSACT_COMPLETE_TASK', false);
}

function completeTask(form, mycmd, isAuto) {
    try {
        wpsNpsEvent('approve_click','',wpsNpsFuncParam,'','',wpsNpsModuleParam,wpsNpsKey2Param);
    } catch (e) {
    }
	var isMobile = $("#isMobile").val();
	var container = isMobile == "true" ? parent : window;
	form.action = "./w";
	form.cmd.value = mycmd;
	form.target = "_self";
	if (form.title.value == '') {
		container.$.simpleAlert(任务标题不允许为空, "info");
		enableAll();
		return false;
	}
	if (checkSelectCount(form, isAuto) == false) {
		enableAll();
		return;
	}
	//工具栏和办理窗口模式
	if (parent.$("#commentPositionType").val() == "3" && checkCommentAndFiles() == false) {
		enableAll();
		return false;
	}

	function hideCloseButton() {
		try {
			if (parent.$("#dialog_toolbar_action").is(":visible")) {
				parent.$("#dialog_toolbar_action").children(".awsui-public-box-close").hide();
			}
		} catch (e) {
		}
	}

	function showCloseButton() {
		try {
			if (parent.$("#dialog_toolbar_action").is(":visible")) {
				parent.$("#dialog_toolbar_action").children(".awsui-public-box-close").show();
			}
		} catch (e) {
		}
	}

	if (isMobile == undefined || isMobile == 'false' || isMobile == '') {
		//priority
		$("input[name='priorityUI']").each(function () {
			if ($(this).prop("checked")) {
				form.priority.value = $(this).val();
			}
		});
		form.isShortMessage.value = 0;//已经作废
		parent.AWSFormMainUI.disableButton();
		hideCloseButton();
	} else {
		form.priority.value = 1;
	}
	var data = {};//$('#frmMain').serialize();
	data.sid = $("#sid").val();
	data.cmd = mycmd;
	data.processInstId = $("#processInstId").val();
	data.taskInstId = $("#taskInstId").val();
	data.priority = form.priority.value;
	data.activityDefId = $("#activityDefId").val();
	data.participants = form.participants.value;
	data.title = $("input[name='title']").val();
	data.isBranchValue = $("#isBranchValue").val();
	var param = {};
	var notifyType = "";
	if (isMobile == 'false' && $("#isShortMessageContent").is(":visible")) {
		$("#isShortMessageContent").find("input[type=checkbox]").each(function (index, element) {
			if (true == element.checked) {
				notifyType += " " + element.value;
			}
		});
		param.notifyType = $.trim(notifyType);
		param.notifyContent = $("#notifyContent").val();
	}
	//判断是否处于实例运行管理界面中
	try {
		if (parent.DM && typeof (parent.DM.init) == "function") {
			param.from = "PRM";
		}
	} catch (e) {
	}
	//判断是否是特事特办场景
	try {
		param.isUrge = $("#isUrge").val();
	} catch (e) {
	}
	if (parent.$("#commentPositionType").val() == "3") {
		var comment = jQuery("#ActionsoftCommentZone textarea[name='msg']").val();
		var commentId = jQuery("#ActionsoftCommentZone input[id='commentId']").val();
		var commentOption = $('input.awsui-radio[name=commentOption]:checked').val();
		var hasFiles = $("#DOM_AWS_OPINION_MSG_FilesTable .comment_file_item").length > 0;
		if (typeof (comment) != "undefined" && comment != "") {
			param.msg = comment;
		}
		if (typeof (hasFiles) != "undefined") {
			param.hasFiles = hasFiles;
		}
		if (typeof (commentId) != "undefined"){
			param.commentId = commentId;
		}
		if (typeof (commentOption) != "undefined"){
			param.commentOption = commentOption;
		}
		param.processDefId = $("#processInstId").val();
		param.isCommentCreate = false;
		param.setComments = $("#setCommon").prop("checked");
		param.isTransact = true;
	}
	var transfer = {};
	var processInstId = $("#processInstId").val();
	var targets = form.participants.value;
	if (!isAuto) {
		try {
			showTransferDlg(targets, processInstId, "CLIENT_BPM_TASK_TRANSFER_USER_DATA", completeTaskConfirm);
		} catch (e) {
		}
	} else {
		completeTaskConfirm();
	}

	function completeTaskConfirm(transferUserArray) {
		if (typeof (transferUserArray) != "undefined" && transferUserArray.length > 0) {
			var participants = targets.split(" ");
			for (var i = 0; i < participants.length; i++) {
				$.each(transferUserArray, function (index, transferUser) {
					if (transferUser.firstUserId == participants[i]) {
						transfer[transferUser.transferUserId] = transferUser.firstUserId;
						participants[i] = transferUser.transferUserId;
					}
				})
			}
			data.participants = participants.join(" ");
			param.transfer = transfer;
		}
		data.param = encodeURIComponent(awsui.encode(param));
		awsui.ajax.request({
			url: './jd',
			data: data,
			type: "POST",
			alert: false,
			success: function (r) {
				if (r.result == "ok") {
					$('#showProcessTitle').html(系统已经自动发出);
					//统一调整到一个地方处理
					parent.AWSTaskExec.alertMessageAndCloseWindow(r.data.processInstId, r.data.taskInstId, r.msg, r.data.type);
                    try {
                        wpsNpsEvent('approve','',wpsNpsFuncParam,'','',wpsNpsModuleParam,wpsNpsKey2Param);
                    } catch (e) {
                    }
				} else {
					//错误情况处理
					if (isMobile == undefined || isMobile == 'false' || isMobile == '') {
						container.$.simpleAlert("close");
						parent.AWSFormMainUI.enableButton();
						showCloseButton();
					} else {
						$("#mobile-mask").remove();
						enableAll();
					}
					showErrorMsg(r);
				}
			}
		});
		return false;
	}
}

//自动办理时出现错误，展示错误信息使用
function showErrorReport() {
	if (formRuntimeParam.notFindUserManualSelect === true) {
		$.simpleAlert(notFindUserInfo, "info", "no");
	} else {
		$("#AUTO_ERROR").toggle();
		$("#mobile-choose-user").toggle();
		$("#mobile-autosend-msg").toggle();
		$("#mobile-cut-div").toggle();
		$("#mobile-send-button").toggle();
		parent.$("#dialog_toolbar_extend_btn_action_page_frame_mobile").height($("#mobile-div").height());
	}
}

function autoSend() {
	if (frmMain.participantsAddress) {//路由方案1时
		var tmpStr1 = frmMain.participantsAddress.value.replace(/<[^>]+>/g, "");
		var selectList = selectChecked(frmMain);
		var tmpStr2 = $.trim(selectList);
		if (tmpStr1 == '' && tmpStr2 == '') {
			return;
		}
	} else {//其余路由方案判断
		if ($("#notFindUser").is(":hidden")) {
			if (!checkSelectCount(frmMain, isAutoSend)) {
				return;
			}
		}
		var selectList = selectChecked(frmMain);
		var tmpStr = $.trim(selectList);
		if (tmpStr == '') {
			return;
		} else {
			//移动端自动发送禁用发送等按钮
			if ($("#isMobile").val() == "true" || $("#isMobile").val() == true) {
				disableAll();
			}
		}
	}
	parent.AWSFormMainUI.disableButton();
	if (autoSendTime == 0) {
		completeTask(frmMain, 'CLIENT_BPM_TASK_TRANSACT_COMPLETE_TASK', true);
	} else {
		//开始处理自动发送的动画
		$('#autoSendProcess').show();
		if ($("#showProcessTitle").length > 0) {
			var msg = 将在xxx秒钟内自动发送点击页面暂停;
			$('#showProcessTitle').html("<font color='blue'>" + msg.replace("xxx", autoSendTime / 1000) + "</font>");
			parent.$("#BTN_Default_Close").tooltip({bordercolor: "#ff0000", color: "#ff0000", text: 点击可取消发送, autoClose: true, delay: autoSendTime});
			parent.$("#BTN_Default_Close").removeAttr("disabled");
			parent.$("#BTN_Default_Close").removeClass("disable");
			parent.$("#BTN_Default_Close").removeAttr("onclick");
			parent.$("#BTN_Default_Close").off("click").on("click", function () {
				breakClick(false);
			});
		}
		//初始化processbar的宽度
		$(".send-main-form-process").hide().css({
			width: "0px"
		});
		if (formRuntimeParam.isAnimate === false) {
			var delay = autoSendTime / 1000;
			window.autoSendId = setInterval(function () {
				if (delay > 1) {
					delay--;
					var msg = 将在xxx秒钟内自动发送点击页面暂停;
					$('#showProcessTitle').html("<font color='blue'>" + msg.replace("xxx", delay) + "</font>");
				} else {
					completeTask(frmMain, 'CLIENT_BPM_TASK_TRANSACT_COMPLETE_TASK', true);
				}
			}, 1000);
		} else {
			$(".send-main-form-process").show().animate({
				width: $(window).width() + "px"
			}, autoSendTime, function () {
				completeTask(frmMain, 'CLIENT_BPM_TASK_TRANSACT_COMPLETE_TASK', true);
			});
		}
	}
}

function breakClick(isError) {
	window.clearInterval(window.autoSendId)
	$("#mobile-mask").remove();
	enableAll();
	$('#autoSendProcess').show();
	if ($("#showProcessTitle").html().length > 0) {
		var msg = "";
		if (isError) {
			msg = 自动发送被中止;
		} else {
			msg = 已暂停自动发送请按发送按钮手动发送给办理者;
		}
		parent.$("#BTN_Default_Close").off("click").on("click", function () {
			window.parent.$('#dialog_toolbar_action').dialog('close');
			parent.$('#BTN_Default_Close').attr("onclick", "$('#dialog_toolbar_action').dialog('close');return false;");
			return false;
		});
	}
	$(".send-main-form-process").stop();
	$(".send-main-form-process").hide();
	$('#showProcessTitle').fadeOut(autoSendTime);
	if ($("#isMobile").val() != 'true') {
		parent.AWSFormMainUI.enableButton();
	}
	return false;
}

//选择勾选的地址
function selectChecked(form) {
	var x = "";
	var attr = "checkbox";
	if ($("#loopCardinality").val() == "1") {
		attr = "radio";
	}
	var humanSelector = $("#isMobile").val() == 'false' ? "#humanPerformerSpan,#potentialOwnerSpan" : "#personsSpan";
	$(humanSelector).find("input[type=" + attr + "]").each(function (index, element) {
		if (true == element.checked) {
			x = (x + " " + element.value);
		}
	});
	return x;
}

//全选或全不选
function selectAllAddress(isSelect) {
	if (isSelect) {
		$("#humanPerformerSpan input[type=checkbox]:enabled").check("option", "checked", true);
		$("#potentialOwnerSpan input[type=checkbox]:enabled").check("option", "checked", true);
	} else {
		$("#humanPerformerSpan input[type=checkbox]:enabled").check("uncheck");
		$("#potentialOwnerSpan input[type=checkbox]:enabled").check("uncheck");
	}
}

//清除单选
function clearRadioAddress() {
	$("#potentialOwnerSpan input[type=radio]:enabled").check("uncheck");
}

document.oncontextmenu = function () {
	breakClick(false);
};
document.onclick = function () {
	breakClick(false);
};

function checkCommentAndFiles() {
	var isMobile = $("#isMobile").val();
	var container = isMobile == "true" ? parent : window;
	var opinionOptionRequired = $("#msg").parent().hasClass("required");
	var msg = $.trim($("#msg").val());
	var opinionFileRequired = $("#commentFilesBtn").parent().hasClass("required");
	var hasFiles = $("#DOM_AWS_OPINION_MSG_FilesTable .comment_file_item").length > 0;
	if (opinionOptionRequired == true && msg != undefined && msg.length == 0) {
		container.$.simpleAlert("close");
		if (typeof (WebOffice2015) == "function") {
			$("#msg").focus();
			$.simpleAlert("意见留言不允许为空", "info", {model: true});
		} else {
			$("#msg").focus();
			$.simpleAlert("意见留言不允许为空", "info");
		}
		enableAll();
		return false;
	}
	if (opinionFileRequired == true && !hasFiles) {
		container.$.simpleAlert("close");
		if (typeof (WebOffice2015) == "function") {
			container.$.simpleAlert("请为审核意见上传附件", "info", {model: true});
		} else {
			container.$.simpleAlert("请为审核意见上传附件", "info");
		}
		enableAll();
		return false;
	}
	return true;
}
