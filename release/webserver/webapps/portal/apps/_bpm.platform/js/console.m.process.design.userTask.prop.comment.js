$(function () {
	var opt = {
		minimumResultsForSearch: "Infinity"
	}
	$("#actionType").select2(opt);
	$("#msgRequired").select2();
	initParallelGatewaySequenceFlowIdSelect2();
	setCommentI18NName();
});

function initParallelGatewaySequenceFlowIdSelect2() {
	$("#parallelGatewaySequenceFlowId").select2({
		minimumResultsForSearch: "Infinity",
		placeholder: 请选择要清除令牌的连线,
		closeOnSelect: false,
		multiple: true
	}).val([]).trigger("change");
}

// 审核菜单相关
// 打开审核菜单添加窗口
function showAuditList() {
	$("#optionName").css("border-right", "1px solid #e9e9e9");
	if ($("#auditMenuTable").find('.awsui-i18n-container').length > 0) {
		$("#auditMenuTable .aws_i18n_setting_holder").remove();
		var temp = $("#auditMenuTable .awsui-i18n-container").html();
		$("#auditMenuTable .awsui-i18n-container").parent().html(temp);
	}
	jQuery("#commentId").val('');
	jQuery("#commentIndex").val('-1');
	jQuery("#trTargetDefId").hide();
	jQuery("#trTargetId").hide();
	jQuery("#trRemindType").hide();
	jQuery("#trRemindClazz").hide();
	$("#isDefault").attr("checked", jQuery(".trrow").length == 0);//用prop方法设置不了值，没有变化
	$("#isValidateForm").attr("checked", !formReadonly);//用prop方法设置不了值，没有变化
	$("#msgRequired").val(-1).trigger("change");
	// 重置审核菜单表单
	jQuery('#auditMenuForm')[0].reset();
	jQuery("#targetDefId").val('');
	jQuery("#targetId").val('');
	jQuery("#targetDefNo").val('');
	jQuery("#trTargetNo").hide();
	jQuery('#actionType').trigger('change');
	setAuditMenuDlgSize(150);
	initTooltip();
	$("#optionName").focus();
	
	//20200602 Bug #60273 有限关闭审核菜单的SQL动作功能
	$("#compensateSQL").parent().hide();
	window["compensateSQL_Codemirror"].setValue("");
	jQuery("#compensateSQL").val("");
}

//打开审核菜单模板窗口
function showAuditModel() {
	var data = eval('(' + jQuery("#commentModels").val() + ')');
	$('#masterChk').check("option", "checked", false);
	for (var i = 0; i < templateCommArr.length; i++) {
		var tyy = templateCommArr[i].actionName;
		var flag = false;
		for (var j = 0; j < data.length; j++) {
			var actionName = data[j].actionName;
			if (actionName == tyy) {
				flag = true;
				break;
			}
		}
		$('#auditmenus' + i).check("option", "checked", flag);
	}
	var heigh = window.innerHeight - 100;
	if (heigh < 200) {
		heigh = 200;
	}
	var option = {
		title: 模板,
		"height": heigh,
		buttons: [
			{
				text: 确定,
				cls: "blue",
				handler: function () {
					var jsons = '';
					var isDefault = false;
					$('.auditmenus_tr[type="checkbox"]:checked').each(function () {
						var val = $(this).val();
						var js = eval("(" + val + ")");
						if (js['isDefault']) {
							if (!isDefault) {
								isDefault = true;
							} else {
								js['isDefault'] = false;
							}
						}
						jsons += JSON.stringify(js) + ',';
						count++;
					});
					var jsonArray = "[";
					if (jQuery(".trrow").length > 0) {
						jQuery(".trrow").each(function (i) {
							var tr = this;
							var actionName = jQuery(jQuery(tr).find("label").get(0)).text();
							var flag = true;
							for (var j = 0; j < templateCommArr.length; j++) {
								var tyy = templateCommArr[j].actionName;
								if (tyy == actionName) {
									flag = false;
									break;
								}
							}
							if (!flag) {
								return '';
							}
							var id = jQuery("#commentId_" + i).val();
							if (i == 0) {
								jsonArray += createJSonString(id, i, tr) + ',';
							} else {
								jsonArray += createJSonString(id, i, tr) + ',';
							}
						});
						if (isDefault == true) {
							jsonArray = jsonArray.replaceAll('"isDefault":"true"', '"isDefault":"false"');
							jsonArray = jsonArray.replaceAll('"actionName":"' + optionName + '","isDefault":"false"', '"actionName":"' + optionName + '","isDefault":"true"');
						}
						if (jsons.length > 0) {
							jsonArray += jsons;
							jsonArray = jsonArray.substring(0, jsonArray.length - 1);
						}
					} else {
						if (jsons.length > 0) {
							jsonArray += jsons;
							jsonArray = jsonArray.substring(0, jsonArray.length - 1);
						}
					}
					jsonArray += ']';
					jQuery.ajax({
						type: "POST",
						url: encodeURI("./w?sid=" + sessionId + '&cmd=CONSOLE_M_PROCESS_USERTASK_AUDITMENUS_PAGE&processDefId=' + jQuery("#processDefId").val() + "&elementId=" + jQuery("#elementId").val() + "&extendParamJson=" + jsonArray),
						success: function (msg) {
							var data = JSON.parse(msg);
							var exist = data.isexist;
							var auditMenuList = jQuery("#auditMenuListTable");
							if (exist) {
								$.simpleAlert(审核菜单已经存在, "info", 2000);
								return;
							}
							jQuery(".trrow").remove();
							auditMenuList.append(data.html);
							jQuery("#commentModels").val(data.json);
							auditModelDlg.dialog("close");
							setCommentI18NName();
							var w = window.innerWidth;
							var btn = w - 40;
							$("#auditMenuListTable .awsui-col-sm-8").css('max-width', btn * 0.666666667);
							$("#auditMenuListTable .awsui-col-sm-2").css('max-width', btn * 0.166666667);
						}
					});
					parent.enableAll();
				}
			},
			{
				text: 取消,
				handler: function () {
					auditModelDlg.dialog("close");
					parent.enableAll();
				}
			}
		]
	};
	var auditModelDlg = jQuery("#checkModelDlg").dialog(option);
	parent.disableAll();
}

// 创建一个新的菜单，添加到列表中
function createAuditList() {
	var show = 否;
	var isDefault = $("#isDefault").prop("checked");
	var isBack = $("#isBack").prop("checked");
	var isValidateForm = $("#isValidateForm").prop("checked");
	var optionName = $.trim(jQuery("#optionName").val());
	var actionTypeShow = "";
	var remindType = jQuery("#remindType").attr("checked") ? "ALL" : "";
	var actionType = jQuery("#actionType").val();
	var targetDefId = jQuery("#targetDefId").val();
	var targetId = jQuery("#targetId").val();
	var remindClazz = jQuery("#remindClazz").val();
	var compensateSQL = jQuery("#compensateSQL").val();
	var msgRequired = jQuery("#msgRequired").val();
	if ($("#targetNo").is(":visible")) {
		targetDefId = $("#targetNo").val()
	}
	if (targetDefId == null) {
		targetDefId = "";
	}
	if (jQuery("#trTargetId").is(":visible")) {
		if (targetId == null) {
			$.simpleAlert("[指定节点选项]" + 不允许为空, "info", 2000);
			return false;
		}
		targetDefId += "%" + jQuery("#targetId").val();
	}
	if ($("#trParallelGatewaySequenceFlow").is(":visible")) {
		var sfIds = jQuery("#parallelGatewaySequenceFlowId").val()
		if (sfIds != null && sfIds.length > 0) {
			targetDefId += "|" + jQuery("#parallelGatewaySequenceFlowId").val();
		}
	}
	var auditMenuList = jQuery("#auditMenuListTable");
	if (optionName == "") {
		$.simpleAlert("[" + 名称 + "]" + 不允许为空, "info", 2000);
		return false;
	}
	if (!checkValue(optionName)) {
		$.simpleAlert("[" + 名称 + "]" + 不允许包含 + "|'\"。、，+*/%^=\\!&:;~`#<>$" + 等字符, "info", 2000);
		return false;
	}
	var obj = jQuery("#actionType").get(0);
	var index = obj.selectedIndex;
	if (obj.value == "JUMP_TO_USERTASK" || obj.value == "BACK_TO_USERTASK_TERMINATE_TASK") {
		if (targetDefId == "") {
			$.simpleAlert("[" + 指定节点 + "]" + 不允许为空, "info", 2000);
			return false;
		}
	} else if (obj.value == "BACK_TO_USERTASK") {
	} else if (obj.value == "BACK_PARENTPROCESS_TO_USERTASK" || obj.value == "JUMP_PARENTPROCESS_TO_USERTASK") {
		// 如果父流程节点为空，则跳转到父流程开始节点
		// if (targetDefId == "") {
		// 	$.simpleAlert("[" + 指定节点号 + "]" + 不允许为空, "info", 2000);
		// 	return false;
		// }
	}
	if (isDefault == "true") {
		show = 是;
	}
	var jsons = "";
	if (jQuery("#commentId").val().length > 0) {// 编辑的状态
		var index = jQuery("#commentIndex").val();
		jQuery("#isBack_" + index).val(isBack);
		jQuery("#isValidateForm_" + index).val(isValidateForm);
		jQuery(jQuery("#tr_" + index).find("label").get(0)).find('.commentI18Name').text(optionName);
		jQuery(jQuery("#tr_" + index).find("label").get(1)).attr("actionType", actionType);
		jQuery("#commentId_" + index).val(jQuery("#commentId").val());
		jQuery("#actionType_" + index).val(actionType);
		jQuery("#remindType_" + index).val(remindType);
		jQuery("#remindClazz_" + index).val(remindClazz);
		jQuery("#targetDefId_" + index).val(targetDefId);
		jQuery("#isDefault_" + index).val(isDefault);
		jQuery("#compensateSQL_" + index).val(BASE64.encoder(escape(compensateSQL)));
		jQuery("#msgRequired_" + index).val(msgRequired);
	} else {// 新增
		var json = '{"actionName":"' + optionName;
		json += '","isDefault":' + isDefault;
		json += ',"orderIndex":"' + count + 1;
		json += '","actionType":"' + actionType;
		json += '","isBack":"' + isBack;
		json += '","isValidateForm":"' + isValidateForm;
		json += '","targetDefId":"' + targetDefId;
		json += '","msgRequired":"' + msgRequired;
		json += '","remindType":"' + remindType;
		json += '","remindClazz":"' + remindClazz;
		json += '","compensateSQL":"' + BASE64.encoder(escape(compensateSQL));
		json += '"}';
		jsons = json;
	}
	var jsonArray = "[";
	if (jQuery(".trrow").length > 0) {
		jQuery(".trrow").each(function (i) {
			var tr = this;
			var id = jQuery("#commentId_" + i).val();
			if (i == 0) {
				jsonArray += createJSonString(id, i, tr);
			} else {
				jsonArray += "," + createJSonString(id, i, tr);
			}
		});
		if (isDefault == true) {
			jsonArray = jsonArray.replaceAll('"isDefault":"true"', '"isDefault":"false"');
			jsonArray = jsonArray.replaceAll('"actionName":"' + optionName + '","isDefault":"false"', '"actionName":"' + optionName + '","isDefault":"true"');
		}
		if (jsons.length > 0) {
			jsonArray += "," + jsons;
		}
	} else {
		if (jsons.length > 0) {
			jsonArray += jsons;
		}
	}
	jsonArray += "]";
	count++;
	awsui.ajax.request({
		type: "POST",
		url: "./w",
		data: {
			sid: sessionId,
			cmd: "CONSOLE_M_PROCESS_USERTASK_AUDITMENUS_PAGE",
			processDefId: jQuery("#processDefId").val(),
			elementId: jQuery("#elementId").val(),
			extendParamJson: jsonArray
		},
		alert: false,
		success: function (msg) {
			var data = JSON.parse(msg);
			var exist = data.isexist;
			if (exist) {
				$.simpleAlert(审核菜单已经存在, "info", 2000);
				return;
			}
			jQuery(".trrow").remove();
			auditMenuList.append(data.html);
			jQuery("#commentModels").val(data.json);
			setCommentI18NName();
			// 非编辑状态时，重置内容
			if (jQuery("#commentId").val().length == 0) {
				// 重置内容
				$("#isDefault").prop("checked", jQuery(".trrow").length == 0);
				$("#isBack").prop("checked", false);
				$("#isValidateForm").prop("checked", !formReadonly);
				jQuery("#optionName").val("");
				jQuery("#remindType").prop("checked", false);
				jQuery("#actionType").val("").trigger("change");
				jQuery("#targetDefIdCK").val("");
				jQuery("#trTargetNo").hide();
				jQuery("#targetNo").val("");
				jQuery("#remindClazz").val("");
				jQuery("#compensateSQL").val("");
				jQuery("#msgRequired").val(-1).trigger("change");
				window["compensateSQL_Codemirror"].setValue("");
				initTooltip();
				changeActivityType($("#actionType").get(0));
				$("#optionName").focus();
			} else {
				jQuery("#dlg_title").dialog("close");
				parent.enableAll();
				// 编辑后关闭
			}
			var w = window.innerWidth;
			var btn = w - 40;
			$("#auditMenuListTable .awsui-col-sm-8").css('max-width', btn * 0.666666667);
			$("#auditMenuListTable .awsui-col-sm-2").css('max-width', btn * 0.166666667);
		}
	});
}

function createJSonString(id, i, tr) {
	var OpinionName = jQuery(jQuery(tr).find("label").get(0)).find('.commentI18Name').text();
	// var isDefault = jQuery(jQuery(tr).find("label").get(1)).attr("isdefault");
	var actionType = jQuery(jQuery(tr).find("label").get(1)).attr("actionType");
	var orderIndex = jQuery(jQuery(tr).find("label").get(2)).attr("orderindex");
	var isDefault = jQuery(jQuery(tr).find("input[id^=isDefault_]")).val();
	var isBack = jQuery("#isBack_" + i).val();
	var isValidateForm = jQuery("#isValidateForm_" + i).val();
	var targetDefId = jQuery("#targetDefId_" + i).val();
	var remindType = jQuery("#remindType_" + i).val();
	var remindClazz = jQuery("#remindClazz_" + i).val();
	var msgRequired = jQuery("#msgRequired_" + i).val();
	var compensateSQL = jQuery("#compensateSQL_" + i).val();
	if (compensateSQL == undefined) {
		compensateSQL = "";
	}
	var json = '{"actionName":"' + OpinionName;
	json += '","isDefault":"' + isDefault;
	json += '","orderIndex":"' + orderIndex;
	json += '","actionType":"' + actionType;
	json += '","isBack":"' + isBack;
	json += '","isValidateForm":"' + isValidateForm;
	json += '","targetDefId":"' + targetDefId;
	json += '","remindType":"' + remindType;
	json += '","remindClazz":"' + remindClazz;
	json += '","compensateSQL":"' + compensateSQL;
	json += '","msgRequired":"' + msgRequired;
	if (id) {
		json += '","id":"' + id;
	}
	json += '"}';
	return json;
}

function setCommentI18NName() {
	if ($("#processDefVersionId").val() != '') {
		$("#auditMenuListTable #optionName_label").i18n({
			metadataType: "PROCESSNODE_COMMENTNAME_",
			createKey: function (ele, obj) {
				var keyid = "PROCESSNODE_COMMENTNAME_" + $("#processDefVersionId").val() + "_" + elementId + "_" + $(ele.ele[0]).parent().parent().parent().find('input[id^=commentId_]').val();
				return keyid;
			},
			appId: $("#appId").val(), //页面上有appId的input可以不用写
			sid: $("#sid").val(),
			position: "right",
			css: {"height": '19px', 'line-height': '14px'},
			iconCss: {'font-size': '18px'},
			getValue: function (ele) {
				return $($(ele.ele[0]).find(".commentI18Name")).html();
			}
		});
	}
}

// 编辑审核菜单
function editComment(i, id) {
	// debugger
	jQuery("#commentIndex").val(i);
	$("#isDefault").prop("checked", jQuery("#isDefault_" + i).val() == "true" ? true : false);
	$("#isBack").prop("checked", jQuery("#isBack_" + i).val() == "true" ? true : false);
	$("#isValidateForm").prop("checked", jQuery("#isValidateForm_" + i).val() == "true" ? true : false);
	jQuery("#commentId").val(jQuery("#commentId_" + i).val());
	jQuery("#optionName").val(jQuery("#optionName_" + i).val());
	var actionTypeVal = jQuery("#actionType_" + i).val();
	jQuery("#remindClazz").val(jQuery("#remindClazz_" + i).val());
	$("#msgRequired").val(jQuery("#msgRequired_" + i).val()).trigger("change");
	initTooltip();
	// changeActivityType($("#actionType").get(0));
	// 退回类，结束节点、清除连线令牌
	// JUMP_TO_USERSTART,JUMP_TO_SPECIFY_USERTASK,BACK_TO_USERTASK_HISTORY,BACK_TO_PRE_USERTASK,BACK_TO_USERTASK_TERMINATE_TASK
	// targetDefId 存储跳转指定的节点%要结束任务的节点ID|要结束的令牌连线的ID（i:网关ID:连线ID，多个逗号分隔）
	// 要结束任务的节点ID回填到targetDefId，指定跳转到的节点回填到targetId
	jQuery("#actionType").val(actionTypeVal).trigger("change");
	if (actionTypeVal == "BACK_PARENTPROCESS_TO_USERTASK" || actionTypeVal == "JUMP_PARENTPROCESS_TO_USERTASK") {
		$("#targetNo").val(jQuery("#targetDefId_" + i).val());
	} else if (actionTypeVal == "JUMP_TO_USERSTART" || actionTypeVal == "BACK_TO_USERTASK_HISTORY" || actionTypeVal == "BACK_TO_PRE_USERTASK" || actionTypeVal == "BACK_TO_USERTASK_TERMINATE_TASK") {
		var valArr = [];
		var val = jQuery("#targetDefId_" + i).val();
		if (val.indexOf("|") > -1) {
			val = val.substring(0, val.indexOf("|"));
		}
		if (val.length > 0) {
			valArr = val.split(",");
			jQuery("#targetDefId").val(valArr).trigger("change");
		}
	} else if (actionTypeVal == "JUMP_TO_SPECIFY_USERTASK") {
		var valArr = [];
		var targetValArr = [];
		var val = jQuery("#targetDefId_" + i).val();
		if (val.indexOf("|") > -1) {
			val = val.substring(0, val.indexOf("|"));
		}
		var targetDefIdVal = "";
		var targetIdVal = "";
		if (val.length > 0) {
			if (val.indexOf("%") > -1) {
				var arr = val.split("%");
				targetDefIdVal = arr[0];
				if (arr.length == 2) {
					targetIdVal = arr[1];
				}
			}
			valArr = targetDefIdVal.split(",");
			targetValArr = targetIdVal.split(",");
			jQuery("#targetDefId").val(valArr).trigger("change");
			jQuery("#targetId").val(targetValArr).trigger("change");
		}
	} else {
		jQuery("#targetDefId").val(jQuery("#targetDefId_" + i).val()).trigger("change");
	}
	if (jQuery("#compensateSQL_" + i).val() != undefined && jQuery("#compensateSQL_" + i).val()!="") {
		$("#compensateSQL").parent().show();
		window["compensateSQL_Codemirror"].setValue(unescape(BASE64.decoder(jQuery("#compensateSQL_" + i).val())));
		jQuery("#compensateSQL").val(unescape(BASE64.decoder(jQuery("#compensateSQL_" + i).val())));
		if($("#trTargetDefId").is(":visible")&&$("#trParallelGatewaySequenceFlow").is(":visible")){
			setAuditMenuDlgSize(310);
		}else {
			setAuditMenuDlgSize(240);
		}
	}else{
		$("#compensateSQL").parent().hide();
		if($("#trTargetDefId").is(":visible")&&$("#trParallelGatewaySequenceFlow").is(":visible")){
			setAuditMenuDlgSize(240);
		}else {
			setAuditMenuDlgSize(190);
		}
	}
	
	
	if ($("#trParallelGatewaySequenceFlow").is(":visible")) {
		var valArr = [];if($("#trTargetDefId").is(":visible")&&$("#trParallelGatewaySequenceFlow").is(":visible")){
			setAuditMenuDlgSize(310);
		}else {
			setAuditMenuDlgSize(240);
		}
		var val = jQuery("#targetDefId_" + i).val();
		if (val.indexOf("|") > -1) {
			val = val.substring(val.indexOf("|") + 1, val.length);
		}
		if (val.length > 0) {
			valArr = val.split(",");
			jQuery("#parallelGatewaySequenceFlowId").val(valArr).trigger("change");
		}
	}
	if ($("#processDefVersionId").val() != '') {
		var newOption = $("<input value='" + jQuery("#optionName_" + i).val() + "' type=\"text\" class=\"awsui-input\" placeholder=\"名称\" id=\"optionName\" style=\"width: 200px;\" maxlength=\"256\"/>")
		if ($("#optionName").parent().hasClass('awsui-i18n-container')) {
			var tt = $("#optionName").parent().parent();
			$("#optionName").parent().remove();
			tt.append(newOption);
		}
		$("#optionName").i18n({
			metadataType: "PROCESSNODE_COMMENTNAME_",
			keyID: $("#processDefVersionId").val() + "_" + elementId + "_" + $("#auditMenuForm #commentId").val(),
			appId: $("#appId").val(), //页面上有appId的input可以不用写
			sid: $("#sid").val(), //页面上有sid的input可以不用写
			uiType: "input",
			getValue: function (e) {
				return $(e.ele[0]).context.value
			}
		});
	}
}

function removeAuditList(id) {
	var options = {
		title: 提示,
		content: 确认删除审核菜单吗,
		model: false,
		onConfirm: function () {
			var params = {
				sid: $dom('sid').value,
				cmd: 'CONSOLE_M_PROCESS_USERTASK_AUDITMENUSLIST_REMOVE',
				idList: id,
				processDefId: $dom('processDefId').value,
				auditSets: jQuery("#commentModels").val()
			};
			sendAjax(params);
		}
	};
	$.confirm(options);
}

function sendAjax(params) {
	jQuery.mask();
	jQuery.simpleAlert(正在处理请求请稍候 + "...", "loading", "no");
	jQuery.ajax({
		type: "POST",
		url: "./w",
		data: params,
		success: function (msg) {
			data = JSON.parse(msg);
			jQuery("#commentModels").val(data.auditSets);
			jQuery(".trrow").remove();
			jQuery("#auditMenuListTable").append(data.html);
			jQuery.mask("close");
			jQuery.simpleAlert("close");
			setCommentI18NName();
			var w = window.innerWidth;
			var btn = w - 40;
			$("#auditMenuListTable .awsui-col-sm-8").css('max-width', btn * 0.666666667);
			$("#auditMenuListTable .awsui-col-sm-2").css('max-width', btn * 0.166666667);
		}
	});
}

// 审核菜单排序
function execAuditMenuOrder(id, cmd) {
	var params = {
		sid: $dom('sid').value,
		cmd: cmd,
		idList: id,
		processDefId: $dom('processDefId').value,
		auditSets: jQuery("#commentModels").val()
	};
	sendAjax(params);
}

function setAuditMenuDlgSize(height) {
	height = height + 40 + 10;
	var css;
	if (window.screen.availHeight < 800 && height > 220) {
		height = $(window).height() - 50;
		$("#dialog_audit_content").css("overflow-x", "hidden");
		// $("#dialog_audit_content").css("overflow-y", "auto");
	} else {
		$("#dialog_audit_content").css("overflow", "hidden");
	}
	css = {
		height: (height) + "px"
	};
	jQuery("#dlg_title").css(css);
	css = {
		height: (height - 90) + "px"
	};
	$("#dialog_audit_content").css(css);
	if ($("#dlg_title").is(":hidden")) {
		jQuery("#dlg_title").dialog();
		parent.disableAll();
		jQuery("#dlg_title").find('h2').text(审核菜单);
	} else {
		jQuery("#dlg_title").height(height);
	}
}

var tip = "";

function showTooltip(tip) {
	$("#actionTypeTip").tooltip({
		bgcolor: "#000000",
		bordercolor: "#000000",
		color: "#ffffff",
		text: tip,
		position: "bottom",
		autoClose: true
	});
}

var tips = {
	"JUMP_TO_USERTASK": 指定节点目点任务完后直跳回当前点,
	"BACK_TO_USERTASK_HISTORY": 办理过程手动选退回当前节点前节点,
	"BACK_TO_USERTASK": 按历史执行轨迹退回到上个人工任务节点,
	"BACK_TO_PRE_USERTASK": 按首次到达该节点的历史执行轨迹退回到上个节点,
	"JUMP_PARENTPROCESS_TO_USERTASK": 流程是子流程场景时适用说明1,
	"BACK_PARENTPROCESS_TO_USERTASK": 该流程是子流程场景时适用说明2,
	"BACK_TO_USERTASK_TERMINATE_TASK": 通常用于并行包容分支的退回选中说明,
	"END_EVENT": 人工任务自然结束说明,
	"TERMINATE_EVENT": 人工任务终止结束说明,
	"JUMP_TO_SPECIFY_USERTASK":跳转到指定节点结束指定任务
}

function initTooltip(isTip) {
	var obj = $("#actionType").get(0);
	tip = "";
	if (obj.value == '') {
		tip = 可以参与该节点后继网关的条件判断;
	} else {
		tip = tips[obj.value];
	}
	$("#actionTypeTip").attr("title", tip);
	if (isTip) {
		showTooltip(tip);
	}
	setTimeout('$("#actionTypeTip").tooltip("close")', 2000);
	$("#tipInfo").text(tip);
}

function changeActivityType(obj, isTip) {
	//debugger
	var css;
	var height = 320;
	var index = obj.selectedIndex;
	$("#trTargetNo").hide();
	jQuery("#trTargetId").hide();
	jQuery("#trParallelGatewaySequenceFlow").hide();
	jQuery("#trTargetDefId td").removeClass("required");
	$("#targetDefId").attr("title", 请选择指定节点);
	var objVal = obj.value;
	if (objVal == '') {
		// 无此项，如果用户选择了终止流程，可通过SequenceFlow设置该条件，连向结束事件
		jQuery("#trTargetDefId").hide();
		jQuery("#trTargetId").hide();
		jQuery("#trRemindType").hide();
		jQuery("#trRemindClazz").hide();
		jQuery("#backyes").attr("checked", 'true');
		jQuery("#targetDefId").val("");
		jQuery("#targetId").val("");
		jQuery("#remindType").attr("checked", false);
		jQuery("#remindClazz").val("");
		height = 150;
	} else if (objVal == "JUMP_TO_USERTASK") {
		// ActionType:跳转等待（指定节点处理完再回来）
		// ActionType=JUMP_TO_USERTASK
		// IsBack=true
		// TargetDefId=选一个人工任务定义ID
		$("#targetDefId").attr("title", "请选择指定节点");
		jQuery("#trTargetDefId td").addClass("required");
		jQuery("#trTargetDefId").show();
		$("#targetDefId").select2({
			placeholder: "请选择指定节点",
			minimumResultsForSearch: "Infinity",
			multiple: false
		}).val("").trigger("change");
		jQuery("#trRemindType").hide();
		jQuery("#trRemindClazz").hide();
		jQuery("#backyes").attr("checked", 'true');
		jQuery("#remindType").attr("checked", false);
		jQuery("#remindClazz").val("");
		height = 190;
	} else if (objVal == "BACK_TO_USERTASK_HISTORY") {
		// ActionType:退回（当前节点前的历史任务节点）
		// ActionType=BACK_TO_USERTASK_HISTORY
		// IsBack=true
		// TargetDefId=选一个人工任务定义ID
		jQuery("#trTargetDefId").show();
		$("#targetDefId").select2({
			placeholder: 请选择指定节点,
			closeOnSelect: false,
			multiple: true
		}).val([]).trigger("change");
		jQuery("#trTargetId").hide();
		jQuery("#trRemindType").hide();
		jQuery("#trRemindClazz").hide();
		jQuery("#backyes").attr("checked", 'true');
		jQuery("#remindType").attr("checked", false);
		jQuery("#remindClazz").val("");
		jQuery("#trParallelGatewaySequenceFlow").show();
		initParallelGatewaySequenceFlowIdSelect2();
		height = 240;
	} else if (objVal == "BACK_TO_USERTASK" || objVal == "BACK_TO_PRE_USERTASK") {
		// 退回（从哪来回哪去）|| 退回（前一个节点）
		// ActionType=BACK_TO_USERTASK
		// IsBack=false
		// TargetDefId=空
		jQuery("#trTargetDefId").hide();
		jQuery("#trTargetId").hide();
		jQuery("#trRemindType").hide();
		jQuery("#trRemindClazz").hide();
		jQuery("#backyes").attr("checked", 'false');
		jQuery("#targetDefId").val("");
		jQuery("#targetId").val("");
		jQuery("#remindType").attr("checked", false);
		jQuery("#remindClazz").val("");
		if (objVal == "BACK_TO_PRE_USERTASK") {//退回（前一个节点）
			jQuery("#trTargetDefId").show();
			$("#targetDefId").select2({
				placeholder: 请选择指定节点,
				closeOnSelect: false,
				multiple: true
			}).val([]).trigger("change");
			jQuery("#trParallelGatewaySequenceFlow").show();
			initParallelGatewaySequenceFlowIdSelect2();
			height = 240;
		} else {
			height = 150;
		}
	} else if (objVal == "JUMP_TO_SPECIFY_USERTASK") {
		jQuery("#trTargetId").show();
		$("#targetId").select2({
			placeholder: "请选择指定节点",
			multiple: false
		}).val([]).trigger("change");
		jQuery("#trTargetDefId").show();
		$("#targetDefId").select2({
			placeholder: 请选择指定节点,
			closeOnSelect: false,
			multiple: true
		}).val([]).trigger("change");
		jQuery("#trRemindType").hide();
		jQuery("#trRemindClazz").hide();
		jQuery("#backyes").attr("checked", 'true');
		jQuery("#remindType").attr("checked", false);
		jQuery("#remindClazz").val("");
		jQuery("#trParallelGatewaySequenceFlow").show();
		initParallelGatewaySequenceFlowIdSelect2();
		height = 270;
	} else if (objVal == "BACK_TO_USERTASK_TERMINATE_TASK") {
		// ActionType:退回（结束指定节点任务）
		// ActionType=BACK_TO_USERTASK_TERMINATE_TASK
		// IsBack=true
		// TargetDefId=选一个人工任务定义ID
		jQuery("#trTargetDefId").show();
		jQuery("#trTargetDefId td").addClass("required");
		$("#targetDefId").select2({
			placeholder: 请选择指定节点,
			closeOnSelect: false,
			multiple: true
		}).val([]).trigger("change");
		jQuery("#trTargetId").hide();
		jQuery("#trTargetId").val();
		jQuery("#trRemindType").hide();
		jQuery("#trRemindClazz").hide();
		jQuery("#backyes").attr("checked", 'true');
		jQuery("#remindType").attr("checked", false);
		jQuery("#remindClazz").val("");
		jQuery("#trParallelGatewaySequenceFlow").show();
		initParallelGatewaySequenceFlowIdSelect2();
		height = 240;
	} else if (objVal == "JUMP_PARENTPROCESS_TO_USERTASK") {
		// ActionType:跳转等待（挂起当前，指定父流程节点处理完再回来）
		// ActionType=JUMP_PARENTPROCESS_TO_USERTASK
		// TargetDefId=空
		jQuery("#backyes").attr("checked", 'true');
		jQuery("#targetDefId").val("");
		jQuery("#targetId").val("");
		jQuery("#remindType").attr("checked", false);
		jQuery("#remindClazz").val("");
		jQuery("#trTargetDefId").hide();
		jQuery("#trTargetId").hide();
		jQuery("#trTargetNo").show();
		jQuery("#trRemindType").hide();
		jQuery("#trRemindClazz").hide();
		// jQuery("#remindClazz").val("");
		height = 190;
	} else if (objVal == "BACK_PARENTPROCESS_TO_USERTASK") {
		// ActionType:退回（终止当前节点所有子流程实例，跳转到指定父流程的节点）
		// ActionType=JUMP_TO_USERTASK
		// TargetDefId=指定一个节点号
		jQuery("#trTargetDefId").hide();
		jQuery("#trTargetId").hide();
		jQuery("#trTargetNo").show();
		jQuery("#trRemindType").hide();
		jQuery("#trRemindClazz").hide();
		jQuery("#backyes").attr("checked", 'true');
		jQuery("#remindType").attr("checked", false);
		jQuery("#remindClazz").val("");
		height = 190;
	} else if (objVal == "JUMP_TO_USERSTART") {
		// ActionType:跳转到开始节点
		// ActionType=JUMP_TO_USERSTART
		jQuery("#trTargetDefId").show();
		$("#targetDefId").select2({
			placeholder: 请选择指定节点,
			closeOnSelect: false,
			multiple: true
		}).val([]).trigger("change");
		jQuery("#trTargetId").hide();
		jQuery("#trRemindType").hide();
		jQuery("#trRemindClazz").hide();
		jQuery("#trParallelGatewaySequenceFlow").show();
		initParallelGatewaySequenceFlowIdSelect2();
		height = 240;
	} else if (objVal == "END_EVENT" || objVal == "TERMINATE_EVENT") {
		jQuery("#trTargetDefId").hide();
		jQuery("#trTargetId").hide();
		jQuery("#trTargetNo").hide();
		jQuery("#trRemindType").hide();
		jQuery("#trRemindClazz").hide();
		height = 150;
	}
	if (jQuery("#compensateSQL").val() != undefined && jQuery("#compensateSQL").val()!="") {
		height+=70;
	}
	setAuditMenuDlgSize(height);
	initTooltip(isTip);
}
function checkAuditMenu() {
	var isOk = true;
	if ($("#isSupplyComment").prop("checked")) {
		var msg = [], msgF = "审核菜单第{0}条";
		try {
			var coms = JSON.parse($("#commentModels").val())
			for (var i = 0, size_i = coms.length; i < size_i; i++) {
				var com = coms[i];
				if (com.actionType == "JUMP_TO_USERTASK" || com.actionType == "BACK_TO_USERTASK_TERMINATE_TASK") {
					if (com.targetDefId == "" || com.targetDefId == null) {
						isOk = false;
						msg.push(msgF.replace("{0}", i + 1) + com.actionName + "，[" + 指定节点 + "]" + 不允许为空);
					}
				} else if (com.actionType == "BACK_PARENTPROCESS_TO_USERTASK" || com.actionType == "JUMP_PARENTPROCESS_TO_USERTASK") {
					// if (com.targetDefId == "" || com.targetDefId == null) {
					// 	isOk = false;
					// 	msg.push(msgF.replace("{0}", i + 1) + com.actionName + "，[" + 指定节点号 + "]" + 不允许为空);
					// }
				}
			}
		} catch (e) {
		}
	}
	if (!isOk) {
		$.simpleAlert(msg.join("<br>"), "info", 3000);
	}
	return isOk;
}