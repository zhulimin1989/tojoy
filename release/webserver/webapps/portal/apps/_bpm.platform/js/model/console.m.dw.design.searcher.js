$(document).ready(function () {
	sessionId = $('#sid').val();
	if (window.isReadOnlyAppAuth) {
		$("#saveBtn").remove();
	}
	$("#saveBtn").bind("click", function () {
		handleSave();
	});
	$("#setting").click(function (dom) {
		setSearcherLayout();
	});
	initParams();
	initQuickGrid();
	initGrid();
	parent.getDesignViewList(document.getElementById('dwViewId').value);
	parent.urltool.init({
		dwViewId: $("#dwViewId").val(),
		button: $("#urlBtn")
	});
});
var grid;
var enmu = {
	'EDIT': 'EDIT',
	'SELECT': 'SELECT'
};
var conditionType = {
	'LC': 'likeconditions',
	'XC': 'xconditions',
	'CC': 'xconditions',
	'C': 'condintions'
};
var compareType = [['=', 等于], ['!=', 不等于], ['<', 小于], ['>', 大于], ['<=', 小于等于], ['>=', 大于等于], ['like', 包含于 + '(' + 模糊匹配 + ')'], ['not like', 不包含于 + '(' + 模糊匹配 + ')'], ['right_like', 左包含 + '(' + 以开头 + ')'], ['left_like', 右包含 + '(' + 以结尾 + ')']];
var relationship = [['AND', 并且], ['OR', 或]]
var qgrid;
// 条件范围
var conditiontype = [['0', 请选择 + '...'], ['fixed', 固定值], ['scope', 范围值], ['sql', 常规SQL], ['treesql', 树形SQL]];
var positiontype = [['flat', 顺序展示], ['button', 标签展示], ['tree', 导航树展示]];
var position = [['up', 顺序展示时 + '，' + 展示在列表上方区域], ['left', 顺序展示时 + '，' + 展示在列表左侧区域]];
var gridHeight = (document.documentElement.clientHeight - 41 - 43 * 2) / 2;

function initParams() {
	if (layoutName.indexOf("LayoutB") == -1) {
		positiontype = [['flat', 顺序展示], ['button', 标签展示]];
		position = [['up', 顺序展示时 + '，' + 展示在列表上方区域]];
		conditiontype = [['0', 请选择 + '...'], ['fixed', 固定值], ['scope', 范围值], ['sql', 常规SQL]];
	}
	gridHeight = (document.documentElement.clientHeight - 41 - 43 * 2) / 2;
}

// 初始化快速查询grid
function initQuickGrid() {
	var quickGridOptions = {
		width: "100%",
		height: gridHeight,
		scrollModel: {
			horizontal: true,
			vertical: true
		},
		sortable: false,
		topVisible: false,
		bottomVisible: false,
		editable: true,
		rowDrag: !window.isReadOnlyAppAuth,
		freezeCols: 1
	};
	var isCheckbox = true;
	var gridDisabled = "";
	var quickGridOptionsColModel = [];
	var hiddenFlag = false;
	var editorFlag = true;
	if (!window.isReadOnlyAppAuth) {
		quickGridOptionsColModel.push({
			title: "",
			dataIndx: 1,
			checkbox: true,
			id: "ck_parent",
			resizable: false,
			align: "center",
			sortable: false,
			width: 30
		});
		if (columnName != "") {
			quickGridOptions.toolbar = {
				cls: "ui-grid-toolbar",
				items: [{
					type: "button",
					cls: "blue",
					style: "margin:1px 8px 0px 0px;",
					label: 新增,
					group: "ad",
					render: function (dom) {
						qhandleAdd();
					}
				}, {
					type: "button",
					cls: "red",
					style: "margin:1px 8px 0px 0px;",
					group: "ad",
					label: 删除,
					render: function (dom) {
						qhandleDelete();
					}
				}]
			}
		} else {
			quickGridOptions.toolbar = {
				cls: "ui-grid-toolbar",
				items: [{
					type: "<span class='title'>" + 请检查数据源配置 + "</span>"
				}]
			}
		}
	} else {
		isCheckbox = false;
		gridDisabled = "disabled";
		hiddenFlag = true;
		editorFlag = false;
	}
	quickGridOptionsColModel.push({
		title: 标题 + "(<font color=red>*</font>)",
		width: 152,
		editable: editorFlag,
		dataType: "string",
		align: "left",
		showText: true,
		dataIndx: "SHOWNAME",
		getEditCellData: saveCell
	}, {
		title: 值 + "(<font color=red>*</font>)",
		width: 113,
		dataType: "string",
		align: "center",
		dataIndx: "SCOPE",
		editable: editorFlag,
		editor: function (ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			var dataCell = $.trim(data[rowIndx][colIndx]);
			// 编辑前判断是否可编辑
			var rowid = data[rowIndx]["ID"];
			// 编辑行所在flagId值
			if (rowid != '0') {// 逻辑判断，设置单元编辑框是只读还是可编辑
				qgrid.awsGrid("quitEditMode");
			} else {
				if (columnName != '') {
					var str = "";
					for (var i = 0; i < conditiontype.length; i++) {
						var conditiontypeArray = conditiontype[i];
						str += "<option value='" + conditiontypeArray[0] + "' " + (conditiontypeArray[0] == dataCell ? 'selected' : '') + ">" + conditiontypeArray[1] + "</option>";
					}
					var $sel = $("<select style='width:100%;outline:none;border:1px solid transparent;padding:2px 0px' onblur='blurselectqgrid()' onchange='changeValueSelect(this," + rowIndx + ")'>" + str + "</select>").appendTo($cell);
				}
			}
		},
		getEditCellData: saveCell2,
		render: function (ui) {
			var rowData = ui.rowData, dataIndx = ui.dataIndx, cellData = rowData[dataIndx];
			var showtitle = "";
			if (cellData == "fixed") {
				showtitle = 固定值;
			} else if (cellData == "scope") {
				showtitle = 范围值;
			} else if (cellData == "sql") {
				showtitle = 常规SQL;
			} else if (cellData == "treesql") {
				showtitle = 树形SQL;
			} else if (cellData == 0) {
				showtitle = 请选择 + "...";
			}
			return "<div>" + showtitle + "</div>";
		}
	}, {
		title: 组 + "(<font color=red>*</font>)",
		width: 100,
		align: "center",
		dataIndx: "GROUP",
		showText: true,
		editable: isCheckbox,
		getEditCellData: saveCell
	}, {
		title: 配置 + "(<font color=red>*</font>)",
		width: 94,
		dataType: "string",
		align: "center",
		dataIndx: "PZ",
		editable: false,
		render: function (ui) {
			var rowData = ui.rowData, dataIndx = ui.dataIndx, cellData = rowData[dataIndx];
			var showbutton = "";
			var data = rowData['RULES'];
			if (data != "") {
				showbutton = "<input  class= 'button small' type='button' value='" + 修改配置 + "' onclick='openConfiguration(" + ui.rowIndx + "," + ui.colIndx + ")'>";
			} else {
				showbutton = "<input  class= 'button small' type='button' value='" + 新增配置 + "' onclick='openConfiguration(" + ui.rowIndx + "," + ui.colIndx + ")'>";
			}
			return showbutton;
		}
	}, {
		title: 业务条件规则,
		width: 275,
		dataType: "string",
		align: "center",
		dataIndx: "RULES",
		hidden: true
	}, {
		title: 展示形式,
		width: 105,
		dataType: "string",
		align: "center",
		dataIndx: "POSITIONTYPE",
		editable: editorFlag,
		editor: function (ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			var dataCell = $.trim(data[rowIndx][colIndx]);
			var str = "";
			var scope = data[rowIndx]["SCOPE"];
			for (var i = 0; i < positiontype.length; i++) {
				var positiontypeArray = positiontype[i];
				if ((scope != "scope" && scope != "fixed" && positiontypeArray[0] == "button") || (scope == "treesql" && positiontypeArray[0] != "tree")) {
					continue;
				}
				if( positiontypeArray[0] == "button" && parent.dwType == 2 && parent.dwReportType_default == 3){
					//图形报表暂不支持
					continue;
				}
				str += "<option value='" + positiontypeArray[0] + "' " + (positiontypeArray[0] == dataCell ? 'selected' : '') + ">" + positiontypeArray[1] + "</option>";
			}
			var $sel = $("<select style='width:100%;outline:none;border:1px solid transparent;padding:2px 0px'  onblur='blurselectqgrid()'  >" + str + "</select>").appendTo($cell);
		},
		getEditCellData: saveCell,
		render: function (ui) {
			var rowData = ui.rowData, dataIndx = ui.dataIndx, cellData = rowData[dataIndx];
			var showtitle = "";
			if (cellData == "flat") {
				showtitle = 顺序展示;
			} else if (cellData == "tree") {
				showtitle = 导航树展示;
			} else if (cellData == "button") {
				showtitle = 标签展示;
			}
			return showtitle;
		}
	}, {
		title: 顺序展示时的位置,
		width: 70,
		dataType: "string",
		align: "center",
		dataIndx: "POSITION",
		hidden: true,
		editable: editorFlag,
		editor: function (ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			var dataCell = $.trim(data[rowIndx][colIndx]);
			var str = "";
			for (var i = 0; i < position.length; i++) {
				var positionArray = position[i];
				str += "<option value='" + positionArray[0] + "' " + (positionArray[0] == dataCell ? 'selected' : '') + ">" + positionArray[1] + "</option>";
			}
			var $sel = $("<select id='POSITIONID' style='width:100%;outline:none;border:1px solid transparent;padding:2px 0px'>" + str + "</select>").appendTo($cell);
		},
		getEditCellData: saveCell,
		render: function (ui) {
			var rowData = ui.rowData, dataIndx = ui.dataIndx, cellData = rowData[dataIndx];
			var showtitle = "";
			if (cellData == "up") {
				showtitle = 顺序展示时展示在列表上方区域;
			} else if (cellData == "left") {
				showtitle = 顺序展示时展示在列表左侧区域;
			}
			return showtitle;
		}
	}, {
		title: 授权,
		width: 76,
		dataType: "string",
		align: "center",
		dataIndx: "AC",
		hidden: false,
		editable: false,
		render: function (ui) {
			var rowData = ui.rowData, dataIndx = ui.dataIndx, cellData = rowData[dataIndx];
			if (cellData == "") {
				return "<a href='#' onclick=\"openAc('" + rowData['ID'] + "');return false;\">" + 授权 + "</a>";
			} else {
				return "<a href='#' onclick=\"openAc('" + rowData['ID'] + "');return false;\" title='" + 点击查看权限 + "'>" + 已授权 + "</a>";
			}
		}
	}, {
		dataType: "string",
		dataIndx: "ID",
		hidden: true
	}, {
		dataType: "string",
		dataIndx: "TREECONFIG",
		hidden: true
	}, {
		dataType: "string",
		dataIndx: "ORDERINDEX",
		hidden: true
	});
	quickGridOptions.colModel = quickGridOptionsColModel;
	quickGridOptions.dataModel = {
		location: "remote",
		dataType: "JSON",
		method: "POST",
		filterIndx: "",
		filterValue: "",
		sorting: "local",
		sortIndx: "ORDERINDEX",
		sortDir: "up",
		getUrl: function () {
			return {
				url: "./jd",
				data: {
					cmd: "CONSOLE_M_DW_DESIGN_SEARCHER_JSON",
					sid: sessionId,
					appId: $("#appId").val(),
					type: "COND",
					dwViewId: $("#dwViewId", parent.window.document).val(),
					processGroupId: $("#processGroupId", parent.window.document).val(),
					processGroupName: $("#processGroupName", parent.window.document).val(),
					ccid: $("#toolBarId", parent.window.document).val()
				}
			};
		},
		getData: function (dataJSON) {
			return {
				data: dataJSON
			};
		}
	};
	qgrid = $("#quick_grid").awsGrid(quickGridOptions);
	qgrid.on("awsgridrowselect", function (evt, ui) {
		var rowIndx = ui.rowIndx, data = ui.dataModel.data;
		data[rowIndx][1] = true;
		qgrid.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: 1
		});
	});
	qgrid.on("awsgridrowunselect", function (evt, ui) {
		var rowIndx = ui.rowIndx, data = ui.dataModel.data;
		data[rowIndx][1] = false;
		qgrid.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: 1
		});
	});
	qgrid.on("awsgridcellclick", function (evt, ui) {
		var rowIndx = ui.rowIndx, colIndx = ui.colIndx, column = ui.column, dataModel = ui.dataModel, data = dataModel.data;
		var check = ui.$td.find("input[type=checkbox]");
		if (column && column.dataIndx == 1) {
			if (data[rowIndx]["selectedRow"]) {
				qgrid.awsGrid("selection", {
					type: 'row',
					method: 'remove',
					rowIndx: rowIndx
				});
			} else {
				qgrid.awsGrid("selection", {
					type: 'row',
					method: 'add',
					rowIndx: rowIndx
				});
			}
			evt.stopPropagation();
			return false;
		}
	});
	// 退出编辑状态时的事件(修改显示)
	qgrid.on("awsgridquiteditmode", function (evt, ui) {
		if (evt.keyCode != 27 && evt.keyCode != 9) {
			qgrid.awsGrid("saveEditCell");
		}
	});
	qgrid.awsGrid("option", "rowDragCallback", function (source, target) {
		qgrid.awsGrid("quitEditMode");
		return true;
	});
	qgrid.awsGrid("option", "rowDragSuccessCallback", function (source, target) {
		var data = qgrid.awsGrid("option").dataModel.data;
		var n = 1;
		for (var i = 0; i < data.length; i++) {
			data[i]['ORDERINDEX'] = n++;
			qgrid.awsGrid("setEditData", data[i]);
		}
		return true;
	});
}

function initGrid() {
	var ishorizontal = false;
	var gridOptions = {
		width: "100%",
		height: gridHeight + 16,
		flexHeight: false, // 与height互斥 默认false
		scrollModel: {
			horizontal: true,
			vertical: true
		},
		freezeCols: 1,
		sortable: false,
		topVisible: false,
		bottomVisible: false,
		editable: true,
		rowDrag: !window.isReadOnlyAppAuth
	};
	var isCheckbox = true;
	var gridDisabled = "";
	var gridOptionsColModel = [];
	var hiddenFlag = false;
	if (!window.isReadOnlyAppAuth) {
		gridOptionsColModel.push({
			title: "",
			dataIndx: 1,
			checkbox: true,
			id: "ck_parent",
			resizable: false,
			align: "center",
			width: 30
		});
		if (columnName != "") {
			gridOptions.toolbar = {
				cls: "ui-grid-toolbar",
				items: [{
					type: "button",
					cls: "blue",
					style: "margin:1px 8px 0px 0px;",
					label: 新增,
					group: "ad",
					render: function (dom) {
						handleAdd();
					}
				}, {
					type: "button",
					cls: "red",
					style: "margin:1px 8px 0px 0px;",
					label: 删除,
					group: "ad",
					render: function (dom) {
						handleDelete();
					}
				}]
			}
		} else {
			gridOptions.toolbar = {
				cls: "ui-grid-toolbar",
				items: [{
					type: "<span class='title'>" + 请检查数据源配置 + "</span>"
				}]
			}
		}
	} else {
		isCheckbox = false;
		gridDisabled = "disabled";
		hiddenFlag = true;
	}
	gridOptionsColModel.push({
		title: 列名称,
		width: 120,
		dataType: "string",
		align: "left",
		dataIndx: "FIELD",
		editable: isCheckbox,
		editor: function (ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			var rowid = data[rowIndx]["ID"];
			var cellData = data[rowIndx][colIndx];
			// 编辑行所在flagId值
			if (rowid != '0') {// 逻辑判断，设置单元编辑框是只读还是可编辑
				grid.awsGrid("quitEditMode");
			} else {
				if (columnName != '') {
					var str = "";
					for (var i = 0; i < columnName.length; i++) {
						var columnNameArray = columnName[i];
						str += "<option value='" + columnNameArray[1] + "' " + (cellData == columnNameArray[1] ? "selected" : "") + ">" + columnNameArray[0] + "</option>";
					}
					var value = cellData;
					var $sel = $("<select style='width:100%;outline:none;border:1px solid transparent;padding:2px 0px' onblur='blurselectgrid()' >" + str + "</select>");
					$sel.off("change").on("change", function (evt) {
						changeColumnName(this, value, rowIndx);
					})
					$sel.appendTo($cell);
				} else {
					$("<input type='text' />").appendTo($cell)
				}
			}
		},
		getEditCellData: saveCell2
	}, {
		title: 显示名称,
		width: 120,
		dataType: "string",
		align: "left",
		dataIndx: "LABEL",
		showText: true,
		editable: isCheckbox,
		render: function (ui) {
			var rowData = ui.rowData, dataIndx = ui.dataIndx, cellData = rowData[dataIndx], rowIndx = ui.rowIndx;
			return (typeof cellData == 'object' ? JSON.stringify(cellData) : cellData);
		},
		getEditCellData: saveCell
	}, {
		title: 关系,
		width: 57,
		dataType: "string",
		align: "center",
		dataIndx: "RSHIP",
		editable: isCheckbox,
		editor: function (ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			var dataCell = $.trim(data[rowIndx][colIndx]);
			if (rowIndx == 0) {
				grid.awsGrid("quitEditMode");
			} else {
				// 外部编辑开关接口
				cellIsCanEdit(data[rowIndx], colIndx, $cell);
				var str = "";
				for (var i = 0; i < relationship.length; i++) {
					var relationshipArray = relationship[i];
					str += "<option value='" + relationshipArray[0] + "' " + (relationshipArray[0] == dataCell ? 'selected' : '') + ">" + relationshipArray[1] + "</option>";
				}
				var $sel = $("<select " + gridDisabled + " onblur='blurselectgrid()' style='width:100%;outline:none;border:1px solid transparent;padding:2px 0px'>" + str + "</select>").appendTo($cell);
			}
		},
		getEditCellData: saveCell3,
		render: function (ui) {
			var rowData = ui.rowData, dataIndx = ui.dataIndx, value = rowData[dataIndx];
			var showtitle = "";
			if (ui.rowIndx == 0) {
				return '';
			}
			for (var i = 0; i < relationship.length; i++) {
				var relationshipArray = relationship[i];
				if (relationshipArray[0] == value) {
					showtitle = relationshipArray[1];
					break;
				}
			}
			return showtitle;
		}
	}, {
		title: 比较方式,
		width: 90,
		dataType: "string",
		align: "center",
		dataIndx: "COMPARETYPE",
		editable: isCheckbox,
		editor: function (ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			var dataCell = $.trim(data[rowIndx][colIndx]);
			// 外部编辑开关接口
			cellIsCanEdit(data[rowIndx], colIndx, $cell);
			var str = "";
			for (var i = 0; i < compareType.length; i++) {
				var compareTypeArray = compareType[i];
				str += "<option value='" + compareTypeArray[0] + "' " + (compareTypeArray[0] == dataCell ? 'selected' : '') + ">" + compareTypeArray[1] + "</option>";
			}
			var $sel = $("<select " + gridDisabled + " onblur='blurselectgrid()' style='width:100%;outline:none;border:1px solid transparent;padding:2px 0px'>" + str + "</select>").appendTo($cell);
		},
		getEditCellData: saveCell,
		render: function (ui) {
			var rowData = ui.rowData, dataIndx = ui.dataIndx, value = rowData[dataIndx];
			var showtitle = "";
			for (var i = 0; i < compareType.length; i++) {
				var compareTypeArray = compareType[i];
				if (compareTypeArray[0] == value) {
					showtitle = compareTypeArray[1];
					break;
				}
			}
			return showtitle;
		}
	}, {
		title: 类型,
		width: 85,
		dataType: "string",
		align: "center",
		dataIndx: "UINAME",
		hidden: false,
		editable: isCheckbox,
		render: function (ui) {
			var rowData = ui.rowData, dataIndx = ui.dataIndx, cellData = rowData[dataIndx], rowIndx = ui.rowIndx;
			for (var i = 0; i < uiName.length; i++) {
				var uiNameArray = uiName[i];
				if (cellData == uiNameArray[0] || cellData == uiNameArray[2]) { //1是国际化的，2是兼容旧（中文）
					return uiNameArray[1];
				}
			}
			return cellData;
		},
		editor: function (ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			var dataCell = $.trim(data[rowIndx][colIndx]);
			// 外部编辑开关接口
			cellIsCanEdit(data[rowIndx], colIndx, $cell);
			var str = "";
			for (var i = 0; i < uiName.length; i++) {
				var uiNameArray = uiName[i];
				str += "<option value='" + uiNameArray[0] + "' " + (uiNameArray[0] == dataCell ? 'selected' : '') + ">" + uiNameArray[1] + "</option>";
			}
			var $sel = $("<select " + gridDisabled + " onblur='blurselectgrid()' style='width:100%;outline:none;border:1px solid transparent;padding:2px 0px'>" + str + "</select>").appendTo($cell);
		},
		getEditCellData: saveCell
	}, {
		title: UI组件,
		width: 101,
		dataType: "string",
		align: "center",
		dataIndx: "UICOMPONET",
		editable: isCheckbox,
		editor: function (ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			var dataCell = $.trim(data[rowIndx][colIndx]);
			var str = "";
			for (var i = 0; i < uiComponent.length; i++) {
				var uiComponentArray = uiComponent[i];
				str += "<option value='" + uiComponentArray[0] + "' " + (uiComponentArray[0] == dataCell ? 'selected' : '') + ">" + uiComponentArray[1] + "</option>";
			}
			var $sel = $("<select " + gridDisabled + " onblur='blurselectgrid()' style='width:100%;outline:none;border:1px solid transparent;padding:2px 0px' onchange=\"setUIComponentValueNull(" + rowIndx + ",'" + colIndx + "',this.value)\">" + str + "</select>").appendTo($cell);
		},
		render: function (ui) {
			var rowData = ui.rowData, dataIndx = ui.dataIndx, cellData = rowData[dataIndx], rowIndx = ui.rowIndx;
			if (cellData == "范围" || cellData == "级联") {
				closeCellEdit(rowIndx, "COMPARETYPE");
				closeCellEdit(rowIndx, "UIDEFAULT");
			} else {
				openCellEdit(rowIndx, "COMPARETYPE");
				openCellEdit(rowIndx, "UIDEFAULT");
			}
			for (var i = 0; i < uiComponent.length; i++) {
				var uiComponentArray = uiComponent[i];
				if (uiComponentArray[0] == cellData) {
					return uiComponentArray[1];
				}
			}
			return cellData;
		},
		getEditCellData: saveCell
	}, {
		title: 默认值,
		width: 144,
		dataType: "string",
		align: "center",
		showText: true,
		dataIndx: "UIDEFAULT",
		editable: isCheckbox,
		render: function (ui) {
			var rowData = ui.rowData, dataIndx = ui.dataIndx, cellData = rowData[dataIndx], rowIndx = ui.rowIndx;
			return (typeof cellData == 'object' ? JSON.stringify(cellData) : cellData);
		},
		editor: function (ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			// 外部编辑开关接口
			cellIsCanEdit(data[rowIndx], colIndx, $cell);
			var input = $("<input type='text' value=\"" + data[rowIndx][colIndx].replace(/"/g, "&quot;") + "\" style='padding:2px;border:0;vertical-align:bottom;width:90%;outline:none;'/>");
			var $sel = input.appendTo($cell);
			input.atFormula({
				sid: frmMain.sid.value,
				width: 400,
				height: 150
			});
			input.width(input.width() + 4);
		},
		getEditCellData: saveCell
	}, {
		title: 参考值配置,
		width: 84,
		dataType: "string",
		align: "center",
		dataIndx: "UIREFCFG",
		editable: false,
		render: function (ui) {
			var rowData = ui.rowData, dataIndx = ui.dataIndx, rowIndx = ui.rowIndx;
			var showbutton = "";
			var uicomponet = rowData['UICOMPONET'];
			var uiref = rowData['UIREF'];
			if (uicomponet == "文本" || uicomponet == "日期" || uicomponet == "日期时间" || uicomponet == "时间") {
				showbutton = "<input  class= 'button small' type='button' disabled='disabled' value='" + 配置 + "' style='color:gray;cursor:default'>";
			} else {
				var textshow = 配置;
				if (uiref != "") {
					textshow = 修改;
				}
				showbutton = "<input  class= 'button small' type='button' value='" + textshow + "' onclick='uiComponentConfig(" + rowIndx + ");'>";
			}
			return showbutton;
		}
	}, {
		title: "必填",
		width: 53,
		dataType: "string",
		align: "center",
		dataIndx: "required",
		resizable: false,
		render: function (ui) {
				return  "<input   type='checkbox' "+(ui.rowData.required == true ? "checked" : "")+"  row='"+ui.rowIndx+"' onclick='checkRequired(this)'>";
		},
		editable: false
	}, {
		title: 参考值,
		width: 106,
		dataType: "string",
		align: "center",
		dataIndx: "UIREF",
		hidden: true
	}, {
		title: 授权,
		width: 76,
		dataType: "string",
		align: "center",
		dataIndx: "AC",
		editable: false,
		render: function (ui) {
			var rowData = ui.rowData, dataIndx = ui.dataIndx, cellData = rowData[dataIndx];
			if (cellData == "") {
				return "<a href='#' onclick=\"openAc('" + rowData['ID'] + "');return false;\">" + 授权 + "</a>";
			} else {
				return "<a href='#' onclick=\"openAc('" + rowData['ID'] + "');return false;\" title='" + 点击查看权限 + "'>" + 已授权 + "</a>";
			}
		}
	}, {
		title: 唯一标识,
		width: 300,
		dataType: "string",
		align: "center",
		dataIndx: "ID",
		editable: true,
		editor: function (ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			var columnField = data[rowIndx]["ID"];
			$("<input type='text'  readonly=true value='" + columnField.toUpperCase() + "'/>").appendTo($cell);
			$(document).off("selectstart").on("selectstart", "input", function () {
				return true;
			});
		},
		getEditCellData: function (ui) {
			var $cell = ui.$cell;
			var value = $cell.children().val();
			return value.toLowerCase();
		},
		render: function (ui) {
			var rowData = ui.rowData, dataIndx = ui.dataIndx, cellData = rowData[dataIndx];
			if (cellData == null || cellData == "" || cellData == "0") {
				return "";
			} else {
				return "<font style=\"font-family:'Courier New'\">" + cellData + "</font>";
			}
		}
	}, {
		dataType: "string",
		align: "center",
		dataIndx: "ORDERINDEX",
		hidden: true
	});
	gridOptions.colModel = gridOptionsColModel;
	gridOptions.dataModel = {
		location: "remote",
		dataType: "JSON",
		method: "POST",
		filterIndx: "",
		filterValue: "",
		sorting: "local",
		sortIndx: "ORDERINDEX",
		sortDir: "up",
		getUrl: function () {
			return {
				url: "./jd",
				data: {
					cmd: "CONSOLE_M_DW_DESIGN_SEARCHER_JSON",
					sid: sessionId,
					appId: $("#appId").val(),
					type: "LIKECOND",
					dwViewId: $("#dwViewId", parent.window.document).val(),
					processGroupId: $("#processGroupId", parent.window.document).val(),
					processGroupName: $("#processGroupName", parent.window.document).val(),
					ccid: $("#toolBarId", parent.window.document).val()
				}
			};
		},
		getData: function (dataJSON) {
			return {
				data: dataJSON
			};
		}
	};
	grid = $("#advanced_grid").awsGrid(gridOptions);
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
	// 刷新后事件
	grid.on("awsgridrefresh", function (evt, ui) {
		var data = ui.data;
		for (var i = 0; i < data.length; i++) {
			if (data[i]['UICOMPONET'] == "范围" || data[i]['UICOMPONET'] == "级联") {
				closeCellEdit(i, "COMPARETYPE");
				closeCellEdit(i, "UIDEFAULT");
			}
		}
	});
	// 保存后事件
	grid.on("awsgridsaverefreshafter", function (evt, ui) {
		var data = ui.data, rowIndxPage = ui.rowIndxPage, dataIndx = ui.dataIndx, valjson = data[rowIndxPage][dataIndx];
		if (dataIndx == "FIELD") {
			var label = "";
			for (var i = 0; i < columnName.length; i++) {
				if (columnName[i][1] == data[rowIndxPage]["FIELD"]) {
					data[rowIndxPage]["LABEL"] = columnName[i][0].replace(/.*?\((.*)\)/, "$1").replace(/\[.*\]$/, "");
					break;
				}
			}
			grid.awsGrid("setEditData", data[rowIndxPage]);
			changeGridCell(grid, "LABEL", rowIndxPage, data[rowIndxPage]["LABEL"]);
			for (var i = 0; i < uiName.length; i++) {
				if (uiName[i][0] == data[rowIndxPage]["UINAME"]) {
					changeGridCell(grid, "UINAME", rowIndxPage, uiName[i][1]); //存储已经在onchange上
					break;
				}
			}
		}
	});
	// 退出编辑状态时的事件(修改显示)
	grid.on("awsgridquiteditmode", function (evt, ui) {
		if (evt.keyCode != 27 && evt.keyCode != 9) {
			grid.awsGrid("saveEditCell");
			grid.awsGrid("refreshCell", {
				rowIndx: ui.$td.parent().attr("pq-row-indx"),
				dataIndx: 'UIREFCFG'
			});
		}
	});
	grid.awsGrid("option", "rowDragCallback", function (source, target) {
		grid.awsGrid("quitEditMode");
		return true;
	});
	grid.awsGrid("option", "rowDragSuccessCallback", function (source, target) {
		var data = grid.awsGrid("option").dataModel.data;
		var n = 1;
		for (var i = 0; i < data.length; i++) {
			data[i]['ORDERINDEX'] = n++;
			grid.awsGrid("setEditData", data[i]);
		}
	});
}

function changeGridCell(grid, name, rowIndx, value) {
	grid.awsGrid("getCell", {
		rowIndxPage: rowIndx,
		colIndx: grid.awsGrid("getColIndxFromDataIndx", name)
	}).find("div").eq(0).text(value);
}

function changeValueSelect(obj, rowIndex) {
	var selectedValue = obj.value;
	var rowData = qgrid.awsGrid("getRowData", rowIndex);
	if (rowData["RULES"] != "" && rowData["RULES"] != null) {
		var oldScope = rowData["SCOPE"];
		awsui.MessageBox.confirm(提示, 此操作会删除此条信息现有配置是否继续, function () {
			rowData["RULES"] = "";
			qgrid.awsGrid("setEditData", rowData);
			qgrid.awsGrid("refreshCell", {
				rowIndx: rowIndex,
				dataIndx: 'PZ'
			});
		}, cancelS);
		
		function cancelS() {
			rowData['SCOPE'] = oldScope;
			qgrid.awsGrid("setEditData", rowData);
			qgrid.awsGrid("refreshCell", {
				rowIndx: rowIndex,
				dataIndx: 'SCOPE'
			});
		}
	}
	if (selectedValue == "treesql") {
		rowData['POSITIONTYPE'] = 'tree';
		rowData['POSITION'] = 'left';
		qgrid.awsGrid("setEditData", rowData);
		qgrid.awsGrid("refreshCell", {
			rowIndx: rowIndex,
			dataIndx: 'POSITIONTYPE'
		});
	} else if (rowData['POSITIONTYPE'] == 'button' && selectedValue != "scope" && selectedValue != "fixed") {
		rowData['POSITIONTYPE'] = 'flat';
		rowData['POSITION'] = 'left';
		qgrid.awsGrid("setEditData", rowData);
		qgrid.awsGrid("refreshCell", {
			rowIndx: rowIndex,
			dataIndx: 'POSITIONTYPE'
		});
	}
}

// 弹出业务规则 dialogy
function initNewWin(scop, c, cid, orderindex, istree) {
	var sqltype = scop;
	if (istree || sqltype == "treesql") {
		$("#bizConRuleDialog").attr("title", 业务条件规则 + "（" + 导航树 + "）");
	} else {
		$("#bizConRuleDialog").attr("title", 业务条件规则);
	}
	var iew = 0;
	var ieh = 0;
	if (isIE()) {
		iew = 0;
		ieh = 0;
	}
	var auto = autoWinSize();
	if (sqltype == "treesql") {
		$("#bizConRuleDialog").dialog({
			width: auto.width + iew,
			height: auto.height + ieh
		});
	} else if (sqltype == "sql") {
		$("#bizConRuleDialog").dialog({
			width: auto.width + iew,
			height: auto.height + ieh
		});
	} else {
		$("#bizConRuleDialog").dialog({
			width: auto.width + iew,
			height: auto.height + ieh
		});
	}
	var mform = document.getElementById('frmMain');
	mform.method = "post";
	mform.sid.value = parent.document.getElementById('sid').value;
	mform.cmd.value = "CONSOLE_M_DW_DESIGN_CFG_OPEN";
	mform.dwViewId.value = parent.document.getElementById('dwViewId').value;
	mform.scope.value = scop;
	mform.ccid.value = cid;
	mform.orderIndex.value = orderindex;
	mform.conditions.value = c;
	mform.istree.value = istree;
	mform.processGroupName.value = parent.document.getElementById('processGroupName').value;
	mform.processGroupId.value = parent.document.getElementById('processGroupId').value;
	mform.target = "bizConRuleFrame";
	mform.submit();
}

// 新建快速查询
function qhandleAdd() {
	var data = qgrid.awsGrid("option").dataModel.data;
	var newIndex = 0;
	if (typeof (data) != "undefined" && data.length != 0) {
		newIndex = data[data.length - 1]['ORDERINDEX'];
	}
	grid.awsGrid("quitEditMode");
	var newRowJson = {
		'SCOPE': '0',
		'GROUP': '',
		'SHOWNAME': '',
		'RULES': '',
		'POSITION': 'up',
		'POSITIONTYPE': 'flat',
		'TREECONFIG': '',
		'AC': '',
		'ID': '0',
		'ORDERINDEX': (newIndex + 1)
	};
	qgrid.awsGrid("addRow", newRowJson, "bottom");
}

function qhandleDelete() {
	var m = qgrid.awsGrid("getRows");
	if (m != null && m.length == 0) {
		$.simpleAlert(请选择要删除的行, "info", 2000);
		return false;
	}
	awsui.MessageBox.confirm(提示, 确定要删除选定的记录吗, function () {
		doQDelete();
	});
}

function handleAdd() {
	var data = grid.awsGrid("option").dataModel.data;
	var newIndex = 0;
	var newRowJson = {
		'FIELD': '',
		'LABEL': '',
		'COMPARETYPE': '=',
		'UINAME': 'TEXT',
		'UICOMPONET': '文本',
		'RSHIP': '',
		'UIDEFAULT': '',
		'UIREF': '',
		'required': 'false',
		'AC': '',
		'ID': '0',
		'ORDERINDEX': (newIndex + 1)
	};
	if (typeof (data) != "undefined" && data.length != 0) {
		newIndex = data[data.length - 1]['ORDERINDEX']
		newRowJson.ORDERINDEX = newIndex + 1;
		newRowJson.RSHIP = 'AND';
	}
	grid.awsGrid("quitEditMode");
	grid.awsGrid("addRow", newRowJson, "bottom");
}

function handleDelete() {
	var m = grid.awsGrid("getRows");
	if (m == null || m.length == 0) {
		$.simpleAlert(请选择要删除的行, "info", 2000);
		return false;
	}
	awsui.MessageBox.confirm(提示, 确定要删除选定的记录吗, function () {
		doDelete();
	});
}

function doDelete() {
	deleteRowWithNoAjax();
	var btn = getGridData(enmu.SELECT);
	var res = '{' + conditionType.LC + ':' + awsui.encode(btn) + '}';
	var params = {};
	params['conditions'] = res;
	params['cmd'] = 'CONSOLE_M_DW_DESIGN_SEARCHER_REMOVE';
	var htmlparams = getCommonParams();
	params['ccid'] = htmlparams.ccid;
	params['appId'] = htmlparams.appId;
	params['dwViewId'] = htmlparams.dwViewId;
	params['processGroupName'] = htmlparams.processGroupName;
	params['processGroupId'] = htmlparams.processGroupId;
	var callback = function () {
		var selectedRows = grid.awsGrid("getSelectedRow");
		grid.awsGrid("deleteRows", selectedRows, "local");
		$.simpleAlert(删除成功, 'ok', 2000);
		grid.awsGrid("refresh");
	}
	doAjax(params, callback);
}

// 快速查询删除
function doQDelete() {
	deleteQRowWithNoAjax();
	var btn = getQGridData(enmu.SELECT);
	var res = '{' + conditionType.C + ':' + awsui.encode(btn) + '}';
	var params = {};
	params['conditions'] = res;
	params['cmd'] = 'CONSOLE_M_DW_DESIGN_SEARCHERCON_REMOVE';
	var htmlparams = getCommonParams();
	params['ccid'] = htmlparams.ccid;
	params['appId'] = htmlparams.appId;
	params['dwViewId'] = htmlparams.dwViewId;
	params['processGroupName'] = htmlparams.processGroupName;
	params['processGroupId'] = htmlparams.processGroupId;
	var callback = function () {
		var selectedRows = qgrid.awsGrid("getSelectedRow");
		qgrid.awsGrid("deleteRows", selectedRows, "local");
		$.simpleAlert(删除成功, 'ok', 2000);
		qgrid.awsGrid("refresh");
	}
	doAjax(params, callback);
}

function handleSave() {
	grid.awsGrid("quitEditMode");
	qgrid.awsGrid("quitEditMode");
	var m = grid.awsGrid("getEditData");
	var q = qgrid.awsGrid("getEditData");
	if (m == null && q == null) {
		$.simpleAlert(没有修改数据, "info", 2000);
		return false;
	}
	$("#saveBtn").attr("disabled", true);
	$("#saveBtn").addClass("disable");
	var btn = getGridData(enmu.EDIT);
	var qtn = getQGridData(enmu.EDIT);
	debugger
	for (var i in btn) {
		var tempuir = btn[i]["UIREF"]
		btn[i]["UIREF"] = typeof tempuir == "object" ? escape(JSON.stringify(tempuir)) : escape(tempuir);
	}
	var res = {};
	res[conditionType.LC] = btn;
	res = JSON.stringify(res);
	// 验证"配置"
	var valiRu = validateRules();
	if (valiRu != "") {
		$.simpleAlert(valiRu, "info", 2000);
		$("#saveBtn").removeAttr("disabled");
		$("#saveBtn").removeClass("disable");
		return;
	}
	if (m != null && m.length > 0) {
		var callback = function (res) {
			$.simpleAlert(保存成功, 'ok', 2000);
			grid.awsGrid("refreshDataAndView");
			$("#saveBtn").removeAttr("disabled");
			$("#saveBtn").removeClass("disable");
		}
		var params = {};
		debugger
		console.log(res);
		params['conditions'] = BASE64.encoder(res);
		params['cmd'] = 'CONSOLE_M_DW_DESIGN_SEARCHER_SAVE';
		var htmlparams = getCommonParams();
		params['ccid'] = htmlparams.ccid;
		params['appId'] = htmlparams.appId;
		params['dwViewId'] = htmlparams.dwViewId;
		params['processGroupName'] = htmlparams.processGroupName;
		params['processGroupId'] = htmlparams.processGroupId;
		doAjax(params, callback);
	}
	// 快速查询
	// 验证”值“列
	var valiSc = validateScope();
	if (valiSc != "") {
		$.simpleAlert(valiSc, "info", 2000);
		$("#saveBtn").removeAttr("disabled");
		$("#saveBtn").removeClass("disable");
		return;
	}
	// 验证"组"
	var valiGr = validateGroup();
	if (valiGr != "") {
		$.simpleAlert(valiGr, "info", 2000);
		$("#saveBtn").removeAttr("disabled");
		$("#saveBtn").removeClass("disable");
		return;
	}
	var qres = {};
	qres[conditionType.C] = qtn;
	for (var i in qtn) {
		var temprule = qtn[i]["RULES"]
		qtn[i]["RULES"] = typeof temprule == "object" ? temprule : unescape(temprule);
	}
	qres = JSON.stringify(qres);
	if (q != null && q.length > 0) {
		var qcallback = function () {
			$.simpleAlert(保存成功, 'ok', 2000);
			qgrid.awsGrid("refreshDataAndView");
			$("#saveBtn").removeAttr("disabled");
			$("#saveBtn").removeClass("disable");
		}
		var qparams = {};
		qparams['conditions'] = qres;
		qparams['cmd'] = 'CONSOLE_M_DW_DESIGN_SEARCHERCON_SAVE';
		var htmlparams = getCommonParams();
		qparams['ccid'] = htmlparams.ccid;
		qparams['appId'] = htmlparams.appId;
		qparams['dwViewId'] = htmlparams.dwViewId;
		qparams['processGroupName'] = htmlparams.processGroupName;
		qparams['processGroupId'] = htmlparams.processGroupId;
		doAjax(qparams, qcallback);
	}
}

// 快速查询 删除
function deleteQRowWithNoAjax() {
	var selectedRows = qgrid.awsGrid("getSelectedRow");
	for (var i = 0; i < selectedRows.length; i++) {
		var selectedRow = selectedRows[i];
		if (selectedRow['ID'] == '') {
			qgrid.awsGrid("deleteRows", selectedRow, "local");
		}
	}
}

function deleteRowWithNoAjax() {
	var selectedRows = grid.awsGrid("getSelectedRow");
	var deletedNum = 0;
	for (var i = 0; i < selectedRows.length; i++) {
		var selectedRow = selectedRows[i];
		if (selectedRow['ID'] == '') {
			grid.awsGrid("deleteRows", selectedRow);
		}
	}
}

/**
 * type:edit/select
 */
function getGridData(type) {
	var btns = [];
	var btn;
	if (type == enmu.EDIT) {
		var $tr = grid.awsGrid("getEditData");
		if ($tr != null) {
			for (var i = 0; i < $tr.length; i++) {
				var v = $tr[i];
				if (typeof v == 'object') {
					btns.push(getValueFromRecoder(v));
				} else {
					btns.push(getValueFromRecoder(awsui.decode(v)));
				}
			}
		}
	} else if (type == enmu.SELECT) {
		var selecteds = grid.awsGrid("getRows");
		if (selecteds != null) {
			for (i = 0; i < selecteds.length; i++) {
				var v = selecteds[i];
				if (typeof v == 'object') {
					btns.push(getValueFromRecoder(v));
				} else {
					btns.push(getValueFromRecoder(awsui.decode(v)));
				}
			}
		}
	}
	return btns;
}

// 快速查询
function getQGridData(type) {
	var btns = [];
	var btn;
	if (type == enmu.EDIT) {
		var $tr = qgrid.awsGrid("getEditData");
		if ($tr != null) {
			for (var i = 0; i < $tr.length; i++) {
				var v = $tr[i];
				if (typeof v == 'object') {
					btns.push(getQValueFromRecoder(v));
				} else {
					btns.push(getQValueFromRecoder(JSON.parse(v)));
				}
			}
		}
	} else if (type == enmu.SELECT) {
		var selecteds = qgrid.awsGrid("getRows");
		if (selecteds != null) {
			for (i = 0; i < selecteds.length; i++) {
				var v = selecteds[i];
				if (typeof v == 'object') {
					btns.push(getQValueFromRecoder(v));
				} else {
					btns.push(getQValueFromRecoder(JSON.parse(v)));
				}
			}
		}
	}
	return btns;
}

// 验证"值"列必填
function validateScope() {
	var error = "";
	var q = qgrid.awsGrid("getEditData");
	if (q != null) {
		for (var i = 0; i < q.length; i++) {
			var v = q[i];
			var scope = v['SCOPE'];
			if (scope == 0) {
				error += 范围查询 + " " + AWS_Searcher_第 + (v.rowIndx + 1) + AWS_Searcher_行 + "，" + 请选择 + "“" + 值 + "”" + 列 + "<br>";
			}
		}
	}
	return error;
}

// 验证"组"值必填
function validateGroup() {
	var error = "";
	var q = qgrid.awsGrid("getEditData");
	if (q != null) {
		for (var i = 0; i < q.length; i++) {
			var v = q[i];
			if (v['SHOWNAME'] == "") {
				error += 范围查询 + " " + AWS_Searcher_第 + (v.rowIndx + 1) + AWS_Searcher_行 + "，[" + 标题 + "]" + 不允许为空 + "<br>";
				continue;
			}
			if (/['"]/g.test(v['SHOWNAME'])) {
				error += 范围查询 + " " + AWS_Searcher_第 + (v.rowIndx + 1) + AWS_Searcher_行 + "，[" + 标题 + "]" + 不允许使用英文单引号或双引号 + "<br>";
				continue;
			}
			if (v['GROUP'] == "") {
				error += 范围查询 + " " + AWS_Searcher_第 + (v.rowIndx + 1) + AWS_Searcher_行 + "，[" + 组 + "]" + 不允许为空 + "<br>";
				
			}
		}
	}
	return error;
}

// 验证"规则"值必填
function validateRules() {
	var error = "";
	var q = qgrid.awsGrid("getEditData");
	if (q != null) {
		for (var i = 0; i < q.length; i++) {
			var v = q[i];
			var rules = v['RULES'];
			if (rules == "") {
				error += 范围查询 + " " + AWS_Searcher_第 + (v.rowIndx + 1) + AWS_Searcher_行 + "，" + 请填写 + "[" + 配置 + "]<br>";
			}
		}
	}
	var g = grid.awsGrid("getEditData");
	if (g != null) {
		for (var i = 0; i < g.length; i++) {
			var v = g[i], rules = v['UIREF'], c = v["UICOMPONET"];
			if ($.inArray(c, ["文本", "日期", "日期时间", "时间"]) < 0) {
				if (rules == "") {
					error += 条件查询 + " " + AWS_Searcher_第 + (v.rowIndx + 1) + AWS_Searcher_行 + "，" + 请填写 + "[" + 参考值配置 + "]<br>";
				}
			}
		}
	}
	return error;
}

function getValueFromRecoder(v) {
	var btn = {};
	btn['FIELD'] = v['FIELD'];
	btn['LABEL'] = v['LABEL'];
	btn['COMPARETYPE'] = v['COMPARETYPE'];
	btn['UINAME'] = v['UINAME'];
	btn['RSHIP'] = v['RSHIP'];
	btn['UIDEFAULT'] = v['UIDEFAULT'];
	btn['UICOMPONET'] = v['UICOMPONET'];
	btn['UIREF'] = v['UIREF'];
	btn['required'] = v['required'];
	btn['ID'] = v['ID'];
	btn['ORDERINDEX'] = v['ORDERINDEX'];
	return btn;
}

// 快速查询
function getQValueFromRecoder(v) {
	var btn = {};
	btn['SCOPE'] = v['SCOPE'];
	btn['GROUP'] = v['GROUP'];
	btn['SHOWNAME'] = v['SHOWNAME'];
	btn['RULES'] = v['RULES'];
	btn['POSITIONTYPE'] = v['POSITIONTYPE'];
	btn['TREECONFIG'] = v['TREECONFIG'];
	if (v['POSITIONTYPE'] == "tree") {
		btn['POSITION'] = "left";
	} else {
		btn['POSITION'] = "up";
	}
	btn['AC'] = v['AC'];
	btn['ID'] = v['ID'];
	btn['ORDERINDEX'] = v['ORDERINDEX'];
	return btn;
}

function doAjax(params, callback) {
	if (!params)
		return;
	params['sid'] = sessionId;
	awsui.ajax.request({
		url: './jd',
		type: 'POST',
		data: params,
		alert: false,
		success: function (ro) {
			if (ro.result == "ok") {
				if (callback)
					callback();
			} else {
				var msg = ro.msg;
				if (ro.data && ro.data.desc) {
					msg += "\n" + ro.data.desc;
				}
				$.simpleAlert(msg, "error", 2000);
				setTimeout(function () {
					parent.errorAfertRefresh(msg, window);
				}, 2000);
			}
		}
	});
}

function getCommonParams() {
	var params = {};
	params['ccid'] = parent.$('#searcherId').val();
	params['dwViewId'] = parent.$('#dwViewId').val();
	params['processGroupName'] = parent.$('#processGroupName').val();
	params['processGroupId'] = parent.$('#processGroupId').val();
	params['appId'] = $('#appId').val();
	return params;
}

function encodeUrl(url) {
	return encodeURI(url);
}

/**
 * ui组件配置dailog
 */
function uiComponentConfig(rowIndx) {
	grid.awsGrid("undoSetGridFocus");
	grid.awsGrid("quitEditMode");
	var selections = grid.awsGrid("getRowData", rowIndx);
	openUiComponentConfigDailog(selections, rowIndx);
}

function setUIComponnetValue(displaySql) {
	var selections = grid.awsGrid("getSelectedRow");
	for (var i = 0; i < selections.length; i++) {
		var record = selections[i];
		if (record != null) {
			record['UIREF'] = displaySql;
			grid.awsGrid("setEditData", record);
		} else {
			$.simpleAlert(请选择数据记录, "info", 2000);
			return false;
		}
	}
}

// 打开UI配置对话框
function openUiComponentConfigDailog(selections, rowIndex) {
	if (isUIComponentSetting(selections['UICOMPONET'])) {
		var rule = selections['UIREF'];
		var postrule = typeof (rule) == "string" ? rule : JSON.stringify(rule);
		var buttons = [{
			text: 保存,
			cls: "blue",
			handler: function () {
				if (selections['UICOMPONET'] == "树形数据字典") {
					var treeConfig = FrmDialog.win().UIConfig.configJson();
					if (treeConfig.error) {
						$.simpleAlert(treeConfig.error, "info", 2000);
						return;
					}
					var rowData = grid.awsGrid("getRowData", rowIndex);
					rowData["UIREF"] = treeConfig;
					grid.awsGrid("setEditData", rowData);
					grid.awsGrid("refreshCell", {
						rowIndx: rowIndex,
						dataIndx: 'UIREFCFG'
					});
					FrmDialog.close();
				} else if (selections['UICOMPONET'] == "地址簿") {
					if (getAddressConfig(selections)) {
						grid.awsGrid("refreshCell", {
							rowIndx: rowIndex,
							dataIndx: 'UIREFCFG'
						});
						FrmDialog.close();
					}
				} else {
					FrmDialog.win().saveConfig(selections);
				}
				grid.awsGrid("refreshCell", {
					rowIndx: rowIndex,
					dataIndx: 'UIREFCFG'
				});
			}
		}, {
			text: 关闭,
			handler: function () {
				FrmDialog.close();
			}
		}]
		var width;
		var height;
		if (selections['UICOMPONET'] == "级联") {
			var autoWin = autoWinSize();
			width = autoWin.width;
			height = autoWin.height;
		} else if (selections['UICOMPONET'] == "地址簿") {
			width = 570;
			height = 390;
		} else if (selections['UICOMPONET'] == "范围") {
			width = 594;
			height = 390;
		} else if (selections['UICOMPONET'] == "树形数据字典") {
			var rowData = grid.awsGrid("getRowData", rowIndex);
			if (postrule == "") {
				postrule = "{\"fillBackFields\":\"" + rowData["FIELD"] + rowData["ID"].toUpperCase() + "\"}";
			}
			width = 616;
			height = 410;
		} else {
			width = 550;
			height = selections['UICOMPONET'] == "数据字典" ? 270 : 380;
		}
		postrule = escape(postrule);
		var i18n = selections['UICOMPONET'];
		for (var i = 0; i < uiComponent.length; i++) {
			var uiComponentArray = uiComponent[i];
			if (uiComponentArray[0] == i18n) {
				i18n = uiComponentArray[1];
				break;
			}
		}
		FrmDialog.open({
			width: width,
			height: height,
			buttons: buttons,
			url: './w',
			title: i18n + " " + 参考值配置,
			data: {
				uiRef: postrule,
				cmd: 'CONSOLE_M_DW_DESIGN_SEARCHER_UICONFIG',
				sid: $("#sid").val(),
				appId: $("#appId").val(),
				uiComponent: selections['UICOMPONET'],
				tableName: $("#tableName").val()
			},
			id: "uiConfigDialog"
		});
	}
}

function getUINameofSelects(grid) {
	var selections = grid.awsGrid("getSelectedRow");
	var selectedType = selections[0]['LABEL'];
	var data = grid.awsGrid("option").dataModel.data;
	var rowIndex = data.length;
	// grid的行数
	var selectUI = '';
	for (var i = 0; i < rowIndex; i++) {
		record = data[i];
		var uiName = record['UICOMPONET'];
		if (selectedType == record['fieldName'])
			continue;
		if ('列表' == uiName) {
			selectUI += record['LABEL'] + ':';
		}
	}
	return selectUI;
}

// 判断是否合法的UI类型
function isUIComponentSetting(displayType) {
	switch (displayType) {
		case '列表':
			return true;
		case '数据字典':
			return true;
		case '范围':
			return true;
		case '级联':
			return true;
		case '地址簿':
			return true;
		case '复选组':
			return true;
		case '树形数据字典':
			return true;
		default:
			return false;
	}
}

function setUIComponentValueNull(rowIndx, colIndx, value) {
	var record = grid.awsGrid("getSelectedRow")[0];
	if (record != null) {
		record['UIREF'] = '';
		grid.awsGrid("setEditData", record);
	}
	grid.awsGrid("refreshCell", {
		rowIndx: rowIndx,
		dataIndx: 'UIREFCFG'
	});
	if (value == "范围" || value == "级联") {
		closeCellEdit(rowIndx, "COMPARETYPE");
		closeCellEdit(rowIndx, "UIDEFAULT");
	} else {
		openCellEdit(rowIndx, "COMPARETYPE");
		openCellEdit(rowIndx, "UIDEFAULT");
	}
}

// 打开配置
function openConfiguration(rowIndex, columnIndex) {
	qgrid.awsGrid("quitEditMode");
	var data = qgrid.awsGrid("option").dataModel.data;
	var r = data[rowIndex];
	document.getElementById('rowindex').value = rowIndex;
	var scop = r["SCOPE"];
	var istree = r["POSITIONTYPE"] == "tree" ? true : false;
	if (scop != 0) {
		var c = r["RULES"];
		c = typeof (c) == "object" ? JSON.stringify(c) : unescape(c);
		var ccid = r["ID"];
		var orid = r["ORDERINDEX"];
		initNewWin(scop, c, ccid, orid, istree);
	} else {
		$.simpleAlert(请选择 + "[" + 值 + "]", "info", 2000);
		return false;
	}
}

function changeColumnName(obj, value, rowIndex) {
	var rowData = grid.awsGrid("getRowData", rowIndex);
	var selectedIndex = obj.selectedIndex;
	var text = obj.options[selectedIndex].text;
	var value = obj.options[selectedIndex].value;
	if (text.indexOf("[" + 列已经隐藏 + "]") > -1) {
		obj.value = value;
		$.simpleAlert(该列已经隐藏参与查询会不起作用请重新设置, "info", 2000);
		return false;
	}
	var selectedValue = obj.value;
	for (var i = 0; i < columnType.length; i++) {
		try {
			if (columnType[i][0] == selectedValue) {
				var type = columnType[i][1];
				if ('备注' == type) {
					type = '文本';
				}
				var data = grid.awsGrid("option").dataModel.data;
				var record = data[rowIndex];
				record["UINAME"] = type;
				grid.awsGrid("setEditData", record);
			}
		} catch (e) {
		}
	}
	var label = text;
	if (label.indexOf("[") > -1) {
		label = label.substring(0, label.indexOf("["));
	}
	if (label.indexOf("(") > -1) {
		label = label.substring(label.indexOf("(") + 1, label.length - 1);
	}
	var data = grid.awsGrid("option").dataModel.data;
	var record = data[rowIndex];
	record['LABEL'] = label;
	record['ID'] = "0";
	grid.awsGrid("setEditData", record);
}

var saveCell = function (ui) {
	var $cell = ui.$cell;
	return $cell.children().val();
}
var saveCell2 = function (ui) {
	var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, dataIndx = ui.dataIndx;
	var rowid = data[rowIndx]["ID"];
	if (rowid != "0") {
		var cellData = data[rowIndx][dataIndx];
		return cellData;
	}
	var rval = $cell.children().val();
	return rval;
}
var saveCell3 = function (ui) {
	var $cell = ui.$cell, rowIndx = ui.rowIndxPage;
	if (rowIndx == 0) {
		return "";
	}
	return $cell.children().val();
}

// 配置是否能编辑的外部开关
function cellIsCanEdit(rowData, dataIndx, tdcell) {
	if (rowData[dataIndx + "_closeEdit"]) {
		var $sel = $("<input type='text' value='" + rowData[dataIndx] + "'/>").appendTo(tdcell);
		grid.awsGrid("quitEditMode");
	}
}

// 对单元格修改进行关闭
function closeCellEdit(rowIndx, dataIndx) {
	var colIndx = grid.awsGrid("getColIndxFromDataIndx", dataIndx);
	var td = grid.awsGrid("getCell", {
		rowIndx: rowIndx,
		colIndx: colIndx
	});
	$(td).css("color", "gray");
	var rowData = grid.awsGrid("getRowData", rowIndx);
	rowData[dataIndx + "_closeEdit"] = true;
	// grid.awsGrid("setEditData", rowData);
}

// 对单元格修改进行打开
function openCellEdit(rowIndx, dataIndx) {
	var colIndx = grid.awsGrid("getColIndxFromDataIndx", dataIndx);
	var td = grid.awsGrid("getCell", {
		rowIndx: rowIndx,
		colIndx: colIndx
	});
	$(td).css("color", "black");
	var rowData = grid.awsGrid("getRowData", rowIndx);
	rowData[dataIndx + "_closeEdit"] = false;
	// grid.awsGrid("setEditData", rowData);
}

function openAc(id, title) {
	grid.awsGrid("undoSetGridFocus");
	if (id == 0 || id == "") {
		$.simpleAlert(请填写数据并保存后再授权, "info", 2000);
		return;
	}
	if (title == undefined) {
		title = 限定访问范围;
	}
	var winSize = autoWinSize();
	var width = winSize.width < 640 ? 640 : winSize.width;
	parent.FrmDialog.open({
		title: title,
		closable: false,
		width: width,
		height: 410,
		onClose: function () {
			qgrid.awsGrid("refreshDataAndView");
			grid.awsGrid("refreshDataAndView");
		},
		url: "./w",
		data: {
			sid: $("input[name=sid]").val(),
			cmd: "CLIENT_COMMON_AC_ACTION_OPEN",
			resourceId: id,
			resourceType: "platform.dw"
		},
		buttons: [{
			text: 添加,
			cls: "blue",
			handler: function () {
				parent.FrmDialog.win().saveAC();
			}
		}, {
			text: 关闭,
			handler: function () {
				parent.FrmDialog.close();
			}
		}]
	});
}

// 如果json所有value为空，则返回一个空串
function isAllnull(json) {
	if (typeof (json) != "string") {
		var isNull = true;
		$.each(json, function (k, v) {
			if (v != null && v != "") {
				isNull = false;
				return false;
			}
		});
		if (isNull) {
			return "";
		} else {
			return json;
		}
	}
}

function blurselectqgrid() {
	qgrid.awsGrid("quitEditMode");
}

function blurselectgrid() {
	grid.awsGrid("quitEditMode");
}

function autoWinSize() {
	var clientHeight = document.documentElement.clientHeight - 100;
	var clientWidth = document.documentElement.clientWidth * 0.85;
	if (clientWidth < 600) {
		clientWidth = 600;
	}
	if (clientWidth > 800) {
		clientWidth = 800;
	}
	if (clientHeight < 200) {
		clientHeight = 200;
	}
	if (clientHeight > 496) {
		clientHeight = 496 + 19;
	}
	return {
		height: clientHeight,
		width: clientWidth
	}
}

function fixedSelect(selobj, width) {
	var lew = 0;
	if (isIE()) {
		iew = -2;
	}
	selobj.width(width - 2 + lew);
	selobj.prev().width(width - 19 + lew);
	selobj.parent().width(width - 10 + lew);
}

function closeShowInfo() {
	var element = $("#showUseInfo");
	element.hide();
	element.find(".dialog-wrap").children().unwrap();
	var title = element.find(".dlg-title");
	element.attr("title", title.text());
	title.remove();
	element.find(".dialog-button-wrap").remove();
	element.removeClass("awsui-dialog").find(".dlg-close").remove();
	$(window).unbind("resize.dialog");
}

function setSearcherLayout() {
	var buttons = [];
	if (!window.isReadOnlyAppAuth) {
		buttons.push({
			text: 保存,
			cls: "blue",
			handler: function () {
				FrmDialog.win().saveConfig();
			}
		});
	}
	buttons.push({
		text: 关闭,
		handler: function () {
			FrmDialog.close();
		}
	});
	var autoWin = autoWinSize();
	width = autoWin.width;
	height = autoWin.height;
	FrmDialog.open({
		width: 435,
		height: 285,
		buttons: buttons,
		url: './w',
		title: 高级选项,
		data: {
			cmd: 'CONSOLE_M_DW_DESIGN_SEARCHER_LAYOUT_OPEN',
			sid: $("#sid").val(),
			appId: $("#appId").val(),
			processGroupId: $("#processGroupId", parent.window.document).val(),
			dwViewId: $("#dwViewId").val()
		},
		id: "layoutID"
	});
}

function layoutSimpleAlert(msg, result, time) {
	setTimeout(function () {
		$.simpleAlert(msg, result, time)
	}, 1);
}

// 取消禁止选中
function enableSelectionStr() {
	$(document).off("selectstart");
}

function getAddressConfig(rowData) {
	var config = FrmDialog.win().getAddressConfig();
	var json = JSON.parse(config);
	if (json.error) {
		FrmDialog.win().$.simpleAlert(json.error, "info", 2000);
		return false;
	}
	rowData["UIREF"] = config;
	grid.awsGrid("setEditData", rowData);
	return true;
}
function checkRequired(obj){
	var rowIndx = $(obj).attr("row");
	var datas = grid.awsGrid("option").dataModel.data;
	rowData = datas[rowIndx];
	rowData.required = $(obj).prop("checked");
	grid.awsGrid("setEditData", rowData);
}