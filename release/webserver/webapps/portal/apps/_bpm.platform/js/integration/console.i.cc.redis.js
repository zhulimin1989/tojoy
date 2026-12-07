$(function(){
	//$("#smode").customSelect(properties.smode);
	changeSMode();
	$("#usePool").check("option", "checked", properties["usePool"] == "true");
	$("#useSsl").check("option", "checked", properties["useSsl"] == "true");
	var mode = $("#smode").val();
	$("#usePool").on("ifChanged", function () {
		if ($(this).prop("checked")) {
			$(".usePoolShow").show();
		} else {
			$(".usePoolShow").hide();
		}
	});
	if (mode == "nor") {
		if (properties["usePool"] == "true") {
			$(".usePoolShow").show();
		} else {
			$(".usePoolShow").hide();
		}
	} else {
		$(".usePoolShow").show();
	}
	
});

function changeSMode(){
	var mode = $("#smode").val();
	if (mode == "cluster") {
		$(".usePoolShow").show();
		$("#cluster").show();
		$("#sentinel,#nor,#pooltr").hide();
	} else if (mode == "sentinel") {
		$(".usePoolShow").show();
		$("#sentinel").show();
		$("#nor,#cluster,#pooltr").hide();
	} else {
		if (properties["usePool"] == "true") {
			$(".usePoolShow").show();
		} else {
			$(".usePoolShow").hide();
		}
		$("#nor,#pooltr").show();
		$("#sentinel,#cluster").hide();
	}
}

function getProfile() {
	var json = getFormData($("#frmMain"), ignorePropList);
	return awsui.encode(json);
}

// 校验方法
function isValid(){
	if (!checkInput(["name"], ["名称"])) {
		return false;
	}
	if (!checkInput(["dbIndex"], ["默认DB(dbIndex)"])) {
		return false;
	}
	var mode = $("#smode").val();
	if (mode == "cluster") {
		if (!checkInput([ "clusterNodes" ], [ "节点" ])) {
			return false;
		}
	} else if (mode == "sentinel") {
		if (!checkInput([ "masterName", "sentinels" ], [ "主服务名", "节点" ])) {
			return false;
		}
	} else {
		if (!checkInput([ "ip", "port" ], [ "服务器IP", "端口" ])) {
			return false;
		}
	}
	return true;
}