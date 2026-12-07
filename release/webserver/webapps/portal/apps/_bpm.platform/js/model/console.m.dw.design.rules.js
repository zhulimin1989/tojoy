$(document).ready(function () {
	initRuleGrid();
});
var relationshipType = [['and', 并且], ['or', 或者]];
var compareType = [['=', 等于], ['!=', 不等于], ['<', 小于], ['>', 大于], ['<=', 小于等于], ['>=', 大于等于], ['like', 包含于模糊匹配], ['not like', ' ' + 不包含于模糊匹配], ['isNull', 为空],['isNotNull', 不为空], ['right_like', 左包含 + '(' + 以开头 + ')'], ['left_like', 右包含 + '(' + 以结尾 + ')']];
var grid;
var enmu = {
	'EDIT': 'EDIT',
	'SELECT': 'SELECT'
};

// 创建业务规则grid
function initRuleGrid() {
	var jsondata = conditionArray;
	for (var i in jsondata) {
		var tempVal = jsondata[i]["ConditionValue"];
		if (typeof tempVal == "object") {
			jsondata[i]["ConditionValue"] = JSON.stringify(tempVal);
		}
	}
	if (istree) {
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
	var clientHeight = document.documentElement.clientHeight;
	var clientWidth = document.documentElement.clientWidth;
	var tableO = $("#treeiconconfig :visible");
	var tableh = tableO.height() + 20;
	if (isIE()) {
		tableh += 6;
		clientWidth -= 2;
	}
	var gridheight = clientHeight - (tableO.length == 0 ? 0 : tableh);
	var gridOptions = {
		width: clientWidth,
		height: gridheight,
		scrollModel: {
			horizontal: false,
			vertical: true
		},
		sortable: false,
		topVisible: false,
		bottomVisible: false,
		editable: true
	};
	var s = document.getElementById("scope").value;
	var isReadonlyAuth = false;
	try {
		if (parent.isReadOnlyAppAuth) {
			isReadonlyAuth = true;
		}
	} catch (e) {
	}
	var gridOptionsColModel = [];
	var gridDisabled = "";
	var editorAble = true;
	if (!isReadonlyAuth) {
		gridOptionsColModel.push({
			title: "",
			dataIndx: 1,
			checkbox: true,
			id: "ck_parent",
			resizable: false,
			align: "center",
			sortable: false,
			width: 30
		});
		if (s != "fixed") {
			gridOptions.toolbar = {
				cls: "ui-grid-toolbar",
				items: [{
					type: "button",
					cls: "blue",
					style: "margin:1px 8px 0px 0px;",
					label: 新增,
					render: function (dom) {
						handleAdd();
					}
				}, {
					type: "button",
					cls: "green",
					style: "margin:1px 8px 0px 0px;",
					label: 保存,
					render: function (dom) {
						handleSave();
					}
				}, {
					type: "button",
					cls: "red",
					style: "margin:1px 8px 0px 0px;",
					label: 删除,
					render: function (dom) {
						handleDelete();
					}
				}]
			}
		} else {
			gridOptions.toolbar = {
				cls: "ui-grid-toolbar",
				items: [{
					type: "button",
					cls: "green",
					style: "margin:1px 8px 0px 0px;",
					label: 保存,
					render: function (dom) {
						handleSave();
					}
				}, {
					type: "button",
					cls: "red",
					style: "margin:1px 8px 0px 0px;",
					label: 删除,
					render: function (dom) {
						handleDelete();
					}
				}]
			}
		}
	} else {
		gridDisabled = "disabled";
		editorAble = false;
	}
	gridOptionsColModel.push({
		title: 关系,
		dataIndx: 'Relationship',
		align: "center",
		width: 50,
		editable: editorAble,
		editor: function (ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			if (rowIndx == 0) {
				selectblur();
			}
			var dataCell = $.trim(data[rowIndx][colIndx]);
			var str = "";
			for (var i = 0; i < relationshipType.length; i++) {
				var relationshipTypeArray = relationshipType[i];
				str += "<option value='" + relationshipTypeArray[0] + "' " + (relationshipTypeArray[0] == dataCell ? 'selected' : '') + ">" + relationshipTypeArray[1] + "</option>";
			}
			var $sel = $("<select style='width:100%;outline:none;border:1px solid transparent;padding:2px 0px' onblur='selectblur();return false;'>" + str + "</select>").appendTo($cell);
		},
		getEditCellData: saveCell
	}, {
		title: 字段列表,
		dataIndx: 'Field',
		width: 130,
		editable: editorAble,
		editor: function (ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			var dataCell = $.trim(data[rowIndx][colIndx]);
			// 编辑前判断是否可编辑
			if (parent.columnName != '') {
				var str = "";
				for (var i = 0; i < parent.columnName.length; i++) {
					var columnNameArray = parent.columnName[i];
					str += "<option value='" + columnNameArray[1] + "' " + (columnNameArray[1] == dataCell ? 'selected' : '') + ">" + columnNameArray[0] + "</option>";
				}
				var $sel = $("<select style='width:100%;outline:none;border:1px solid transparent;padding:2px 0px'  onchange='changeField(this," + rowIndx + ");return false;'>" + str + "</select>").appendTo($cell);
				$sel.on("blur", function (e) {
					selectblur(e);
				})
			} else {
				grid.awsGrid("quitEditMode");
			}
		},
		getEditCellData: saveCell
	}, {
		title: 类型,
		dataIndx: 'Type',
		width: 50,
		dataType: "string",
		align: "center",
		hidden: false,
		editable: editorAble,
		render: function (ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage;
			var dataCell = $.trim(data[rowIndx]["Type"]);
			for (var i = 0; i < parent.uiName.length; i++) {
				var uiNameArray = parent.uiName[i];
				if (dataCell == uiNameArray[0] || dataCell == uiNameArray[2]) { //1是国际化的，2是兼容旧（中文）
					return uiNameArray[1];
				}
			}
			return dataCell;
		},
		editor: function (ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			var dataCell = $.trim(data[rowIndx][colIndx]);
			var str = "";
			for (var i = 0; i < parent.uiName.length; i++) {
				var uiNameArray = parent.uiName[i];
				str += "<option value='" + uiNameArray[0] + "' " + (uiNameArray[0] == dataCell ? 'selected' : '') + ">" + uiNameArray[1] + "</option>";
			}
			var $sel = $("<select style='width:100%;outline:none;border:1px solid transparent;padding:2px 0px' onblur='selectblur()'>" + str + "</select>").appendTo($cell);
		},
		getEditCellData: saveCell
	}, {
		title: 比较方式,
		dataIndx: 'Compare',
		width: 80,
		editable: editorAble,
		editor: function (ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			var dataCell = $.trim(data[rowIndx][colIndx]);
			var str = "";
			var type = data[rowIndx].Type;
			var filter  = {};
			if(type == "数值" || type == "NUMBER"){
				filter["="] = true;
				filter["!="] = true;
				filter["<"] = true;
				filter[">"] = true;
				filter["<="] = true;
				filter[">="] = true;
			}else if(type == "日期" || type == "DATE"){
				filter["="] = true;
				filter["!="] = true;
				filter["<"] = true;
				filter[">"] = true;
				filter["<="] = true;
				filter[">="] = true;
			}else{
				filter = true;
			}
			for (var i = 0; i < compareType.length; i++) {
				var compareTypeArray = compareType[i];
				if(typeof filter == "object"){
					if(!filter[compareTypeArray[0]]){
						continue;
					}
				}
				str += "<option value='" + compareTypeArray[0] + "' " + (compareTypeArray[0] == dataCell ? 'selected' : '') + ">" + compareTypeArray[1] + "</option>";
			}
			var $sel = $("<select  style='width:100%;outline:none;border:1px solid transparent;padding:2px 0px' onblur='selectblur();return false;'>" + str + "</select>").appendTo($cell);
		},
		getEditCellData: saveCell,
		render: function (ui) {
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
			}else if (cellData == "isNull") {
				showtitle = 为空;
			}else if (cellData == "isNotNull") {
				showtitle = 不为空;
			}else if (cellData == "right_like") {
				showtitle = 左包含;
			}else if (cellData == "left_like") {
				showtitle = 右包含;
			}
			return showtitle;
		}
	}, {
		title: 条件值,
		dataIndx: 'ConditionValue',
		width: 245,
		showText: true,
		editable: editorAble,
		editor: function (ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			var dataCell = $.trim(data[rowIndx][colIndx]);
			dataCell = dataCell.replace(/"/g, "");
			var lx = data[rowIndx]["Type"];
			var title = " title=\"" + (lx != 日期 && lx != "DATE" ? "" : 日期类型务必保证公式解析后为的格式) + "\" ";
			$cell.append("<input " + title + " style='height:20px;border:0px;outline:none;width:100%;' type='text' value=\"" + dataCell.replace(/"/g, "&quot;") + "\">");
			var atObj = ui.$cell.find("input");
			atObj.atFormula({
				sid: $("#sid").val(),
				grid: grid
			});
			atObj.trigger("mouseover");
			$(document).off("selectstart").on("selectstart", "input", function () {
				return true;
			});
		},
		getEditCellData: saveCell
	});
	gridOptions.colModel = gridOptionsColModel;
	gridOptions.dataModel = {
		data: jsondata,
		location: "local",
		filterIndx: "",
		filterValue: ""
	};
	grid = $("#rules").awsGrid(gridOptions);

	grid.on("awsgridrowselect", function (evt, ui) {
		var rowIndx = ui.rowIndx, data = ui.dataModel.data;
		data[rowIndx][1] = true;
		grid.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: 1
		});
	});
	grid.on("awsgridrowunselect", function (evt, ui) {
		var rowIndx = ui.rowIndx, data = ui.dataModel.data;
		data[rowIndx][1] = false;
		grid.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: 1
		});
	});
	grid.on("awsgridcellclick", function (evt, ui) {
		var rowIndx = ui.rowIndx, colIndx = ui.colIndx, column = ui.column, dataModel = ui.dataModel, data = dataModel.data;
		var check = ui.$td.find("input[type=checkbox]");
		if (column && column.dataIndx == 1) {
			if (data[rowIndx]["selectedRow"]) {
				grid.awsGrid("selection", {
					type: 'row',
					method: 'remove',
					rowIndx: rowIndx
				});
			} else {
				grid.awsGrid("selection", {
					type: 'row',
					method: 'add',
					rowIndx: rowIndx
				});
			}
			evt.stopPropagation();
			return false;
		}
	});
	//退出编辑状态时的事件(修改显示)
	grid.on("awsgridquiteditmode", function (evt, ui) {
		if (evt.keyCode != 27 && evt.keyCode != 9) {
			grid.awsGrid("saveEditCell");
		}
		return false;
	});
	var t = conditionArray;
	if (t.length == 0) {
		// 第一次添加
		handleAdd();
	}
	;
}

// 删除方法
function handleDelete() {
	var $tr = grid.awsGrid("getSelectedRow");
	if ($("tr[pq-row-indx]").length == $tr.length) {
		$.simpleAlert(至少保留一行数据, "info", 2000);
		return false;
	}
	if ($tr.length == 0) {
		$.simpleAlert(请选择要删除的行, "info", 2000);
		return false;
	}
	$.confirm({
		title: 提示,
		content: 确定要删除选定的记录吗 ,
		onConfirm: function () {
			deleteRowWithNoAjax();
		}
	});
}

function deleteRowWithNoAjax() {
	var $tr = grid.awsGrid("getSelectedRow");
	//固定值只清空
	if ($("#scope").val() == "fixed") {
		var rowData = grid.awsGrid("getRowData", 0);
		rowData["Relationship"] = "";
		rowData["Field"] = "";
		rowData["Type"] = "文本";
		rowData["Compare"] = "=";
		rowData["ConditionValue"] = "";
		rowData["ID"] = "0";
		rowData["ORDERINDEX"] = 1;
		grid.awsGrid("setEditData", rowData);
		grid.awsGrid("refreshDataAndView");
	} else {
		grid.awsGrid("deleteRows", $tr, "local");
		try {
			var data = grid.awsGrid("option").dataModel.data;
			if (data[0] != undefined) {
				data[0][Relationship] = "";
			}
		} catch (e) {
		}
	}
	handleDelSave();
}

/**
 * type:edit/select
 */
function getGridData(type) {
	var btns = new Array();
	var btn;
	if (type == enmu.SELECT) {
		var $tr = grid.awsGrid("getSelectedRow");
		for (i = 0; i < $tr.length; i++) {
			btns.push(getValueFromRecoder($tr[i]));
		}
	}
	return btns;
}

// 添加方法
function handleAdd() {
	var data = grid.awsGrid("option").dataModel.data;
	var newIndex = 0;
	if (data != null && data.length != 0) {
		newIndex = data[data.length - 1]['ORDERINDEX'];
	}
	grid.awsGrid("quitEditMode");
	var json = new Object();
	json["Relationship"] = "";
	json["Field"] = "";
	json["Type"] = "文本";
	json["Compare"] = "=";
	json["ConditionValue"] = "";
	json["ID"] = "0";
	json["ORDERINDEX"] = (newIndex + 1);
	grid.awsGrid("addRow", json, "bottom");
}

// 保存方法
function handleSave() {
	grid.awsGrid("quitEditMode");
	var m = grid.awsGrid("option").dataModel.data;
	if (m.length == 0) {
		$.simpleAlert(业务条件规则没有修改的数据, "info", 2000);
		return false;
	}
	for (var i = 0; i < m.length; i++) {
		if (/["]/g.test(m[i].ConditionValue)) {
			$.simpleAlert("[" + 条件值 + "]" + 不允许使用英文双引号, "info", 2000);
			return false;
		}
	}
	var rowIndex = parent.document.getElementById("rowindex").value;
	var rowData = parent.qgrid.awsGrid("getRowData", rowIndex);
	var rule = getGridRelue(rowData);
	rowData["RULES"] = rule;
	parent.qgrid.awsGrid("setEditData", rowData);
	parent.qgrid.awsGrid("refreshCell", {
		rowIndx: rowIndex,
		dataIndx: 'PZ'
	});
	parent.$("#bizConRuleDialog").dialog("close");
}

// 删除后保存
function handleDelSave() {
	var rowIndex = parent.document.getElementById("rowindex").value;
	var rowData = parent.qgrid.awsGrid("getRowData", rowIndex);
	var rule = getGridRelue(rowData);
	rowData["RULES"] = rule;
	parent.qgrid.awsGrid("setEditData", rowData);
}

// 获取条件规则字符串
function getGridRelue(rowData) {
	var btns = new Array();
	var rulejsons = [];
	var m = grid.awsGrid("option").dataModel.data;
	for (var i = 0; i < m.length; i++) {
		var v = m[i];
		if (i == 0) {
			v['Relationship'] = "";
		}
		delete v["1"];
		delete v["rowIndx"];
		delete v["ID"];
		delete v["ORDERINDEX"];
		delete v["selectedRow"];
		rulejsons[i] = v;
	}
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
	return rulejsons;
}

function getValueFromRecoder(v) {
	var btn = new Object();
	btn['Relationship'] = v['Relationship'];
	btn['Field'] = v['Field'];
	btn['Type'] = v['Type'];
	btn['Compare'] = v['Compare'];
	btn['ConditionValue'] = v['ConditionValue'];
	btn['ID'] = v['ID'];
	btn['ORDERINDEX'] = v['ORDERINDEX'];
	return btn;
}

function clickField(obj, rowIndx) {
	var rowData = grid.awsGrid("getRowData", rowIndx);
	var label = rowData['SELECT_TITLE'];
	if (label.indexOf("[" + 列已经隐藏 + "]") > -1) {
		$.simpleAlert(该列已经隐藏参与查询会不起作用需设置该字段隐藏时使用值或显示该字段, "info", 2000);
		return false;
	}
}

function changeField(obj, rowIndx) {
	var selectedValue = obj.value;
	for (var i = 0; i < parent.columnType.length; i++) {
		try {
			if (parent.columnType[i][0] == selectedValue) {
				var type = parent.columnType[i][1];
				switch (type) {
					case "TEXT":
						type = '文本';
						break;
					case "DATE":
						type = '日期';
						break;
					case "NUMBER":
						type = '数值';
						break;
					default :
						type = '文本';
				}
				var rowData = grid.awsGrid("getRowData", rowIndx);
				rowData['Type'] = type;
				grid.awsGrid("setEditData", rowData);
				grid.awsGrid("refreshCell", {
					rowIndx: rowIndx,
					dataIndx: 'Type'
				});
			}
		} catch (e) {
		}
	}
}

var saveCell = function (ui) {
	var $cell = ui.$cell;
	var val =  $cell.children().val();
	return $cell.children().val();
}

function conditionValueFocus(obj) {
	$("#" + obj.id).atFormula({
		sid: frmMain.sid.value
	});
	$("#" + obj.id).addClass("awsui-at");
}

function conditionValueBlur() {
	grid.awsGrid("quitEditMode");
}

function selectblur() {
	grid.awsGrid("quitEditMode");
	return false;
}

function isIE() {
	if (!!window.ActiveXObject || "ActiveXObject" in window)
		return true;
	else
		return false;
}
