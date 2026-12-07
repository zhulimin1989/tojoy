var boGrid;
var columestore = [['ENTITY', 实体字段], ['VIRTUAL', 虚拟字段]];
//字段类型
var columntype = [['TEXT', 文本], ['NUMBER', 数值], ['DATE', 日期], ['BIGTEXT', 大文本]];
$(document).ready(function () {
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		loading: true,
		dataType: 'json',
		data: {
			sid: sessionId,
			cmd: 'CONSOLE_M_BO_DESIGN_IFSUPPORTHASHCODE'
		},
		success: function (r) {
			if (r.result == "ok") {
				if (r.data.ifSupportHashcode) {
					$("#boItemHashcode").show();
				}
			}
		}
	});
	if (isBS()) {
		$("#combine").hide();
	}
	//新建bo时隐藏保存按钮
	if (boDefId == "") {
		$('#save').hide();
	}
	data = "sid=" + sessionId + "&cmd=CONSOLE_M_BO_DESIGN_MAP_GET_MAP_LIST_JSON&boDefId=" + boDefId;
	//初始化grid
	initGrid();
	var f = function () {
		var x = $("#filter").val();
		var rows = boGrid.awsGrid("getAllRows");
		if (x == "" || x == null) {
			rowIndx = 0;
		} else if (rows) {
			var rowIndx = null;
			$.each(rows, function (i, obj) {
				if (obj.FIELD_NAME != null && obj.FIELD_NAME.toLowerCase().indexOf(x.toLowerCase()) != -1) {
					rowIndx = obj.rowIndx;
					if (rowIndx == null) {
						rowIndx = i;
					}
					return false;
				}
			});
			if (rowIndx != null) {
				boGrid.awsGrid("scrollY", rowIndx);
				var cell = boGrid.awsGrid("getCell", {rowIndxPage: rowIndx, colIndx: 1});
				if (cell) {
					cell.addClass("highlight");
				}
			}
		}
	}
	$("#filter").keyup(f);
	if (isBS()) {
		$("#ext").hide();
	}
});

function initGrid() {
	var editorFlag = true;
	var checkObj = {
		title: "",
		checkbox: true,
		resizable: false,
		align: "center",
		width: 30,
	};
	var titleJson = {
		title: 标题 + "(<span style='color:red'>*</span>)",
		align: 'left',
		dataIndx: 'FIELD_TITLE',
		editable: true,
		width: 100,
		editor: function (ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			var record = boGrid.awsGrid("getRowData", rowIndx);
			var dataCell = $.trim(data[rowIndx][colIndx]);
			if (dataCell == null) {
				dataCell = "";
			}
			$("<input id='FIELD_TITLE' class='aws-grid-editor-default' type='text'>").appendTo($cell).val(dataCell);
			closeGrid();
			//titleSearch(rowIndx);
			//编辑状态下，取消input的禁选状态
			$(document).off("selectstart").on("selectstart", "input", function () {
				return true;
			});
		},
		getEditCellData: function (ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			var $cell = ui.$cell;
			return $cell.children().val();
		},
		render: renderText
	};
	if (typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth) {
		editorFlag = false;
		checkObj = {
			title: "",
			resizable: false,
			align: "center",
			width: 30
		};
		titleJson.editable = false;
	} else {
		titleJson.i18n = {
			sid: sessionId,
			appId: $("#appId").val(),
			keyColumn: "UUID",
			createKey: function (ele, ui) {
				var rowData = ui.rowData;
				return $.awsui.i18nHelp.metadataType.META_TYPE_BO_ITEM_NAME + $("#boDefName").val() + "_" + rowData["FIELD_NAME"];
			},
			metadataType: $.awsui.i18nHelp.metadataType.META_TYPE_BO_ITEM_NAME
		};
	}
	var hideWhenBS = isBS();
	var obj = {
		width: "99.8%",
		height: $(document).height() - $(".awsui-toolbar").height() - 14 - 18,
		roundCorners: false,
		wrap: false,
		bottomVisible: false,
		sortable: false,
		rowDrag: editorFlag,
		selectionModel: {
			type: "none",
			model: "single"
		},
		topVisible: false,
		numberCellWidth: 40,
		scrollModel: {
			vertical: true,
			horizontal: true
		},
		editable: editorFlag
	};
	obj.colModel = [checkObj, {
		title: 名称 + "(<span style='color:red'>*</span>)",
		sortable: true,
		width: 100,
		editable: editorFlag,
		dataIndx: 'FIELD_NAME',
		editor: function (ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			var record = boGrid.awsGrid("getRowData", rowIndx);
			var dataCell = $.trim(data[rowIndx][colIndx]);
			//已经存在的行不可编辑
			if (record['rowid'] != "") {
				$("<input id='FIELD_NAME' readonly=true class='aws-grid-editor-default' type='text'>").appendTo($cell).val(dataCell);
			} else {
				$("<input id='FIELD_NAME' class='aws-grid-editor-default' type='text'>").appendTo($cell).val(dataCell);
				try {
					closeGrid();
				} catch (e) {
				}
				//nameSearch(rowIndx);
			}
			//编辑状态下，取消input的禁选状态
			$(document).off("selectstart").on("selectstart", "input", function () {
				return true;
			});
		},
		getEditCellData: function (ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			var record = boGrid.awsGrid("getRowData", rowIndx);
			if (record['rowid'] != "") {
				return record['FIELD_NAME'];
			} else {
				var $cell = ui.$cell;
				return $cell.children().val();
			}
		}
	}, titleJson, {
		title: 类型,
		align: 'center',
		dataIndx: 'FIELD_TYPE',
		width: 60,
		editable: editorFlag,
		render: function (ui) {
			var record = ui.rowData;
			var dataIndx = ui.dataIndx;
			var value = record[dataIndx];
			for (var i = 0; i < columntype.length; i++) {
				if (value == columntype[i][0]) {
					return columntype[i][1];
				}
			}
		},
		editor: function (ui) {
			initSelect(ui, columntype);
		},
		getEditCellData: saveCell
	}, {
		title: 长度 + "(<span style='color:red'>*</span>)",
		align: 'left',
		dataIndx: 'FIELD_LENGTH',
		width: 60,
		align: 'center',
		editor: function (ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			var record = boGrid.awsGrid("getRowData", rowIndx);
			var dataCell = $.trim(data[rowIndx][colIndx]);
			//类型为日期大文本 字段长度不可编辑
			if (record['FIELD_TYPE'] == "DATE") {
				$cell.append("<input id='FIELD_LENGTH' readonly=true class='aws-grid-editor-default' style='text-align:center;' type='text' value='" + dataCell + "'>");
			} else if (record['FIELD_TYPE'] == "BIGTEXT") {
				$cell.append("<input id='FIELD_LENGTH' class='aws-grid-editor-default' style='text-align:center;' type='text' value='" + dataCell + "'>");
			} else {
				$cell.append("<input id='FIELD_LENGTH' class='aws-grid-editor-default' style='text-align:center;' maxlength='5' type='text' value='" + dataCell + "'>");
			}
			//编辑状态下，取消input的禁选状态
			$(document).off("selectstart").on("selectstart", "input", function () {
				return true;
			});
		},
		getEditCellData: function (ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			var record = boGrid.awsGrid("getRowData", rowIndx);
			if (record['FIELD_TYPE'] == "DATE") {
				return record['FIELD_LENGTH'];
			} else {
				var $cell = ui.$cell;
				return $cell.children().val();
			}
		}
	}, {
		title: 允许空,
		sortable: true,
		align: 'center',
		width: 50,
		editable: false,
		dataIndx: 'FIELD_NULLABLE',
		render: renderCheckBox
	}, {
		title: 默认值,
		sortable: true,
		align: 'left',
		width: 200,
		dataIndx: 'FIELD_DEFAULT',
		editor: function (ui) {
			initTextField(ui);
			var rowIndx = ui.rowIndx;
			var rowIndxPage = ui.rowIndxPage;
			if ($("#render_FIELD_DEFAULT_" + rowIndx + "_" + rowIndxPage).length > 0) {
				$("#render_FIELD_DEFAULT_" + rowIndx + "_" + rowIndxPage).next().hide();
			}
			var atObj = ui.$cell.find("input");
			var contextData = {};
			var formulaData = [];
			formulaData.push("BO_" + boDefId);
			contextData.data = formulaData;
			contextData.appId = $("#appId").val();
			var options = {
				height: 21,
				lineWrapping: false,
				sid: sessionId,
				defaultValue: atObj.val(),
				contextData: contextData,
				id: atObj.attr("id"),
				autofocus: true
			}
			var atmirro = atObj.awsFormula(options);
			$(".CodeMirror-scroll")[0].style.setProperty("overflow", "hidden", "important");
			$(".CodeMirror-vscrollbar").css("display", "none");
			atObj.next().find(".rightDiv").css("top", "3px");
			var to = atmirro.getCursor();
			atmirro.setCursor(to.line, atmirro.getValue().length);
			atmirro.focus();
			//编辑状态下，取消input的禁选状态
			$(document).off("selectstart").on("selectstart", "input", function () {
				return true;
			});
		},
		getEditCellData: saveCell,
		render: renderText
	}, {
		title: 'UI' + 组件,
		sortable: true,
		align: 'left',
		width: 120,
		editable: false,
		dataIndx: 'DISPLAY_TYPE',
		render: renderIcon,
		hidden: hideWhenBS
	}, {
		title: 允许显示,
		sortable: true,
		align: 'center',
		width: 70,
		editable: false,
		dataIndx: 'ISDISPLAY',
		render: renderCheckBox,
		hidden: hideWhenBS
	}, {
		title: 允许编辑,
		sortable: true,
		align: 'center',
		width: 70,
		editable: false,
		dataIndx: 'ISMODIFY',
		render: renderCheckBox,
		hidden: hideWhenBS
	}, {
		title: 允许复制,
		sortable: true,
		align: 'center',
		width: 70,
		editable: false,
		dataIndx: 'ISCOPY',
		render: renderCheckBox,
		hidden: hideWhenBS
	}, {
		title: 类型,
		sortable: true,
		align: 'center',
		width: 80,
		dataIndx: 'MAP_TYPE',
		editor: function (ui) {
			initSelect(ui, columestore);
		},
		getEditCellData: saveCell,
		render: function (ui) {
			var record = ui.rowData;
			var dataIndx = ui.dataIndx;
			var value = record[dataIndx];
			for (var i = 0; i < columestore.length; i++) {
				if (value == columestore[i][0]) {
					return columestore[i][1];
				}
			}
		},
		hidden: hideWhenBS
	}, {
		title: 'UUID',
		sortable: true,
		align: 'center',
		width: 275,
		editable: true,
		dataIndx: 'UUID',
		render: function (ui) {
			var record = ui.rowData;
			var dataIndx = ui.dataIndx;
			var value = record[dataIndx];
			return "<span style='font-family: \"Courier New\";'>" + value + "</span>";
		},
		editor: function (ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			var dataCell = $.trim(data[rowIndx][colIndx]);
			$cell.append("<input id='id' readonly='readonly' class='aws-grid-editor-default' type='text' value='" + dataCell + "'>");
			//编辑状态下，取消input的禁选状态
			$(document).off("selectstart").on("selectstart", "input", function () {
				return true;
			});
		},
		getEditCellData: function (ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			var record = boGrid.awsGrid("getRowData", rowIndx);
			return record['UUID'];
		},
		hidden: hideWhenBS
	}, {
		title: 'id',
		sortable: true,
		align: 'left',
		width: 70,
		dataIndx: 'id',
		hidden: true
	}, {
		title: 'VALIDATETYPE',
		sortable: true,
		align: 'left',
		width: 70,
		dataIndx: 'VALIDATETYPE',
		hidden: true
	}, {
		title: 'VALIDATEERR',
		sortable: true,
		align: 'left',
		width: 70,
		dataIndx: 'VALIDATEERR',
		hidden: true
	}, {
		title: 'VALIDATETIP',
		sortable: true,
		align: 'left',
		width: 70,
		dataIndx: 'VALIDATETIP',
		hidden: true
	}, {
		title: 'VALIDATERULE',
		sortable: true,
		align: 'left',
		width: 70,
		dataIndx: 'VALIDATERULE',
		hidden: true
	}, {
		title: 'rowid',
		sortable: true,
		align: 'left',
		width: 70,
		dataIndx: 'rowid',
		hidden: true
	}];
	addItemPropCols(obj.colModel);
	var www = 0;
	$.each(obj.colModel, function (i, o) {
		if (!o.hidden && o.width != null) {
			www += o.width;
		}
	});
	if ($("#AWS_MetaData_Map_Grid").width() < www - 100) {
		obj.scrollModel.horizontal = true;
	}
	obj.dataModel = {
		location: "remote",
		sorting: "remote",
		method: "GET",
		dataType: "TEXT",
		sortDir: "up", // 排序规则
		getUrl: function () {
			return {
				url: './jd',
				data: data
			};
		},
		getData: function (dataJSON) {
			var result = awsui.decode(dataJSON);
			return {
				data: result
			};
		}
	};
	boGrid = $("#AWS_MetaData_Map_Grid").awsGrid(obj);
	//行双击事件
	boGrid.awsGrid({
		cellClick: function (event, ui) {
			cellClick(event, ui);
		}
	});
	boGrid.awsGrid("option", "rowDragCallback", function (source, target) {
		var m = boGrid.awsGrid("getEditData");
		return true;
	});
	boGrid.awsGrid("option", "rowDragSuccessCallback", function (source, target) {
		saveGrid(true);
	});
	boGrid.on("awsgridrowselect", function (evt, ui) {
		var rowIndx = ui.rowIndx, data = ui.dataModel.data;
		data[rowIndx][1] = true;
		boGrid.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: 1
		});
	});
	boGrid.on("awsgridrowunselect", function (evt, ui) {
		var rowIndx = ui.rowIndx, data = ui.dataModel.data;
		data[rowIndx][1] = false;
		boGrid.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: 1
		});
	});
	boGrid.on("awsgridcellclick", function (evt, ui) {
		var rowIndx = ui.rowIndx, colIndx = ui.colIndx, column = ui.column, dataModel = ui.dataModel, data = dataModel.data;
		var check = ui.$td.find("input[type=checkbox]");
		if (column && column.dataIndx == 1) {
			if (data[rowIndx]["selectedRow"]) {
				boGrid.awsGrid("selection", {
					type: 'row',
					method: 'remove',
					rowIndx: rowIndx
				});
			} else {
				boGrid.awsGrid("selection", {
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
	boGrid.on("awsgridquiteditmode", function (evt, ui) {
		//不按Esc 或者  Tab
		if (evt.keyCode != 27 || evt.keyCode != 9) {
			//保存当前正在编辑的单元格
			boGrid.awsGrid("saveEditCell");
		}
	});
}

function saveCell(ui) {
	var $cell = ui.$cell;
	var val = $cell.children().val();
	if (ui.dataIndx == 'FIELD_DEFAULT' && $("#render_FIELD_DEFAULT_" + ui.rowIndx + "_" + ui.rowIndxPage).length > 0) {
		$("#render_FIELD_DEFAULT_" + ui.rowIndx + "_" + ui.rowIndxPage).next().show();
	}
	return val;
};

function addItemPropColsDefData(rec) {
	if (columnExt.length > 0) {
		$.each(columnExt, function (i, item) {
			var vdef = item.vdef;
			if (item.ui == "chkbox") {
				rec[item.name] = vdef;
			} else {
				rec[item.name] = vdef == null ? "" : vdef;
			}
		});
	}
}

function addItemPropCols(colModel) {
	if (columnExt.length > 0) {
		$.each(columnExt, function (i, item) {
			var col = {
				title: item.title,
				align: 'left',
				width: item.width,
				dataIndx: item.name,
				getEditCellData: saveCell
			};
			var ui = item.ui;
			if (ui == "input") {
				col.editable = true;
			} else if (ui == "chkbox") {
				col.align = "center";
				col.editable = false;
				col.render = renderCheckBox;
			} else if (ui == "select") {
				var ref = item.ref;
				col.editor = function (ui) {
					initSelect2(ui, ref);
				}
				col.render = function (ui) {
					var record = ui.rowData;
					var dataIndx = ui.dataIndx;
					var value = record[dataIndx];
					for (var i = 0; i < ref.length; i++) {
						if (value == ref[i][0]) {
							return ref[i][1];
						}
					}
				}
			}
			colModel.splice(11 + i, 0, col);
		});
	}
}

function initSelect2(ui, arr) {
	var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndx, rowIndx = ui.rowIndxPage;
	var dataCell = $.trim(data[rowIndx][ui.colIndx]);
	var str = "";
	for (var i = 0; i < arr.length; i++) {
		var tempLabel = arr[i][1];
		var tempValue = arr[i][0];
		if (dataCell == tempValue) {
			str += "<option selected value='" + tempValue + "'>" + tempLabel + "</option>";
		} else {
			str += "<option value='" + tempValue + "'>" + tempLabel + "</option>";
		}
	}
	$("<select class='aws-grid-editor-select'>" + str + "</select>").appendTo($cell);
}

// 特殊字符显示问题
function renderText(ui) {
	var record = ui.rowData;
	var dataIndx = ui.dataIndx;
	var value = record[dataIndx];
	var v = $('<div/>').text(value).html();
	if (dataIndx == 'FIELD_TITLE') {
		return v;
	} else {
		v = v.replace(/&lt;/g, "<").replace(/&gt;/g, ">");
		var rowIndx = ui.rowIndx;
		var rowIndxPage = ui.rowIndxPage;
		var tmpObj = $("#render_" + dataIndx + "_" + rowIndx + "_" + rowIndxPage);
		if (v != undefined && v.indexOf("@") > -1) {
			var htm = "<input style='border: 0px;display: none;' id='render_" + dataIndx + "_" + rowIndx + "_" + rowIndxPage + "'>";
			var contextData = {};
			contextData.data = [];
			contextData.appId = "";
			var options = {
				height: 24,
				lineWrapping: false,
				sid: sessionId,
				defaultValue: v,
				contextData: contextData,
				id: "render_" + dataIndx + "_" + rowIndx + "_" + rowIndxPage,
				readOnly: "nocursor"
			}
			setTimeout(function () {
				initAwsFormula(options, rowIndx, 3);
			}, 1);
			return htm;
		} else {
			return "<span class='grid_formula'>" + $('<div/>').text(v).html() + "</span>";
		}
	}
}
//处理UI组件默认值初始化CodeMirror add by zhangxl on 2020-08-24
function initAwsFormula(opt, i, errorCount) {
	var tmpObj = $("#" + opt.id);
	if (tmpObj.length > 0){
		if (tmpObj.next().length > 0 && tmpObj.next().hasClass("CodeMirror")) {
		} else {
			tmpObj.parent().css("padding", "0px");
			tmpObj.awsFormula(opt);
			tmpObj.next().find(".rightDiv").remove();
			if (i % 2 == 0) {
				tmpObj.next().css("background", "#fafafa");
			}
			tmpObj.next().find(".CodeMirror-lines")[0].style.setProperty("padding", "1px 0px", "important");
		}
		tmpObj.next().show();
	}else{
		if (errorCount>0) {
			setTimeout(function () {
				errorCount--;
				initAwsFormula(opt, i, errorCount);
			}, 100);
		}
	}
}

//注册一行
function insertRow() {
	DM = boGrid.awsGrid("option", "dataModel");
	var count = DM.data.length;
	var newRowData = {
		FIELD_NAME: '',
		FIELD_TITLE: '',
		FIELD_TYPE: 'TEXT',
		FIELD_LENGTH: '128',
		FIELD_NULLABLE: true,
		FIELD_DEFAULT: '', /*SET_VALIDATE:'true',*/
		DISPLAY_TYPE: 'AWSUI.Text',
		ISDISPLAY: true,
		ISMODIFY: true,
		ISCOPY: false,
		MAP_TYPE: 'ENTITY',
		UUID: '',
		rowid: ''
	};
	addItemPropColsDefData(newRowData);
	boGrid.awsGrid("addRow", newRowData, 'bottom');
}

function saveGrid(isSort) {
	boGrid.awsGrid("quitEditMode");
	var m = boGrid.awsGrid("getEditData");
	var scrollRow;
	if (isSort !== true) {
		if (m == null || m.length == 0) {
			$.simpleAlert(没有修改数据, "info", 2000);
			return false;
		}
		scrollRow = m[m.length - 1].rowIndx;
	}
	var bindDataStr1 = getGridData();
	if (bindDataStr1 == false) {
		return false;
	}
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		loading: true,
		dataType: 'json',
		data: {
			sid: sessionId,
			cmd: 'CONSOLE_M_BO_DESIGN_MAPS_SAVE',
			boDefId: boDefId,
			data: bindDataStr1
		},
		ok: function (r) {
			boGrid.awsGrid("clearEditData");
			reloadGrid(function () {
				if (isSort !== true) {
					boGrid.awsGrid("scrollY", scrollRow);
				}
			});
			if (!r.data) {
				return;
			}
			var convertFieldArr = r.data.convertFieldArr;
			if (convertFieldArr != undefined && convertFieldArr.length > 0) {
				awsui.ajax.request({
					url: './jd',
					method: 'POST',
					loading: true,
					dataType: 'json',
					data: {
						sid: sessionId,
						cmd: 'CONSOLE_M_BO_DESIGN_SMARTUPDATE',
						boDefId: boDefId,
						convertFieldArrStr: JSON.stringify(convertFieldArr)
					},
					ok: function (r) {
						var notifyData = r.data.notifyData;
						for (var i = 0; i < notifyData.length; i++) {
							var notifyObj = notifyData[i];
							if (notifyObj != undefined) {
								$.notification({
									title: notifyObj.title,
									description: notifyObj.description,
									icon: "&#xe75e;",
									delay: 20000,
									fontSize: 45
								})
							}
						}
					}
				});
			}
		}
	});
}

function getGridData() {
	var m = boGrid.awsGrid("option", "dataModel").data;
	if (m == null) {
		return '_AWSSHEETMODIFYCOUNT{' + 0 + '}AWSSHEETMODIFYCOUNT_ ';
	}
	if (!validataFieldNameColumnValue(m)) {
		return false;
	}
	var bindDataStr1 = [];
	for (var i = 0, len = m.length; i < len; i++) {
		var rec = m[i];
		if (!validataRowValue(rec)) {
			return false;
		}
		var bindData = {};
		var ecolV = null;
		for (fieldName in rec) {
			var fieldType_value = rec["FIELD_TYPE"];
			//跳过第二列checkbox字段
			if (fieldName == '1' || fieldName == 'selectedRow') {
				continue;
			}
			if (columnExt != null && columnExt.length > 0) {
				if (ecolV == null) {
					ecolV = {};
				}
				var colExtField = false;
				$.each(columnExt, function (i, item) {
					if (item.name == fieldName) {
						colExtField = true;
						return false;
					}
				});
				if (colExtField) {
					ecolV[fieldName] = rec[fieldName];
					continue;
				}
			}
			if (fieldName != '') {
				var cellValue = rec[fieldName];
				if (!validataCellValue(fieldName, cellValue, fieldType_value)) {
					return false;
				}
				if (String.valueOf(cellValue) != '') {
					bindData[fieldName] = cellValue;
				}
			}
		}
		if (ecolV != null) {
			bindData.propsVal = ecolV;
		}
		bindDataStr1.push(bindData);
	}
	return awsui.encode(bindDataStr1);
}

function validataCellValue(f, v, fieldType) {
	//validate FIELD_NAME
	if (f == "FIELD_NAME") {
		if (/.*[\u4e00-\u9fa5]+.*$/.test(v)) {
			$.simpleAlert("[" + 名称 + "]" + 不允许包含中文, "info", 2000);
			return false;
		}
	}
	if (f == "FIELD_NAME" && /^\d+$/.test(v)) {
		$.simpleAlert("[" + 名称 + "]" + 不允许全是数值, "info", 2000);
		return false;
	}
	if (f == "FIELD_NAME" && /^\d$/.test(v.trim().charAt(0))) {
		$.simpleAlert("[" + 名称 + "]" + 不允许以数值开头, "info", 2000);
		return false;
	}
	if (f == "FIELD_NAME" && !(/^\w+$/.test(v))) {
		$.simpleAlert("[" + 名称 + "]" + 只允许字母 + "(a-zA-Z)、" + 数字 + "(0-9)、" + 下划线 + "(_)", "info", 2000);
		return false;
	}
	if (f == "FIELD_NAME" && v.indexOf("-") > -1) {
		$.simpleAlert("[" + 名称 + "]" + 不允许包含减号, "info", 2000);
		return false;
	}
	if (f == "FIELD_NAME" && v.indexOf("@") > -1) {
		$.simpleAlert("[" + 名称 + "]" + 不允许包含 + "@", "info", 2000);
		return false;
	}
	if (f == "FIELD_NAME" && v.indexOf("#") > -1) {
		$.simpleAlert("[" + 名称 + "]" + 不允许包含 + "#", "info", 2000);
		return false;
	}
	if (f == "FIELD_NAME" && !validateLengthAndSpace(名称, v, 30, false, false)) {
		return false;
	}
	//validate FIELD_TITLE
	if (f == "FIELD_TITLE" && v.indexOf("-") > -1 && v.indexOf("[") > -1 && v.indexOf("]") > -1) {
		$.simpleAlert("[" + 标题 + "]" + 不允许包含减号, "info", 2000);
		return false;
	}
	if (f == "FIELD_TITLE" && !validateLengthAndSpace(标题, v, 50, true, false)) {
		return false;
	}
	//validate FIELD_DEFAULT
	if (f == "FIELD_DEFAULT" && !validateLengthAndSpace(默认值, v, 1000, true, false)) {
		return false;
	}
	//validate FIELD_LENGTH
	if (fieldType == "BIGTEXT") {
		if (f == 'FIELD_LENGTH' && !validateLengthAndSpace(长度, v)) {
			return false;
		}
	} else {
		if (f == 'FIELD_LENGTH' && !validateLengthAndSpace(长度, v, 5, false, true)) {
			return false;
		}
	}
	return true;
}

function validataRowValue(rec) {
	fieldType_value = rec["FIELD_TYPE"];
	fieldLength_value = rec["FIELD_LENGTH"];
	var fieldTitle_value = rec["FIELD_TITLE"];
	if (fieldTitle_value == '') {
		$.simpleAlert("[" + 标题 + "]" + 不允许为空, "info", 2000);
		return false;
	}
	if (fieldLength_value == null) {
	}
	if (fieldType_value == 'TEXT') {
		if (fieldLength_value == "0") {
			$.simpleAlert(长度必须大于 + "0", "info", 2000);
			return false;
		}
		if (!(/(^\d+$)|(^\d+,?\d$)/.test(fieldLength_value))) {
			$.simpleAlert("[" + 长度 + "]" + 不允许为空且必须是数值类型, "info", 2000);
			return false;
		}
		if (!validateLengthAndSpace(长度, fieldLength_value, 4)) {
			return false;
		}
		if (parseInt(fieldLength_value) > 8000) {
			$.simpleAlert("[" + 长度 + "]" + 不允许超过 + "8000", "info", 2000);
			return false;
		}
	}
	if (fieldType_value == 'NUMBER') {
		if (fieldLength_value == "0") {
			$.simpleAlert(长度必须大于 + "0", "info", 2000);
			return false;
		}
		if (fieldLength_value.indexOf(",") > 0) {
			if (parseInt(fieldLength_value.substring(0, fieldLength_value.indexOf(","))) > 19) {
				$.simpleAlert(数值类型字段的长度不能超过 + "19", "info", 2000);
				return false;
			}
		} else {
			if (isNaN(fieldLength_value)) {
				$.simpleAlert(长度必须是数值类型, "info", 2000);
				return false;
			}
			if (parseInt(fieldLength_value) > 19) {
				$.simpleAlert(数值类型字段的长度不能超过 + "19", "info", 2000);
				return false;
			}
		}
	}
	return true;
}

function validataFieldNameColumnValue(modifiedRecords) {
	var fieldKey = '"ACTIONSOFT","BEGINTIME","ENDTIME","EXPIRETIME","ID","ORGID","OWNER","PRIORITY","READTIME","TARGET","WFID","WFSID","WORKFLOWTYPE","ADD","BINDID","PROCESSINSTID","CREATEDATE","CREATEUSER","UPDATEDATE","UPDATEUSER","PROCESSDEFID","ISEND"'
	for (var i = 0, len = modifiedRecords.length; i < len; i++) {
		var rec = modifiedRecords[i];
		// 根据修改的fieldName的遍历所有已有的字段，判断时候有重复
		var newFieldName = rec["FIELD_NAME"];
		if (newFieldName == '') {
			$.simpleAlert('[' + 名称 + ']' + 不允许为空, 'info', 2000, {
				model: true
			});
			return false;
		}
		if (fieldKey.indexOf('"' + newFieldName.toUpperCase() + '",') > -1) {
			$.simpleAlert(名称 + " " + newFieldName + " " + 是系统保留关键字 + "，" + 不允许被使用 + "，" + 请重新填写, "info", 2000);
			return false;
		}
		var rowid = rec["rowid"];
		DM = boGrid.awsGrid("option", "dataModel");
		var count = DM.data.length;
		// 遍历所有已经存在的字段
		for (var j = 0; j < count; j++) {
			var record = boGrid.awsGrid("getRowData", j);
			if (record["rowid"] != 0 && record["rowid"] != rowid) {// rowid不等于0时，并且自己不和自己去比
				var fieldName = record["FIELD_NAME"];
				if (newFieldName.toUpperCase() == fieldName) {
					$.simpleAlert(名称 + " " + newFieldName.toUpperCase() + " " + 已经存在 + "，" + 请重新填写, "info", 2000);
					return false;
				}
			}
		}
		for (var k = 0; k < modifiedRecords.length; k++) {
			if (i == k) {// 自己不和自己去比
				continue;
			}
			var record = modifiedRecords[k];
			var fieldName = record["FIELD_NAME"];
			if (newFieldName == fieldName) {
				$.simpleAlert(名称 + " " + newFieldName.toUpperCase() + " " + 已经存在 + "，" + 请重新填写, "info", 2000);
				return false;
			}
		}
		var fieldTitle_value = rec["FIELD_TITLE"];
		if (fieldTitle_value == '') {
			$.simpleAlert("[" + 标题 + "]" + 不允许为空, "info", 2000);
			return false;
		}
	}
	return true;
}

//初始化文本
function initTextField(ui) {
	var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
	var dataCell = $.trim(data[rowIndx][colIndx]);
	$("<input id='defaultValue_" + rowIndx + "_" + colIndx + "' style='height:20px;border:0px;outline:none;width:100%;' type='text'>").appendTo($cell).val(dataCell);
}

var initType;
var initLen;

function initSelect(ui, arr) {
	var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndx, rowIndx = ui.rowIndxPage;
	var record = boGrid.awsGrid("getRowData", rowIndx);
	colIndx = ui.colIndx;
	initType = record['FIELD_TYPE'];
	initLen = record['FIELD_LENGTH'];
	var dataCell = $.trim(data[rowIndx][colIndx]);
	var str = "";
	for (var i = 0; i < arr.length; i++) {
		var tempLabel = arr[i][1];
		var tempValue = arr[i][0];
		if (dataCell == tempValue)
			str += "<option selected value='" + tempValue + "'>" + tempLabel + "</option>";
		else
			str += "<option value='" + tempValue + "'>" + tempLabel + "</option>";
	}
	if (ui.colIndx == 'FIELD_TYPE') {
		var $sel = $("<select class='aws-grid-editor-select' onchange=changeSelect(this," + rowIndx + ",'" + colIndx + "')>" + str + "</select>").appendTo($cell);
	} else if (ui.colIndx == 'MAP_TYPE' && (record['rowid'] != "")) {
		var $sel = $("<select class='aws-grid-editor-select' disabled='disabled'>" + str + "</select>").appendTo($cell);
	} else {
		var $sel = $("<select class='aws-grid-editor-select'>" + str + "</select>").appendTo($cell);
	}
}

// 列表图标配置
function renderIcon(ui) {
	var record = ui.rowData;
	var dataIndx = ui.dataIndx;
	var value = record[dataIndx];
	var ui = uiList[value];
	if (ui) {
		var iconUrl = ui.iconUrl;
		var title = ui.title;
		if (ui == undefined) {
			return "<img src=../apps/_bpm.platform/img/model/def.gif align='absmiddle'> " + value;
		} else {
			if (iconUrl.indexOf("&#==0") > -1 || iconUrl.indexOf("&#") > -1) {
				return "<i class=\"awsui-iconfont\" style='margin-right: 2px;color:" + ui.iconFontColor + " '> " + iconUrl + "</i>" + title;
			} else {
				return "<img src=" + iconUrl + " align='absmiddle'> " + title;
			}
		}
	}
	return UI组件无效;
}

function deleteRow() {
	var info = 确定要删除吗;
	var rows = boGrid.awsGrid("getRows");
	if (rows.length == 0) {
		$.simpleAlert(请选择要删除的字段);
		return;
	}
	//查找选定的有效记录
	var selectedKeys = [];
	for (i = 0; i < rows.length; i++) {
		if (rows[i].UUID != '') {
			selectedKeys.push(rows[i].UUID);
		}
	}
	if (selectedKeys.length > 0) {
		info = info + 执行删除操作会导致未保存的数据丢失;
		awsui.MessageBox.confirm(提示, info, function () {
			//删除有效数据后台交互
			awsui.ajax.request({
				url: './jd',
				method: 'POST',
				dataType: 'json',
				async: false,
				data: {
					sid: sessionId,
					cmd: 'CONSOLE_M_BO_DESIGN_MAP_REMOVE',
					boDefId: boDefId,
					mapId: awsui.encode(selectedKeys)
				},
				success: function (r) {
					reloadGrid();
				}
			});
		});
	} else {
		boGrid.awsGrid("deleteRows", rows, "local");
	}
}

function openExtWin() {
	var waiturl = "../commons/wait.htm";
	var url = encodeURI("./w?sid=" + sessionId + "&cmd=CONSOLE_M_BM_COLUMN_EXT_PAGE&boDefId=" + boDefId + "&templateType=bofield");
	var buttons = [{
		text: 新增,
		cls: "fr_a green",
		handler: function () {
			FrmDialog.win().doAdd();
		}
	},
		{
			text: 删除,
			handler: function () {
				FrmDialog.win().doDelete();
			}
		},
		{
			text: 应用,
			cls: "fr_b blue",
			handler: function () {
				FrmDialog.win().doApply();
			}
		}];
	openDialog(700, 380, 列属性扩展, url, buttons);
}

function openTemplateWin() {
	var waiturl = "../commons/wait.htm";
	var url = encodeURI("./w?sid=" + sessionId + "&cmd=CONSOLE_M_BM_TEMPLATE_PAGE&boDefId=" + boDefId + "&templateType=bofield");
	var buttons = [{
		text: 确定,
		cls: "fr_b disable blue",
		handler: function () {
			var childwin = FrmDialog.win();
			var result = childwin.getValue();
			if (!result) {
				return false;
			}
			var form = childwin.document.frmMain;
			var selectedKeys = form.selectedKeys.value;
			var addBoDefId = form.addBoDefId.value;
			if (selectedKeys == "") {
				$.simpleAlert(请选择字段信息, "info", 2000);
				return false;
			} else {
				awsui.ajax.request({
					url: './w',
					method: 'POST',
					data: {
						sid: sessionId,
						cmd: 'CONSOLE_M_BO_DESIGN_MAP_CREATETEMPLATEVALUE',
						boDefId: addBoDefId,
						templateList: selectedKeys
					},
					success: function (response, options) {
						var array = awsui.decode(response);
						for (var i = 0; i < array.length; i++) {
							boGrid.awsGrid("addRow", array[i], 'bottom');
						}
						closeDialog();
					}
				});
			}
		}
	}, {
		text: 关闭,
		handler: closeDialog
	}];
	openDialog(700, 380, 从模板中组合, url, buttons);
	//FrmDialog.win().location.href = url;
}

//rendercheckbox
function renderCheckBox(ui) {
	var record = ui.rowData;
	var dataIndx = ui.dataIndx;
	var value = record[dataIndx];
	var rowIndx = ui.rowIndx;
	var colIndx = ui.colIndx;
	var disabledStr = "";
	if (typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth) {
		disabledStr = 'disabled';
	}
	if (value == "true" || value == true) {
		return "<input " + disabledStr + " style='margin-top:3px' type='checkbox' checked=checked onclick=changeCheckValue(this," + rowIndx + ",'" + dataIndx + "')></input>";
	} else {
		return "<input " + disabledStr + " style='margin-top:3px' type='checkbox' onclick=changeCheckValue(this," + rowIndx + ",'" + dataIndx + "')></input>";
	}
}

function renderValidate(ui) {
	var record = ui.rowData;
	var dataIndx = ui.dataIndx;
	var value = record[dataIndx];
	var rowIndx = ui.rowIndx;
	var colIndx = ui.colIndx;
	if (value == "true" || value == true) {
		return "<input style='margin-top:3px' type='checkbox' checked=checked onclick='return false;'></input>";
	} else {
		return "<input style='margin-top:3px' type='checkbox' onclick='return false;'></input>";
	}
//	return "<a href='#'>" + 公式 + "</a>"
}

//选中行
function selectionRow(index) {
	//清除上一次的选中
	boGrid.awsGrid("setSelection", null);
	boGrid.awsGrid("setSelection", {
		rowIndx: index
	});
}

//刷新grid
function reloadGrid(fn) {
	DM = boGrid.awsGrid("option", "dataModel");
	boGrid.awsGrid("refreshDataAndView", null, fn);
}

function changeCheckValue(obj, rowIndex, dataIndx) {
	var rowData = boGrid.awsGrid("getRowData", rowIndex);
	if ($(obj).is(":checked")) {
		rowData[dataIndx] = true;
	} else {
		rowData[dataIndx] = false;
	}
	boGrid.awsGrid("setEditData", rowData);
}

function changeSelect(obj, rowIndex, dataIndx) {
	var rowData = boGrid.awsGrid("getRowData", rowIndex);
	var f = function() {
			    	if (dataIndx == 'FIELD_TYPE') {
			    		if (obj.value == "DATE") {
			    			rowData["FIELD_LENGTH"] = "0";
			    			rowData["DISPLAY_TYPE"] = "AWSUI.Date";
			    		} else if (obj.value == "BIGTEXT") {
			    			rowData["FIELD_LENGTH"] = "2000";
			    			rowData["DISPLAY_TYPE"] = "AWSUI.HTMLEditor";
			    		} else if (obj.value == "NUMBER") {
			    			rowData["DISPLAY_TYPE"] = "AWSUI.Number";
			    			rowData["FIELD_LENGTH"] = "10";
			    		} else if (obj.value == "TEXT") {
			    			rowData["DISPLAY_TYPE"] = "AWSUI.Text";
			    			rowData["FIELD_LENGTH"] = "128";
			    		}
			    	}
			    	if (initType == obj.value) {
			    		rowData["FIELD_LENGTH"] = initLen;
			    	}
			    	boGrid.awsGrid("setEditData", rowData);
			    	boGrid.awsGrid("refreshCell", {
			    		rowIndx: rowIndex,
			    		dataIndx: 'DISPLAY_TYPE'
			    	});
			    	boGrid.awsGrid("refreshCell", {
			    		rowIndx: rowIndex,
			    		dataIndx: 'FIELD_LENGTH'
			    	});
		};
		if (obj.value == 'BIGTEXT' || rowData["FIELD_TYPE"] == 'BIGTEXT') {
		    var options = {
			        title : "",
			        content : HTML组件改变会造成历史数据读取问题,
			        onConfirm : f,
			        onCancel : function(){
			        	obj.value =  rowData["FIELD_TYPE"];
			        }
		    };
		    $.confirm(options);
		}else{
			f();
		}
}

function openDialog(width, height, title, url, buttons) {
	FrmDialog.open({
		width: width,
		height: height,
		title: title,
		url: url,
		buttons: buttons,
		data: {}
	});
}

function closeDialog() {
	FrmDialog.close();
}

function openUIConfig(sessionId, boDefId, mapId, componentId, fieldTitle, fieldName, rowIndx) {
	var dialogTitle = fieldName + '(' + fieldTitle + ')';
	var url = encodeURI('./w?sid=' + sessionId + '&cmd=CONSOLE_M_BO_DESIGN_DISPLAY_OPEN&boDefId=' + boDefId + '&mapId=' + mapId + '&componentId=' + componentId);
	parent.openUIConfigDialog(dialogTitle, url, rowIndx, boGrid.awsGrid("option").dataModel.data.length, boGrid);
}

function cellClick(event, ui) {
	var rowIndx = ui.rowIndx;
	if (ui.dataIndx == 'DISPLAY_TYPE') {
		var record = ui.dataModel.data[rowIndx];
		var rowid = record['rowid'];
		if (rowid <= 0 || record['UUID'] == "") {
			$.simpleAlert(请保存表格中的数据, "info", 2000);
			return false;
		}
		openUIConfig(sessionId, boDefId, record['rowid'], record['FIELD_TYPE'], record['FIELD_TITLE'], record['FIELD_NAME'], rowIndx);
	}
}

//function openCalcFormula(sessionId, boDefId, mapId) {
//	var waiturl = "../commons/wait.htm";
//	var url = encodeURI('./w?sid=' + sessionId + '&cmd=CONSOLE_M_BO_DESIGN_CALCFORMULA_OPEN&boDefId=' + boDefId + '&mapId=' + mapId);
//	var buttons = [{
//		text : 确定,
//		cls : "blue",
//		handler : function() {
//			var childwin = FrmDialog.win();
//			var form = childwin.document.frmMain;
//			var formula = $(form).find("textarea").val();
//			var flag = true;
//			if (formula != "") {
//				flag = childwin.validateFormula(formula);
//			}
//			if(!flag) {
//				return;
//			}
//			awsui.ajax.request({
//				url : './w',
//				method : 'POST',
//				dataType : 'json',
//				data : {
//					sid : form.sid.value,
//					cmd : 'CONSOLE_M_BO_DESIGN_CALCFORMULA_SAVE',
//					boDefId : boDefId,
//					mapId : form.mapId.value,
//					formula : formula
//				},
//				success : function(r, options) {
//					var msg = r.msg;
//					if (r.result != 'ok') {
//						$.simpleAlert(保存失败, r.result, 2000);
//						return false;
//					} else {
//						$.simpleAlert(保存成功, r.result, 2000);
//						closeDialog();
//					}
//					reloadGrid();
//				}
//			});
//		}
//	}, {
//		text : 关闭,
//		handler : closeDialog
//	}];
//	openDialog(700, 340, 公式计算, url, buttons);
//}
function nameSearch(rowIndx) {
	$("#FIELD_NAME").keyup(function (e) {
		var key = $(this).val();
		initNameGrid(e, this, key, rowIndx);
		$(document).on("mousedown.initGrid2", function (e) {
			closeGrid();
		});
		$("#popGrid").on("mousedown.initGrid2_", function (e) {
			e.stopPropagation();
			return false;
		});
	});
}

function titleSearch(rowIndx) {
	$("#FIELD_TITLE").keyup(function (e) {
		var key = $(this).val();
		initTitleGrid(e, this, key, rowIndx);
		$(document).on("mousedown.initGrid", function (e) {
			closeGrid();
		});
		$("#popTitleGrid").on("mousedown.initGrid_", function (e) {
			e.stopPropagation();
			return false;
		});
	});
}

function closeGrid() {
	try {
		$("#popGrid").awsGrid("destroy");
		$("#popGrid").hide();
	} catch (e) {
	}
	try {
		$("#popTitleGrid").awsGrid("destroy");
		$("#popTitleGrid").hide();
	} catch (e) {
	}
}

function initTitleGrid(e, obj, key, index) {
	var left = $(obj).offset().left - 6;
	var top = $(obj).offset().top + $(obj).outerHeight() + 8;
	if (key) {
		$("#popTitleGrid").css("position", 'absolute');
		$("#popTitleGrid").show();
		$("#popTitleGrid").css("top", top);
		$("#popTitleGrid").css("left", left);
		$("#popTitleGrid").css("width", 200);
		$("#popTitleGrid").css("height", 120);
		initEditorTitleGrid(obj, key, index);
	}
	stopPP(e);
}

function initNameGrid(e, obj, key, index) {
	var left = $(obj).offset().left;
	var top = $(obj).offset().top + $(obj).outerHeight();
	if (key) {
		$("#popGrid").css("position", 'absolute');
		$("#popGrid").show();
		$("#popGrid").css("top", top);
		$("#popGrid").css("left", left);
		$("#popGrid").css("width", 200);
		$("#popGrid").css("height", 120);
		initEditorNameGrid(obj, key, index);
	}
	stopPP(e);
}

function stopPP(e) {
	var evt = e || window.event;
	//IE用cancelBubble=true来阻止而FF下需要用stopPropagation方法
	evt.stopPropagation ? evt.stopPropagation() : (evt.cancelBubble = true);
}

//name
function initEditorNameGrid(input, key, index) {
	var obj = {
		title: 名称搜索,
		flexWidth: true,
		height: 120,
		bottomVisible: false,
		topVisible: false,
		wrap: false,
		scrollModel: {
			horizontal: false
		},
		numberCell: false,
		editable: false
	};
	obj.colModel = [{
		title: 名称,
		sortable: false,
		width: 110,
		dataIndx: 'name'
	}, {
		title: 标题,
		sortable: false,
		align: 'left',
		dataIndx: 'title',
		width: 110
	}, {
		title: 类型,
		sortable: false,
		align: 'left',
		dataIndx: 'type',
		width: 80
	}, {
		title: 长度,
		sortable: false,
		align: 'left',
		dataIndx: 'length',
		width: 50
	}, {
		title: 允许为空,
		sortable: false,
		align: 'left',
		dataIndx: 'isNull',
		width: 150
	}];
	obj.dataModel = {
		location: "remote",
		method: "GET",
		getUrl: function () {
			return {
				url: encodeURI('./w?sid=' + sessionId + '&cmd=CONSOLE_M_BO_DESIGN_ALL_META_DATAS&appId=&searchType=name&query=' + key)
			};
		},
		getData: function (dataJSON) {
			var result = awsui.decode(dataJSON);
			return {
				data: result
			};
		}
	};
	$("#popGrid").awsGrid(obj);
	$("#popGrid").awsGrid({
		rowClick: function (event, ui) {
			var rIndx = ui.rowIndx;
			var cr = ui.dataModel.data[rIndx];
			var val = cr.name;
			var name = val.split('.');
			var record = boGrid.awsGrid("getRowData", 1);
			record.FIELD_NAME = name[1].split(">")[1];
			record.FIELD_TITLE = cr.title;
			record.FIELD_TYPE = cr.type;
			record.FIELD_LENGTH = cr.length;
			record.FIELD_NULLABLE = cr.isNull;
			$("#FIELD_NAME").val(name[1].split(">")[1]);
			boGrid.awsGrid("refreshRow", {
				rowIndx: index
			});
			$("#popGrid").awsGrid("destroy");
			$("#popGrid").hide();
			//阻住事件传播
			return false;
		}
	});
}

//title
function initEditorTitleGrid(input, key, index) {
	var obj = {
		title: 标题搜索,
		flexWidth: true,
		height: 120,
		bottomVisible: false,
		topVisible: false,
		wrap: false,
		scrollModel: {
			horizontal: false
		},
		numberCell: false,
		editable: false
	};
	obj.colModel = [{
		title: 标题,
		sortable: false,
		align: 'left',
		dataIndx: 'title',
		width: 110
	}];
	obj.dataModel = {
		location: "remote",
		method: "GET",
		getUrl: function () {
			return {
				url: encodeURI('./w?sid=' + sessionId + '&cmd=CONSOLE_M_BO_DESIGN_ALL_META_DATAS&appId=&searchType=title&query=' + key)
			}
		},
		getData: function (dataJSON) {
			var result = awsui.decode(dataJSON);
			return {
				data: result
			};
		}
	};
	$("#popTitleGrid").awsGrid(obj);
	$("#popTitleGrid").awsGrid({
		rowClick: function (event, ui) {
			var rIndx = ui.rowIndx;
			var cr = ui.dataModel.data[rIndx];
			var val = cr.title;
			//	var name = val.split('.');
			//	var record = boGrid.awsGrid( "getRowData",1);
			//	record.FIELD_NAME=name[1].split(">")[1];
			//	record.FIELD_TITLE=cr.title;
			//	record.FIELD_TYPE=cr.type;
			//	record.FIELD_LENGTH=cr.length;
			//	record.FIELD_NULLABLE=cr.isNull;
			$("#FIELD_TITLE").val(val);
			boGrid.awsGrid("refreshRow", {
				rowIndx: index
			});
			$("#popTitleGrid").awsGrid("destroy");
			$("#popTitleGrid").hide();
			//阻住事件传播
			return false;
		}
	});
}

// 是否结构
function isBS() {
	return ent_type == "STRUCTURE";
}

function openBoItemListWin() {
	$("#hashFields").select2({data: boItemModels, multiple: true});
	$("#hashFields").val(hashFields.split(",")).trigger("change");
	$("#dialog-hashFields").dialog({
		height: 250,
		buttons: [
			{
				text: '确定', cls: "blue", handler: function () {
					var hashFieldArr = $("#hashFields").select2("data");
					var hashFieldsTmp = "";
					for (var i = 0; i < hashFieldArr.length; i++) {
						var field = hashFieldArr[i].id;
						hashFieldsTmp += field + ",";
					}
					if (hashFieldsTmp.length > 0) {
						hashFieldsTmp = hashFieldsTmp.substring(0, hashFieldsTmp.length - 1);
					}
					hashFields = hashFieldsTmp;
					awsui.ajax.request({
						url: './jd',
						method: 'POST',
						loading: true,
						dataType: 'json',
						data: {
							sid: sessionId,
							cmd: 'CONSOLE_M_BO_DESIGN_SAVEHASHFIELDS',
							boDefId: boDefId,
							hashFields: hashFields
						},
						success: function (r) {
							$.simpleAlert("操作成功", "info", 2000, {
								callback: function () {
									$("#dialog-hashFields").dialog("close");
								}
							});
						}
					});
				}
			},
			{
				text: '取消', handler: function () {
					$("#dialog-hashFields").dialog("close");
				}
			}
		]
	});
}