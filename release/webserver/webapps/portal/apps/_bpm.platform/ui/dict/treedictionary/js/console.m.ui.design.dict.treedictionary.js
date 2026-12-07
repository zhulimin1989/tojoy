function initPage() {
	var wid = $("#placeholder").width();
	dbsource = $("#dbsource").parent();
	dictkey = $("#dictkey").parent();
	try {
		if (parent.$ !== undefined) {
			orgsel = parent.$("#orgsel").parent();
			//fixWidth(wid, dbsource);
			// fixWidth(wid, dictkey);
			fixWidth(wid - 60, orgsel);
		} else {
			orgsel = window.$("#orgsel").parent();
			//fixWidth(wid, dbsource);
			// fixWidth(wid, dictkey);
			fixWidth(wid - 60, orgsel);
		}
	} catch (e) {
		console.log(e)
	}
}

function fixWidth(wid, $span) {
	$span.css("width", wid);
	$span.children("select").css("width", wid + 10);
	$span.children("span").css("width", wid - 11);
}

/**
 * add by zhangmeng
 * 树形数据字典 2014-04-08
 */
var opt = {
	width: 100,
	placeholder: "请选择",
	data: [
		{id: "eql", text: "等于"},
		{id: "notEql", text: "不等于"},
		{id: "gt", text: "大于"},
		{id: "lt", text: "小于"},
		{id: "contain", text: "包含"},
		{id: "notContain", text: "不包含"}
	]
};
var opt2 = {
	width: 90,
	placeholder: "请选择",
	data: [
		{id: "eql", text: "等于"},
		{id: "notEql", text: "不等于"},
		{id: "gt", text: "大于"},
		{id: "lt", text: "小于"},
		{id: "contain", text: "包含"},
		{id: "notContain", text: "不包含"}
	]
};
$(document).ready(function () {
	if(parent.$doExec){
		$("#getformTip").remove()
		if($(".test_run").next().is("br")){
			$(".test_run").next().remove();
		}
		$(".test_run").remove()
	}
	var select2Opt = {
		width: "100%"
	}
	$("#dbsource").select2(select2Opt);
	var backEditor;
	var countBackEditor;
	if (window.initBOConfig) {
		window.initBOConfig();
	}
	$("#multiselect").on("ifClicked", function () {
		isMult(!$("#multiselect").prop("checked"));
	});
	$("#allPath").on("ifClicked", function () {
		isPath(!$("#allPath").prop("checked"));
	});
	UIConfig.initConfigJson();
	if ($("#isDW").val() == "true") {
		initDW();
	}
	//$("#filterS").select2(opt2);
	//$("#leafS").select2(opt);
	try {
		if (parent.$ !== undefined) {
			parent.$("#DisplayFrame").height($(".frmMainText").height());
			parent.$("body").width("100%");// IE10下面出现横向滚动条了
		} else {
			window.$("#DisplayFrame").height($(".frmMainText").height());
			//火狐浏览器下下面出现滚动条了
			//window.$("body").width("100%");// IE10下面出现横向滚动条了
		}
	} catch (e) {
		console.log(e);
	}
	if (window.isDingDingDaRuntime) {
		$("#sql").siblings("strong").append("<br/>").append(仅支持查询当前应用及关联应用的BO表);
		$("#rootSql").siblings("strong").append("<br/>").append(仅支持查询当前应用及关联应用的BO表);
	}
});
var UIConfig = {
	// 获取UI组件的配置信息，由UI组件设置界面调用
	getConfigJson: function () {
		var configJson = this.configJson();
		return awsui.encode(configJson);
	},
	// 初始化UI组件设置界面
	initConfigJson: function () {
		if (componentSetting) {
			this.initForm();
		} else {
			$("#placeholder").val("");
		}
		if (window.initBoFormData) {
			window.initBoFormData(componentSetting.boUrlFormData);
		}
		isMult($("#multiselect").prop("checked"));
		isPath($("#allPath").prop("checked"));
	},
	// 初始化配置
	initForm: function () {
		var sql = componentSetting.data ? componentSetting.data.sql : "";
		var rootSql = componentSetting.data ? componentSetting.data.rootSql : "";
		var dataType = componentSetting.dataType;
		var pId = componentSetting.pId;
		var dialogName = componentSetting.dialogName;
		var dId = componentSetting.dId;
		var getFields = componentSetting.getFields;
		var fillBackFields = componentSetting.fillBackFields;
		var displayField = componentSetting.displayField;
		var mappingRule = componentSetting.mappingRule;
		var leafField = componentSetting.leafField;
		var leafValue = componentSetting.leafValue;
		var leafS = componentSetting.leafS;
		var advCls = componentSetting.advCls;
		var iconCls = componentSetting.iconCls;
		var fileName = componentSetting.fileName;
		var isMult = componentSetting.multiselect;
		var isAllPath = componentSetting.allPath;
		var allPathSeparator = componentSetting.allPathSeparator;
		var separator = componentSetting.separator;
		var searchShow = componentSetting.searchShow;
		var checkInherit = componentSetting.checkInherit;
		if (searchShow == "tree") {
			$("#searchShowTree2").check("option", "checked", true);
		}
		if (isMult) {
			$("#multiselect").check("option", "checked", true);
			$("input[name=separator][value='" + separator + "']").check("option", "checked", true);
			if (checkInherit == false) {
				$("#checkInherit").check("option", "checked", false);
			}
		}
		if (isAllPath) {
			$("#allPath").check("option", "checked", true);
			$("input[name=pathSep][value='" + allPathSeparator + "']").check("option", "checked", true);
		}
		var dbsource = "local";
	//	if (componentSetting.data ) {
			dbsource = componentSetting.dataType == "dictKey" ? componentSetting.dataType : ((componentSetting.dataType && componentSetting.dataType != "localJDBC") ? componentSetting.data.id : "local");
	//	}
		$("#dbsource").val(dbsource).trigger("change");
		$("#leafS").select2(opt);
		$("#leafS").val(leafS).trigger("change");
		if (dbsource == "dictKey") {
			doChange();
			$("#dictkey").customSelect(componentSetting.dictKey);
			$("#dictkeyField").attr("defaultValue", componentSetting.dictkeyField);
			UIUtil.getFieldData($("#appId").val(), componentSetting.dictKey, componentSetting.dictkeyField);
			$("#dkFieldS").customSelect(componentSetting.dkFieldS);
			$("#dkFieldValue").val(componentSetting.dkFieldValue);
		} else if (componentSetting.dataType == "http") {
			doChange();
			$("#leafField_http").val(componentSetting.leafField_http);
			$("#leafS_http").customSelect(componentSetting.leafS_http);
			$("#leafValue_http").val(componentSetting.leafValue_http);
			if (componentSetting.URLParams) {
				$("#URLParams").val(JSON.stringify(componentSetting.URLParams));
			}
			if (componentSetting.rootParams) {
				$("#rootParams").val(JSON.stringify(componentSetting.rootParams));
			}
			if (componentSetting.relationParams) {
				$("#http_pid").val(componentSetting.relationParams.childKey);
				$("#http_dId").val(componentSetting.relationParams.parentKey);
			}
			$("#jsonRoot").val(componentSetting.jsonRoot);
			$("#dataUIBuilderClass").val(componentSetting.dataUIBuilderClass);
		}
		$("#placeholder").val(componentSetting.placeholder);
		/*$("#dbsource").val(dbsource).trigger("change");*/
		$("#fileName").val(fileName);
		$("#dialogName").val(dialogName);
		$("#sql").val(sql);
		if (typeof (backEditor) == 'undefined') {
			backEditor = $("#sql").awsfullsql({
				codeMirrorDef: {
					lineNumbers: false,
					theme: 'eclipse'
				},
				fullSqlDef: {
					isFull: false
				}
			});
		}
		$("#rootSql").val(rootSql);
		if (typeof (countBackEditor) == 'undefined') {
			$("#rootSql").awsfullsql({
				codeMirrorDef: {
					lineNumbers: false,
					theme: 'eclipse'
				},
				fullSqlDef: {
					isFull: false
				}
			});
		}
		$("#pId").val(pId);
		$("#dId").val(dId);
		$("#leafField").val(leafField);
		$("#leafValue").val(leafValue);
		var filterField = componentSetting.filterField;
		var filterS = componentSetting.filterS;
		var filterValue = componentSetting.filterValue;
		if (filterField && filterS && filterValue) { // 把旧数据迁移到数组里面
			componentSetting.filter = [];
			componentSetting.filter.push({
				filterField: filterField,
				filterS: filterS,
				filterValue: filterValue
			});
			componentSetting.filterField = ""; // 删除旧数据
			componentSetting.filterS = "";
			componentSetting.filterValue = "";
		}
		if (typeof (filterS) == "undefined" || filterS == "") {
			$("#filterS").select2(opt2);
		}
		if (componentSetting.filter) {
			var filter = componentSetting.filter;
			for (var i = 0; i < filter.length; i++) {
				var filterItem = filter[i];
				var filterField = filterItem.filterField;
				var filterS = filterItem.filterS;
				var filterValue = filterItem.filterValue;
				if (i == 0) {
					$("#filterField").val(filterField);
					//$("#filterS").customSelect(filterS);
					$("#filterS").select2(opt2);
					$("#filterS").val(filterS).trigger("change");
					$("#filterValue").val(filterValue);
				} else {
					addRow(filterItem);
				}
			}
			if (typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth) {
				$(".dbsource").find("img").remove();
				$("select,input").attr("disabled", "disabled").addClass("disable");
				$("select").next().find('.select2-selection').unbind("keydown");
				$(".awsui-select").parent().addClass("disable");
			}
		}
		var contextData = {};
		try {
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
		} catch (e) {
			try {
				parent.$exec("getSetingParam").appId
			} catch(e) {
				console.log(e);
			}
			console.log(e);
		}
		var targetWindow = ''
		try {
			targetWindow = parent.parent.parent;
		} catch (e) {
			console.log(e)
		}
		var option = {
			width: $("#filterValue").width() + 18,
			sid: sessionId,
			inDialog: true,
			defaultValue: $("#filterValue").val(),
			contextData: contextData,
			targetWindow: targetWindow,
			id: "filterValue"
		}
		$("#filterValue").awsFormula(option);
		$("#filterValue").next().addClass("tree");
		var wid = $("#placeholder").width();
		$("#filterValue").next().css("width", wid - $("#filterField").width() - $("#filterS").next().width() - 22);
		// if ($.browser.isIE) {
		// 	wid = wid - 4;
		// 	$("#filterValue").next().css("width", $("#filterValue").width() - 17);
		// }
		// if (parent.parent.dictTitle || parent.parent.DWId) {
		// 	$("#filterValue").next().css("width", wid - $("#filterField").width() - $("#filterS").next().width() - 30);
		// }
		if (mappingRule && mappingRule.indexOf("leaf") == -1) {
			$("#ckLeaf").check("option", "checked", false);
		} else {
			$("#ckLeaf").check("option", "checked", true);
		}
		if (mappingRule && mappingRule.indexOf("parent") == -1) {
			$("#ckParent").check("option", "checked", false);
		} else {
			$("#ckParent").check("option", "checked", true);
		}
		$("#ckCondition").val(mappingRule ? mappingRule.replace("leaf", "").replace("parent", "").replace(/;/g, "") : "");
		$("#advCls").val(advCls);
		$("#iconCls").val(iconCls);
		$("#getFields").val(getFields);
		$("#displayField").val(displayField);
		$("#fillBackFields").val(fillBackFields);
		$("#require").on("remove", function () {
			$("#dkFieldValue").parent().parent().show();
		});
	},
	isSetEaxmple: function () {
		frmMain.sql.value = "select * from ORGDEPARTMENT where PARENTDEPARTMENTID='0'";
		if (typeof (backEditor) != 'undefined') {
			backEditor.setValue("select * from ORGDEPARTMENT where PARENTDEPARTMENTID='0'");
		}
		frmMain.dId.value = 'id';
		frmMain.pId.value = 'parentdepartmentid';
		frmMain.leafField.value = 'PARENTDEPARTMENTID';
		$("#leafS").customSelect("notEql");
		frmMain.leafValue.value = '0';
		frmMain.fileName.value = '$[departmentname]';
		frmMain.getFields.value = 'departmentname';
		if ($.trim(boItemName).length > 0) {
			frmMain.fillBackFields.value = boItemName;
			// $("#fillBackFields").val(boItemName).trigger("change");
		}
	},
	// 数据源json
	configJson: function () {
		var data = {};
		// if ($.trim(frmMain.dialogName.value).length == 0) {//验证
		// data.error = "[窗口名称]不允许为空";
		// return data;
		// };
		var dataSource = frmMain.dbsource.value;
		if (dataSource=='local') {
			if (frmMain.sql.value.trim().length == 0) {
				data.error = SQL语句不允许为空;
				return data;
			}
			if (frmMain.leafField.value.trim().length == 0) {
				data.error = 叶子节点标识不允许为空;
				return data;
			}
		}
		if (frmMain.fileName.value.trim().length == 0) {//验证
			data.error = 节点文字不允许为空;
			return data;
		}
		if (frmMain.getFields.value.trim().length == 0) {
			data.error = 取值字段不允许为空;
			return data;
		}
		if ($("#isDW").val() != "true") {
			if (frmMain.fillBackFields.value.trim().length == 0) {
				data.error = 回填字段不允许为空;
				return data;
			}
		}
		var type = $("#dbsource option[value=" + $.escapeSelector(dataSource) + "]").attr("type");
		if (dataSource == 'dictKey') {
			if (frmMain.dictkey == undefined) {
				data.error = 配置不允许为空;
				return data;
			}
			data.dictKey = frmMain.dictkey.value;
			data.dictkeyField = frmMain.dictkeyField.value;
			data.dkFieldS = frmMain.dkFieldS.value;
			data.dkFieldValue = frmMain.dkFieldValue.value;
			data.leafField = "isLeaf";
			data.leafS = "eql";
			data.leafValue = "1";
		} else if (type == "http") {
			var parseJson = function (val) {
				if (val != "") {
					try {
						return JSON.parse(val);
					} catch (e) {
						return false;
					}
				} else {
					return null;
				}
			}
			if (frmMain.rootParams.value.trim().length == 0) {
				data.error = 根节点参数不允许为空;
				return data;
			}
			var rootParams = parseJson(frmMain.rootParams.value.trim());
			if (rootParams === false) {
				data.error = 根节点参数格式不正确;
				return data;
			}
			data.rootParams = rootParams;
			var http_pid = $("#http_pid").val();
			var http_dId = $("#http_dId").val();
			if (http_pid.trim().length == 0 || http_dId.trim().length == 0) {
				data.error = 关系定义不允许为空;
				return data;
			}
			data.relationParams = {
				"parentKey": http_dId,
				"childKey": http_pid
			};
			var URLParams = parseJson(frmMain.URLParams.value.trim());
			if (URLParams === false) {
				data.error = URL参数格式不正确;
				return data;
			}
			data.URLParams = URLParams;
			if (frmMain.leafField_http.value.trim().length == 0 || frmMain.leafValue_http.value.trim().length == 0) {
				data.error = 叶子节点标识不允许为空;
				return data;
			}
			data.leafField_http = frmMain.leafField_http.value;
			data.leafS_http = frmMain.leafS_http.value;
			data.leafValue_http = frmMain.leafValue_http.value;
			data.jsonRoot = frmMain.jsonRoot.value;
			data.dataUIBuilderClass = frmMain.dataUIBuilderClass.value;
		} else {
			if (frmMain.sql.value.trim().length == 0) {
				data.error = SQL语句不允许为空;
				return data;
			}
			if (frmMain.leafField.value.trim().length == 0 || frmMain.leafValue.value.trim().length == 0) {
				data.error = 叶子节点标识不允许为空;
				return data;
			}
			var countFields = frmMain.getFields.value.split("|");
			var countfillBackFields = frmMain.fillBackFields.value.split("|");
			if (countFields.length != countfillBackFields.length) {
				data.error = 取值字段和回填字段必须相对应;
				return data;
			}
			data.leafField = frmMain.leafField.value;
			data.leafValue = frmMain.leafValue.value;
			data.leafS = frmMain.leafS.value;
			data.filterField = "";
			data.filterS = "";
			data.filterValue = "";
			data.filter = []; // 数据过滤集合
			$("tr[id*='filterTr_']").each(function (i, tr) {
				var filterField_v = $(tr).find(".filterField").val();
				var filterS_v = $(tr).find(".filterS").val();
				var filterValue_v = $(tr).find(".filterValue").val();
				if (filterField_v && filterS_v && filterValue_v) {
					var item = {
						filterField: filterField_v,
						filterS: filterS_v,
						filterValue: filterValue_v
					};
					data.filter.push(item);
				}
			});
		}
		var isMult = componentSetting.multiselect;
		var separator = componentSetting.separator;
		data.multiselect = $("#multiselect").prop("checked");
		data.checkInherit = $("#checkInherit").prop("checked");
		if (data.multiselect) {
			data.separator = $("input[name=separator]:checked").val();
		} else {
			data.separator = ",";//显示字段分隔符
		}
		data.allPath = $("#allPath").prop("checked");
		if (data.allPath) {
			data.allPathSeparator = $("input[name=pathSep]:checked").val();
		} else {
			data.allPathSeparator = ",";//显示字段路径分隔符
		}
		data.searchShow = $("input[name=searchShow]:checked").val();
		data.fileName = frmMain.fileName.value.trim();//显示字段
		data.getFields = frmMain.getFields.value.trim();//取值字段
		data.displayField = frmMain.displayField.value.trim();//回填展示字段
		data.fillBackFields = frmMain.fillBackFields.value.trim();//回填字段
		data.pId = frmMain.pId.value.trim();//记录父ID
		data.dId = frmMain.dId.value.trim();//记录ID
		data.mapping = {
			source: frmMain.getFields.value.trim(),//是数据源的标识
			target: frmMain.fillBackFields.value.trim()//该场景不需要回填，固定为this，即自己
		};
		data.placeholder = $("#placeholder").val();
		data.dialogName = frmMain.dialogName.value.trim();//窗口名称
		$("#ckParent").prop("checked")
		var ckLeaf = $("#ckLeaf").prop("checked") ? "leaf;" : "";
		var ckParent = $("#ckParent").prop("checked") ? "parent;" : "";
		var ckCondition = $("#ckCondition").val();
		data.mappingRule = ckLeaf + ckParent + ckCondition;//回填策略
		data.iconCls = frmMain.iconCls.value.trim();//节点图标样式
		data.advCls = frmMain.advCls.value.trim();//节点高级样式
		data.dataType = type;
		if (type == "localJDBC") {//本地数据源
			data.data = {
				sql: $("#sql").val(),
				rootSql: $.trim($("#rootSql").val())
			};
		} else if (type == "http") {
			data.data = {
				id: dataSource
			}
		} else {//cc数据源
			data.data = {
				id: dataSource,
				sql: $("#sql").val()
			};
		}
		if (window.boUrlFormConfig) {
			var boUrlFormData = window.boUrlFormConfig();
			if (boUrlFormData.error != undefined) {
				data.error = boUrlFormData.error;
			} else {
				data.boUrlFormData = boUrlFormData;
			}
		}
		return data;
	}
};
var doChange = function () {
	var type = $("#dbsource option[value=" + $.escapeSelector($("#dbsource").val()) + "]").attr("type");
	if ($("#dbsource").val() == 'dictKey') {
		$(".dbsource").hide();
		$(".httpInfo").hide();
		$(".dictInfo").show();
		if (frmMain.dictkey == undefined) {
			$("#dkFieldValue").parent().parent().hide();
		}
		UIUtil.dictkeyFieldChange();
	} else if (type == 'http') {
		$(".dbsource").hide();
		$(".dictInfo").hide();
		$(".httpInfo").show();
		$("#jsonDataSource").width($("#relationParams").width()).customSelect();
	} else {
		$(".httpInfo").hide();
		$(".dbsource").show();
		$(".dictInfo").hide();
	}
	try {
		if (parent.$ !== undefined) {
			parent.$("#DisplayFrame").height(document.body.scrollHeight);
		} else {
			window.$("#DisplayFrame").height(document.body.scrollHeight);
		}
	} catch (e) {
		console.log(e);
	}
};

function isMult(type) {
	if (type) {
		$("#multiselectsep").show();
	} else {
		$("#multiselectsep").hide();
	}
}

function isPath(type) {
	if (type) {
		$("#allPathsep").show();
	} else {
		$("#allPathsep").hide();
	}
}

function initDW() {
	$("body").css({
		"overflow": "auto",
		"padding": "15px"
	});
	$("#leafField").css({
		"width": "40%",
		"margin-right": 7
	});
	$("#filterField").css({
		"margin-right": 7
	});
	//$("#ckCondition").width("41%");
	$("#allPathTr").hide();
	$("#fillBackFields").val("#");
	$("#fillBackFields").parent().parent().parent().hide();
	$("#getFields").removeAttr("title");
	$("#rootSql").attr("title", 模糊查询条件语句填写完整的SQL);
	$("#filterValue").removeAttr("title");
	$("#filterValue").removeAttr("awsui-qtip");
	$("#placeholderTr").hide(); //dw不需要空值提示
}

var count = 1;  // 行号
function addRow(filterItem) {
	var tr_id = "filterTr_" + count;
	var filterField_id = "filterField_" + count;
	var filterS_id = "filterS_" + count;
	var filterValue_id = "filterValue_" + count;
	var tr = "<tr class='dbsource' id='" + tr_id + "'><td></td>";
	tr += "<td style='width: 82%'>";
	tr += "<input type='text' id='" + filterField_id + "' class='txt filterField' style='width:30%;margin-right:8px;' placeholder='" + 过滤条件字段名 + "'>";
	tr += "<input id='" + filterS_id + "' class='awsui-select filterS' style='width:100px;'>";
	/*tr += "    <option value='eql'>" + 等于 + "</option>";
	tr += "    <option value='notEql'>" + 不等于 + "</option>";
	tr += "    <option value='gt'>" + 大于 + "</option>";
	tr += "    <option value='lt'>" + 小于 + "</option>";
	tr += "    <option value='contain'>" + 包含 + "</option>";
	tr += "    <option value='notContain'>" + 不包含 + "</option>";
	tr += "</select>";*/
	tr += "<input type='text' id='" + filterValue_id + "' class='txt awsui-at filterValue' style='width:30%;margin-left:10px;' awsui-qtip='" + 支持获取表单数据配置字段名的格式获取不包括双引号 + "'>";
	tr += "<img title='" + 删除 + "' src='../commons/img/delete2_16.png' style='float:right;margin-top:5px;cursor: pointer;' onclick='deleteRow(\"" + tr_id + "\");'></td></tr>";
	var tr = $(tr);
	var filterField = tr.find(".filterField");
	var filterS = tr.find("#" + filterS_id);
	var filterValue = tr.find(".filterValue");
	//filterS.width(100).customSelect();
	$('#ckTr').before(tr);
	$("#" + filterS_id).select2(opt);
	if (filterItem) {
		filterField.val(filterItem.filterField);
		//filterS.customSelect(filterItem.filterS);
		$("#" + filterS_id).val(filterItem.filterS).trigger("change");
		filterValue.val(filterItem.filterValue);
	}
	var currentId = filterValue.attr("id");
	var contextData = {};
	try {
		if (parent.parent.dictFormulaTableData == "dictFormulaTableData") {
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
	} catch (e) {
		console.log(e);
	}
	var targetWindow = ''
	try {
		targetWindow = parent.parent.parent;
	} catch (e) {
		console.log(e);
	}
	var option = {
		sid: sessionId,
		inDialog: true,
		defaultValue: filterValue.val(),
		contextData: contextData,
		targetWindow: targetWindow,
		id: currentId
	}
	filterValue.awsFormula(option);
	filterValue.next().addClass("tree");
	filterValue.next().css({
		width: "30%",
		marginLeft: "10px"
	})
	try {
		parent.$("#DisplayFrame").height($("#frmMain").height());
	} catch (e) {
		console.log(e);
	}
	count++;
}

// 删除行
function deleteRow(id) {
	$("#" + id).remove();
	try {
		parent.$("#DisplayFrame").height($("#frmMain").height());
	} catch (e) {
		console.log(e);
	}
}
