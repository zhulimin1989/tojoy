var selh;
$(function () {
	if (formType == 'mobile') {
		$("#mobileConfig").show();
	}
	if (isReadOnlyAppAuth) {
		$("#pageNum").attr('disabled', 'disabled');
		$(".seediv img").removeAttr("onclick").css("cursor", "default");
		$(".dict_add_cls").remove();
	}
	$("div[tit='interactionStyle']").height($(window).height() - 42);
	$("div[tit='fieldStrategy']").height($(window).height() - 42);
	$("div[tit='advancedOptions']").height($(window).height() - 82);
	$("div[tit='formControl']").height($(window).height() - 42);
	if (parent.clientType != 'mobile') {
		//$("a[tit='formControl']").hide();
	}
	$(".awsui-simple-tab").find("a[tit]").on("click", function () {
		$(this).siblings().removeClass("active");
		$(this).addClass("active");
		$("#content").find("div[tit]").hide();
		$("#content").find("div[tit='" + $(this).attr("tit") + "']").show();
		var tit = $(this).attr("tit");
		if (!isReadOnlyAppAuth) {
			$("#pageNum").removeAttr("disabled");
			$("#pageNum").removeClass("disable");
		}
		if (tit == "advancedOptions") {
			var w = 257;//$("#sheetOrderBy").width();
			// $(".xmlFile").css("width", w + 10);
			//设置参考录入select宽度
			// var spanObj = $(".xmlFile").next("span[class='awsui-select-span']");
			// spanObj.css("width", w);
			// spanObj.children("span").css("width", w - 4);
			if (window.frames["sheetHeadIframe"].$("#selectType").val() == "multicolumn") {
				$("#pageNum").attr("disabled", true);
				$("#pageNum").addClass("disable");
			}
			var opt1 = {
				width: 257,
				data: dirXmlArr
			};
			$(".xmlFile").select2(opt1);
			if (window["title_Codemirror"]) {
				window["title_Codemirror"].refresh();
				window["unit_Codemirror"].refresh();
			}
		} else if (tit == "fieldStrategy") {
			$("#filedsDiv").height($("div[tit='fieldStrategy']").height() - 37 - 50);
			var ex = parent.getExplorer();
			if (ex == "Chrome") {
				$("#font").css("width", "41%");
				$("#font").css("paddingLeft", 8);
				$("#subTitle").css("width", "51%");
				$("#subTitle").css("paddingLeft", 4);
			} else if (ex == "Firefox") {
				$("#font").css("width", "41%");
				$("#subTitle").css("width", "51%");
				$("#font").css("paddingLeft", 3);
				$("#subTitle").css("paddingLeft", 0);
			}
		}
	});
	var options = {
		width: '100%',
		height: 26,
		menuMaxHeight: 230,
		multiple: true,
		placeholder: 请选择查询条件,
		sep: ",",
		select: function (combobox, ui) {
			if (ui.data) {
				$("#conditionControl").val(ui.data.value);
			}
		}
	};
	options.data = condition.conditionList;
	var conditionControlOpt = {
		multiple: true,
		data: condition.conditionList,
		closeOnSelect: false,
		showAfterIcon: true
	}
	$("#conditionControl").boMetadataSelect(conditionControlOpt);
	$("#conditionControl").on("select2:select", function (e) {
		var hh = $("#conditionControl").next().height();
		if (selh == 0) {
			selh = hh;
			var obj = $("#select2-conditionControl-results").parent().parent().parent();
			var top = obj[0].style.top;
			var topSize = parseInt(top.replace("px", ""));
			obj.css("top", topSize + 25 + "px");
		} else if (hh > selh) {
			selh = hh;
			var obj = $("#select2-conditionControl-results").parent().parent().parent();
			var top = obj[0].style.top;
			var topSize = parseInt(top.replace("px", ""));
			obj.css("top", topSize + 25 + "px");
		}
	});
	//取消选择 56378   56377（更换input为select）
	$("#conditionControl").on("select2:unselect", function (e) {
		var hh = $("#conditionControl").next().height();
		if (selh == 0) {
			selh = hh;
			var obj = $("#select2-conditionControl-results").parent().parent().parent();
			var top = obj[0].style.top;
			var topSize = parseInt(top.replace("px", ""));
			obj.css("top", topSize + 25 + "px");
		} else if (hh < selh) {
			selh = hh;
			var obj = $("#select2-conditionControl-results").parent().parent().parent();
			var top = obj[0].style.top;
			var topSize = parseInt(top.replace("px", ""));
			obj.css("top", topSize - 25 + "px");
		}
	});
	selh = $("#conditionControl").next().height();
	var conditionControl = condition.conditionControl;
	var conditionControlStr = "";
	if (conditionControl != "") {
		var conditionControlO = JSON.parse(conditionControl);
		for (var key in conditionControlO) {
			conditionControlStr += key + ",";
		}
	}
	if (conditionControlStr.length > 0) {
		conditionControlStr = conditionControlStr.substring(0, conditionControlStr.length - 1);
	}
	if (conditionControlStr != "") {
		$("#conditionControl").val(conditionControlStr.split(",")).trigger("change");
	}
	var summaryOptions = {
		width: '100%',
		height: 26,
		menuMaxHeight: 230,
		multiple: true,
		placeholder: 请选择合计字段,
		sep: ",",
		select: function (combobox, ui) {
			if (ui.data) {
				$("#summaryControl").val(ui.data.value);
			}
		}
	};
	summaryOptions.data = summary.summaryFieldList;
	var summaryControlOpt = {
		multiple: true,
		data: summary.summaryFieldList
	}
	$("#summaryControl").boMetadataSelect(summaryControlOpt);
	var summaryControl = summary.summaryControl;
	if (summaryControl != "") {
		$("#summaryControl").val(summaryControl.split(",")).trigger("change");
	}
	$("#hiddenAddBtn").check();
	$("#hiddenAddBtn").check("option", "checked", hiddenAddBtn);
	if (hiddenAddBtn) {
		$("#addItemBtn").hide();
	}
	$("#isCollapse").on("ifChanged", function () {
		if ($("#isCollapse").prop("checked")) {
			$(".isCollapse").show();
			if (window["title_Codemirror"]) {
				window["title_Codemirror"].refresh();
				window["unit_Codemirror"].refresh();
			}
		} else {
			$(".isCollapse").hide();
			if (window["title_CodeMirror"]) {
				window["title_CodeMirror"].setValue("");
				window["unit_CodeMirror"].setValue("");
			} else {
				$("#title").val("");
				$("#unit").val("");
			}
			$("#event").val("");
			$("#stat").customSelect("");
			$("#field").customSelect("");
		}
	});
	$("#isMultiColumn").on("ifChanged", function () {
		if ($("#isMultiColumn").prop("checked")) {
			$(".displayRule").hide();
		} else {
			$(".displayRule").show();
		}
	});
});
$(document).ready(function () {
	initCklu();
	checkOrderIndex();
	delTrItem();
	initMobileData();
	var contextData = {};
	contextData.data = [];
	contextData.formDefId = parent.formDefId;
	contextData.appId = appId;
	var option = {
		width: 159,
		lineWrapping: false,
		sid: sid,
		inDialog: true,
		defaultValue: $("#title").val(),
		contextData: contextData,
		targetWindow: parent,
		id: "title"
	}
	$("#title").awsFormula(option);
	var unitOption = option;
	unitOption.id = "unit";
	unitOption.defaultValue = $("#unit").val();
	$("#unit").awsFormula(unitOption);
	if(window.isDingDingDaRuntime){
		$("#mobileRenderClass").on("focus",function(){
			openUpgradeService("Java事件");
			$(this).blur();
			return false;
		});
	}
});

function initMobileData() {
	//公共属性
	$("#mobileRenderClass").val(awsui.decode(sheetHtml).mobileRenderClass);//移动端实现子类
	if (gridControl != '') {
		var json = awsui.decode(gridControl);
		$("#isCollapse").check("option", "checked", json.isCollapse == true);
		$("#title").val(json.title);
		$("#unit").val(json.unit);
		$("#isMultiColumn").check("option", "checked", json.isMultiColumn == true);
		$("#mobileGridRowDisplay").val(json.mobileGridRowDisplay == null ? "" : json.mobileGridRowDisplay);
		$("#event").val(json.event);
		$("#stat").customSelect(json.stat);
		$("#field").customSelect(json.field);
	}
}
function changeState(sid, index, formItemDefId, formDefId) {
	var imgObj = $("#img_" + index);
	//var useValueObj=$("#useValue_"+index);
	var info = imgObj.attr("info");
	var imgSrc = imgObj.attr("src");
	$.simpleAlert(正在处理 + "...", "loading");
	awsui.ajax.request({
		type: "POST",
		url: "./jd",
		data: {
			sid: sid,
			cmd: 'CONSOLE_M_FORM_DESIGN_STORE_SAVEDM',
			displayInfo: info
		},
		dataType: "json",
		alert: false,
		success: function (r) {
			$.simpleAlert("close");
			$.simpleAlert(r.msg, r.result, 2000);
			if (r.result = "ok") {
				var tmpImgPath = "../apps/_bpm.platform/img/model/form_designer/grid/";
				if (imgObj.attr("src").indexOf('grid/see.png') > 0) {
					imgObj.attr("src", tmpImgPath + "no_see.png");
					imgObj.attr("title", 子表格不可显示此字段);
					$("#useValue_" + index).show();
				} else {
					imgObj.attr("src", tmpImgPath + "see.png");
					imgObj.attr("title", 子表格可以显示此字段);
					$("#useValue_" + index).hide();
				}
				var freezeColsOptions = r.data.freezeColsOptions;
				window.frames['sheetHeadIframe'].$("#freezeCols").html(freezeColsOptions);
			} else {
				$.simpleAlert(r.msg, r.result, 2000);
			}
		}
	});
}

function changeIsUseValueState(sid, index, formItemDefId, formDefId) {
	var useValueObj = $("#useValue_" + index);
	var info = useValueObj.attr("info");
	var isUseValue = useValueObj.is(":checked");
	awsui.ajax.request({
		type: "POST",
		url: "./jd",
		data: {
			sid: sid,
			cmd: 'CONSOLE_M_FORM_DESIGN_STORE_SAVEUSEVALUE',
			displayInfo: info,
			isUseValue: isUseValue
		},
		dataType: "json",
		success: function (r) {
			if (r.data) {
				var isUse = r.data.isUseValue;
			} else {
				$.simpleAlert(r.msg, r.result, 2000);
			}
		}
	});
	return false;
}

//参考录入
function openTabEditDic(editBtn, boId, formItemDefId) {
	var dicTitle = $(editBtn).parent().find(".xmlFile").find("option:selected").text();
	var dictName = $(editBtn).parent().find(".xmlFile").val();
	if (dictName == "") {
		// dicTitle = "参考录入编辑器";
		dicTitle = "";//bug41871
	}
	var url = './w?sid=' + sid + '&cmd=CONSOLE_M_XMLDICT_EDIT_WEB&dictName=' + encodeURI(dictName) + "&dictTitle=" + encodeURI(dicTitle) + '&boId=' + boId + '&type=createCD&appId=' + appId + "&categoryName=" + encodeURI(parent.categoryName) + '&isHiddenDataSource=true';
	parent.parent.parent.createViewTab('AWS_BM_Main_OpenEditDic_Tab_ID' + random(0, 10), "<i class='awsui-iconfont copy_grid' style='color:rgb(248, 123, 121);font-size: 16px;padding-right: 5px;'>&#59063;</i>" + dicTitle, "", url, "xmlTab", true);
	return false;
}

function random(lower, upper) {
	return Math.floor(Math.random() * (upper - lower)) + lower;
}

//初始化參考錄入
function initCklu() {
	var orderIndex = 0;
	if (dirXmlVal != undefined && dirXmlVal.length > 0) {
		for (var i = 0; i < dirXmlVal.length; i++) {
			var item = dirXmlVal[i];
			var index = parseInt(item["orderIndex"]);
			if (index > orderIndex) {
				orderIndex = index;
			}
			var newTr = commonHtm(item["btnName"], index);
			var opt1 = {
				width: 257,
				data: dirXmlArr
			};
			newTr.find(".xmlFile").select2(opt1);
			newTr.find(".xmlFile").val(item["fileName"]);
			$(".xmlFile").on("select2:select", function (e) {
				var value = $(this).val();
				var that = this;
				var xlmFiles = [];
				$(".xmlFile").each(function () {
					if (that != this) {
						xlmFiles.push($(this).val());
					}
				});
				if (inArray(xlmFiles, value)) {
					$(this).val("");
					$(this).trigger("change");
				}
			});
			$("#cklrTable tr:last").after(newTr);
		}
		// $("#cklrTable .btnindex:last").val((orderIndex + 1));
	} else if (dirXml != "") {
		var newTr = commonHtm(参考录入, "1");
		var opt1 = {
			width: 257,
			data: dirXmlArr
		};
		newTr.find(".xmlFile").select2(opt1);
		newTr.find(".xmlFile").val(dirXml);
		$(".xmlFile").on("select2:select", function (e) {
			var value = $(this).val();
			var that = this;
			var xlmFiles = [];
			$(".xmlFile").each(function () {
				if (that != this) {
					xlmFiles.push($(this).val());
				}
			});
			if (inArray(xlmFiles, value)) {
				$(this).val("");
				$(this).trigger("change");
			}
		});
		$("#cklrTable tr:last").after(newTr);
		$("#cklrTable .btnindex:last").val((orderIndex + 1));
	}
	delTrItem();
	checkOrderIndex();
}

function commonHtm(btnName, index) {
	var newTr = $("<tr>" +
		"<td><div class=\"awsui-iconfont del_btn\" title=\"" + 删除 + "\" style='margin-right: 4px'>&#58918;</div>" +
		"<select class=\"awsui-select xmlFile\" name='xmlFile' style=\"width:257px;margin-right: 2px\">" +
		" </select>" +
		"<div class=\"awsui-iconfont editDic\" onclick=\"openTabEditDic(this, '" + boId + "','" + formItemId + "');return false;\"  title=\"" + 编辑参考录入 + "\" style='margin-left: 8px'>&#58956;</div></td>" +
		"<td><input class=\"awsui-form-input btntitle\" placeholder=\"" + 按钮标题 + "\" value='" + btnName + "'/></td>" +
		"<td><input oninput = \"value=value.replace(/[^\\d]/g,'')\" class=\"awsui-form-input btnindex\" value='" + (index) + "'/></td>" +
		"</tr>");
	if (isReadOnlyAppAuth) {
		newTr.find('.del_btn').remove();
		newTr.find('.editDic').remove();
		newTr.find('input').attr('disabled', 'disabled');
	}
	return newTr;
}

//参考录入 添加子项
function addDictItem() {
	if(window.isDingDingDaRuntime){
		openUpgradeService("SQL数据源",true);
		return;
	}
	var indexInit = 0;
	$("#cklrTable .btnindex").each(function () {
		var indx = parseInt($(this).val());
		if (indx > indexInit) {
			indexInit = indx;
		}
	});
	var newTr = commonHtm(参考录入, (indexInit + 1));
	$("#cklrTable tr:last").after(newTr);
	var opt1 = {
		width: 257,
		data: dirXmlArr
	};
	$(".xmlFile:last").select2(opt1);
	$(".xmlFile").on("select2:select", function (e) {
		var value = $(this).val();
		var that = this;
		var xlmFiles = [];
		$(".xmlFile").each(function () {
			if (that != this) {
				xlmFiles.push($(this).val());
			}
		});
		if (inArray(xlmFiles, value)) {
			$(this).val("");
			$(this).trigger("change");
			$.simpleAlert(该项已经被选择, "info", 1000);
		}
	});
	checkOrderIndex();
	delTrItem();
}

function repeatXMLFile() {
	var xlmFiles = [];
	$(".xmlFile").each(function () {
		xlmFiles.push($(this).find("option:selected").val());
	});
	var xlmFilesStr = "," + xlmFiles.join(",") + ",";
	for (var i = 0; i < xlmFiles.length; i++) {
		if (xlmFilesStr.indexOf("," + xlmFiles[i] + ",") != xlmFilesStr.lastIndexOf("," + xlmFiles[i] + ",")) {
			return xlmFiles[i];
		}
	}
	return null;
}

function inArray(array, index) {
	for (var i = 0; i < array.length; i++) {
		if (array[i] == index) {
			return true;
		}
	}
	return false;
}
function delTrItem() {
	$("#cklrTable .del_btn").off('click').on('click', function () {
		$(this).parent().parent().remove();
	})
}

//判断顺序是否重复
var oldIndexVal;

function isNumber(value) {         //验证是否为数字
	var patrn = /^(-)?\d+(\.\d+)?$/;
	if (patrn.exec(value) == null || value == "") {
		return false
	} else {
		return true
	}
}

function checkOrderIndex() {
	$("#cklrTable .btnindex").off("click").on("click", function () {
		$(this).addClass("current");
		oldIndexVal = $(this).val();
	});
	$("#cklrTable .btnindex").off("blur").on("blur", function () {
		var r = /^\+?[0-9][0-9]*$/;　　//判断是否为正整数
		var currentObj = $(this);
		var val = parseInt($(this).val());
		if (!r.test($(this).val())) {
			$.simpleAlert(顺序必须为正整数类型);
			currentObj.val(oldIndexVal);
			$(".btnindex.current").removeClass("current");
			return false;
		}
		/*$("#cklrTable .btnindex").each(function () {
			var indx = parseInt($(this).val());
			if (!$(this).hasClass("current")) {
				if (indx == val) {
					$.simpleAlert(顺序不允许重复);
					currentObj.val(oldIndexVal);
					$(".btnindex.current").removeClass("current");
					return false;
				}
			}
		});*/
		$(".btnindex.current").removeClass("current");
	});
}
var saveFormDynamicRule = function () {
	var formControl = $("#formControlIframe").get(0).contentWindow;
	if (formControl.createRuleControl) {
		if (!formControl.validateRule()) {
			return;
		}
		ruleControl = formControl.createRuleControl();
	}
	return ruleControl;
}

/**
 * 获取公共的配置
 */
function getControlConfig() {
	var icon = $.trim($("#icon").val());
	var isCollapse = $("#isCollapse").prop("checked");
	var title = $.trim($("#title").val());
	var unit = $.trim($("#unit").val());
	var isMultiColumn = $("#isMultiColumn").prop("checked");
	var mobileGridRowDisplay = $("#mobileGridRowDisplay").val();
	var event = $.trim($("#event").val());
	var stat = $("#stat").val();
	var field = $("#field").val();
	var mobileRenderClass = $("#mobileRenderClass").val();
	if (isCollapse) {
		if (title == '') {
			$.simpleAlert("[" + 标题 + "]" + 不允许为空, "info");
			return null;
		}
		if (unit == '') {
			$.simpleAlert("[" + 单位 + "]" + 不允许为空, "info");
			return null;
		}
		if (field == '') {
			$.simpleAlert("[" + 字段 + "]" + 不允许为空, "info");
			return null;
		}
		if (stat == '') {
			$.simpleAlert("[" + 统计类型 + "]" + 不允许为空, "info");
			return null;
		}
	} else {
		title = "";
		unit = "";
		event = "";
		stat = "";
		field = "";
	}
	if (mobileGridRowDisplay != '') {//包含英文引号的字符串会造成json解析错误
		if (mobileGridRowDisplay.indexOf("'") > -1 || mobileGridRowDisplay.indexOf('"') > -1) {
			$.simpleAlert("[" + 显示规则 + "]" + 不允许包含 + 单引号 + "'" + 或 + 双引号 + '"', "info");
			return null;
		}
	}
	var controlConfig = {};
	var gridControl = {};
	controlConfig.icon = icon;
	gridControl.isCollapse = isCollapse;
	gridControl.title = title;
	gridControl.unit = unit;
	gridControl.event = event;
	gridControl.stat = stat;
	gridControl.field = field;
	gridControl.isMultiColumn = isMultiColumn;
	gridControl.mobileGridRowDisplay = mobileGridRowDisplay;
	gridControl.mobileRenderClass = mobileRenderClass;
	controlConfig.gridControl = gridControl;
	return controlConfig;
}

function GenCode() {
	var controlConfig = getControlConfig();
	if (controlConfig == null) {
		return "";
	}
	return awsui.encode(controlConfig);
}