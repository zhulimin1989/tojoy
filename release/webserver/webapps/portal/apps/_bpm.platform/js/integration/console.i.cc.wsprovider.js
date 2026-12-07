/**
 * by hhq
 */
$(document).ready(function() {
	
	var debugOpt = {
		swheight: 20
	};
	$("#debug").switchButton(debugOpt).changeStatus(debug);
	$("#audit").switchButton(debugOpt).changeStatus(audit);
	svTypeChange();
})
function trim(str){
	if(str==null){
		return "";
	}
    return str.replace(/(^\s*)|(\s*$)/g, "");
}

function svTypeChange(){
	var type = $("#svType").val();
	if (type == "soap") {
		$("#implTR").hide();
		$(".implTR").hide();
		$("#proxyTR").show();
		$(".proxyTR").show();
	}else{
		$("#implTR").show();
		$(".implTR").show();
		$("#proxyTR").hide();
		$(".proxyTR").hide();
	}
}

function getVal(r){
    var value = "";
    if ($("#" + r).length > 0) {
        value = $("#" + r).val();
    }
    return trim(value); // trim(value)
}
// 校验方法
function isValid(){
	var ps = ["name","serviceId"];
	var psTip = ["服务名称", "服务ID"];
	var valid = true;
	for(var i=0;i<ps.length;i++){
		var id = ps[i];
		var datas = getVal(id);
		if (datas.length == 0) {
			$.simpleAlert("[" + psTip[i] + "]" + "不能为空", "info");
			valid = false;
			return false;
		}
	}
	var type = $("#svType").val();
	if (type == "sr" && $("#serviceImpl").val() == "") {
		$.simpleAlert("服务实现不能为空", "info");
		return false;
	}else if (type == "soap" && $("#svProxy").val() == "") {
		$.simpleAlert("Web服务不能为空", "info");
		return false;
	}
	if(!valid){
		return false;
	}
	return true;
}
// 获得当前配置信息
function getProfile(){
	var profile = {};
	var ps = ["name", "serviceId","serviceInterType", "policy","desc","group","sei","serviceImpl","audit","svType","svProxy"];
	var serviceImplTypeVal = $("input[name='serviceImplType']:checked").val();
	var serviceTranType = $("input[name='serviceTranType']:checked").val();
	var audit = $('#audit').prop("checked");
	if (typeof(audit) ==  'undifend'){
		audit =false;
	}
	for(var i=0;i<ps.length;i++){
		profile[ps[i]] = $("#" + ps[i]).val();
	}
	profile['serviceImplType'] = serviceImplTypeVal;
	profile['serviceTranType'] = serviceTranType;
	profile['audit'] = audit;
	return awsui.encode(profile);
}
