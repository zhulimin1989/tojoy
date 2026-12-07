$(document).ready(function () {
	$("#uiType").on("change", function () {
		var uiType = $(this).val();
		var config = "";
		if (uiType == $("#uiId").val()) {
			config = $("#config").val();
		}
		config = encodeURIComponent(config);
		var url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_M_UI_CONFIG&uiId=" + uiType + "&boItemId=" + $("#boItemId").val() + "&boDefId=" + $("#boDefId").val() + "&config=" + config + "&fieldName=" + $("#fieldName").val();
		$("#configFrm").attr("src", url);
	});
	var uiType = $("#uiId").val();
	if(uiType == "AWSUI.DateTime"){
		$("#uiType").html("<option value='AWSUI.Date'>日期</option><option value='AWSUI.DateTime'>日期时间</option>");
	}
	$("#uiType").val(uiType).trigger("change");
});