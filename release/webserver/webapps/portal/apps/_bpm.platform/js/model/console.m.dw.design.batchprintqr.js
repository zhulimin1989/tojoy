$(document).ready(function () {
	if (isSql) {
		$(".isSqlShow").show();
		$(".isBoShow").hide();
		$(".isBindidShow").show();
		
		function formatState(state) { // select2的前缀实现方法
			var $state = state.name;
			return $state;
		}
	 
		
		var opt = {
			width: "100%",
			dropdownAutoWidth: true,
			allowClear: true,
			placeholder: "请选择表单",
			templateResult: formatState,
			templateSelection: formatState,
			data: formListForSql
		};
		$("#batchPrintQrformId").select2(opt);
		/*
		var opt = {
			width: "100%",
			data: columnList,
			placeholder: "请选择BINDID列",
			allowClear: true
		};
		$("#bindIdColumn").select2(opt);
		*/
		var opt = {
			width: "100%",
			allowClear: true,
			placeholder: "请选择BINDID列",
			data: columnList
		};
		$('#bindIdColumn').boMetadataSelect(opt);
		if (config.length > 0) {
			$("#bindIdColumn").val(config[0].bindIdColumn).trigger("change");
		} else {
			$("#bindIdColumn").val("BINDID").trigger("change");//还未保存设置 第一次进入设置页面 如果列属性中有BINDID 默认选中
			$("#tip").find("span").text("自动匹配数据，请点击“确定”后，保存数据");
			$("#tip").show();
		}
		$("#batchPrintQrformId").val(formDefId).trigger("change");
	} else if (isBo) {
		//bo存储模型
		$(".isSqlShow").hide();
		$(".isBoShow").show();
		$(".isBindidShow").hide();
		var opt = {
			width: "100%",
			allowClear: true,
			placeholder: "请选择表单",
			dropdownAutoWidth: true,
			data: formList
		};
		$("#batchPrintQrformIdForBo").select2(opt);
		if (defaultFormId != "" && defaultFormName != "") {
			$("#batchPrintQrformIdForBo").val(defaultFormId).trigger("change");
			$("#tip").find("span").text("自动匹配数据，请点击“确定”后，保存数据");
			$("#tip").show();
		} else {
			$("#batchPrintQrformIdForBo").val(formDefId).trigger("change");
		}
	}
	if (msgInfo != "" && isBo) {
		$("#tip").find("span").text(msgInfo);
		$("#tip").show();
		// $.simpleAlert(msgInfo, "info", 2000);
	}
});

function openForms() {
	var processDefId = "";
	var elementId = "";
	var url = encodeURI('./w?sid=' + sessionId + '&cmd=CONSOLE_M_PROCESS_USERTASK_ACTIVEAPP_SELECTFORM_OPEN&processDefId=' + processDefId + '&elementId=' + elementId + '&appId=' + appId + '&newTime=' + new Date().toLocaleString());
	openDlg('selectFormIframe', 'selectFormDialog', 500, 320, "表单库", url, []);
}

function openDlg(iframeId, dialogId, width, height, title, url, btn, isShow) {
	if (document.getElementById(dialogId).style.display != 'none') {
		return false;
	}
	jQuery('#' + iframeId).attr('src', url);
	jQuery('#' + dialogId).attr('title', title);
	jQuery('#' + dialogId + "_content").css({
		height: $(window).height() - 100
	});
	var option = {width: width};
	if (btn) {
		option["buttons"] = btn;
	}
	if (isShow == undefined) {
		isShow = true;
	}
	option["closable"] = isShow;
	option["onClose"] = function () {
		jQuery('#' + iframeId).attr('src', "../commons/wait.htm");
	};
	$("#" + dialogId).dialog(option);
	return false;
}

function selectFrom(processDefId, elementId) {
	var node = document.getElementById("selectFormIframe").contentWindow.tree.getSelectedNode();
	var formId = node.formId;
	var name = node.name;
	if (!node || !node.formId) {
		$.simpleAlert(请选择表单, "info", 2000);
		return false;
	}
	$("#batchPrintQrformId").val(formId);
	$("#batchPrintQrform").val(name);
	jQuery("#selectFormDialog").dialog("close");
	$("#tip").hide();
}

function getBatchPrintQrConfig() {
	var configJsons = [];
	var configJson = {};
	var formId = "";
	if (isSql) {
		formId = $("#batchPrintQrformId").val();
		var bindIdColumn = $("#bindIdColumn").val();
		configJson.bindIdColumn = bindIdColumn;
	} else {
		formId = $("#batchPrintQrformIdForBo").val();
	}
	configJson.formDefId = formId;
	configJsons.push(configJson);
	return awsui.encode(configJsons);
}

//保存前校验
function validate() {
	var flag = true;
	var formId = "";
	if (isSql) {
		formId = $("#batchPrintQrformId").val();
		
	} else {
		formId = $("#batchPrintQrformIdForBo").val();
	}
	if (!formId) {
		$.simpleAlert("请选择表单", "info", 2000);
		return;
	}
	return flag;
}