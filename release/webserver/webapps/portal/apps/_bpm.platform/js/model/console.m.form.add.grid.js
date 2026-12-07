var grid;
//初始化入口
$(function () {
	initGrid();
});

//初始化grid
function initGrid(serchKey) {
	if (serchKey == undefined) {
		serchKey = "";
	}
	if (grid) {
		grid.awsGrid("destroy");
	}
	var obj = {
		width: "99.6%",
		numberCellWidth: 30,
		height: $(document).height() - $(".aws-grid-header-table").height() - $(".awsui-toolbar").height() - 11,
		topVisible: false,
		bottomVisible: false,
		wrap: false, // 单元格内容超出后内容隐藏显示
		editable: true,
		roundCorners: false,
		hoverMode: 'row',
		selectionModel: {
			type: 'row'
		},
		scrollModel: {
			horizontal: false,
			vertical: true
		}//是否开启水平滚动
	};
	var saveMenuCell = function (ui) {
		var $cell = ui.$cell;
		var row = ui.rowIndx;
		var allData = ui.data[row];
		if (allData != undefined) {
			var dataModel = ui.dataModel;
			var val = $cell.find("select").select2("data")[0].text;
			//改变目标cell的值
			var target = grid.awsGrid("getCell", {
				rowIndx: row,
				colIndx: 1
			});
			if (val.indexOf("【") > -1) {
				var formType = 主表;
				var tmpVal = val.substring(0, val.indexOf("【"));
				var text = val.substring(val.indexOf("【") + 1, val.indexOf("】"));
				var boId = hashStepName.items(tmpVal);
				var isLocal = isLocalByName(tmpVal);
				target.next().children("div").text(text);
				var ft = allData["formType"];
				if (ft != 主表) {
					if (!isHasMaster()) {
						target.next().next().children("div").text(formType);
					} else {
						formType = 子表;
						target.next().next().children("div").text(formType);
					}
				}
				allData["boTitle"] = text;
				allData["boId"] = boId;
				allData["isLocal"] = isLocal;
				allData["formType"] = formType;
				dataModel.data[row] = allData;
				return tmpVal;
			} else {
				if (val == "") {
					//val="请选择模型";
				}
				return val;
			}
		}
	};
	obj.colModel = [{
		title: "",
		dataIndx: 1,
		checkbox: true,
		id: "ck_parent",
		resizable: false,
		align: "center",
		sortable: false,
		width: 30
		//, render:function(ui){
		//	 var rowData = ui.rowData, dataIndx = ui.dataIndx;
		//	 var val = rowData[dataIndx];
		//     str = "";
		//     if (val) {
		//         str = "checked='checked'";
		//     }
		//	 return "<input pid='ck_parent' "+ str +" id='ck_"+ui.rowIndx+"' type='checkbox'/>";
		// }
	}, {
		title: 存储名称 + " ",
		width: 320,
		dataType: "string",
		dataIndx: "boName",
		editable: true,
		render: function (ui) {
			var local = !ui.rowData["isLocal"] ? "<span class='awsui-iconfont' style='margin-right: 4px;' title='" + 外部数据源 + "'>&#59354;</span>" : "";
			return "" + ui.rowData["boName"];
		},
		editor: function (ui) {
			initSelect(ui, metaDatas);
		},
		getEditCellData: saveMenuCell
	}, {
		title: 存储标题,
		width: 170,
		dataType: "string",
		dataIndx: "boTitle",
		editable: false
	}, {
		title: 类型,
		width: 132,
		dataType: "string",
		dataIndx: "formType",
		editable: false
	}, {
		title: "boId",
		width: 30,
		dataType: "string",
		hidden: true,
		dataIndx: "boId"
	}, {
		title: "itemId",
		width: 30,
		dataType: "string",
		hidden: true,
		dataIndx: "itemId"
	}];
	obj.dataModel = {
		location: "remote",
		sorting: "remote",
		dataType: "JSON",
		method: "POST",
		getUrl: function () {
			return {
				url: "./jd",
				data: "sid=" + sid + "&cmd=CONSOLE_M_FORM_DESIGN_MANAGER_DATASOURCE_GRIDJSON&formDefId=" + formDefId + "&query=" + serchKey
			};
		},
		getData: function (dataJSON) {
			return {
				data: dataJSON.data
			};
		}
	};
	grid = $("#sub_grid").awsGrid(obj);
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
	grid.on("awsgridquiteditmode", function (evt, ui) {
		if (evt.keyCode != 27 && evt.keyCode != 9) {
			grid.awsGrid("saveEditCell");
		}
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
}

//检查当前是否存在主表信息
function isHasMaster() {
	var data = grid.awsGrid("option").dataModel.data;
	for (var i = 0; i < data.length; i++) {
		var d = data[i];
		if (d["formType"] == 主表) {
			return true;
		}
	}
	;
	return false;
}

/**
 获取数据
 */
function getGridData() {
	//获取所有未保存的数据
	grid.awsGrid("quitEditMode");
	var modifyDatas = grid.awsGrid("getEditData");
	if (modifyDatas == null) {
		return undefined;
		//$.simpleAlert("数据未修改", "info", 2000);
		//return false;
	}
	if (modifyDatas.length == 0) {
		$.simpleAlert(请选择 + "BO" + 模型, "info", 2000);
		return false;
	}
	var changedata = [];
	for (var k in modifyDatas) {
		var rowMode = grid.awsGrid("getRow", {rowIndxPage: modifyDatas[k]["rowIndx"]});
		if (rowMode.length > 0) {
			changedata.push(modifyDatas[k]);
		}
	}
	modifyDatas = changedata;
	// 添加表单数据源重复校验
	var allData = grid.awsGrid("option", "dataModel").data;
	var fieldName = isRepeat(allData);
	if (fieldName) {
		$.simpleAlert(存储 + "[" + fieldName + "]" + 已经存在 + "，" + 请重新选择, "info", 2000);
		return false;
	}
	for (var i = 0; i < modifyDatas.length; i++) {
		var rec = modifyDatas[i];
		var boId = rec["boId"];
		var itemId = rec["itemId"];
		var newFieldName = rec["boName"];
		var DM = grid.awsGrid("option", "dataModel");
		var count = DM.data.length;
		if (newFieldName == 请选择模型 || newFieldName == "") {
			$.simpleAlert(请选择存储模型, "info", 2000);
			return false;
		}
		// 检查手填写的表名称是否存在
		if (!checkBoName(newFieldName)) {
			$.simpleAlert(存储 + "[" + newFieldName + "]" + 不存在 + "，" + 请重新选择, "info", 2000);
			return false;
		}
	}
	var jsons = new Array();
	for (var index = 0; index < modifyDatas.length; index++) {
		var rec = modifyDatas[index];
		var modifyData = {};
		for (var fileName in rec) {
			var fieldName = fileName;
			if (fieldName != '' && fieldName != '1' && fileName != "selectedRow") {
				var cellValue = rec[fieldName];
				modifyData[fieldName] = cellValue;
			}
		}
		jsons.push(modifyData);
	}
	var jsonstr = awsui.encode(jsons);
	return jsonstr;
}

function isRepeat(array) {
	var hash = {};
	for (var i in array) {
		if (hash[array[i].boName]) {
			return array[i].boName;
		}
		hash[array[i].boName] = array[i].boName;
	}
	return false;
}

//初始化select
function initSelect(ui, arr) {
	var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
	var sources = [];
	for (var i = 0; i < arr.length; i++) {
		var tempLabel = arr[i][1];
		var tempValue = arr[i][0];
		var isLocal = arr[i][3];
		if (arr[i][2] != 'STRUCTURE') {
			sources.push({
				text: tempLabel,
				isLocal: isLocal,
				id: tempValue
			});
		}
	}
	$cell.append("<select type='select2' class='awsui-select2' id='grid-tags'></select>");
	var dataCell = $.trim(data[rowIndx][colIndx]);
	if (dataCell == "") {
		//改变目标cell的值
		var target = grid.awsGrid("getCell", {
			rowIndx: rowIndx,
			colIndx: 2
		});
		target.children("div").text(表单名称);
	}
	if (dataCell == 请选择实体模型 || dataCell == "") {
		dataCell = "";
	}
	$("#grid-tags").val(dataCell);
	var rowIndex = ui.rowIndx;
	var colIndx = ui.colIndx;
	$("#grid-tags").select2({
		width: '100%',
		data: sources,
		templateResult: formatState,
		dropdownCssClass: "awsui-select2-dropdown-height"
	});
	$("#grid-tags").parent().find(".select2-selection--single").height(24);
	$("#grid-tags").on("select2:select", function (e) {
		var data = $(this).select2("data")[0];
		var label = data.text;
		var rowIndex = grid.awsGrid("getSelectRowIndx");
		var target = grid.awsGrid("getCell", {
			rowIndx: rowIndex,
			colIndx: 2
		});
		if (label.indexOf("【") > -1) {
			var text = label.substring(label.indexOf("【") + 1, label.indexOf("】"));
			target.children("div").text(text);
		}
		if (rowIndex != 0) {
			target.next().children("div").text(子表);
		} else {
			target.next().children("div").text(主表);
		}
	});
}

//改变选中的值
function changeSelect(obj, rowIndex, dataIndx) {
	var val = $(obj).val();
	var rowData = grid.awsGrid("getRowData", rowIndex);
	rowData["formType"] = val;
	if (val == 主表) {
		//将表单的Id号给当前的主表
		rowData["itemId"] = parent.$("#formId").val();
	}
	grid.awsGrid("setEditData", rowData);
	grid.awsGrid("refreshCell", {
		rowIndx: rowIndex,
		dataIndx: 'formType'
	});
}

//添加记录
function handleAdd() {
	//getGridData();
	var addData = {
		boName: 请选择实体模型,
		boTitle: 类型,
		formType: 表单类型,
		boId: "0",
		itemId: "0"
	};
	grid.awsGrid("addRow", addData, "bottom");
}

function Hashtable() {
	this._hash = new Object();
	this.add = function (key, value) {
		if (typeof (key) != "undefined") {
			if (this.contains(key) == false) {
				this._hash[key] = typeof (value) == "undefined" ? null : value;
				return true;
			} else {
				return false;
			}
		} else {
			return false;
		}
	};
	this.remove = function (key) {
		delete this._hash[key];
	};
	this.count = function () {
		var i = 0;
		for (var k in this._hash) {
			i++;
		}
		return i;
	};
	this.items = function (key) {
		return this._hash[key];
	};
	this.contains = function (key) {
		return typeof (this._hash[key]) != "undefined";
	};
	this.clear = function () {
		for (var k in this._hash) {
			delete this._hash[k];
		}
	};
};
//删除
var removeItemArr = [];
var removeTitle = [];

function removeItem() {
	var selectionArray = grid.awsGrid("getSelectedRow");
	var formId = parent.$("#formId").val();
	if (selectionArray.length > 0) {
		awsui.MessageBox.confirm(提示, 确定要删除吗, function () {
			var flag = true;
			var selectList = "";
			$(selectionArray).each(function (index, dom) {
				if (dom.itemId) {
					selectList += " " + dom.itemId;
					var title = dom.boTitle + "(" + dom.boName + ")";
					removeItemArr.push(title);
					removeTitle.push(dom.boTitle);
				}
			});
			if (selectList != '') {
				var arr = selectList.split(' ');
				arr.shift();
				// 去除第一个空格
				selectList = arr.join(' ');
			}
			awsui.ajax.request({
				url: './jd',
				method: 'POST',
				dataType: "json",
				alert: false,
				data: {
					sid: sid,
					cmd: 'CONSOLE_M_FORM_DESIGN_DATASOURCE_REMOVE',
					formItemDefIds: selectList,
					formDefId: formId
				},
				success: function (r) {
					if (r.msg) {
						var result = r.result;
						if (result == "ok") {
							for (var i in removeItemArr) {
								var objs = $("#uiTreeIframe", parent.document).contents().find('#tree_ul_3 .tree-items-title');
								var subObjs = $("#designer_ifr", parent.document).contents().find('.aws-form-ux-grid .subReport');
								for (var j = 0; j < objs.length; j++) {
									var obj = $(objs[j]);
									if ($.trim(obj[0].innerText) == removeItemArr[i]) {
										var objId = obj[0].id.replace("tree_span_", 'tree_li_');
										$("#uiTreeIframe", parent.document).contents().find('#' + objId).remove();
										break;
									}
								}
								for (var m = 0; m < subObjs.length; m++) {
									var obj = $(subObjs[m]);
									if ($.trim(obj.val()) == removeTitle[i]) {
										obj.parent().parent().parent().remove();
										parent.subcont = parent.subcont - 1;
										break;
									}
								}
							}
							//保存表单
							parent.saveForm();
							$.simpleAlert(删除成功, 'ok', 1000, {
								model: true,
								callback: function () {
									for (var k = 0; k < selectionArray.length; k++) {
										var index = selectionArray[k].rowIndx;
										grid.awsGrid("deleteRows", selectionArray[k], 'local');
									}
									// parent.dataDialog.close();
								}
							});
						} else {
							$.simpleAlert(r.msg, result, 2000, {
								model: true
							});
						}
					}
				}
			});
		});
	} else {
		$.simpleAlert(请选择要删除的记录, "info", 1000, {
			model: true
		});
	}
}

//表单类型
function formRenderType(ui) {
	var $cell = ui.$cell;
	var rowIndex = ui.rowIndx;
	var colIndx = ui.colIndx;
	var cell = $("#sub_grid").awsGrid("getCell", {
		rowIndx: rowIndex,
		colIndx: 2
	});
	var value = cell.text();
	if (value.indexOf(主表) > -1) {
		$("<select id='formType' onchange='changeSelect(this,\"" + rowIndex + "\",\"" + colIndx + "\")' ><option selected value='" + 主表 + "'>" + 主表 + "</option><option  value='" + 子表 + "'>" + 子表 + "</option></select>").appendTo($cell);
	} else {
		$("<select id='formType' onchange='changeSelect(this,\"" + rowIndex + "\",\"" + colIndx + "\")' ><option  value='" + 主表 + "'>" + 主表 + "</option><option  selected value='" + 子表 + "'>" + 子表 + "</option></select>").appendTo($cell);
	}
}

// 检测当前表明是否在app中
function checkBoName(boName) {
	for (var i = 0; i < metaDatas.length; i++) {
		var tempLabel = metaDatas[i][0];
		if (boName == tempLabel) {
			return true;
		}
	}
	return false;
}

function isLocalByName(val) {
	for (var i = 0, size_i = metaDatas.length; i < size_i; i++) {
		var metaDatum = metaDatas[i];
		if (metaDatum[0] == val) {
			return metaDatum[3];
		}
	}
}

function formatState(data) {
	if (!data.id) {
		return "";
	}
	var isLocal = data.isLocal;
	var text = data.text;
	var option = "<div>";
	var local = !isLocal ? "<span class='awsui-iconfont' style='margin-right: 4px;font-size: 12px;' title='" + 外部数据源 + "'>&#59354;</span>" : "";
	option += "" + text;
	option += "</div>";
	return $(option);
}