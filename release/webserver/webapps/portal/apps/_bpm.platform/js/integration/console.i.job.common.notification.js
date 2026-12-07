$(document).ready(function () {
	var contextData = {};
	contextData.data = ["*"];
	contextData.appId = hisAppId;
	var option = {
		sid: sid,
		defaultValue: $("#startCondition").val(),
		contextData: contextData,
		id: "startCondition"
	}
	$("#startCondition").awsFormula(option);
});

function openUpdateMailTemplate(id) {
	$.openSidebar({
		url: "./w?sid=" + sid + "&cmd=com.actionsoft.apps.addons.mail_GET_EMAIL_TEMPLATE_PAGE&id=" + id,
		title: "修改模板",
		closeText: "收起",
		width: "80%",
		isMode: true,
		duration: "slow",
		color: "#fff",
		iframeId: "templatePage"
	});
}

function openViewMailTemplate(id) {
	$.openSidebar({
		url: "./w?sid=" + sid + "&cmd=com.actionsoft.apps.addons.mail_GET_EMAIL_PREVIEW_TEMPLATE_PAGE&id=" + id,
		title: "预览模板",
		closeText: "收起",
		width: "80%",
		isMode: true,
		duration: "slow",
		color: "#fff",
		iframeId: "templatePreviewPage"
	});
}

function openUpdateSmsTemplate(id) {
	$.openSidebar({
		url: "./w?sid=" + sid + "&cmd=com.actionsoft.apps.addons.sms_template_info_page&id=" + id,
		title: "修改模板",
		closeText: "收起",
		width: "80%",
		isMode: true,
		duration: "slow",
		color: "#fff",
		iframeId: "templatePage"
	});
}

function openViewSmsTemplate(id) {
	$.openSidebar({
		url: "./w?sid=" + sid + "&cmd=com.actionsoft.apps.addons.sms_preview_template&id=" + id,
		title: "预览模板",
		closeText: "收起",
		width: "80%",
		isMode: true,
		duration: "slow",
		color: "#fff",
		iframeId: "templatePreviewPage"
	});
}

