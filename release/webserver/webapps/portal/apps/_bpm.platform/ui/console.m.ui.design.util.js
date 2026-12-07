var formulaLabelMap = {};
if (parent.formulaLabelMap) {
	formulaLabelMap = parent.formulaLabelMap;
} else if (parent.parent.formulaLabelMap) {
	formulaLabelMap = parent.parent.formulaLabelMap;
}
/**
 * UI组件设计时刻的公共方法以及工具方法
 */
$(document).ready(function() {
	$(".awsui-input").removeClass("awsui-input").addClass("txt");
	try{
		var contextData = {};
		if (parent.parent.dictFormulaTableData == 'dictFormulaTableData') {
			contextData.data = ["*"]
		} else {
			var formulaData = [];
			formulaData.push("BO_" + parent.parent.boDefId);
			contextData.data = formulaData;
		}
        try {
            contextData.appId = parent.parent.$("#appId").val();
        } catch (e) {
            contextData.appId = parent.parent.settingParam.appId;
        }
		var option = {
			width: "100%",
			sid: $("#sid").val(),
			inDialog: true,
			defaultValue: $("#dkFieldValue").val(),
			contextData: contextData,
			targetWindow: parent.parent.parent,
			id: "dkFieldValue"
		}
		$("#dkFieldValue").awsFormula(option);
		var dictkeyOpt = {
			dropdownCssClass: "awsui-select2-dropdown-height"
		};
		$("#dictkey").select2(dictkeyOpt);
		$("#dictkeyField").select2();
		$("#dkFieldS").select2();
	}catch(e){
	}
});
var time = 2000;
var UIUtil = {
	getJsonStr : function(elements) {
		//过滤elements,取需要的表单值放入newElements
		var k = 0;
		var newElements = new Array();
		for (var i = 0; i < elements.length; i++) {
			if (elements[i].type == 'checkbox' || elements[i].type == 'textarea' || elements[i].type == 'text' || elements[i].type == 'select-one' || elements[i].type == 'hidden' || (elements[i].type == 'radio' && elements[i].checked)) {
				if (elements[i].name != "cmd") {
					newElements[k] = elements[i];
					k++;
				}
			}
		}
		var element;
		var type;
		var jsonStr = '';
		var j = 0;
		var title = "";
		for (var i = 0; i < newElements.length; i++) {
			element = newElements[i];
			type = element.type;
			if(type == "text"){
				var value = element.value;
				value = awsui.encode(value);
				value = value.substr(1,value.length-2);
				element.value = value;
			}
			title = $("td [for='" + element.id + "']").html();
			if (i == j) {
				if (type == 'checkbox') {
					jsonStr += ('{"' + element.name + '":"' + (element.checked == true ? "true" : "false") + '",');
				} else {
					if (element.noCheckValue && element.type != "hidden" && !UIUtil.checkValue(element.value, 不允许出现 + "|'\"。、，+*/%^=\\!&:;~`#<>$" + 等字符, false, true, title)) {
						jQuery("input[name='" + element.name + "']").css("border", "dashed #FF3300 1px");
						jQuery("input[name='" + element.name + "']").focus();
						return false;
					}
					if (newElements.length == 1) {
						jsonStr += ('{"' + element.name + '":"' + element.value.replace(/"/g,"\"") + '"}');
					} else {
						jsonStr += ('{"' + element.name + '":"' + element.value.replace(/"/g,"\"") + '",');
					}
				}
			} else if (i == newElements.length - 1) {
				if (type == 'checkbox') {
					jsonStr += ('"' + element.name + '":"' + (element.checked == true ? "true" : "false") + '"}');
				} else {
					if (element.noCheckValue && element.type != "hidden" && !UIUtil.checkValue(element.value, 不允许出现 + "|'\"。、，+*/%^=\\!&:;~`#<>$" + 等字符, false, true, title)) {
						jQuery("input[name='" + element.name + "']").css("border", "dashed #FF3300 1px");
						jQuery("input[name='" + element.name + "']").focus();
						return false;
					}
					jsonStr += ('"' + element.name + '":"' + element.value.replace(/"/g,"\"") + '"}');
				}
			} else {
				if (type == 'checkbox') {
					jsonStr += ('"' + element.name + '":"' + (element.checked == true ? "true" : "false") + '",');
				} else {
					if (element.name == "desc" || element.name == "htmlEditorDesc") {
						jsonStr += ('"' + element.name + '":"' + element.value.replace(/"/g,"\"") + '",');
					} else {
						if (element.noCheckValue && element.type != "hidden" && !UIUtil.checkValue(element.value, 不允许出现 + "|'\"。、，+*/%^=\\!&:;~`#<>$" + 等字符, false, true, title)) {
							jQuery("input[name='" + element.name + "']").css("border", "dashed #FF3300 1px");
							jQuery("input[name='" + element.name + "']").focus();
							return false;
						}
						jsonStr += ('"' + element.name + '":"' + element.value.replace(/"/g,"\"") + '",');
					}
				}
			}
		}
		return jsonStr;
	},
	checkValue : function(str, info, isNumber, f, title) {
		var flag = false;
		if (f) {
			flag = f;
		}
		if (isNumber) {
			if (isNaN(str)) {
				$.simpleAlert(不是一个数值, "info", time);
				return false;
			}
		}
		if (str.indexOf(">") > -1) {
			UIUtil.alertInfo(info, title);
			return false;
		}
		if (str.indexOf("<") > -1) {
			UIUtil.alertInfo(info, title);
			return false;
		}
		if (!flag) {
			if (str.indexOf("[") > -1) {
				UIUtil.alertInfo(info, title);
				return false;
			}
			if (str.indexOf("]") > -1) {
				UIUtil.alertInfo(info, title);
				return false;
			}
		}
		if (str.indexOf("{") > -1) {
			UIUtil.alertInfo(info, title);
			return false;
		}
		if (str.indexOf("}") > -1) {
			UIUtil.alertInfo(info, title);
			return false;
		}
		if (str.indexOf("|") > -1) {
			UIUtil.alertInfo(info, title);
			return false;
		}
		if (str.indexOf("\\") > -1) {
			UIUtil.alertInfo(info, title);
			return false;
		}
		if (str.indexOf("'") > -1) {
			UIUtil.alertInfo(info, title);
			return false;
		}
		if (str.indexOf('"') > -1) {
			UIUtil.alertInfo(info, title);
			return false;
		}
		if (str.indexOf('&') > -1) {
			UIUtil.alertInfo(info, title);
			return false;
		}
		if (str.indexOf('%') > -1) {
			UIUtil.alertInfo(info, title);
			return false;
		}
		return true;
	},
	alertInfo : function(info, title) {
		if (info) {
			if (title) {
				$.simpleAlert("[" + title + "]" + info, "info", time);
			} else {
				$.simpleAlert(info, "info", time);
			}
		}
	},
	// 打开Sql语句模拟使用窗口
	openAnalog : function(form, uiType, isFlatDict) {
		var valueFiled ;
		if(form.display && form.display.value.trim().length>0){
			valueFiled = form.display.value;
		}else if(form.source1 && form.source1.value.trim().length>0){
			valueFiled= form.source1.value;
		}else{
			valueFiled= form.fileName.value;
		}
		var valueDisplayFiled = "";
		try {
			valueDisplayFiled = form.AWS_COMBOX_SQLSHOW.value;
		} catch(e) {
		}
		if(uiType == "flatDict"){ //特殊处理平板模拟测试数据
			valueDisplayFiled = form.fileName.value;
		}else if(uiType == "treeDict"){
			valueFiled = valueFiled.replace("$[","").replace("]","");
		}
		var DBSOURCE = "";
		try {
			DBSOURCE = form.dbsource.value;
		} catch (e) {
		}
		var valueSql = encodeURIComponent(parent.parent.parent.BASE64.encoder(form.sql.value));
		var url = './w?sid=' + sessionId + '&cmd=CONSOLE_M_BO_DISPLAY_EDITOR_SQL_ANALOG_PAGE&valueFiled=' + valueFiled + '&valueDisplayFiled=' + valueDisplayFiled + '&valueSql=' + valueSql + '&uiType=' + uiType + '&dbsource=' + DBSOURCE;
		//在父窗口打开调试窗口
		parent.openDebugSqlDialog(sql语句模拟调试, url);
	},
	isNum : function(value) {
		var pattern = /^(\d*,\d*$)|(^\d*$)/;
		if (!pattern.test(value)) {
			return false;
		}
		return true;
	},
	saveRequire : function(appId){
		awsui.ajax.request({
			url: "./jd",
			method: "POST",
			data: {
				cmd: "CONSOLE_UI_DICT_REQUIRE",
				sid: $("#sid").val(),
				appId: appId
			},
			ok: function (r) {
				$("#require").parent().append(r.data.dictKeyHtml);
				$("#require").remove();
				$("#dictKeyFilter").html(r.data.dictKeyFilter);
				$("#dictkeyField").select2();
				$("#dkFieldS").select2();
				try {
					var dictkeyOpt = {
						width: $("#dataSourceType").width()
					};
					$("#dictkey").select2(dictkeyOpt);
				} catch (e) {
				}
				UIUtil.dictkeyFieldChange();
				try {
					initPage();
				} catch (e) {
				}
				try {
					fixDwSel();
				} catch (e) {
				}
			}
		});
	},
	dictkeyFieldChange:function(obj){
		var value = $(obj).val();
		if(!obj){
			value = $("#dictkey option:eq(0)").val();
		}
        var appId = "";
        try {
            appId = parent.parent.$("#appId").val();
        } catch (e) {
            appId = parent.parent.settingParam.appId;
        }
		UIUtil.getFieldData($("#appId").val()||appId,value);
	},
	getFieldData: function (appId, dictKey, defalutValue) {
		if(!defalutValue){
			defalutValue = $("#dictkeyField").attr("defaultValue");
		}
		awsui.ajax.request({
			url: "./jd",
			method: "POST",
			data: {
				cmd: "CONSOLE_UI_DICT_FIELDLIST",
				sid: $("#sid").val(),
				dictKey: dictKey,
				appId: appId
			},
			ok: function (res) {
				var options = res.data.list;
				//更改数据显示
				var html = "<option value=''>" + 请选择 + "</option>";
				for (var i = 0; i < options.length; i++) {
					html += "<option value='" + options[i] + "'>" + options[i] + "</option>";
				}
				$("#dictkeyField").html(html);
				try {
					$("#dictkeyField").select2("destroy");
				}catch(e){

				}
				$("#dictkeyField").select2({});
				var vv = defalutValue == null ? "" : defalutValue
				$("#dictkeyField").val(vv).trigger("change");
			}
		});
	}
};
