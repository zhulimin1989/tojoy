/**
 * 属性页面的公共方法
 * 
 * @author chengy
 */
var isCorelationSwBtn;
var cancelActivityckSwBtn;
jQuery(document).ready(function() {
	initTabs();
	initFrm();
	$("li[toolbarId=toolbar-mapping]").on("click", function() {
		$("#toolbar-area").css("overflow","hidden");
		resetMapping(true);
	});
	//信号
	var selectopt = {
		width: "100%",
		allowClear: true,
		placeholder: 请选择,
		multiple: false,
	}
	$("#messageName").select2(selectopt);
	$("#messageName").change(controlMappingView);
	var selectopt = {
		width: "99%",
		allowClear: true,
		placeholder: 请选择,
		multiple: false,
	}
	$("#msg_catch_list").select2(selectopt);
	$("#msg_catch_list").change(controlMappingView);
	$("#msg_catch_list").next().css("float", "right");
	var selectopt = {
		width: "97%",
		placeholder: 请选择,
		multiple: false,
	}
	$("#send_ws_list").select2(selectopt);
	$("#send_ws_list").change(interfaceChange);
	/*
	$("#corelation").change(function(){
		if($(this).val()==":at"){
			$("#meAt").show();
		}else{
			$("#meAt").hide();
		}
	});
	*/
	//抛出消息
	if ($("#propertyType").val() == 'messageIntermediateThrowingEvent') {
		$('.changerequired').addClass('required');
	} else {
		$('.changerequired').removeClass('required');
	}
	
	
	interfaceChange();
	var downSelectName = 请选择;
	if (corelationSelectName != "") {
		downSelectName = corelationSelectName;
	}
	var downSelectId = "";
	if (corelationSelectVal != "") {
		downSelectId = corelationSelectVal;
	}
	if (typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth) {
		corelationArray = [];
	}
	for(var j=0;j<corelationArray.length;j++){
		if(corelationArray[j].iconFontCode!=undefined || corelationArray[j].iconFontColor!=undefined){
			corelationArray[j].name=formFiledUI(corelationArray,j);
		}
	}
	var downSelect2 = $('#corelation-console-menu').downSelect(
		[{
			btnId: 'corelationBtn',
			id: downSelectId,
			//当前按钮显示name所对应的id
			name: downSelectName,
			type: 'radio',
			//单选类型的
			active: true,
			width: "80%",
			//前缀，支持html
			//后缀，支持html
			popbox: {
				width: 200,
				dataList: corelationArray
			},
			callback: function (btnId, item, data) {
				//console.log(data); //data为当前json数据
				$('#corelationBtn').find('.console-menu-btn-txt').text(item.find('.title').text());
				$('#corelation-console-menu').next().val(data.id);
				if (data.id == ":at") {
					$("#meAt").next().show();
				} else {
					$("#meAt").next().hide();
				}
			}
		}]);
	var data = extend;
	//抛出消息
	var checkFlag = (data['corelation'] == undefined || data['corelation'] == '') ? false : true
	if ($("#propertyType").val() == 'messageIntermediateThrowingEvent') {
		checkFlag = true;
	}
	
	isCorelationSwBtn = initSwitchButtonsSimpleMessage("isCorelation", checkFlag, $("#isCorelationPanel"), "isCorelation");
	var checkFlag = (data['cancelActivityck']) ? true : false
	cancelActivityckSwBtn = initSwitchButtonsSimpleMessage("cancelActivityck", checkFlag);
	consolePropertiesListClickEvent.init("#corelationContent");
	if ($("#propertyType").val() != 'messageIntermediateThrowingEvent') {
		consolePropertiesListClickEvent.init("#corelationContentExt");
	}
	
	//AT公式输入框 阻止冒泡
	$("#meAt").off("click").on("click", function () {
		return false;
	});
});

function initSwitchButtonsSimpleMessage(id, isChecked, showPanelObj, selectId) {
	var op = getConsolePropertiesListSWStyle(function () {
		if (showPanelObj != undefined && showPanelObj != null) {
			if ($("#" + id).prop("checked")) {
				$(showPanelObj).show();
			} else {
				$(showPanelObj).hide();
			}
		}
	});
	var opt = op;
	//抛出消息
	if ($("#propertyType").val() == 'messageIntermediateThrowingEvent') {
		if (id == "isCorelation") {
			opt = $.extend(op, {disabled: true});
		}
	}
	
	var switchBtn = $("#" + id).switchButton(opt);
	switchBtn.changeStatus(isChecked);
	var consoleOptTitle = $("div[itemname=" + id + "]").find(".console-opt-title");
	if (isChecked) {
		consoleOptTitle.addClass("console-txt-open");
		$(showPanelObj).show();
	} else {
		consoleOptTitle.removeClass("console-txt-open");
		$(showPanelObj).hide();
	}
	itemBindSwitchNameForExtendAttr(id);
	return switchBtn;
}

//item绑定switch对象
function itemBindSwitchNameForExtendAttr(id) {
	$(".console-item[itemname=" + id + "]").attr("checkboxname", id + "SwBtn");
}


function interfaceChange(){
    controlMappingView();
    setState();
}

function setState(){
	if ($("#send_ws_list").val() != "innerMessage") {
        $("#tr_msg").hide();
		$("#msg_catch_list").parent().hide();
    }else{
        $("#tr_msg").show();
		$("#msg_catch_list").parent().show();
    }
	if (isStartEvent() || (isThrow() && $("#send_ws_list").val() != "innerMessage")) {
		$("#corTr").hide();
	}else{
	    $("#corTr").show();
	}
}

function initFrm(){
	
	if(!isThrow()){
		$("#send_div").hide();
	}else{
		//$("#tr_msg").hide();
	}
	if($("#propertyType").val().toLowerCase().indexOf('boundary') != -1){
		$("#boundryTr").show();
	}else{
		$("#boundryTr").hide();
	}
	
	if (extend.send_java === true) {
		$("#send_java").prop("checked", true);
		$("#send_java").check("update");
	}
	$("#send_java_impl").val(extend.send_java_impl);
	
	if(extend.send_ws === true){
		$("#send_ws").prop("checked", true);
		$("#send_ws").check("update");
	}
	//$("#send_ws_list").customSelect(extend.send_ws_list);
	if(extend.corelation == ':at'){
		$("#meAt").val(extend.meAt);
	}
	var contextData = {};
	contextData.data = [];
	contextData.appId = parent.$("#appId").val();
	contextData.processDefId = parent.$("#processDefId").val();
	var options = {
		sid: $("#sid").val(),
		inDialog: true,
		defaultValue: $('#meAt').val(),
		contextData: contextData,
		targetWindow: parent,
		id: "meAt"
	}
	$("#meAt").awsFormula(options);
	$("#meAt").next().on("click", function (e) {
		e.stopPropagation();
	});
	if (extend.corelation == ':at') {
		$("#meAt").next().show();
	} else {
		$("#meAt").next().hide();
	}
	$('#corelation').val(extend.corelation);
	if(extend.cancelActivityck){
		$("#cancelActivityck").check("option", "checked", true);
	}
}

function controlMappingView(){
	if (isThrow() && $("#send_ws_list").val() != "innerMessage" || ($("#send_ws_list").val() == "innerMessage" && $("#msg_catch_list").val() != "")) {
		showMapping();
	}else{
		 hideMapping();
	}
} 

/**
 * 保存模型时设置值
 */
function initMessageEvent(){
	var extend = {};
	extend.name = $("#messageName").val();
	
	extend.cc = $("#send_ws_list").val();
	if ($("#send_ws_list").val() == "innerMessage") {
		extend.cc = "";
	}
	extend.catchEvt = $("#msg_catch_list").val();
	if (isThrow() && extend.cc == "") {
		if(extend.catchEvt == ""){
			$.simpleAlert("[" + 消息接口 + "]" + 不允许空, "info");
			 return false;
		}
	}
	
	if (!isThrow() || extend.cc == "") {
		if(extend.name == ""){
			$.simpleAlert("[" + 消息 + "]" + 不允许空, "info");
			 return false;
		}
	}
	//外部接口web服务不校验必填规则
	if (($("#send_ws_list").is(":visible") && $("#send_ws_list").val() == "innerMessage") || !$("#send_ws_list").is(":visible")) {
		// correlation
		var isCorelation = $("#isCorelation").prop("checked");
		if (isCorelation) {
			extend.corelation = $("#corelation").val();
			if (extend.corelation == "") {
				$.simpleAlert("[" + 关联规则 + "]" + 不允许空, "info");
				return false;
			}
			extend.meAt = $("#meAt").val();
		} else {
			extend.corelation = "";
			extend.meAt = "";
		}
	}
	
	extend.cancelActivityck = $("#cancelActivityck").prop("checked");
	
	// cancel
	$("#cancelActivity").val($("#cancelActivityck").prop("checked"));

	// mapping
	var inM = window.extend.inMapping, outM = window.extend.outMapping;
	try {
		inM = mappingFrame.window.getInMappings();
	} catch (e) {
	}
	extend.inMapping = inM;
	try {
		outM = mappingFrame.window.getOutMappings();
	} catch (e) {
	}
	extend.outMapping = outM;
	$("#eventDefinitions").val(awsui.encode([ { "extension" : extend } ]));
	$("#cancelActivity").val($("#cancelActivityck").prop("checked"));
}

var reqConfig = {};
function resetMapping(isShow) {
	var nowConfig = {
		nowMappingId : $("#messageName").val(),
		cc : $("#send_ws_list").val()
	};

	if (objEquals(reqConfig, nowConfig)) {
		return;
	}
	reqConfig = nowConfig;
	var cc = $("#send_ws_list").val();
	if (cc == "innerMessage") {
		cc = "";
	}
	 var params={
		 		sid : $("#sid").val(),
		 		cmd : "CONSOLE_M_PROCESS_EVENT_MESSAGE_MAPPING",
				elementId : $("#elementId").val(),
				propertyType : $("#propertyType").val(),
				messageName : $("#messageName").val(),
		 cc: cc,
				evt : $("#msg_catch_list").val(),
				extendParamJson:extendParamJson
	 	};
		awsui.ajax.request({
	 	   url: "./jd",
	 	   type:"POST",
	 	   dataType:"json",
	 	   data: params,
	 	   beforeSend:function(){
				$.simpleAlert(服务配置中请稍后 + "...","loading",1000);
		   },
	 	   error : function() {
				$.simpleAlert(配置失败可能是网络超时,"error");
				return false;
		   },
	 	   success: function(r){
	 		   	$.simpleAlert("close");
	 			if(r.result != 'ok'){
	 				$.simpleAlert(r.msg,r.result);
	 				return false;
	 			}
	 			
				$("#showService").val(r.data.taskTitle);
	 			var options = {
	 					"inMapping":r.data.inMappings,
	 					"outMapping":r.data.outMappings,
	 					"inputParams":r.data.inputParams,
	 					"outputParams":r.data.outputParams,
	 					"inputMapping":r.data.inputMapping,
	 					"outputMapping":r.data.outputMapping
	 			};
	 			mappingForm.options.value = awsui.encode(options);
	 			mappingForm.target = "mappingFrame";
	 			mappingForm.submit();
	 	   }
	 	});
}

function initTabs(){
    var fullHeight = parent.jQuery("#properties_frame").height();
    // ifram高度显示区域高度
    var topHeight = jQuery(".toolbar-tab-box").height();
    // 设置显示区域高度
    var cha = fullHeight - topHeight - 5;
    jQuery("#toolbar-area").css('height', cha);
    // 初始化tab
	//初始化tab
	var tabs = jQuery("li[name=toolbartab]");
	tabs.bind("click", function(){
		var toolbarId = jQuery(this).attr("toolbarId");
		tabs.attr("class", "tab-normal").removeAttr("active");
		jQuery(this).attr({
			"class": "tab-active",
			"active": "true"
		});
		jQuery(".toolbar-items-container").hide();
		jQuery("#" + toolbarId).show();
		jQuery("#toolbar-area").show();
		if(toolbarId == 'toolbar-extendAttr'){
			setExtendPropertyHeight();//该函数来自console.m.process.design.userTask.prop.extendAttr.js	
		}
		if(toolbarId=="toolbar-gateway"){
			initSelect();
		}
		controlMappingView();
	});
}

function isThrow(){
	return $("#propertyType").val() == 'messageIntermediateThrowingEvent' || $("#propertyType").val() == 'messageEndEvent';
}

//开始事件不设置关联，但可以设置数据映射
function isStartEvent(){
	return $("#propertyType").val() == "messageStartEvent";
}
function hideMapping(){
	 $("li[toolbarId=toolbar-mapping]").hide();
} 
function showMapping(){
	 $("li[toolbarId=toolbar-mapping]").show();
}
//hul表单字段UI风格统一
var formFiledUI = function (data, arrayIndex) {
	var text = data[arrayIndex].name;
	var iconFontCode = data[arrayIndex].iconFontCode;
	var iconFontColor = data[arrayIndex].iconFontColor;
	var img = "";
	if (iconFontCode) {
		if (iconFontCode.indexOf("icon&#-") == 0) {
			iconFontCode = iconFontCode.replace("icon&#-", "&#");
		} else {
			iconFontCode = iconFontCode;
		}
	}
	if (!iconFontCode) {
		iconFontCode = "";
	}
	if (iconFontCode.indexOf("&#") == 0) {
		if (iconFontColor && iconFontColor != '') {
			img = "<i class=\"awsui-iconfont field-icon\" style='font-size:12px;padding-right:2px;color:" + iconFontColor + "'>" + iconFontCode + "</i>";
		} else {
			img = "<i class=\"awsui-iconfont field-icon\" style='font-size:12px;padding-right:2px;'>" + iconFontCode + "</i>";
		}
	} else if (iconFontCode != "") {
		img = "<img class=\"field-icon\" src='" + iconFontCode + "'></img>";
	}
	var wstr = "width:16px;";
	text = "<span class='bometa-select-item' style='" + wstr + "'>" + img + "<span class='field-text'>" + text + "</span></span>";
	return text;
}