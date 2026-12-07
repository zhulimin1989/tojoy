var bing_name;
var bing_value;
var async_value;
var createUser;
$(function () {
	createUser = extend.createUser;
	if (extend.isSequential == undefined || extend.isSequential == "") {
		bing_value = false;
	} else {
		bing_value = extend.isSequential;
	}
	async_value = extend.isAsync;
	if (extend.isAsync == undefined || extend.isAsync == "") {
		async_value = true;
	}
	//初始化 select2下拉框
	$("#subProcessId").select2();
	$("#serviceType").select2();
	$("#serviceLocation").select2();
	$("#subProcessId").next().css("width", '100%');
	$("#serviceType").next().css("width", '100%');
	$("#serviceLocation").next().css("width", '100%');
	async_select();
	//执行方式
	executeBtn();
	//地址簿 初始化
	address_Init();
	filterFields += "completionCondition,isAsync,";
	$("li[toolbarId=toolbar-mapping]").on("click", function () {
		$("#toolbar-area").css("overflow", "hidden");
		resetMapping(true);
	});
	// 实例初始化
	var options = {
		width: 640,
		ajax: {
			url: "./jd",
			dataType: 'json',
			data: function () { // 要传给服务器的参数
				var xx = {
					sid: $("#sid").val(),
					appId: $("#appId").val(),
					serviceLocation: $("#serviceLocation").val(),
					cmd: "CONSOLE_M_PROCESS_CALLACTIVITY_SUBPROCESS_DATA"
				}
				return xx;
			},
			processResults: function (r) { // 从服务器返回的结果
				return {
					results: r.data
				};
			},
			cache: false // 是否使用缓存
		}
	};
	initServiceType();
	// $("#subProcessId").width($("#createUser").width());
	$("#subProcessId").change(reloadTarget);
	$("#serviceLocation,#serviceType").change(initSubProcessList);
	$("#loopArray").val(safeNull(extend.loopArray));
	$("#seperator").customSelect(safeNull(extend.seperator));
	$("#arrayTarget").customSelect(safeNull(extend.arrayTarget));
	$("#subProcessTitle").val(safeNull(extend.title));
	var contextData = {};
	contextData.data = [];
	contextData.appId = parent.$("#appId").val();
	contextData.processDefId = parent.$("#processDefId").val();
	var option = {
		sid: $("#sid").val(),
		inDialog: true,
		defaultValue: $("#loopArray").val(),
		contextData: contextData,
		targetWindow: parent,
		id: "loopArray"
	}
	$("#loopArray").awsFormula(option);
	var subProcessTitleOption = option;
	subProcessTitleOption.id = "subProcessTitle";
	subProcessTitleOption.defaultValue = $("#subProcessTitle").val();
	$("#subProcessTitle").awsFormula(subProcessTitleOption);
	var completionConditionOption = option;
	completionConditionOption.id = "completionCondition";
	completionConditionOption.defaultValue = $("#completionCondition").val();
	$("#completionCondition").awsFormula(completionConditionOption);
	//初始化执行控制
	// $("#" + (extend.isSequential === true ? "seq_true" : "seq_no")).check("check");
	// $("#" + (extend.isAsync === false ? "async_n" : "async_y")).check("check");
	// 标题/启动者
	$("#createUser").val(safeNull(extend.createUser));
	$("#completionCondition").val(safeNull(extend.completionCondition));
	if (safeNull(extend.seperator) == "") {
		$("#seperator").customSelect(" ");
	}
	if (safeNull(extend.arrayTarget) == "") {
	}
	//临时删除
	jQuery("#rtListTable").find(".refreshButton").remove();
	consolePropertiesListClickEvent.init("#executeWay_content");
	var seperatorName = "字符串,空间分割", sonStartName = "";
	var seperator_char = extension.seperator;
	if (seperator_char == undefined) {
		seperator_char = ',';
		$("#seperator").val(seperator_char);
	}
	var arrayTarget = extension.arrayTarget;
	var result = selectOption2Arr("seperator", seperatorName, seperator_char, "");
	var seperatorData = result.data;
	seperatorName = result.btnName;
	var items = selectOption2Arr("arrayTarget", sonStartName, arrayTarget, "");
	var sonStartData = items.data;
	//hul表单字段UI风格统一
	for (var dataList = 0; dataList < sonStartData.length; dataList++) {
		if (sonStartData[dataList].id != "" && sonStartData[dataList].id != "createUser") {
			sonStartData[dataList].name = formFiledUI(sonStartData, dataList);
		}
	}
	var sonStartName = items.btnName;
	if (sonStartName == '请选择') {
		sonStartName = "";
	}
	$("#space_division").downSelect([ // 每行对应的按钮列表
		{
			btnId: "seperator_new",
			name: seperatorName,
			type: "radio",//单选类型的
			active: true,
			popbox: {
				width: 200,
				height: 138,
				dataList: seperatorData
			},
			callback: function (btnId, item) {
				$("#" + btnId).find(".console-menu-btn-txt").text(item.find('.title').text());
				$("#seperator").val(item.find('.title').parent().parent().attr("id"))
			}
		},
		// {
		//     btnId: "text_prefix",
		//     type: "html",
		//     name: "<label style='padding-right: 3px;'>映射到 |</label>",
		//     active:true,
		// },
		{
			btnId: "printBtn1",
			name: "映射到:" + sonStartName,
			type: "radio",//单选类型的
			active: true,
			popbox: {
				width: 200,
				height: 138,
				dataList: sonStartData
			},
			callback: function (btnId, item) {
				$("#" + btnId).find(".console-menu-btn-txt").text("映射到:" + item.find('.title').text());
				if ($("#" + btnId).find(".console-menu-btn-txt").attr("id") == 'createUser') {
					$("#" + btnId).find(".console-menu-btn-txt").attr("id", "createUser_id");
				}
				$("#arrayTarget").val(item.find('.title').parent().parent().attr("id"));
			}
		}
	]);
})

//ajax获取bo、流程变量列表
function reloadTarget() {
	var subProcessId = $(this).val();
	var serviceLocation = $("#serviceLocation").val();
	var serviceType = $("#serviceType").val();
	if (serviceType != "remote") {
		serviceLocation = "";
	}
	var params = {
		sid: $("#sid").val(),
		cmd: "CONSOLE_M_PROCESS_CALLACTIVITY_CREATOR_PAGE",
		serviceLocation: serviceLocation,
		subProcessId: subProcessId
	};
	$.ajax({
		type: "POST",
		url: "./w",
		data: params,
		success: function (data) {
			$("#arrayTarget").parent().parent().html(data);
			$("#arrayTarget").customSelect();
		}
	});
};
var preMappingId = "";

function resetMapping(isShow) {
	var nowMappingId = $("#subProcessId").val();
	var serviceType = $("#serviceType").val();
	var serviceLocation = $("#serviceLocation").val();
	if (serviceType != "remote") {
		serviceLocation = "";
	}
	if (nowMappingId == preMappingId) {
		return;
	} else {
		preMappingId = nowMappingId;
	}
	var params = {
		sid: $("#sid").val(),
		cmd: "CONSOLE_M_PROCESS_CALLACTIVITY_MAPPING_JSON",
		elementId: $("#elementId").val(),
		processDefId: $("#processDefId").val(),
		subProcessId: $("#subProcessId").val(),
		serviceLocation: serviceLocation,
		propertyType: $("#propertyType").val(),
		extendParamJson: extendParamJson
	};
	awsui.ajax.request({
		url: "./jd",
		type: "POST",
		dataType: "json",
		data: params,
		beforeSend: function () {
			$.simpleAlert(服务配置中请稍后 + "...", "loading", 1000);
		},
		error: function () {
			$.simpleAlert(配置失败可能是网络超时, "error");
			return false;
		},
		success: function (r) {
			$.simpleAlert("close");
			if (r.result != 'ok') {
				$.simpleAlert(r.msg, r.result);
				return false;
			}
			var options = {
				"inMapping": r.data.inMappings,
				"outMapping": r.data.outMappings,
				"inputParams": r.data.inputParams,
				"outputParams": r.data.outputParams,
				"inputMapping": r.data.inputMapping,
				"outputMapping": r.data.outputMapping,
				"mappingRemote": r.data.mappingRemote
			};
			mappingForm.options.value = awsui.encode(options);
			mappingForm.target = "mappingFrame";
			mappingForm.submit();
		}
	});
}

function initCallActivity() {
	var ext = {};
	// 子流程
	var spId = $("#subProcessId").val();
	if (spId.indexOf("obj_") == -1 && spId.indexOf('@') == -1) {
		$.simpleAlert(请设置正确的子流程模型, "info", 2000);
		return false;
	}
	ext.subProcessDefId = spId;
	if (ext.subProcessDefId == "" || ext.subProcessDefId == null) {
		$("#subProcessId").focus();
		$.simpleAlert('[子流程模型]不允许为空', "info", 2000);
		return false;
	}
	ext.subProcessDefTitle = $("#subProcessId").find("option:selected").text();
	ext.loopArray = $("#loopArray").val();
	if (ext.loopArray == "" || ext.loopArray == null) {
		$("#loopArray").focus();
		$.simpleAlert('[实例控制]不允许为空', "info", 2000);
		return false;
	}
	ext.seperator = $("#seperator").val();
	ext.arrayTarget = $("#arrayTarget").val();
	// 标题/启动者
	ext.title = $("#subProcessTitle").val();
	ext.createUser = addressAtFx.getVal($("#parent_address")).value;
	// 串/并行
	// ext.isSequential = $("#seq_true").prop("checked");
	ext.isSequential = bing_value;
	ext.completionCondition = $("#completionCondition").val();
	// 引擎模式
	// ext.isAsync = $("#async_y").prop("checked");
	ext.isAsync = $("#async").val() == 'async_y' ? true : false;
	ext.serviceType = $("#serviceType").val();
	ext.serviceLocation = $("#serviceLocation").val();
	if (ext.serviceType == "local") {
		ext.serviceLocation = "";
	}
	ext.processName = $("#subProcessId").find("option:selected").attr("pn");
	var inMapping = extend.inMapping;
	try {
		inMapping = mappingFrame.window.getInMappings();
	} catch (e) {
	}
	ext.inMapping = inMapping;
	var outMapping = extend.outMapping;
	try {
		outMapping = mappingFrame.window.getOutMappings();
	} catch (e) {
	}
	ext.outMapping = outMapping;
	$("#extension").val(awsui.encode(ext));
	return true;
}

//事件
function validateRT(formId) {
	if (window.isDingDingDaRuntime) {
		openUpgradeService("Java事件", true);
		return;
	}
	var isExistEvent = false;
	var form = document.getElementById(formId);
	var className = jQuery('#className').val();
	if (null == className || className.indexOf(' ') > -1) {
		// $.simpleAlert(java类名中不允许包含空格, "info", 2000);
		$.simpleAlert("[Java类名]不允许为空", "info", 2000);
		return;
	}
	jQuery('#rtListTable font[name="rtType"]').each(function (index, element) {
		if (form.rtType.value == jQuery(this).text()) {
			$.simpleAlert(此事件类型已经被注册, "info", 2000);
			isExistEvent = true;
			return false;
		}
	});
	if (isExistEvent) {
		return;
	}
	form.cmd.value = 'CONSOLE_M_PROCESS_SERVICETASK_RUNTIMECLASS_VALIDATE';
	jQuery.ajax({
		type: "POST",
		url: "./w?sid=" + form.sid.value + '&cmd=' + form.cmd.value,
		data: jQuery('#' + formId + '').serializeArray(),
		success: function (msg) {
			form.reset();
			jQuery('#rtListTable').append(msg);
			//临时删除
			jQuery("#rtListTable").find(".refreshButton").remove();
			isShowNoViewContent();
			//鼠标经过显示事件触发器的刷新删除按钮
			showEventButtons();
		}
	});
}

function removeRTClass(obj) {
	var options = {
		title: 提示,
		content: 确认要卸载这个Java类吗,
		mode: true,
		onConfirm: function () {
			jQuery(obj).closest("tr").closest("tr").remove();
			deleteParamsByRTClass(obj);
			isShowNoViewContent();
		}
	};
	$.confirm(options);
}

function isShowNoViewContent() {
	//判断是否显示无内容提示
	var trCount = $("#rtListTable").find("tr").length;
	if (trCount > 1) {
		$(".noViewContent").hide();
	} else {
		$(".noViewContent").show();
	}
}

function showEventButtons() {
	$(".eventItem").each(function (index, ele) {
		$(ele).hover(function () {
			$(ele).find(".processEventNameCls").find(".awsui-iconfont").show();
		}, function () {
			$(ele).find(".processEventNameCls").find(".awsui-iconfont").hide();
		});
	});
}

/*填充触发器hidden*/
// function initRT() {
// 	var rtAttrArray = new Array();
// 	jQuery('#rtListTable tr').each(function(index, element) {
// 		var td = jQuery(this).children("td:first");
// 		var rtIdInputs = td.find('div');
// 		if (rtIdInputs.length != 0) {
// 			var rtEvent = rtIdInputs.find('b').text();
// 			var rtClass = rtIdInputs.find('font[color=green]').text();
// 			var rtAttrs = '{"event":"' + rtEvent + '","clazz":"' + rtClass + '"}';
// 			rtAttrArray.push(rtAttrs);
// 		}
// 	});
// 	jQuery('#executionListeners').val('[' + rtAttrArray.toString() + ']');
// }
function safeNull(v) {
	return v == null ? "" : v;
}

function initServiceType() {
	var loc = $("#serviceType").val();
	if (loc == "local") {
		$("#serviceLocation_div").hide();
	} else if (loc == "remote") {
		$("#serviceLocation_div").show();
	}
}

function initSubProcessList() {
	var st = $("#serviceType").val();
	var serviceLocation = $("#serviceLocation").val();
	if (st == "remote" && serviceLocation == "") {
		$("#serviceLocation_div").show();
		return;
	}
	if (st == "local") {
		$("#serviceLocation_div").hide();
		serviceLocation = "";
	}
	awsui.ajax.request({
		url: "./jd",
		method: "POST",
		data: {
			sid: $("#sid").val(),
			appId: $("#appId").val(),
			serviceLocation: serviceLocation,
			cmd: "CONSOLE_M_PROCESS_CALLACTIVITY_SUBPROCESS_DATA"
		},
		ok: function (r) {
			$("#subProcessId").empty();
			$("#subProcessId").html(r.data);
			$("#subProcessId").trigger("change");
		}
	});
}

//执行方式 初始化
function executeBtn() {
	if (bing_value) {
		bing_name = '串行';
	} else {
		bing_name = '并行';
	}
	$('#bing').downSelect([
		{
			btnId: "defaultBtn",
			type: "html",
			name: "<label style='padding-right: 3px;'>" + bing_name + "</label>",
			width: 80,
			active: true,
			backgroundColor: "#FFB800",
			color: "#634700",
			domId: "defaultContent",//对应页面上的一个DIV片段，这个整个部分需要放到popbox里面，注意不要重复这个div的内容，注意popbox销毁的时候，不要把这个div干掉
		}
	]);
	var executeOpt = {
		showtextflag: false,
		color: '#82b1ec',//开背景色
		onBtnColor: "#1a73e8",
		onColor: "#1a73e8",
		secondaryColor: '#bdc1c6',//关背景色
		swwidth: 30,//宽度
		swheight: 12,//高度
		change: function () {
			if ($("#executeWay").prop("checked") == true) {
				bing_name = "串行";
				bing_value = true;
			} else {
				bing_name = "并行";
				bing_value = false;
			}
			$('#bing').downSelect([
				{
					btnId: "defaultBtn",
					type: "html",
					popbox: {color: '#b6b6b6',},
					name: "<label style='padding-right: 3px;'>" + bing_name + "</label>",
					active: true,
					backgroundColor: "#FFB800",
					color: "#634700",
					width: 80, //
					domId: "defaultContent",//对应页面上的一个DIV片段，这个整个部分需要放到popbox里面，注意不要重复这个div的内容，注意popbox销毁的时候，不要把这个div干掉
				}
			]);
		}
	};
	istaskOpenTypeSwBtn = $("#executeWay").switchButton(executeOpt);
	istaskOpenTypeSwBtn.changeStatus(bing_value);
	itemBindSwitchName("istaskOpenType", bing_value);
}

//item绑定switch对象
function itemBindSwitchName(id, isCheck) {
	var item = $(".console-item[itemname=" + id + "]");
	item.attr("checkboxname", id);
	item.attr("isCheck", isCheck);
}

/**
 * 地址簿初始化
 */
function address_Init() {
	var options = {
		filter: {
			addressType: "user",
			isAdvMode: true,
			addressSetting: {
				range: "department|position|role|team",
				choiceType: "multiple",
				leafType: "user"
			},
			sourceField: "UID,UID",
			isLiveSearch: false, //现在必须是false
			allowAnyValue: true
		}
	};
	var userData = (createUser == "" || createUser == undefined) ? null : {value: createUser};
	addressAtFx.init({
		addressSet: options,
		sid: $("#sid").val(),
		target: $("#parent_address"), //页面上的一个div的jquery对象
		inputId: "createUser",  //对应数据框的id
		data: userData //初始数据，默认是空 格式 {value:"valuevalue"}
	});
	// addressAtFx.setVal($("#parent_address"),{});
}

/**
 * select的option选项转换为Array
 * @param id select的id
 * @param btnName popbox按钮显示内容（select被选中的选项的内容）
 * @param isFilterData 是否过滤数据（除去对应开关的option）
 * @returns {{data: any[], btnName: *}}
 */
function selectOption2Arr(id, btnName, isFilterData, filterVal) {
	var arr = new Array(); //定义数组
	$("#" + id + " option").each(function () { //遍历全部option
		var json = {};
		var val = $(this).val();
		var txt = $(this).text(); //获取option的内容
		//hul表单字段UI风格统一
		if (id == "arrayTarget" && val != "" && val != "createUser") {
			json.iconFontCode = $(this).attr("iconfontcode");
			json.iconFontColor = $(this).attr("iconfontcolor");
			json.columnType = $(this).attr("type");
			var txtArr = txt.split("|");
			txt = txtArr.length > 1 ? txtArr[1] : txtArr[0];
		}
		json.name = txt;
		json.id = val;
		if (isFilterData == val) {
			json.active = true;
			btnName = txt;
		}
		arr.push(json);
	});
	return {data: arr, btnName: btnName};
}

function async_select() {
	var data;
	if (async_value) {
		data = [{id: "async_n", text: "同步"}, {id: "async_y", text: "异步", "selected": true}];
	} else {
		data = [{id: "async_n", text: "同步", "selected": true}, {id: "async_y", text: "异步"}];
	}
	var opt = {
		data: data
	};
	$("#async").select2(opt);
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