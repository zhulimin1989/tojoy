$(document).ready(function () {
	var clientHeight = document.documentElement.clientHeight;
	var clientWidth = document.documentElement.clientWidth;
	$("#mainDiv").height(clientHeight - 2);
	$("#mainDiv").width(clientWidth - 3);
	initParams();
	initGrid();
	$(window).off("scroll").on("scroll", function () {
		parent.changeTabScroll.writeTabScroll("designToolbarZone", $(this).scrollTop());
	});
	parent.getDesignViewList(document.getElementById('dwViewId').value);
});
var sessionId;
var grid;
var color = [["", 默认], ["green", 绿色], ["blue", 蓝色], ["red", 红色]];
var enmu = {
	'EDIT': 'EDIT',
	'SELECT': 'SELECT'
};

function initParams() {
	sessionId = parent.document.getElementById('sid').value;
}

function initGrid() {
	var clientWidth = document.documentElement.clientWidth;
	var extendwidth = 0;
	if (clientWidth > 700) {
		extendwidth = (clientWidth - 680) / 10;
	}
	var gridOptions = {
		width: "100%",
		height: $("#mainDiv").height(),
		numberCell: false,
		scrollModel: {
			horizontal: false,
			vertical: true
		},
		sortable: false,
		topVisible: false,
		bottomVisible: false,
		rowDrag: true,
		editable: true
	};
	var engineType = document.getElementById("engineType").value;
	var toolbarItems = [];
	var grdiDisabled = "";
	var checkboxFlag = true;
	var hiddenfalg = false;
	if (!isReadOnlyAppAuth) {
		toolbarItems.push({
			type: "button",
			cls: "green",
			style: "margin:1px 8px 0px 0px;",
			label: 保存,
			group: "adddel",
			render: function (dom) {
				handleSave();
			}
		}, {
			type: "button",
			cls: "blue",
			style: "margin:1px 8px 0px 0px;",
			group: "adddel",
			label: 新增,
			render: function (dom) {
				handleAdd();
			}
		}, {
			type: "button",
			cls: "red",
			style: "margin:1px 8px 0px 0px;",
			id: "sel_delBtn",
			group: "adddel",
			label: 删除,
			render: function (dom) {
				handleDelete();
			}
		}, {
			type: "button",
			style: "margin:1px 8px 0px 0px;",
			id: "radio_editBtn",
			label: 修改,
			group: "editbtnee",
			render: function (dom) {
				updateExtendButton();
			}
		})
	} else {
		grdiDisabled = "disabled";
		checkboxFlag = false;
		hiddenfalg = true;
	}
	toolbarItems.push({
		type: "button",
		style: "margin:1px 8px 0px 0px;" + ($("#dwType").val() != "0" && $("#dwType").val() != "1" ? "display:none;" : ""),
		id: "openStartButton",
		group: "sec",
		label: engineType == 1 ? 增删权限 : 启动权限,
		render: function (dom) {
			openStart();
		}
	}, {
		type: "button",
		style: "margin:1px 8px 0px 0px;",
		id: "radio_importconfig",
		label: 数据导入配置,
		group: "import",
		render: function (dom) {
			updateImportConfigButton();
		}
	}, {
		type: "button",
		groupStyle: "float:right;",
		id: "urlBtn",
		label: URL外链,
		group: "view",
		render: function (dom, event) {
			if ($(this).attr("init") == null) {
				$("#urlBtn").attr("init", $("#dwViewId").val());
				parent.urltool.init({
					dwViewId: $("#dwViewId").val(),
					button: $("#urlBtn")
				});
				$("#urlBtn").click();
			}
		}
	}, {
		type: "button",
		groupStyle: "float:right;",
		id: "pcout",
		label: PC预览,
		group: "view",
		render: function (dom, event) {
			$(this).attr("value", $("#dwViewId").val());
			parent.previewDw($(this), false, event, true);
		}
	}, {
		type: "button",
		id: "mobileout",
		groupStyle: "float:right;",
		label: 移动预览,
		group: "view",
		render: function (dom, event) {
			$(this).attr("value", $("#dwViewId").val());
			parent.previewDw($(this), true, event, true);
		}
	}, {
		type: "button",
		style: "margin:1px 8px 0px 0px;",
		id: "radio_batchPrintQrDataLink",
		label: 批量打印二维码配置,
		group: "batchPrint",
		render: function (dom) {
			updateBatchPrintQRButton();
		}
	});
	gridOptions.toolbar = {
		cls: "ui-grid-toolbar",
		items: toolbarItems
		
		/*, , {
		 type : "button",
		 cls : "",
		 style : "margin:1px 8px 0px 0px;",
		 label : 新建自定义按钮,
		 render : function(dom) {
		 handlExtend();
		 }
		 }*/
	}
	gridOptions.colModel = [{
		title: "",
		dataIndx: 1,
		checkbox: checkboxFlag,
		id: "ck_parent",
		resizable: false,
		align: "center",
		sortable: false,
		editable: false,
		hidden: hiddenfalg,
		width: 30
	}, {
		title: 按钮名称,
		width: 190 + extendwidth,
		dataType: "string",
		align: "left",
		dataIndx: "BUTTON_NAME",
		editable: checkboxFlag,
		showText: true,
		render: function (ui) {
			var rowData = ui.rowData, dataIndx = ui.dataIndx, cellData = rowData[dataIndx];
			for (var i = 0; i < buttons.length; i++) {
				var buttonArray = buttons[i];
				if (buttonArray[1] == rowData["BUTTON_ID"] && rowData["BUTTON_ID"] != "importDWData") { //i18n
					return supportButtonsOld(buttonArray);
				}
			}
			return cellData;
		},
		editor: function (ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			var dataCell = $.trim(data[rowIndx]["BUTTON_ID"]);
			var str = "";
			for (var i = 0; i < buttons.length; i++) {
				var buttonArray = buttons[i];
				if (buttonArray[1] != "separator" && isHaveSameButton(data, buttonArray[1]) && buttonArray[1] != dataCell) {
					continue;
				}
				if ((buttonArray[1] == "new_ID" && dataCell != "new_ID") || (buttonArray[1] == "delete_ID" && dataCell != "delete_ID")) {
					continue;
				}
				str += "<option value='" + buttonArray[1] + "' " + (buttonArray[1] == dataCell ? 'selected' : '') + ">" + supportButtonsOld(buttonArray) + "</option>";
			}
			str += "<option value='new_toolbar_custom_btn'>" + 新增自定义按钮 + "</option>";
			var $sel = $("<select style='width:100%;outline:none;border:1px solid transparent;padding:2px 0px' onblur='selectblur()' onchange='changeButtonID(this," + rowIndx + ")'>" + str + "</select>").appendTo($cell);
		},
		getEditCellData: saveCell
	}, {
		title: isChartReport() ? PC显示 : PC显示,
		width: 65 + extendwidth / 2,
		dataType: "string",
		align: "center",
		dataIndx: "ISSHOW",
		editable: false,
		render: function (ui) {
			var rowData = ui.rowData, dataIndx = ui.dataIndx, cellData = rowData[dataIndx];
			return "<input " + grdiDisabled + " type='checkbox' class='awsui-checkbox' " + (cellData == true ? 'checked' : '') + " onchange='changeIsShow(this," + ui.rowIndx + ")'/>";
		}
	}, {
		title: 选中显示 + "(PC)",
		width: 75 + extendwidth / 2,
		dataType: "string",
		align: "center",
		hidden: isChartReport(),
		dataIndx: "SELECTSHOW",
		editable: false,
		render: function (ui) {
			var rowData = ui.rowData, dataIndx = ui.dataIndx, cellData = rowData[dataIndx];
			var butid = rowData["BUTTON_ID"];
			if (butid != "delete" && butid != "delete_ID" && butid.length < 32)
				return "";
			return "<input " + grdiDisabled + " type='checkbox' class='awsui-checkbox' " + (cellData == true ? 'checked' : '') + " onchange='changeSelectShow(this," + ui.rowIndx + ")'/>";
		}
	}, {
		title: 按钮颜色 + "(PC)",
		width: 75 + extendwidth / 2,
		dataType: "string",
		align: "center",
		dataIndx: "CLS",
		editable: checkboxFlag,
		render: function (ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			var dataCell = $.trim(data[rowIndx]["BUTTON_ID"]);
			if (dataCell.length < 36) {
				return 默认;
			} else {
				return getColorText(data[rowIndx]["CLS"] != null ? data[rowIndx]["CLS"] : 默认);
			}
		},
		editor: function (ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			var dataCell = $.trim(data[rowIndx]["BUTTON_ID"]);
			if (dataCell.length < 36) {
				grid.awsGrid("quitEditMode");
			} else {
				var str = "";
				for (var i = 0; i < color.length; i++) {
					var cArray = color[i];
					str += "<option value='" + cArray[0] + "' " + (cArray[0] == dataCell ? 'selected' : '') + ">" + cArray[1] + "</option>";
				}
				var $sel = $("<select style='width:100%;outline:none;border:1px solid transparent;padding:2px 0px' onblur='selectblur()'>" + str + "</select>").appendTo($cell);
			}
		},
		getEditCellData: saveCell2
	}, {
		title: 移动端显示,
		width: 65 + extendwidth / 2,
		dataType: "string",
		align: "center",
		dataIndx: "MOBILESHOW",
		editable: false,
		render: function (ui) {
			var rowData = ui.rowData, dataIndx = ui.dataIndx, cellData = rowData[dataIndx];
			var butid = rowData["BUTTON_ID"];
			if (butid == "exportDWData" || butid == "print" || butid == "chartDataView" || butid == "importDWData" || butid == "batchPrintQrDataLink" || butid == "batchPrintFormTpl")
				return "";
			return "<input " + grdiDisabled + " type='checkbox' class='awsui-checkbox' " + (cellData == true ? 'checked' : '') + " onchange='changeMobileSelectShow(this," + ui.rowIndx + ")'/>";
		}
	}, {
		title: 权限,
		width: 80 + extendwidth,
		dataType: "string",
		align: "center",
		dataIndx: "SECURITY",
		editable: false,
		render: function (ui) {
			var rowData = ui.rowData, dataIndx = ui.dataIndx, cellData = rowData[dataIndx], bId = rowData['BUTTON_ID'];
			//var engineType = document.getElementById("engineType").value;
			if (bId == "new" || bId == "delete" || bId == "new_ID" || bId == "delete_ID") {//并且为新增和删除
				return "";
			}
			if (cellData == "") {
				return "<a href='#' onclick=\"openAc('" + rowData['BID'] + "');return false;\" style='color:blue;'>" + 授权 + "</a>";
			} else {
				return "<a href='#' onclick=\"openAc('" + rowData['BID'] + "');return false;\" style='color:blue;' title='" + 点击查看权限 + "'>" + 已授权 + "</a>";
			}
		}
	}, {
		title: 按钮ID,
		width: 230 + extendwidth,
		dataType: "string",
		align: "left",
		editable: false,
		dataIndx: "BUTTON_ID"
	}, {
		dataType: "string",
		dataIndx: "BID",
		hidden: true
	}, {
		dataType: "string",
		dataIndx: "ORDERINDEX",
		hidden: true
	}, {
		dataType: "string",
		dataIndx: "CONFIG",
		hidden: true
	}];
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
			var url = './jd?';
			var data = 'sid=' + sessionId + '&cmd=CONSOLE_M_DW_DESIGN_BUTTON_DATA_JSON&ccid=' + parent.$("#toolBarId").val() + '&appId=' + $("#appId").val() + '&dwViewId=' + $("#dwViewId", window.parent.document).val() + '&processGroupName=' + $("#processGroupName", window.parent.document).val() + '&processGroupId=' + $("#processGroupId", window.parent.document).val();
			return {
				url: url,
				data: data
			};
		},
		getData: function (dataJSON) {
			if (layoutValue.indexOf("LayoutB") > 0 || layoutValue.indexOf("LayoutA") > 0) {
				var data = $.grep(dataJSON.buttons, function (n, i) {
					return (n["BUTTON_ID"] != "save" && n["BUTTON_ID"] != "print");
				});
			}
			if (dataJSON.buttons.length == 0 && !window.focusTabScrollOnce) {
				parent.changeTabScroll.focusTabScroll("designToolbarZone");
				window.focusTabScrollOnce = true;
			}
			return {
				data: dataJSON.buttons
			};
		}
	};
	grid = $("#grid_array").awsGrid(gridOptions);
	grid.on("awsgridrowselect", function (evt, ui) {
		var rowIndx = ui.rowIndx, data = ui.dataModel.data;
		data[rowIndx][1] = true;
		doIsShowButton();
		grid.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: 1
		});
	});
	grid.on("awsgridrowunselect", function (evt, ui) {
		var rowIndx = ui.rowIndx, data = ui.dataModel.data;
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
	//退出编辑状态时的事件(修改显示)
	grid.on("awsgridquiteditmode", function (evt, ui) {
		if (evt.keyCode != 27 && evt.keyCode != 9) {
			grid.awsGrid("saveEditCell");
		}
	});
	grid.on("awsgridrefresh", function (evt, ui) {
		doIsShowButton();
		if (!window.focusTabScrollOnce) {
			parent.changeTabScroll.focusTabScroll("designToolbarZone");
			window.focusTabScrollOnce = true;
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
}

var saveCell = function (ui) {
	var $cell = ui.$cell;
	return $cell.find(":selected").text();
}
var saveCell2 = function (ui) {
	var $cell = ui.$cell;
	var t = $cell.find(":selected");
	if (t.length > 0)
		return $cell.find(":selected").val();
	else
		return "";
}

function handleAdd() {
	grid.awsGrid("quitEditMode");
	var index = grid.awsGrid("getRows").length + 1;
	var bdname = "";
	var bdid = "";
	var data = grid.awsGrid("option").dataModel.data;
	for (var i = 0; i < buttons.length; i++) {
		var buttonArray = buttons[i];
		if (buttonArray[1] != "separator" && isHaveSameButton(data, buttonArray[1])) {
			continue;
		}
		bdname = buttonArray[0];
		bdid = buttonArray[1];
		break;
	}
	var newRowData = {
		BUTTON_ID: bdid,
		BUTTON_NAME: bdname,
		ISSHOW: true,
		SELECTSHOW: false,
		MOBILESHOW: false,
		SECURITY: "",
		BID: "",
		CLS: "",
		ORDERINDEX: 0
	};
	grid.awsGrid("addRow", newRowData, "bottom");
}

function handleDelete() {
	var $tr = grid.awsGrid("getSelectedRow");
	if ($tr.length == 0) {
		$.simpleAlert(请选择要删除的行, "info", 2000);
		return false;
	}
	$.confirm({
		title: 提示,
		content: 确定要删除选定的记录吗,
		onConfirm: function () {
			doDelete();
		}
	});
}

function doDelete() {
	var $tr = grid.awsGrid("getSelectedRow");
	var rowIndexs = grid.awsGrid("getSelectRowIndx");
	var data = grid.awsGrid("option").dataModel.data;
	var dataArray = new Array();
	var count = 0;
	var deleteRows = new Array();
	for (var i = 0; i < rowIndexs.length; i++) {
		//如果选择的row没有bid则直接让总数加1
		var Bid = data[rowIndexs[i]].BID;
		if (Bid == "") {
			data[rowIndexs[i]].ORDERINDEX = "removed";
			count++;
		}
		deleteRows.push(data[rowIndexs[i]]);
	}
	//如果存在未被选择但又未保存的新建数据则加入到临时数组中
	for (var j = 0; j < data.length; j++) {
		if (data[j].BID == "" && data[j].ORDERINDEX != "removed") {
			dataArray[dataArray.length] = data[j];
		}
	}
	//如果删除的如果未存储则直接删除
	if (count < rowIndexs.length) {
		var params = {};
		params['buttons'] = awsui.encode($tr);
		params['cmd'] = 'CONSOLE_M_DW_DESIGN_BUTTON_REMOVE';
		params['sid'] = $('#sid').val();
		params['ccid'] = getCommonParams().ccid;
		params['appId'] = getCommonParams().appId;
		params['dwViewId'] = getCommonParams().dwViewId;
		params['processGroupName'] = getCommonParams().processGroupName;
		params['processGroupId'] = getCommonParams().processGroupId;
		awsui.ajax.request({
			url: './jd',
			type: 'post',
			dataType: "json",
			data: params,
			alert: false,
			success: function (ro) {
				if (ro.result == "ok") {
					grid.awsGrid("refreshDataAndView");
					if (ro.data.isDelFunctionId) {
						//删除相应事件id
						deletebuttonids(ro.data.functionIds);
					}
					$.simpleAlert(删除成功, 'ok', 2000, function () {
						//把未保存但没删除的数据重新填入表格中
						//for (var i = 0; i < dataArray.length; i++) {
						//	grid.awsGrid("addRow", dataArray[i], "bottom");
						//}
						//grid.awsGrid("clearEditData");
					});
					doIsShowButton();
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
	} else {
		//删除行
		grid.awsGrid("deleteRows", deleteRows, "local");
		$.simpleAlert(删除成功, 'ok', 2000);
	}
}

Array.prototype.remove = function (indexNum) {
	if (isNaN(indexNum) || indexNum > this.length) {
		return false;
	}
	this.splice(indexNum, 1);
}

function deletebuttonids(delarray) {
	for (var j = 0; j < buttons.length; j++) {
		for (var i = 0; i < delarray.length; i++) {
			if (buttons[j][1] == delarray[i]) {
				buttons.remove(j);
				j--;
				break;
			}
		}
	}
}

function handleSave() {
	grid.awsGrid("quitEditMode");
	var m = grid.awsGrid("getEditData");
	if (m == null) {
		$.simpleAlert(没有修改数据, "info", 2000);
		return false;
	}
	$("#saveBtn").attr("disabled", true);
	$("#saveBtn").addClass("disable");
	var btn = getGridData(enmu.EDIT);
	var params = {};
	params['buttons'] = awsui.encode(btn);
	params['cmd'] = 'CONSOLE_M_DW_DESIGN_BUTTON_SAVE';
	params['ccid'] = getCommonParams().ccid;
	params['appId'] = getCommonParams().appId;
	params['dwViewId'] = getCommonParams().dwViewId;
	params['processGroupName'] = getCommonParams().processGroupName;
	params['processGroupId'] = getCommonParams().processGroupId;
	var callback = function () {
		grid.awsGrid("refreshDataAndView");
		$.simpleAlert(保存成功, 'ok', 2000);
		$("#saveBtn").removeAttr("disabled");
		$("#saveBtn").removeClass("disable");
	}
	doAjax(params, callback);
}

/**
 * 获取grid中编辑/删除的行 type:edit/select
 */
function getGridData(type) {
	var btns = new Array();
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

function getValueFromRecoder(v) {
	var btn = new Object();
	btn.BID = v['BID'];
	btn.BUTTON_NAME = v['BUTTON_NAME'];
	btn.BUTTON_ID = v['BUTTON_ID'];
	btn.ISSHOW = v['ISSHOW'];
	btn.SELECTSHOW = v['SELECTSHOW'];
	btn.MOBILESHOW = v['MOBILESHOW'];
	btn.CLS = v['CLS'];
	btn.ORDERINDEX = v['ORDERINDEX'];
	btn.CONFIG = v['CONFIG'];
	return btn;
}

function saveNewOrDeleteButton() {
	var btn = getGridData(enmu.EDIT);
	var params = {};
	params['buttons'] = awsui.encode(btn);
	params['cmd'] = 'CONSOLE_M_DW_DESIGN_BUTTON_SAVE';
	params['ccid'] = getCommonParams().ccid;
	params['appId'] = getCommonParams().appId;
	params['dwViewId'] = getCommonParams().dwViewId;
	params['processGroupName'] = getCommonParams().processGroupName;
	params['processGroupId'] = getCommonParams().processGroupId;
	var callback = function () {
		grid.awsGrid("refreshDataAndView");
		$.simpleAlert(保存成功, 'ok', 2000);
	}
	doAjax(params, callback);
}

function getCommonParams() {
	var params = {};
	params['ccid'] = parent.document.frmMain.toolBarId.value;
	params['dwViewId'] = parent.document.frmMain.dwViewId.value;
	params['processGroupName'] = parent.document.frmMain.processGroupName.value;
	params['processGroupId'] = parent.document.frmMain.processGroupId.value;
	params['appId'] = $('#appId').val();
	return params;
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

// 自定义按钮事件
function handlExtend(rowIndex) {
	var winSize = autoWinSize();
	FrmDialog.open({
		buttons: [{
			text: 保存,
			cls: "blue",
			handler: function () {
				FrmDialog.win().saveButton();
			}
		}, {
			text: 关闭,
			handler: function () {
				FrmDialog.close("buttonWinId");
			}
		}],
		title: 新增自定义按钮,
		width: winSize.width,
		height: winSize.height,
		id: "buttonWinId",
		url: "./w",
		data: {
			sid: parent.document.getElementById('sid').value,
			cmd: "CONSOLE_M_DW_CUSTOM_BUTTON_OPEN",
			appId: document.getElementById('appId').value,
			rowindexs: rowIndex,
			processGroupId: parent.document.getElementById('processGroupId').value
		}
	});
}

// 更新自定义按钮
function updateExtendButton() {
	var winSize = autoWinSize();
	var $tr = grid.awsGrid("getSelectedRow");
	if ($tr.length == 0) {
		$.simpleAlert(请选择要修改的自定义按钮, "info", 2000);
		return;
	}
	if ($tr.length > 1) {
		$.simpleAlert(请选择一条记录, "info", 2000);
		return;
	}
	if ($tr.length == 1) {
		var btid = $tr[0]["BUTTON_ID"];
		if (btid.length < 27) {
			$.simpleAlert(按钮为系统内置请选择自定义按钮, "info", 2000);
			return;
		}
		var rowindex = grid.awsGrid("getSelectRowIndx")[0];
		var btnname = $tr[0]["BUTTON_NAME"];
		FrmDialog.open({
			buttons: [{
				text: 保存,
				cls: "blue",
				handler: function () {
					FrmDialog.win().saveButton();
				}
			}, {
				text: 取消,
				handler: function () {
					FrmDialog.close();
				}
			}],
			title: 修改自定义按钮,
			height: winSize.height,
			width: winSize.width,
			url: "./w",
			data: {
				sid: parent.document.getElementById('sid').value,
				cmd: "CONSOLE_M_DW_CUSTOM_BUTTON_OPEN",
				appId: document.getElementById('appId').value,
				rowindexs: rowindex,
				btId: btid,
				processGroupId: parent.document.getElementById('processGroupId').value
			}
		});
	}
}

// 更新默认按钮
function updateDefaultButton() {
	var $tr = grid.awsGrid("getSelectedRow");
	if ($tr.length != 1) {
		$.simpleAlert(请选择一条要修改的系统内置按钮, "info", 2000);
		return false;
	}
	var btnId = $tr[0]["BUTTON_ID"];
	if (btnId == "new" || btnId == "delete" || btnId == "new_ID" || btnId == "delete_ID") {
		var btid = btnId.indexOf("_ID") > -1 ? btnId : btnId + "_ID";
		var btname = $tr[0]["BUTTON_NAME"];
		// ajax提交保存
		var params = {};
		params['sid'] = parent.document.getElementById('sid').value;
		params['appId'] = document.getElementById('appId').value;
		params['cmd'] = "CONSOLE_M_DW_CUSTOM_SAVE";
		params['processGroupName'] = getCommonParams().processGroupName;
		params['processGroupId'] = getCommonParams().processGroupId;
		params['btname'] = btname;
		if (btid == "new_ID") {//新增
			params['eventcall'] = "newF()";
			params['eventscript'] = "function newF(){ \n  addData(); \n  return false; \n}";
		} else {//删除
			params['eventcall'] = "deleteF()";
			params['eventscript'] = "function deleteF() { \n  removeData(); \n return false; \n }";
		}
		params['beforeeventcall'] = "";
		params['beforeeventscript'] = "";
		params['aftereventcall'] = "";
		params['btid'] = "";
		if (btid == "new_ID") {//新增
			params['type'] = "new";
		} else {
			params['type'] = "delete";
		}
		awsui.ajax.request({
			url: './w',
			type: 'POST',
			data: params,
			success: function () {
				openDefaultButtonDialog(grid.awsGrid("getSelectRowIndx")[0], btid);
			}
		});
	} else {
		$.simpleAlert(扩展事件只支持新建和删除按钮事件, "info", 2000);
	}
}

// 弹出对话框 更新按钮事件
function openDefaultButtonDialog(rowindex, btid) {
	var winSize = autoWinSize();
	var buttonso = new Array();
	buttonso.push({
		text: 保存,
		cls: "blue",
		handler: function () {
			FrmDialog.win().saveButton();
		}
	});
	for (var i = 0; i < buttons.length; i++) {
		var buttonArray = buttons[i];
		if (buttonArray[1] == btid) {
			buttonso.push({
				text: 还原,
				handler: function () {
					FrmDialog.win().setSysButtonDefault(btid);
				}
			});
			break;
		}
	}
	buttonso.push({
		text: 取消,
		handler: function () {
			FrmDialog.close();
		}
	});
	FrmDialog.open({
		buttons: buttonso,
		title: 修改 + "：" + (btid == "new_ID" ? 新增 : 删除),
		height: winSize.height,
		width: winSize.width,
		url: "./w",
		data: {
			sid: parent.document.getElementById('sid').value,
			cmd: "CONSOLE_M_DW_CUSTOM_BUTTON_OPEN",
			appId: document.getElementById('appId').value,
			rowindexs: rowindex,
			btId: btid,
			processGroupId: parent.document.getElementById('processGroupId').value
		}
	});
}

// 打开一个授予增、删权限dialog
function openStart(processDefId) {
	var title;
	if (processDefId == null) {
		if (processDefIds.length == 1) {
			processDefId = processDefIds[0][0];
		} else {
			//打开一个popbox
			if ($("#openStartSelect").find("ul").length == 0) {
				var htmlarr = ["<ul>"];
				for (var k in processDefIds) {
					htmlarr.push("<li defId=\"" + processDefIds[k][0] + "\" onclick=\"openStart('" + processDefIds[k][0] + "')\" title=\"" + processDefIds[k][1] + "\">");
					htmlarr.push(processDefIds[k][1]);
					htmlarr.push("</li>");
				}
				htmlarr.push("</ul>");
				$("#openStartSelect div").html(htmlarr.join(""));
			}
			$("#openStartSelect").popbox({
				width: 300,
				height: "auto",
				target: $("#openStartButton")
			});
			return;
		}
	} else {
		var title = 启动权限;
		var selobj = $("#openStartSelect li[defId=" + processDefId + "]");
		$("#openStartSelect li[defId]").removeClass("selected");
		selobj.addClass("selected");
		title = selobj.text() + " " + title;
	}
	var url = './w?sid=' + document.getElementById('sid').value + '&cmd=CONSOLE_M_COMMON_SECURITYGROUP_OPEN&id=' + processDefId + "&permissionType=process";
	var height = autoWinSize().height + 100;
	var width = autoWinSize().width;
	$("#moduleACDialog").height(height - 80);
	$("#moduleACDialog").width(width);
	$("#startupFrame").height(height - 165);
	var opt = {
		buttons: [{
			text: 关闭,
			handler: function () {
				$("#moduleACDialog").dialog("close");
			}
		}]
	};
	if (title) {
		opt.title = title;
	}
	$("#moduleACDialog").dialog(opt);
	$("#startupFrame").attr("src", url);
}

function doInsertRowData(bid, bname) {
	var data = grid.awsGrid("option").dataModel.data;
	var newIndex = 0;
	if (data.length != 0) {
		newIndex = data[data.length - 1]['ORDERINDEX'];
	}
	grid.awsGrid("quitEditMode");
	var insertRowInd = newIndex;
	var json = {
		"BUTTON_ID": bid,
		"BUTTON_NAME": bname,
		"ISSHOW": true,
		"SELECTSHOW": false,
		"SECURITY": "",
		"BID": "",
		"CLS": "",
		"ORDERINDEX": insertRowInd
	};
	grid.awsGrid("addRow", json, "bottom");
}

function doAjax(params, callback) {
	if (!params)
		return;
	params['sid'] = $("#sid").val();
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

function changeButtonID(obj, rowIndex) {
	var buttonId;
	if (obj.value == "new_toolbar_custom_btn") {
		handlExtend(rowIndex);
		return;
	}
	for (var i = 0; i < buttons.length; i++) {
		var buttonArray = buttons[i];
		if (buttonArray[1] == obj.value) {
			buttonId = buttonArray[1];
			break;
		}
	}
	var rowData = grid.awsGrid("getRowData", rowIndex);
	rowData['BUTTON_ID'] = buttonId;
	rowData['ID'] = "0";
	grid.awsGrid("setEditData", rowData);
	grid.awsGrid("refreshCell", {
		rowIndx: rowIndex,
		dataIndx: 'BUTTON_ID'
	});
	doIsShowButton();
}

function changeIsShow(obj, rowIndex) {
	var rowData = grid.awsGrid("getRowData", rowIndex);
	if ($(obj).is(":checked")) {
		rowData["ISSHOW"] = true;
		rowData["SELECTSHOW"] = false;
	} else {
		rowData["ISSHOW"] = false;
	}
	grid.awsGrid("setEditData", rowData);
	grid.awsGrid("refreshCell", {
		rowIndx: rowIndex,
		dataIndx: 'SELECTSHOW'
	});
}

function changeSelectShow(obj, rowIndex) {
	var rowData = grid.awsGrid("getRowData", rowIndex);
	if ($(obj).is(":checked")) {
		rowData["SELECTSHOW"] = true;
		rowData["ISSHOW"] = false;
	} else {
		rowData["SELECTSHOW"] = false;
	}
	grid.awsGrid("setEditData", rowData);
	grid.awsGrid("refreshCell", {
		rowIndx: rowIndex,
		dataIndx: 'ISSHOW'
	});
}

function changeMobileSelectShow(obj, rowIndex) {
	var rowData = grid.awsGrid("getRowData", rowIndex);
	if ($(obj).is(":checked")) {
		rowData["MOBILESHOW"] = true;
	} else {
		rowData["MOBILESHOW"] = false;
	}
	grid.awsGrid("setEditData", rowData);
}

function openAc(id, title) {
	if (id == 0 || id == "") {
		$.simpleAlert(请保存后再授权, "info", 2000);
		return;
	}
	if (title == undefined) {
		title = 按钮访问权限;
	}
	var winSize = autoWinSize();
	var width = winSize.width < 640 ? 640 : winSize.width;
	parent.FrmDialog.open({
		title: title,
		closable: false,
		width: width,
		height: 410,
		onClose: function () {
			grid.awsGrid("refreshDataAndView");
			return false;
		},
		url: "./w",
		data: {
			sid: $("input[name=sid]").val(),
			cmd: "CLIENT_COMMON_AC_ACTION_OPEN",
			resourceId: id,
			resourceType: "platform.dw"
		},
		id: "DWAC",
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

function selectblur() {
	grid.awsGrid('quitEditMode');
}

function isHaveSameButton(data, id) {
	var same = false;
	for (var i in data) {
		if (data[i]["BUTTON_ID"] == id || (id + "_ID") == data[i]["BUTTON_ID"]) {
			same = true;
		}
	}
	return same;
}

function getColorText(val) {
	for (var i = 0; i < color.length; i++) {
		if (color[i][0] == val) {
			return color[i][1];
		}
	}
	return val;
}

function isChartReport() {
	return $("#dwType").val() == "2";
}

function doIsShowButton(isUnSelect) {
	var rowindexs = grid.awsGrid("getSelectRowIndx");
	var checks = $(".checkboxColumn").find("input:checked");
	var datas = grid.awsGrid("option").dataModel.data;
	if (rowindexs != null && rowindexs.length > (isUnSelect ? 1 : 0)) {
		$("button[id^='sel_']").show();
		if (rowindexs.length == 1 || checks.length == 1) {
			var rowindex = rowindexs.length == 1 ? rowindexs[0] : checks.eq(0).parent().parent().attr("pq-row-indx");
			var id = datas[rowindex]["BUTTON_ID"];
			if (id == "new" || id == "delete" || id == "new_ID" || id == "delete_ID") {
				$("button[id='radio_extendBtn']").show();
			} else if (id == "importDWData") {
				$("button[id='radio_importconfig']").show();
			} else if (id == "batchPrintQrDataLink") {
				//当是bo数据源时不显示批量打印二维码设置  sql数据源显示二维码设置
				/*
				if (isSql) {
					$("button[id='radio_batchPrintQrDataLink']").show();
				} else if (isBo) {
					$("button[id='radio_batchPrintQrDataLink']").hide();
				}
				*/
				$("button[id='radio_batchPrintQrDataLink']").show();
			} else if (id.length > 31) {
				$("button[id='radio_editBtn']").show();
			} else {
				$("button[id^='radio_']").hide();
			}
		} else {
			$("button[id^='radio_']").hide();
		}
	} else {
		$("button[id^='sel_']").hide();
		$("button[id^='radio_']").hide();
	}
}

function changeConfig(config, rowIndex) {
	var rowData = grid.awsGrid("getRowData", rowIndex);
	rowData["CONFIG"] = config;
	grid.awsGrid("setEditData", rowData);
	grid.awsGrid("refreshCell", {
		rowIndx: rowIndex,
		dataIndx: 'CONFIG'
	});
}

function changeBtnName(btnName, rowIndex) {
	var rowData = grid.awsGrid("getRowData", rowIndex);
	for (var i = 0; i < buttons.length; i++) {
		var buttonArray = buttons[i];
		if (buttonArray[1] == rowData["BUTTON_ID"]) { //i18n
			buttonArray[0] = btnName;
			buttonArray[2] = btnName;
		}
	}
	rowData["BUTTON_NAME"] = btnName;
	grid.awsGrid("setEditData", rowData);
	grid.awsGrid("refreshCell", {
		rowIndx: rowIndex,
		dataIndx: 'BUTTON_NAME'
	});
}

function updateImportConfigButton() {
	var rowIndexs = grid.awsGrid("getSelectRowIndx");
	if (rowIndexs.length > 1) {
		$.simpleAlert(请选择一条记录, "info", 2000);
		return;
	}
	var rowIndex = rowIndexs[0];
	var rowDatas = grid.awsGrid("getSelectedRow");
	var config = rowDatas[0].CONFIG;
	var btnName = rowDatas[0].BUTTON_NAME;
	var winSize = autoWinSize();
	var buttons = [];
	if (!isReadOnlyAppAuth) {
		buttons.push({
			text: 确定,
			cls: "blue",
			handler: function () {
				if (!FrmDialog.win().validate()) {
					return;
				}
				var config = FrmDialog.win().getImportConfig();
				var btnName = FrmDialog.win().getBtnName();
				changeConfig(config, rowIndex);
				changeBtnName(btnName, rowIndex);
				FrmDialog.close();
			}
		});
	}
	buttons.push({
		text: 关闭,
		handler: function () {
			FrmDialog.close();
		}
	})
	FrmDialog.open({
		buttons: buttons,
		title: "",
		height: document.documentElement.clientHeight - 100,
		width: document.documentElement.clientWidth * 0.9 > 900 ? 900 : document.documentElement.clientWidth * 0.9,
		url: "./w",
		data: {
			sid: parent.document.getElementById('sid').value,
			cmd: "CONSOLE_M_DW_IDE_CONFIG_OPEN",
			appId: getCommonParams().appId,
			processGroupName: getCommonParams().processGroupName,
			processGroupId: getCommonParams().processGroupId,
			dwViewId: getCommonParams().dwViewId,
			config: config,
			btnName: btnName
		}
	});
}

function supportButtonsOld(buttonArray) {
	return buttonArray[2] == null ? buttonArray[0] : buttonArray[2];
}

function updateBatchPrintQRButton() {
	var rowIndexs = grid.awsGrid("getSelectRowIndx");
	if (rowIndexs.length > 1) {
		$.simpleAlert(请选择一条记录, "info", 2000);
		return;
	}
	var rowIndex = rowIndexs[0];
	var rowDatas = grid.awsGrid("getSelectedRow");
	var config = rowDatas[0].CONFIG;
	var btnName = rowDatas[0].BUTTON_NAME;
	var winSize = autoWinSize();
	var buttons = [];
	if (!isReadOnlyAppAuth) {
		buttons.push({
			text: 确定,
			cls: "blue",
			handler: function () {
				if (!FrmDialog.win().validate()) {
					return;
				}
				var config = FrmDialog.win().getBatchPrintQrConfig();
				//var btnName = FrmDialog.win().getBtnName();
				changeConfig(config, rowIndex);
				//changeBtnName(btnName, rowIndex);
				FrmDialog.close();
			}
		});
	}
	buttons.push({
		text: 关闭,
		handler: function () {
			FrmDialog.close();
		}
	})
	FrmDialog.open({
		buttons: buttons,
		title: "",
		height: 250,
		width: 500,
		url: "./w",
		data: {
			sid: parent.document.getElementById('sid').value,
			cmd: "CONSOLE_M_DW_BATCH_PRINT_QR_OPEN",
			appId: getCommonParams().appId,
			processGroupName: getCommonParams().processGroupName,
			processGroupId: getCommonParams().processGroupId,
			dwViewId: getCommonParams().dwViewId,
			config: config,
			btnName: btnName
		}
	});

}