var result;
$(document).ready(function () {
	var uiref = $("#uiRef").val();
	$("#multiple").on("ifChanged", function () {
		//isSetCascade();
	});
	if (uiref != "") {
		var data = JSON.parse(unescape(uiref));
		result = $("#dictionryName").combobox({
			multiple: false,
			width: "100%",
			valueField: 'fileName',
			source: dicts,
			listHeight: 60,
			placeholder: "请选择数据字典",
			selectVal: data.dictionryName,
			target: $("#dictionryName")
		});
		$("#multiple").check("option", "checked", data.multiple);
		if (data.multiple) {
			$("input[name='separated'][value='" + data.separator + "']").check("option", "checked", true);
		}
		//$("#validate").check("option", "checked", data.validate);
		//$("#clearData").check("option", "checked", data.clearData);
	} else {
		result = $("#dictionryName").combobox({
			multiple: false,
			width: "100%",
			valueField: 'fileName',
			source: dicts,
			listHeight: 60,
			placeholder: "请选择数据字典",
			target: $("#dictionryName")
		});
	}
});

//保存
function saveConfig(rowData) {
	rowData["UIREF"] = getConfig();
	parent.grid.awsGrid("setEditData", rowData);
	parent.FrmDialog.close();
}

function getConfig() {
	var data = {};
	data.dictionryName = result.getValue();
	for (var i in dicts) {
		if (dicts[i].fileName == data.dictionryName)
			data.dicTitle = dicts[i].title;
	}
	//数据字段
	data.multiple = $("#multiple").prop("checked");
	//是否支持多选选项
	data.validate = false;
	//$("#validate").prop("checked");
	//是否支持数据校验选项
	data.clearData = false;//$("#clearData").prop("checked");
	//是否支持允许清空选项
	if (data.multiple) {
		//data.separated = $("input[name='separated']:checked").val();
		data.separator = ',';
	}
	data["type"] = "xml";
	return JSON.stringify(data);
}

function saveXMLDictConfig(rowData) {
	// var rowData = parent.grid.awsGrid("getRowData", rowIndex);
	var data = {};
	data.dictionryName = result.getValue();
	for (var i in dicts) {
		if (dicts[i].fileName == data.dictionryName)
			data.dicTitle = dicts[i].title;
	}
	//数据字段
	data.multiple = $("#multiple").prop("checked");
	//是否支持多选选项
	data.validate = false;
	//$("#validate").prop("checked");
	//是否支持数据校验选项
	data.clearData = false;//$("#clearData").prop("checked");
	//是否支持允许清空选项
	if (data.multiple) {
		//data.separated = $("input[name='separated']:checked").val();
		data.separator = ',';
	}
	data["type"] = "xml";
	rowData["UIREF"] = JSON.stringify(data);
	parent.$mappingGrid.awsGrid("setEditData", rowData);
	parent.FrmDialog.close();
}

function isSetCascade() {
	var isMultiple = $("#multiple").prop("checked");
	if (isMultiple) {
		$("#separatedTr").show();
	} else {
		$("#separatedTr").hide();
	}
}

function refreshXmlData() {
	awsui.ajax.request({
		type: "POST",
		url: "./jd",
		data: {
			sid: frmMain.sid.value,
			cmd: "CONSOLE_M_DW_DESIGN_SEARCHER_XMLDATA",
			appId: parent.$("#appId").val()
		},
		dataType: "json",
		success: function (r) {
			if (r.result == "ok") {
				dicts = r.data.dicts;
				var val = result.getValue();
				var obj = $("#dictionryName");
				var parentc = obj.parent();
				parentc.after(obj);
				obj.width(parentc.width());
				parentc.remove();
				result = obj.combobox({
					multiple: false,
					valueField: 'id',
					source: dicts,
					listHeight: 80,
					selectVal: val,
					target: $("#dictionryName")
				});
			} else {
				$.simpleAlert(获取字典信息失败请刷新页面, "error");
			}
		}
	});
}

function openDictionary() {
	var id = "";
	var tabTitle = XML数据字典编辑;
	var dictTitle = "";//决定是否新建数据;
	var categoryName =  parent.$doExec != null ? parent.$doExec("getSetting").categoryName : parent.$("#categoryName").val();
	if(categoryName == undefined){ //数据字典中有字典套用字典的情景，可能是undefined
		categoryName = parent.parent.$("#categoryName").val();
	}
	var fileName = $("#dictionryName").val();
	if (name != "") {
		for (var i = 0; i < dicts.length; i++) {
			var json = dicts[i];
			if (json.fileName == fileName) {
				tabTitle = dictTitle = json.title;
				categoryName = json.categoryName;
				id = json.id;
			}
		}
	}
	if (id != "") {
		if (fileName.indexOf(".xml") > -1) {
			fileName = fileName.replace(/\.xml$/, "");
		}
	}
	var appId =  parent.$doExec != null ? parent.$doExec("getSetting").appId : parent.$("##appId").val();
	var htmlSrc = './w?sid=' + frmMain.sid.value + '&cmd=CONSOLE_M_XMLDICT_EDIT_WEB&type=createXD&appId=' + appId + "&dictName=" + fileName + "&boId=&isHiddenDataSource=false&categoryName=" + categoryName + "&dictTitle=" + dictTitle;
	var createViewTab = parent.parent.createViewTab || parent.parent.parent.createViewTab ;
	createViewTab("AWS_BM_Tab_DICT_new_" + id, '<i class=\'awsui-iconfont\' style=\'color:#fb9a66;font-size: 16px;padding-right: 5px;\'>&#xe7dc;</i>' + tabTitle, '', encodeURI(htmlSrc), "xmlTab", true);
	//" + parent.document.frmMain.boDefId.value + "
}


