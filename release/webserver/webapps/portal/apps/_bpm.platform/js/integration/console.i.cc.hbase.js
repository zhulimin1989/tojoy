
$(function(){
	$("[name='security']").change(changeSecurity);
	changeSecurity();
	var width = $("#diyGrid").parent().width();
	buildGrid("diyGrid", gridData, {width: width}, gridKeyProps);
});

function changeSecurity() {
	var security = $("#security").val();
	if (security == "kerberos") {
		$(".ptr,.ktr").show();
	} else {
		$(".ptr,.ktr").hide();
	}
}

function getProfile() {
	var json = getFormData($("#frmMain"), ignorePropList);
	json["diyData"] = getDiyData();
	return awsui.encode(json);
}

// 校验方法
function isValid(){
	if (!checkInput([ "zookeeper", "zookeeper.znode.parent" ], [ "ZooKeeper连接",
		"Root ZNode"])) {
		return false;
	}
	return true;
}