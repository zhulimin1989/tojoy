/**
 * 时间事件属性页面的公共方法
 *
 * @author huhq
 */
var cancelActivityckSwBtn;
$(function() {
	var fullHeight = parent.$("#properties_frame").height();
	// ifram高度显示区域高度
	var topHeight = $(".toolbar-tab-box").height();
	// 设置显示区域高度
	var cha = fullHeight - topHeight - 5;
	$("#toolbar-area").css('height', cha);
	// 初始化tab
	var tabs = $("li[name=toolbartab]");
	tabs.bind("click", function() {
		var toolbarId = $(this).attr("toolbarId");
		tabs.attr("class", "tab-normal").removeAttr("active");
		$(this).attr({
			"class" : "tab-active",
			"active" : "true"
		});
		$(".toolbar-items-container").hide();
		$("#" + toolbarId).show();
		$("#toolbar-area").show();
	});
	
	// 初始化htm模板
	initHtm($("#processElemenetType").val());
	if($("#propertyType").val().toLowerCase().indexOf('boundary') != -1){
		$("#cancelActivityck").check("option", "checked", $("#cancelActivity").val() == 'true');
		$("#boundryTr").show();
	}else{
		$("#boundryTr").hide();
	}
	awsui.parse();
	initCheckEvt();
	controlExt();
	// $("#executionCount_at,#executionInterval,#delay,#startTime,#endTime").atFormula({
	// 	sid:$("#sid").val()
	// });
	var contextData = {};
	contextData.data = [];
	contextData.appId = parent.$("#appId").val();
	contextData.processDefId = parent.$("#processDefId").val();
	var options = {
		height: 26,
		sid: $("#sid").val(),
		inDialog: true,
		defaultValue: $('#delay').val(),
		contextData: contextData,
		targetWindow: parent,
		id: "delay"
	}
	$("#delay").awsFormula(options);
	var startOption = options;
	startOption.id = "startTime";
	startOption.defaultValue = $('#startTime').val();
	$("#startTime").awsFormula(startOption);
	var endTimeOption = options;
	endTimeOption.id = "endTime";
	endTimeOption.defaultValue = $('#endTime').val();
	$("#endTime").awsFormula(endTimeOption);
	var executionIntervalOption = options;
	executionIntervalOption.id = "executionInterval";
	executionIntervalOption.defaultValue = $('#executionInterval').val();
	$("#executionInterval").awsFormula(executionIntervalOption);
	var cronExpOption = options;
	cronExpOption.id = "cronExp";
	cronExpOption.defaultValue = $('#cronExp').val();
	$("#cronExp").awsFormula(cronExpOption);
	$("#cronExp").next().css("margin-left", "18px");
	var executionCount_atOption = options;
	executionCount_atOption.id = "executionCount_at";
	executionCount_atOption.defaultValue = $('#executionCount_at').val();
	$("#executionCount_at").awsFormula(executionCount_atOption);
	$(".CodeMirror-scroll")[0].style.setProperty("overflow", "hidden", "important");
	$(".CodeMirror-vscrollbar").css("display", "none");

	//次数
	var selectopt = {
		width: "99%",
		placeholder: "请选择",
		multiple: false
	}
	var executionCountSelect = $("#executionCount").select2(selectopt);
	$("#executionCount").next().css("float", "right");
	var data = eval("(" + extend + ")");
	//是否中断
	var checkFlag = data['cancelActivityck'] ? true : false
	var op = getConsolePropertiesListSWStyle();
	cancelActivityckSwBtn = $("#cancelActivityck").switchButton(op);
	cancelActivityckSwBtn.changeStatus(checkFlag);
	var consoleOptTitle = $("div[itemname='cancelActivityck']").find(".console-opt-title");
	if (checkFlag) {
		consoleOptTitle.addClass("console-txt-open");
	} else {
		consoleOptTitle.removeClass("console-txt-open");
	}
	itemBindSwitchNameForExtendAttr("cancelActivityck");
	consolePropertiesListClickEvent.init("#boundryTr");
});

//item绑定switch对象
function itemBindSwitchNameForExtendAttr(id) {
	$(".console-item[itemname=" + id + "]").attr("checkboxname", id + "SwBtn");
}

function initCheckEvt(){
	var disabledFlag = false;
	if ($("#processElemenetType").val() == 'intermediateCatchEvent') {
		disabledFlag = true;
	}
	var selectopt = {
		width: "100%",
		placeholder: "请选择",
		disabled: disabledFlag,
		multiple: false
	}
	var timerSelect = $("#timerType").select2(selectopt);
	timerSelect.on("change", function (e) {
		checkRdo(this.value);
		controlExt();
	});
	//simpleCycle =0  dateCycle=1  dateTimes=2
	//初次打开
	var data = eval("(" + extend + ")");
	if (extend.length <= 2) {
		$("#timerType").val("0").trigger("change");
	}
	if (data["timerType"] == 0 || data["simpleCycle"]) {
		$("#timerType").val("0").trigger("change");
	}
	if (data["cycleType"] == "") {
		$("#cycleType").val("0").trigger("change");
	}
	var selectopt = {
		width: "99%",
		placeholder: "请选择",
		multiple: false
	}
	var cycleTypeSelect = $("#cycleType").select2(selectopt);
	$("#cycleType").next().css("float", "right");
	cycleTypeSelect.on("change", function (e) {
		checkExecInterval(this.value);
	});
	//初次打开
	if (extend.length <= 2) {
		$("#cycleType").val("0").trigger("change");
	}
	/*
	$("input[name='timerType']").check().on("ifChanged",function(){
		checkRdo(this.value);
		controlExt();
	});
	$("input[name='si_formula']").check().on("ifChanged", function(){
		selformula(this.id);
		controlExt();
	});
	$("input[name='cycleType']").check().on("ifChecked", function(){
		checkExecInterval();
	});
	*/
}



/**
 * 选中时间分类时要显示/隐藏的tr
 *
 * @param rdo
 *            时间分类
 */
function checkRdo(rdo){
	if (rdo == "0") {
		$("#simpleCycle").check("option", "checked", true);
		$("#simpleCycleDiv").show();
		$("#dateCycleDiv").hide();
		$("#dataTimeDiv").hide();
	} else if (rdo == "1") {
		$("#dateCycle").check("option", "checked", true);
		$("#simpleCycleDiv").hide();
		$("#dateCycleDiv").show();
		$("#dataTimeDiv").hide();
	}else if(rdo == "2"){
		$("#dateTimes").check("option", "checked", true);
		$("#simpleCycleDiv").hide();
		$("#dateCycleDiv").hide();
		$("#dataTimeDiv").show();
	}
}

function checkExecInterval(value) {
	if (value == "0") {
		$("#hhmmssDiv").show();
		$("#weekDiv").hide();
		$("#monthDiv").hide();
		$("#cronDiv").hide();
	} else if (value == "1") {
		$("#hhmmssDiv").show();
		$("#weekDiv").show();
		$("#monthDiv").hide();
		$("#cronDiv").hide();
	} else if (value == "2") {
		$("#hhmmssDiv").show();
		$("#weekDiv").hide();
		$("#monthDiv").show();
		$("#cronDiv").hide();
	} else if (value == "3") {
		$("#hhmmssDiv").hide();
		$("#weekDiv").hide();
		$("#monthDiv").hide();
		$("#cronDiv").show();
	}
}
/**
 * 检查是否选中公式
 */
function selformula(idObj){
	if(idObj == 'sc_formula1'){
		if($("#sc_formula1").prop("checked")){
			$("#sc_formulaTxt").show();
			$("#executionCount").hide();
		}else{
			$("#executionCount").show();
			$("#sc_formulaTxt").hide();
		}
	}
	if(idObj == 'si_formula2'){
		if($("#si_formula2").prop("checked")){
			$("#si_formulaTxt").show();
			$("#sc_days").hide();
			$("#sc_hourss").hide();
			$("#sc_minutes").hide();
			$("#sc_sp_days").hide();
			$("#sc_sp_hourss").hide();
			$("#sc_sp_minutes").hide();
		}else{
			$("#sc_days").show();
			$("#sc_hourss").show();
			$("#sc_sp_days").show();
			$("#sc_sp_hourss").show();
			$("#sc_sp_minutes").show();
			$("#sc_minutes").show();
			$("#si_formulaTxt").hide();
		}
	}
	if(idObj == 'si_formula4'){    // 每天
		if($("#si_formula4").prop("checked")){
			$("#dc_ed_formulaTxt").show();
			$("#dc_ed_minutes").hide();
			$("#dc_ed_hours").hide();
			$("#dc_ed_sp_minutes").hide();
			$("#dc_ed_sp_hours").hide();
		}else{
			$("#dc_ed_hours").show();
			$("#dc_ed_minutes").show();
			$("#dc_ed_sp_minutes").show();
			$("#dc_ed_sp_hours").show();
			$("#dc_ed_formulaTxt").hide();
		}
	}
	if(idObj == 'si_formula5'){    // 每周
		if($("#si_formula5").prop("checked")){
			$("#dc_wk_formulaTxt").show();
			$("#dc_wk_hours").hide();
			$("#dc_wk_minutes").hide();
			$("#dc_wk_hours").hide();
			$("#dc_wk_sp_hours").hide();
			$("#dc_wk_sp_minutes").hide();
			$("#dc_wk_week").parent().hide();
		}else{
			$("#dc_wk_hours").show();
			$("#dc_wk_minutes").show();
			$("#dc_wk_hours").show();
			$("#dc_wk_sp_hours").show();
			$("#dc_wk_sp_minutes").show();
			$("#dc_wk_week").parent().show();
			$("#dc_wk_formulaTxt").hide();
		}
	}
	if(idObj == 'si_formula6'){    // 每月
		if($("#si_formula6").prop("checked")){
			$("#dc_mh_formulaTxt").show();
			$("#dc_mh_month").parent().hide();
			$("#dc_mh_week").hide();
			$("#dc_mh_weekDay").hide();
			$("#dc_mh_hours").hide();
			$("#dc_mh_sp_hours").hide();
			$("#dc_mh_minutes").hide();
			$("#dc_mh_sp_minutes").hide();
		}else{
			$("#dc_mh_month").parent().show();
			$("#dc_mh_week").show();
			$("#dc_mh_weekDay").show();
			$("#dc_mh_hours").show();
			$("#dc_mh_sp_hours").show();
			$("#dc_mh_minutes").show();
			$("#dc_mh_sp_minutes").show();
			$("#dc_mh_formulaTxt").hide();
		}
	}
}

//初始化配置的值
function initFrmValue(){
	var formInputArray = document.getElementById('frmTimerAttr').elements;
	var data = eval("(" + extend + ")");
	if(extend.length <= 2){  //如果extend == {}，代表初次打开模型
		$("#dc_everyDay").check("option", "checked", true);
		//dis(0);
		return;
	}
	for(var i = 0 ;i< formInputArray.length ; i++){
		var attr = formInputArray[i].id;
		if (formInputArray[i].type == "text" && attr != "") {
			$("#"+attr).val(data[attr]);
		}
		if (formInputArray[i].type == "select-one" && attr != "") {
			$("#" + attr).val(data[attr]).trigger("change");
			if (attr == "cycleType") {
				checkExecInterval(data[attr]);
			}
		}
		if(formInputArray[i].type == "checkbox" || formInputArray[i].type == "radio"){
			$("#"+attr).check("option", "checked", data[attr]);
			selformula(attr);
		}
		if(attr == 'executionCount'){
			selCountType(data[attr]);
		}
	}
	checkRdo(data['timerType']);
};

//获取配置的值
function getFrmTimerAttr(){
	var formInputArray = document.getElementById('frmTimerAttr').elements;
	var newElement = new Array();
	var index = 0;
	var jsonStr = "{";
	// var timerType = $('input:radio[name="timerType"]:checked').val();
	// var cycleType = $('input:radio[name="cycleType"]:checked').val();
	var timerType = $('#timerType').val();
	var cycleType = $('#cycleType').val();
	if (cycleType == null) {
		cycleType = "";
	}
	jsonStr += '"timerType":"' + timerType + '"';
	jsonStr += ',"cycleType":"' + cycleType + '"';
	for(var i = 0; i<formInputArray.length; i++){
		if(formInputArray[i].id != ""){
			if(formInputArray[i].type != "hidden"){
				if (formInputArray[i].type == "text" || formInputArray[i].type == "select-one") {
					jsonStr += ',"' + formInputArray[i].id + '":"' + formInputArray[i].value.trim() + '"';
				}
				if(formInputArray[i].type == "checkbox" || formInputArray[i].type == "radio"){
					var isCheck = (formInputArray[i].checked == true ? "true" : "false");
					jsonStr += ',"' + formInputArray[i].id + '":' + isCheck;
				}
			}else{
				newElement[index] = formInputArray[i];
				index++;
			}
			
		}
	}
	jsonStr +="}";
	var jsonVal = "{";
	$("#eventDefinitions").val('[{"extension":'+jsonStr+'}]');
	$("#cancelActivity").val($("#cancelActivityck").prop("checked"));
};
//初始化页面
function initHtm(param){
	if(param == 'startEvent'){
		checkRdo("0");　　// 默认选中周期循环
	}else if(param == 'intermediateCatchEvent'){
		checkRdo("0");　　// 默认选中简单循环
		$("#td2").hide();
		$("#dc_tr_ed").hide();
		$("#executionCount").val('1');
		$("#executionCount").attr("disabled",true);
		$("#tab_commons").hide();
		$("#sc_tr_count").hide();
		$("#sc_tr_delay").show();
	}else if(param == 'boundaryEvent'){
		$("#sc_tr_delay").show();
		checkRdo("0");　　// 默认选中简单循环
	}
	initFrmValue();
}
function selCountType(type){
	if(type != 1){
		$("#sc_tr_interval").show();
	}else{
		$("#sc_tr_interval").hide();
	}
	if(type == 2){
		$("#executionCount_atSpan").show();
		$("#executionCount_at").next().show();
	}else {
		$("#executionCount_atSpan").hide();
		$("#executionCount_at").next().hide();
	}
	controlExt();
}

function controlExt(){
	// 如果简单并且只有一次，隐藏开始结束时间
	//simpleCycle =0  dateCycle=1  dateTimes=2
	if ($("#timerType").val() == "0" && $("#executionCount").val() == 1) {
		$("#tr_ext_end").hide();
	}else{
		$("#tr_ext_end").show();
	}
}

/**
 * 验证输入的input值
 *
 * @param objType
 * @param obj
 * @returns {Boolean}
 */
function checkDayStr(obj, text, minNum, maxNum) {
	if(obj.value == ''){
		return true;
	}
	var numbers = obj.value.split(",");
	var mn = 0 + minNum;
	var mx = 0 + maxNum;
	if (text == '天' || text == '时') {
		if(!checkPosInt(obj.value)){
			$.simpleAlert(text + 应该为正整数, "info");
			return false
		}
	}
	if (text == '分') {
		if (!checkPosInt(obj.value) && obj.value != "0") {
			$.simpleAlert(text + 应该为零或正整数, "info");
			return false
		}
	}
	for (var i = 0; i < numbers.length; i++) {
		if (text == '分') {
			// 测试整数
			if (!checkPosInt(numbers[i]) && obj.value != "0") {
				$.simpleAlert(text + 应该为英文逗号分割的零或正整数, "info");
				return false
			}
		} else {
			// 测试整数
			if (!checkPosInt(numbers[i])) {
				$.simpleAlert(text + 应该为英文逗号分割的正整数, "info");
				return false
			}
		}
		
		if (numbers[i] < minNum || numbers[i] > maxNum) {
			$.simpleAlert(text+数字应该在 + minNum + "~" + maxNum, "info");
			return false;
		}
		
	}
	if (!checkSort(numbers)) {
		$.simpleAlert(text + 请从小到大录入, "info", 2000);
		return false;
	}
	return true;
}
//检测正整数
function checkPosInt(x) {
	var reg = new RegExp("^[1-9][0-9]*$");
	return reg.test(x);
}
//检测排序,是否从小到大排列
function checkSort(arryObj) {
	var mn = -1;
	var mx;
	for (var i = 0; i < arryObj.length; i++) {
		if (mn < parseInt(arryObj[i])) {
			mn = parseInt(arryObj[i]);
		} else {
			return false;
		}
	}
	return true;
}

function getNowTime() {
	var today = new Date();
	var nian = today.getYear();
	nian = (nian < 1900 ? (1900 + nian) : nian);
	var yue = today.getMonth() + 1;
	var ri = today.getDate();
	var shi;
	var fen;
	var miao = today.getSeconds();
	var week;
	if (yue >= 0 && yue <= 9)
		yue = "0" + yue;
	else
		yue = yue;
	if (ri >= 0 && ri <= 9)
		ri = "0" + ri;
	else
		ri = ri;
	if (today.getHours() >= 0 && today.getHours() <= 9)
		shi = "0" + today.getHours();
	else
		shi = today.getHours();
	if (today.getMinutes() >= 0 && today.getMinutes() <= 9)
		fen = "0" + today.getMinutes();
	else
		fen = today.getMinutes();
	if (today.getSeconds() >= 0 && today.getSeconds() <= 9)
		miao = "0" + today.getSeconds();
	else
		miao = today.getSeconds();
	return nian + '-' + yue + '-' + ri + ' ' + shi + ':' + fen + ':' + miao;
}


//提交是校验form的值
function checkFormValue(){
	if ($("#tr_ext_end").is(":visible") == false) {
		$("#endTime").val("");
	} else {
		//开始时间和结束时间不为空时，校验开始时间和结束时间大小
		var startTime = $("#startTime").val();
		var endTime = $("#endTime").val();
		;//$("#endTime").val();
		var nowTime = getNowTime();
		if (startTime != "" && endTime != "" && startTime >= endTime) {
			$.simpleAlert("[" + 结束时间 + "]" + 不允许小于 + "[" + 开始时间 + "]", 'info');
			return false;
		}
		if (endTime != "" && endTime <= nowTime) {
			$.simpleAlert("[" + 结束时间 + "]" + 不允许小于 + "[" + 当前时间 + "]", 'info');
			return false;
		}
	}
	var selTimerType = $('#timerType').val();
	var reg = /^(\d{1,4})(-|\/)(\d{1,2})\2(\d{1,2}) (\d{1,2}):(\d{1,2}):(\d{1,2})$/;
	if( selTimerType == 0){
		if($("#executionCount").val() == 2){
			var executionInterval = $("#executionInterval").val();
			var executionCount_atval = $("#executionCount_at").val();
			if (executionCount_atval == '') {
				$.simpleAlert("[" + 次数 + "]" + 不允许为空, "info", 2000);
				return false;
			}
			if (executionInterval == '') {
				$.simpleAlert("[" + 间隔秒数 + "]" + 不允许为空, "info", 2000);
				return false;
			}
		}
	}else if(selTimerType == 1){
		var cycleType = $('#cycleType').val();
		if(cycleType != 3){   //如果频率非cron表达式
			if(cycleType == 1){
				if(jQuery.trim(jQuery('#daysOfWeek').val()) == '' ){
					$.simpleAlert(每周天应该为英文逗号分割的正整数, "info", 2000);
					return false;
				}else{
					if(!checkDayStr(document.getElementById("daysOfWeek"),'每周天', 1, 7)){
						return false;
					}
				}
				
			}else if(cycleType == 2){
				if(jQuery.trim(jQuery('#daysOfMonth').val()) == '' ){
					$.simpleAlert(每月天应该为英文逗号分割的正整数, "info", 2000);
					return false;
				}else{
					if(!checkDayStr(document.getElementById("daysOfMonth"),'每月天', 1, 31)){
						return false;
					}
				}
			}
			if(jQuery.trim(jQuery('#dataOfHours').val()) == '' ){
				$.simpleAlert("[" + 时 + "]" + 不允许为空, "info", 2000);
				return false;
			}else{
				if(!checkDayStr(document.getElementById("dataOfHours"),'时',1,24)){
					return false;
				}
			}
			if(jQuery.trim(jQuery('#dataOfMinutes').val()) == ''){
				$.simpleAlert("[" + 分 + "]" + 不允许为空, "info", 2000);
				return false;
			}else{
				if (!checkDayStr(document.getElementById("dataOfMinutes"), '分', 0, 59)) {
					return false;
				}
			}
		}else{
			if(jQuery.trim(jQuery('#cronExp').val()) == '' ){
				$.simpleAlert("[Cron" + 表达式 + "]" + 不允许为空, "info", 2000);
				return false;
			}
		}
	}else if(selTimerType == 2){
		if(jQuery.trim(jQuery('#dataTime').val()) == '' ){
			$.simpleAlert("[" + 日期时间 + "]" + 不允许为空, "info", 2000);
			return false;
		}else{
			if(!reg.test(jQuery('#dataTime').val())){
				$.simpleAlert("[" + 日期时间 + "]" + 格式不正确, "info", 2000);
				return false;
			}
		}
	}
	return true;
}
