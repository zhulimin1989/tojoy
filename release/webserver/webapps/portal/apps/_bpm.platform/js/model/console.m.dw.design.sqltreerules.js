var backEditor;
var isReadOnlyAppAuth = false;
try {
	if (parent.isReadOnlyAppAuth) {
		isReadOnlyAppAuth = true;
		document.write('<script type="text/javascript" src="../apps/_bpm.platform/js/model/console.m.model.detail.readonly.js"><\/script>');
	}
} catch (e) {
}
$(document).ready(function() {
	if (isReadOnlyAppAuth) {
		$(".readonlycls,#right").remove();
	}
	initDwJavaScript({
		width : $("#treeclick").outerWidth(),
		height : 300,
		showInfo : showInfo,
		title : parent.$(".dlg-title").text()
	});
	$("#treeclick").on("keydown", function(e) {
		enterToedit(e);
	});
	$("#AWS_COMBOX_SQLSELECT").atFormula({
		sid : frmMain.sid.value
	});
	if(typeof (backEditor) =='undefined'){
		backEditor = $("#AWS_COMBOX_SQLSELECT").awsfullsql({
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
	//parent.fixedSelect($("#DBSOURCE"), $("#treeclick").outerWidth());
	var select2Opt = {
		width: "100%"
	}
	$("#DBSOURCE").select2(select2Opt);
});
// 保存方法
function saveSqlTree() {
	var rowIndex = parent.document.getElementById("rowindex").value;
	var dbsource = document.getElementById("DBSOURCE").value;
	//数据源
	var rootsql = document.frmMain.AWS_COMBOX_SQLSELECT.value;
	//树节点sql
	var did = document.getElementById("did").value;
	//父字段名
	var pid = document.getElementById("pid").value;
	//子字段名
	var textfield = document.getElementById("AWS_COMBOX_SQLSHOW").value;
	//节点显示内容
	var conditioncolumn = document.getElementById("conditioncolumn").value;
	//影响数据列表字段
	var treeclick = document.getElementById("treeclick").value;
	//单击事件
	//var dbclick = document.getElementById("dbclick").value;
	//双击事件
	var dataField = document.getElementById("dataField").value;
	//源表字段
	var clickjs = document.frmMain.clickjs.value;
	//单击事件脚本
	//var dbclickjs = document.frmMain.dbclickjs.value;
	//双击事件脚本
	var containid = document.getElementById("containid").value;
	
	var  eventStrengthen = $("#eventStrengthen").prop("checked");
	
	//获取后台条件 id
	var treefilter = document.getElementById("treefilter").value;
	//过滤事件接口
	var mes = document.getElementById("className").value;
	//单击脚本处理
	var st = document.frmMain.clickjs.value.replace(/[\r\n]/g, '');
	if (rootsql == "") {
		$.simpleAlert("[" + 树节点SQL + "]" + 不允许为空, "info", 2000);
		return;
	} else if (did == "") {
		$.simpleAlert("[" + 父字段名 + "]" + 不允许为空, "info", 2000);
		return;
	} else if (textfield == "") {
		$.simpleAlert("[" + 节点显示内容 + "]" + 不允许为空, "info", 2000);
		return;
	} else if (pid == "") {
		$.simpleAlert("[" + 子字段名 + "]" + 不允许为空, "info", 2000);
		return;
	} else if (dataField == "") {
		$.simpleAlert("[" + 取值字段 + "]" + 不允许为空, "info", 2000);
		return;
	} else if (conditioncolumn == "") {
		$.simpleAlert("[" + 影响数据列表字段 + "]" + 不允许为空, "info", 2000);
		return;
	} else if (mes != "") {
		$.simpleAlert(mes, "info", 2000);
		return;
	} else if (dataField.split("|").length != conditioncolumn.split("|").length) {
		$.simpleAlert("[" + 源表字段 + "]" + 和 + "[" + 影响数据列表字段 + "]" + 长度不等, "info", 2000);
		return;
	} else {
		var strs = [];
		var jsonobj = {};
		jsonobj["DBSOURCE"] = dbsource;
		jsonobj["AWS_COMBOX_SQLSELECT"] = rootsql;
		jsonobj["did"] = did;
		jsonobj["pid"] = pid;
		jsonobj["AWS_COMBOX_SQLSHOW"] = textfield;
		jsonobj["conditioncolumn"] = conditioncolumn;
		jsonobj["treeclick"] = treeclick;
		jsonobj["dataField"] = dataField;
		jsonobj["clickjs"] = javascriptEditor.getValue();
		// jsonobj["dbclick"] = dbclick;
		//   jsonobj["dbclickjs"] = dbclickjs;
		jsonobj["containid"] = containid;
		jsonobj["treefilter"] = treefilter;
		jsonobj["eventStrengthen"] = eventStrengthen;
		strs[0] = jsonobj;
		parent.isSave = "1";
		var rowData = parent.qgrid.awsGrid("getRowData", rowIndex);
		rowData['RULES'] = strs;
		var ruleO = {};
		ruleO["iconCls"] = $("#iconCls").val();
		ruleO["cls"] = $("#cls").val();
		ruleO["iconOpenCls"] = $("#iconOpenCls").val();
		ruleO["iconCloseCls"] = $("#iconCloseCls").val();
		ruleO["iconChildCls"] = $("#iconChildCls").val();
		ruleO["childrencls"] = $("#childrencls").val();
		rowData["TREECONFIG"] = ruleO;
		parent.qgrid.awsGrid("setEditData", rowData);
		parent.qgrid.awsGrid("refreshCell", {
			rowIndx : rowIndex,
			dataIndx : 'PZ'
		});
		parent.$("#bizConRuleDialog").dialog("close");
	}
}

//ajax 验证类名是否合法
function checkClassName(classNam) {
	if ("" == $.trim(classNam)) {
		return;
	}
	if (!checkClassLink(classNam)) {
		$.simpleAlert("[" + 过滤事件 + "]" + 格式不正确, "info", 2000);
		$("#className").val("[" + 过滤事件 + "]" + 格式不正确);
		return;
	}
	var params = {};
	params['cmd'] = 'CONSOLE_M_DW_CHECKTREESQLCLASSNAME';
	params['cmd'] = parent.$("#appId").val();
	params['className'] = classNam;
	doAjax(params, function(res) {
		if (res != "") {
			if (res.indexOf("success") > -1) {
				$("#className").val("");
			} else {
				$("#className").val(res);
			}
		} else {
			$("#className").val("");
		}
	}, "text");

}

function doAjax(params, callback, dataType) {
	if (dataType == "undefined") {
		dataType = "text"
	}
	params = params ? params : {};
	params['sid'] = document.getElementById("sid").value;
	$.ajax({
		url : "./w",
		dataType : dataType,
		data : params,
		success : function(res) {
			callback(res);
		}
	});
}

function sqlhelp() {
	frmMain.AWS_COMBOX_SQLSELECT.value = 'select * from ORGDEPARTMENT where parentdepartmentid = \'0\'';
	backEditor.setValue('select * from ORGDEPARTMENT where parentdepartmentid = \'0\'');
	frmMain.did.value = 'id';
	frmMain.pid.value = 'parentdepartmentid';
	frmMain.AWS_COMBOX_SQLSHOW.value = 'departmentname';
	frmMain.dataField.value = 'departmentname';
	return false;
}

//检查类名是否合法
function checkClassLink(classNam) {
	classNam = $.trim(classNam);
	var classes = classNam.split(".");
	var exp = /^[A-Za-z\$]+.*/;
	var exp2 = /[~!@#%\^\&\*\(\)\-\=\{\}\[\]\+\\|:;"'<>,\.\/\?]/g
	var isok = true;
	for (var i = 0; i < classes.length; i++) {
		if (!exp.test(classes[i]) || exp2.test(classes[i])) {
			isok = false;
			break;
		}
	}
	return isok;
}

//接口提示信息
function showUseInfo() {
	var auto = parent.autoWinSize();
	parent.$("#showUseInfo").dialog({
		height : auto.height,
		width : auto.width,
		buttons : [{
			text : 秒懂,
			cls : "blue",
			handler : parent.closeShowInfo
		}],
		model : false
	});
	parent.$("#content").css({
		height : auto.height - 111,
		padding : "11px"
	});
	parent.$("#showUseInfo").find(".dlg-close").unbind("click").bind("click", parent.closeShowInfo);
	//取消禁止选中
	parent.enableSelectionStr();
}

function eventStrengthenInfo(){
	$.simpleAlert(勾选此选项后单击事件点击任何节点都会触发并提供layer参数 + "（1/2/other）","info",6000);
}
