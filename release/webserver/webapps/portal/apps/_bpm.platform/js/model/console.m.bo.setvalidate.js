var isReadOnlyAppAuth = false;
try {
	if (parent.isReadOnlyAppAuth) {
		isReadOnlyAppAuth = true;
		document.write('<script type="text/javascript" src="../apps/_bpm.platform/js/model/console.m.model.detail.readonly.js"><\/script>');
	}
} catch (e) {
}
$(document).ready(function(){
	//处理方式
	$(".awsui-radio[name=validateErr][value=" + err + "]").check("option", "checked", true);
	//有效性检查
	$("#validateType").customSelect(type);
	updateRuleSetting(type);
	initRule(rule['rule']);
	$("#validateTip").val(validateTip);
	initRegularExpressionList();
	initAt();
	if (isReadOnlyAppAuth) {
		$(".democls").remove();
	}
})

/**
 * 渲染自定义的正则表达式
 */
function initRegularExpressionList() {
	var html = "<select class='awsui-select' id='expressionListSelect' style='width:506px;opacity:1;border:1px solid #e9e9e9;-webkit-border-radius: 0px;-moz-border-radius: 0px;border-radius: 0px;'>";
	html += "<option value=''>" + 请选择 + "</option>";
	var dataList = regularExpressionList[0];
	for (var i = 0; i < dataList.length; i++) {
		var info = dataList[i];
		var name = info.name;
		var expression = decodeURIComponent(info.expression);
		html += "<option value='" + expression + "'>" + name + " : " + expression + "</option>";
	}
	html += "</select>";
	$(".regularExpressionListPanel").append(html);
	$("#expressionListSelect").customSelect("");
	$("#expressionListSelect").change(function () {
		var val = $("#expressionListSelect").val();
		if (val != "") {
			$("#re").val(val);
		}
	});
}
//初始化at公式
function initAt(){
	var contextData = {};
	if (parent.parent.boIds) {
		contextData.appId = parent.parent.appId;
		contextData.formDefId = parent.parent.formDefId;
	} else {
		contextData.appId = parent.appId;
		contextData.formDefId = parent.formDefId;
	}
	contextData.data = [];
	var option = {
		sid: frmMain.sid.value,
		inDialog: true,
		defaultValue: $("#validateTip").val(),
		contextData: contextData,
		targetWindow: parent.parent,
		id: "validateTip",
		CodeMirrorhintsStyle: "height:110px;"
	}
	$("#validateTip").awsFormula(option);
	var optionsArg1 = option;
	optionsArg1.defaultValue = $("#arg1").val();
	optionsArg1.id = "arg1";
	$("#arg1").awsFormula(optionsArg1);
	var optionsArg2 = option;
	optionsArg2.defaultValue = $("#arg2").val();
	optionsArg2.id = "arg2";
	$("#arg2").awsFormula(optionsArg2);
	var optionsScript = option;
	optionsScript.height = 90;
	optionsScript.defaultValue = $("#script").val();
	optionsScript.id = "script";
	$("#script").awsFormula(optionsScript);
	var optionexp = option;
	var contextDataexp = {};
	contextDataexp.data = parent.parent.boIdArr;
	contextDataexp.click = ["$[]"];
	contextDataexp.appId = parent.parent.appId;
	optionexp.contextData = contextDataexp;
	optionexp.defaultValue = $("#exp").val();
	optionexp.id = "exp";
	$("#exp").awsFormula(optionexp);

}

function getRule(){
	var rule = "";
	var type = $("#validateType").val();
	if(type==""){
	}else if(type=="email"){
	}else if(type=="url"){
	}else if(type=="cardno"){
	}else if(type=="postcode"){
	}else if(type=="date_range"){
		rule = $("#arg1").val() + ";" + $("#arg2").val();
	}else if(type=="length_range"){
		rule = $("#arg1").val() + ";" + $("#arg2").val();
	}else if(type=="length_min"){
		rule = $("#arg1").val();
	}else if(type=="length_max"){
		rule = $("#arg1").val();
	}else if(type=="num_range"){
		rule = $("#arg1").val() + ";" + $("#arg2").val();
	}else if(type=="num_max"){
		rule = $("#arg1").val();
	}else if(type=="num_min"){
		rule = $("#arg1").val();
	}else if(type=="text_rule"){
		rule = $("#exp").val();
	}else if(type=="re_rule"){
		rule=$("#re").val();
	}else if(type=="js"){
		rule = $("#script").val();
	}
	return rule;
}

function isNum(v){
	if(v.indexOf('@')!=-1){
		return true;
	}
	return /^(\+|-)?\d+$/.test(v);
}

function isNum2(v){
	if(v.indexOf('@')!=-1){
		return true;
	}
	return /^(\+|-)?\d+(.\d+)?$/.test(v);
}

function isNumNull(el,alt){
	var v1 = $('#'+el).val();
	if (v1 == "") {
		$.simpleAlert("[" + alt + "]" + 不允许为空, "info", 2000);
		return true;
	}
	if(!isNum(v1)){
		$.simpleAlert("[" + alt + "]" + 应输入整数, "info", 2000);
		return true;
	}
	return false;
}

function isNumNull2(el,alt){
	var v1 = $('#'+el).val();
	if (v1 == "") {
		$.simpleAlert("[" + alt + "]" + 不允许为空, "info", 2000);
		return true;
	}
	if(!isNum2(v1)){
		$.simpleAlert("[" + alt + "]" + 应输入整数, "info", 2000);
		return true;
	}
	return false;
}

function isNull(el,alt){
	if ($('#' + el).val() == "") {
		$.simpleAlert("[" + alt + "]" + 不允许为空, "info", 2000);
		return true;
	}
	return false;
}

function check(){
	var type1 = $("#validateType").val();
	if (type1 != "" && $("#validateTip").val() == "") {
		$.simpleAlert("[" + 校验失败提示不允许为空, "info", 2000);
		$("#validateTip").focus();
		return false;
	}
	if(type1=="email"){
	}else if(type1=="url"){
	}else if(type1=="cardno"){
	}else if(type1=="postcode"){
	}else if(type1=="date_range"){
		if ($('#arg1').val() == "" && $('#arg2').val() == "") {
			$.simpleAlert(请设置至少一个日期, "info", 2000);
			return false;
		}
	}else if(type1=="length_range"){
		if (isNumNull("arg1", 长度范围)) {
			return false;
		}
		if (isNumNull("arg2", 长度范围)) {
			return false;
		}
	}else if(type1=="length_min"){
		if (isNumNull("arg1", 最小长度值)) {
			return false;
		}
	}else if(type1=="length_max"){
		if (isNumNull("arg1", 最大长度值)) {
			return false;
		}
	}else if(type1=="num_range"){
		if (isNumNull2("arg1", 数值范围)) {
			return false;
		}
		if (isNumNull2("arg2", 数值范围)) {
			return false;
		}
	}else if(type1=="num_max"){
		if (isNumNull2("arg1", 最大值)) {
			return false;
		}
	}else if(type1=="num_min"){
		if (isNumNull2("arg1", 最小值)) {
			return false;
		}
	}else if(type1=="text_rule"){
		if (isNull("exp", 表达式)) {
			return false;
		}
	}else if(type1=="re_rule"){
		if (isNull("re", 正则表达式)) {
			return false;
		}
		var vvv = $("#re").val();
		if(vvv.indexOf('/')!=0){
			$.simpleAlert(正则表达式格式可能不正确参照 + "：/\d\+/", "info", 2000);
			return false;
		}
	}else if(type1=="js"){
		if (isNull("script", "JavaScript" + 脚本)) {
			return false;
		}
		if (/'/g.test($("#script").val())) {
			$.simpleAlert("[JavaScript" + 脚本不允许出现英文单引号, "info", 2000);
			return false;
		}
	}
	return true;
}

function setExample(type){
	if(type=="text_rule"){
		window["exp_Codemirror"].setValue("\"$[NUM1]\" > \"$[NUM2]\"");
		$("#exp").val("\"$[NUM1]\" > \"$[NUM2]\"");
	}else if(type=="re_rule"){
		$("#re").val("/^\\d+$/");
	}else if(type=="js"){
		if(parent.$("#isMain") == "true"){
			window["script_Codemirror"].setValue("return frmMain.F1.value==\"ABC\";");
			$("#script").val("return frmMain.F1.value==\"ABC\";");
		}else{
			window["script_Codemirror"].setValue("return value==\"ABC\";");
			$("#script").val("return value==\"ABC\";");
		}
		$.simpleAlert(请注意函数中不允许出现 + "'，" + 请用 + "\"" + 代替, "info", 2000);
	}
}

function setVis(el, v) {
	for (var i = 0; i < el.length; i++) {
		var e = $('#'+el[i]);
		if(e!=null){
			if(v){
				e.show();
			}else{
				e.hide();
			}
		}
	}
}

function updateRuleSetting(type){
	var name = "";
	var tip = "";
	if(type==""){
		setVis(["rtr","OPTR","TIPTR","trexp","trre","trscript"],false);
	}else if(type=="email"){
		tip = 字段 + " {title} " + 输入的值不是一个合法的邮件地址;
		setVis(["OPTR","TIPTR"],true);
		setVis(["rtr","trexp","trre","trscript"],false);
	}else if(type=="url"){
		tip = 字段 + " {title} " + 输入的值不是一个合法的网络;
		setVis(["OPTR","TIPTR"],true);
		setVis(["rtr","trexp","trre","trscript"],false);
	}else if(type=="cardno"){
		tip = 字段 + " {title} " + 输入的值不是一个合法的身份证号码;
		setVis(["OPTR","TIPTR"],true);
		setVis(["rtr","trexp","trre","trscript"],false);
	}else if(type=="postcode"){
		tip = 字段 + " {title} " + 输入的值不是一个合法的邮政编码;
		setVis(["OPTR","TIPTR"],true);
		setVis(["rtr","trexp","trre","trscript"],false);
	}else if(type=="date_range"){
		name = 日期范围;
		tip = 字段 + " {title} " + 的日期值 + "{value}" + 应在之间 + "{1}-{2}" + 之间应在;
		setVis(["OPTR","TIPTR","rtr","td1","td2","td3"],true);
		setVis(["trexp","trre","trscript"],false);
	}else if(type=="length_range"){
		name = 长度范围;
		tip = 字段 + " {title} " + 输入的值是 + "{value}，" + 文本长度必须在之间;
		setVis(["OPTR","TIPTR","rtr","td1","td2","td3"],true);
		setVis(["trexp","trre","trscript"],false);
	}else if(type=="length_min"){
		name = 最小长度值;
		tip = 字段 + " {title} " + 输入的值长度不能少于原值 + "{1}" + 位;
		setVis(["OPTR","TIPTR"],true);
		setVis(["rtr","td1"],true);
		setVis(["td2","td3","trexp","trre","trscript"],false);
	}else if(type=="length_max"){
		name = 最大长度值;
		tip = 字段 + " {title} " + 输入的值长度不能超过原值 + "{1}" + 位;
		setVis(["OPTR","TIPTR"],true);
		setVis(["rtr","td1"],true);
		setVis(["td2","td3","trexp","trre","trscript"],false);
	}else if(type=="num_range"){
		name = 数值范围;
		tip = "{title}" + 必须输入 + "{1} - {2}" + 以内的数值;
		setVis(["OPTR","TIPTR"],true);
		setVis(["rtr","td1","td2","td3"],true);
		setVis(["trexp","trre","trscript"],false);
	}else if(type=="num_max"){
		name = 最大值;
		tip = 字段 + " {title} " + 输入的值不能超过 + "{1}";
		setVis(["OPTR","TIPTR"],true);
		setVis(["rtr","td1"],true);
		setVis(["td2","td3","trexp","trre","trscript"],false);
	}else if(type=="num_min"){
		name = 最小值;
		tip = 字段 + " {title} " + 输入的值不能小于 + "{1}";
		setVis(["OPTR","TIPTR"],true);
		setVis(["rtr","td1"],true);
		setVis(["td2","td3","trexp","trre","trscript"],false);
	}else if(type=="text_rule"){
		name = 表达式;
		setVis(["trexp","OPTR","TIPTR"],true);
		setVis(["rtr","trre","trscript"],false);
	}else if(type=="re_rule"){
		name = 正则表达式;
		setVis(["trre","OPTR","TIPTR"],true);
		setVis(["rtr","trexp","trscript"],false);
	}else if(type=="js"){
		name = "js" + 脚本;
		setVis(["OPTR","TIPTR"],true);
		setVis(["trscript"],true);
		setVis(["rtr","trexp","trre"],false);
	}
	if (window["validateTip_CodeMirror"]) {
		window["validateTip_CodeMirror"].setValue(tip);
	} else {
		$("#validateTip").val(tip);
	}
	$("#nameTD").html(name);
}

function initRule(rule){
	if(rule == null || rule== ""){
		return;
	}
	if(type=="date_range" ||type=="num_range" || type=="length_range"){
		var s = rule.split(";");
		$("#arg1").val(s[0]);
		$("#arg2").val(s[1]);
	}else{
		if($("#trscript").is(':visible')){
			$("#script").val(rule);
		}else if($("#trre").is(':visible')){
			$("#re").val(rule);
		}else if($("#trexp").is(':visible')){
			$("#exp").val(rule);
		}else{
			$("#arg1").val(rule);
		}
	}
}
