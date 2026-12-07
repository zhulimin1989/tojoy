$(function(){
	$("#useSsl").check("option", "checked", properties["useSsl"] == "true");
	var sGridwidth = $("#sGrid").parent().width();
	buildGrid("sGrid", properties.sp, {width: sGridwidth}, []);
	var rGridwidth = $("#rGrid").parent().width();
	buildGrid("rGrid", properties.rp, {width: rGridwidth}, []);
});

function getProfile() {
	var json = getFormData($("#frmMain"), ignorePropList);
	json["sp"] = getDiyData("sGrid");
	json["rp"] = getDiyData("rGrid");
	return awsui.encode(json);
}

// 校验方法
function isValid(){
	if (!checkInput([ "bootstrap.servers" ], [ "bootstrap.servers" ])) {
		return false;
	}

	return true;
}