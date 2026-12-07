var controlOptions = {
	width: 90,
	height: 24,
	multiple: false,
	editable: false,
	menuMaxHeight: 230
};
controlOptions.data = [{value: 'notNull', text: '必填'}, {value: 'readOnly', text: '只读'}];
$(document).ready(function () {
	initOptionSetting();
});
$(window).on('beforeunload', function () {
	parent.FrmDialog.close(); // 关闭高级选项的时候，顺便关闭扩展属性配置
});
var rowName;
var initOptionSetting = function () {
	//初始化Form按钮
	parent.$("#BTN_Extend_Action").show();
	parent.$("#BTN_Extend_Action").html("保存");
	//渲染combobox
	$(".awsui-combobox.control").each(function () {
		$(this).combobox(controlOptions);
	});
	//渲染启用/不启用状态
	$("tr .enableSet").children().hide();
	$("tr").each(function () {
		if ($(this).children().children().children(".awsui-checkbox").prop("checked")) {
			$(this).children(".enableSet").children().show();
		}
	});
	//注册启用/不启用事件
	$(".awsui-checkbox").on("ifClicked", function () {
		if ($(this).prop("checked")) {
			$(this).parent().parent().nextAll(".enableSet").children().hide();
		} else {
			$(this).parent().parent().nextAll(".enableSet").children().show();
			//聚焦启用行的标题列
			$(this).parent().parent().nextAll(".enableSet").children("[name='title']").focus();
		}
	});
};

/**
 * 打开组件配置窗口
 */
function openConfigPage(button) {
	var curSel = $(button);
	var row = curSel.attr("row");
	var uiType = curSel.attr("uiType") || "AWSUI.Text";
	if (row.indexOf("EXTDATE") == 0) {
		uiType = "AWSUI.DateTime";
	}
	var config = BASE64.encoder(curSel.attr("config"));
	rowName = row;
	var boItemId = curSel.attr("boItemId");
	var boDefId = curSel.attr("boDefId");
	parent.FrmDialog.open({
		type: "POST",
		title: "扩展属性",
		width: 600,
		height: 400,
		model: true,
		url: "./w",
		data: {
			sid: $("#sid").val(),
			cmd: 'com.actionsoft.apps.dict_meta_config_page',
			uiId: uiType,
			boItemId: boItemId,
			appId: "com.actionsoft.apps.dict",
			boDefId: boDefId,
			config: config,
			fieldName: row
		},
		buttons: [{
			text: 确定,
			cls: "blue",
			handler: function () {
				var win = parent.$("#id-awsui-win-frm-2013-frm").contents();
				var uiType = win.find("#uiType").val();
				var configWin = win.find("#configFrm")[0].contentWindow
				var configJson = configWin.UIConfig.getConfigJson();
				var config = awsui.decode(configJson);
				if (config.error) {
					parent.$("#id-awsui-win-frm-2013-frm")[0].contentWindow.$.simpleAlert(config.error, "error");
				} else {
					$("button[row=" + rowName + "]").attr("uiType", uiType).attr("config", configJson);
					parent.FrmDialog.close();
				}
			}
		}, {
			text: 取消,
			handler: function () {
				parent.FrmDialog.close();
			}
		}]
	});
}

/**
 * 高级选项设置util
 */
var componentSetting; // 字段配置
var OptionUtil = {
	//获取设置的Json字符串
	getJsonStr: function (elements) {
		componentSetting = {};
		var allJson = {};
		var eventJson = {};
		var jsonStr = {};
		var orderIndexArray = [];
		for (var i = 0; i < elements.length; i++) {
			var element = elements[i];
			if (element.name == "name" || element.type == 'checkbox' || (element.type == 'text' && (element.name == "title" || element.name == "orderIndex" || element.name == 'control'))) {
				var row = $(element).attr("row");
				//存入json
				if (!jsonStr[row]) {
					jsonStr[row] = {};
				}
				if (element.type == 'checkbox') {
					jsonStr[row][element.name] = element.checked == true ? "true" : "false";
				} else {
					var value = element.value.replace(/"/g, "\"");
					//将orderIndex存入数组，全部存入后再检验orderIndex是否重复
					if (element.name == "orderIndex") {
						var patternA = /^(-?\d*(,\d*)*$)|(^-?\d*$)/;
						if (value == "") {
							return "null";
						} else if (!patternA.test(value)) {
							return "notInt";
						}
						if (!$(element).is(":hidden")) {
							orderIndexArray.push(value);
						}
					}
					jsonStr[row][element.name] = value;
				}
			} else if (element.name == "configButton") { // 单独处理字段配置
				var row = $(element).attr("row");
				if (!componentSetting[row]) {
					componentSetting[row] = {};
				}
				componentSetting[row].uiType = $(element).attr("uiType");
				componentSetting[row].config = $(element).attr("config");
			} else if (element.type == 'text' && (element.name == "formAfterRemove" || element.name == "formBeforeRemove" || element.name == "formBeforeSave" || element.name == "formAfterSave")) {
				eventJson[element.name] = element.value.replace(/"/g, "\"");
			} else if (element.type == 'text' && (element.name == "codeRule")) {
				var value = element.value.replace(/"/g, "\"");
				if (!OptionUtil.isRightCodeRule(value)) {
					return "notRightCodeRule";
				}
				allJson.codeRule = value;
			}
		}
		if (OptionUtil.isRepeat(orderIndexArray)) {
			return "isRepeat";
		}
		allJson.optionsSet = jsonStr;
		allJson.eventSet = eventJson;
		return awsui.encode(allJson);
	},
	isRepeat: function (array) {
		var nary = array.sort();
		for (var i = 0; i < array.length; i++) {
			if (nary[i] == array[i + 1]) {
				return true;
			}
		}
		return false;
	},
	isRightCodeRule: function (str) {
		//检查是否符合代码规则
		var reg = /^[9]+(-[9]+)+$/;
		if ($.trim(str).length == 0 || reg.test(str)) {
			return true;
		}
		return false;
	}
};

function ok() {
	var formInputArray = document.getElementById('frameMain').elements;
	var metaStr = OptionUtil.getJsonStr(formInputArray);
	if (metaStr == "isRepeat") {
		$.simpleAlert("[显示顺序]不允许重复", "info");
		return false;
	} else if (metaStr == "null") {
		$.simpleAlert("[显示顺序]不允许为空", "info");
		return false;
	} else if (metaStr == "notInt") {
		$.simpleAlert("[显示顺序]必须为整数", "info");
		return false;
	} else if (metaStr == "notRightCodeRule") {
		$.simpleAlert("[编码规则]不符合规则要求", "info");
		return false;
	}
	//确定按钮不可用
	parent.disableAll();
	awsui.ajax.request({
		type: "POST",
		url: "./jd",
		dataType: "json",
		data: {
			cmd: "com.actionsoft.apps.dict_meta_save",
			sid: $("#sid").val(),
			processInstId: $("#processInstId").val(),
			processDefId: $("#processDefId").val(),
			boId: $("#boId").val(),
			dictMeta: metaStr,
			componentSetting: awsui.encode(componentSetting)
		},
		ok: function (data) {
			//刷新页面
			parent.AWSFormUtil.refreshPage();
			parent.AWSFormMainUtil.closeBtnExtendDialog();
		},
		err: function (data) {
			parent.enableAll();
		}
	});
}

function cancel() {
	parent.AWSFormMainUtil.closeBtnExtendDialog();
	return false;
}

function btnWinClose(buttonName) {
}