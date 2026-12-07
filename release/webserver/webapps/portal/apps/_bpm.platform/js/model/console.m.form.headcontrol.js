var selectheight;
var lang = "zh-CN";
var isReadOnlyAppAuth = false;
try {
	if (parent.isReadOnlyAppAuth) {
		isReadOnlyAppAuth = true;
		document.write('<script type="text/javascript" src="../apps/_bpm.platform/js/model/console.m.org.detail_readonly.js"><\/script>');
	}
} catch (e) {
}
$(document).ready(function () {
	if (isReadOnlyAppAuth) {
		$("#requiredRule").find("span").css({
			display: "inline-block",
			paddingLeft: "10px",
			paddingTop: '4px'
		});
		$("#calcRule").css({
			position: "relative",
			top: "13px"
		});
		$(".editvalidaterule").html("查看");
		$(".editvalidaterule").each(function () {
			if ($.trim($(this).prev().html()) == '') {
				$(this).remove();
			}
		});
		$('.commonConfig button').parent().attr('align', 'center');
		$("input[type=button]").remove();
		$(".editbtn").removeAttr('onclick');
		$(".descspan").css({
			right: "unset",
			left: "14px"
		})
	}
	if (AWS_LANGUAGE == "en") {
		lang = "en";
	} else if (AWS_LANGUAGE == "big5") {
		lang = "zh-TW";
	}
	if ($(window).height() > 0) {
		selectheight = ($(window).height() - 26) / 2 - 34;
	} else {
		selectheight = ($(parent).height() - 45 - 26) / 2 - 34;
	}
	bindTopItemEvent();
	initRuleControl();
	$("#isCollapse").on("ifChanged", function () {
		if ($("#isCollapse").prop("checked")) {
			$(".isCollapse").show();
		} else {
			$(".isCollapse").hide();
			$("#title").val("");
			$("#unit").val("");
			$("#event").val("");
			$("#stat").customSelect("");
			$("#field").customSelect("");
		}
	});
	initAt();
	//initData();
	$(".awsui-checkboxtr").check({
		label: "tr"
	}).on("ifClicked", function (e) {
		var obj = $(this);
		if (obj.prop("checked")) {
			setTimeout(function () {
				obj.check("option", "checked", true)
			}, 1);
		} else {
			setTimeout(function () {
				obj.check("option", "checked", false)
			}, 1);
		}
		openSetValidate(obj);
	});
	$(".editvalidaterule").on("click", function () {
		openSetValidate($(this));
	});
});

//初始化at公式
function initAt() {
	var contextData = {};
	contextData.data = [];
	contextData.appId = parent.appId;
	$('.awsui-at').each(function () {
		if (!$(this).next().hasClass("CodeMirror")) {
			var width = 120;
			var height = 26;
			var options = {
				lineWrapping: false,
				sid: $('#sid').val(),
				inDialog: true,
				contextData: contextData,
				targetWindow: (parent.boIds ? parent : parent.parent),
				id: $(this).attr("id"),
				defaultValue: $(this).val()
			}
			if ($(this).hasClass("calcEditor")) {
				var formuladata = [];
				var extdata = {}
				var currentBoIds = "";
				if (parent.boIds) {
					currentBoIds = parent.boIds;
					extdata.calcRuleData = parent.extdata;
				} else {
					currentBoIds = parent.parent.boIds;
					extdata.calcRuleData = parent.parent.extdata;
				}
				formuladata.push(extdata);
				formuladata = formuladata.concat(currentBoIds.split(","));
				contextData.data = formuladata;
				contextData.calcRuleType = true;
				contextData.showRelateModel = false;
				options.height = 40;
				$(this).awsFormula(options);
			} else {
				if (parent.boIds) {
					contextData.formDefId = parent.formDefId;
				} else {
					contextData.formDefId = parent.parent.formDefId;
				}
				if ($(this).attr("name") == "at_custom") {
					height = 42;
				} else {
				}
				options.width = parseInt($(this)[0].style.width) + 9;
				options.height = height
				$(this).awsFormula(options);
				if ($(this).attr("name") == "at_custom") {
					$(this).next().css("margin-top", "5px");
				}
				$(this).trigger("click");
			}
		}
	});
}

function initData() {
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
	if (mobileGridRowDisplay && mobileGridRowDisplay != '') {//包含英文引号的字符串会造成json解析错误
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

function openSetValidate(obj) {
	var waiturl = "../commons/wait.htm";
	var formId = parent.$("#formId").val();
	formId = formId != null ? formId : parent.formId;
	var subFormId = parent.$("#formItemDefId").val();
	subFormId = subFormId != null ? subFormId : parent.subReportId;
	var url = encodeURI('./w?sid=' + $("#sid").val() + '&cmd=CONSOLE_M_FORM_DESIGN_SETVALIDATE_OPEN&boDefId=' + $("#boDefId").val() + '&mapId=' + obj.attr("mapId")) + '&formDefId=' + formId + '&formItemDefId=' + subFormId;
	if (parent.subReportId) {
		parent.parent.disableAll();
	} else {
		parent.disableAll();
	}
	var buttons = [];
	if (!isReadOnlyAppAuth) {
		buttons.push({
			text: 确定,
			cls: "blue",
			handler: function () {
				var childwin = FrmDialog.win();
				var form = childwin.document.frmMain;
				if (!childwin.check()) {
					//obj.check("option", "checked", false);
					obj.prev().html("");
					return;
				}
				var typename = form.validateType.options[form.validateType.selectedIndex].text;
				awsui.ajax.request({
					url: './w',
					method: 'POST',
					dataType: 'json',
					data: {
						sid: $("#sid").val(),
						cmd: 'CONSOLE_M_FORM_DESIGN_SETVALIDATE_SAVE',
						boDefId: $("#boDefId").val(),
						formItemDefId: subFormId,
						formDefId: formId,
						mapId: form.mapId.value,
						validateType: form.validateType.value,
						validateTip: form.validateTip.value,
						validateRule: childwin.getRule(),
						validateErr: form.validateErr[0].checked ? 0 : 1
					},
					success: function (r, options) {
						var msg = r.msg;
						if (r.result != 'ok') {
							if (r.data.errIsCheck) {
								//obj.check("option", "checked", true);
								obj.prev().html(typename);
							} else {
								//obj.check("option", "checked", false);
								obj.prev().html("");
							}
							$.simpleAlert(保存失败, r.result, 2000);
							return false;
						} else {
							if (r.data.okIsCheck) {
								//obj.check("option", "checked", true);
								obj.prev().html(typename);
							} else {
								//obj.check("option", "checked", false);
								obj.prev().html("");
							}
							$.simpleAlert(保存成功, r.result, 2000);
							closeDialog();
						}
					}
				});
			}
		});
	}
	buttons.push({
		text: 关闭,
		handler: closeDialog
	});
	//disableAll();
	//		enableAll();
	var h = $(parent).height() - 100;
	if (h > 340) {
		h = 340;
	}
	openDialog(700, h, 数据有效性, url, buttons);
}

function openDialog(width, height, title, url, buttons) {
	FrmDialog.open({
		width: width,
		closable: false,
		height: height,
		title: title,
		url: url,
		buttons: buttons,
		data: {}
	});
}

function closeDialog() {
	if (parent.subReportId) {
		parent.parent.enableAll();
	} else {
		parent.enableAll();
	}
	FrmDialog.close();
}

function bindTopItemEvent() {
	$('.top-item').off('click').on('click', function () {// 导航click
		if ($(this).find('span.current').length != 0) {
			return false;
		}
		$('.top-item span.top-item-line.current').animate({
			width: 0,
			left: '50%'
		}, 400, function () {
			$(this).removeClass('current');
			$(this).siblings('span.top-item-word').removeClass('current');
		});
		$(this).find('span').addClass('current');
		$(this).find('span.top-item-line.current').animate({
			width: '100%',
			left: '0'
		}, 400);
		// 显示相应的div
		var indx = $(this).attr('indx');
		$('div.content-item[indx!="' + indx + '"]').hide();
		$('div.content-item[indx="' + indx + '"]').show();
		$('#awsui_tooltip .close').click();
		if (indx == "calcrule") {
			$("#calcRule .required").css("position", "static");
		}
		$('.awsui-at').each(function () {
			if (window[$(this).attr('id') + "_Codemirror"]) {
				window[$(this).attr('id') + "_Codemirror"].refresh();
			}
		});
	});
	$('div.top-item[indx=validaterule]').click();
}

/**
 * 初始化ruleControl页面
 */
function initRuleControl() {
	if (ruleControl != '' && ruleControl != null && ruleControl != undefined) {
		var ruleControlJson = ruleControl;
		var displayRules = ruleControlJson.displayRule;
		for (var i = 0; i < displayRules.length; i++) {//多组条件
			var $group = createConditionGroup("displayRule");
			var expressions = displayRules[i].expressions;
			for (var j = 0; j < expressions.length; j++) {
				$group.find(".addConditionBtn").after(createConditionItem("displayRule", expressions[j], j));
				entryBindingHoverEvent();
			}
			var resultItemHtml = "";
			var rules = displayRules[i].rules;
			for (var j = 0; j < rules.length; j++) {
				$group.find(".addResultBtn").after(createResultItem("displayRule", rules[j], j));
				if (rules[j].display == "refreshDW") {
					$group.find(".compareTypediv").hide();
					$group.find(".compareValuediv").hide();
					$group.find(".refreshdwtip").show();
				}
			}
			$("#displayRule .rulecondition").append($group);
		}
		if (displayRules.length == 0) {
			$(".no-displayrule").show();//没配置
		}
		var requiredRules = ruleControlJson.requiredRule;
		for (var i = 0; i < requiredRules.length; i++) {//多组条件
			var $group = createConditionGroup("requiredRule");
			var expressions = requiredRules[i].expressions;
			for (var j = 0; j < expressions.length; j++) {
				$group.find(".addConditionBtn").after(createConditionItem("requiredRule", expressions[j], i));
				entryBindingHoverEvent();
			}
			var resultItemHtml = "";
			var rules = requiredRules[i].rules;
			for (var j = 0; j < rules.length; j++) {
				$group.find(".addResultBtn").after(createResultItem("requiredRule", rules[j], j));
			}
			$("#requiredRule .rulecondition").append($group);
		}
		if (requiredRules.length == 0) {
			$(".no-requiredrule").show();//没配置
		}
		var modifyRules = ruleControlJson.modifyRule;
		for (var i = 0; i < modifyRules.length; i++) {//多组条件
			var $group = createConditionGroup("modifyRule");
			var expressions = modifyRules[i].expressions;
			for (var j = 0; j < expressions.length; j++) {
				$group.find(".addConditionBtn").after(createConditionItem("modifyRule", expressions[j], j));
				entryBindingHoverEvent();
			}
			var resultItemHtml = "";
			var rules = modifyRules[i].rules;
			for (var j = 0; j < rules.length; j++) {
				$group.find(".addResultBtn").after(createResultItem("modifyRule", rules[j], j));
			}
			$("#modifyRule .rulecondition").append($group);
		}
		if (modifyRules.length == 0) {
			$(".no-modifyrule").show();//没配置
		}
		var calcRules = ruleControlJson.calcRule;
		for (var i = 0; i < calcRules.length; i++) {//多组条件
			var $group = createConditionGroup("calcRule", calcRules[i]);
			$("#calcRule .rulecondition").append($group);
			$("[name=calctime]").check();
			$("[value=changecalc]").check("disable");
		}
		if (calcRules.length == 0) {
			$(".no-calcrule").show();//没配置
		}
		conditionGroupHoverEvent();
		if (isReadOnlyAppAuth) {
			$("select,input,.editbtn,textarea").addClass("disable").attr("disabled", "disabled");
			$(".del_condition_item,.addConditionBtn,.deletebtn,.addResultBtn,.del_result_item,.groupbtn").remove();
			$(".icheckbox_minimal-grey").addClass("disable");
			$(".editbtn").removeAttr("onclick");
		}
	} else {
		$(".no-displayrule").show();//没配置
		$(".no-requiredrule").show();//没配置
		$(".no-modifyrule").show();//没配置
		$(".no-calcrule").show();//没配置
	}
}

/**
 * 新增一组条件
 * @param ruleType
 */
function addConditionGroup(ruleType) {
	$(".no-" + ruleType.toLowerCase()).hide();
	var $group = createConditionGroup(ruleType);
	var maxIndx = 0;
	$("#" + ruleType + " .rulecondition").find(".awsui-at.ruleconditioninput").each(function () {
		var ind = $(this).attr("indx");
		if (ind && parseInt(ind) > maxIndx) {
			maxIndx = parseInt(ind);
		}
	});
	if (ruleType != "calcRule") {
		$group.find(".addConditionBtn").after(createConditionItem(ruleType, {}, maxIndx + 1));
		$group.find(".addResultBtn").after(createResultItem(ruleType));
		entryBindingHoverEvent();
	}
	$("#" + ruleType + " .rulecondition").prepend($group);
	conditionGroupHoverEvent();
	initUI();
}

//添加一组
function createConditionGroup(ruleType, initRule) {
	var sb = "";
	var $sb;
	if (ruleType == "calcRule") {
		var time = new Date();
		var id = "calcRule_" + time.getTime();
		var targetField;
		var formula = "";
		var changeField = "";
		var calctime = "";
		if (initRule) {
			targetField = initRule.targetField;
			formula = initRule.formula;
			changeField = initRule.changeField.join(",");
			if (initRule.calctime != undefined) {
				calctime = initRule.calctime.join(",");
			}
		}
		sb += "<div class = 'conditiongroup'>";
		sb += "<div style='margin:10px'>";
		sb += "<span class='required'></span><select class='ruleconditioninput' style='width:200px;'  name='resourceSet'  >";
		for (var i = 0; i < calcFields.length; i++) {
			var iconFontCode = calcFields[i].iconFontCode;
			if (!iconFontCode) {
				iconFontCode = "";
			}
			iconFontCode = iconFontCode.replace("&#", "icon&#-");
			if (targetField == calcFields[i].name) {
				sb += "<option iconFontCode='" + iconFontCode + "' columntype='" + calcFields[i].columnType + "' value='" + calcFields[i].name + "' selected type = '" + calcFields[i].type + "'>" + calcFields[i].title + "</option>";
			} else {
				sb += "<option iconFontCode='" + iconFontCode + "' columntype='" + calcFields[i].columnType + "' value='" + calcFields[i].name + "' type = '" + calcFields[i].type + "'>" + calcFields[i].title + "</option>";
			}
		}
		sb += "</select> <span style=\"margin:0 10px \">=</span>";
		// sb += "	<span class='editbtn awsui-iconfont' onclick = 'calcEditorEvent(this)' style=' cursor: pointer;margin-right:20px'  awsui-qtip=\"text:'" + 编辑公式 + "',position:'right'\" >&#58934;<!--<img src='../commons/img/edit.png'>--></span>";
		sb += " <input class=\"awsui-checkbox\" id=\"calctime_1\" name=\"calctime\" checked value=\"changecalc\" type=\"checkbox\">";
		sb += "	<label class=\"awsui-checkbox-label\" for=\"calctime_1\">" + 改变后自动计算 + "</label>";
		if (calctime.indexOf("afterloadcalc") > -1) {
			sb += "	<input class=\"awsui-checkbox\" id=\"calctime_2\" name=\"calctime\" checked value=\"afterloadcalc\" type=\"checkbox\">";
		} else {
			sb += "	<input class=\"awsui-checkbox\" id=\"calctime_2\" name=\"calctime\" value=\"afterloadcalc\" type=\"checkbox\">";
		}
		sb += "	<label class=\"awsui-checkbox-label\" for=\"calctime_2\">" + 值初始化时自动计算 + "</label>";
		sb += "	</div>";
		sb += "	<div style='margin:10px'>";
		sb += "	<span class='required'></span><textarea id='" + id + "' changeField='" + changeField + "' class='calcEditor awsui-at formulacontainer ruleconditioninput'  placeholder='" + 请点击编辑按钮添加公式 + "' readonly style='width:90%;height:50px;font-family:Consolas;'>" + formula + "</textarea>";
		sb += "	</div>";
		sb += "	<div class='groupbtn' style='display:inline-block;cursor:pointer;position:absolute;top:10px;right:10px;'>";
		sb += "	<span class='deletebtn awsui-iconfont' style='float: right; cursor: pointer; display: block;color:red;' onclick='deleteConditionGroup(this)'>&#58918;<!--<img src='../commons/img/delete1_16.png'>--></span>";
		sb += "	<span class='downbtn awsui-iconfont' style='float: right; cursor: pointer; display: none;color:#2196F3;padding-right:3px;' onclick='downGroup(this)'>&#xe707;<!--<img src='../apps/_bpm.platform/img/model/navdown.gif'>--></span>";
		sb += "	<span class='upbtn awsui-iconfont' style='float: right; cursor: pointer; display: none;color:#2196F3;padding-right:3px;' onclick='upGroup(this)'>&#xe70f;<!--<img src='../apps/_bpm.platform/img/model/navup.gif'>--></span>";
		sb += "	</div>";
		sb += "</div>";
		$sb = $(sb);
		$sb.find("select[name='resourceSet']").boMetadataSelect({"selectListHeight": selectheight, language: lang, showAfterIcon: true, allowClear: false});
	} else {
		sb += "<div class = 'conditiongroup'>";
		sb += "	<div class='conditionItems'>";
		sb += "	<span >" + 如果 + "：&nbsp&nbsp<span  class = 'addConditionBtn awsui-iconfont' style='cursor:pointer;/*position:absolute;*/top:26px;right:120px;color:#2196F3;font-size: 13px;'onclick=\"addConditionItem(this,\'" + ruleType + "\')\" >&#58915;添加<!--<img src='../commons/img/add1_16.png'>--></span></span>";
		//sb += "<span  class = 'addConditionBtn awsui-iconfont' style='cursor:pointer;position:absolute;top:26px;right:120px;color:#2196F3;'onclick=\"addConditionItem(this,\'" + ruleType + "\')\" >&#58915;<!--<img src='../commons/img/add1_16.png'>--></span>";
		sb += "</div>";
		sb += "<div class='conditionresults'>";
		sb += "<span>" + 那么 + "：&nbsp&nbsp<span class = 'addResultBtn awsui-iconfont' style='cursor:pointer;/*position:absolute;*/top:26px;right:120px;color:#2196F3;font-size: 13px;' onclick=\"addResultItem(this,\'" + ruleType + "\')\">&#58915;添加<!--<img src='../commons/img/add1_16.png'>--></span></span>";
		//sb += "<span class = 'addResultBtn awsui-iconfont' style='cursor:pointer;position:absolute;top:26px;right:120px;color:#2196F3;' onclick=\"addResultItem(this,\'" + ruleType + "\')\">&#58915;<!--<img src='../commons/img/add1_16.png'>--></span>";
		sb += "</div>";
		sb += "<div class='groupbtn' style='display:inline-block;cursor:pointer;position:absolute;top:10px;right:10px;'>";
		sb += "<span  class='deletebtn awsui-iconfont' style='float:right;cursor:pointer;display:none;color:red;' onclick='deleteConditionGroup(this)' >&#58918;<!--<img src='../commons/img/delete1_16.png'>--></span>";
		sb += "<span  class='downbtn awsui-iconfont'style='float:right;cursor:pointer;display:none;color:#2196F3;padding-right:3px;' onclick='downGroup(this)' >&#xe707;<!--<img src='../apps/_bpm.platform/img/model/navdown.gif'>--></span>";
		sb += "<span  class='upbtn awsui-iconfont' style='float:right;cursor:pointer;display:none;color:#2196F3;padding-right:3px;' onclick='upGroup(this)'>&#xe70f;<!--<img src='../apps/_bpm.platform/img/model/navup.gif'>--></span>";
		sb += "</div>";
		sb += "</div>";
		$sb = $(sb);
	}
	return $sb;
}

/**
 * 创建条件条目
 * @param ruleType
 * @param initData
 * @returns {string}
 */
function createConditionItem(ruleType, initData, indx) {
	var timestamp = new Date().getTime();
	var tmpId = indx + "_" + timestamp;
	var conditionItem = initConditionItemHtml(ruleType, initData);
	var resourceSet = conditionItem.resourceSet;
	var compareType = conditionItem.compareType;
	var compareValue = conditionItem.compareValue;
	var type = conditionItem.type;
	var customValue = conditionItem.customValue;
	var dateFmt = conditionItem.dateFmt;
	if (dateFmt != '') {
		dateFmt = 格式 + "：" + dateFmt;
	}
	var sb = "";
	sb += "<div  class=\"clearfloat conditionItem\">";
	sb += "	<div class='tddiv'  style='width:200px;' >";
	sb += "	<div  >";
	sb += "	<span class='required'></span>";
	sb += "	<select class='awsui-selects ruleconditioninput' style='width:200px;'  name='resourceSet'   onchange = 'getChangeValue(this)'>";
	sb += resourceSet;
	sb += "	</select>";
	if (type == "custom") {//自定义
		sb += "<textarea  name='at_custom' id='at_custom_" + tmpId + "' indx='" + indx + "' class='txt textarea awsui-at' placeholder='" + 请输入条件不能换行 + "' style='width: 547px; display: inline-block;'>" + customValue + "</textarea>";
		sb += "	</div>";
		sb += "	</div>";
		sb += "	<div class='tddiv compareTypediv'  style='width:100px;display:none' >";
		sb += compareType;
		sb += "	</div>";
		sb += "	<div class='tddiv compareValuediv required'  style='width:215px;display:none' >";
		//sb += "	<span class='required'></span>";
		sb += "	<input class='txt awsui-at codemirror_render' id='compareValue_" + tmpId + "' indx='" + (indx + 1) + "' style='width:200px;background-color:#ffffff' title='" + 如果判断空请输入空 + "'  name='compareValue' value='" + compareValue + "'/>";
		sb += "	</div>";
		sb += "<div class='tddiv refreshdwtip' style='display:none;height:27px;line-height:27px;'>改变时</div>";
		sb += "	<span class='del_condition_item awsui-iconfont' style='cursor:pointer;float:right;margin-top:4px;margin-right:140px;color:red;display:none;' onclick='deleteConditionItem(this)' >&#58918;<!--<img src='../commons/img/delete1_16.png'>--></span>";
		sb += "	</div>";
	} else {
		sb += "	</div>";
		sb += "	</div>";
		sb += "	<div class='tddiv compareTypediv'   >";
		sb += compareType;
		sb += "	</div>";
		sb += "	<div class='tddiv compareValuediv required'   >";
		//sb += "	<span class='required'></span>";
		sb += "	<input id='compareValue_" + tmpId + "' class='txt awsui-at ruleconditioninput codemirror_render' indx='" + indx + "' style='width:200px;background-color:#ffffff' title='" + 如果判断空请输入空 + "'  placeholder='" + dateFmt + "' name='compareValue' />";
		sb += "	</div>";
		sb += "<div class='tddiv refreshdwtip' style='display:none;height:27px;line-height:27px;'>改变时</div>";
		sb += "	<span class='del_condition_item awsui-iconfont'  style='cursor:pointer;float:right;margin-top:4px;margin-right:140px;color:red;display:none;' onclick='deleteConditionItem(this)' >&#58918;<!--<img src='../commons/img/delete1_16.png'>--></span>";
		sb += "	</div>";
	}
	var $sb = $(sb);
	$sb.find("select[name='resourceSet']").boMetadataSelect({"selectListHeight": selectheight, language: lang, showAfterIcon: true,allowClear: false});
	$sb.find("select[name='compareType']").select2({"minimumResultsForSearch": "Infinity", "selectListHeight": selectheight, language: lang});
	$sb.find("input[name='compareValue']").val(compareValue);
	return $sb;
}

/**
 * 创建结果条目
 * @param ruleType
 * @param initData
 * @returns {string}
 */
function createResultItem(ruleType, initData) {
	var resultItem = initResultItemHtml(ruleType, initData);
	var ruleOption = resultItem.ruleOption;
	var ruleDomOption = resultItem.ruleDomOption;
	var ruleValue = resultItem.ruleValue;
	var ruleValueOpt = resultItem.ruleValueOpt;
	var ruleLabelName = resultItem.ruleLabelName;
	var dwOption = resultItem.dwOption;
	var dwMap = resultItem.dwMap;
	var sb = "";
	if (ruleType == "displayRule") {
		sb += "<div  class=\"clearfloat resultitem\">";
		sb += "	<div class='tddiv'   >";
		sb += "	<div  >";
		sb += "	<span class='required'></span>";
		sb += "	<select class='awsui-selects ruleconditioninput' onchange='changeRuleTypeDisplay(this)' style='width:100px;'  name='ruleType'  >";
		sb += ruleOption;
		sb += "	</select>";
		sb += "	</div>";
		sb += "	</div>";
		sb += "	<div class='tddiv ruledomdiv'  style='' >";
		sb += "	<span class='required'></span>";
		sb += ruleDomOption
		sb += "	</select>";
		sb += "	</div>";
		sb += "	<div class='tddiv rulevaluediv'   >";
		sb += ruleValue;
		sb += "	</div>";
		sb += "	<div class='tddiv rulelabeldiv'   >";
		sb += ruleLabelName;
		sb += "	</div>";
		sb += "	<div class='tddiv dwlistdiv'   >";
		sb += dwOption;
		sb += dwMap;
		sb += "	</div>";
		sb += "	<span class='del_result_item awsui-iconfont'  style='cursor:pointer;float:right;margin-top:5px;margin-right:140px;color:red;display: none;' onclick='deleteResultItem(this)' >&#58918;<!--<img src='../commons/img/delete1_16.png'>--></span>";
		sb += "	</div>";
	} else if (ruleType == "requiredRule") {
		sb += "<div  class=\"clearfloat resultitem\">";
		sb += "	<div class='tddiv ruledomdiv'  style='' >";
		sb += "	<span class='required'></span>";
		sb += ruleDomOption
		sb += "	</select>";
		sb += "	</div>";
		sb += "	<div class='tddiv'   >";
		sb += "	<div  >";
		sb += "	<span class='required'></span>";
		sb += "	<select class='awsui-selects ruleconditioninput' style='width:100px;'  name='ruleType'  >";
		sb += ruleOption;
		sb += "	</select>";
		sb += "	</div>";
		sb += "	</div>";
		sb += "	<div class='tddiv rulevaluediv'   >";
		sb += ruleValue;
		sb += "	</div>";
		sb += "	<span class='del_result_item awsui-iconfont'  style='cursor:pointer;float:right;margin-top:5px;margin-right:140px;color:red;display: none;' onclick='deleteResultItem(this)' >&#58918;<!--<img src='../commons/img/delete1_16.png'>--></span>";
		sb += "	</div>";
	} else if (ruleType == "modifyRule") {
		sb += "<div  class=\"clearfloat resultitem\">";
		sb += "	<div class='tddiv ruledomdiv'  style='' >";
		sb += "	<span class='required'></span>";
		sb += ruleDomOption
		sb += "	</select>";
		sb += "	</div>";
		sb += "	<div class='tddiv'   >";
		sb += "	<div  >";
		sb += "	<span class='required'></span>";
		sb += "	<select class='awsui-selects ruleconditioninput' style='width:333px;'  name='ruleType'  >";
		sb += ruleOption;
		sb += "	</select>";
		sb += "	</div>";
		sb += "	</div>";
		sb += "	<div class='tddiv rulevaluediv'   >";
		sb += ruleValue;
		sb += "	</div>";
		sb += "	<span class='del_result_item awsui-iconfont' style='cursor:pointer;float:right;margin-top:5px;margin-right:140px;color:red;display: none;' onclick='deleteResultItem(this)' >&#58918;<!--<img src='../commons/img/delete1_16.png'>--></span>";
		sb += "	</div>";
	}
	var $sb = $(sb);
	$sb.find("select[name='ruleValue']").boMetadataSelect(ruleValueOpt);
	if ($sb.find("select[name='ruledom']").attr("fielddom")) {
		$sb.find("select[name='ruledom']").boMetadataSelect({"selectListHeight": selectheight, showAfterIcon: true, allowClear: false});
	} else {
		$sb.find("select[name='ruledom']").select2({"selectListHeight": selectheight});
	}
	$sb.find("select[name='ruleType']").select2({"minimumResultsForSearch": "Infinity"});
	if (ruleType == "requiredRule") {
		$sb.find("select[name='ruleType']").on("change", function () {
			changeRuleType($(this));
		});
	}
	if (ruleType == "displayRule") {
		if (initData) {
			if (initData.display == "label") {
				$sb.find(".rulelabeldiv").show();
				$sb.find(".dwlistdiv").hide();
			} else if (initData.display == "refreshDW") {
				$sb.find(".dwlistdiv").show();
				$sb.find(".rulelabeldiv").hide();
				$sb.find(".rulevaluediv").hide();
				$sb.find(".ruledomdiv").hide();
			} else {
				$sb.find(".rulelabeldiv").hide();
				$sb.find(".dwlistdiv").hide();
			}
		} else {
			$sb.find(".rulelabeldiv").hide();
			$sb.find(".dwlistdiv").hide();
		}
	}
	return $sb;
}

//初始化结果条目html
function initResultItemHtml(ruleType, initData) {
	initData = initData || {};
	var resultItem = {};
	var ruleOption = "";
	var ruleDomOption = "";
	var ruleValue = "";
	var rulePlaceholder = "";
	var ruleValueOpt = {
		width: 160,
		selectListHeight: selectheight,
		data: [],
		showAfterIcon: true,
		allowClear: false
	};
	var ruleLabelName = '';
	var dwOption = '';
	var dwMap = '';
	var hasDw = false;
	dwOption = "<span class='required'></span><select class='awsui-selects ruleconditioninput' name='dwlist'   style='width:120px;' ruleType = 'displayRule'>";
	$("#designer_ifr", parent.document).contents().find(".urlFrameContainer").each(function () {
		hasDw = true;
		if (initData.dwId == $(this).attr("id")) {
			dwOption += "<option selected value='" + $(this).attr("id") + "' dwId='" + $(this).attr("contentid") + "'>" + $(this).attr("name") + "</option>";
		} else {
			dwOption += "<option value='" + $(this).attr("id") + "' dwId='" + $(this).attr("contentid") + "'>" + $(this).attr("name") + "</option>";
		}
	});
	dwOption += "</select>";
	if (ruleType == "displayRule") {
		ruleOption = initData.display == "hide" ? "<option value='hide' selected>" + 隐藏 + "</option>" : "<option value='hide'>" + 隐藏 + "</option>";
		ruleOption += initData.display == "show" ? "<option value='show' selected>" + 显示 + "</option>" : "<option value='show'>" + 显示 + "</option>";
		ruleOption += initData.display == "label" ? "<option value='label' selected>" + 更改标题内容 + "</option>" : "<option value='label'>" + 更改标题内容 + "</option>";
		if (hasDw) {
			ruleOption += initData.display == "refreshDW" ? "<option value='refreshDW'  selected>" + 刷新DW窗口 + "</option>" : "<option value='refreshDW'  >" + 刷新DW窗口 + "</option>";
		} else {
			ruleOption += initData.display == "refreshDW" ? "<option value='refreshDW'  selected>" + 刷新DW窗口 + "</option>" : "<option value='refreshDW' disabled>" + 刷新DW窗口 + "</option>";
		}
		ruleDomOption = "<select class='awsui-selects ruleconditioninput' name='ruledom' onchange='getChangeResultDom(this)'  style='width:80px;' ruleType = '" + ruleType + "'>";
		if (initData.display == "label") {
			ruleDomOption += initData.dom == "field" ? "<option value='field' selected>" + 字段 + "</option>" : "<option value='field'>" + 字段 + "</option>";
			ruleDomOption += initData.dom == "divregion" ? "<option value='divregion' selected>DIV" + 区域 + "</option>" : "<option value='divregion'>DIV" + 区域 + "</option>";
		} else {
			ruleDomOption += initData.dom == "field" ? "<option value='field' selected>" + 字段 + "</option>" : "<option value='field'>" + 字段 + "</option>";
			ruleDomOption += initData.dom == "grid" ? "<option value='grid' selected>" + 子表 + "</option>" : "<option value='grid'>" + 子表 + "</option>";
			ruleDomOption += initData.dom == "divregion" ? "<option value='divregion' selected>DIV" + 区域 + "</option>" : "<option value='divregion'>DIV" + 区域 + "</option>";
		}
		ruleDomOption += "</select>";
		ruleValue = "<span class='required'></span>";
		if (initData.dom == "divregion") {
			ruleValue += "<input class='txt ruleconditioninput' style='width:150px;' placeholder='" + 区域 + "id'  name='ruleValue' value = '" + (initData.domId ? initData.domId : "") + "'/>";
		} else if (initData.dom == "grid") {
			ruleValue += "<select class='awsui-selects ruleconditioninput' name='ruleValue'  style='width:160px;' ></select>";
			for (var i = 0; i < grids.length; i++) {
				if (grids[i].boName == initData.domId) {
					ruleValueOpt.data.push({"id": grids[i].boName, "text": grids[i].title, "selected": "selected"});
				} else {
					ruleValueOpt.data.push({"id": grids[i].boName, "text": grids[i].title});
				}
			}
		} else {
			ruleValue += "<select class='awsui-selects ruleconditioninput' name='ruleValue'  style='width:160px;' ></select>";
			for (var i = 0; i < fields.length; i++) {
				var iconFontColor = fields[i].iconFontColor;
				if (!iconFontColor) {
					iconFontColor = "";
				}
				if (fields[i].name == initData.domId) {
					ruleValueOpt.data.push({"iconFontColor": iconFontColor, "iconFontCode": fields[i].iconFontCode, "columnType": fields[i].columnType, "id": fields[i].name, "text": fields[i].title, "selected": "selected"});
				} else {
					ruleValueOpt.data.push({"iconFontColor": iconFontColor, "iconFontCode": fields[i].iconFontCode, "columnType": fields[i].columnType, "id": fields[i].name, "text": fields[i].title});
				}
			}
		}
		ruleLabelName = "<input class='txt ruleconditioninput' style='width:135px;' placeholder='" + 标题内容 + "'  name='ruleLabelName' value = '" + (initData.labelName ? initData.labelName : "") + "'/>";
		dwMap = "<input class='txt ruleconditioninput' style='margin-left:20px;width:200px;display:none' placeholder='' readonly  name='dwmap' value = '" + (initData.dwMap ? initData.dwMap : "") + "'/><button style='margin-left:20px;' onclick='dwMapping(this)' type=\"button\" class=\"awsui-btn\">映射</button>";
	} else if (ruleType == "requiredRule") {
		ruleOption = initData.required == "required" ? "<option value='required' selected>" + 必填 + "</option>" : "<option value='required'>" + 必填 + "</option>";
		ruleOption += initData.required == "notRequired" ? "<option value='notRequired' selected>" + 非必填 + "</option>" : "<option value='notRequired'>" + 非必填 + "</option>";
		ruleDomOption = "<select fielddom='fielddom' class='awsui-selects ruleconditioninput' name='ruledom'  style='width:200px;' ruleType = '" + ruleType + "'>";
		ruleDomOption += "<option value=''>" + 请选择 + "...</option>";
		for (var i = 0; i < requiredFields.length; i++) {
			var iconFontCode = requiredFields[i].iconFontCode;
			if (!iconFontCode) {
				iconFontCode = "";
			}
			iconFontCode = iconFontCode.replace("&#", "icon&#-");
			if (requiredFields[i].name == initData.dom) {
				ruleDomOption += "<option iconFontCode='" + iconFontCode + "'  columntype='" + requiredFields[i].columnType + "'  domType = 'field' value='" + requiredFields[i].name + "' selected >" + requiredFields[i].title + "</option>";
			} else {
				ruleDomOption += "<option iconFontCode='" + iconFontCode + "' columntype='" + requiredFields[i].columnType + "' domType = 'field' value='" + requiredFields[i].name + "' >" + requiredFields[i].title + "</option>";
			}
		}
		for (var i = 0; i < grids.length; i++) {
			if (grids[i].boName == initData.dom) {
				ruleDomOption += "<option formItemModelId = '" + grids[i].formItemModelId + "' domType = 'grid' value='" + grids[i].boName + "' selected >" + grids[i].title + "</option>";
			} else {
				ruleDomOption += "<option formItemModelId = '" + grids[i].formItemModelId + "' domType = 'grid' value='" + grids[i].boName + "' >" + grids[i].title + "</option>";
			}
		}
		ruleDomOption += "</select>";
		ruleValue = "<input class='txt ruleconditioninput' style='width:200px;' placeholder='" + 必填业务提示 + "'  name='ruleValue' value = '" + (initData.tip ? initData.tip : "") + "'/>";
	} else if (ruleType == "modifyRule") {
		ruleOption += initData.modify == "readonly" ? "<option value='readonly' selected>" + 只读 + "</option>" : "<option value='readonly'>" + 只读 + "</option>";
		/*ruleOption += initData.modify == "disabled" ? "<option value='disabled' selected>" + 禁用 + "</option>" : "<option value='disabled'>" + 禁用 + "</option>";*/
		ruleDomOption = "<select fielddom='fielddom' class='awsui-selects ruleconditioninput' name='ruledom'  style='width:200px;' ruleType = '" + ruleType + "'>";
		ruleDomOption += "<option value=''>" + 请选择 + "...</option>";
		for (var i = 0; i < editFields.length; i++) {
			var iconFontCode = editFields[i].iconFontCode;
			if (!iconFontCode) {
				iconFontCode = "";
			}
			iconFontCode = iconFontCode.replace("&#", "icon&#-");
			if (editFields[i].name == initData.dom) {
				ruleDomOption += "<option iconFontCode='" + iconFontCode + "' columntype='" + editFields[i].columnType + "' value='" + editFields[i].name + "' selected >" + editFields[i].title + "</option>";
			} else {
				ruleDomOption += "<option iconFontCode='" + iconFontCode + "' columntype='" + editFields[i].columnType + "' value='" + editFields[i].name + "' >" + editFields[i].title + "</option>";
			}
		}
		ruleDomOption += "</select>";
	}
	resultItem.ruleOption = ruleOption;
	resultItem.ruleDomOption = ruleDomOption;
	resultItem.ruleValue = ruleValue;
	resultItem.ruleValueOpt = ruleValueOpt;
	resultItem.rulePlaceholder = rulePlaceholder;
	resultItem.ruleLabelName = ruleLabelName;
	resultItem.dwOption = dwOption;
	resultItem.dwMap = dwMap;
	return resultItem;
}

//初始化条件条目html
function initConditionItemHtml(ruleType, initData) {
	initData = initData || {};
	var conditionItem = {};
	var resourceSet = "<option value = ''>" + 请选择 + "..</option>";
	var compareType = "";
	var compareValue = "";
	var customValue = "";
	var dateFmt = "";
	for (var i = 0; i < dynamicFields.length; i++) {
		var iconFontCode = dynamicFields[i].iconFontCode;
		if (!iconFontCode) {
			iconFontCode = "";
		}
		iconFontCode = iconFontCode.replace("&#", "icon&#-");
		if (dynamicFields[i].name == initData.expression) {
			dateFmt = dynamicFields[i].dateFmt;
			resourceSet += "<option iconFontCode='" + iconFontCode + "' columntype='" + dynamicFields[i].columnType + "' value='" + dynamicFields[i].name + "' selected type = '" + dynamicFields[i].type + "' dateFmt='" + dynamicFields[i].dateFmt + "'>" + dynamicFields[i].title + "</option>";
		} else {
			resourceSet += "<option iconFontCode='" + iconFontCode + "' columntype='" + dynamicFields[i].columnType + "' value='" + dynamicFields[i].name + "' type = '" + dynamicFields[i].type + "' dateFmt='" + dynamicFields[i].dateFmt + "'>" + dynamicFields[i].title + "</option>";
		}
	}
	if (ruleType == "displayRule" || ruleType == "requiredRule" || ruleType == "modifyRule") {
		if (initData.type == "custom") {//自定义
			resourceSet += "<option value='-1' selected>" + 自定义条件 + "</option>";
			customValue = initData.expression;
		} else {
			resourceSet += "<option value='-1'>" + 自定义条件 + "</option>";
		}
		compareType = getSelectHtml(initData.fieldType, initData.juge);
		compareValue = initData.value ? initData.value : "";
	}
	conditionItem.resourceSet = resourceSet;
	conditionItem.compareType = compareType;
	conditionItem.compareValue = compareValue;
	conditionItem.type = initData.type;
	conditionItem.customValue = customValue;
	conditionItem.dateFmt = dateFmt;
	return conditionItem;
}

/**
 * 新增条件条目
 * @param obj
 * @param ruleType
 */
function addConditionItem(obj, ruleType) {
	var maxIndx = 0;
	$(obj).parents(".content-item").find(".awsui-at.ruleconditioninput").each(function () {
		var ind = $(this).attr("indx");
		if (ind && parseInt(ind) > maxIndx) {
			maxIndx = parseInt(ind);
		}
	});
	var sb = createConditionItem(ruleType, {}, maxIndx + 1);
	$(obj).after(sb);
	$(obj).parents(".conditiongroup").find("select[name='ruleType']").each(function () {
		if ($(this).val() == "refreshDW") {
			$(obj).parents(".conditiongroup").find(".compareTypediv").hide();
			$(obj).parents(".conditiongroup").find(".compareValuediv").hide();
			$(obj).parents(".conditiongroup").find(".refreshdwtip").show();
		}
	});
	initUI();
	entryBindingHoverEvent();
}

/**
 * 新增结果条目
 * @param obj
 * @param ruleType
 */
function addResultItem(obj, ruleType) {
	var sb = createResultItem(ruleType);
	$(obj).after(sb);
	initUI();
	entryBindingHoverEvent();
}

/**
 * 删除条件条目
 * @param obj
 */

function deleteConditionItem(obj) {
	$(obj).parent().remove();
}

/**
 * 删除结果条目
 * @param obj
 */
function deleteResultItem(obj) {
	$(obj).parent().remove();
}

/**
 * 删除组
 * @param obj
 */
function deleteConditionGroup(obj) {
	var ruleType = $(obj).parent().parent().parent().parent().attr("id");
	if ($(obj).parent().parent().hasClass("conditiongroup")) {
		$(obj).parent().parent().remove();
	}
	if ($("#" + ruleType + " .rulecondition").find(".conditiongroup").length == 0) {
		$(".no-" + ruleType.toLowerCase()).show();
	}
}

/**
 * 给组绑定hover事件，增加移动
 */
function conditionGroupHoverEvent() {
	$(".conditiongroup").hover(function () {
		//计算当前group的排序
		$(this).find(".groupbtn").children("span").show();
		var groups = $(this).parent().children(".conditiongroup");
		if (this == groups[0]) {//第一个
			$(this).find(".groupbtn").children(".upbtn").hide();
		}
		if (this == groups[groups.length - 1]) {//最后一个
			$(this).find(".groupbtn").children(".downbtn").hide();
		}
	}, function () {
		$(this).find(".groupbtn").children("span").hide();
	});
	entryBindingHoverEvent();
}

/**
 * 给添加的条目项添加hover事件
 */
function entryBindingHoverEvent() {
	//给条件条目绑定hover事件
	$(".conditionItem").hover(function () {
		$(this).find(".del_condition_item").css("display","");
	},function () {
		$(this).find(".del_condition_item").css("display","none");
	});
	//给结果条目绑定hover事件
	$(".resultitem").hover(function () {
		$(this).find(".del_result_item").css("display","");
	},function () {
		$(this).find(".del_result_item").css("display","none");
	});
}

function changeRuleType(obj) {
	if (obj.val() == "required") {
		obj.parents(".resultitem").find("input[name=ruleValue]").removeAttr("disabled");
	} else {
		obj.parents(".resultitem").find("input[name=ruleValue]").val("");
		obj.parents(".resultitem").find("input[name=ruleValue]").attr("disabled", "disabled");
	}
}

//动态改变compareType事件
function getChangeValue(obj) {
	var val = obj.value;
	if (val == "") {
		return;
	}
	var type = $(obj).find("option:selected").attr("type");
	var at_custom = $(obj).siblings("[name=at_custom]");
	$(obj).parents(".conditionItem").children(".compareTypediv").empty();
	var compareTypeHtml = getSelectHtml(type);
	$(obj).parents(".conditionItem").children(".compareTypediv").html(compareTypeHtml);
	$(obj).parents(".conditionItem").children(".compareTypediv").find("select[name='compareType']").select2({"minimumResultsForSearch": "Infinity", "selectListHeight": selectheight});
	if (val == -1) {
		var maxIndx = 0;
		$(obj).parents(".content-item").find(".awsui-at.ruleconditioninput").each(function () {
			var ind = $(this).attr("indx");
			if (ind && parseInt(ind) > maxIndx) {
				maxIndx = parseInt(ind);
			}
		});
		var tmptime = new Date();
		maxIndx = maxIndx + 1;
		var input = $("<textarea  name='at_custom' id='at_custom_" + (maxIndx + "_" + tmptime.getTime()) + "' indx='" + (maxIndx + 1) + "' class='txt textarea awsui-at ruleconditioninput' placeholder='" + 请输入条件不能换行 + "' style='width: 547px; display: inline-block;'></textarea>");
		if (at_custom.length == 0) {
			$(obj).next().after(input);
			var contextData = {};
			if (parent.boIds) {
				contextData.formDefId = parent.formDefId;
			} else {
				contextData.formDefId = parent.parent.formDefId;
			}
			contextData.data = [];
			contextData.appId = parent.appId;
			var options = {
				width: parseInt(input[0].style.width) + 9,
				height: 42,
				lineWrapping: false,
				sid: $('#sid').val(),
				inDialog: true,
				contextData: contextData,
				targetWindow: parent,
				id: input.attr("id"),
				defaultValue: ""
			}
			input.awsFormula(options);
			input.next().css("margin-bottom", "5px");
		} else {
			at_custom.next().show();
		}
		hiddenCom(obj);
	} else {
		if (at_custom.length > 0) {
			at_custom.hide();
			at_custom.next().hide();
		}
		showCom(obj);
	}
	if (type == "date") {
		var dateFmt = "" + $(obj).find("option:selected").attr("dateFmt");
		if (dateFmt != '') {
			dateFmt = 格式 + "：" + dateFmt;
			$(obj).parents(".conditionItem").children(".compareValuediv").find(".ruleconditioninput").attr("placeholder", dateFmt);
		}
	} else {
		$(obj).parents(".conditionItem").children(".compareValuediv").find(".ruleconditioninput").removeAttr("placeholder");
	}
	$(obj).parents(".conditiongroup").find("select[name='ruleType']").each(function () {
		if ($(this).val() == "refreshDW") {
			$(obj).parents(".conditiongroup").find(".compareTypediv").hide();
			$(obj).parents(".conditiongroup").find(".compareValuediv").hide();
			$(obj).parents(".conditiongroup").find(".refreshdwtip").show();
		}
	});
}

var dwConditionFields = [];

function dwMapping(obj) {
	$("#dialog-mapping .mapping_list").html("");
	var dwViewId = $(obj).parent().find("select[name='dwlist']").val();
	var dwId = $(obj).parent().find("select[name='dwlist'] option:selected").attr("dwId");
	if (dwViewId == undefined || dwViewId == '') {
		return;
	}
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		dataType: 'json',
		async: false,
		data: {
			sid: $("#sid").val(),
			cmd: 'CONSOLE_M_FORM_DESIGN_DW_CONDITIONFIELD',
			dwId: dwId,
			dwViewId: dwViewId
		},
		success: function (r) {
			dwConditionFields = r.data.dwConditionFields;
		}
	});
	var initMappings = $(obj).parent().find("input[name='dwmap']").val();
	initMappingItem(initMappings);
	$("#dialog-mapping").dialog({
		height: 300,
		width: 570,
		buttons: [
			{
				text: '确定', cls: "blue", handler: function () {
					var mappings = [];
					$("#dialog-mapping .mapping_list").find(".mappingItem").each(function () {
						var mapping = {};
						mapping.formField = $(this).find(".formChangeField").val();
						mapping.tp = "str";
						mapping.cp = $(this).find(".conditioncompare").val();
						mapping.fd = $(this).find(".conditionField").val();
						mappings.push(mapping);
					});
					if (mappings.length > 0) {
						$(obj).parent().find("input[name='dwmap']").val(awsui.encode(mappings));
					} else {
						$(obj).parent().find("input[name='dwmap']").val("");
					}
					$("#dialog-mapping").dialog("close");
				}
			},
			{
				text: '取消', handler: function () {
					$("#dialog-mapping").dialog("close");
				}
			}
		]
	});
}

function deleteMappingItem(obj) {
	if ($(obj).parents(".mapping_list").find(".mappingItem").length > 1) {
		$(".conditiontitle").show();
		$("#dialog-mapping .nomapping").hide();
	} else {
		$(".conditiontitle").hide();
		$("#dialog-mapping .nomapping").show();
	}
	$(obj).parent().remove();
}

function initMappingItem(initMappings) {
	if (initMappings != "") {
		var initMappingsJ = awsui.decode(initMappings);
		if (initMappingsJ.length == 0) {
			$("#dialog-mapping .nomapping").show();
			$(".conditiontitle").hide();
		} else {
			$("#dialog-mapping .nomapping").hide();
			$(".conditiontitle").show();
		}
		for (var i = 0; i < initMappingsJ.length; i++) {
			addMappingItem(initMappingsJ[i]);
		}
	} else {
		$("#dialog-mapping .nomapping").show();
		$(".conditiontitle").hide();
	}
}

function addMappingItem(initData) {
	$(".conditiontitle").show();
	$("#dialog-mapping .nomapping").hide();
	var resourceSet = "<div class=\"tddiv formChangeFielddiv\">";
	resourceSet += "<select class='formChangeField'>";
	for (var i = 0; i < dynamicFields.length; i++) {
		if (initData && dynamicFields[i].name == initData.formField) {
			dateFmt = dynamicFields[i].dateFmt;
			resourceSet += "<option columntype='" + dynamicFields[i].columnType + "' value='" + dynamicFields[i].name + "' selected type = '" + dynamicFields[i].type + "' dateFmt='" + dynamicFields[i].dateFmt + "'>" + dynamicFields[i].title + "</option>";
		} else {
			resourceSet += "<option columntype='" + dynamicFields[i].columnType + "' value='" + dynamicFields[i].name + "' type = '" + dynamicFields[i].type + "' dateFmt='" + dynamicFields[i].dateFmt + "'>" + dynamicFields[i].title + "</option>";
		}
	}
	resourceSet += "</select></div>";
	var dwCondition = "<div class=\"tddiv conditionFielddiv\">";
	dwCondition += "<select class='conditionField' style='margin-left:5px;'>";
	for (var i = 0; i < dwConditionFields.length; i++) {
		if (initData && dwConditionFields[i].name == initData.fd) {
			dwCondition += "<option value='" + dwConditionFields[i].name + "' selected >" + dwConditionFields[i].title + "</option>";
		} else {
			dwCondition += "<option value='" + dwConditionFields[i].name + "' >" + dwConditionFields[i].title + "</option>";
		}
	}
	dwCondition += "</select></div>";
	var cp = "<div class=\"tddiv conditioncomparediv\">";
	cp += "<select class='conditioncompare' style='margin-left:5px;'>";
	cp += (initData && initData.cp == '=') ? "<option selected value='='>等于</option>" : "<option value='='>等于</option>";
	cp += (initData && initData.cp == '!=') ? "<option selected value='!='>不等于</option>" : "<option value='!='>不等于</option>";
	cp += (initData && initData.cp == '<') ? "<option selected value='<'>小于</option>" : "<option value='<'>小于</option>";
	cp += (initData && initData.cp == '>') ? "<option selected value='>'>大于</option>" : "<option value='>'>大于</option>";
	cp += (initData && initData.cp == '<=') ? "<option selected value='<='>小于等于</option>" : "<option value='<='>小于等于</option>";
	cp += (initData && initData.cp == '>=') ? "<option selected value='>='>大于等于</option>" : "<option value='>='>大于等于</option>";
	cp += (initData && initData.cp == 'like') ? "<option  selected value='like'>包含</option>" : "<option value='like'>包含</option>";
	cp += (initData && initData.cp == 'not like') ? "<option selected value='not like'>不包含</option>" : "<option value='not like'>不包含</option>";
	cp += "</select></div>";
	var mappingItem = "<div class=\"clearfloat mappingItem\" style=\"margin:5px 5px\">" +
		resourceSet +
		dwCondition +
		cp +
		"<span style=\"cursor:pointer;float:right;margin-top:4px;margin-right:10px;\" onclick=\"deleteMappingItem(this)\"><img src=\"../commons/img/delete1_16.png\"></span></div>";
	$(".mapping_list").append(mappingItem);
	$(".mapping_list").find(".formChangeField").select2();
	$(".mapping_list").find(".conditioncompare").select2();
	$(".mapping_list").find(".conditionField").select2();
}
//动态改变RuleType事件
function changeRuleTypeDisplay(obj) {
	var val = obj.value;
	if (val == "") {
		return;
	}
	if (val == 'label') {
		$(obj).parents(".conditiongroup").find(".compareTypediv").show();
		$(obj).parents(".conditiongroup").find(".compareValuediv").show();
		$(obj).parents(".conditiongroup").find(".refreshdwtip").hide();
		$(obj).parents(".resultitem").children(".rulelabeldiv").show();
		$(obj).parents(".resultitem").children(".ruledomdiv").show();
		$(obj).parents(".resultitem").children(".rulevaluediv").show();
		var ruleDomOption = "<span class='required'></span><select class='awsui-selects ruleconditioninput' name='ruledom' onchange='getChangeResultDom(this)'  style='width:80px;' ruleType = 'displayRule'>";
		$(obj).parents(".resultitem").children(".rulelabeldiv").show();
		ruleDomOption += "<option value='field'>" + 字段 + "</option>";
		ruleDomOption += "<option value='divregion'>DIV" + 区域 + "</option>";
		ruleDomOption += "</select>";
		$(obj).parents(".resultitem").children(".dwlistdiv").hide();
		$(obj).parents(".resultitem").children(".ruledomdiv").html(ruleDomOption);
		$(obj).parents(".resultitem").find("select[name='ruledom']").select2({"selectListHeight": selectheight});
		$(obj).parents(".resultitem").find("select[name='ruledom']").trigger("change");
	} else if (val == 'refreshDW') {
		var dwOption = "<span class='required'></span><select class='awsui-selects ruleconditioninput' name='dwlist'   style='width:120px;' ruleType = 'displayRule'>";
		$("#designer_ifr", parent.document).contents().find(".urlFrameContainer").each(function () {
			dwOption += "<option value='" + $(this).attr("id") + "' dwId='" + $(this).attr("contentid") + "'>" + $(this).attr("name") + "</option>";
		});
		dwOption += "</select>";
		var dwMap = "<input class='txt ruleconditioninput' style='margin-left:20px;width:200px;display:none' placeholder='' readonly  name='dwmap'/><button style='margin-left:20px;' onclick='dwMapping(this)' type=\"button\" class=\"awsui-btn\">映射</button>";
		$(obj).parents(".resultitem").children(".dwlistdiv").html(dwOption + dwMap);
		$(obj).parents(".resultitem").find("select[name='dwlist']").select2({"selectListHeight": selectheight});
		$(obj).parents(".resultitem").find("select[name='dwlist']").trigger("change");
		$(obj).parents(".resultitem").children(".rulelabeldiv").hide();
		$(obj).parents(".resultitem").children(".ruledomdiv").hide();
		$(obj).parents(".resultitem").children(".rulevaluediv").hide();
		$(obj).parents(".resultitem").children(".dwlistdiv").show();
		$(obj).parents(".conditiongroup").find(".compareTypediv").hide();
		$(obj).parents(".conditiongroup").find(".compareValuediv").hide();
		$(obj).parents(".conditiongroup").find(".refreshdwtip").show();
	} else {
		$(obj).parents(".resultitem").children(".ruledomdiv").show();
		$(obj).parents(".resultitem").children(".rulevaluediv").show();
		$(obj).parents(".conditiongroup").find(".compareTypediv").show();
		$(obj).parents(".conditiongroup").find(".compareValuediv").show();
		$(obj).parents(".conditiongroup").find(".refreshdwtip").hide();
		var ruleDomOption = "<span class='required'></span><select class='awsui-selects ruleconditioninput' name='ruledom' onchange='getChangeResultDom(this)'  style='width:80px;' ruleType = 'displayRule'>";
		ruleDomOption += "<option value='field'>" + 字段 + "</option>";
		ruleDomOption += "<option value='grid'>" + 子表 + "</option>";
		ruleDomOption += "<option value='divregion'>DIV" + 区域 + "</option>";
		$(obj).parents(".resultitem").children(".rulelabeldiv").hide();
		$(obj).parents(".resultitem").children(".dwlistdiv").hide();
		ruleDomOption += "</select>";
		$(obj).parents(".resultitem").children(".ruledomdiv").html(ruleDomOption);
		$(obj).parents(".resultitem").find("select[name='ruledom']").select2({"selectListHeight": selectheight});
		$(obj).parents(".resultitem").find("select[name='ruledom']").trigger("change");
	}
}
//动态生成domid ui事件
function getChangeResultDom(obj) {
	var val = obj.value;
	if (val == "") {
		return;
	}
	var ruleValueHtml = "<span class='required'></span>";
	if (val == "field") {
		ruleValueHtml += "<select class='awsui-selects ruleconditioninput' name='ruleValue'  style='width:160px;' >";
		ruleValueHtml += "<option value=''>" + 请选择 + "...</option>";
		for (var i = 0; i < fields.length; i++) {
			var iconFontCode = fields[i].iconFontCode;
			if (!iconFontCode) {
				iconFontCode = "";
			}
			iconFontCode = iconFontCode.replace("&#", "icon&#-");
			ruleValueHtml += "<option iconFontCode='" + iconFontCode + "' columntype='" + fields[i].columnType + "'  value='" + fields[i].name + "' >" + fields[i].title + "</option>";
		}
		ruleValueHtml += "</select>";
	} else if (val == "grid") {
		ruleValueHtml += "<select class='awsui-selects ruleconditioninput' name='ruleValue'  style='width:160px;' >";
		ruleValueHtml += "<option value=''>" + 请选择 + "...</option>";
		for (var i = 0; i < grids.length; i++) {
			ruleValueHtml += "<option value='" + grids[i].boName + "' >" + grids[i].title + "</option>";
		}
	} else {
		ruleValueHtml += "<input class='txt ruleconditioninput' style='width:150px;' placeholder='" + 区域 + "id'  name='ruleValue' value = ''/>";
	}
	$(obj).parents(".resultitem").children(".rulevaluediv").html(ruleValueHtml);
	if (val == "field") {
		$(obj).parents(".resultitem").children(".rulevaluediv").find("select[name=ruleValue]").boMetadataSelect({"selectListHeight": selectheight, showAfterIcon: true,allowClear: false});
	} else {
		$(obj).parents(".resultitem").children(".rulevaluediv").find("select[name=ruleValue]").select2({"selectListHeight": selectheight});
	}
}

//上移事件
function upGroup(obj) {
	var current = $(obj).parent().parent();
	var before = current.prev();
	before.before(current);
	$(obj).hide();
}

//下移事件
function downGroup(obj) {
	var current = $(obj).parent().parent();
	var after = current.next();
	after.after(current);
	$(obj).hide();
}

function getSelectHtml(type, initValue) {
	var sb = "";
	sb += "<span class='required'></span><select class='awsui-selects ruleconditioninput' name='compareType'  style='width:100px;'>";
	if (type == "number" || type == "string" || type == "date") {
		sb += initValue == '=' ? "<option value='=' selected>" + 等于 + "</option>" : "<option value='='>" + 等于 + "</option>";
	}
	if (type == "number" || type == "date") {
		sb += initValue == '>' ? "<option value='>' selected>" + 大于 + "</option>" : "<option value='>'>" + 大于 + "</option>";
		sb += initValue == '<' ? "<option value='<' selected>" + 小于 + "</option>" : "<option value='<'>" + 小于 + "</option>";
		sb += initValue == '>=' ? "<option value='>=' selected>" + 大于等于 + "</option>" : "<option value='>='>" + 大于等于 + "</option>";
		sb += initValue == '<=' ? "<option value='<=' selected>" + 小于等于 + "</option>" : "<option value='<='>" + 小于等于 + "</option>";
	}
	if (type == "number" || type == "string" || type == "date") {
		sb += initValue == '!=' ? "<option value='!=' selected>" + 不等于 + "</option>" : "<option value='!='>" + 不等于 + "</option>";
	}
	if (type == "string") {
		sb += initValue == 'like' ? "<option value='like' selected>" + 包含 + "</option>" : "<option value='like'>" + 包含 + "</option>";
		sb += initValue == 'notlike' ? "<option value='notlike' selected>" + 不包含 + "</option>" : "<option value='notlike'>" + 不包含 + "</option>";
	}
	sb += "</select>";
	return sb;
}

//显示判断和值
function showCom(obj) {
	$(obj).parents(".conditionItem").children(".compareTypediv").show();
	$(obj).parents(".conditionItem").children(".compareValuediv").show();
	var atobj = $(obj).parents(".conditionItem").children(".compareValuediv").find(".awsui-at");
	if (window[atobj.attr("id") + "_Codemirror"]) {
		window[atobj.attr("id") + "_Codemirror"].refresh();
	}
}

//隐藏 判断和值
function hiddenCom(obj) {
	$(obj).parents(".conditionItem").children(".compareTypediv").hide();
	$(obj).parents(".conditionItem").children(".compareValuediv").hide();
}

function initUI() {
	initAt();
	// $('.awsui-at').atFormula({
	// 	sid: $("#sid").val()
	// });
	$("[name=calctime]").check();
	$("[value=changecalc]").check("disable");
	$("#calcRule .required").css("position", "static");
}

/**
 * 创建ruleControl的JSON串
 */
var createRuleControl = function () {
	var rule = {};
	var displayRules = [];
	$("#displayRule .conditiongroup").each(function (e) {
		var displayRule = {};
		var expressions = [];
		var fields = [];//条件中的field字段，方便执行时过滤
		$(this).find(".conditionItem").each(function (e) {
			var expression = {};
			if ($(this).find("[name=resourceSet]").val() == -1) {//自定义
				expression.type = "custom";
				expression.expression = $(this).find("[name=at_custom]").val();
				expression.juge = "=";
				expression.value = "TRUE";
				expression.fieldType = "string";
			} else {
				expression.type = "field";
				expression.expression = $(this).find("[name=resourceSet]").val();
				expression.juge = $(this).find("[name=compareType]").val();
				expression.value = window[$(this).find("[name=compareValue]").attr("id") + "_Codemirror"].getValue();
				expression.fieldType = $(this).find("[name=resourceSet] option:selected").attr("type");
				fields.push($(this).find("[name=resourceSet]").val());
			}
			expressions.push(expression);
		});
		var rules = [];
		$(this).find(".resultitem").each(function (e) {
			var rule = {};
			rule.display = $(this).find("[name=ruleType]").val();
			rule.dom = $(this).find("[name=ruledom]").val();
			rule.domId = $(this).find("[name=ruleValue]").val();
			rule.labelName = $(this).find("[name=ruleLabelName]").val();
			rule.dwId = $(this).find("[name=dwlist]").val();
			rule.dwMap = $(this).find("[name=dwmap]").val();
			rules.push(rule);
		});
		displayRule.expressions = expressions;
		displayRule.rules = rules;
		displayRule.fields = fields;
		displayRules.push(displayRule);
	});
	rule.displayRule = displayRules;
	var requiredRules = [];
	$("#requiredRule .conditiongroup").each(function (e) {
		var requiredRule = {};
		var expressions = [];
		var fields = [];//条件中的field字段，方便执行时过滤
		$(this).find(".conditionItem").each(function (e) {
			var expression = {};
			if ($(this).find("[name=resourceSet]").val() == -1) {//自定义
				expression.type = "custom";
				expression.expression = $(this).find("[name=at_custom]").val();
				expression.juge = "=";
				expression.value = "TRUE";
				expression.fieldType = "string";
			} else {
				expression.type = "field";
				expression.expression = $(this).find("[name=resourceSet]").val();
				expression.juge = $(this).find("[name=compareType]").val();
				expression.value = window[$(this).find("[name=compareValue]").attr("id") + "_Codemirror"].getValue();
				expression.fieldType = $(this).find("[name=resourceSet] option:selected").attr("type");
				fields.push($(this).find("[name=resourceSet]").val());
			}
			expressions.push(expression);
		});
		var rules = [];
		var ruleGrids = [];//必填结果中的子表，方便执行时过滤
		$(this).find(".resultitem").each(function (e) {
			var rule = {};
			rule.required = $(this).find("[name=ruleType]").val();
			rule.dom = $(this).find("[name=ruledom]").val();
			rule.domType = $(this).find("[name=ruledom] option:selected").attr("domType");
			rule.formItemModelId = $(this).find("[name=ruledom] option:selected").attr("formItemModelId") ? $(this).find("[name=ruledom] option:selected").attr("formItemModelId") : "";
			rule.tip = $(this).find("[name=ruleValue]").val();
			if (rule.domType == "grid") {
				ruleGrids.push($(this).find("[name=ruledom]").val());
			}
			rules.push(rule);
		});
		requiredRule.expressions = expressions;
		requiredRule.rules = rules;
		requiredRule.fields = fields;
		requiredRule.ruleGrids = ruleGrids;
		requiredRules.push(requiredRule);
	});
	rule.requiredRule = requiredRules;
	var modifyRules = [];
	$("#modifyRule .conditiongroup").each(function (e) {
		var modifyRule = {};
		var expressions = [];
		var fields = [];//条件中的field字段，方便执行时过滤
		var ruleFields = [];
		$(this).find(".conditionItem").each(function (e) {
			var expression = {};
			if ($(this).find("[name=resourceSet]").val() == -1) {//自定义
				expression.type = "custom";
				expression.expression = $(this).find("[name=at_custom]").val();
				expression.juge = "=";
				expression.value = "TRUE";
				expression.fieldType = "string";
			} else {
				expression.type = "field";
				expression.expression = $(this).find("[name=resourceSet]").val();
				expression.juge = $(this).find("[name=compareType]").val();
				expression.value = window[$(this).find("[name=compareValue]").attr("id") + "_Codemirror"].getValue();
				expression.fieldType = $(this).find("[name=resourceSet] option:selected").attr("type");
				fields.push($(this).find("[name=resourceSet]").val());
			}
			expressions.push(expression);
		});
		var rules = [];
		$(this).find(".resultitem").each(function (e) {
			var rule = {};
			rule.modify = $(this).find("[name=ruleType]").val();
			rule.dom = $(this).find("[name=ruledom]").val();
			rule.domId = $(this).find("[name=ruleValue]").val();
			rules.push(rule);
			ruleFields.push($(this).find("[name=ruledom]").val())
		});
		modifyRule.expressions = expressions;
		modifyRule.rules = rules;
		modifyRule.fields = fields;
		modifyRule.ruleFields = ruleFields;
		modifyRules.push(modifyRule);
	});
	rule.modifyRule = modifyRules;
	var calcRules = [];
	$("#calcRule .conditiongroup").each(function (e) {
		var calcRule = {};
		var targetField = $(this).find("[name=resourceSet]").val();
		var formula = $(this).find(".formulacontainer").val();
		var changeField = getCalcChangeField(formula);//$(this).find(".formulacontainer").attr("changeField");
		var calctime = [];
		$(this).find("[name=calctime]:checked").each(function () {
			calctime.push($(this).val());
		});
		calcRule.targetField = targetField;
		calcRule.formula = formula;
		calcRule.changeField = changeField.split(",");
		calcRule.calctime = calctime;
		calcRules.push(calcRule);
	});
	rule.calcRule = calcRules;
	return rule;
}
function sort(array) {
	for (var j = 0; j < array.length - 1; j++) {
		//两两比较，如果前一个比后一个大，则交换位置。
		for (var i = 0; i < array.length - 1 - j; i++) {
			if (array[i].length < array[i + 1].length) {
				var temp = array[i];
				array[i] = array[i + 1];
				array[i + 1] = temp;
			}
		}
	}
}
function getCalcChangeField(formula) {
	var sortFieldDataTmp = [];
	if (parent.sortFieldData) {
		sortFieldDataTmp = parent.sortFieldData;
	} else if (parent.parent.sortFieldData) {
		sortFieldDataTmp = parent.parent.sortFieldData;
	}
	sort(sortFieldDataTmp);
	var fieldData = sortFieldDataTmp;
	var formulaTemp = formula;
	var changeField = "";
	var countflag = false;
	if (formulaTemp.indexOf("COUNT(") == 0) {
		countflag = true;
	}
	for (var i = 0; i < fieldData.length; i++) {
		if ((countflag && formulaTemp.indexOf(fieldData[i] + ")") > -1) || (!countflag && fieldData[i].indexOf(".") > -1 && formulaTemp.indexOf(fieldData[i]) > -1)) {
			changeField += fieldData[i] + ",";
			var reg = "/" + fieldData[i] + "/g";
			formulaTemp = formulaTemp.replace(eval(reg), '');
		}
	}
	if (changeField.length > 0) {
		changeField = changeField.substring(0, changeField.length - 1);
	}
	return changeField;
}

//保存前校验
function validateRule() {
	var flag = true;
	$(".ruleconditioninput").each(function () {
		var isRequired = false;
		if ($(this).prev().length > 0) {
			if ($(this).prev().hasClass("required")) {
				isRequired = true;
			}
		}
		if ($(this).attr("name") == "at_custom" && $(this).css("display") != "none") {
			isRequired = true;
		}
		if ($(this).parents().hasClass("required")) {
			isRequired = true;
		}
		if (isRequired) {
			//是否显示
			if ($(this).parent().css("display") != "none") {
				var currentVal = $(this).val();
				if ($(this).hasClass('codemirror_render')) {
					currentVal = window[$(this).attr("id") + "_Codemirror"].getValue();
				}
				if (currentVal == '') {
					//是否在当前显示的tab页
					if ($(this).parents(".content-item").css("display") == "none") {
						var indx = $(this).parents(".content-item").attr("indx");
						$('div.top-item[indx=' + indx + ']').click();
					}
					if ($("div[tit='formControl']", parent.document).length > 0) {
						if ($("div[tit='formControl']", parent.document).css("display") == "none") {
							parent.$.simpleAlert(表单规则必填项不能为空, "error");
							flag = false;
							return false;
						}
					}
					var pos;
					var temp = $(this); //获取select对象
					if (temp.parent().find(".CodeMirror").offset() != undefined) {
						temp = temp.parent().find(".CodeMirror-line");
						pos = temp.offset().top;
					} else {
						pos = temp.offset().top;
					}
					var selectorId = ".rulecondition";
					$(selectorId).animate({
						scrollTop: pos
					}, 500, function () {
						var options = {}; //配置对象
						options.positon = "bottom";
						options.text = 必填项不能为空;
						options.bordercolor = "#ff0000";
						options.color = "#ff0000";
						options.close = false;
						options.delay = 2000;
						temp.tooltip(options);
					});
					flag = false;
					return false;
				}
			}
		}
	});
	return flag;
}

function calcEditorEvent(obj) {
	if ($(obj).hasClass("formulacontainer")) {
		obj = $(obj).parents(".conditiongroup").find(".editbtn")[0];
	}
	var calTargetName = $(obj).parent().find("select[name='resourceSet']").val();
	var calTargetTitle = $(obj).parent().find("[name=resourceSet] option:selected").text();
	if (calTargetName == "") {
		$.simpleAlert(请输入字段);
		return;
	}
	var formula = $(obj).parent().parent().find(".formulacontainer").val();
	var w = 800;
	var h = $(parent).height() - 50;
	var data = {formItemDefId: $("#formItemDefId").val(), formDefId: $("#formDefId").val(), calTargetName: calTargetName, calTargetTitle: calTargetTitle, formula: formula};
	var dlg = parent.FrmDialog.open({
		width: w,
		height: h,
		id: "CALCEDITOR",
		url: "./w?sid=" + $('#sid').val() + "&cmd=CONSOLE_M_FORM_DESIGN_FORM_CALCRULE_OPEN",
		data: data,
		buttons: [
			{
				text: 确定, cls: "blue", handler: function () {
					var formula = $(window.parent.document).find("#id-awsui-win-frm-2013-frmCALCEDITOR").contents().find("#formula").val();
					var win = $(window.parent.document).find("#id-awsui-win-frm-2013-frmCALCEDITOR").get(0).contentWindow;
					var fieldData = win.sortFieldData;
					formula = win.editor.getValue();
					formula = formula.replace(/\n/g, " ");
					var formulaTemp = win.editor.getValue();
					var changeField = "";
					for (var i = 0; i < fieldData.length; i++) {
						if (formulaTemp.indexOf(fieldData[i]) > -1) {
							changeField += fieldData[i] + ",";
							var reg = "/" + fieldData[i] + "/g";
							formulaTemp = formulaTemp.replace(eval(reg), '');
						}
					}
					if (changeField.length > 0) {
						changeField = changeField.substring(0, changeField.length - 1);
					}
					$(obj).parent().parent().find(".formulacontainer").val(formula);
					$(obj).parent().parent().find(".formulacontainer").attr("changeField", changeField);
					dlg.close();
				}
			},
			{
				text: 取消, handler: function () {
					dlg.close();
				}
			}
		]
	});
}

function exampleFun() {
	$.confirm({
		title: false,
		content: "//" + 触发动态显示规则后的补偿事件 + "\n/**\n*@param{Array} displayRules " + 当前触发的显示规则数组 + "\n*@param{String} expressionResult " + 触发的规则条件是否满足 + "\n**/\nfunction displayRuleExtEvent(displayRules, expressionResult){\n//" + 扩展处理代码 + "\nfor(var i = 0;i < displayRules.length;i++){\n&nbsp;&nbsp;var displayRule = displayRules[i];\n&nbsp;&nbsp;var dom =displayRule.dom;//" + 显示类型 + "\n&nbsp;&nbsp;var display =displayRule.display;//" + 显示或隐藏 + "\n&nbsp;&nbsp;var domId =displayRule.domId;//" + 显示或隐藏的字段 + "\n&nbsp;}\n}",
		type: "alert",
		model: false
	});
}
