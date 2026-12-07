$(document).ready(function() {
	var backEditor;
	initRuleGrid();
	
});
var compareType = [['=', 等于], ['!=', 不等于], ['<', 小于], ['>', 大于], ['<=', 小于等于], ['>=', 大于等于], ['like', 包含于 + '(' + 模糊匹配 + ')'], ['not like', ' ' + 不包含于 + '(' + 模糊匹配 + ')']];
var grid;
var enmu = {
	'EDIT' : 'EDIT',
	'SELECT' : 'SELECT'
};

var example = [{
	"1" : false,
	"width" : "",
	"Field" : "",
	"Type" : "文本",
	"Compare" : "=",
	"UIDEFAULT" : "",
	"datas" : "",
	"ORDERINDEX" : 1,
	"rowIndx" : 0,
	"showField" : "DEPARTMENTNAME",
	"getField" : "ID",
	"conField" : "PARENTID",
	"sql" : "select * from ORGDEPARTMENT where PARENTDEPARTMENTID = '0'"
}, {
	"1" : false,
	"linkString" : "-",
	"width" : "",
	"Field" : "",
	"Type" : "文本",
	"Compare" : "=",
	"UIDEFAULT" : "",
	"datas" : "",
	"ORDERINDEX" : 2,
	"rowIndx" : 1,
	"showField" : "DEPARTMENTNAME",
	"getField" : "ID",
	"sql" : "select * from ORGDEPARTMENT where PARENTDEPARTMENTID = '$'"
}, {
	"1" : false,
	"linkString" : "-",
	"width" : "",
	"Field" : "",
	"Type" : "文本",
	"Compare" : "=",
	"UIDEFAULT" : "",
	"datas" : "",
	"ORDERINDEX" : 3,
	"rowIndx" : 2,
	"showField" : "DEPARTMENTNAME",
	"getField" : "ID",
	"sql" : "select * from ORGDEPARTMENT where PARENTDEPARTMENTID = '$'"
}]
// 创建业务规则grid
function initRuleGrid() {
	var clientHeight = document.documentElement.clientHeight;
	var gridheight = clientHeight;
	var jsondata = null;
	if (uiRef != "") {
		var jsoncascade = JSON.parse(unescape(uiRef));
		jsondata = jsoncascade.datas;
	}
	var gridOptions = {
		width : "100%",
		height : gridheight,
		scrollModel : {
			horizontal : false,
			vertical : true
		},
		sortable : false,
		topVisible : false,
		bottomVisible : false,
		editable : true
	};
	gridOptions.toolbar = {
		cls : "ui-grid-toolbar",
		items : [{
			type : "button",
			cls : "blue",
			style : "margin:1px 8px 0px 0px;",
			label : 新增,
			render : function(dom) {
				handleAdd();
			}
		}, {
			type : "button",
			cls : "red",
			style : "margin:1px 8px 0px 0px;",
			label : 删除,
			render : function(dom) {
				handleDelete();
			}
		}, {
			type : "<img src='../commons/img/help_16.png' title=" + 查看示例 + "（" + 注 + "：" + 保存会覆盖当前配置 + "） style='float:right;margin-top:4px;cursor: pointer;' onclick='exampleFun()'/>"
		}]
	}
	gridOptions.colModel = [{
		title : "",
		dataIndx : 1,
		checkbox : true,
		id : "ck_parent",
		resizable : false,
		align : "center",
		sortable : false,
		width : 30
	}, {
		title : 连接符,
		dataIndx : 'linkString',
		align : "center",
		width : 50,
		showText : true,
		editor : function(ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			if (rowIndx == 0) {
				selectblur();
			}
			var dataCell = $.trim(data[rowIndx][colIndx]);
			$cell.append("<input type='text'  value='" + dataCell + "' style='padding:2px;border:0;vertical-align:bottom;width:90%;outline:none;'/>");
		},
		getEditCellData : saveCell
	}, {
		title : 查询字段,
		dataIndx : 'Field',
		width : 130,
		editor : function(ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			var dataCell = $.trim(data[rowIndx][colIndx]);
			// 编辑前判断是否可编辑
			var str = "<option value=''>" + 不参与查询 + "</option>";
			if (parent.columnName != '') {
				for (var i = 0; i < parent.columnName.length; i++) {
					var columnNameArray = parent.columnName[i];
					str += "<option value='" + columnNameArray[1] + "' " + (columnNameArray[1] == dataCell ? 'selected' : '') + ">" + columnNameArray[0] + "</option>";
				}
				var $sel = $("<select style='width:100%;outline:none;border:1px solid transparent;padding:2px 0px'  onchange='changeField(this," + rowIndx + ");return false;'>" + str + "</select>").appendTo($cell);
				$sel.on("blur", function(e) {
					selectblur(e);
				})
			} else {
				grid.awsGrid("quitEditMode");
			}
		},
		render : function(ui) {
			var rowData = ui.rowData, dataIndx = ui.dataIndx, cellData = rowData[dataIndx];
			return cellData == "" ? 不参与查询 : cellData;
		},
		getEditCellData : saveCell
	}, {
		title : 类型,
		dataIndx : 'Type',
		width : 50,
		dataType : "string",
		align : "center",
		hidden : false,
		render: function (ui) {
			var rowData = ui.rowData, dataIndx = ui.dataIndx, cellData = rowData[dataIndx], rowIndx = ui.rowIndx;
			for (var i = 0; i < parent.uiName.length; i++) {
				var uiNameArray = parent.uiName[i];
				if (cellData == uiNameArray[0] || cellData == uiNameArray[2]) { //1是国际化的，2是兼容旧（中文）
					return uiNameArray[1];
				}
			}
			return cellData;
		},
		editor : function(ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			var dataCell = $.trim(data[rowIndx][colIndx]);
			var str = "";
			for (var i = 0; i < parent.uiName.length; i++) {
				var uiNameArray = parent.uiName[i];
				str += "<option value='" + uiNameArray[0] + "' " + (uiNameArray[0] == dataCell ? 'selected' : '') + ">" + uiNameArray[1] + "</option>";
			}
			var $sel = $("<select style='width:100%;outline:none;border:1px solid transparent;padding:2px 0px' onblur='selectblur()'>" + str + "</select>").appendTo($cell);
		},
		getEditCellData : saveCell
	}, {
		title : 比较方式,
		dataIndx : 'Compare',
		width : 80,
		editor : function(ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			var dataCell = $.trim(data[rowIndx][colIndx]);
			var str = "";
			for (var i = 0; i < compareType.length; i++) {
				var compareTypeArray = compareType[i];
				str += "<option value='" + compareTypeArray[0] + "' " + (compareTypeArray[0] == dataCell ? 'selected' : '') + ">" + compareTypeArray[1] + "</option>";
			}
			var $sel = $("<select style='width:100%;outline:none;border:1px solid transparent;padding:2px 0px' onblur='selectblur();return false;'>" + str + "</select>").appendTo($cell);
		},
		getEditCellData : saveCell,
		render : function(ui) {
			var rowData = ui.rowData, dataIndx = ui.dataIndx, cellData = rowData[dataIndx];
			var showtitle = "";
			if (cellData == "=") {
				showtitle = 等于;
			} else if (cellData == "<") {
				showtitle = 小于;
			} else if (cellData == ">") {
				showtitle = 大于;
			} else if (cellData == "<=") {
				showtitle = 小于等于;
			} else if (cellData == ">=") {
				showtitle = 大于等于;
			} else if (cellData == "like") {
				showtitle = 包含于;
			} else if (cellData == "not like") {
				showtitle = 不包含于;
			} else if (cellData == "!=") {
				showtitle = 不等于;
			}
			return showtitle;
		}
	}, {
		title : 数据配置 + '(<font color=red>*</font>)',
		dataIndx : 'datas',
		width : 105,
		align : "center",
		editable : false,
		render : function(ui) {
			var rowData = ui.rowData, dataIndx = ui.dataIndx, rowIndx = ui.rowIndx;
			var textshow = 配置;
			if (rowData["showField"] != "" && rowData["showField"] != null) {
				textshow = 修改;
			}
			return "<input  class= 'button small' type='button' value='" + textshow + "' onclick='openCascadeData(" + rowIndx + ");'>";
		}
	}, {
		title : 默认值,
		dataIndx : 'UIDEFAULT',
		width : 215,
		align : "center",
		showText : true,
		editor : function(ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			var dataCell = $.trim(data[rowIndx][colIndx]);
			$cell.append("<input style='height:20px;border:0px;outline:none;width:100%;' type='text' value=\"" + dataCell.replace(/"/g,"&quot;") + "\">");
			var atObj = ui.$cell.find("input");
			atObj.atFormula({
				sid : $("#sid").val(),
				grid : grid
			});
			$(document).off("selectstart").on("selectstart", "input", function() {
				return true;
			});
		},
		getEditCellData : saveCell
	}, {
		title : 宽度 + '（px）',
		dataIndx : 'width',
		width : 75,
		align : "right",
		showText : true,
		editor : function(ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			var dataCell = $.trim(data[rowIndx][colIndx]);
			$cell.append("<input style='padding:2px;border:0;vertical-align:bottom;width:90%;outline:none;' type='text' value='" + dataCell + "'>");
		},
		getEditCellData : saveCell
	}, {
		header : 'ID',
		dataIndex : 'ID',
		hidden : true
	}, {
		header : 'orderindex',
		dataIndex : 'ORDERINDEX',
		hidden : true
	}];
	gridOptions.dataModel = {
		data : jsondata,
		location : "local",
		filterIndx : "",
		filterValue : ""
	};
	grid = $("#rules").awsGrid(gridOptions);

	grid.on("awsgridrowselect", function(evt, ui) {
		var rowIndx = ui.rowIndx, data = ui.dataModel.data;
		if (data) {
			data[rowIndx][1] = true;
			grid.awsGrid("refreshCell", {
				rowIndx : rowIndx,
				dataIndx : 1
			});
		}
	});
	grid.on("awsgridrowunselect", function(evt, ui) {
		var rowIndx = ui.rowIndx, data = ui.dataModel.data;
		if (data) {
			data[rowIndx][1] = false;
			grid.awsGrid("refreshCell", {
				rowIndx : rowIndx,
				dataIndx : 1
			});
		}
	});
	grid.on("awsgridcellclick", function(evt, ui) {
		var rowIndx = ui.rowIndx, colIndx = ui.colIndx, column = ui.column, dataModel = ui.dataModel, data = dataModel.data;
		var check = ui.$td.find("input[type=checkbox]");
		if (column && column.dataIndx == 1) {
			if (data[rowIndx]["selectedRow"]) {
				grid.awsGrid("selection", {
					type : 'row',
					method : 'remove',
					rowIndx : rowIndx
				});
			} else {
				grid.awsGrid("selection", {
					type : 'row',
					method : 'add',
					rowIndx : rowIndx
				});
			}
			evt.stopPropagation();
			return false;
		}
	});

	//退出编辑状态时的事件(修改显示)
	grid.on("awsgridquiteditmode", function(evt, ui) {
		if (evt.keyCode != 27 && evt.keyCode != 9) {
			grid.awsGrid("saveEditCell");
		}
		return false;
	});
	var t = $("#conditions").val();
	if (t == "" || t == "[]") {
		// 第一次添加
		handleAdd();
	};
}

// 删除方法
function handleDelete() {
	var $tr = grid.awsGrid("getSelectedRow");
	if ($tr.length == 0) {
		$.simpleAlert(请选择要删除的行, "info", 2000);
		return false;
	}
	$.confirm({
		title : 提示,
		content : 确定要删除选定的记录吗,
		onConfirm : function() {
			deleteRowWithNoAjax();
		}
	});
}

function deleteRowWithNoAjax() {
	var $tr = grid.awsGrid("getSelectedRow");
	grid.awsGrid("deleteRows", $tr,"local");
	$("div.aws-grid-header-table-div").check("uncheck");
}

// 添加方法
function handleAdd() {
	grid.awsGrid("quitEditMode");
	var data = grid.awsGrid("option").dataModel.data;
	var newIndex = 0;
	var json = new Object();
	if (data != null && data.length != 0) {
		var lastRow = data[data.length - 1];
		newIndex = lastRow['ORDERINDEX'];
		json["linkString"] = data.length == 1 ? "-" : lastRow["linkString"];
		json["width"] = lastRow["width"];
		json["Field"] = lastRow["Field"];
		json["Type"] = lastRow["Type"];
		json["Compare"] = lastRow["Compare"];
		json["datas"] = "";
		json["showField"] = lastRow["showField"];
		json["getField"] = lastRow["getField"];
		json["UIDEFAULT"] = "";
		//json["conField"] = lastRow["conField"];
		json["sql"] = lastRow["sql"];
		json["ORDERINDEX"] = (newIndex + 1);
	} else {
		json["linkString"] = "-";
		json["width"] = "";
		json["Field"] = "";
		json["Type"] = "文本";
		json["Compare"] = "=";
		json["UIDEFAULT"] = "";
		json["datas"] = "";
		json["ORDERINDEX"] = (newIndex + 1);
	}
	grid.awsGrid("addRow", json, "bottom");
}

function changeField(obj, rowIndx) {
	var selectedValue = obj.value;
	for (var i = 0; i < parent.columnType.length; i++) {
		try {
			if (parent.columnType[i][0] == selectedValue) {
				var type = parent.columnType[i][1];
				switch(type) {
					case "TEXT":
						type = '文本'; break;
					case "DATE":
						type = '日期'; break;
					case "NUMBER":
						type = '数值'; break;
					default : type = '文本';
				}
				var rowData = grid.awsGrid("getRowData", rowIndx);
				rowData['Type'] = type;
				grid.awsGrid("setEditData", rowData);
				grid.awsGrid("refreshCell", {
					rowIndx : rowIndx,
					dataIndx : 'Type'
				});
			}
		} catch(e) {

		}
	}
}

var saveCell = function(ui) {
	var $cell = ui.$cell;
	return $cell.children().val();
}
function selectblur() {
	grid.awsGrid("quitEditMode");
	return false;
}

function openCascadeData(rowIndx) {
	grid.awsGrid("quitEditMode");
	var selections = grid.awsGrid("getRowData", rowIndx);
	openCascadeDataDailog(selections, rowIndx);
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
	}
}

function openCascadeDataDailog(selections, rowIndex) {
	var showField = selections['showField'];
	var getField = selections['getField'];
	$("#showField").val(showField == null ? "" : showField);
	$("#getField").val(getField == null ? "" : getField);
	setTimeout(function(){
		var sql = selections['sql'];
		var sqlValue = sql == null ? "" : sql;
		if(window.backEditor != null){
			backEditor.setValue(sqlValue);
		}else{
			$("#sql").val(sqlValue);
		}
	},10)
	disableParentButton();
	var buttons = [{
		text : 确定,
		cls : "blue",
		handler : function() {
			enableParentButton();
			var sf = $("#showField").val();
			//var cf = $("#conField").val();
			var sqltemp = $("#sql").val();
			if (sf == "") {
				$.simpleAlert("[" + 显示字段 + "]" + 不允许为空, "info", 2000);
				return;
			}
			//	if (cf == "") {
			//		$.simpleAlert("[条件字段]不允许为空", "info", 2000);
			//		return;
			//	}
			if (sqltemp == "") {
				$.simpleAlert("[" + SQL语句 + "]" + 不允许为空, "info", 2000);
				return;
			}
			selections['showField'] = sf;
			selections['getField'] = $("#getField").val();
			//selections['conField'] = cf;
			selections['sql'] = sqltemp;
			grid.awsGrid("setEditData", selections);
			grid.awsGrid("refreshCell", {
				rowIndx : rowIndex,
				dataIndx : 'datas'
			});
			$("#cascadeDataDialog").dialog("close");
		}
	}, {
		text : 关闭,
		handler : function() {
			enableParentButton();
			$("#cascadeDataDialog").dialog("close");
		}
	}]
	var autoWin = parent.autoWinSize();
	var width = autoWin.width;
	var height = autoWin.height;
	$("#cascadeDataDialog").dialog({
		model : true,
		closable : false,
		buttons : buttons,
		width : width - 100,
		height : autoWin.height - 173
	});
	var sqlheight = autoWin.height - 388;
	$("#sql").height(sqlheight < 75 ? 75 : sqlheight);
	$("div .dialog-wrap").css({
		"overflow" : "auto"
	});
	$("#sql").width($("#showField").width());
}

function disableParentButton() {
	parent.$(".dlg-button button").attr("disabled", "true");
	parent.$(".dlg-button button").addClass("disable");
	$(".aws-grid-toolbar button").attr("disabled", "true");
	$(".aws-grid-toolbar button").addClass("disable");
}

function enableParentButton() {
	parent.$(".dlg-button button").removeAttr("disabled");
	parent.$(".dlg-button button").removeClass("disable");
	$(".aws-grid-toolbar button").removeAttr("disabled");
	$(".aws-grid-toolbar button").removeClass("disable");
}

function saveConfig(rowData) {
	grid.awsGrid("quitEditMode");
	var datagrid = grid.awsGrid("option").dataModel.data;
	if (datagrid == null || datagrid.length == 0) {
		$.simpleAlert(请填写一条数据, "info", 2000);
		return;
	}
	for (var i = 0; i < datagrid.length; i++) {
		if (datagrid[i]["showField"] == "" || datagrid[i]["showField"] == null) {
			$.simpleAlert("[" + 数据配置 + "]" + 不允许为空, "info", 2000);
			return;
		}
		if(datagrid[i]["width"] != null && datagrid[i]["width"] != "" && !/^[0-9]*$/g.test(datagrid[i]["width"])){
			$.simpleAlert("[" + 宽度 + "]" + 不允许为非整数, "info", 2000);
			return;
		}
	}
	for (var i = 0; i < datagrid.length; i++) {
		delete datagrid[i]["selectedRow"];
		delete datagrid[i]["1"];
	}
	var jsonrange = {
		"type" : "cascade"
	}
	jsonrange["datas"] = datagrid;
	jsonrange["coui"] = $("#coui").val();
	rowData["UIREF"] = JSON.stringify(jsonrange);
	parent.grid.awsGrid("setEditData", rowData);
	parent.FrmDialog.close();
}

function exampleFun() {
	var newObject = [];
	for(var i = 0;i<example.length;i++){
		newObject.push(jQuery.extend({}, example[i]));
	}
	var option = grid.awsGrid("option");
	option.dataModel = {
		data : newObject,
		location : "local",
		filterIndx : "",
		filterValue : ""
	};
	grid.awsGrid( "destroy" );
	grid = $("#rules").awsGrid(option);
	$("td[aws-grid-col-indx=0] input:checked").removeAttr("checked","");
}
