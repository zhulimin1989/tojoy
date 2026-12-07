var columestore = [['input', 输入框], ['chkbox', 复选框], ['select', 列表]];
var boGrid;
function initGrid() {
	var obj = {
		width : $(document).width() - 2,
		height : $(document).height() - 2,
		roundCorners : false,
		wrap : false,
		topVisible : true,
		bottomVisible : false,
		sortable : false,
		rowDrag : true,
		numberCell : false,
		selectionModel : {
			type : "none",
			model : "single"
		},
		scrollModel : {
			vertical : true,
			horizontal : false
		},
		editable : true
	};
	var saveCell = function(ui) {
		var $cell = ui.$cell;
		var v = $cell.children().val();
		return v;
	};
	obj.colModel = [{
		title : "",
		checkbox : true,
		resizable : false,
		align : "center",
		width : 30
	}, {
		title : 属性名称,
		width: 110,
		align : 'left',
		editable : true,
		dataIndx : 'name',
		editor :  edtText,
		getEditCellData : saveCell
	}, {
		title : 属性标题,
		align : 'left',
		editable : true,
		dataIndx : 'title',
		width: 110,
		editor :  edtText,
		getEditCellData : saveCell
	},{
		title : 显示控件,
		align : 'center',
		width: 120,
		dataIndx : 'ui',
		editor : function(ui) {
			initSelect(ui, columestore);
		},
		getEditCellData : saveCell,
		render : function(ui) {
			var record = ui.rowData;
			var dataIndx = ui.dataIndx;
			var value = record[dataIndx];
			for (var i = 0; i < columestore.length; i++) {
				if (value == columestore[i][0]) {
					return columestore[i][1];
				}
			}
		}
	}, {
		title : 控件参数,
		align : 'left',
		editable : true,
		dataIndx : 'ref',
		dataType: "string",
		width : 240,
		editor :  initTextField,
		getEditCellData : saveCell
	}, {
		title : 列宽,
		align : 'center',
		editable : true,
		dataIndx : 'width',
		dataType: "integer",
		width: 100,
		editor :  edtText,
		getEditCellData : saveCell
	}, {
		title : 默认值,
		align : 'left',
		width: 100,
		dataType: "string",
		dataIndx : 'vdef',
		editor : edtText,
		getEditCellData : saveCell
	}, {
		title : 唯一标志,
		align : 'right',
		width : 210,
		editable : true,
		dataIndx : 'uuid',
		hidden : true,
		render : function(ui) {
			var record = ui.rowData;
			var dataIndx = ui.dataIndx;
			var value = record[dataIndx];
			if (value == null) {
				value = "";
			}
			return "<span style='font-family: \"Courier New\";'>" + value + "</span>";
		},
		editor : function(ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			var dataCell = $.trim(data[rowIndx][colIndx]);
			$cell.append("<input readonly='readonly' class='aws-grid-editor-default' type='text' value='" + dataCell + "'>");
			//编辑状态下，取消input的禁选状态
			$(document).off("selectstart").on("selectstart", "input", function() {
				return true;
			});
		},
		getEditCellData : function(ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			var record = boGrid.awsGrid("getRowData", rowIndx);
			return record['uuid'];
		}
	}];
	
	var www = 0;
	$.each(obj.colModel, function(i, o){
		if (!o.hidden && o.width != null) {
			www += o.width;
		}
	});
	if ($("#AWS_MetaData_Map_Grid").width() < www - 100) {
		obj.scrollModel.horizontal = true;
	}
	
	obj.dataModel = {
		data : columnExt
	};
	boGrid = $("#AWS_MetaData_Map_Grid").awsGrid(obj);

	boGrid.awsGrid("option", "rowDragCallback", function(source, target) {
		return true;
	});
	boGrid.awsGrid("option", "rowDragSuccessCallback", function(source, target) {
	});
	boGrid.on("awsgridrowselect", function(evt, ui) {
		var rowIndx = ui.rowIndx, data = ui.dataModel.data;
		data[rowIndx][1] = true;
		boGrid.awsGrid("refreshCell", {
			rowIndx : rowIndx,
			dataIndx : 1
		});
	});
	boGrid.on("awsgridrowunselect", function(evt, ui) {
		var rowIndx = ui.rowIndx, data = ui.dataModel.data;
		data[rowIndx][1] = false;
		boGrid.awsGrid("refreshCell", {
			rowIndx : rowIndx,
			dataIndx : 1
		});
	});
	boGrid.on("awsgridcellclick", function(evt, ui) {
		var rowIndx = ui.rowIndx, colIndx = ui.colIndx, column = ui.column, dataModel = ui.dataModel, data = dataModel.data;
		var check = ui.$td.find("input[type=checkbox]");
		if (column && column.dataIndx == 1) {
			if (data[rowIndx]["selectedRow"]) {
				boGrid.awsGrid("selection", {
					type : 'row',
					method : 'remove',
					rowIndx : rowIndx
				});
			} else {
				boGrid.awsGrid("selection", {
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
	boGrid.on("awsgridquiteditmode", function(evt, ui) {
		//不按Esc 或者  Tab
		if (evt.keyCode != 27 || evt.keyCode != 9) {
			boGrid.awsGrid("saveEditCell");
		}
	});
}

function edtText(ui) {
	var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
	var dataCell = $.trim(data[rowIndx][colIndx]);
	if (dataCell == null) {
		dataCell = "";
	}
	$("<input class='aws-grid-editor-default' type='text'>").appendTo($cell).val(dataCell);
}

function initTextField(ui) {
	var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
	var dataCell = $.trim(data[rowIndx][colIndx]);
	if (dataCell == null) {
		dataCell = "";
	}

	$("<input class='aws-grid-editor-default' placeholder='" + 用于列表 + "，" + 语法 + "=[[\"" + 值 + "1\", \"" + 显示 + "1\"],...]' type='text'>").appendTo($cell).val(dataCell);
}

//特殊字符显示问题
function renderText(ui){
	var record = ui.rowData;
	var dataIndx = ui.dataIndx;
	var value = record[dataIndx];
	var v= $('<div/>').text(value).html();
	return v;
}

function renderCheckBox(ui) {
	var record = ui.rowData;
	var dataIndx = ui.dataIndx;
	var value = record[dataIndx];
	var rowIndx = ui.rowIndx;
	var colIndx = ui.colIndx;
	if (value == "true" || value == true) {
		return "<input style='margin-top:3px' type='checkbox' checked=checked onclick=changeCheckValue(this," + rowIndx + ",'" + dataIndx + "')></input>";
	} else {
		return "<input style='margin-top:3px' type='checkbox' onclick=changeCheckValue(this," + rowIndx + ",'" + dataIndx + "')></input>";
	}
}

function initSelect(ui, arr) {
	var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndx,rowIndx = ui.rowIndxPage;
	var dataCell = $.trim(data[rowIndx][ui.colIndx]);
	var str = "";
	for (var i = 0; i < arr.length; i++) {
		var tempLabel = arr[i][1];
		var tempValue = arr[i][0];
		if (dataCell == tempValue){
			str += "<option selected value='" + tempValue + "'>" + tempLabel + "</option>";			
		}else{
			str += "<option value='" + tempValue + "'>" + tempLabel + "</option>";
		}
	}
	$("<select class='aws-grid-editor-select'>" + str + "</select>").appendTo($cell);
}

function doAdd() {
	DM = boGrid.awsGrid("option", "dataModel");
	var count = DM.data.length;
	var newRowData = {
		name : '',
		title : '',
		ui : 'input',
		ref : '',
		uuid : '',
		vdef : '',
		width : 60
	};
	boGrid.awsGrid("addRow", newRowData, 'bottom');
}

function doDelete() {
	var rows = boGrid.awsGrid("selection", {
		type : 'row',
		method : 'getSelection'
	});
	if (rows.length == 0) {
		return;
	}

	boGrid.awsGrid("deleteRows", {
		rows : rows
	});
}

function doApply(){
	var m = boGrid.awsGrid("option", "dataModel").data;
	var objs = [];
	for (var i = 0, len = m.length; i < len; i++) {
		var rec = m[i];
		if (rec.name == "") {
			$.simpleAlert(属性名称不允许空, "info");
			return;
		}
		if (rec.title == "") {
			$.simpleAlert(属性标题不允许空, "info");
			return;
		}
		if (rec.ui == "select" && rec.ref != "") {
			try {
				awsui.decode(rec.ref);
			} catch (e) {
				$.simpleAlert(属性 + "\"" + rec.name + "\"" + 控件参数值不合法请重新输入 + "。\n" + 格式参考 + "：[[\"" + 值 + "1\", \"" + 显示 + "1\"],[\"" + 值 + "2\", \"" + 显示 + "2\"]]", "error");
				return;
			}
		}
		var obj = {};
		obj.name = rec.name;
		obj.title = rec.title;
		obj.ui = rec.ui;
		obj.title = rec.title;
		obj.width = rec.width;
		obj.vdef = rec.vdef;
		obj.ref = rec.ref;
		objs.push(obj);
	}
	
	awsui.ajax.request({
		url : './jd',
		method : 'POST',
		loading : true,
		dataType : 'json',
		data : {
			sid : sessionId,
			cmd : 'CONSOLE_M_BO_DESIGN_COLUMN_EXT_SAVE',
			boDefId : boDefId,
			colExt : awsui.encode(objs)
		},
		success : function(r) {
			parent.location.reload();
		}
	});
}

$(function() {
	initGrid();
});
