$(document).ready(function () {
	parent.$("#BTN_Default_Action").text(确定复制);
	parent.$("#BTN_Default_Action").attr("onclick", "dialog_toolbar_action_page_frame_send();return false;");
});

/**
 * 表单模板复制
 */
function send() {
	var taskInstId = parent.$("#taskInstId").val();
	var processInstId = parent.$("#processInstId").val();
	var userTaskDefId = parent.$("#userTaskDefId").val();
	var processDefId = parent.$("#processDefId").val();
	var formDefId = parent.$("#formDefId").val();
	var temporaryProcessInstId;
	var isSelected = false;
	if (!taskInstId || !processInstId || !userTaskDefId || !processDefId || !formDefId) {
		$.simpleAlert("流程实例不存在", "warning", 1500);
		return false;
	}
	if ($("#mobile").val() == "true") {
		$("input.mobile_selected").each(function () {
			if ($(this).is(":checked")) {
				temporaryProcessInstId = $(this).attr("bindid");
				isSelected = true;
			}
		});
	}
	else {
		$("input.tmpSelectDef").each(function () {
			if ($(this).is(":checked")) {
				temporaryProcessInstId = $(this).attr("bindid");
				isSelected = true;
			}
		});
	}
	if (!isSelected) {
		$.simpleAlert("选择一个模板");
		parent.$("#btn1,#btn0").removeAttr("disabled");
		return false;
	}
	if (isSelected) {
		disableAll();
		$.simpleAlert("正在加载数据", "loading");
		setTimeout(function (){completeCopy(processInstId,userTaskDefId,processDefId,taskInstId,formDefId,temporaryProcessInstId)},900);
	}
};

function  completeCopy(processInstId,userTaskDefId,processDefId,taskInstId,formDefId,temporaryProcessInstId) {
	awsui.ajax.request({
		type: "POST",
		url: "./jd",
		dataType: "json",
		data: {
			cmd: "CLIENT_COMMON_FORM_COMPLETE_COPY",
			sid: $('#sid').val(),
			processInstId: processInstId,
			userTaskDefId: userTaskDefId,
			processDefId: processDefId,
			taskInstId: taskInstId,
			formDefId: formDefId,
			temporaryProcessInstId: temporaryProcessInstId
		},
		success: function (data) {
			if ($("#isMobile").val() == "true") {
				parent.$("#MD_Div").hide();
				parent.$("#frmMain").find("#aws-form-container").show();
			}
			else {
				parent.$("#dialog_toolbar_action").dialog("close");
			}
			parent.AWSFormMainUtil.refreshPage();//刷新页面
		}
	});
}

