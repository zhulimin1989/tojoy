/**
 * add by zhangmeng 网格数据字典 2014-04-08
 */
$(document).ready(function () {
	$("#dictionryName").select2({
		multiple: false,
		valueField: 'id',
		data: fileName,
		width: '99%',
		tags: true,
        allowClear: true,
        placeholder: '请选择字典文件',
		matcher: select2MatchCustom,
		listHeight: 100,
		target: $("#dictionryName")
	});
	if (window.initBOConfig) {
		window.initBOConfig();
	}
	UIConfig.initConfigJson();
	$("#multiple").on("ifChanged", function () {
		UIConfig.isSetCascade();
	});
	$("#xmlShowRule").on("ifChanged", function () {
		if ($("#xmlShowRule").prop("checked")) {
			$("#shrule").show();
		} else {
			$("#shrule").hide();
		}
		parent.$("#DisplayFrame").height(document.body.scrollHeight);
	});
	// $('#sql').atFormula({sid:$("#sid").val() });

	parent.$("#DisplayFrame").height($(".frmMainText").height() + 5);
	parent.$("body").width("100%");// IE10下面出现横向滚动条了
});
/**
 * 每个UI组件必须实现的两个方法
 */
var UIConfig = {
	// 获取UI组件的配置信息，由UI组件设置界面调用
	getConfigJson: function () {
		var configJson = this.configJson();
		return awsui.encode(configJson);
	},
	// 初始化UI组件设置界面
	initConfigJson: function () {
		if (componentSetting != 0) {
			this.initForm();
		}
		if (window.initBoFormData) {
			window.initBoFormData(componentSetting.boUrlFormData);
		}
	},
	// 初始化配置
	initForm: function () {
		$("#placeholder").val(componentSetting.placeholder);
		$("input[name='mode'][value='" + componentSetting.mode + "']").check("option", "checked", true);
		$("#multiple").check("option", "checked", componentSetting.multiple);
		$("#xmlShowRule").check("option", "checked", componentSetting.xmlShowRule);
		if (componentSetting.xmlShowRule) {
			$("#sql").val(componentSetting.ruleSetting.sql);
			$("#showField").val(componentSetting.ruleSetting.showField);
			$("#valueField").val(componentSetting.ruleSetting.valueField);
			$("#shrule").show();
		}
		$("#clearData").check("option", "checked", componentSetting.clearData);
		if (componentSetting.multiple) {
			$("#validateSpan").hide();
		}
		$("#validate").check("option", "checked", componentSetting.validate);
		if (componentSetting.dictionryName != null) {
			var isFind = false;
			$("#dictionryName").find("option").each(function () {
				if ($(this).attr("value") == componentSetting.dictionryName) {
					isFind = true;
				}
			});
			if (!isFind) {
				$("#dictionryName").append('<option value="' + componentSetting.dictionryName + '">' + componentSetting.dictionryName + '</option>')
			}
		}
		$("#dictionryName").val(componentSetting.dictionryName).trigger("change");
		if (componentSetting.multiple) {//支持多选选项
			$("#separatedTr").show();
			var separator = componentSetting.separator;
			if (separator == " ") {
				$("input[name='separator'][value=' ']").check("option", "checked", true);
			} else if (separator == "|") {
				$("input[name='separator'][value='|']").check("option", "checked", true);
			} else {
				$("input[name='separator'][value=',']").check("option", "checked", true);
			}
		}
	}, // 被动级联配置
	isSetCascade: function () {
		var isMultiple = $("#multiple").prop("checked");
		if (isMultiple) {
			$("#separatedTr").show();
			$("#validateSpan").hide();
			$("#validate").check("uncheck")
		} else {
			$("#separatedTr").hide();
			$("#validateSpan").show();
		}
		parent.$("#DisplayFrame").height(document.body.scrollHeight);
	},
	// 数据源json
	configJson: function () {
		var data = {};
		data.placeholder = $("#placeholder").val();
		data.mode = $("input[name='mode']:checked").val();
		data.separator = frmMain.separator.value;//显示字段分隔符
		data.dictionryName = $("#dictionryName").val();
		for (var i = 0; i < fileName.length; i++) {
			if (fileName[i].value == data.dictionryName) {
				data.sourceAppId = fileName[i].sourceAppId;
			}
		}
		//数据字段
		data.multiple = $("#multiple").prop("checked");
		//显示规则
		data.xmlShowRule = $("#xmlShowRule").prop("checked");
		if (data.xmlShowRule) {
			data.ruleSetting = {};
			data.ruleSetting.sql = $("#sql").val();
			data.ruleSetting.showField = $("#showField").val();
			data.ruleSetting.valueField = $("#valueField").val();
			if (data.ruleSetting.sql == "") {
				$.simpleAlert(SQL语句不允许为空, "info", 2000);
				return;
			}
			if (data.ruleSetting.showField == "") {
				$.simpleAlert(显示字段不允许为空, "info", 2000);
				return;
			}
			if (data.ruleSetting.valueField == "") {
				$.simpleAlert(取值字段不允许为空, "info", 2000);
				return;
			}
		}
		//是否支持多选选项
		data.validate = $("#validate").prop("checked");
		//是否支持数据校验选项
		data.clearData = $("#clearData").prop("checked");
		//是否支持允许清空选项
		if (data.multiple) {
			data.separator = $("input[name='separator']:checked").val();
		}
		var boUrlFormData = window.boUrlFormConfig();
		if (boUrlFormData.error != undefined) {
			$.simpleAlert(boUrlFormData.error, "info", 2000);
			return;
		} else {
			data.boUrlFormData = boUrlFormData;
		}
		return data;
	},
	openDictionary: function () {
		var name = $("#dictionryName").val();
		name = (name == null || name == "null.xml") ? "" : name;
		var title = "";
		var categoryName = "";
		for (var i = 0; i < fileName.length; i++) {
			var json = fileName[i];
			var uid = json.id;
			if (uid == name) {
				title = json.title;
				categoryName = json.categoryName;
				appId = json.sourceAppId;
				break;
			}
		}
		if (categoryName == '') {
            try {
                categoryName = parent.parent.$("#boCategoryName").val();
            } catch (e) {
                categoryName = parent.parent.settingParam.boCategoryName;
            }
		}
		var htmlSrc = './w?sid=' + frmMain.sid.value + '&cmd=CONSOLE_M_XMLDICT_EDIT_WEB&type=createXD&appId=' + appId + "&dictName=" + name + "&boId=" + parent.document.frmMain.boDefId.value + "&isHiddenDataSource=false&categoryName=" + encodeURI(categoryName) + "&dictTitle=" + encodeURI(title);
		var bmtabs = parent.parent.parent.parent.bmtabs;
		if (title == '') {
			title = XML数据字典编辑;
		}
		title = "<i class='awsui-iconfont' style='color:#fb9a66;font-size: 16px;padding-right: 5px;'>&#xe7dc;</i>" + title;
		if (name != null && name != '' && name.indexOf(".xml") > -1) {
			name = name.substr(0, name.indexOf(".xml"));
		} else {
			name = "xmlTab";
		}
		try {
			parent.parent.parent.parent.createViewTab(name, title, "", htmlSrc, "xmlTab", true);
		} catch (e) {
            try {
                parent.parent.parent.parent.parent.createViewTab(name, title, "", htmlSrc, "xmlTab", true);
            } catch (e) {
                parent.parent.parent.createViewTab(name, title, "", htmlSrc, "xmlTab", true);
            }
		}
	}
};
