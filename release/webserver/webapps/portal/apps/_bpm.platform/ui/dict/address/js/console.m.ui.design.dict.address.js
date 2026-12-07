/**
 * add by zhangmeng 地址簿 2014-04-08
 */
var companyListOptions = {
	multiple: true,
	listWidth: $("#companyList").width(),
	listHeight: 100,
	width: "99.5%",
	selectVal: componentSetting.companyList,
	data: companySource,
	editable: true,
	seperator: ",",
	filter: true
};
var companyListValue = "";
var comboboxSource = [];
for (var i = 0; i < userFields.length; i++) {
	var child = userFields[i].children;
	if (child) {
		for (var j = 0; j < child.length; j++) {
			var field = {};
			field.value = child[j].id;
			field.label = child[j].text;
			comboboxSource.push(field);
		}
	} else {
		var field = {};
		field.value = userFields[i].id;
		field.label = userFields[i].text;
		comboboxSource.push(field);
	}
}
userFields = comboboxSource;
var userFieldVal = componentSetting.sourceField;
if (typeof (userFieldVal) == 'undefined' || userFieldVal == "") {
	userFieldVal = "UID";
}
var sourceFieldOptions = {
	multiple: true,
	selectListHeight: 200,
	listHeight: 100,
	width: "99.5%",
	placeholder: 请选择,
	allowClear: true,
	data: userFields,
	selectVal: userFieldVal,
	editable: false,
	allowNullValue: false
};
/*var targetFieldOptions = {
	multiple: true,
	width: "100%",
	placeholder: 请选择,
	allowClear: true,
	data: fields,
	editable: true
};*/
var targetFieldOptions = {
	multiple: true,
	listWidth: $("#targetField").width(),
	listHeight: 100,
	width: "99.5%",
	data: fields,
	selectVal: componentSetting.targetField,
	seperator: ",",
	editable: true,
	filter: true
};
comboboxSource = [];
for (var i = 0; i < deptFields.length; i++) {
	var child = deptFields[i].children;
	if (child) {
		for (var j = 0; j < child.length; j++) {
			var field = {};
			field.value = child[j].id;
			field.label = child[j].text;
			comboboxSource.push(field);
		}
	} else {
		var field = {};
		field.value = deptFields[i].id;
		field.label = deptFields[i].text;
		comboboxSource.push(field);
	}
}
deptFields = comboboxSource;
var deptFieldVal = componentSetting.deptSourceField;
if (typeof (deptFieldVal) == "undefined" || deptFieldVal == "") {
	deptFieldVal = "DEPTID";
}
var deptSourceFieldOptions = {
	multiple: true,
	width: "99.5%",
	selectListHeight: 200,
	listHeight: 100,
	placeholder: 请选择,
	allowClear: true,
	data: deptFields,
	selectVal: deptFieldVal,
	editable: false,
	allowNullValue: false
};
/*var deptTargetFieldOptions = {
	multiple: true,
	width: "100%",
	placeholder: 请选择,
	allowClear: true,
	data: fields,
	editable: true
};*/
var deptTargetFieldOptions = {
	multiple: true,
	listWidth: $("#deptTargetField").width(),
	listHeight: 100,
	width: "99.5%",
	selectVal: componentSetting.deptTargetField,
	data: fields,
	editable: true,
	seperator: ",",
	filter: true
};
var sourceFieldValue = "";
var targetFieldValue = "";
var deptSourceFieldValue = "";
var deptTargetFieldValue = "";

function adaptiveHeight() {
	try {
		if (parent.$ !== undefined) {
			parent.$("#DisplayFrame").height(document.body.scrollHeight);
		} else {
			window.$("#DisplayFrame").height(document.body.scrollHeight);
		}
	} catch (e) {
		console.log(e)
	}
}
$(document).ready(function () {
	// $("#sourceField").select2(sourceFieldOptions).val((componentSetting.sourceField || "").split(",")).trigger("change");
	//$("#targetField").select2(targetFieldOptions).val((componentSetting.targetField || "").split(",")).trigger("change");
	sourceFieldValue = $("#sourceField").combobox(sourceFieldOptions);
	targetFieldValue = $("#targetField").combobox(targetFieldOptions);
	// $("#deptSourceField").select2(deptSourceFieldOptions).val((componentSetting.deptSourceField || "").split(",")).trigger("change");
	//$("#deptTargetField").select2(deptTargetFieldOptions).val((componentSetting.deptTargetField || "").split(",")).trigger("change");
	deptSourceFieldValue = $("#deptSourceField").combobox(deptSourceFieldOptions);
	$("#_awsui_combobox_display_value_deptSourceField").width(200);
	deptTargetFieldValue = $("#deptTargetField").combobox(deptTargetFieldOptions);
	companyListValue = $("#companyList").combobox(companyListOptions);
	UIConfig.initConfigJson();
	$("#addressType1").on("ifClicked", function () {
		UIConfig.isSetCascade('user');
	});
	$("#mode0").on("ifClicked", function () {
		UIConfig.isSetCascadeType('userCommon');
	});
	$("#mode1").on("ifClicked", function () {
		UIConfig.isSetCascadeType('userAdvanced');
	});
	$("#addressType0").on("ifClicked", function () {
		UIConfig.isSetCascade('dept');
	});
	$("#leafType0").on("ifClicked", function () {
		UIConfig.isSetCascadeLeafType('user');
	});
	$("#leafType1").on("ifClicked", function () {
		UIConfig.isSetCascadeLeafType('dept');
	});
	$("#leafType2").on("ifClicked", function () {
		UIConfig.isSetCascadeLeafType('team');
	});
	$("#single").on("ifClicked", function () {
		$("input[name='choiceType']").val('single');
		UIConfig.isSetCascadeChoiceType('single');
	});
	$("#multiple").on("ifClicked", function () {
		$("input[name='choiceType']").val('multiple');
		UIConfig.isSetCascadeChoiceType('multiple');
	});
	$("#deptSingle").on("ifClicked", function () {
		UIConfig.isSetCascadeChoiceType('deptSingle');
	});
	$("#deptMultiple").on("ifClicked", function () {
		UIConfig.isSetCascadeChoiceType('deptMultiple');
	});
	try {
		if (parent.$ !== undefined) {
			if (parent.$("#tooltip").length === 0 && !window.isDw) { // 适配单独出现的场景，如基础字典
				$("body").css("padding", "10px").css("overflow-y", "auto");
			}
		} else {
			if (window.$("#tooltip").length === 0 && !window.isDw) { // 适配单独出现的场景，如基础字典
				$("body").css("padding", "10px").css("overflow-y", "auto");
			}
		}
	} catch (e) {
		console.log(e);
	}
	$("#sourceDataClass").on("change", function () {
		if ($("#sourceDataClass").val() != '') {
			$("#userAdvancedEvent").hide();
			$("#userAdvancedRange").hide();
		} else {
			$("#userAdvancedEvent").show();
			$("#userAdvancedRange").show();
		}
	});
	if(window.isDingDingDaRuntime){
		$("#sourceDataClass,#filterClass").on("focus",function(){
			openUpgradeService("Java事件",true,2);
			$(this).blur();
			return false;
		});
	}
	if ($("#userAdvancedSourceDataEvent").is(":visible") && $("#sourceDataClass").val() != '') {
		$("#userAdvancedEvent").hide();
		$("#userAdvancedRange").hide();
	}
	try {
		if (parent.$ !== undefined) {
			parent.$("body").width("100%");// IE10下面出现横向滚动条了
		} else {
			window.$("body").width("100%");// IE10下面出现横向滚动条了
		}
	} catch (e) {
		console.log(e);
	}
	//暂时不实现"兼任回填格式"、"支持快速搜索"功能
	if (parent.$doExec !== null) {
		$('#userMap').hide();
		$('#addressFastSearch').hide();
	}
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
		if (componentSetting.addressType) {
			this.initForm();
		} else {
			$("tr[id^=dept]").hide();
			$("tr[id^=user]").show();
			$("tr[id^=userAdvanced]").hide();
			$("input[name='delimiter'][value=' ']").check("option", "checked", true);
			$("input[name='choiceType'][value='multiple']").check("option", "checked", true);
			$("input[name='choiceType']").val("multiple");
			$("#userAdvancedChoice,#userAdvancedSeparated").show();
			$("#placeholder").val(componentSetting.placeholder);
			adaptiveHeight()
		}
	},
	isSetCascade: function (type) {
		if (type == 'user') {
			$("tr[id^=dept]").hide();
			$("tr[id^=user]").show();
			var flag = $("input[name='mode'][value='advanced']").prop("checked");
			if (flag) {
				$("tr[id^=userAdvanced]").show();
			} else {
				$("tr[id^=userAdvanced]").hide();
			}
			$("#userAdvancedChoice").show();
			$("tr[id^=userMap]").show();
			if ($("#single").prop("checked")) {
				$("#userAdvancedSeparated").hide();
			} else {
				$("#userAdvancedSeparated").show();
			}
			if ($("#mode0").prop("checked")) {
				adaptiveHeight()
			} else {
				try {
					parent.$("#DisplayFrame").height(document.body.scrollHeight + 20);
				} catch (e) {
					console.log(e)
				}
			}
		} else if (type == 'dept') {
			$("tr[id^=dept]").show();
			if ($("#deptSingle").prop("checked")) {
				$("#deptAdvancedSeparated").hide();
			}
			$("tr[id^=user]").hide();
			try {
				parent.$("#DisplayFrame").height(400);
			} catch (e) {
				console.log(e)
			}
		}
	},
	isSetCascadeLeafType: function (leafType) {
		if (leafType == 'user') {
			sourceFieldOptions.data = userFields;
			sourceFieldValue = $("#sourceField").combobox(sourceFieldOptions);
			$("tr[id=userAdvancedRange]").show();
			$("tr[id=userAdvancedFilter]").show();
			$("tr[id=userAdvancedSourceDataEvent]").show();
			$("tr[id=userAdvancedEvent]").show();
			$("tr[id=userAdvancedCompanyList]").show();
			$("tr[id=userAdvancedMap]").show();
			$("tr[id=userMap]").show();
			$("#isDisplayMap").check("enable");
			$("#isMapFormat").check("enable");
			$("input[name='department']").check("option", "checked", true);
			$("input[name='position']").check("option", "checked", false);
			$("input[name='role']").check("option", "checked", false);
		} else if (leafType == 'dept') {
			var arr = "UID,USERID,USERNAME,USERNAMEALIAS,USERNO,ROLEID,OFFICEFAX,MOBILE,EMAIL,POSITIONLAYER,OFFICETEL,POSITIONNAME,POSITIONNO";
			var val = $("#sourceField").val().split(",");
			var newVal = "";
			for (var i in val) {
				if (arr.indexOf((val[i]) + ",") < 0) {
					newVal += val[i] + ",";
				}
			}
			if (newVal.length > 0) {
				newVal = newVal.substring(0, newVal.length - 1);
			}
			sourceFieldOptions.data = deptFields;
			sourceFieldValue = $("#sourceField").combobox(sourceFieldOptions);
			$("#sourceField").setComboboxVal(newVal);
			$("tr[id=userAdvancedRange]").hide();
			$("tr[id=userAdvancedFilter]").show();
			$("tr[id=userAdvancedSourceDataEvent]").show();
			$("tr[id=userAdvancedEvent]").show();
			$("tr[id=userAdvancedCompanyList]").show();
			$("tr[id=userAdvancedMap]").show();
			$("tr[id=userMap]").hide();
			$("#isDisplayMap").check("disable");
			$("#isMapFormat").check("disable");
			$("#isDisplayMap").check("option", "checked", false);
			$("#isMapFormat").check("option", "checked", false);
			$("input[name='department']").check("option", "checked", true);
			$("input[name='position']").check("option", "checked", false);
			$("input[name='role']").check("option", "checked", false);
			$("input[name='team']").check("option", "checked", false);
		} else if (leafType == 'team') {
			var val = $("#sourceField").val().split(",");
			var newVal = "";
			for (var i in val) {
				if (val[i].indexOf("TEAM") > -1) {
					newVal += val[i] + ",";
				}
			}
			if (newVal.length > 0) {
				newVal = newVal.substring(0, newVal.length - 1);
			}
			sourceFieldOptions.data = userFields;
			sourceFieldValue = $("#sourceField").combobox(sourceFieldOptions);
			$("#sourceField").setComboboxVal(newVal);
			$("tr[id=userAdvancedRange]").hide();
			$("tr[id=userAdvancedMap]").hide();
			$("tr[id=userMap]").hide();
			$("tr[id=userAdvancedFilter]").hide();
			$("tr[id=userAdvancedSourceDataEvent]").hide();
			$("tr[id=userAdvancedEvent]").hide();
			$("tr[id=userAdvancedCompanyList]").hide();
			$("input[name='department']").check("option", "checked", false);
			$("input[name='position']").check("option", "checked", false);
			$("input[name='role']").check("option", "checked", false);
			$("input[name='team']").check("option", "checked", true);
		}
	},
	isSetCascadeType: function (type) {
		if (type == 'userCommon') {
			$("tr[id^=userAdvanced]").hide();
			$("#userAdvancedChoice").show();
			if ($("#single").prop("checked")) {
				$("#userAdvancedSeparated").hide();
			} else {
				$("#userAdvancedSeparated").show();
			}
			try {
				parent.$("#DisplayFrame").height(350);
			} catch (e) {
				console.log(e)
			}
		} else if (type == 'userAdvanced') {
			$("tr[id^=userAdvanced]").show();
			//更改宽度  神奇的宽度 53036 地址簿边框样式问题
			$("#_awsui_combobox_display_value_sourceField").width(360);
			$("#_awsui_combobox_display_value_targetField").width(360);
			$("#_awsui_combobox_display_value_companyList").width(360);
			UIConfig.isSetCascadeChoiceType($("input[name='choiceType']").val());
			try {
				parent.$("#DisplayFrame").height(document.body.scrollHeight + 20);
			} catch (e) {
				console.log(e);
			}
		}
	},
	isSetCascadeChoiceType: function (type) {
		if (type == 'multiple') {
			$("tr[id^=userAdvancedSeparated]").show();
			$("tr[id^=userAdvancedItemDisplay]").show();
		} else if (type == 'single') {
			$("tr[id^=userAdvancedSeparated]").hide();
			$("tr[id^=userAdvancedItemDisplay]").hide();
		} else if (type == 'deptSingle') {
			$("tr[id=deptAdvancedSeparated]").hide();
		} else if (type == 'deptMultiple') {
			$("tr[id=deptAdvancedSeparated]").show();
		}
		try {
			adaptiveHeight()
		} catch (e) {
			console.log(e);
		}
	},
	// 初始化配置
	initForm: function () {
		$("tr[id^=dept]").hide();
		$("tr[id^=userAdvanced]").hide();
		$("#placeholder").val(componentSetting.placeholder);
		var addressType = componentSetting.addressType;
		var isLivesearch = componentSetting.isLiveSearch;
		if (addressType == "user") {
			var isAdvMode = componentSetting.isAdvMode;
			$("input[name='addressType'][value='user']").check("option", "checked", true);
			$("#islivesearch").check("option", "checked", isLivesearch == null ? true : isLivesearch);
			if (isAdvMode) {// 高级地址簿
				UIConfig.isSetCascadeType('userAdvanced');
				var range = componentSetting.addressSetting.range;
				var leafType = componentSetting.addressSetting.leafType;
				var delimiter = componentSetting.addressSetting.delimiter;
				var choiceType = componentSetting.addressSetting.choiceType;
				var itemDisplayType = componentSetting.addressSetting.itemDisplayType;
				$("input[name='mode'][value='advanced']").check("option", "checked", true);
				$("input[name='leafType'][value='" + leafType + "']").check("option", "checked", true);
				$("input[name='delimiter'][value='" + delimiter + "']").check("option", "checked", true);
				$("#isDisplayMap").check("option", "checked", componentSetting.addressSetting.isDisplayMap);
				$("#isMapFormat").check("option", "checked", componentSetting.addressSetting.isMapFormat);
				$("input[name='choiceType'][value='" + choiceType + "']").check("option", "checked", true);
				$("input[name='itemDisplayType'][value='" + itemDisplayType + "']").check("option", "checked", true);
				$("#rootDetpId").val(componentSetting.addressSetting.rootDetpId);
				$("#teamId").val(componentSetting.addressSetting.teamId);
				$("#layerFrom").val(componentSetting.addressSetting.layerFrom);
				$("#layerTo").val(componentSetting.addressSetting.layerTo);
				$("#rootHide").check("option", "checked", componentSetting.addressSetting.rootHide == null ? false : componentSetting.addressSetting.rootHide);
				$("#hideSubDeptAsCompany").check("option", "checked", componentSetting.addressSetting.hideSubDeptAsCompany == null ? false : componentSetting.addressSetting.hideSubDeptAsCompany);
				$("#filterClass").val(componentSetting.addressSetting.filterClass);
				$("#sourceDataClass").val(componentSetting.addressSetting.sourceDataClass);
				UIConfig.isSetCascadeChoiceType(choiceType);
				UIConfig.isSetCascadeLeafType(leafType);
				if (range.indexOf("department") > -1) {
					$("input[name='department']").check("option", "checked", true);
				} else {
					$("input[name='department']").check("option", "checked", false);
				}
				if (range.indexOf("position") > -1) {
					$("input[name='position']").check("option", "checked", true);
				} else {
					$("input[name='position']").check("option", "checked", false);
				}
				if (range.indexOf("role") > -1) {
					$("input[name='role']").check("option", "checked", true);
				} else {
					$("input[name='role']").check("option", "checked", false);
				}
				if (range.indexOf("team") > -1) {
					$("input[name='team']").check("option", "checked", true);
				} else {
					$("input[name='team']").check("option", "checked", false);
				}
				for (var i = 0; i < userFields.length; i++) {
					var data = userFields[i];
					var label = data.label;
					var value = data.value;
					if ((componentSetting.sourceField + sourceFieldOptions.seperator).indexOf(value + sourceFieldOptions.seperator) >= 0) {
						componentSetting.sourceField = componentSetting.sourceField.replace(value, label);
					}
				}
				$("#companyList").val(componentSetting.companyList);
				adaptiveHeight()
			} else {
				var delimiter = " ";
				var choiceType = "multiple";
				if (componentSetting.addressSetting && componentSetting.addressSetting.delimiter) {
					delimiter = componentSetting.addressSetting.delimiter;
					choiceType = componentSetting.addressSetting.choiceType;
				}
				if (componentSetting.addressSetting && componentSetting.addressSetting.isMapFormat != undefined) {
					$("#isMapFormat").check("option", "checked", componentSetting.addressSetting.isMapFormat);
				}
				$("input[name='delimiter'][value='" + delimiter + "']").check("option", "checked", true);
				$("input[name='choiceType'][value='" + choiceType + "']").check("option", "checked", true);
				if (choiceType == 'multiple') {
					$("tr[id^=userAdvancedSeparated]").show();
				}
				$("input[name='choiceType']").val(choiceType);
				$("#userAdvancedChoice").show();
				$("input[name='mode'][value='normal']").check("option", "checked", true);
				adaptiveHeight()
			}
		} else {// 部门
			$("input[name='addressType'][value='dept']").check("option", "checked", true);
			$("#" + componentSetting.range).check("option", "checked", true);
			$("tr[id^=dept]").show();
			$("tr[id^=user]").hide();
			var deptChoiceType = componentSetting.addressSetting.choiceType == "single" ? "deptSingle" : "deptMultiple";
			UIConfig.isSetCascadeChoiceType(deptChoiceType);
			$("input[name='deptChoiceType'][value='" + deptChoiceType + "']").check("option", "checked", true);
			var delimiter = componentSetting.addressSetting.delimiter;
			$("input[name='deptDelimiter'][value='" + delimiter + "']").check("option", "checked", true);
			var range = componentSetting.range;
			var isFullDeptPath = componentSetting.isFullDeptPath;
			if (!isFullDeptPath) {
				$("#NO").check("option", "checked", true);
			}
			adaptiveHeight()
		}
	},
	// 数据源json
	configJson: function () {
		var data = {};
		data.placeholder = $("#placeholder").val();
		data.addressType = $("#addressType1").prop("checked") ? "user" : "dept";
		data.isLiveSearch = $("#islivesearch").prop("checked");
		if (data.addressType == "user") {
			data.isAdvMode = $("#mode0").prop("checked") ? false : true;
			if (data.isAdvMode) {// 用户 高级
				var addressSetting = {};
				// 单位列表
				companyList = companyListValue.getValue();
				data.companyList = companyList ? companyList : "";
				addressSetting.rootDetpId = $("#rootDetpId").val();
				// 根部门ID
				addressSetting.teamId = $("#teamId").val();
				//群组Id
				addressSetting.isDisplayMap = $("input[name='isDisplayMap']").prop("checked");
				addressSetting.isMapFormat = $("input[name='isMapFormat']").prop("checked");
				// 根部门ID
				addressSetting.rootHide = $("#rootHide").prop("checked");
				// 仅一个根部门时隐藏根部门
				addressSetting.hideSubDeptAsCompany = $("#hideSubDeptAsCompany").prop("checked");
				// 作为公司的子部门
				addressSetting.layerFrom = $("#layerFrom").val();
				// 部门层级 开始ID
				addressSetting.layerTo = $("#layerTo").val();
				// 部门层级 结束ID
				var department = $("input[name='department']:checked").val();
				// range:org/role/team（组合形式）
				var position = $("input[name='position']:checked").val();
				var role = $("input[name='role']:checked").val();
				var team = $("input[name='team']:checked").val();
				var range = "";
				if (department != undefined) {
					range = department + "|";
				}
				if (position != undefined) {
					range = range + position + "|";
				}
				if (role != undefined) {
					range = range + role + "|";
				}
				if (team != undefined) {
					range = range + team + "|";
				}
				if (range.endWith("|")) {
					range = range.substring(0, range.length - 1);
				}
				addressSetting.range = range;
				// 分隔符
				addressSetting.delimiter = $("#delimiter0").prop("checked") ? " " : ",";
				// 选择模式
				addressSetting.choiceType = $("#single").prop("checked") ? "single" : "multiple";
				// 选项显示规则
				addressSetting.itemDisplayType = $("#all").prop("checked") ? "all" : "name";
				// 叶子节点类型
				addressSetting.leafType = $("input[name=leafType]:checked").attr("value");
				// 过滤事件
				addressSetting.filterClass = $("#filterClass").val();
				addressSetting.sourceDataClass = $("#sourceDataClass").val();
				data.addressSetting = addressSetting;
				var sourceField = ($("#sourceField").val() || "").toString();
				//var fillBackFields = ($("#targetField").val() || "").toString();
				var fillBackFields = targetFieldValue.getValue();
				if (fillBackFields == null) {
					fillBackFields = $("#targetField").combobox("option", "value");
				}
				data.sourceField = sourceField
				//data.targetField = fillBackFields
				data.targetField = fillBackFields ? fillBackFields : "";
				if (trim(data.sourceField).length == 0) {
					data.error = 取值字段不允许为空;
					return data;
				}
				if (trim(data.targetField).length == 0) {
					data.error = 回填字段不允许为空;
					return data;
				}
				var countFields = sourceField.split(",");
				var countfillBackFields = fillBackFields.split(",");
				if (countFields.length != countfillBackFields.length) {
					data.error = 取值字段和回填字段必须相对应;
					return data;
				}
				if (addressSetting.leafType == "user" && sourceField.indexOf("TEAM") >= 0) { // 如果叶子节点为用户，则取值字段包含不允许群组信息
					data.error = 取值字段非法叶子节点为用户时不允许包含群组信息
					return data;
				} else if (addressSetting.leafType == "team") {
					for (var i = 0; i < countFields.length; i++) {
						if (countFields[i].indexOf("TEAM") < 0) {
							data.error = 取值字段非法叶子节点为群组时不允许包含用户信息
							return data;
						}
					}
				}
			} else {
				var addressSetting = {};
				// 分隔符
				addressSetting.isMapFormat = $("input[name='isMapFormat']").prop("checked");
				addressSetting.delimiter = $("#delimiter0").prop("checked") ? " " : ",";
				// 选择模式
				addressSetting.choiceType = $("#single").prop("checked") ? "single" : "multiple";
				data.addressSetting = addressSetting;
				data.deptSourceField = "";
				data.deptTargetField = "";
			}
		} else {// 部门
			var addressSetting = {};
			// 分隔符
			addressSetting.delimiter = $("#delimiter3").prop("checked") ? " " : ",";
			// 选择模式
			addressSetting.choiceType = $("#deptSingle").prop("checked") ? "single" : "multiple";
			addressSetting.leafType = "dept";
			data.addressSetting = addressSetting;
			data.range = $("input[name='range']:checked").val();
			data.isFullDeptPath = $("#yes").prop("checked") ? true : false;
			data.deptSourceField = ($("#deptSourceField").val() || "").toString();
			deptTargetField = deptTargetFieldValue.getValue();
			data.deptTargetField = deptTargetField ? deptTargetField : "";
			//data.deptTargetField = ($("#deptTargetField").val() || "").toString();
			if (trim(data.deptSourceField).length == 0) {
				data.error = 取值字段不允许为空;
				return data;
			}
			if (trim(data.deptTargetField).length == 0) {
				data.error = 回填字段不允许为空;
				return data;
			}
			var deptSourceCountFields = data.deptSourceField.split(",");
			var deptTargetCountFields = data.deptTargetField.split(",");
			if (deptSourceCountFields.length != deptTargetCountFields.length) {
				data.error = 取值字段和回填字段必须相对应;
				return data;
			}
		}
		;
		return data;
	}
};
