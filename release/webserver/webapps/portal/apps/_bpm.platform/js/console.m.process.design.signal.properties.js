/**
 * 信号事件对应的 js
 * author: huhq
 */
var isSignalRangeSwBtn;
var cancelActivityckSwBtn;
$(function(){
	initHtmVal();
	initTabs();
	var contextData = {};
	contextData.data = [];
	contextData.appId = parent.$("#appId").val();
	contextData.processDefId = parent.$("#processDefId").val();
	var option = {
		sid: $("#sid").val(),
		inDialog: true,
		defaultValue: $("#meAt").val(),
		contextData: contextData,
		targetWindow: parent,
		id: "meAt"
	}
	$("#meAt").awsFormula(option);
	if ($("#range").val() != ":at") {
		$("#meAt").next().hide();
	}
	$("#meAt").next().on("click", function (e) {
		e.stopPropagation();
	});
	// $('.awsui-at').atFormula({sid: $("#sid").val()});
	$("li[toolbarId=toolbar-mapping]").on("click", function() {
	$("#toolbar-area").css("overflow","hidden");
	resetMapping(true);
	$("#mappingFrame").attr("tabindex",0);
	$("#mappingFrame").focus();
	});
	//信号
	var selectopt = {
		width: "100%",
		allowClear: true,
		placeholder: 请选择,
		multiple: false,
	}
	$("#name").select2(selectopt);
	$("#name").change(controlMappingView);
	controlMappingView();
	//range
	/*
	var selectopt = {
		width: "150",
		allowClear: true,
		placeholder: "请选择",
		multiple: false,
	}
	$("#range").select2(selectopt);
	*/
	var downSelectName = 请选择;
	if (signalRangeSelectName != "") {
		downSelectName = signalRangeSelectName;
	}
	var downSelectId = "";
	if (signalRangeSelectVal != "") {
		downSelectId = signalRangeSelectVal;
	}
	if (typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth) {
		signalRangeArray = [];
	}
	for(var j=0;j<signalRangeArray.length;j++){
		if(signalRangeArray[j].iconFontCode!=undefined || signalRangeArray[j].iconFontColor!=undefined){
			signalRangeArray[j].name=formFiledUI(signalRangeArray,j);
		}
	}
	
	var downSelect2 = $('#signalrange-console-menu').downSelect(
		[{
			btnId: 'signalRangeBtn',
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
				dataList: signalRangeArray
			},
			callback: function (btnId, item, data) {
				//console.log(data); //data为当前json数据
				$('#signalRangeBtn').find('.console-menu-btn-txt').text(item.find('.title').text());
				selrange(data.id);
				$('#signalrange-console-menu').next().val(data.id);
			}
		}]);
	
	var data = extend;
	var checkFlag = (data['range'] == undefined || data['range'] == '') ? false : true
	isSignalRangeSwBtn = initSwitchButtonsSimpleSignal("isSignalRange", checkFlag, $("#isSignalRangePanel"), "isSignalRange");
	var checkFlag = (data['cancelActivityck']) ? true : false
	cancelActivityckSwBtn = initSwitchButtonsSimpleSignal("cancelActivityck", checkFlag);
	consolePropertiesListClickEvent.init("#signalContent");
	//AT公式输入框 阻止冒泡
	$("#meAt").off("click").on("click", function () {
		return false;
	});
});


function initSwitchButtonsSimpleSignal(id, isChecked, showPanelObj, selectId) {
	var op = getConsolePropertiesListSWStyle(function () {
		if (showPanelObj != undefined && showPanelObj != null) {
			if ($("#" + id).prop("checked")) {
				$(showPanelObj).show();
			} else {
				$(showPanelObj).hide();
			}
		}
	});
	var switchBtn = $("#" + id).switchButton(op);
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


var preMappingId = "";
function resetMapping(isShow){
	var nowMappingId = $("#name").val();
	if (nowMappingId == preMappingId) {
		return;
	}
	
	preMappingId = nowMappingId;
	 var params={
		 		sid : $("#sid").val(),
		 		cmd : "CONSOLE_M_PROCESS_EVENT_SIGNAL_MAPPING",
				elementId : $("#elementId").val(),
				processDefId : $("#processDefId").val(),
				signalName : nowMappingId,
				propertyType : $("#propertyType").val(),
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
	});
}

function controlMappingView(){
	if ($("#name").val() != "") {
		 showMapping();
	}else{
		 hideMapping();
	}
} 
	/**
	 * 初始化htm的值
	 */
	function initHtmVal(){
		var data = extend;
		if(data['isUseRule']){         //信号范围
			$("#isUseRule").check("option", "checked", true);
		}
		$("#meAt").val(data['meAt']);
		if (window["meAt_Codemirror"]) {
			initFormulaEditor(data['meAt'], window["meAt_Codemirror"]);
		}
		$("#fromCorelation").customSelect(data['fromCorelation']);
		$("#fromAt").val(data['fromAt']);
		selrange(data['range']);
		selfromCorelation(data['fromCorelation']);
		if(data['cancelActivityck']){  //是否中断
			$("#cancelActivityck").check("option", "checked", true);
		}
		if($("#propertyType").val() == 'signalBoundaryInterrputingEvent'){
			$("#boundryTr").show();
		}else{
			$("#boundryTr").hide();
		}
	}
	function selrange(vals){
		if(vals == ':at'){
			$("#meAt").next().show();
			if (window["meAt_Codemirror"]) {
				window["meAt_Codemirror"].refresh();
				window["meAt_Codemirror"].focus();
			}
		}else{
			$("#meAt").next().hide();
		}
		$("#range").val(vals);
	}
	function selfromCorelation(vals){
		if(vals == ':at'){
			$("#fromAt").show();
		}else{
			$("#fromAt").hide();
		}
	}
	/**
	 * 保存前设置要传入的data的格式
	 */
	function beforeSend(){
		var extend = {};
		extend.name = $("#name").val();
		if (extend.name == "") {
			$.simpleAlert("[" + 信号 + "]" + 不允许为空, "info");
			return false;
		}
		extend.isUseRule = $("#isUseRule").prop("checked");
		var isSignalRange = $("#isSignalRange").prop("checked");
		if (isSignalRange) {
			extend.range = $("#range").val();
			if (extend.range == "") {
				$.simpleAlert("[" + 关联规则 + "]" + 不允许为空, "info");
				return false;
			}
			extend.meAt = $("#meAt").val();
		} else {
			extend.range = "";
			extend.meAt = "";
		}
		
		extend.fromCorelation = $("#fromCorelation").val();
		extend.fromAt = $("#fromAt").val();
		extend.cancelActivityck = $("#cancelActivityck").prop("checked");
		try {
			extend.inMapping = awsui.encode(mappingFrame.window.getInMappings()||[]);
		} catch (e) {
			extend.inMapping = "[]";
		}
		$("#eventDefinitions").val('[{"extension":'+JSON.stringify(extend)+'}]');
		$("#cancelActivity").val($("#cancelActivityck").prop("checked"));
		return true;
	}
	function isMappingVisible(){
		 return $("li[toolbarId=toolbar-mapping]").is(':visible');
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