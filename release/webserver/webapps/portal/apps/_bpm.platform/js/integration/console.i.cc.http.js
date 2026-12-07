$(document).ready(function(){
	var contextData = {};
	contextData.data = ["*"];
	contextData.appId = $("#appId").val();
	var option = {
		sid: parent.sid,
		defaultValue: $("#httpUrl").val(),
		contextData: contextData,
		id: "httpUrl"
	}
	$("#httpUrl").awsFormula(option);
	$("#cc-info-title").off("click").on("click", function () {
		$(this).siblings().removeClass('current');
		$(this).addClass('current');
		$("#ccinfo-tab-content").show();
		$("#ccrelation-tab-content").hide();
	});
	$("#cc-relation-title").off("click").on("click", function () {
		$("#ccrelation-tab-content").empty();
		$(this).siblings().removeClass('current');
		$(this).addClass('current');
		$("#ccinfo-tab-content").hide();
		$("#ccrelation-tab-content").show();
		getCcRelationData();
	});
	
	var debugOpt = {
		swheight: 20
	};
	var onsw = $(".js-switch-on").switchButton(debugOpt);
	onsw.changeStatus(debug);
	var width = $("#paramsGrid").parent().width();
	buildGrid("paramsGrid", params, {width: width});
	//buildGrid("diyGrid",diyData);
	DisplayName();
	var selectW = "100%";
	$("input[name='idcheck']").on("ifChanged", DisplayName);
	var selectopt = {
		width: selectW
	}
	$("#method").select2(selectopt);
	$("#method").val(methodVal).trigger("change");
	var selectopt = {
		width: selectW
	}
	$("#encoding").select2(selectopt);
	$("#encoding").val(encodingVal).trigger("change");
});

function DisplayName(){
	var v = $("#idcheck_1").prop("checked");
	if (v == 1) {
		$("#utr").css("display", "");
		$(".utr").css("display", "");
	} else {
		$("#utr").css("display", "none");
		$(".utr").css("display", "none");
	}
}

function trim(str){
    return str.replace(/(^\s*)|(\s*$)/g, "");
}

function getVal(r){
    var value = $("#" + r).val();
    return trim(value);
}
// 校验方法
function isValid(){
	var ps = ["httpUrl"];
	var psTip = ["HTTP(s) URL"];
	var valid = true;
	for(var i=0;i<ps.length;i++){
		var id=ps[i];
		var datas=getVal(id);
		if (datas.length == 0) {
			$.simpleAlert("[" + psTip[i] + "]" + "不能为空","info",1500,{model:true});
			valid = false;
			return false;
		}
	}
	
	if(!valid){
		return false;
	}
	
	return true;
}

	// 获得当前配置信息
	function getProfile() {
		var profile = {};
		var ps = [ "user", "password", "httpUrl", "method", "encoding", "group", "desc"];
		for (var i = 0; i < ps.length; i++) {
			profile[ps[i]] = $("#" + ps[i]).val();
		}
		profile["diyData"] = "";
		profile["params"] = getDiyData("paramsGrid");
		profile["idcheck"] = $("#idcheck_1").prop("checked");
		if(window.getExtendProps){
			var ext = getExtendProps();
			if(ext===false){
				return;
			}
			if (ext != null && ext != "") {
				profile.extprops = ext;
			}
		}
		return awsui.encode(profile);
	}