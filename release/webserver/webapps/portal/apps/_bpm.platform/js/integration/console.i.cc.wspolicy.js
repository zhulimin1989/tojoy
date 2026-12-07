$(document).ready(function () {
	var scrollBarW = scrollbarWidth();
	//var sw = $(".nametdcls").width();
	var sw = "100%";
	var selectopt = {
		width: sw
	}
	var secTypeSel = $("#secType").select2(selectopt);
	secTypeSel.on("change", function (e) {
		changeSecType();
	});
	
	var selectopt = {
		width: sw
	}
	$("#sysIdentity").select2(selectopt);
	var selectopt = {
		width: sw
	}
	$("#serviceType").select2(selectopt);
	var selectopt = {
		width: sw
	}
	$("#truststore").select2(selectopt);
	var selectopt = {
		width: sw
	}
	$("#keystore").select2(selectopt);
	var selectopt = {
		width: sw
	}
	$("#enc_keyIdentifier").select2(selectopt);
	$("#sig_keyIdentifier").select2(selectopt);
	
	
});
$(function(){
	// init ssl区域
	$("[name='serviceType']").change(ssl);
	$("#serviceType").customSelect(getInitValstr("serviceType"));
	$("#secType").customSelect(getInitValstr("secType", "UsernameToken"));
	ssl();
	//disInit();
	//isDisableElements();
	$("#sysIdentity").customSelect(getInitValstr("sysIdentity"));
	$("#clientSysId").customSelect(getInitValstr("clientSysId"));
	$("#keystore").customSelect(getInitValstr("keystore"));
	$("#truststore").customSelect(getInitValstr("truststore"));
	initCheck("http_basic", "http_basic");
	initCheck("http_SSL", "http_SSL");
	initCheck("R_useUT", "R_useUT");
	initCheck("R_ut_digest", "R_ut_digest");
	initCheck("R_useX509", "R_useX509");
	initCheck("R_useX509Sign", "R_useX509Sign");
	initCheck("useUT", "useUT");
	initCheck("ut_digest", "ut_digest");
	initCheck("useX509", "useX509");
	$("#enc_keyIdentifier").customSelect(getInitValstr("enc_keyIdentifier"));
	$("#enc_parts").val(getInitValstr("enc_parts"));
	initCheck("useX509Sign", "useX509Sign");
	$("#sig_keyIdentifier").customSelect(getInitValstr("sig_keyIdentifier"));
	$("#sig_parts").val(getInitValstr("sig_parts"));
	initCheck("useTimestamp", "useTimestamp");
	$("#timeToLive").customSelect(getInitValstr("timeToLive"));
	initCheck("useTimestampOut", "useTimestampOut");
	$("#timeToLiveOut").customSelect(getInitValstr("timeToLiveOut"));
	changePolicyType();
	changeSecType();
});

function initCheck(id, key){
	var ck = getInitValbool(key);
	if(ck){
		$("#" + id).prop("checked", true);
		$("#" + id).check("update");
	}
}

function getInitValstr(key, def) {
	return properties[key] == null ? (def == null ? "" : def) : properties[key];
}

function getInitValbool(key){
	return properties[key]==null ? false : properties[key];
}

function ssl(){
	if ($("#serviceType").val() == 'call') {
		$("#ssl_tb").show();
		$("#clientSysIdTr").show();
	} else {
		$("#ssl_tb").hide();
		$("#clientSysIdTr").hide();
	}
}

//初始化元素是否可用
function disInit(){
	for (var j = 0; j < cbxArr.length; j++) {
		isDisableById(cbxArr[j],'0');
	}
}
//绑定元素可用,禁用
function isDisableElements(){
	for (var j = 0; j < cbxArr.length; j++) {
		$("#"+cbxArr[j]).on("ifClicked",function(){
			isDisableById($(this).attr("id"),'1');
		});
	}
}
var cbxArr =['R_useUT','R_useX509','R_useX509Sign','useHB','useUT','useX509','useX509Sign','useTimestamp'];

function isDisableById(cbxId, state) {
	var elements = new Array();
	var tempArr1 = document.getElementById($("#"+cbxId).val()).getElementsByTagName("input");
	var tempArr2 = document.getElementById($("#"+cbxId).val()).getElementsByTagName("select");
	var tempArr3 = document.getElementById($("#"+cbxId).val()).getElementsByTagName("textarea");
	for(var  z = 0; z<tempArr1.length; z++){
		elements.push(tempArr1[z]);
	}
	for(var  z = 0; z<tempArr2.length; z++){
		elements.push(tempArr2[z]);
	}
	for(var  z = 0; z<tempArr3.length; z++){
		elements.push(tempArr3[z]);
	}
	var ck =$("#"+cbxId).prop("checked");
	for (var i = 0; i < elements.length; i++) {
		var elementId = elements[i].id;
		if (elements[i].type == "checkbox" || elements[i].type == "radio") {
			if (state == '0') {
				if (ck) {
					$("#" + elementId).check("enable");
				} else {
					$("#" + elementId).check("disable");
				}
			}else{
				if(ck){
					$("#"+elementId).check("disable");
				}else{
					$("#"+elementId).check("enable");
				}
			}
		} else {
			if (state == '0') {
				if (ck) {
					$("#" + elementId).removeAttr("disabled");
				} else {
					$("#" + elementId).attr("disabled", "disabled");
				}
			}else{
				if(ck){
					$("#"+elementId).attr("disabled","disabled");
				}else{
					$("#"+elementId).removeAttr("disabled");
				}
			}
		}
	}
}

function isCallerPolicy(){
	return $("#serviceType").val() == "call";
}

function isHTTPSec(){
	return $("#secType").val() == "HTTPSec";
}

function isUsernameToken(){
	return $("#secType").val() == "UsernameToken";
}

function isCertificates(){
	return $("#secType").val() == "Certificates";
}

function changePolicyType(){
	if (isCallerPolicy()) {
		$("#op_http_").show();
	} else {
		$("#serverSysIdTr").show();
		$(".serverSysIdTr").show();
		$("#clientSysIdTr").hide();
		$(".clientSysIdTr").hide();
		$("#op_http_").hide();
	}
	ctrlHttpBasci();
}

function changeSecType(){
	if(isCertificates()){
		$(".keystoretr").show();
		$(".truststoretr").show();
	}else{
		$(".keystoretr").hide();
		$(".truststoretr").hide();
	}
	if(isCertificates()){
		$("#in_crtl_ut,#out_crtl_ut").hide();
		$("#in_crtl_cert1,#in_crtl_cert2,#out_crtl_cert1,#out_crtl_cert2,#out_crtl_cert3,#out_crtl_cert4").show();
	}else{
		$("#in_crtl_ut,#out_crtl_ut").show();
		$("#in_crtl_cert1,#in_crtl_cert2,#out_crtl_cert1,#out_crtl_cert2,#out_crtl_cert3,#out_crtl_cert4").hide();
	}
	if(isHTTPSec()){
		$("#in_area,#out_area").hide();
	}else{
		$("#in_area,#out_area").show();
	}
	ctrlHttpBasci();
}

function ctrlHttpBasci(){
	if(isHTTPSec() && isCallerPolicy()){
		$("#http_tr").show();
	}else{
		$("#http_tr").hide();
	}
}

function getProfile() {
	return awsui.encode({
		serviceType : $("#serviceType").val(),
		sysIdentity : $("#sysIdentity").val(),
		clientSysId : $("#clientSysId").val(),
		secType : $("#secType").val(),
		keystore : $("#keystore").val(),
		truststore : $("#truststore").val(),
		http_basic : $("#http_basic").prop("checked"),
		http_SSL : $("#http_SSL").prop("checked"),
		R_useUT : $("#R_useUT").prop("checked"),
		R_ut_digest : $("#R_ut_digest").prop("checked"),
		R_useX509 : $("#R_useX509").prop("checked"),
		R_useX509Sign : $("#R_useX509Sign").prop("checked"),
		useUT : $("#useUT").prop("checked"),
		ut_digest : $("#ut_digest").prop("checked"),
		useX509 : $("#useX509").prop("checked"),
		enc_keyIdentifier : $("#enc_keyIdentifier").val(),
		enc_parts : $("#enc_parts").val(),
		useX509Sign : $("#useX509Sign").prop("checked"),
		sig_keyIdentifier : $("#sig_keyIdentifier").val(),
		sig_parts : $("#sig_parts").val(),
		useTimestamp : $("#useTimestamp").prop("checked"),
		timeToLive : $("#timeToLive").val(),
		useTimestampOut : $("#useTimestampOut").prop("checked"),
		timeToLiveOut : $("#timeToLiveOut").val()
	});
}

// 校验方法
function isValid(){
	return true;
}