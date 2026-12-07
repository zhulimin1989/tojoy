document.write('<script type="text/javascript" src="../apps/_bpm.platform/js/console.m.process.bpmn.designer.properties.tools.js?v=' + aws_js_version + '"></script>');//版本号再awsui.js中定义
jQuery(document).ready(function () {
	var commonHide = function () {
		$(".toolbar").show();
		$("#designer_viewport").removeClass("readonly");
		$(".pal_lock").hide();
		$("#navigation_view").css({
			top: "0px"
		});
		$("#dock_zoom").remove();
		$('.dock_view_history').addClass('dock_view_history_right');
		$("#toolbar-import,#toolbar-activityNo,.list_pagesize").remove();
	};
	try {
		if (typeof PALProcessLockState != "undefined" && PALProcessLockState) {
			commonHide();
			$("#dock").show();
			$("#pal_bpmn_toolbar").show();
			$("#toolbar-data-attr").addClass("disabled");
			$(".pal_hide,#designer_contextmenu .devider,.readonlyHide").remove();
		}
	} catch (e) {
	}
	try {
		if (typeof isReadOnlyAppAuth != "undefined" && isReadOnlyAppAuth) {
			commonHide();
			$("#dock").show();
			// $("#dock").remove();
			$("#toolbar-data-attr").addClass("disabled");
			$(".pal_hide,.readonlyAuth_hide,#designer_contextmenu .devider,.delButton,.messageDelBtnCls").remove();
			$("select").next().find(".select2-selection").off("keydown");
		}
	} catch (e) {
	}
	try {
		if ($(".prop-container.wholeLine").length > 0) {
			var w = $(".prop-container.wholeLine").eq(0).width();
			if ($(".prop-container .item-left").length > 0) {
				var itemLW = $(".prop-container .item-left").eq(0).width();
				$(".prop-container.wholeLine .item-left").width(itemLW + 1);
				$(".prop-container.wholeLine .item-right").width(w - itemLW);
			}
		}
	} catch (e) {
	}
	try {
		initDataAttrGridData();
	} catch (e) {
		awsProperties = {name: "AWSProperties", type: "string", value: "", category: "default"}
	}
	try {
		initRT();
	} catch (e) {
	}
});
var NeedToConfirm = true;
var ConfirmIds = ["butName", "action", "className"];
var ConfirmValues = [];
var ConfirmText = 如果离开本页面所做的更改将会丢失;

function changeTab(indx) {
	if (processDefVersionId == "") {
		$.simpleAlert("请先保存流程", "info", 2000);
		return;
	}
	if (indx == 2) {
		window.location.href = "./w?sid=" + $("#sid").val() + "&cmd=CONSOLE_PRM_PORTAL_OPEN&openType=process&processDefVersionId=" + process.processDefId;
	} else {
		window.location.href = "./w?sid=" + $("#sid").val() + "&cmd=com.actionsoft.apps.coe.bpa_console_process&processDefVerId=" + window.processDefVersionId;
	}
}

function confirmWhenExit() {
	if (NeedToConfirm) {
		for (var i = 0; i < ConfirmValues.length; i++) {
			var elem = jQuery("#" + ConfirmIds[i]).get(0);
			if (elem) {
				if ((elem.type == 'checkbox' || elem.type == 'radio') && ConfirmValues[i] != elem.checked) {
					return ConfirmText;
				} else if (!(elem.type == 'checkbox' || elem.type == 'radio') && elem != ConfirmValues[i]) {
					return ConfirmText;
				}
			}
		}
	}
}

//设置默认连线样式
function setDefaultLineStyle() {
	var id = $("#defaultSequenceFlow").val();
	var lineList = $("#defaultSequenceFlow option");
	var style = {};
	style.beginArrowStyle = "none";
	style.endArrowStyle = "solidArrow";
	lineList.each(function (i) {
		var v = $(this).val();
		if (v) {
			setLineStyle(v, style);
		}
	});
	if (id) {
		style.beginArrowStyle = "cross";
		style.endArrowStyle = "solidArrow";
		setLineStyle(id, style);
	}
}

//设置连线样式
function setLineStyle(id, style) {
	parent.Designer.setLineStyleById(id, style);
}

function setConfirmExitArrays() {
	for (var i = 0; i < ConfirmIds.length; i++) {
		var elem = jQuery("#" + ConfirmIds[i]).get(0);
		if (elem) {
			if (elem.type == 'checkbox' || elem.type == 'radio') {
				ConfirmValues[i] = elem.checked;
			} else {
				ConfirmValues[i] = elem.value;
			}
		}
	}
}

var dataAttrs = [];
var awsProperties;
var index = -1;

function initDataAttrGridData() {
	var node = parent.Utils.getSelected()[0];
	if (node == undefined && parent.currentNode != undefined) {
		node = parent.currentNode;
	}
	if (node) {
		dataAttrs = node.dataAttributes;
		for (var i = 0; i < dataAttrs.length; i++) {
			var attr = dataAttrs[i];
			var name = attr.name;
			if (name == "AWSProperties") {
				awsProperties = attr;
				break;
			}
		}
	}
	if (!awsProperties) {
		awsProperties = {name: "AWSProperties", type: "string", value: "", category: "default"};
	}
}

function initTaskNotifyConfig() {
	var notifyConfig = {};
	var taskReceived = [];
	var taskCC = [];
	var emailNotifyType = $("#emailNotifyType").val();
	if (emailNotifyType == 2 || emailNotifyType == 3) {
		if ($("input[name='start-messageType']:checked").length > 0) {
			$("input[name='start-messageType']:checked").each(function () {
				var notify = {};
				notify.notifyType = $(this).val();
				if ($(this).val() == "mail") {
					notify.templateId = $("input[name='start_mailradiogroup']:checked").val();
				} else if ($(this).val() == "message") {
					notify.templateId = $("input[name='start_smsradiogroup']:checked").val();
				}
				taskReceived.push(notify);
			});
		}
	}
	if ($("input[name='taskcc-messageType']:checked").length > 0) {
		$("input[name='taskcc-messageType']:checked").each(function () {
			var notify = {};
			notify.notifyType = $(this).val();
			if ($(this).val() == "mail") {
				notify.templateId = $("input[name='taskcc_mailradiogroup']:checked").val();
			} else if ($(this).val() == "message") {
				notify.templateId = $("input[name='taskcc_smsradiogroup']:checked").val();
			}
			taskCC.push(notify);
		});
	}
	notifyConfig.taskReceived = taskReceived;
	notifyConfig.taskCC = taskCC;
	$("#notifyConfig").val(awsui.encode(notifyConfig));
}

function initProcessNotifyConfig() {
	var notifyConfig = {};
	var taskReminder = [];
	if ($("input[name='process-messageType']:checked").length > 0) {
		$("input[name='process-messageType']:checked").each(function () {
			var notify = {};
			notify.notifyType = $(this).val();
			if ($(this).val() == "mail") {
				notify.templateId = $("input[name='process_mailradiogroup']:checked").val();
			} else if ($(this).val() == "message") {
				notify.templateId = $("input[name='process_smsradiogroup']:checked").val();
			}
			taskReminder.push(notify);
		});
	}
	notifyConfig.taskReminder = taskReminder;
	$("#notifyConfig").val(awsui.encode(notifyConfig));
}

function getProperties(propertyType, processDefId) {
	//邮件模板
	if ($("#isStartNotifyTmp").prop("checked") == false) {
		$("#emailNotifyType").val("0");
	} else {
		if ($("#tplloginBtn").prop("checked") == true) {
			$("#emailNotifyType").val("2");
		} else {
			$("#emailNotifyType").val("3");
		}
	}
	if ($("#start_notifyTpl input[name='start_mailradiogroup']:checked").length > 0) {
		var mailId = $("#start_notifyTpl input[name='start_mailradiogroup']:checked").val();
		$("#emailNotifyTemplate").val(mailId);
	} else {
		$("#emailNotifyTemplate").val("");
	}
	var formInputArray = document.getElementById('frmMain').elements;
	switch (propertyType) {
		case "process" :
			if (!checkProcessProperties()) {
				return false;
			}
			initProcessNotifyConfig();
			initRT();
			initDataTrigger();
			initVar();
			initSignal();
			initMessage();
			initCancelUserTask();
			setExtendProperty();
			setProcessTitle();
			//获取不允许撤销节点并赋值
			var val = ($("#cancelProcessExclusiveActivitiesInput").val() || []).join(",");
			$("#checkedUserTaskIdsInput").val(val);
			$("#cancelProcessExclusiveActivities").val(val);
			var frmMainStr = getJsonStr(formInputArray);
			if (frmMainStr == false) {
				return false;
			}
			var frmStartupStr = getJsonStr(document.getElementById('frmStartup').elements);
			if (frmStartupStr == false) {
				return false;
			}
			return frmMainStr.substring(0, frmMainStr.length - 1) + ',' + frmStartupStr.substring(1, frmStartupStr.length);
			break;
		case parent.BPMN_TYPE_START_EVENT :
			break;
		case parent.AWS_ELEMENT_START_EVENT_MESSAGE_EVENT_DEFINITION:
			if (initMessageEvent() === false) {
				return false;
			}
			return getJsonStr(formInputArray);
			break;
		case parent.AWS_ELEMENT_START_EVENT_TIMER_EVENT_DEFINITION :
			getFrmTimerAttr();
			return getJsonStr(formInputArray);
			break;
		case parent.AWS_ELEMENT_START_EVENT_SIGNAL_EVENT_DEFINITION :
			if (beforeSend() === false) {
				return false;
			}
			return getJsonStr(formInputArray);
			break;
		case parent.AWS_ELEMENT_INTERMEDIATE_CATCH_EVENT_TIMER_EVENT_DEFINITION :
			getFrmTimerAttr();
			return getJsonStr(formInputArray);
			break;
		case parent.AWS_ELEMENT_INTERMEDIATE_CATCH_EVENT_MESSAGE_EVENT_DEFINITION :
			if (initMessageEvent() === false) {
				return false;
			}
			return getJsonStr(formInputArray);
			break;
		case parent.AWS_ELEMENT_INTERMEDIATE_CATCH_EVENT_SIGNAL_EVENT_DEFINITION :
			if (beforeSend() === false) {
				return false;
			}
			return getJsonStr(formInputArray);
			break;
		case parent.AWS_ELEMENT_INTERMEDIATE_THROW_EVENT_MESSAGE_EVENT_DEFINITION :
			if (initMessageEvent() === false) {
				return false;
			}
			return getJsonStr(formInputArray);
			break;
		case parent.AWS_ELEMENT_INTERMEDIATE_THROW_EVENT_SIGNAL_EVENT_DEFINITION :
			if (beforeSend() === false) {
				return false;
			}
			return getJsonStr(formInputArray);
			break;
		case parent.BPMN_TYPE_INTERMEDIATE_CATCH_EVENT :
			break;
		case parent.AWS_ELEMENT_END_EVENT_COMPENSATE_EVENT_DEFINITION :
			initCompensationEvent();
			return getJsonStr(formInputArray);
			break;
		case parent.AWS_ELEMENT_INTERMEDIATE_THROW_EVENT_COMPENSATE_EVENT_DEFINITION :
			initCompensationEvent();
			return getJsonStr(formInputArray);
			break;
		case parent.AWS_ELEMENT_BOUNDARY_EVENT_ERROR_EVENT_DEFINITION :
			initErrorEvent();
			return getJsonStr(formInputArray);
			break;
		case parent.AWS_ELEMENT_BOUNDARY_EVENT_MESSAGE_EVENT_DEFINITION :
			if (initMessageEvent() === false) {
				return false;
			}
			return getJsonStr(formInputArray);
			break;
		case parent.AWS_ELEMENT_BOUNDARY_EVENT_TIMER_EVENT_DEFINITION :
			getFrmTimerAttr();
			return getJsonStr(formInputArray);
			break;
		case parent.AWS_ELEMENT_BOUNDARY_EVENT_SIGNAL_EVENT_DEFINITION:
			if (beforeSend() === false) {
				return false;
			}
			return getJsonStr(formInputArray);
			break;
		case parent.AWS_ELEMENT_BOUNDARY_EVENT_COMPENSATE_EVENT_DEFINITION:
			initCompensationEvent();
			return getJsonStr(formInputArray);
			break;
		case parent.BPMN_TYPE_END_EVENT :
			return getJsonStr(formInputArray);
			break;
		case parent.AWS_ELEMENT_END_EVENT_TERMINATE_EVENT_DEFINITION :
			return getJsonStr(formInputArray);
			break;
		case parent.AWS_ELEMENT_END_EVENT_MESSAGE_EVENT_DEFINITION :
			if (initMessageEvent() === false) {
				return false;
			}
			return getJsonStr(formInputArray);
			break;
		case parent.AWS_ELEMENT_END_EVENT_SIGNAL_EVENT_DEFINITION :
			if (beforeSend() === false) {
				return false;
			}
			return getJsonStr(formInputArray);
			break;
		case parent.AWS_ELEMENT_END_EVENT_ERROR_EVENT_DEFINITION :
			initErrorEvent();
			return getJsonStr(formInputArray);
			break;
		case parent.BPMN_TYPE_GATEWAY :
			break;
		case parent.BPMN_TYPE_EXCLUSIVE_GATEWAY :
			return getJsonStr(formInputArray);
			break;
		case parent.BPMN_TYPE_INCLUSIVE_GATEWAY :
			return getJsonStr(formInputArray);
			break;
		case parent.BPMN_TYPE_PARALLEL_GATEWAY :
			break;
		case parent.BPMN_TYPE_COMPLEX_GATEWAY :
			return getJsonStr(formInputArray);
			break;
		case parent.BPMN_TYPE_BUSINESSRULE_TASK :
			initScript();
			var jsonStr = getJsonStr(formInputArray);
			return expandDmnInputOutputMappingInfo(jsonStr);
			break;
		case parent.BPMN_TYPE_SEND_TASK :
			initScript();
			return getJsonStr(formInputArray);
			break;
		case parent.BPMN_TYPE_RECEIVE_TASK :
			initScript();
			return getJsonStr(formInputArray);
			break;
		case parent.BPMN_TYPE_SCRIPT_TASK :
			initScript();
			setExtendProperty();
			return getJsonStr(formInputArray);
			break;
		case parent.BPMN_TYPE_MANUAL_TASK :
			return getJsonStr(formInputArray);
			break;
		case parent.BPMN_TYPE_USER_TASK :
			//校验审核菜单（主要针对从摸板导入）
			if (!checkAuditMenu()) {
				return false;
			}
			initTaskNotifyConfig("start-messageType", "start_mailradiogroup", "start_smsradiogroup");
			//扩展按钮
			initButton();
			//事件触发器
			initRT();
			//导入导出
			initImpExp();
			//通知
			initMessage();
			saveAddrConfig();
			initAddrForm();
			//打印指定模板
			setPrintConfig();
			//扩展属性
			setExtendProperty();
			//扩展属性
			initExSetting();
			try {
				//设置节点名称
				setTaskName();
			} catch (e) {
			}
			try {
				//设置序号
				var orderIndex = parseInt(jQuery("#no").val(), 10);
				setShapeOrderIndex(orderIndex);
			} catch (e) {
			}
			try {
				setDynamicBehaviorTypeVal();
			} catch (e) {
			}
			try {
				//Usertask 动态活动节点赋值
				var isValidate = setRouteTxtValue();
				if (isValidate == false) {
					return false;
				}
			} catch (e) {
			}
			try {
				// 设置参与者json结构
				//setDynamicJumpNums();
			} catch (e) {
			}
			//获取跳转范围并赋值
			//$("#dynamicJumpInput").combobox(options)
			var val = $("#dynamicJumpInput").val();
			// var val = $("#dynamicJumpInput").combobox("option", "value");
			$("#dynamicJumpNums").val(val);
			if ($("#commentsStyleDisplay").val().length > 0) {
				$("#commentsStyle").val(BASE64.encoder($("#commentsStyleDisplay").val()));
			} else {
				$("#commentsStyle").val("");
			}
			setKMS();
            var jsonStr = getJsonStr(formInputArray);
            jsonStr = jsonStr.replaceAll("&#39;","'");
            return jsonStr;
			break;
		case parent.BPMN_TYPE_SERVICE_TASK :
			if (!checkParamsServiceTask()) {
				return false;
			}
			saveServiceTask();
			setExtendProperty();
			return getJsonStr(formInputArray);
			break;
		case parent.BPMN_TYPE_CALL_ACTIVITY_CALLING_PROCESS :
			if (!initCallActivity()) {
				return false;
			}
			initRT();
			setExtendProperty();
			return getJsonStr(formInputArray);
			break;
		case parent.BPMN_TYPE_SUB_PROCESS :
			break;
		case parent.BPMN_TYPE_SEQUENCE_FLOW :
			var elementId = jQuery("#elementId").val();
			var elementName = jQuery("#elementname").val();
			var orderIndex = jQuery("#orderIndex").val();
			var sql = jQuery("#sql").val();
			return getJsonSequenceStr(elementId, elementName, orderIndex, sql);
			break;
		default :
			return;
	}
}

var filterFields = "";
filterFields += "cmd,sid,propertyType,operateType,processDefId,elementId,dynamicBehaviorType0,dynamicBehaviorType0,dynamicBehaviorType1,dynamicBehaviorType2,";
filterFields += "dynamicBehaviorType3,cancelProcessExclusiveActivitiesHtmlCbx,durationDays,durationHours,durationMinutes,durationSeconds,durationMilliseconds,";
filterFields += "durationWarningDays,durationWarningHours,durationWarningMinutes,durationWarningSeconds,durationWarningMilliseconds,hfddlList,checkedUserTaskStr,";
filterFields += "ck,errorCode,activityRef,waitForCompletion,operatingAuthorizationJSON,commentsStyleDisplay,printCommentControl,printPageSize,rootDetpIdAddress,rootDetpIdAt";
filterFields += "formToKMSOptionOption,formToKMSCardName,formToKMSOptionCardCreateUser,_awsui_combobox_value_subProcessId,butExecbuttonJsonHidden,butName,t,h,w,butColorShow,butColor,rootDetpId,layerFrom,filterClass,printCommentControlSel";
var numberFields = "completionCondition,printFormMaxTimes";
var quotFields = "sid,routeTxt,dataTrigger,formSummary,executionListeners,processVars,signals,messages,formImpExps,buttons,formSets,inMapping,outMapping,serviceTypeId,errorStrategyModel,";
quotFields += "commentModels,monitorings,notifyPolicys,humanPerformer,potentialOwnerModel,extension,optSetting,eventDefinitions,operatingAuthorization,printConfig,notifyConfig,formToKMSOption,";

function checkNumberField(fieldName) {
	return numberFields.indexOf(fieldName + ",") > -1;
}

function getJsonStr(elements) {
	//过滤elements,取需要的表单值放入newElements
	var k = 0;
	var newElements = [];
	for (var i = 0; i < elements.length; i++) {
		var element = elements[i];
		if (element.name == "formSummary" || element.name == "printConfig" || element.name == "notifyConfig" || elements[i].type == 'checkbox' || elements[i].type == 'text' || elements[i].type == 'select-one' || elements[i].type == 'hidden' || (elements[i].type == 'radio' && elements[i].checked) || element.name == "notifyMessageTpl" || element.type == 'textarea') {
			if (elements[i].name != "cmd" && element.name.indexOf("optionName_") == -1 && element.name.indexOf("actionType_") == -1 && element.name.indexOf("commentId_") == -1 && element.name.indexOf("isBack_") == -1 && element.name.indexOf("isDefault_") == -1 && element.name.indexOf("isValidateForm_") == -1 && element.name.indexOf("isBackToAll_") == -1 && element.name.indexOf("remindType_") == -1 && element.name.indexOf("remindClazz_") == -1 && element.name.indexOf("targetDefId_") == -1 && element.name.indexOf("decisionInput") == -1 && element.name.indexOf("decisionOutput") == -1 && element.name.indexOf("inputVariable") == -1 && element.name.indexOf("outputVariable") == -1) {
				newElements[k] = elements[i];
				k++;
			}
		}
	}
	var errorMsg = 不允许出现 + "|'\"+*/%^=\\!&:;~`#<>$" + 字符;
	var element;
	var type;
	var jsonStr = '';
	var j = 0;
	for (var i = 0; i < newElements.length; i++) {
		element = newElements[i];
		if (filterFields.indexOf(element.name + ",") > -1) {
			j++;
			continue;
		}
		type = element.type;
		var isQuot = (element.name.startWith("is") || quotFields.indexOf(element.name + ",") > -1);
		//兼容旧数据 兼容OPA的json结构
		if (element.name == 'operatingAuthorization') {
			if (!/^\[.*\]$/.test(element.value)) {
				isQuot = false;
			}
		}
		if (i == j) {
			if (type == 'checkbox') {
				if (isQuot) {
					jsonStr += ('{"' + element.name + '":' + (element.checked == true ? "true" : "false") + ',');
				} else {
					jsonStr += ('{"' + element.name + '":"' + (element.checked == true ? "true" : "false") + '",');
				}
			} else {
				if ($(element).is(":visible") && element.name != 'name' && !checkValue(element.value, errorMsg, checkNumberField(element.name), element)) {
					jQuery("input[name='" + element.name + "']").css("border", "dashed #FF3300 1px");
					jQuery("input[name='" + element.name + "']").focus();
					return false;
				}
				if (isQuot) {
					if (newElements.length == 1) {
						jsonStr += ('{"' + element.name + '":' + element.value + '}');
					} else {
						jsonStr += ('{"' + element.name + '":' + element.value + ',');
					}
				} else {
					if (newElements.length == 1) {
						jsonStr += ('{"' + element.name + '":"' + element.value + '"}');
					} else {
						if (element.name == 'defaultInstanceTitle' && !checkValue(element.value, '', false, element)) {
						} else {
							jsonStr += ('{"' + element.name + '":"' + element.value + '",');
						}
					}
				}
			}
		} else if (i == newElements.length - 1) {
			if (type == 'checkbox') {
				if (isQuot) {
					jsonStr += ('"' + element.name + '":' + (element.checked == true ? "true" : "false") + '}');
				} else {
					jsonStr += ('"' + element.name + '":"' + (element.checked == true ? "true" : "false") + '"}');
				}
			} else {
				if ($(element).is(":visible") && !checkValue(element.value, errorMsg, checkNumberField(element.name), element)) {
					jQuery("input[name='" + element.name + "']").css("border", "dashed #FF3300 1px");
					jQuery("input[name='" + element.name + "']").focus();
					return false;
				}
				if (isQuot) {
					jsonStr += ('"' + element.name + '":' + element.value + '}');
				} else {
					jsonStr += ('"' + element.name + '":"' + element.value + '"}');
				}
			}
		} else {
			if (type == 'checkbox') {
				if (isQuot) {
					jsonStr += ('"' + element.name + '":' + (element.checked == true ? "true" : "false") + ',');
				} else {
					jsonStr += ('"' + element.name + '":"' + (element.checked == true ? "true" : "false") + '",');
				}
			} else {
				if ($(element).is(":visible") && element.name != "notifyMessageTpl" && !checkValue(element.value, errorMsg, checkNumberField(element.name), element)) {
					jQuery("input[name='" + element.name + "']").css("border", "dashed #FF3300 1px");
					jQuery("input[name='" + element.name + "']").focus();
					return false;
				}
				if (element.name == "notifyMessageTpl") { // 对通知内容模版进行转码
					element.value = BASE64.encoder(element.value);
				}
				var val = element.value;
				 if(element.name == "formSummary") { // 特殊处理一下...
						val = awsui.encode($(element).val());
				}
				if (isQuot) {
					jsonStr += ('"' + element.name + '":' + val + ',');
				} else {
					jsonStr += ('"' + element.name + '":"' + val + '",');
				}
			}
		}
	}
	return jsonStr;
}

//当一个属性值，需要处理@公式的时候，需要在这里添加进去，判断特殊符号的时候特殊处理
var atInput = ",printConfig,defaultInstanceTitle,notifyUsers,bizRule,mailTo,taskTitle,claimRoleId,claimDeptId,claimTeamId,rootDetpId,layerFrom,layerTo,filterClass,commentsCycleCoverRule,createUser,";

function checkValue(str, info, isNumber, f) {
	var flag = false;
	if (f) {
		flag = f;
	}
	if (str != "" && jQuery.trim(str) == "") {
		$.simpleAlert("[Java类名]不允许为空", "info", 2000);
		return false;
	}
	if (isNumber) {
		if (isNaN(str)) {
			$.simpleAlert(不是一个数值, "info", 2000);
			return false;
		}
	}
	if (f && f.name == "activationCondition") {
		var valid = /[\|\'\"\+\*\/\^\=\\\!\&\:\;\~\`\#\<\>\$]+/;
		if (valid.test(str)) {
			alertInfo(info);
			return false;
		}
	} else if (f && f.name == "commentsStyle") {//特殊处理
		var valid = /[\|\'\"\+\*\/\^\=\\\!\&\~\`\#\<\>\$]+/;
		if (valid.test(str)) {
			alertInfo(info);
			return false;
		}
	} else if (f && f.name == "defaultInstanceTitle") {//特殊处理：流程默认标题
		var valid = /[\|\"\/\^\\\!\&\~\#]+/;
		if (valid.test(str)) {
			alertInfo("[任务标题]" + 不允许出现 + "|\"/^\\!&~#" + 字符);
			return false;
		}
	} else if (f && f.name == "customUniqueId") {//特殊处理：节点自定义唯一标识
		var valid = new RegExp(/[^a-zA-Z0-9\_\-]+/);
		if (valid.test(str)) {
			alertInfo(只允许字母数字组合);
			return false;
		}
		valid = /[\u4E00-\u9FA5\uF900-\uFA2D]/;
		if (valid.test(str)) {
			alertInfo(不能使用中文或者双字节字符);
			return false;
		}
	} else if (f && atInput.indexOf("," + f.name + ",") > -1) {//结束节点的通知人
		var valid = /[\|\"\/\^\!\:\;\~\`\#\$]+/;
		if (valid.test(str)) {
			alertInfo(不允许出现除公式以外的特殊字符);
			return false;
		}
	} else if (flag) {
		var valid = /[\|\'\"\/\^\=\\\!\:\;\~\`\#\<\>\$]+/;
		if (valid.test(str)) {
			alertInfo(info);
			return false;
		}
	} else {
		if (checkSymbols(str)) {
			alertInfo(info);
			return false;
		}
	}
	return true;
}

//javascript startWith
String.prototype.startWith = function (str) {
	var reg = new RegExp("^" + str);
	return reg.test(this);
};

function saveProperties() {
	var propertyType;
	propertyType = jQuery("#propertyType").val();
	if (propertyType != null && propertyType.indexOf(parent.BPMN_TYPE_SERVICE_TASK) == 0) {
		propertyType = parent.BPMN_TYPE_SERVICE_TASK;
	}
	//校验
	if (!checkProperties(propertyType)) {
		return;
	}
	var processDefId = jQuery("#processDefId").val();
	var json = getProperties(propertyType, processDefId);
	if (json == false) {
		return false;
	}
	if (propertyType == "process") {
		parent.Model.define.processProperties = JSON.parse(json);
		parent.process.title = JSON.parse(json).processName;
		parent.categoryName = JSON.parse(json).categoryName;
		parent.isSave = false;
	} else {
		if (json) {
			try {
				var node = parent.Utils.getSelected()[0];
				if (propertyType == parent.BPMN_TYPE_EXCLUSIVE_GATEWAY && node.bpmnName == parent.BPMN_TYPE_USER_TASK) {
					//人工节点隐形网关默认分支及线顺序配置，不用保存数据
				} else {
					awsProperties.value = escape(json);
					if (parent.currentNode != undefined) {
						node = parent.currentNode;
					}
					//获取选中的节点图形
					var dataAttrs = node.dataAttributes;
					if (dataAttrs.length == 0) {
						parent.Designer.addDataAttribute(awsProperties);
					} else {
						//压入撤销 重做栈
						parent.Designer.updateDataAttributeById(node.id, awsProperties);
					}
					//获取该节点的所有aws属性
					for (var i = 0; i < dataAttrs.length; i++) {
						var attr = dataAttrs[i];
						var name = attr.name;
						if (name == "AWSProperties") {
							attr = awsProperties;
							if (node.name == "userTask") {
								var js = JSON.parse(json);
								setShapeText(node, js.name);// 设置节点名称
							}
							break;
						}
					}
				}
			} catch (e) {
			}
			try {
				jQuery("#bussess").val(escape(json));
			} catch (e) {
			}
		}
	}
	try {
		parent.$("#not_start_permission_tip").hide();
	} catch (e) {
	}
	try {
		parent.jQuery("#dialog_properties").dialog('close');
	} catch (e) {
	}
}

/**
 *属性页校验
 */
function checkProperties(propertyType) {
	if (propertyType == 'process') {
		//基本属性
		var processName = jQuery.trim(jQuery("#processName").val());
		if (processName == "") {
			$.simpleAlert("[" + 流程名称 + "]" + 不允许为空, "info", 2000);
			return false;
		}
		//校验用户名是否合法 是否存在
		var processAdministrator = $("#processAdministrator").val();
		if (processAdministrator != "") {
			var r = checkUser(processAdministrator);
			if (r == false) {
				return false;
			}
		} else {
			$.simpleAlert("[" + 流程管理员 + "]" + 不允许为空, "info", 2000);
			return false;
		}
		//校验是否存在引号
		if (jQuery.trim(jQuery("#processName").val()).indexOf('\"') > -1 || jQuery.trim(jQuery("#processName").val()).indexOf('\'') > -1) {
			$.simpleAlert("[" + 流程名称 + "]" + 不允许包含特殊符号, "info", 2000);//常规设置选项卡中的流程标题不能含有引号
			return false;
		}
		var description = $("#description").val();
		if ($.trim(description).length > 120) {
			$.simpleAlert("[" + 流程说明 + "]" + 长度不允许超过120个字符, "info", 2000);
			return false;
		}
		if (jQuery.trim(jQuery("#shortMessageNotifyTemplate").val()).indexOf('\"') > -1 || jQuery.trim(jQuery("#shortMessageNotifyTemplate").val()).indexOf('\'') > -1) {
			$.simpleAlert("[" + 短信催办模板 + "]" + 不允许含有引号, "info", 2000);
			return false;
		}
		//校验活动绩效
		var dayReg = new RegExp('^[1-9][0-9*$]');
		var hourReg = new RegExp('^(([1-9])|(1\d)|(2[0-4]))$');
		var minSecReg = new RegExp('^(([1-9])|([1-5][0-9]))$');
		var millSecondReg = new RegExp('^(([1-9])|([1-9][0-9])|([1-9][0-9][0-9]))$');
		if (jQuery('input[name="durationDays"]').val() != '0') {
			if (checkRange('Days', jQuery('input[name="durationDays"]')[0], true) == false)
				return false;
		}
		if (jQuery('input[name="durationHours"]').val() != '0') {
			if (checkRange('Hours', jQuery('input[name="durationHours"]')[0], true) == false)
				return false;
		}
		if (jQuery('input[name="durationMinutes"]').val() != '0') {
			if (checkRange('Minutes', jQuery('input[name="durationMinutes"]')[0], true) == false)
				return false;
		}
		if (jQuery('input[name="durationSeconds"]').val() != '0') {
			if (checkRange('Seconds', jQuery('input[name="durationSeconds"]')[0], true) == false)
				return false;
		}
		if (jQuery('input[name="durationMilliseconds"]').val() != '0') {
			if (checkRange('Milliseconds', jQuery('input[name="durationMilliseconds"]')[0], true) == false)
				return false;
		}
		if (jQuery('input[name="durationWarningDays"]').val() != '0') {
			if (checkRange('Days', jQuery('input[name="durationWarningDays"]')[0], true) == false)
				return false;
		}
		if (jQuery('input[name="durationWarningHours"]').val() != '0') {
			if (checkRange('Hours', jQuery('input[name="durationWarningHours"]')[0], true) == false)
				return false;
		}
		if (jQuery('input[name="durationWarningMinutes"]').val() != '0') {
			if (checkRange('Minutes', jQuery('input[name="durationWarningMinutes"]')[0], true) == false)
				return false;
		}
		if (jQuery('input[name="durationWarningSeconds"]').val() != '0') {
			if (checkRange('Seconds', jQuery('input[name="durationWarningSeconds"]')[0], true) == false)
				return false;
		}
		if (jQuery('input[name="durationWarningMilliseconds"]').val() != '0') {
			if (checkRange('Milliseconds', jQuery('input[name="durationWarningMilliseconds"]')[0], true) == false)
				return false;
		}
		if ($("#durationWarning").val() != '0' && $("#duration").val() == '0') {
			$.simpleAlert(设置宽延警告时限必须设置合理完成时限, "info", 2000);
			return false;
		}
		if ($("#isReminderTask").prop("checked")) {//开启催办
			if ($("input[name='process-messageType']:checked").length == 0) {
				$.simpleAlert("请选择催办通知模板", "info", 2000);
				return false;
			} else {
				if ($("input[name='process-messageType'][id='process_notifyMail']").prop("checked")) {
					if ($("input[name='process_mailradiogroup']:checked").length == 0) {
						if (typeof (notify_appOpenState) != "undefined" && notify_appOpenState != "") {
							if (notify_appOpenState.isMail) {
								$.simpleAlert("邮件通知模板不能为空", "info", 2000);
								return false;
							}
						}
					}
				}
				if ($("input[name='process-messageType'][id='process_notifysms']").prop("checked")) {
					if ($("input[name='process_smsradiogroup']:checked").length == 0) {
						if (typeof (notify_appOpenState) != "undefined" && notify_appOpenState != "") {
							if (notify_appOpenState.isSMS) {
								$.simpleAlert("短信通知模板不能为空", "info", 2000);
								return false;
							}
						}
					}
				}
			}
		}
	} else if (propertyType == parent.BPMN_TYPE_BUSINESSRULE_TASK || propertyType == parent.BPMN_TYPE_SERVICE_TASK || propertyType == parent.BPMN_TYPE_SCRIPT_TASK) {
		var reg = new RegExp("^[1-9][0-9]*$");
		if ($("#retrytimes").val() != '0') {
			var retryPeriod = $('#retryPeriod').val();
			if (!reg.test(retryPeriod)) {
				$.simpleAlert("[" + 重试间隔 + "]" + 必须为正整数, "info", 2000);
				return false;
			}
		}
		var cb = $('#frmMain2 :radio[name=strategyType]:checked').val();
		if (cb != '4' && cb != '3') {
		}
	} else if (propertyType == 'userTask') {
		if (jQuery.trim(jQuery("#name").val()) == '') {
			$.simpleAlert("[" + 节点名称 + "]" + 不允许为空, "info", 2000);
			return false;
		} else {
			//if (jQuery.trim(jQuery("#name").val()).indexOf('\"') > -1 || jQuery.trim(jQuery("#name").val()).indexOf('\'') > -1) {
			//	$.simpleAlert("[" + 节点名称 + "]" + 不允许含有引号, "info", 2000);//基本属性选项卡中的节点名称不能含有引号
			//	return false;
			//}
		}
		if (jQuery("#no").val() == '') {
			$.simpleAlert("[" + 节点序号 + "]" + 不允许为空, "info", 2000);
			return false;
		}
		//人工任务，输中文校验应该为正整数
		if (!(jQuery("#no").val() === (parseInt(jQuery("#no").val(), 10) + "")) || jQuery("#no").val() < 0) {
			$.simpleAlert("[" + 节点序号 + "]" + 应为正整数, "info", 2000);
			return false;
		}
		if (jQuery.trim(jQuery("#completeButtonLabel").val()) == '') {
			$.simpleAlert("[" + 办理按钮名称 + "]" + 不允许为空, "info", 2000);//基本属性选项卡中的办理按钮的名称不能为空
			return false;
		} else {
			if (jQuery.trim(jQuery("#completeButtonLabel").val()).indexOf('\"') > -1 || jQuery.trim(jQuery("#completeButtonLabel").val()).indexOf('\'') > -1) {
				$.simpleAlert("[" + 办理按钮名称 + "]" + 不允许含有引号, "info", 2000);//基本属性选项卡中的办理按钮的名称不能含有引号
				return false;
			}
		}
		if (jQuery.trim(jQuery("#ccTaskButtonLabel").val()) == '') {
			$.simpleAlert("[" + 传阅按钮名称 + "]" + 不允许为空, "info", 2000);
			return false;
		} else {
			if (jQuery.trim(jQuery("#ccTaskButtonLabel").val()).indexOf('\"') > -1 || jQuery.trim(jQuery("#ccTaskButtonLabel").val()).indexOf('\'') > -1) {
				$.simpleAlert("[" + 传阅按钮名称 + "]" + 不允许含有引号, "info", 2000);
				return false;
			}
		}
		if (jQuery.trim(jQuery("#delegateTaskButtonLabel").val()) == '') {
			$.simpleAlert("[" + 委托办理按钮名称 + "]" + 不允许为空, "info", 2000);
			return false;
		} else {
			if (jQuery.trim(jQuery("#delegateTaskButtonLabel").val()).indexOf('\"') > -1 || jQuery.trim(jQuery("#delegateTaskButtonLabel").val()).indexOf('\'') > -1) {
				$.simpleAlert("[" + 委托办理按钮名称 + "]" + 不允许含有引号, "info", 2000);
				return false;
			}
		}
		var completVal = $("#completionCondition").val();
		if ($("#sequential").val() == "1") {
			var completValFlag = true;
			var reg = new RegExp("^([0-9])|([1-9]\d+)\.\d?$");
			if (!reg.test(completVal)) {
				completValFlag = false;
			}
			try {
				var completValnum = parseFloat(completVal);
				if (completValnum < 0.01 || completValnum > 1) {
					completValFlag = false;
				}
			} catch (e) {
				completValFlag = false;
			}
			if (!completValFlag) {
				$.simpleAlert(任务完成率必须为数字, "info", 2000);
				return false;
			}
		} else {
			$("#completionCondition").val(1.0);
		}
		//校验打印次数
		if (jQuery('#isPrintForm').is(':checked')) {
			var printFormMaxTimes = jQuery('#printFormMaxTimes').val();
			var reg = new RegExp('^-1$|^0$|^[1-9][0-9]*$');
			if (!reg.test(printFormMaxTimes)) {
				$.simpleAlert("[" + 打印次数限制 + "]" + 格式不正确 + "，" + 不限制请输入 + "-1", "info", 2000);
				return false;
			}
		}
		//校验活动绩效
		var dayReg = new RegExp('^[1-9][0-9*$]');
		var hourReg = new RegExp('^(([1-9])|(1\d)|(2[0-4]))$');
		var minSecReg = new RegExp('^(([1-9])|([1-5][0-9]))$');
		var millSecondReg = new RegExp('^(([1-9])|([1-9][0-9])|([1-9][0-9][0-9]))$');
		if (jQuery('input[name="durationDays"]').val() != '0') {
			if (checkRange('Days', jQuery('input[name="durationDays"]')[0], true) == false)
				return false;
		}
		if (jQuery('input[name="durationHours"]').val() != '0') {
			if (checkRange('Hours', jQuery('input[name="durationHours"]')[0], true) == false)
				return false;
		}
		if (jQuery('input[name="durationMinutes"]').val() != '0') {
			if (checkRange('Minutes', jQuery('input[name="durationMinutes"]')[0], true) == false)
				return false;
		}
		if (jQuery('input[name="durationSeconds"]').val() != '0') {
			if (checkRange('Seconds', jQuery('input[name="durationSeconds"]')[0], true) == false)
				return false;
		}
		if (jQuery('input[name="durationMilliseconds"]').val() != '0') {
			if (checkRange('Milliseconds', jQuery('input[name="durationMilliseconds"]')[0], true) == false)
				return false;
		}
		if (jQuery('input[name="durationWarningDays"]').val() != '0') {
			if (checkRange('Days', jQuery('input[name="durationWarningDays"]')[0], true) == false)
				return false;
		}
		if (jQuery('input[name="durationWarningHours"]').val() != '0') {
			if (checkRange('Hours', jQuery('input[name="durationWarningHours"]')[0], true) == false)
				return false;
		}
		if (jQuery('input[name="durationWarningMinutes"]').val() != '0') {
			if (checkRange('Minutes', jQuery('input[name="durationWarningMinutes"]')[0], true) == false)
				return false;
		}
		if (jQuery('input[name="durationWarningSeconds"]').val() != '0') {
			if (checkRange('Seconds', jQuery('input[name="durationWarningSeconds"]')[0], true) == false)
				return false;
		}
		if (jQuery('input[name="durationWarningMilliseconds"]').val() != '0') {
			if (checkRange('Milliseconds', jQuery('input[name="durationWarningMilliseconds"]')[0], true) == false)
				return false;
		}
		if ($("#wariningTimeDuration").val() != '0' && $("#timeDuration").val() == '0') {
			$.simpleAlert(设置宽延警告时限必须设置合理完成时限, "info", 2000);
			return false;
		}
		//校验知识库
		if ($("#kmsBtn").prop("checked")) {
			if ($('#formToKMSOptionOption').val() !== 'none') {
				if (formToKMSOptionDimensionIdJA.length == 0) {
					$.simpleAlert("[" + 知识目录 + "]" + 不允许为空, "info", 2000);
					return false;
				}
				if ($.trim($('#formToKMSCardName').val()) === '') {
					$.simpleAlert("[" + 知识名称 + "]" + 不允许为空, "info", 2000);
					return false;
				}
				if ($.trim($('#formToKMSOptionCardCreateUser').val()) === '') {
					$.simpleAlert("[" + 知识创建人 + "]" + 不允许为空, "info", 2000);
					return false;
				}
			}
		}
		//参与者
		if (jQuery('#routeTypetemp').val() == '0') {
			if (jQuery('#diy_1').is(':checked')) {
				var reg = new RegExp("^([1-9]\d*)(\|\d+)*");
				if (jQuery('#unit_1').val().indexOf('@') > 1) {
					$.simpleAlert("[" + 根部门必须为正整数或者为公式多个用隔开, "info", 2000);
					return false;
				} else if (jQuery('#unit_1').val().indexOf('@') == -1 && jQuery('#unit_1').val() != '' && !reg.test(jQuery('#unit_1').val())) {
					$.simpleAlert("[" + 组织单元必须为正整数或者为公式多个用隔开, "info", 2000);
					return false;
				}
				if (jQuery('#rootInputFrom_1').val().indexOf('@') > 1) {
					$.simpleAlert("[" + 根部门必须为正整数或者为公式多个用隔开, "info", 2000);
					return false;
				} else if (jQuery('#rootInputFrom_1').val().indexOf('@') == -1 && jQuery('#rootInputFrom_1').val() != '' && !reg.test(jQuery('#rootInputFrom_1').val())) {
					$.simpleAlert("[" + 根部门必须为正整数或者为公式多个用隔开, "info", 2000);
					return false;
				}
				var regPosInt = new RegExp("^[1-9][0-9]*$");
				if (jQuery('#layerInputFrom_1').val() != '' && !regPosInt.test(jQuery('#layerInputFrom_1').val())) {
					$.simpleAlert("[" + 部门层级 + "]" + 必须为正整数, "info", 2000);
					return false;
				}
				if (jQuery('#layerInputEnd_1').val() != '' && !regPosInt.test(jQuery('#layerInputEnd_1').val())) {
					$.simpleAlert("[" + 部门层级 + "]" + 必须为正整数, "info", 2000);
					return false;
				}
			}
		}
		if ($("#isStartNotifyTmp").prop("checked")) {//开启任务到达通知
			if ($("input[name='start-messageType']:checked").length == 0) {
				$.simpleAlert("【任务到达通知类型】不能为空", "info", 2000);
				return false;
			} else {
				if ($("input[name='start-messageType'][id='start_notifyMail']").prop("checked")) {
					if ($("input[name='start_mailradiogroup']:checked").length == 0) {
						$.simpleAlert("任务通知【邮件通知模板】不能为空", "info", 2000);
						return false;
					}
				}
				if ($("input[name='start-messageType'][id='start_notifysms']").prop("checked")) {
					if ($("input[name='start_smsradiogroup']:checked").length == 0) {
						$.simpleAlert("任务通知【短信通知模板】不能为空", "info", 2000);
						return false;
					}
				}
			}
		}
		if ($("input[name='taskcc-messageType'][id='taskcc_notifyMail']").prop("checked")) {
			if ($("input[name='taskcc_mailradiogroup']:checked").length == 0) {
				$.simpleAlert("传阅【邮件通知模板】不能为空", "info", 2000);
				return false;
			}
		}
		if ($("input[name='taskcc-messageType'][id='taskcc_notifysms']").prop("checked")) {
			if ($("input[name='taskcc_smsradiogroup']:checked").length == 0) {
				$.simpleAlert("传阅【短信通知模板】不能为空", "info", 2000);
				return false;
			}
		}
	} else if (propertyType == 'timerStartEvent' || propertyType == 'timerIntermediateCatchEvent' || propertyType == 'timerBoundaryInterrputingEvent') {
		return checkFormValue();
	} else if (propertyType.indexOf("message") != -1) {
		if ($("input[name=sendtype]:checked").val() == 'l') {
			var correlation = $("input[name=correlation]:checked").val();
			if (correlation == 'biz') {
				if ($("#boFields").val() == '-1') {
					$.simpleAlert(请选择 + "[" + 业务参数 + "]", "info");
					return false;
				}
			} else if (correlation == 'at') {
				if (jQuery.trim($("#atFormula").val()) == '') {
					$.simpleAlert("[" + AT公式 + "]" + 不允许为空, "info");
					return false;
				}
			}
		}
	} else if (propertyType === 'errorBoundaryInterrputingEvent' || propertyType === 'errorEndEvent') {
		return validateNCName();//NCName校验
	}
	return true;
}

function checkUser(userIds) {
	var re = true;
	var sid = $("#sid").val();
	var params = {
		sid: sid,
		cmd: "CONSOLE_M_PROCESS_DESIGNER_CHECKUSER",
		userIds: userIds
	};
	$.ajax({
		url: "./jd",
		async: false,
		data: params,
		success: function (r) {
			var data = r.data;
			var msg = r.msg;
			var result = r.result;
			if (data.isExist == false) {
				$.simpleAlert(msg, result, 2000);
				re = false;
			}
		}
	});
	return re;
}

/**
 * 设置选中形状文本编辑
 */
function setShapeText(shape, newText) {
	if (newText != shape.text) {
		shape.text = newText;
		parent.Designer.painter.renderShape(shape);
		parent.Model.update(shape);
	}
	parent.$(".text_canvas[forshape=" + shape.id + "]").show();
}

function setShapeOrderIndex(orderIndex) {
	var selectedIds = parent.Utils.getSelectedIds();
	var shape = parent.Model.getShapeById(selectedIds[0]);
	parent.Model.define.elements[shape.id].orderIndex = orderIndex;
	shape.orderIndex = orderIndex;
	parent.Model.persistence.elements[shape.id].orderIndex = orderIndex;//添加后给shape的orderindex赋值
}

function alertInfo(info) {
	if (info) {
		$.simpleAlert(info, "info", 2000);
	}
}

//对象比较方法
function compareObject(o1, o2) {
	if (typeof o1 != typeof o2)
		return false;
	if (typeof o1 == 'object') {
		for (var o in o1) {
			if (typeof o2[o] == 'undefined')
				return false;
			if (!compareObject(o1[o], o2[o]))
				return false;
		}
		return true;
	} else {
		return o1 === o2;
	}
}

//根据触发器的删除同步删除扩展参数
function deleteParamsByRTClass(obj) {
	//清空sel列表
	$('#rtType').val("ACTIVITY_CONFIRM_PARTICIPANTS").trigger("change");
	$('#className').val("").trigger("change");
	var p = $(obj).parent();
	var rtType = p.find("font[name=rtType]").text();
	var clazz = p.find("font[name=clazz]").text();
	if (clazz == "") {
		return;
	}
	eventAutoInjectionExtendParams(clazz, rtType, true, true);
}

//同步扩展参数
function refreshRTClass(obj) {
	var p = $(obj).parent();
	var rtType = p.find("font[name=rtType]").text();
	var clazz = p.find("font[name=clazz]").text();
	if (clazz == "") {
		return;
	}
	$.ajax({
		url: "./jd",
		async: false,
		data: {
			sid: $("#sid").val(),
			cmd: "CONSOLE_M_PROCESS_RUNTIMECLASS_GETCLASSBYEVENT",
			appId: parent.$("#appId").val(),
			rtType: $("#rtType").val(),
			className: clazz
		},
		success: function (r) {
			if (r.result == "ok") {
				eventAutoInjectionExtendParams(clazz, rtType, r.data.list)
			} else {
				console.log(r.msg);
				return {
					results: null
				}
			}
		}
	});
}

function eventAutoInjectionExtendParams(classPath, eventName, classObj, isDel) {
	var classPath = !classObj ? $("#className").val() : classPath;
	var eventName = !classObj ? $("#rtType").val() : eventName;
	var showmsg;
	if (!classObj) {
		for (var i = 0, size_i = window.rtTypeClass.length; i < size_i; i++) {
			var c = window.rtTypeClass[i];
			if (c.id == classPath) {
				classObj = c;
				break;
			}
		}
	} else {
		showmsg = isDel ? null : 扩展参数已同步;
	}
	if (classObj) {
		//同步参数
		var paramPrefix = eventName + "~" + classPath.replace(/.*\./, "") + "~";
		var inputs = $("#extendSetting input[name=key]");
		if (!isDel) {
			var desc = classObj.id;
			var fields = classObj.fields;
			if (fields) {
				var matchFields = {};
				for (var i = 0, size_i = fields.length; i < size_i; i++) {
					var field = fields[i], name = field.name, key = paramPrefix + name, type = field.type;
					//匹配到 从删除变量中移除标志位，匹配不到添加
					inputs.each(function () {
						var val = $(this).val();
						if (val.indexOf(paramPrefix) > -1) {
							if (val == key) {
								matchFields[val] = $(this);
								return false;
							}
						}
					});
					if (!matchFields[key]) {
						//添加
						addExSetting(key, "", desc)
					}
				}
			}
		}
		//删除
		inputs.each(function () {
			var val = $(this).val();
			if (val.indexOf(paramPrefix) > -1) {
				if (isDel || !matchFields[val]) {
					doRemoveExSetting($(this));
				}
			}
		});
		$("#extendPropertyShow").val(JSON.stringify(buildJson()));
		if (showmsg != null) {
			$.simpleAlert(showmsg, "info", 2000);
		}
	}
}

/*数据触发器*/
function initDataTrigger() {
	var dataTriggerArray = [];
	$("#dataTriggerContainer").find(".dataEventContainer").each(function (index, ele) {
		var triggerModel = $(ele);
		var dataTrigger = {};
		dataTrigger.title = triggerModel.find(".datatriggerTitle").val();//标题
		dataTrigger.monitoringType = triggerModel.find(".monitoringType").val();//监控类型
		if (dataTrigger.monitoringType == "current_form") {
			dataTrigger.monitoringTarget = triggerModel.find(".monitoringTarget").val();//监控对象
			dataTrigger.monitoringTriggerAction = triggerModel.find(".triggerAction").val();//触发动作
		} else {
			dataTrigger.monitoringTriggerAction = triggerModel.find(".triggerAction2").val();//触发动作
		}
		//条件组
		var conditionGroups = [];
		triggerModel.find(".conditionGroup").each(function (cgroup_index, cgroup_ele) {
			var cgroupModel = $(cgroup_ele);
			var groupIndex = cgroupModel.attr("groupindex");
			cgroupModel.find(".conditionItem").each(function (citem_index, citem_ele) {
				var conditionItem = {};
				var citemModel = $(citem_ele);
				conditionItem.resourceSet = citemModel.find(".resourceSet").val();
				conditionItem.compareType = citemModel.find(".compareType").val();
				conditionItem.columnType = citemModel.find(".compareType").attr("columnType");
				conditionItem.index = citemModel.attr("groupindex");
				conditionItem.groupOrderIndex = groupIndex;
				conditionItem.isGrid = citemModel.find(".resourceSet").attr("isGrid");
				if(citemModel.find(".compareType").val()=="isnull"||citemModel.find(".compareType").val()=="isnotnull"||citemModel.find(".compareType").val()=="*isnull"||citemModel.find(".compareType").val()=="*isnotnull"){
					if(citemModel.find(".resourceSet").val()!=""){
						conditionItem.compareValue = "";
						conditionGroups.push(conditionItem);
					}
				}else{
					if (citemModel.find(".resourceSet").val()=="custom_condition") {
						conditionItem.compareValue = citemModel.find(".custom_at").val();
						conditionGroups.push(conditionItem);
					}else{
						if(citemModel.find(".resourceSet").val()!=""&&citemModel.find(".compareVal").val()!=""){
							conditionItem.compareValue = citemModel.find(".compareVal").val();
							conditionGroups.push(conditionItem);
						}
					}

				}

			});
		});
		dataTrigger.conditionGroups = conditionGroups;//条件组

		//动作执行模式
		dataTrigger.async = triggerModel.find(".executionModeSwitch").find("input[type='checkbox']").prop("checked");
		//执行日志
		dataTrigger.log = triggerModel.find(".logSWitch").find("input[type='checkbox']").prop("checked");
		//满足条件触发的动作
		var conditionTriggerActions = [];
		triggerModel.find(".dataTriggerConditionActionItem").find(".settingHidden").each(function (indx,item) {
			var content = $(item).text();
			if (typeof (content)!="undefined"&&content!=""&&content!="undefined") {
				conditionTriggerActions.push(JSON.parse(content));
			}
		});
		dataTrigger.triggerAction = conditionTriggerActions;
		dataTrigger.id=triggerModel.find(".dataTriggerItemId").text();
		dataTriggerArray.push(dataTrigger);
	});
	//console.log(JSON.stringify(dataTriggerArray));
	if (dataTriggerArray.length>0) {
		$('#dataTrigger').val(JSON.stringify(dataTriggerArray));
	}else{
		$('#dataTrigger').val("[]");
	}

}

/*填充事件触发器hidden*/
function initRT() {
	var rtAttrArray = [];
	jQuery('#rtListTable tr').each(function (index, element) {
		var td = jQuery(this).children("td:first");
		var rtIdInputs = td.find('font[name="clazz"]');
		if (rtIdInputs.length != 0) {
			var rtEvent = td.find('font[name="rtType"]').text();
			var rtClass = td.find('font[name="clazz"]').text();
			var rtAttrs = '{"event":"' + rtEvent + '","clazz":"' + rtClass + '"}';
			rtAttrArray.push(rtAttrs);
		}
	});
	jQuery('#executionListeners').val('[' + rtAttrArray.toString() + ']');
	var formatState = function (state) {
		if (!state.id) {
			return state.text;
		}
		var showInfo = state.description || state.provider || state.version;
		var option = ["<div class='event-option' " + (showInfo ? "" : "style='height:18px;'") + ">"];
		option.push("<div class='event-option-name' >" + state.id + "</div>");
		if (showInfo) {
			var desc = state.description ? state.description : "";
			var provider = state.provider ? state.provider : "";
			var version = state.version ? state.version : "";
			option.push("<div class='event-option-dsc'>" + 描述 + "：" + desc + "</div>");
			option.push("<div class='event-option-info'><span style='float:left;'>" + 开发商 + "：" + provider + "</span><span style='float:right;'>" + 版本号 + "：" + version + "</span></div>");
		}
		option.push("</div>");
		return $(option.join(""));
	};
	$("#rtType").select2({width: "100%", placeholder: 请选择事件类型}).val("").trigger("change");
	$('#className').select2({width: "100%", placeholder: 请选择一个类});
	var lang = "zh-CN";
	if (AWS_LANGUAGE == "en") {
		lang = "en";
	} else if (AWS_LANGUAGE == "big5") {
		lang = "zh-TW";
	}
	$("#rtType").change(function () {
		if ($("#rtType").val() == null) {
			$('#className').select2({width: "100%", placeholder: 请选择一个类});
			return;
		}
		$.ajax({
			url: "./jd",
			dataType: 'json',
			data: {
				sid: $("#sid").val(),
				cmd: "CONSOLE_M_PROCESS_RUNTIMECLASS_GETCLASSBYEVENT",
				appId: parent.$("#appId").val(),
				rtType: $("#rtType").val()
			},
			async: false,
			success: function (r) {
				if (r.result == "ok") {
					window.rtTypeClass = r.data.list;
					var sel = $('#className');
					if (sel.hasClass("select2-hidden-accessible")) {
						sel.select2('destroy');
						sel.find("option").remove();
					}
					var options = {
						width: "100%",
						language: lang,
						templateResult: formatState,
						placeholder: 请选择一个类,
						matcher: function (params, data) {
							if (params.term) {
								var val = params.term.toUpperCase();
								if (data.id.toUpperCase().indexOf(val) > -1 || data.provider && data.provider.toUpperCase().indexOf(val) > -1 || data.version && data.version.toUpperCase().indexOf(val) > -1 || data.description && data.description.toUpperCase().indexOf(val) > -1) {
									return data;
								}
								return null;
							}
							return data;
						},
						data: r.data.list,
						tags: true
					};
					sel.select2(options);
					//Bug #53381 注释掉解决了
					/*sel.off("select2:opening").on("select2:opening", function () {
						$(this).data('select2').$dropdown.find(':input.select2-search__field').attr('placeholder', 搜索类名描述版本号如果类不在列表中可复制类全路径后鼠标选择或按回车)
					});*/
					sel.val("").trigger("change");
				} else {
					console.log(r.msg);
				}
			}
		});
	});
	isShowNoViewContent();
	//鼠标经过显示事件触发器的刷新删除按钮
	showEventButtons();
}

function showEventButtons() {
	$(".eventItem").each(function (index, ele) {
		$(ele).hover(function () {
			$(ele).find(".processEventNameCls").find(".awsui-iconfont").show();
		}, function () {
			$(ele).find(".processEventNameCls").find(".awsui-iconfont").hide();
		});
	});
}

function isShowNoViewContent() {
	//判断是否显示无内容提示
	var trCount = $("#rtListTable").find("tr").length;
	if (trCount > 1) {
		$(".noViewContent").hide();
	} else {
		$(".noViewContent").show();
	}
}

var attrScheme = {
	tool: {
		loadScript: function (src, callback) {
			var script = document.createElement('script'), head = document.getElementsByTagName('head')[0];
			script.type = 'text/javascript';
			script.src = src;
			if (script.addEventListener) {
				script.addEventListener('load', function () {
					callback();
				}, false);
			} else if (script.attachEvent) {
				script.attachEvent('onreadystatechange', function () {
					var target = window.event.srcElement;
					if (target.readyState == 'loaded') {
						callback();
					}
				});
			}
			head.appendChild(script);
		}
	},
	hideTab: function (schemeData, name) {
		if (schemeData != null) {
			if (schemeData["hide"] != null && schemeData["hide"][name] != null) {
				$("li[name=toolbartab]").each(function () {
					if ($.inArray($(this).attr("toolbarId"), schemeData["hide"][name]) > -1) {
						$(this).remove();
					}
				});
			}
			if (window.parent.isManageProperties === true && schemeData["readonly"] != null && schemeData["readonly"][name] != null) {
				this.doReadOnly(function(){
					$("li[name=toolbartab]").each(function () {
						var id = $(this).attr("toolbarId");
						if ($.inArray(id, schemeData["readonly"][name]) > -1) {
							//存在待解决问题，不能够单纯运用此方法只读所有UI
							window.changeFormToReadonly($("#" + id));
						}
					});
				})
			}
		}
	},
	hideProps: function (schemeData,name) {
		if (schemeData != null) {
			if (schemeData["hide"] != null && schemeData["hide"][name] != null) {
				var hidePropsHelperSet = {
					"historyField": "remove",
					"isCancelProcess": "remove",
					"cancelProcessExclusiveActivitiesInput": "remove",
					"isResetLostHistory": "remove",
					"isPrintForm": "remove",
					"printFormMaxTimes": "remove",
					"printConfigSel": "remove",
					"printPageSize": "remove",
					"printCommentControl": "remove",
					"isCommentsLib": "remove",
					"commentsLibFilterCombox": "remove",
					"emailNotifyType": function (obj) {
						$(obj).remove();
						$("div[propsTag=emailNotifyTemplate]").remove();
					}
				};
				$("[propsTag]").each(function () {
					var propsTag = $(this).attr("propsTag");
					if ($.inArray(propsTag, schemeData["hide"][name]) > -1) {
						if (hidePropsHelperSet[propsTag] == "remove") {
							$(this).remove();
						} else if (typeof hidePropsHelperSet[propsTag] == "function") {
							hidePropsHelperSet[propsTag](this);
						} else {
							$(this).hide();
						}
					}
				});
				var removeEditor = ["ccTaskButtonLabel", "delegateTaskButtonLabel"];
				for (var m in removeEditor) {
					var vv = removeEditor[m];
					if ($.inArray(vv, schemeData["hide"][name]) > -1) {
						var parent = $("#" + vv).parent();
						var val = $("#" + vv).val();
						var newH = "<span type=\"text\" class=\"console-opt-title\">" + val + "</span>";
						$("#" + vv).hide();
						parent.append(newH);
					}
				}
			}
			if (window.parent.isManageProperties === true && schemeData["readonly"] != null && schemeData["readonly"][name] != null) {
				var readPropsHelperSet = {
					"routeScheme": function($obj){
						$obj.find("button").removeAttr("onclick");
						var $dels = $obj.find(".awsui-item-del");
						$dels.parent().css("padding-right","5px");
						$dels.remove();
						$obj.find(".selectRange_add").remove();
						$obj.find("i,div").off("click").removeAttr("onclick");
						window.changeFormToReadonly($obj);
					}
				};
				this.doReadOnly(function(){
					$("[propsTag]").each(function () {
						var propsTag = $(this).attr("propsTag");
						if ($.inArray(propsTag, schemeData["readonly"][name]) > -1) {
							if(readPropsHelperSet[propsTag]){
								readPropsHelperSet[propsTag]($(this));
							}else{
								//存在待解决问题，不能够单纯运用此方法只读所有UI，暂时仅支持路由方案
								window.changeFormToReadonly($("#" + id));
							}
						}
					});
				})
			}
		}
	},
	doReadOnly : function(callback){
		var doRead = function () {
			$(function () {
				callback();
			});
		}
		if (window.needReadonlyScheme) {
			//直接调用
			doRead();
		} else {
			if (!window.changeFormToReadonly) {
				//页面不是只读
				window.needReadonlyScheme = true;
				this.tool.loadScript("../apps/_bpm.platform/js/model/console.m.model.detail.readonly.js", doRead)
			}
		}
	}
}

function propertiesKeyText() {
	//一个工具方法用于生成 {ccTaskButtonLabel: "传阅按钮名称" ,completeButtonLabel: "办理按钮名称"} 数据
	var ss = [];
	var kk = function (obj, z) {
		z = z == null ? 0 : z;
		if (z > 8) {
			return "无key";
		}
		if (obj.attr("tag") != null) {
			return obj.attr("tag");
		} else {
			z++;
			return kk(obj.parent(), z);
		}
	};
	$(".prop.item-left").each(function () {
		ss.push({
			key: kk($(this)),
			name: $(this).text()
		});
	});
}
