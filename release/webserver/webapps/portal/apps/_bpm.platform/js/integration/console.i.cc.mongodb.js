$(function(){
	$("#useSsl").check("option", "checked", properties["useSsl"] == "true");
});

function getProfile() {
	var json = getFormData($("#frmMain"), ignorePropList);
	return awsui.encode(json);
}

function isValid(){
	if (!checkInput([ "host", "database" ], [ "服务器IP", "默认库" ])) {
		return false;
	}

	return true;
}