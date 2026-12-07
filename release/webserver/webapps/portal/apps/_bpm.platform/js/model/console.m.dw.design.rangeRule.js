$(document).ready(function() {
	initRuleGrid()
});
var textType = [['文本', 文本], ['日期', 日期], ['数值', 数值]];
var compareType = [['=', 等于], ['!=', 不等于], ['<', 小于], ['>', 大于], ['<=', 小于等于], ['>=', 大于等于], ['like', 包含于 + '(' + 模糊匹配 + ')'], ['not like', ' ' + 不包含于 + '(' + 模糊匹配 + ')']];
var grid;

// 创建业务规则grid
function initRuleGrid() {
	var jsondata = null;
	if (uiRef != "") {
		var jsonrange = JSON.parse(unescape(uiRef));
		jsondata = jsonrange["type"] == "range" ? jsonrange["datas"] : null;
		$("#coui").customSelect(jsonrange["coui"]);
	}
	var gridwidth = 569;
	var gridheight = 235;
	var gridOptions = {
		width : gridwidth + "px",
		height : gridheight + "px",
		scrollModel : {
			horizontal : false,
			vertical : true
		},
		selectionModel:{type:"none"},
		sortable : false,
		topVisible : false,
		bottomVisible : false,
		editable : true
	};
	gridOptions.colModel = [{
		title : 连接字符,
		dataIndx : 'linkString',
		width : 70,
		showText : true,
		editor : function(ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			var dataCell = $.trim(data[rowIndx][colIndx]);
			var str = "";
			if (data[rowIndx]['ID'] == '0') {// 逻辑判断，设置单元编辑框是只读还是可编辑
				grid.awsGrid("quitEditMode");
			}
			$cell.append("<input type='text'  value='" + dataCell + "' style='border:0;vertical-align:bottom;width:90%;outline:none;'/>");
		},
		getEditCellData : saveCell
	},
	{
		title : 比较方式,
		dataIndx : 'Compare',
		width : 70,
		align : 'center',
		editor : function(ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			var dataCell = $.trim(data[rowIndx][colIndx]);
			var str = "";
			for (var i = 0; i < compareType.length; i++) {
				var compareTypeArray = compareType[i];
				str += "<option value='" + compareTypeArray[0] + "' " + (compareTypeArray[0] == dataCell ? 'selected' : '') + ">" + compareTypeArray[1] + "</option>";
			}
			var $sel = $("<select style='width:100%;outline:none;border:1px solid transparent;padding:2px 0px'>" + str + "</select>").appendTo($cell);
		},
		getEditCellData : saveCell,
		render : function(ui) {
			var rowData = ui.rowData, dataIndx = ui.dataIndx, cellData = rowData[dataIndx];
			var showtitle = "";
			for (var i = 0; i < compareType.length; i++) {
				var compareTypeArray = compareType[i];
				if (compareTypeArray[0] == cellData) {
					showtitle = compareTypeArray[1];
					break;
				}
			}
			return showtitle;
		}
	}, {
		title : 默认值,
		width : 320, 
		dataType : "string",
		align : "left",
		showText : true,
		dataIndx : "UIDEFAULT",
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
		width : 70,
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

	//退出编辑状态时的事件(修改显示)
	grid.on("awsgridquiteditmode", function(evt, ui) {
		if (evt.keyCode != 27 && evt.keyCode != 9) {
			grid.awsGrid("saveEditCell");
		}
	});
	if (jsondata == null) {
		handleAdd();
	};
	var $tr = grid.awsGrid("getRow",{rowIndxPage: 1});
       if ($tr)
    $tr.removeClass("pq-row-select ui-state-highlight");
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
	json["linkString"] = "";
	json["Compare"] =  ">=";
	json["UIDEFAULT"] = "";
	json["width"] = "";
	json["ORDERINDEX"] = (newIndex + 1);
	grid.awsGrid("addRow", json, "bottom");
	json = new Object();
	json["linkString"] = "-";
	json["Compare"] = "<=";
	json["UIDEFAULT"] = "";
	json["width"] = "";
	json["ORDERINDEX"] = (newIndex + 2);
	grid.awsGrid("addRow", json, "bottom");
}

//保存
function saveConfig(rowData) {
	grid.awsGrid("quitEditMode");
	var datagrid = grid.awsGrid("option").dataModel.data;
	for (var i = 0; i < datagrid.length; i++) {
		if (datagrid[i]["Field"] == "") {
			$.simpleAlert("[" + 字段列表 + "]" + 不允许为空, "info", 2000);
			return;
		}
		if(datagrid[i]["width"] != null && datagrid[i]["width"] != "" && !/^[0-9]*$/g.test(datagrid[i]["width"])){
			$.simpleAlert("[" + 宽度 + "]" + 不允许为非整数, "info", 2000);
			return;
		}
	}
	var jsonrange = {
		"type" : "range"
	}
	jsonrange["datas"] = datagrid;
	jsonrange["coui"] = $("#coui").val();
	rowData["UIREF"] = JSON.stringify(jsonrange);
	parent.grid.awsGrid("setEditData", rowData);
	parent.FrmDialog.close();
}

var saveCell = function(ui) {
	var $cell = ui.$cell;
	return $cell.children().val();
}
function conditionValueFocus(obj) {
	$("#" + obj.id).atFormula({
		sid : frmMain.sid.value
	});
	$("#" + obj.id).addClass("awsui-at");
}

function conditionValueBlur() {
	grid.awsGrid("quitEditMode");
}

// 获取条件规则字符串
function getGridRelue(type) {
	var btns = new Array();
	if (type == enmu.EDIT) {
		var m = grid.awsGrid("option").dataModel.data;
		var rulejson = [];
		for (var i = 0; i < m.length; i++) {
			var v = m[i];
			if (i == 0) {
				v['Relationship'] = "";
			}
			v["ORDERINDEX"] = i + 1;
			delete v["1"];
			delete v["selectedRow"];
			rulejson[i] = v;
		}
	}
	if ( typeof (rulejson) == "object") {
		rulejson = JSON.stringify(rulejson);
	}
	return rulejson;
}

function getValueFromRecoder(v) {
	var btn = new Object();
	btn['Relationship'] = v['Relationship'];
	btn['Field'] = v['Field'];
	btn['Type'] = v['Type'];
	btn['Compare'] = v['Compare'];
	btn['ConditionValue'] = v['ConditionValue'];
	btn['ID'] = v['ID'];
	btn['width'] = v['width'];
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
				if ('备注' == type) {
					type = '文本';
				}
				var rowData = grid.awsGrid("getRowData", rowIndx);
				rowData['Type'] = type;
				grid.awsGrid("setEditData", rowData);
			}
		} catch(e) {

		}
	}
}
