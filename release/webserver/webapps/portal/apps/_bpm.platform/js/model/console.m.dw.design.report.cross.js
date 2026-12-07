var grid;
var treeObj;
var oldGridData = {};
var sqlDataSourceChanged = false;
var oldSql = "";
var newSql = "";
var stateJson = {
	'0': '',
	'1': 动态列,
	'2': 统计值
};
var alignStore = [
	['left', 居左],
	['center', 居中],
	['right', 居右]
];
var backBoEditor;
var backSqlEditor;
$(document).ready(function () {
	$("#dataBaseConn").select2({});
	$("#formId").css("cursor", "pointer");
	initGrid();
	$("#saveBtn").click(function () {
		saveDatas();
	});
	parent.getDesignViewList($('#dwViewId').val());
	parent.urltool.init({
		dwViewId: $("#dwViewId").val(),
		button: $("#urlBtn")
	});
	// 数据源部分
	var sqlType = $("input[name=dataSourceType]:checked").val();
	var belanceWidth = sqlType == "bo" ? $("#whereSqlTextArea").outerWidth() : $("#sqlTextArea").outerWidth();
	fixedSelect($("#ccUUID"), belanceWidth);
	// var initFormName = function () {
	// 	var formNameDom = $("#formName");
	// 	formNameDom.buttonedit({
	// 		onClick: openDataSourceTree
	// 	});
	// 	var td = formNameDom.parent().parent();
	// 	formNameDom.parent().width(td.width());
	// 	formNameDom.width(td.width() - 32);
	// }
	var initFormName = function () {
		//屏蔽bo数据源外部cc
		var formNameDom = $("#formName");
		$("#formName").width($("#whereSqlTextArea").width());
		if (!(typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth)) {
			formNameDom.buttonedit({
				onClick: openDataSourceTree
			});
		}
		$("#formName").width($("#ds_sql1").width()-15);
	}
	$("#dataSourceTypeBO").on("ifChecked", function () {
		changeDataSource();
		if (!$("#formName").hasClass("awsui-buttonedit")) {
			initFormName();
		}
	});
	if ($("#dataSourceTypeBO").prop("checked")) {
		initFormName();
		if (typeof (backBoEditor) == 'undefined') {
			backBoEditor = $("#whereSqlTextArea").awsfullsql({
				codeMirrorDef: {
					lineNumbers: true,
					theme: 'dracula'
				},
				fullSqlDef: {
					isFull: false
				}
			});
			$("#whereSqlTextAreaTip").show();
			if (typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth) {
				backBoEditor.setOption("readOnly", true);
			}
		}
	}
	$("#dataSourceTypeSQL").on("ifClicked", function () {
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
	if ($("#dataSourceTypeSQL").prop("checked")) {
		changeGridData();
		$(".bo").hide();
		$(".sql").show();
		if (typeof (backSqlEditor) == 'undefined') {
			backSqlEditor = $("#sqlTextArea").awsfullsql({
				codeMirrorDef: {
					lineNumbers: true,
					theme: 'dracula'
				},
				fullSqlDef: {
					isFull: false
				}
			});
			if (typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth) {
				backSqlEditor.setOption("readOnly", true);
			}
			$("#sqlTextAreaTip").show();
		}
		backSqlEditor.on("blur", function () {
			compareSQL();
		});
		backSqlEditor.on("change", function () {
			sqlDataSourceChanged = true;
		});
	}
	initReprtSetting();
	$("#sqlTextArea").atFormula({
		sid: frmMain.sid.value
	});
	$("#whereSqlTextArea").atFormula({
		sid: frmMain.sid.value
	});
	$(window).off("scroll").on("scroll", function () {
		scrollTop = $(this).scrollTop(); // 滚动高度
		parent.changeTabScroll.writeTabScroll("designDatalistZone", scrollTop);
	});
	if (typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth) {
		$(".color").unbind("click").addClass("disable");
		$(".color").unbind("hover");
		$("#saveBtn").remove();
	}
});

//sql数据源时，判断是否选择cc数据源或当前bpmn数据源
function changeCC(obj) {
	//$('#sqlDataSourceType').val(obj.value == 'local' || obj.value == '' ? "awsdf" : "awscc");
}

function initReprtSetting() { // 初始化报表内容
	if (tableAlign) {
		$("#tableAlign").customSelect(tableAlign);
	}
	if ($("#tableWidth").attr("value")) {
		$(".tableWidthTd").show();
	}
	// 配色方案
	if (color) {
		$("div[value=" + color + "]").addClass("select");
	}
	$(".color").on("click", function () {
		if (!$(this).hasClass("select")) {
			var value = $(this).attr("value");
			$(".select").removeClass("select");
			$(this).addClass("select");
		}
	});
	if (scheme) { // 布局方案 适中、紧凑
		$("#scheme").customSelect(scheme);
	}
	if (subSum != "false") {
		$("#subSum").check("option", "checked", true)
	}
	if (crossSum != "false") {
		$("#crossSum").check("option", "checked", true)
	}
}

function changeDataSource() {
	//获取现在的数据，true则不校验
	var oldData = {};
	buildData(oldData, true);
	var sqlType = oldData.dataSource.type;//oldData里边grid数据是old，但html的input。select是新的
	var backData;
	if (sqlType == "bo") {
		$(".sql").hide();
		$(".bo").show();
		$("#boParam").show();
		$("#sqlParam").hide();
		backData = oldGridData[sqlType];//暂时方案
		//存储
		oldGridData["sql"] = oldData;
		if (typeof (backBoEditor) == 'undefined') {
			backBoEditor = $("#whereSqlTextArea").awsfullsql({
				codeMirrorDef: {
					lineNumbers: true,
					theme: 'dracula'
				},
				fullSqlDef: {
					isFull: false
				}
			});
			if (typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth) {
				backBoEditor.setOption("readOnly", true);
			}
			
		}
	} else {
		$(".bo").hide();
		$(".sql").show();
		$("#boParam").hide();
		$("#sqlParam").show();
		backData = oldGridData[sqlType];//暂时方案
		//存储
		oldGridData["bo"] = oldData;
		if (typeof (backSqlEditor) == 'undefined') {
			backSqlEditor = $("#sqlTextArea").awsfullsql({
				codeMirrorDef: {
					lineNumbers: true,
					theme: 'dracula'
				},
				fullSqlDef: {
					isFull: false
				}
			});
			$("#sqlTextAreaTip").show();
			if (typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth) {
				backSqlEditor.setOption("readOnly", true);
			}
		}
		backSqlEditor.on("blur", function () {
			compareSQL();
		});
		backSqlEditor.on("change", function () {
			sqlDataSourceChanged = true;
		});
	}
	if (backData == null) {
		columns = [];
		grid.awsGrid("clearAllData");
	} else {
		columns = backData['column'];
		grid.awsGrid("clearAllData");
		if (backData['groupColumn'] != null && backData['groupColumn'].length > 0) {
			grid.awsGrid("addRow", backData['groupColumn'], "bottom");
		}
	}
}

function buildData(data, noEncode) { // 保存数据
	grid.awsGrid("quitEditMode");
	var formId = $('#formId').val();
	var whereSqlTextArea = $('#whereSqlTextArea').val();
	var sqlType = $("input[name=dataSourceType]:checked").val();
	var ccId = $("#ccUUID").val();
	var sql = $("#sqlTextArea").val();
	var ccUUID = $('#ccUUID').val();
	if (!noEncode && !checkDataSourceByType(sqlType)) {
		return false;
	}
	var groupData = getGridData(grid, true);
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
}

function checkDataSourceByType(sqlType) {
	if (sqlType == "bo") {
		var formId = $('#formId').val();
		var whereSqlTextArea = $('#whereSqlTextArea').val();
		if (formId.trim() == '') {
			$.simpleAlert(数据源不允许为空, "info", 2000);
			return false;
		}
		if (whereSqlTextArea.indexOf(";") > 0) {
			$.simpleAlert(SQL语句补充不允许出现分号, "info", 2000);
			return false;
		}
	} else if (sqlType == "sql") {
		var sql = $("#sqlTextArea").val();
		if ($.trim(sql) == "") {
			$.simpleAlert(SQL语句不允许为空, "info", 2000);
			return false;
		}
		var tempSource = sql.toUpperCase();
		var whereindex = tempSource.indexOf("WHERE");
		var markindex = tempSource.indexOf("???");
		if (whereindex == -1 || markindex == -1 || markindex <= whereindex) {
			$.simpleAlert(SQL语句必须填写关键字和且要作为查询条件放在关键字后, "info", 4000);
			return false;
		}
	}
	return true;
}

function initColor() { // 配色方案
	if (!color) {
		color = "green";
	}
	$("div[value=" + color + "]").addClass("select");
	$(".color").on("click", function () {
		if (!$(this).hasClass("select")) {
			var value = $(this).attr("value");
			$(".select").removeClass("select");
			$(this).addClass("select");
		}
	});
}

function initGrid() {
	var gridOptions = {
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
		groupRow: true,
		groupFileId: "COLUMN_STATE",
		groupFormatter: function (state) {
			return stateJson[state];
		},
		rowClick: function (event, ui) {
			gridCurrentRowId = ui.rowIndx;
		},
		cellClick: function (event, ui) {
			var dataIndx = ui.dataIndx,
				rowData = grid.awsGrid("getRowData", ui.rowIndx),
				cellData = rowData[dataIndx];
			if (dataIndx == "COLUMN_FONTCOLOR") {
				openFontColorConfigDialog(cellData, ui.rowIndx, dataIndx, false, grid);
			} else if (dataIndx == "COLUMN_ACTION") {
				if (rowData.COLUMN_STATE != "1") {
					columnDrill.openActionDialog(rowData, ui.rowIndx, dataIndx, grid);
				}
			}
		}
	};
	var toolbarItem = [];
	var editorFlag = true;
	var disableFlag = "";
	if (typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth) {
		editorFlag = false;
		disableFlag = "disabled";
	} else {
		toolbarItem.push({
			type: "button",
			cls: "blue",
			style: "margin:1px 8px 0px 0px;",
			label: 新增,
			render: function (dom) {
				gridColumnAdd();
			}
		}, {
			type: "button",
			cls: "red",
			id: 'sel_del',
			style: "margin:1px 8px 0px 0px;",
			label: 删除,
			render: function (dom) {
				deleteColumn();
			}
		})
	}
	gridOptions.toolbar = {
		cls: "ui-grid-toolbar",
		items: toolbarItem
	}
	gridOptions.colModel = [{
		title: 列名称,
		width: 200,
		dataType: "string",
		align: "left",
		dataIndx: "field",
		editable: editorFlag,
		editor: function (ui) {
			buildColumnEditor(ui);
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
		width: 200,
		dataType: "string",
		dataIndx: "COLUMN_LABEL",
		editable: editorFlag,
		getEditCellData: saveCell2
	}, {
		title: 外观,
		width: 250,
		dataIndx: "COLUMN_FONTCOLOR",
		render: rendfont,
		editable: false
	}, {
		title: 对齐,
		width: 60,
		dataIndx: "COLUMN_ALIGN",
		align: "center",
		render: rendAlign,
		editable: editorFlag,
		editor: function (ui) {
			var $cell = ui.$cell,
				data = ui.data,
				rowIndx = ui.rowIndxPage,
				colIndx = ui.colIndx;
			var dataCell = $.trim(data[rowIndx][colIndx]);
			var str = "";
			for (var i = 0; i < alignStore.length; i++) {
				var alignStoreArray = alignStore[i];
				str += "<option value='" + alignStoreArray[0] + "' " + (alignStoreArray[0] == dataCell ? 'selected' : '') + ">" + alignStoreArray[1] + "</option>";
			}
			var $sel = $("<select " + disableFlag + " style='width:100%;outline:none;border:1px solid transparent;padding:2px 0px' onblur='selectblur()'>" + str + "</select>").appendTo($cell);
		},
		getEditCellData: saveCell
	}, {
		title: 行合并,
		width: 48,
		dataIndx: "merge",
		render: function (ui) {
			return ui.rowIndx == 2 ? 是 : '';
		},
		editable: false
	}, {
		title: 列行为,
		width: 70,
		dataIndx: "COLUMN_ACTION",
		render: function (ui) {
			var rowData = ui.rowData;
			if (rowData["COLUMN_STATE"] == "1") {
				return ""
			}
			var cellData = rowData["COLUMN_ACTION"];
			var showbutton = "";
			var svgi = "<svg  class=\"icon icon-compose\" ><use xlink:href=\"#icon-compose\"/></svg>";
			if (cellData != null && cellData != "") {
				showbutton = "<button  class= 'button' style='height:21px;padding: 0px 14px 1px 6px;' type='button'>" + svgi + 修改 + "</button>";
			} else {
				showbutton = "<button  class= 'button small' style='height:21px;padding: 0px 14px 1px;' type='button'>" + 配置 + "</button>";
			}
			return showbutton;
		},
		editable: false
	}, {
		title: 显示规则,
		width: 70,
		dataIndx: "COLUMN_SHOWRULE_CONF",
		render: function (ui) {
			var rowData = ui.rowData;
			var cellData = rowData["COLUMN_SHOWRULE"];
			var showbutton = "";
			var svgi = "<svg  class=\"icon icon-compose\" ><use xlink:href=\"#icon-compose\"/></svg>";
			if (cellData != null && cellData != "") {
				showbutton = "<button  class= 'button' style='height:21px;padding: 0px 14px 1px 6px;' type='button'  onclick=\"openConfiguration(" + ui.rowIndx + ",'" + ui.dataIndx + "', true)\">" + svgi + 修改 + "</button>";
			} else {
				showbutton = "<button  class= 'button small' style='height:21px;padding: 0px 14px 1px;' type='button'  onclick=\"openConfiguration(" + ui.rowIndx + ",'" + ui.dataIndx + "', false)\">" + 配置 + "</button>";
			}
			return showbutton;
		},
		editable: false
	}, {
		title: 显示规则,
		dataIndx: "COLUMN_SHOWRULE",
		hidden: true
	}, {
		title: 列状态,
		width: 60,
		dataIndx: "COLUMN_STATE",
		render: function (ui) {
			var rowData = ui.rowData,
				dataIndx = ui.dataIndx,
				cellData = rowData[dataIndx];
			return stateJson[cellData];
		},
		editable: false
	}, {
		dataType: "string",
		dataIndx: "ID",
		hidden: true
	}, {
		dataType: "string",
		dataIndx: "orderIndex",
		hidden: true
	}, {
		dataType: "string",
		dataIndx: "COLUMN_TABLE",
		hidden: true
	}, {
		dataType: "string",
		dataIndx: "COLUMN_TABLEALIAS",
		hidden: true
	}, {
		title: 数据类型,
		dataIndx: "COLUMN_DATATYPE",
		hidden: true
	}];
	gridOptions.dataModel = {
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
			if ((data == null || data.length == 0) && !window.focusTabScrollOnce) {
				parent.changeTabScroll.focusTabScroll("designDatalistZone");
				window.focusTabScrollOnce = true;
			}
			return {
				data: data
			};
		}
	};
	grid = $("#grid").awsGrid(gridOptions);
	grid.on("awsgridrowselect", function (evt, ui) {
		var rowIndx = ui.rowIndx, data = ui.dataModel.data, cellData = data[rowIndx];
//		if(cellData.COLUMN_STATE != "0"){ // 动态列和统计值不可选中
//			grid.awsGrid("selection",{
//				type:"row", 
//				method:"remove",
//				rowIndx:rowIndx
//			});
//			return;
//		}
		cellData[1] = true;
		grid.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: 1
		});
		doIsShowButton();
	});
	grid.on("awsgridrowunselect", function (evt, ui) {
		var rowIndx = ui.rowIndx, data = ui.dataModel.data;
		if (data.length == 0) {
			return;
		}
		data[rowIndx][1] = false;
		doIsShowButton(true);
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
	// 退出编辑状态时的事件(修改显示)
	grid.on("awsgridquiteditmode", function (evt, ui) {
		if (evt.keyCode != 27 && evt.keyCode != 9) {
			grid.awsGrid("saveEditCell");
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
		return true;
	});
	grid.on("awsgridrefresh", function (evt, ui) {
		doIsShowButton();
		if (!window.focusTabScrollOnce) {
			parent.changeTabScroll.focusTabScroll("designDatalistZone");
			window.focusTabScrollOnce = true;
		}
	});
	// 保存后事件
	grid.on("awsgridsaverefreshafter", function (evt, ui) {
		var data = ui.data, rowIndxPage = ui.rowIndxPage, dataIndx = ui.dataIndx, valjson = data[rowIndxPage][dataIndx];
		if (dataIndx == "field") {
			var label = "";
			for (var i = 0; i < columns.length; i++) {
				if (columns[i]["COLUMN_FIELD"] == data[rowIndxPage]["field"]) {
					data[rowIndxPage]["COLUMN_LABEL"] = columns[i]["COLUMN_LABEL"];
					data[rowIndxPage]["COLUMN_DATATYPE"] = columns[i]["COLUMN_DATATYPE"];
					data[rowIndxPage]["COLUMN_TABLE"] = columns[i]["COLUMN_TABLE"];
					data[rowIndxPage]["COLUMN_TABLEALIAS"] = columns[i]["COLUMN_TABLEALIAS"] ? columns[i]["COLUMN_TABLEALIAS"] : "";
					data[rowIndxPage]["COLUMN_SHOWRULE"] = columns[i]["COLUMN_SHOWRULE"] ? columns[i]["COLUMN_SHOWRULE"] : "";
					data[rowIndxPage]["COLUMN_ALIGN"] = columns[i]["COLUMN_DATATYPE"] == "NUMBER" ? "right" : "left";
					break;
				}
			}
			grid.awsGrid("setEditData", data[rowIndxPage]);
			grid.awsGrid("refreshRow", {rowIndx: rowIndxPage});
		}
	});
}

function doIsShowButton(isUnSelect) { // 检查删除按钮的隐藏
	var rowindexs = grid.awsGrid("getSelectRowIndx");
	if (rowindexs != null && rowindexs.length > (isUnSelect ? 1 : 0)) {
		$("button[id^='sel_']").show();
	} else {
		$("button[id^='sel_']").hide();
	}
}

var saveCell = function (ui) {
	var $cell = ui.$cell;
	return $cell.children().val();
}
var saveCell2 = function (ui) {
	var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, dataIndx = ui.dataIndx;
	var rval = $cell.children().val();
	return rval;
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
	}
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
		treeObj.setting.dataModel.params.appId = treeNode.appid;
		treeObj.setting.dataModel.params.requestType = 'BMFormCategory';
		treeObj.setting.dataModel.params.param1 = treeNode.name;
		treeObj.setting.dataModel.params.param2 = treeNode.name;
		treeObj.setting.dataModel.params.param3 = "0";
	}
	var tnid = $.escapeSelector(treeNode.id);
	var isClose = $("#tree_switch_" + tnid).is(".root-close");
	if (isClose) {
		$("#tree_li_" + treeNode.id).find("ul").remove();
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
				content: 此数据列表已绑定该数据源注重置配置是否重新绑定,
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
			$("#mergeRows").val("0");
			$("#freezeCols").val("0");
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
	}
}

function changeGridData(fn) {
	grid.awsGrid("clearAllData");
	var formId = $('#formId').val().replace("AWS_NODE_FM_ID_", "");
	formId = formId.replace(/\+/g, "<''!_!''>").replace(/\?\?\?/g, " 1=1 ");
	formId = escape(formId);
	var sqlType = $("input[name=dataSourceType]:checked").val();
	var sql = $("#sqlTextArea").val();
	var ccId = $("#ccUUID").val();
	var params = {
		type: sqlType,
		ccId: ccId,
		sql: sql.replace(/\+/g, "<''!_!''>"),
		formId: formId
	};
	params = escape(awsui.encode(params));
	var datap = {
		cmd: 'CONSOLE_M_DW_DESIGN_REPORT_DATASOURCE_COLUMN_DATA_JSON',
		appId: $('#appId').val(),
		dwViewId: $('#dwViewId').val(),
		params: params,
		processGroupId: $('#processGroupId').val()
	}
	// 获取数据库里的数据
	awsui.ajax.request({
		url: './jd?sid=' + $('#sid').val(),
		type: 'POST',
		data: datap,
		dataType: "json",
		alert: false,
		success: function (data) {
			if (data.result != "error") {
				var isSqlType = $("#dataSourceTypeSQL").prop("checked");
				columns = [];
				for (var i = 0; i < data.data.gridData.length; i++) {
					if (data.data.gridData[i]["HANDLETYPE"] == 2 || data.data.gridData[i]["HANDLETYPE"] == 3) {
						continue;
					}
					var item = data.data.gridData[i];
					var column = item;
					columns.push(column);
					var id = item.COLUMN_FIELD;
					if (id.indexOf(".") < 0) {
						id = item.COLUMN_TABLE + "." + id;
					}
					var sourceItem = {
						id: id,
						text: item.COLUMN_LABEL + "(" + id + ")"
					}
				}
				if (fn != null) {
					fn(true);
				} else if (sqlType == "bo") {
					gridColumnAdd(true);
				}
			} else {
				$.simpleAlert(获取数据源失败, "error", 2000);
				setTimeout(function () {
					parent.errorAfertRefresh(msg, window);
				}, 2000);
				return {
					data: null
				};
			}
		}
	});
}

function rendAlign(ui) {
	var rowData = ui.rowData,
		dataIndx = ui.dataIndx,
		cellData = rowData[dataIndx];
	if (cellData == '') {
		return 居左;
	}
	for (var i = 0; i < alignStore.length; i++) {
		var tmpAlign = alignStore[i];
		if (tmpAlign.length > 1) {
			if (tmpAlign[0] == cellData) {
				return tmpAlign[1];
			}
		}
	}
}

function rendfont(ui) {
	var rowData = ui.rowData,
		dataIndx = ui.dataIndx,
		cellData = rowData[dataIndx];
	var fontStr = '';
	if (cellData && cellData.trim().length > 0) {
		var colWidth = matchValue(cellData, '_colWidth{', '}colWidth_');
		var fontSize = matchValue(cellData, '_fontSize{', '}fontSize_');
		var fontColor = matchValue(cellData, '_fontColor{', '}fontColor_');
		var backgroundColor = matchValue(cellData, '_backgroundColor{', '}backgroundColor_');
		var colWidthUnits = matchValue(cellData, '_colWidthUnits{', '}colWidthUnits_');
		if ($("#tableWidth").is(":hidden") && colWidthUnits == "%") {
			$(".tableWidthTd").show();
		} else {
			checkTableWidth();
		}
		if (colWidth.trim().length > 0 && colWidthUnits.trim().length > 0) {
			fontStr = fontStr + 列宽 + ':' + colWidth + colWidthUnits + ';';
		}
		if (fontSize.trim().length > 0) {
			fontStr = fontStr + 字体大小 + ':' + fontSize + ';';
		}
		if (fontColor.trim().length > 0) {
			fontStr = fontStr + 字体颜色 + ':' + fontColor + ';';
		}
		if (backgroundColor.trim().length > 0) {
			fontStr = fontStr + 背景色 + ':' + backgroundColor;
		}
	}
	fontStr = '<span style="cursor:pointer" title=' + fontStr + '>' + fontStr;
	fontStr += '</span>';
	return fontStr;
}

function checkTableWidth() { // 检查改变列表总宽的显示与否
	var column = getGridData(grid, false);
	if (column) {
		for (var i in column) {
			if (column[i].COLUMN_FONTCOLOR && column[i].COLUMN_FONTCOLOR.indexOf("%") > 0) {
				$(".tableWidthTd").show();
				return;
			}
		}
		$(".tableWidthTd").hide();
	}
}

//grid中select修改时onblur退出编辑
function selectblur() {
	grid.awsGrid("quitEditMode");
}

function matchValue(str0, str1, str2) {
	if (str0.length == 0) {
		return '';
	}
	var str1Length = str1.length;
	if (str1Length == 0) {
		return '';
	}
	var indexof = str0.indexOf(str1);
	if (indexof == -1) {
		return '';
	}
	var lastIndexof = str0.lastIndexOf(str2);
	if (lastIndexof == -1) {
		return '';
	}
	var tmpStr = str0.substring(indexof + str1Length, lastIndexof);
	return tmpStr;
}

/**
 * 复选框值(根据loopType value 取值)
 */
function getCheckboxValue(checkboxNames) {
	if ($("#" + checkboxNames).prop("checked")) {
		return 1;
	}
	return 0;
}

function saveDatas() { // 保存表单
	grid.awsGrid("quitEditMode");
	var dwViewId = $('#dwViewId').val();
	var processGroupId = $('#processGroupId').val();
	var formId = $('#formId').val().replace("AWS_NODE_FM_ID_", "");
	var whereSqlTextArea = $('#whereSqlTextArea').val();
	// 不允许删除时显示复选框 1为显示 0为不显示
	var params = {};
	params['cmd'] = 'CONSOLE_M_DW_DESIGN_REPORT_SAVE';
	params['dwViewId'] = dwViewId;
	params['processGroupId'] = processGroupId;
	params['freezeCols'] = $('#freezeCols').val();
	params['isShowNumberCol'] = getCheckboxValue('isshownumbercol');
	var result = buildData(params);
	if (result === false) {
		return;
	}
	var groupData = getGridData(grid, true);
	if (groupData.length > 0 && sqlDataSourceChanged && newSql.replace(/\s{2,}/g, " ") != oldSql.replace(/\s{2,}/g, " ")) {
		$.simpleAlert(SQL语句发生变化请切换列属性, "info", 2000);
		return false;
	}
	var hasNormalColumn = false;
	for (var c in groupData) {
		if (groupData[c].COLUMN_STATE == "0") {
			hasNormalColumn = true;
			break;
		}
	}
	if (!hasNormalColumn) {
		$.simpleAlert(请至少配置一个普通列, "info", 2000);
		return false;
	}
	params['groupColumn'] = awsui.encode(groupData);
	var mergeRows = $("#mergeRows").val();
	var color = $(".color.select").attr("value");
	var scheme = $("#scheme").val();
	var tableAlign = $("#tableAlign").val();
	var tableWidth = $("#tableWidth").is(":visible") ? $("#tableWidth").val() : 0;
	if (tableWidth && isNaN(tableWidth)) {
		$.simpleAlert(表格总宽度必须为数字, "info", 2000);
		return false;
	}
	var nomal = {};
	for (var i in groupData) {
		var c = groupData[i];
		if (!tableWidth && c.COLUMN_FONTCOLOR && c.COLUMN_FONTCOLOR.indexOf("%") > 0) {
			$.simpleAlert(列属性的外观宽度单位出现百分比表格总宽度不允许为空, "info", 2000);
			return false;
		}
		if (c.COLUMN_STATE == "2" && c.COLUMN_DATATYPE != "NUMBER") {
			$.simpleAlert(统计值必须为数值类型, "info", 2000);
			return false;
		}
		if (c.COLUMN_STATE == "0") {
			if (nomal[c.field]) {
				$.simpleAlert(普通列不允许出现重复列, "info", 2000);
				return false;
			} else {
				nomal[c.field] = 1;
			}
		}
	}
	var reportExtend = {
		mergeRows: mergeRows,
		dataBaseConn: $('#dataBaseConn').val(),
		color: color,
		scheme: scheme,
		tableAlign: tableAlign,
		tableWidth: tableWidth,
		freezeCols: $("#freezeCols").val(),
		subSum: $("#subSum").prop("checked") + "",
		crossSum: $("#crossSum").prop("checked") + ""
	};
	params['reportExtend'] = awsui.encode(reportExtend);
	doAjax(params);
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
				$(".sqlReference:visible").html(ro.data.sqlShow);
				grid.awsGrid("refreshDataAndView");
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

function buildColumnEditor(ui) {
	// TODO 数值型的才能选择sum，avg ，max，min 其他只有count，要与统计字段相互联动限制
	var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
	var cellData = data[rowIndx][colIndx];
	// 编辑行所在flagId值
	if (columns.length != 0) {
		var str = "";
		for (var i = 0; i < columns.length; i++) {
			var c = columns[i];
			str += "<option value='" + c["COLUMN_FIELD"] + "' " + (cellData == c["COLUMN_FIELD"] ? "selected" : "") + ">" + c["COLUMN_LABEL"] + "(" + c["COLUMN_FIELD"] + ")" + "</option>";
		}
		var value = cellData;
		var $sel = $("<select style='width:100%;outline:none;border:1px solid transparent;padding:2px 0px' >" + str + "</select>").appendTo($cell);
	} else {
		$("<input type='text' />").appendTo($cell)
	}
}

function initSQL() {
	oldSql = $.trim($('#sqlTextArea').val());
	if (oldSql.toLowerCase().indexOf("where") > -1) {
		oldSql = oldSql.substring(0, oldSql.toLowerCase().indexOf("where"));
	}
	oldSql = oldSql.toLowerCase();
}

function compareSQL() {
	newSql = $.trim($('#sqlTextArea').val());
	if (newSql.toLowerCase().indexOf("where") > -1) {
		newSql = newSql.substring(0, newSql.toLowerCase().indexOf("where"));
	}
	newSql = newSql.toLowerCase();
}

//增加列
function gridColumnAdd(init) {
	var sqlType = $("input[name=dataSourceType]:checked").val();
	//获取字段
	if (!checkDataSourceByType(sqlType)) {
		return false;
	}
	if ("sql" == sqlType) {
		if (sqlDataSourceChanged) {
			changeGridData(function (init) {
				if (init) {
					doGridColumnAdd("1");
					doGridColumnAdd("2");
				}
				doGridColumnAdd();
				sqlDataSourceChanged = false;
			});
		} else {
			doGridColumnAdd();
		}
	} else {
		if (init) {
			doGridColumnAdd("1");
			doGridColumnAdd("2");
		}
		doGridColumnAdd();
	}
	changeFreezeCols();
	changeMergeRows();
}

function doGridColumnAdd(state) {
	if (columns.length == 0) {
		return;
	}
	var sqlType = $("input[name=dataSourceType]:checked").val();
	if (!checkDataSourceByType()) {
		return;
	}
	var data = grid.awsGrid("option").dataModel.data;
	var newIndex = 0;
	if (typeof (data) != "undefined" && data.length != 0) {
		newIndex = data[data.length - 1]['ORDERINDEX'];
	}
	grid.awsGrid("quitEditMode");
	var newRowJson = {
		'field': '',
		'ID': '0',
		'type': "",
		'COLUMN_DATATYPE': "",
		'COLUMN_TABLE': "",
		'COLUMN_TABLEALIAS': "",
		'alias': "",
		'orderIndex': newIndex + 1,
		'title': "",
		'COLUMN_SHOWRULE': '',
		'COLUMN_STATE': state ? state : '0',
		'HANDLETYPE': 0,
		'COLUMN_FONTCOLOR': "_backgroundColor{}backgroundColor__fontColor{}fontColor__fontSize{13px}fontSize__colWidth{200}colWidth__colWidthUnits{px}colWidthUnits_",
		'COLUMN_ALIGN': "left"
	};
	grid.awsGrid("addRow", newRowJson, "bottom");
}

// 删除分组字段
function deleteColumn() {
	var selectedRows = grid.awsGrid("getSelectedRow");
	$.confirm({
		title: 提示,
		content: 确定要删除选定的行吗,
		onConfirm: function () {
			for (var i = 0; i < selectedRows.length; i++) {
				var selectedRow = selectedRows[i];
				if (selectedRow.COLUMN_STATE == "0") {
					grid.awsGrid("deleteRows", selectedRow, "local");
				}
			}
			checkTableWidth();
			changeFreezeCols();
			changeMergeRows();
		}
	});
}

function isIncludeGrid(c, grid) {
	var datas = grid.awsGrid("option").dataModel.data;
	for (var i = 0; i < datas.length - 1; i++) {
		if (c == datas[i]["field"]) {
			return true;
		}
	}
}

function getGridData(grid, isSave) {
	var griddata = grid.awsGrid("option").dataModel.data;
	var data = [];
	
	function getSize(data) {
		var size = data.length;
		return size;
	}
	
	if (griddata) {
		for (var i = 0; i < griddata.length; i++) {
			griddata[i].ORDERINDEX = getSize(data);
			if (isSave) {
				delete griddata[i].ID;
				delete griddata[i][1];
				delete griddata[i].selectedRow;
				delete griddata[i].rowIndx;
			}
			data.push(griddata[i]);
		}
	}
	return data;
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

// 显示规则
function openConfiguration(rowIndex, columnIndex, isShowClearBtn) {
	var rowData = grid.awsGrid("getRowData", rowIndex);
	var rule = rowData["COLUMN_SHOWRULE"];
	var buttons = [];
	if (typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth) {
	} else {
		buttons.push({
			text: 确定,
			cls: "blue",
			handler: function () {
				var rowData = grid.awsGrid("getRowData", rowIndex);
				rowData = FrmDialog.win().getDisplayValue(rowData);
				grid.awsGrid("setEditData", rowData);
				grid.awsGrid("refreshCell", {
					rowIndx: rowIndex,
					dataIndx: 'COLUMN_SHOWRULE_CONF'
				});
			}
		});
		if (isShowClearBtn) {
			buttons[1] = {
				text: 清除,
				cls: "green",
				handler: function () {
					$.confirm({
						title: 提示,
						content: 确定要清除该配置吗,
						onConfirm: function () {
							var rowData = grid.awsGrid("getRowData", rowIndex);
							rowData["COLUMN_SHOWRULE"] = '';
							grid.awsGrid("refreshCell", {
								rowIndx: rowIndex,
								dataIndx: 'COLUMN_SHOWRULE_CONF'
							});
							FrmDialog.close();
						}
					});
				}
			};
		}
	
	}
	buttons[buttons.length] = {
		text: 取消,
		handler: function () {
			FrmDialog.close();
		}
	};
	var winSize = autoWinSize();
	rule = typeof (rule) == "object" ? JSON.stringify(rule) : rule;
	rule = escape(rule);
	FrmDialog.open({
		height: winSize.height,
		width: winSize.width,
		buttons: buttons,
		title: 显示规则配置,
		url: './w',
		data: {
			rule: rule,
			rowIndx: rowIndex,
			cmd: 'CONSOLE_M_DW_DESIGN_DATAGRID_SHOWRULE_CONFIG_OPEN',
			sid: $('#sid').val(),
			appId: $('#appId').val(),
			boItemName: rowData["field"],
			boName: $('#datasource').val(),
			processGroupName: $('#processGroupName').val(),
			processGroupId: $('#processGroupId').val()
		},
		id: "showRuleDialog"
	});
}

function changeFreezeCols() {
	var data = grid.awsGrid("option").dataModel.data;
	var freeValue = $("#freezeCols").val();
	var freezeNum = 1;
	var options = "<option value='0'>" + 不执行列锁 + "</option>";
	var size = 0;
	if (data) {
		for (var i = 0; i < data.length; i++) {
			var ishidden = data[i].COLUMN_ISHIDDEN;
			if (ishidden != true && ishidden != "true") {
				size++;
			}
		}
		size = size > 1 ? size - 1 : 0;
		for (var i = 0; i < size; i++) {
			options += "<option " + ((freeValue == freezeNum + "") ? "selected" : "") + " value='" + freezeNum + "'>" + 锁定前 + freezeNum + 列 + "</option>";
			freezeNum++;
		}
	}
	$("#freezeCols").html(options);
	if (freeValue > size) {
		$("#freezeCols").customSelect("0");
	}
}

function changeMergeRows() {
	var data = grid.awsGrid("option").dataModel.data;
	var mergeRows = $("#mergeRows").val();
	var mergeNum = 1;
	var options = "<option value='0'>" + 不合并 + "</option>";
	if (data) {
		for (var i = 0; i < data.length; i++) {
			var ishidden = data[i].COLUMN_ISHIDDEN;
			if (ishidden != true && ishidden != "true") {
				options += "<option " + ((mergeRows == mergeNum + "") ? "selected" : "") + " value='" + mergeNum + "'>" + 合并前 + mergeNum + 列 + "</option>";
				mergeNum++;
			}
		}
	}
	$("#mergeRows").html(options);
	$("#mergeRows").customSelect("0");
}

//自定义行为的新增
function addBehaviour() {
	var winSize = autoWinSize();
	var buttons = [{
		text: 确定,
		cls: "blue",
		handler: function () {
			FrmDialog.win().saveBehaviour(0);
		}
	}, {
		text: 关闭,
		handler: function () {
			FrmDialog.close();
		}
	}]
	FrmDialog.open({
		width: winSize.width,
		height: winSize.height,
		buttons: buttons,
		title: 新增行为,
		url: './w',
		data: {
			cmd: 'CONSOLE_M_DW_CUSTOM_BEHAVIOUR_OPEN',
			sid: parent.document.getElementById('sid').value,
			appId: $("#appId").val(),
			dwViewId: parent.document.getElementById('dwViewId').value,
			processGroupId: parent.document.getElementById('processGroupId').value,
			rowindexs: -1
		},
		id: "customBehaviorDialog"
	});
}

// 自定义行为的修改
function modifyBehaviour() {
	var winSize = autoWinSize();
	var value = "";
	var text = "";
	var behavior = getSelectedValue('behavior');
	if (behavior == "" || behavior.length <= 0) {
		$.simpleAlert(请选择要修改的行为, "info", 2000);
		return;
	}
	var buttons = [{
		text: 确定,
		cls: "blue",
		handler: function () {
			FrmDialog.win().saveBehaviour(1);
			parent.$.simpleAlert(修改成功, "ok", 2000);
		}
	}, {
		text: 关闭,
		handler: function () {
			FrmDialog.close();
		}
	}]
	FrmDialog.open({
		width: winSize.width,
		height: winSize.height,
		buttons: buttons,
		title: 修改行为,
		url: './w',
		data: {
			cmd: 'CONSOLE_M_DW_CUSTOM_BEHAVIOUR_OPEN',
			sid: parent.document.getElementById('sid').value,
			dwViewId: parent.document.getElementById('dwViewId').value,
			processGroupId: parent.document.getElementById('processGroupId').value,
			btId: behavior,
			appId: $("#appId").val(),
			rowindexs: -1
		},
		id: "customBehaviorDialog"
	});
}

// 自定义行为的删除
function deleteBehaviour() {
	var dwViewId = document.getElementById("dwViewId").value;
	var behavior = getSelectedValue('behavior');
	if (behavior == "" || behavior.length <= 0) {
		$.simpleAlert(请选择要删除的行为, "info", 2000);
		return;
	}
	if (behavior.length < 27) {
		$.simpleAlert(该行为属于系统内置不支持删除, "info", 2000);
		return;
	}
	awsui.MessageBox.confirm(提示, 确定要删除吗, function () {
		var sid = parent.$('#sid').val();
		var processGroupName = parent.$('#processGroupName').val();
		var processGroupId = parent.$('#processGroupId').val();
		// ajax提交删除
		var params = {};
		params['sid'] = sid;
		params['cmd'] = "CONSOLE_M_DW_CUSTOM_BEHAVIOUR_EXIST_QUERY";
		params['processGroupName'] = processGroupName;
		params['processGroupId'] = processGroupId;
		params['btid'] = behavior;
		params['appId'] = $("#appId").val();
		params['dwViewId'] = dwViewId;
		awsui.ajax.request({
			url: './jd',
			type: 'POST',
			dataType: "json",
			data: params,
			alert: false,
			success: function (ro) {
				if (ro.msg == "isExist") {
					awsui.MessageBox.confirm(提示, 该行为正在被使用是否删除, suiteddeleteBehaviour, null);
				} else if (ro.msg == "notExist") {
					suiteddeleteBehaviour();
				}
			}
		});
	}, null);
}

function suiteddeleteBehaviour() {
	var dwViewId = document.getElementById("dwViewId").value;
	var behavior = getSelectedValue('behavior');
	var sid = parent.document.getElementById('sid').value;
	var processGroupName = parent.document.getElementById('processGroupName').value;
	var processGroupId = parent.document.getElementById('processGroupId').value;
	// ajax提交删除
	var params = {};
	params['sid'] = sid;
	params['cmd'] = "CONSOLE_M_DW_CUSTOM_BEHAVIOUR_REMOVE";
	params['processGroupName'] = processGroupName;
	params['processGroupId'] = processGroupId;
	params['btid'] = behavior;
	params['dwViewId'] = dwViewId;
	params['appId'] = $("#appId").val();
	awsui.ajax.request({
		url: './jd',
		type: 'POST',
		data: params,
		alert: false,
		dataType: "json",
		success: function (ro) {
			if ("ok" == ro.result) {
				setDataGridBehavior(ro.data.behaviorJsonData);
				initSelectByJson("");
				$.simpleAlert(删除成功, "ok", 2000);
				initColumnSelectByJson(behavior, true);
				checkBehaviorButton();
				checkBehaviorInGridData(behavior);
			} else if ("error" == ro.result) {
				var msg = ro.msg;
				if (ro.data && ro.data.desc) {
					msg += "\n" + ro.data.desc;
				}
				$.simpleAlert(msg, "error", 2000);
				setTimeout(function () {
					parent.errorAfertRefresh(msg, window);
				}, 2000);
				return false;
			}
		}
	});
}

// 检查grid里面是否包含已经删除的事件
function checkBehaviorInGridData(behavior) {
	var column = getGridData(grid, false);
	if (column) {
		for (var i in column) {
			if (column[i].COLUMN_ACTION && column[i].COLUMN_ACTION.eventValue == behavior) {
				column[i].COLUMN_ACTION = "";
				grid.awsGrid("refreshCell", {
					rowIndx: i,
					dataIndx: 'COLUMN_ACTION'
				});
			}
		}
	}
}

function initBehaviorConfig() {
	var config = $("#behaviorConfig").val();
	if (config.indexOf("|") > -1) {
		var arr = config.split("|");
		$('#compTitle').val(matchValue(config, '_title{', '}title_'));
		$('#winWidth').val(arr[2]);
		$('#winHeight').val(arr[3]);
		if (arr.length > 4) {
			$('#sideWidth').val(arr[4]);
			if (arr[5] == "1") {
				$("#isMask").check("option", "checked", true);
			} else {
				$("#isMask").check("option", "checked", false);
			}
		}
		return;
	}
	try {
		var obj = JSON.parse(unescape(config));
		$('#compTitle').val(obj["title"] != null ? obj["title"] : "");
		$('#winWidth').val(obj["w"] != null ? obj["w"] : "");
		$('#winHeight').val(obj["h"] != null ? obj["h"] : "");
		$('#innerHeight').val(obj["ih"] != null ? obj["ih"] : "");
		$('#sideWidth').val(obj["sw"] != null ? obj["sw"] : "");
		$("#isMask").check("option", "checked", obj["isMask"] != null && obj["isMask"] == 1 ? true : false);
	} catch (e) {
	}
}

function setDataGridBehavior(obj) {
	dataGridBehavior = typeof (obj) == "string" ? eval(obj) : obj;
}

function getSelectedValue(selectNames) {
	var slt = document.getElementById(selectNames);
	if (slt == null || slt.options == null) {
		return '';
	}
	for (var i = 0; i < slt.options.length; i++)
		if (slt.options[i].selected) {
			return slt.options[i].value;
		}
	return '';
}

function initSelectByJson(val) {
	$("#behavior").empty();
	var str;
	for (var i = 0; i < dataGridBehavior.length; i++) {
		var dataGridBehaviorArray = dataGridBehavior[i];
		str += "<option value='" + dataGridBehaviorArray[0] + "'>" + dataGridBehaviorArray[1] + "</option>";
	}
	$("#behavior").append(str);
	$("#behavior").customSelect(val);
}

function initColumnSelectByJson(val, isDel) {
	var data = grid.awsGrid("option").dataModel.data;
	var isChange = false;
	for (var k = 0; k < data.length; k++) {
		var rowData = data[k];
		if (rowData['COLUMN_BEHAVIOR'] == val) {
			grid.awsGrid("refreshCell", {
				rowIndx: k,
				dataIndx: 'COLUMN_BEHAVIOR'
			});
		}
	}
}

//控制行行为编辑/删除按钮
function checkBehaviorButton() {
	var val = $("#behavior").val();
	if (val == "" || val == "addform" || val == "openform" || val == "openmodifyform" || val == "openreadonlyform") {
		$("#editBehavior").hide();
		$("#deleteBehavior").hide();
	} else {
		$("#editBehavior").show();
		$("#deleteBehavior").show();
	}
}
