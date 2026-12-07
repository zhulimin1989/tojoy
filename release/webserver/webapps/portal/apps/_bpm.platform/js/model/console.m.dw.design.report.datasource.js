var groupGrid;
var sortGrid;
var treeObj;
var oldGridData = {};
var sqlDataSourceChanged = false;
var sortStore = [['asc', 升序], ['desc', 降序]];
var statisticsType = [['', 不统计], ['COUNT', 计数 + '(COUNT)'], ['COUNTDISTINCT', 不重复计数 + '(COUNTDISTINCT)'], ['SUM', 求和 + '(SUM)'], ['MAX', 最大值 + '(MAX)'], ['MIN', 最小值 + '(MIN)'], ['AVG', 平均值 + '(AVG)']];

var backBoEditor;
var backSqlEditor;
$(document).ready(function () {
	if (typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth) {
		$("#saveBtn").remove();
	} else {
		$("#formName").buttonedit({
			onClick: openDataSourceTree
		});
		$("#formName").next().css({
			position: 'relative',
			left: "-26px"
		});
	}
	var sqlType = $("input[name=dataSourceType]:checked").val();
	var belanceWidth = sqlType == "bo" ? $("#whereSqlTextArea").outerWidth() : $("#sqlTextArea").outerWidth();
	fixedSelect($("#ccUUID"), belanceWidth);
	$("#formName").width($("#whereSqlTextArea").width());
	$("#formName").width($("#ds_sql1").width()-15);
	$("#formId").css("cursor", "pointer");
	initGrids();
	initSqlFull();
	$("#saveBtn").click(function () {
		saveDatas();
	});
	$("#dataSourceTypeBO").on("ifChecked", function () {
		changeDataSource();
		fixedSelect($("#formName"), 1204);
	});
	$("#dataSourceTypeSQL").on("ifChecked", function () {
		if(window.isDingDingDaRuntime){
			//获取现在的数据，true则不校验
			var oldData = {};
			buildData(oldData, true);
			oldGridData["bo"] = oldData;
			openUpgradeService("SQL数据源");
			setTimeout(function(){
				$("#dataSourceTypeBO").check("check");
			},50);
			return false;
		}
		changeDataSource();
	});
	parent.getDesignViewList($('#dwViewId').val());
	parent.urltool.init({
		dwViewId: $("#dwViewId").val(),
		button: $("#urlBtn")
	});
	$(window).off("scroll").on("scroll", function () {
		scrollTop = $(this).scrollTop(); // 滚动高度
		parent.changeTabScroll.writeTabScroll("designDatalistZone",scrollTop);
	});
});
function  initSqlFull() {
	var oldData = {};
	buildData(oldData, true);
	var sqlType = oldData.dataSource.type;// oldData里边grid数据是old，但html的input。select是新的
	if (sqlType == "bo") {
		$("#boParam").show();
		$("#sqlParam").hide();
		$("#refreshColumnInfo").hide();
		if(typeof (backBoEditor) =='undefined'){
			backBoEditor = $("#whereSqlTextArea").awsfullsql({
				codeMirrorDef:{
					lineNumbers:true,
					theme:'dracula'
				},
				fullSqlDef:{
					isFull:false
				}
			});
			$("#whereSqlTextAreaTip").show();
		}
	} else {
		$("#boParam").hide();
		$("#sqlParam").show();
		$("#refreshColumnInfo").show();
		if(typeof (backSqlEditor) =='undefined'){
			backSqlEditor = $("#sqlTextArea").awsfullsql({
				codeMirrorDef:{
					lineNumbers:true,
					theme:'dracula'
				},
				fullSqlDef:{
					isFull:false
				}
			});
			$("#sqlTextAreaTip").show();
		}
		backSqlEditor.on("blur",function () {
			compareSQL();
		});
		backSqlEditor.on("change",function () {
			sqlDataSourceChanged=true;
		});
	}
}

function initGrids() {
	initGroupData();
	// initSortData();
}

function initGroupData() {
	var sqlType = $("input[name=dataSourceType]:checked").val();
	var groupGridOptions = {
		width: "100%",
		flexHeight: true,
		scrollModel: {
			horizontal: true
		},
		sortable: false,
		topVisible: false,
		bottomVisible: false,
		editable: true,
		rowDrag: true,
		freezeCols: 1,
		rowClick: function (event, ui) {
			groupGridCurrentRowId = ui.rowIndx;
		}
	};
	var items = [];
	var hiddenFlag = false;
	var editorFlag = true;
	var disabled = "";
	if (typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth) {
		hiddenFlag = true;
		editorFlag = false;
		disabled = "disabled";
	} else {
		items.push({
			type: "button",
			cls: "blue",
			style: "margin:1px 8px 0px 0px;",
			label: 新增,
			render: function (dom) {
				gridColumnAdd("group");
			}
		}, {
			type: "button",
			cls: "red",
			id: 'sel_del',
			style: "margin:1px 8px 0px 0px;",
			label: 删除,
			render: function (dom) {
				deleteGridColumnRow("group");
			}
		}, {
			type: "button",
			cls: "disable",
			id: 'refreshColumnInfo',
			style: "margin:1px 8px 0px 0px;" + (sqlType == "bo" ? "display:none;" : ""),
			label: 获取字段信息,
			render: function (dom) {
				refreshColumnInfo("group");
			}
		})
	}
	groupGridOptions.toolbar = {
		cls: "ui-grid-toolbar",
		items: items
	};
	groupGridOptions.colModel = [{
		title: "",
		dataIndx: 1,
		checkbox: true,
		id: "ck_parent",
		resizable: false,
		align: "center",
		sortable: false,
		width: 30,
		hidden: hiddenFlag
	}, {
		title: 列名称,
		width: 280,
		dataType: "string",
		align: "left",
		dataIndx: "field",
		editable: editorFlag,
		editor: function (ui) {
			buildColumnEditor(ui, "group");
		},
		getEditCellData: saveCell2,
		render: function (ui) {
			var rowData = ui.rowData, dataIndx = ui.dataIndx, cellData = rowData[dataIndx];
			var showtitle = cellData;
			for (var i = 0; i < columns.length; i++) {
				var c = columns[i];
				if (showtitle == c["COLUMN_FIELD"]) {
					showtitle = c["COLUMN_LABEL"] + "(" + c["COLUMN_FIELD"] + ")";
					break;
				}
			}
			return "<div>" + showtitle + "</div>";
		}
	}, {
		title: 列标题,
		width: 280,
		dataType: "string",
		align: "left",
		dataIndx: "title",
		editable: editorFlag,
		getEditCellData: saveCell2
	}, {
		title: 分组,
		width: 85,
		dataIndx: "COLUMN_GROUP",
		align: "center",
		editable: false,
		render: function (ui) {
			var rowData = ui.rowData, dataIndx = ui.dataIndx, cellData = rowData[dataIndx];
			return "<input " + disabled + " type='checkbox' class='awsui-checkbox' " + backIsCheck(cellData) + " onclick='checkBoxExtend(this," + ui.rowIndx + ",\"" + dataIndx + "\")'/>";
		}
	}, {
		title: 统计类型,
		width: 180,
		dataType: "string",
		align: "center",
		dataIndx: "type",
		editable: editorFlag,
		editor: function (ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			var dataCell = $.trim(data[rowIndx][colIndx]);
			var dataType = getDataType(data[rowIndx].field);
			var field = data[rowIndx]["ID"];
			// 编辑前判断是否可编辑
			// var rowid = data[rowIndx]["ID"];
			// // 编辑行所在flagId值
			// if (rowid != null) {// 逻辑判断，设置单元编辑框是只读还是可编辑
			// groupGrid.awsGrid("quitEditMode");
			// } else {
			var str = "";
			for (var i = 0; i < statisticsType.length; i++) {
				var statisticsTypeArray = statisticsType[i];
				if (dataType != "NUMBER" && i > 2) {
					break;
				}
				str += "<option value='" + statisticsTypeArray[0] + "' " + (statisticsTypeArray[0] == dataCell ? 'selected' : '') + ">" + statisticsTypeArray[1] + "</option>";
			}
			var $sel = $("<select style='width:100%;outline:none;border:1px solid transparent;padding:2px 0px'   >" + str + "</select>").appendTo($cell);
			// }
		},
		getEditCellData: saveCell2,
		render: function (ui) {
			var rowData = ui.rowData, dataIndx = ui.dataIndx, cellData = rowData[dataIndx];
			var showtitle = "";
			if (cellData == "COUNT") {
				showtitle = 计数 + "(COUNT)";
			} else if (cellData == "COUNTDISTINCT") {
				showtitle = 不重复计数 + "(COUNTDISTINCT)";
			} else if (cellData == "SUM") {
				showtitle = 求和 + "(SUM)";
			} else if (cellData == "MAX") {
				showtitle = 最大值 + "(MAX)";
			} else if (cellData == "MIN") {
				showtitle = 最小值 + "(MIN)";
			} else if (cellData == "AVG") {
				showtitle = 平均值 + "(AVG)";
			} else if (cellData == 0) {
				showtitle = 不统计;
			}
			return "<div>" + showtitle + "</div>";
		}
	}, {
		title: 表名称,
		dataType: "string",
		width: 280,
		align: "left",
		dataIndx: "tableName",
		editable: false
	}, {
		title: 表别名,
		dataType: "string",
		align: "left",
		dataIndx: "tableNameAlias",
		hidden: true
	}, {
		title: 字段别名,
		dataType: "string",
		align: "left",
		dataIndx: "alias",
		hidden: true
	}, {
		dataType: "string",
		dataIndx: "ID",
		hidden: true
	}, {
		dataType: "string",
		dataIndx: "orderIndex",
		hidden: true
	}];
	groupGridOptions.dataModel = {
		location: "remote",
		dataType: "JSON",
		method: "POST",
		filterIndx: "",
		filterValue: "",
		sorting: "local",
		sortDir: "up",
		getUrl: function () {
			return {
				url: './jd',
				data: {
					cmd: "CONSOLE_M_DW_DESIGN_REPORTDATA_JSON",
					sid: $("#sid").val(),
					appId: $("#appId").val(),
					dwViewId: $("#dwViewId").val(),
					processGroupId: $("#processGroupId").val(),
					type: "groupColumn"
				}
			};
		},
		getData: function (r) {
			var data = null;
			if (r.result == "ok") {
				data = r.data.groupColumn;
			} else {
				$.simpleAlert(r.msg, r.result);
			}
			return {
				data: data
			};
		}
	};
	groupGrid = $("#groupGrid").awsGrid(groupGridOptions);
	$("#refreshColumnInfo").prop("disabled", "disabled");

	groupGrid.on("awsgridrowselect", function (evt, ui) {
		var rowIndx = ui.rowIndx, data = ui.dataModel.data;
		data[rowIndx][1] = true;
		doIsShowButton();
		groupGrid.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: 1
		});
	});
	groupGrid.on("awsgridrowunselect", function (evt, ui) {
		var rowIndx = ui.rowIndx, data = ui.dataModel.data;
		if (data[rowIndx] != null) {
			data[rowIndx][1] = false;
			doIsShowButton(true);
			groupGrid.awsGrid("refreshCell", {
				rowIndx: rowIndx,
				dataIndx: 1
			});
		}
	});
	groupGrid.on("awsgridcellclick", function (evt, ui) {
		var rowIndx = ui.rowIndx, colIndx = ui.colIndx, column = ui.column, dataModel = ui.dataModel, data = dataModel.data;
		var check = ui.$td.find("input[type=checkbox]");
		if (column && column.dataIndx == 1) {
			if (data[rowIndx]["selectedRow"]) {
				groupGrid.awsGrid("selection", {
					type: 'row',
					method: 'remove',
					rowIndx: rowIndx
				});
			} else {
				groupGrid.awsGrid("selection", {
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
	groupGrid.on("awsgridquiteditmode", function (evt, ui) {
		if (evt.keyCode != 27 && evt.keyCode != 9) {
			groupGrid.awsGrid("saveEditCell");
		}
	});
	groupGrid.awsGrid("option", "rowDragCallback", function (source, target) {
		groupGrid.awsGrid("quitEditMode");
		return true;
	});
	groupGrid.awsGrid("option", "rowDragSuccessCallback", function (source, target) {
		var data = groupGrid.awsGrid("option").dataModel.data;
		var n = 1;
		for (var i = 0; i < data.length; i++) {
			data[i]['ORDERINDEX'] = n++;
			groupGrid.awsGrid("setEditData", data[i]);
		}
		return true;
	});
	groupGrid.on("awsgridrefresh", function (evt, ui) {
		doIsShowButton();
		if (!window.focusTabScrollOnce) {
			parent.changeTabScroll.focusTabScroll("designDatalistZone");
			window.focusTabScrollOnce = true;
		}
	});
	// 保存后事件
	groupGrid.on("awsgridsaverefreshafter", function (evt, ui) {
		var data = ui.data, rowIndxPage = ui.rowIndxPage, dataIndx = ui.dataIndx, valjson = data[rowIndxPage][dataIndx];
		if (dataIndx == "field") {
			var label = "";
			for (var i = 0; i < columns.length; i++) {
				if (columns[i]["COLUMN_FIELD"] == data[rowIndxPage]["field"]) {
					data[rowIndxPage]["title"] = columns[i]["COLUMN_LABEL"];
					data[rowIndxPage]["tableName"] = columns[i]["COLUMN_TABLE"];
					data[rowIndxPage]["tableNameAlias"] = columns[i]["COLUMN_TABLEALIAS"] ? columns[i]["COLUMN_TABLEALIAS"] : "";
					data[rowIndxPage]["alias"] = columns[i]["COLUMN_ALIAS"] ? columns[i]["COLUMN_ALIAS"] : "";
					break;
				}
			}
			groupGrid.awsGrid("setEditData", data[rowIndxPage]);
			changeGridCell(groupGrid, "title", rowIndxPage, data[rowIndxPage]["title"]);
			changeGridCell(groupGrid, "tableName", rowIndxPage, data[rowIndxPage]["tableName"]);
			changeGridCell(groupGrid, "tableNameAlias", rowIndxPage, data[rowIndxPage]["tableNameAlias"]);
			changeGridCell(groupGrid, "alias", rowIndxPage, data[rowIndxPage]["alias"]);
			var type = getDataType(valjson);
			if (type != "NUMBER") {
				var t = data[rowIndxPage]["type"];
				if (t != "" && t != "COUNTDISTINCT" && t != "COUNT") {
					data[rowIndxPage]["type"] = "";
					groupGrid.awsGrid("setEditData", data[rowIndxPage]);
					colIndx = groupGrid.awsGrid("getColIndxFromDataIndx", "type");
					var $td = groupGrid.awsGrid("getCell", {
						rowIndxPage: rowIndxPage,
						colIndx: colIndx
					});
					$td.find("div").eq(0).text(不统计);
				}
			}
		}
	});
}

function doIsShowButton(isUnSelect) {
	var rowindexs = groupGrid.awsGrid("getSelectRowIndx");
	if (rowindexs != null && rowindexs.length > (isUnSelect ? 1 : 0)) {
		$("button[id^='sel_']").show();
	} else {
		$("button[id^='sel_']").hide();
	}
}

// 废弃此方法，排序字段方案已重构 20170614 wzw
function initSortData() {
	var sortGridOptions = {
		width: "100%",
		flexHeight: true,
		scrollModel: {
			horizontal: true
		},
		sortable: false,
		topVisible: false,
		bottomVisible: false,
		editable: true,
		rowDrag: true,
		freezeCols: 1,
		rowClick: function (event, ui) {
			sortGridCurrentRowId = ui.rowIndx;
		}
	};
	sortGridOptions.toolbar = {
		cls: "ui-grid-toolbar",
		items: [{
			type: "button",
			cls: "blue",
			style: "margin:1px 8px 0px 0px;",
			label: 新增,
			render: function (dom) {
				gridColumnAdd("sort");
			}
		}, {
			type: "button",
			cls: "red",
			style: "margin:1px 8px 0px 0px;",
			label: 删除,
			render: function (dom) {
				deleteGridColumnRow("sort");
			}
		}]
	};
	sortGridOptions.colModel = [{
		title: "",
		dataIndx: 1,
		checkbox: true,
		id: "ck_parent",
		resizable: false,
		align: "center",
		sortable: false,
		width: 30
	}, {
		title: 列名称,
		width: 280,
		dataType: "string",
		align: "left",
		dataIndx: "field",
		editor: function (ui) {
			buildColumnEditor(ui, "sort");
		},
		getEditCellData: saveCell2,
		render: function (ui) {
			var rowData = ui.rowData, dataIndx = ui.dataIndx, cellData = rowData[dataIndx];
			var showtitle = cellData;
			for (var i = 0; i < columns.length; i++) {
				var c = columns[i];
				if (showtitle == c["COLUMN_FIELD"]) {
					showtitle = c["COLUMN_LABEL"] + "(" + c["COLUMN_FIELD"] + ")";
					break;
				}
			}
			return "<div>" + showtitle + "</div>";
		}
	}, {
		title: 排序,
		width: 180,
		dataType: "string",
		align: "center",
		dataIndx: "type",
		editor: function (ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			var dataCell = $.trim(data[rowIndx][colIndx]);
			var str = "";
			for (var i = 0; i < sortStore.length; i++) {
				var temp = sortStore[i];
				str += "<option value='" + temp[0] + "' " + (temp[0] == dataCell ? 'selected' : '') + ">" + temp[1] + "</option>";
			}
			var $sel = $("<select style='width:100%;outline:none;border:1px solid transparent;padding:2px 0px'   >" + str + "</select>").appendTo($cell);
		},
		getEditCellData: saveCell2,
		render: function (ui) {
			var rowData = ui.rowData, dataIndx = ui.dataIndx, cellData = rowData[dataIndx];
			var showtitle = "";
			if (cellData == "asc") {
				showtitle = 升序;
			} else if (cellData == "desc") {
				showtitle = 降序;
			}
			return "<div>" + showtitle + "</div>";
		}
	}, {
		title: 表名称,
		dataType: "string",
		width: 280,
		align: "left",
		dataIndx: "tableName",
		editable: false
	}, {
		title: 表别名,
		dataType: "string",
		align: "left",
		dataIndx: "tableNameAlias",
		hidden: true
	}, {
		title: 字段别名,
		dataType: "string",
		align: "left",
		dataIndx: "alias",
		hidden: true
	}, {
		dataType: "string",
		dataIndx: "ID",
		hidden: true
	}, {
		dataType: "string",
		dataIndx: "orderIndex",
		hidden: true
	}];
	sortGridOptions.dataModel = {
		location: "remote",
		dataType: "JSON",
		method: "POST",
		filterIndx: "",
		filterValue: "",
		getUrl: function () {
			return {
				url: './jd',
				data: {
					cmd: "CONSOLE_M_DW_DESIGN_REPORTDATA_JSON",
					sid: $("#sid").val(),
					appId: $("#appId").val(),
					dwViewId: $("#dwViewId").val(),
					processGroupId: $("#processGroupId").val(),
					type: "sortColumn"
				}
			};
		},
		getData: function (r) {
			var data = null;
			if (r.result == "ok") {
				data = r.data.sortColumn;
			} else {
				$.simpleAlert(r.msg, r.result);
			}
			if ((data == null || data.length == 0) && !window.focusTabScrollOnce) {
				parent.changeTabScroll.focusTabScroll("designDatalistZone");
				window.focusTabScrollOnce = true;
			}
			return {
				data: data
			};
		}
	};
	sortGrid = $("#sortGrid").awsGrid(sortGridOptions);

	sortGrid.on("awsgridrowselect", function (evt, ui) {
		var rowIndx = ui.rowIndx, data = ui.dataModel.data;
		data[rowIndx][1] = true;
		sortGrid.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: 1
		});
	});
	sortGrid.on("awsgridrowunselect", function (evt, ui) {
		var rowIndx = ui.rowIndx, data = ui.dataModel.data;
		data[rowIndx][1] = false;
		sortGrid.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: 1
		});
	});
	sortGrid.on("awsgridcellclick", function (evt, ui) {
		var rowIndx = ui.rowIndx, colIndx = ui.colIndx, column = ui.column, dataModel = ui.dataModel, data = dataModel.data;
		var check = ui.$td.find("input[type=checkbox]");
		if (column && column.dataIndx == 1) {
			if (data[rowIndx]["selectedRow"]) {
				sortGrid.awsGrid("selection", {
					type: 'row',
					method: 'remove',
					rowIndx: rowIndx
				});
			} else {
				sortGrid.awsGrid("selection", {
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
	sortGrid.on("awsgridquiteditmode", function (evt, ui) {
		if (evt.keyCode != 27 && evt.keyCode != 9) {
			sortGrid.awsGrid("saveEditCell");
		}
	});
	sortGrid.awsGrid("option", "rowDragCallback", function (source, target) {
		sortGrid.awsGrid("quitEditMode");
		return true;
	});
	sortGrid.awsGrid("option", "rowDragSuccessCallback", function (source, target) {
		var data = sortGrid.awsGrid("option").dataModel.data;
		var n = 1;
		for (var i = 0; i < data.length; i++) {
			data[i]['ORDERINDEX'] = n++;
			sortGrid.awsGrid("setEditData", data[i]);
		}
		return true;
	});
	// 保存后事件
	sortGrid.on("awsgridsaverefreshafter", function (evt, ui) {
		var data = ui.data, rowIndxPage = ui.rowIndxPage, dataIndx = ui.dataIndx, valjson = data[rowIndxPage][dataIndx];
		if (dataIndx == "field") {
			var label = "";
			for (var i = 0; i < columns.length; i++) {
				if (columns[i]["COLUMN_FIELD"] == data[rowIndxPage]["field"]) {
					data[rowIndxPage]["tableName"] = columns[i]["COLUMN_TABLE"];
					data[rowIndxPage]["tableNameAlias"] = columns[i]["COLUMN_TABLEALIAS"] ? columns[i]["COLUMN_TABLEALIAS"] : "";
					data[rowIndxPage]["alias"] = columns[i]["COLUMN_ALIAS"] ? columns[i]["COLUMN_ALIAS"] : "";
					break;
				}
			}
			sortGrid.awsGrid("setEditData", data[rowIndxPage]);
			changeGridCell(sortGrid, "tableName", rowIndxPage, data[rowIndxPage]["tableName"]);
			changeGridCell(sortGrid, "tableNameAlias", rowIndxPage, data[rowIndxPage]["tableNameAlias"]);
			changeGridCell(sortGrid, "alias", rowIndxPage, data[rowIndxPage]["alias"]);
		}
	});
}

function openDataSourceTree() { // 打开表单
	var treeDataUrl = "./jd";
	var setting = {
		showIcon: true,
		dblClickToExpand: true,
		event: {
			beforeExpand: getChildren,
			onClick: onTreeClick
		},
		dataModel: {
			url: treeDataUrl,
			method: "GET",
			dataType: "text",
			params: {
				sid: encodeURIComponent($('#sid').val()),
				cmd: 'CONSOLE_M_BM_TREE_DATA_JSON',
				requestType: 'BMRoot',
				autoHeight: false,
				appId: parent.$("#appId").val(),
				param1: "form",
				param2: "isType",
				param4: "dependencies"
			}
		}
	};
	var height = autoWinSize().height;
	$("#dataSourceDialog").height(height - 30);
	$("#dataSourceDialog").dialog({
		onClose: function () {
			$.mask("close",true);
		},
		height: height - 30
	});
	if (!treeObj) {
		treeObj = awsui.tree.init($("#dataSourceTree"), setting);
	}
}

function getChildren(treeNode) {
	if (treeNode.type == 'BMApps') {
		treeObj.setting.dataModel.params.appId = treeNode.appid;
		treeObj.setting.dataModel.params.requestType = 'BMDWApps';
		treeObj.setting.dataModel.params.param1 = "form";
		treeObj.setting.dataModel.params.param2 = "";
		treeObj.setting.dataModel.params.param3 = "0";
		treeObj.setting.dataModel.params.param4 = 'dependencies';
	}
	if (treeNode.type == 'BMCategory') {
		treeObj.setting.dataModel.params.appId = parent.$('#appId').val();
		treeObj.setting.dataModel.params.requestType = 'BMFormCategory';
		treeObj.setting.dataModel.params.param1 = treeNode.name;
		treeObj.setting.dataModel.params.param2 = treeNode.name;
		treeObj.setting.dataModel.params.param3 = "0";
	}
	var tnid = $.escapeSelector(treeNode.id);
	var isClose = $("#tree_switch_" + tnid).hasClass("root-close");
	if (isClose) {
		$("#tree_li_" + tnid).find("ul").remove();
		var result = treeObj.getData(treeObj.setting.dataModel);
		if (result.length == 0) {
			$.simpleAlert(在此模型分类下匹配不到数据源信息或请检查该流程是否有任务节点绑定表单, "info", 3200);
			return false;
		}
		treeObj.buildChilren(result, treeNode, "reload");
	}
}

function onTreeClick(treeNode) {
	if (treeNode.type == 'BMForm') {
		var formId = $('#formId').val();
		if (formId == treeNode.id) {
			$.confirm({
				title: 提示,
				content: 此数据列表已绑定该表单是否重新绑定 + "？",
				model: true,
				onConfirm: function () {
					$('#formId').val(treeNode.id);
					$('#formName').val(treeNode.name);
					$('#dataSourceDialog').dialog('close');
					changeGridData();
				},
				onCancel: function () {
					$.mask();
					$("#window-mask").css("z-index", 133);
					return true;
				},
				onClose: function () {
					$.mask();
					$("#window-mask").css("z-index", 133);
					return true;
				}
			});
			$("#window-mask").css({
				"z-index": 553
			});
		} else {
			$('#formId').val(treeNode.id);
			$('#formName').val(treeNode.name);
			$('#dataSourceDialog').dialog('close');
			groupGrid.awsGrid("clearAllData");
			changeGridData();
		}
	}
}

function autoWinSize() {
	var clientHeight = document.documentElement.clientHeight - 100;
	var clientWidth = document.documentElement.clientWidth * 0.85;
	var ex = getExplorer();
	var exheight = 24;
	if ("Firefox" == ex) {
		exheight += 10;
	}
	if ("IE" == ex) {
		exheight += 15;
	}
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
		clientHeight = 496 + exheight;
	}
	return {
		height: clientHeight,
		width: clientWidth
	};
}

function changeDataSource() {
	// 获取现在的数据，true则不校验
	var oldData = {};
	buildData(oldData, true);
	var sqlType = oldData.dataSource.type;// oldData里边grid数据是old，但html的input。select是新的
	var backData;
	if (sqlType == "bo") {
		$("#boParam").show();
		$("#sqlParam").hide();
		backData = oldGridData[sqlType];// 暂时方案
		// 存储
		oldGridData["sql"] = oldData;
		$("#refreshColumnInfo").hide();
		
		if(typeof (backBoEditor) =='undefined'){
			backBoEditor = $("#whereSqlTextArea").awsfullsql({
				codeMirrorDef:{
					lineNumbers:true,
					theme:'dracula'
				},
				fullSqlDef:{
					isFull:false
				}
			});
			$("#whereSqlTextAreaTip").show();
		}
	} else {
		$("#boParam").hide();
		$("#sqlParam").show();
		backData = oldGridData[sqlType];// 暂时方案
		// 存储
		oldGridData["bo"] = oldData;
		$("#refreshColumnInfo").show();
		if(typeof (backSqlEditor) =='undefined'){
			backSqlEditor = $("#sqlTextArea").awsfullsql({
				codeMirrorDef:{
					lineNumbers:true,
					theme:'dracula'
				},
				fullSqlDef:{
					isFull:false
				}
			});
			$("#sqlTextAreaTip").show();
		}
		backSqlEditor.on("blur",function () {
			compareSQL();
		});
		backSqlEditor.on("change",function () {
			sqlDataSourceChanged=true;
		});
	}
	if (backData == null) {
		columns = [];
		groupGrid.awsGrid("clearAllData");
		// sortGrid.awsGrid("clearAllData");
	} else {
		columns = backData['column'];
		groupGrid.awsGrid("clearAllData");
		if (backData['groupColumn'] != null && backData['groupColumn'].length > 0) {
			groupGrid.awsGrid("addRow", backData['groupColumn'], "bottom");
		}
		// sortGrid.awsGrid("clearAllData");
		// if( backData['sortColumn'] != null && backData['sortColumn'].length > 0){
		// sortGrid.awsGrid("addRow", backData['sortColumn'], "bottom");
		// }
	}
}

function changeGridData(fn) {
	var formId = $('#formId').val().replace("AWS_NODE_FM_ID_", "");
	formId = formId.replace(/\+/g, "<''!_!''>").replace(/\?\?\?/g, " 1=1 ");
	formId = escape(formId);
	var sqlType = $("input[name=dataSourceType]:checked").val();
	var sql = $("#sqlTextArea").val();
	var ccId = $("#ccUUID").val();
	var datap = {
		cmd: 'CONSOLE_M_DW_DESIGN_REPORT_DATASOURCE_COLUMN_DATA_JSON',
		appId: $('#appId').val(),
		dwViewId: $('#dwViewId').val(),
		params: escape(JSON.stringify({
			type: sqlType,
			ccId: ccId,
			sql: sql.replace(/\+/g, "<''!_!''>"),
			formId: formId
		})),
		processGroupId: $('#processGroupId').val()
	};
	// 获取数据库里的数据
	$(".button").attr("disabled", true);
	$(".button").addClass("disable");
	awsui.ajax.request({
		url: './jd?sid=' + $('#sid').val(),
		type: 'POST',
		data: datap,
		dataType: "json",
		alert: false,
		success: function (data) {
			$(".button").removeAttr("disabled");
			$(".button").removeClass("disable");
			if (data.result != "error") {
				columns = [];
				if (data.data.gridData == null) {
					$.simpleAlert(未能正确获取数据请检查数据源是否存在可用字段或查看错误日志, "error", 2000);
					return;
				}
				for (var i = 0; i < data.data.gridData.length; i++) {
					if (data.data.gridData[i]["HANDLETYPE"] == 2 || data.data.gridData[i]["HANDLETYPE"] == 3) {
						continue;
					}
					columns.push(data.data.gridData[i]);
				}
				if (fn != null) {
					fn();
				}
				// TODO 数据grid字段校验，不存在的删除
			} else {
				$.simpleAlert(data.msg, "error", 2000);
				setTimeout(function () {
					parent.errorAfertRefresh(data.msg, window);
				}, 2000);
				return;
			}
		}
	});
	// ajaxGetIdentifier();
}

function saveDatas() {
	// 不允许删除时显示复选框 1为显示 0为不显示
	var dwViewId = $('#dwViewId').val();
	var processGroupId = $('#processGroupId').val();
	var params = {};
	params['cmd'] = 'CONSOLE_M_DW_DESIGN_REPORT_SAVE';
	params['dwViewId'] = dwViewId;
	params['processGroupId'] = processGroupId;
	var result = buildData(params);
	if (result === false) {
		return;
	}
	doAjax(params);
}

function checkDataSourceByType(sqlType) {
	if (sqlType == "bo") {
		var formId = $('#formId').val();
		var whereSqlTextArea = $('#whereSqlTextArea').val();
		if (formId.trim() == '') {
			$.simpleAlert("[" + 数据源 + "]" + 不允许为空, "info", 2000);
			return false;
		}
		if (whereSqlTextArea.indexOf(";") > 0) {
			$.simpleAlert("[" + SQL语句补充 + "]" + 不允许出现分号, "info", 2000);
			return false;
		}
	} else if (sqlType == "sql") {
		var sql = $("#sqlTextArea").val();
		if ($.trim(sql) == "") {
			$.simpleAlert("[" + SQL语句 + "]" + 不允许为空, "info", 2000);
			return false;
		}
		var tempSource = sql.toUpperCase();
		var whereindex = tempSource.indexOf("WHERE");
		var markindex = tempSource.indexOf("???");
		if (whereindex == -1 || markindex == -1 || markindex <= whereindex) {
			$.simpleAlert("[" + SQL语句 + "]" + 必须填写关键字和且要作为查询条件放在关键字后, "info", 4000);
			return false;
		}
	}
	return true;
}

function buildData(data, noEncode) {
	groupGrid.awsGrid("quitEditMode");
	// sortGrid.awsGrid("quitEditMode");
	var formId = $('#formId').val();
	var whereSqlTextArea = $('#whereSqlTextArea').val();
	var sqlType = $("input[name=dataSourceType]:checked").val();
	var ccId = $("#ccUUID").val();
	var sql = $("#sqlTextArea").val();
	var ccUUID = $('#ccUUID').val();
	if (!noEncode && !checkDataSourceByType(sqlType)) {
		return false;
	}
	var groupData = getGridData(groupGrid);
	// var sortData = getGridData(sortGrid);
	var dataSource = {};
	dataSource.type = sqlType;
	if ("bo" == sqlType) {
		dataSource.formId = formId.replace("AWS_NODE_FM_ID_", "");
		dataSource.extendSQL = whereSqlTextArea;
	} else if ("sql" == sqlType) {
		dataSource.ccId = ccUUID;
		dataSource.sql = !noEncode ? sql.replace(/\+/g, "<''!_!''>") : sql;
	}
	data['dataSource'] = !noEncode ? BASE64.encoder(awsui.encode(dataSource)):dataSource;
	data['column'] = !noEncode ? awsui.encode(columns) : columns;
	data['groupColumn'] = !noEncode ? awsui.encode(groupData) : groupData;
	// data['sortColumn'] = !noEncode ? awsui.encode(sortData) : sortData;
}

function doAjax(params) {
	$(".button").attr("disabled", true);
	$(".button").addClass("disable");
	if (!params)
		return;
	params['appId'] = $('#appId').val();
	params['sid'] = $('#sid').val();
	awsui.ajax.request({
		url: './jd',
		type: 'POST',
		data: params,
		dataType: "json",
		alert: false,
		success: function (ro) {
			$(".button").removeAttr("disabled");
			$(".button").removeClass("disable");
			if (ro.result == "ok") {
				$("#sqlReference").html(ro.data.sqlShow);
				groupGrid.awsGrid("refreshDataAndView");
				// sortGrid.awsGrid("refreshDataAndView");
				$.simpleAlert(保存成功, 'ok', 2000);
			} else {
				$.simpleAlert(ro.msg, ro.result);
				setTimeout(function () {
					parent.errorAfertRefresh(ro.msg, window);
				}, 2000);
			}
		}
	});
}

function fixedSelect(selobj, width) {
	var lew = 0;
	if (isIE()) {
		iew = -2;
	}
	selobj.width(width - 12 + lew);
	selobj.prev().width(width - 19 + lew);
	selobj.parent().width(width - 10 + lew);
}

var saveCell = function (ui) {
	var $cell = ui.$cell;
	return $cell.children().val();
};
var saveCell2 = function (ui) {
	// var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, dataIndx = ui.dataIndx;
	// var rowid = data[rowIndx]["ID"];
	// if (rowid != "0") {
	// var cellData = data[rowIndx][dataIndx];
	// return cellData;
	// }
	// var rval = $cell.children().val();
	return saveCell(ui);
};

function buildColumnEditor(ui, gridType) {
	// TODO 数值型的才能选择sum，avg ，max，min 其他只有count，要与统计字段相互联动限制
	var grid = gridType == "group" ? groupGrid : sortGrid;
	var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
	var rowid = data[rowIndx]["ID"];
	var cellData = data[rowIndx][colIndx];
	// 编辑行所在flagId值
	if (columns.length != 0) {
		var str = "";
		for (var i = 0; i < columns.length; i++) {
			var c = columns[i];
			if (gridType != "group" && isIncludeGrid(c["COLUMN_FIELD"], grid)) {
				continue;
			}
			str += "<option value='" + c["COLUMN_FIELD"] + "' " + (cellData == c["COLUMN_FIELD"] ? "selected" : "") + ">" + c["COLUMN_LABEL"] + "(" + c["COLUMN_FIELD"] + ")" + "</option>";
		}
		if (str == "") {
			$("<input  type='text' value='" + cellData + "'>").appendTo($cell);
			grid.awsGrid("quitEditMode");
		} else {
			var value = cellData;
			var $sel = $("<select style='width:100%;outline:none;border:1px solid transparent;padding:2px 0px' >" + str + "</select>").appendTo($cell);
		}
	} else {
		$("<input type='text' />").appendTo($cell);
	}
}

var oldSql = "";

function initSQL() {
	oldSql = $.trim($('#sqlTextArea').val());
	if (oldSql.toLowerCase().indexOf("where") > -1) {
		oldSql = oldSql.substring(0, oldSql.toLowerCase().indexOf("where"));
	}
	oldSql = oldSql.toLowerCase();
}

var newSql = "";

function compareSQL() {
	newSql = $.trim($('#sqlTextArea').val());
	if (newSql.toLowerCase().indexOf("where") > -1) {
		newSql = newSql.substring(0, newSql.toLowerCase().indexOf("where"));
	}
	newSql = newSql.toLowerCase();
	$("#refreshColumnInfo").removeClass("disable");
	$("#refreshColumnInfo").removeProp("disabled");
}

function refreshColumnInfo() {
	var sqlType = $("input[name=dataSourceType]:checked").val();
	// 获取字段
	if (!checkDataSourceByType(sqlType)) {
		return false;
	}
	if (sqlDataSourceChanged) {
		if (newSql.replace(/\s{2,}/g, " ") != oldSql.replace(/\s{2,}/g, " ")) {
			groupGrid.awsGrid("quitEditMode");
			groupGrid.awsGrid("clearAllData");
		}
		changeGridData(function () {
			sqlDataSourceChanged = false;
			$("#refreshColumnInfo").addClass("disable");
			$("#refreshColumnInfo").prop("disabled", "disabled");
		});
	}
}

// 新建分组字段
function gridColumnAdd(gridType) {
	var sqlType = $("input[name=dataSourceType]:checked").val();
	// 获取字段
	if (!checkDataSourceByType(sqlType)) {
		return false;
	}
	if ("sql" == sqlType) {
		if (sqlDataSourceChanged) {
			if (newSql.replace(/\s{2,}/g, " ") != oldSql.replace(/\s{2,}/g, " ")) {
				groupGrid.awsGrid("quitEditMode");
				groupGrid.awsGrid("clearAllData");
			}
			changeGridData(function () {
				doGridColumnAdd(gridType);
				sqlDataSourceChanged = false;
			});
		} else {
			doGridColumnAdd(gridType);
		}
	} else {
		doGridColumnAdd(gridType);
	}
}

function doGridColumnAdd(gridType) {
	var grid = gridType == "group" ? groupGrid : sortGrid;
	var sqlType = $("input[name=dataSourceType]:checked").val();
	if (!checkDataSourceByType(sqlType)) {
		return;
	}
	if (isAdd(grid, gridType)) {
		return;
	}
	var data = grid.awsGrid("option").dataModel.data;
	var newIndex = 0;
	if (data != null && data.length != 0) {
		newIndex = data[data.length - 1]['ORDERINDEX'];
	}
	grid.awsGrid("quitEditMode");
	var newRowJson = {
		'field': '',
		'ID': '0',
		'type': gridType == "group" ? "" : "asc",
		'tableName': "",
		'tableNameAlias': "",
		'alias': "",
		'orderIndex': (newIndex + 1)
	};
	if (gridType == "group") {
		newRowJson['COLUMN_GROUP'] = false;
		newRowJson['title'] = "";
	}
	grid.awsGrid("addRow", newRowJson, "bottom");
}

// 删除分组字段
function deleteGridColumnRow(gridType) {
	var grid = gridType == "group" ? groupGrid : sortGrid;
	var selectedRows = grid.awsGrid("getSelectedRow");
	if (selectedRows.length < 1) {
		$.simpleAlert(请选择要删除得字段, "info", 2000);
		return;
	}
	$.confirm({
		title: 提示,
		content: 确定要删除选中字段吗 + "？",
		onConfirm: function () {
			for (var i = 0; i < selectedRows.length; i++) {
				var selectedRow = selectedRows[i];
				grid.awsGrid("deleteRows", selectedRow, "local");
			}
		}
	});
}

function isAdd(grid, type) {
	var datas = grid.awsGrid("option").dataModel.data;
	if (columns.length == 0) {
		$.simpleAlert(您选择的数据源无字段信息, "info", 2000);
		return true;
	}
	if (type != "group") {
		if (datas != null && datas.length >= columns.length) {
			$.simpleAlert(已经没有字段可以添加啦, "info", 2000);
			return true;
		}
	}
}

function isIncludeGrid(c, grid) {
	var datas = grid.awsGrid("option").dataModel.data;
	for (var i = 0; i < datas.length; i++) {
		if (c == datas[i]["field"]) {
			return true;
		}
	}
}

function getGridData(grid) {
	var griddata = grid.awsGrid("option").dataModel.data;
	var data = [];
	if (griddata == null) {
		return data;
	}
	
	function getSize(data) {
		var size = data.length;
		return size < 10 ? ("00" + size) : (size < 100 ? ("0" + size) : ("" + size));
	}
	
	for (var i = 0; i < griddata.length; i++) {
		griddata[i].ORDERINDEX = getSize(data);
		delete griddata[i].ID;
		delete griddata[i][1];
		delete griddata[i].selectedRow;
		delete griddata[i].rowIndx;
		data.push(griddata[i]);
	}
	return data;
}

function backIsCheck(cellData) {
	return cellData == 'true' || cellData == true ? 'checked' : '';
}

function checkBoxExtend(obj, rowIndx, dataIndx) {
	var data = groupGrid.awsGrid("option").dataModel.data;
	var rowData = data[rowIndx];
	// 点击checkbox后改变值
	if (rowData[dataIndx] == 'false' || rowData[dataIndx] == false) {
		rowData[dataIndx] = true;
	} else {
		rowData[dataIndx] = false;
	}
	groupGrid.awsGrid("setEditData", rowData);
	groupGrid.awsGrid("refreshCell", {
		rowIndx: rowIndx,
		dataIndx: dataIndx
	});
}

function getDataType(name) {
	for (var i = 0, size = columns.length; i < size; i++) {
		if (columns[i].COLUMN_FIELD == name) {
			return columns[i].COLUMN_DATATYPE;
		}
	}
}

function changeGridCell(grid, name, rowIndx, value) {
	grid.awsGrid("getCell", {
		rowIndxPage: rowIndx,
		colIndx: grid.awsGrid("getColIndxFromDataIndx", name)
	}).find("div").eq(0).text(value);
}
