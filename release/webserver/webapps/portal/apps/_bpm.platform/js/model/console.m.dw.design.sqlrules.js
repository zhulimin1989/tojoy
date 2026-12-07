var isReadOnlyAppAuth = false;
try {
	if (parent.isReadOnlyAppAuth) {
		isReadOnlyAppAuth = true;
		document.write('<script type="text/javascript" src="../apps/_bpm.platform/js/model/console.m.model.detail.readonly.js"><\/script>');
	}
} catch (e) {
}
$(document).ready(function () {
	var backEditor;
	$("#comtype").customSelect(ty);
	if(typeof (backEditor) =='undefined'){
		backEditor = $("#sql").awsfullsql({
			codeMirrorDef:{
				lineNumbers:false,
				theme:'eclipse'
			},
			fullSqlDef:{
				isFull:false
			}
		});
		if (isReadOnlyAppAuth) {
			backEditor.setOption("readOnly", true);
		}
	}
	$("#sql").atFormula({
		sid: $("#sid").val()
	});
	$("#showField").atFormula({
		sid: $("#sid").val()
	});
	// $("#getField").atFormula({
	// 	sid : $("#sid").val()
	// });
	$("div[style='padding: 41px 0px 0px;']").remove();
	var width = $("#getField").outerWidth() - 2;
	$("#sql").width($("#getField").offset().left - $("#showField").offset().left + width - 8);
	parent.fixedSelect($("#comtype"), width);
	parent.fixedSelect($("#type"), width);
	parent.fixedSelect($("#columnName"), width);
	if (istree) {
		$("#sql").width($("#sql").width() - 8);
		var rowIndex = parent.document.getElementById("rowindex").value;
		var rowData = parent.qgrid.awsGrid("getRowData", rowIndex);
		jsonO = rowData["TREECONFIG"];
		if (jsonO != "" && jsonO != null) {
			jsonO = typeof (jsonO) == "string" ? JSON.parse(jsonO) : jsonO;
			$("#iconCls").val(jsonO["iconCls"] == null ? "" : jsonO["iconCls"]);
			$("#cls").val(jsonO["cls"] == null ? "" : jsonO["cls"]);
			$("#iconOpenCls").val(jsonO["iconOpenCls"] == null ? "" : jsonO["iconOpenCls"]);
			$("#iconCloseCls").val(jsonO["iconCloseCls"] == null ? "" : jsonO["iconCloseCls"]);
			$("#iconChildCls").val(jsonO["iconChildCls"] == null ? "" : jsonO["iconChildCls"]);
			$("#childrencls").val(jsonO["childrencls"] == null ? "" : jsonO["childrencls"]);
		}
		$("#treeiconconfig").show();
	}
});

// 保存方法
function saveSql() {
	var rowIndex = parent.document.getElementById("rowindex").value;
	var getField = document.getElementById("getField").value;
	var showField = document.getElementById("showField").value;
	var sql = document.getElementById("sql").value;
	var type = document.getElementById("type").value;
	var f = document.getElementById("columnName").value;
	var ct = document.getElementById("comtype").value;
	if (f == "0^0") {
		$.simpleAlert("[" + 字段列表 + "]" + 不允许为空, "info", 2000);
		return;
	}
	if (ct == "0") {
		$.simpleAlert("[" + 比较方式 + "]" + 不允许为空, "info", 2000);
		return;
	} else if (type == "") {
		$.simpleAlert("[" + 字段类型 + "]" + 不允许为空, "info", 2000);
		return;
	} else if (getField == "") {
		$.simpleAlert("[" + 取值字段 + "]" + 不允许为空, "info", 2000);
		return;
	} else if (sql == "") {
		$.simpleAlert("[sql" + 语句 + "]" + 不允许为空, "info", 2000);
		return;
	} else {
		var st = [{
			Relationship: "",
			Field: f.split("^")[0],
			Type: type,
			Compare: ct,
			ConditionValue: getField + '|' + showField + '|' + sql
		}];
		//var st = '[{"Relationship":"","Field":"' + f.split("^")[0] + '","Type":"' + type + '","Compare":"' + ct + '","ConditionValue":"' + getField + '|' + showField + '|' + sql + '","ORDERINDEX":1}]'
		var rowData = parent.qgrid.awsGrid("getRowData", rowIndex);
		rowData['RULES'] = st;
		if (istree) {
			var ruleO = {};
			ruleO["istree"] = true;
			ruleO["iconCls"] = $("#iconCls").val();
			ruleO["cls"] = $("#cls").val();
			ruleO["iconOpenCls"] = $("#iconOpenCls").val();
			ruleO["iconCloseCls"] = $("#iconCloseCls").val();
			ruleO["iconChildCls"] = $("#iconChildCls").val();
			ruleO["childrencls"] = $("#childrencls").val();
			rowData["TREECONFIG"] = ruleO;
		}
		parent.qgrid.awsGrid("setEditData", rowData);
		parent.qgrid.awsGrid("refreshCell", {
			rowIndx: rowIndex,
			dataIndx: 'PZ'
		});
		parent.$("#bizConRuleDialog").dialog("close");
	}
}

function changeOpt() {
	var v = document.getElementById('columnName').value;
	var vv = v.split("^");
	var type = vv[1];
	if (type != "0") {
		if (type == "TEXT") {
			$("#type").customSelect("文本");
		} else if (type == "NUMBER") {
			$("#type").customSelect("数值");
		} else if (type == "DATE") {
			$("#type").customSelect("日期");
		}
	}
}
