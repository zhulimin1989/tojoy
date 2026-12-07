/**
 * add by zhangmeng
 * 2013-12-19
 * 批量添加部门
 */
var batchDepartmentGrid;
$(document).ready(function() {
	initbatchDepartmentGrid();
});
//部门grid
function initbatchDepartmentGrid() {
	var obj = {
		width: "100%",
		numberCell : false,
		columnBorders : false,
		editable : true,
		sortable : false,
		height : $(document).height() - $(".awsui-toolbar").height() - 10,
		topVisible : false,
		roundCorners : false,
		selectionModel : {
			type : "none"
		},
		bottomVisible : false,
		wrap : false, // 单元格内容超出后内容隐藏显示
		scrollModel : {
			horizontal : true
		}

	};
	var windowW = window.innerWidth;
	var otherw = (windowW - 150);
	obj.colModel = [{
		title : "",
		dataIndx : 1,
		checkbox : true,
		cls : 'awsui-checkbox',
		id : "ck_parent",
		resizable : false,
		align : "center",
		editable : false,
		sortable : false,
		width : 30,
		render : function(ui) {
			var rowData = ui.rowData;
			var dataIndx = ui.dataIndx;
			var val = rowData[dataIndx];
			str = "";
			if (val) {
				str = "checked='checked'";
			}
			return "<input  pid='ck_parent' " + str + " id='ck_" + ui.rowIndx + "' type='checkbox'/>";
		}
	}, {
		title : "部门名称(<font color='red'>*</font>)",
		dataIndx : 'departmentName',
		width : 120
	}, {
		title : "部门代码",
		dataIndx : 'departmentNo',
		width: otherw * 0.1
	}, {
		title : "区域划分",
		dataIndx : 'departmentZone',
		width: otherw * 0.1
	}, {
		title : "部门类型",
		dataIndx : 'departmentType',
		width: otherw * 0.1
	}, {
		title : extend1Label,
		dataIndx : 'ext1',
		width: otherw * 0.14
	}, {
		title : extend2Label,
		dataIndx : 'ext2',
		width: otherw * 0.14
	}, {
		title : extend3Label,
		dataIndx : 'ext3',
		width: otherw * 0.14
	}, {
		title : extend4Label,
		dataIndx : 'ext4',
		width: otherw * 0.14
	}, {
		title : extend5Label,
		dataIndx : 'ext5',
		width: otherw * 0.14
	}, {
		title : "行ID",
		dataIndx : 'rowId',
		hidden : true
	}, {
		title : "parentDepartmentId",
		dataIndx : 'parentDepartmentId',
		hidden : true
	}];
	orgExtendParams.grid.initColModel(obj.colModel);
	obj.dataModel = {
		location : "remote",
		sorting : "remote",
		paging : "remote",
		dataType : "JSON",
		method : "POST",
		curPage : 1, // 当前页
		rPP : 50, // 页数
		sortDir : "up", // 排序规则
		filterIndx : "",
		filterValue : "",
		getUrl : function() {
			return {
				url : "./jd",
				data : 'sid=' + sessionId + '&cmd=CONSOLE_M_ORG_BATCH_REG_DATA_JSON&batchRegType=department' + '&data=' + "&result="
			};
		},
		getData : function(jsonArray) {
			return {
				data :orgExtendParams.grid.buildDefault( jsonArray.data.datas)
			};
		}
	};
	batchDepartmentGrid = $("#editor-grid").awsGrid(obj);

	// 选中行的事件
	batchDepartmentGrid.on("awsgridrowselect", function(evt, ui) {
		var rowIndx = ui.rowIndx, data = ui.dataModel.data;
		data[rowIndx][1] = true;
		batchDepartmentGrid.awsGrid("refreshCell", {
			rowIndx : rowIndx,
			dataIndx : 1
		});
	});

	// 取消选中行事件
	batchDepartmentGrid.on("awsgridrowunselect", function(evt, ui) {
		var rowIndx = ui.rowIndx, data = ui.dataModel.data;
		data[rowIndx][1] = false;
		batchDepartmentGrid.awsGrid("refreshCell", {
			rowIndx : rowIndx,
			dataIndx : 1
		});
	});

	// 单击单元格事件
	batchDepartmentGrid.on("awsgridcellclick", function(evt, ui) {
		var rowIndx = ui.rowIndx, colIndx = ui.colIndx, column = ui.column, dataModel = ui.dataModel, data = dataModel.data;
		var check = ui.$td.find("input[type=checkbox]");
		if (column && column.dataIndx == 1) {
			if (data[rowIndx]["selectedRow"]) {
				batchDepartmentGrid.awsGrid("selection", {
					type : 'row',
					method : 'remove',
					rowIndx : rowIndx
				});
			} else {
				batchDepartmentGrid.awsGrid("selection", {
					type : 'row',
					method : 'add',
					rowIndx : rowIndx
				});
			}
			evt.stopPropagation();
			return false;
		}
	});
	//保存
	batchDepartmentGrid.on("awsgridquiteditmode", function(evt, ui) {
		if (evt.keyCode != 27 || evt.keyCode != 9) {
			//保存当前正在编辑的单元格
			batchDepartmentGrid.awsGrid("saveEditCell");
		}
	});
};
//插入一行
function addRecords() {
	var newRowData = {
		parentDepartmentId : "",
		departmentName : '',
		departmentNo : '',
		departmentZone : '',
		departmentType : '',
		ext1 : '',
		ext2 : '',
		ext3 : '',
		ext4 : '',
		ext5 : '',
		rowId : '0'
	};
	orgExtendParams.grid.buildDefault([newRowData]);
	batchDepartmentGrid.awsGrid("addRow", newRowData, 'bottom');
}

//删除行
function delRecords() {
	var data = batchDepartmentGrid.awsGrid("getRows");
	if (data.length < 1) {
		$.simpleAlert("请选择要删除的记录", "info");
		return;
	} else {
		batchDepartmentGrid.awsGrid("deleteRows", data, "local");
	}
}

//保存数据
function saveRecords() {
	batchDepartmentGrid.awsGrid("quitEditMode");
	var modifyData = batchDepartmentGrid.awsGrid("getEditData");
	if (modifyData == null) {
		$.simpleAlert("请填写内容", "info", 1000, {
			model : true
		});
		return false;
	}
	// var bindDataStr1 = '_AWSSHEETMODIFYCOUNT{' + modifyData.length + '}AWSSHEETMODIFYCOUNT_ ';
	var bindDataStr0 = '';
	var bindDataStr1 = '';
	for (var index = 0; index < modifyData.length; index++) {
		var rec = modifyData[index];
		var isEmpty = true;
		for (var fileName in rec) {
			var fieldName = fileName;
			if (fieldName != '' && fieldName != '1' && fileName != "selectedRow" && fileName != "rowId" && fileName != "rowIndx") {
				var cellValue = rec[fieldName];
				if (cellValue != "") {
					isEmpty = false;
				}
			}
		}
		if (isEmpty) {
			continue;
		}
		bindDataStr0 = bindDataStr0+rec.rowIndx+ " ";
		bindDataStr1 = bindDataStr1 + '_AWSSHEETMODIFYRECORD' + rec.rowIndx + '{';
		for (var fileName in rec) {
			var fieldName = fileName;
			if (fieldName != '' && fieldName != '1' && fileName != "selectedRow") {
				var cellValue = rec[fieldName];
				if (!validataCellValue(fieldName, cellValue)) {
					return false;
				}
				if (cellValue != '') {
					bindDataStr1 = bindDataStr1 + '_' + fieldName + '{' + cellValue + '}' + fieldName + '_ ';
				}
			}
		}
		bindDataStr1 =bindDataStr1 + '}AWSSHEETMODIFYRECORD' + rec.rowIndx + '_ ';
		// bindDataStr1 = bindDataStr1 + '}AWSSHEETMODIFYRECORD' + rec.rowIndx + '_ ';
	}
	if (bindDataStr0 == '') {
		$.simpleAlert("请填写内容", "info", 1000, {
			model: true
		});
		return false;
	}
	bindDataStr1 = '_AWSSHEETMODIFYCOUNT{' + bindDataStr0.trim() + '}AWSSHEETMODIFYCOUNT_ '+bindDataStr1 + '}AWSSHEETMODIFYRECORD' + rec.rowIndx + '_ ';
	try {
		parent.disableAll();
	} catch (e) {
	}
	awsui.ajax.request({
		url : './jd',
		method : 'POST',
		loadingText : "正在保存 ...",
		data : {
			sid : sessionId,
			cmd : 'CONSOLE_M_ORG_DEPT_BATCH_REG_SAVE',
			companyId : companyId,
			departmentId : departmentId,
			data : bindDataStr1
		},
		success : function(r) {
			if (r.result == "ok") {
				parent.enableAll();
				try {
					if (departmentId == "0") {
						id = "AWS_NODE_OC_ID_" + companyId;
					} else if (departmentId.length > 1) {
						id = "AWS_NODE_OD_ID_" + departmentId;
					}
					var node = parent.parent.orgTree.getNodeById(id);
					parent.parent.loadOrgTreeNode(node);
					parent.departmentGrid.awsGrid("refreshDataAndView");
				} catch(e) {
				}
				parent.FrmDialog.close();
				try {
					var url = "./w?sid=" + sessionId + "&cmd=CONSOLE_M_ORG_DEPT_BATCH_REG_PAGE&companyId=" + companyId + "&departmentId=" + departmentId;
					window.location = url;
				} catch (e) {
				}
			} else {
				parent.enableAll();
			}
		}
	});
}

//验证
function validataCellValue(f, v) {
	if (f == 'departmentName' && v.trim() == '') {
		$.simpleAlert('[部门名称]不允许为空', "info", 2000, {
			model : true
		});
		return false;
	}
	if (f == 'departmentName' && checkSymbols(v, true, false, false)) {
		$.simpleAlert("[部门名称]不允许包含特殊符号<br/>不能包含|'\"。、，+*/%^=\\!&:;~`#<>$", "info", 2000, {
			model : true
		});
		return false;
	}
	if (f == 'departmentNo' && checkSymbols(f, true, false, false)) {
		$.simpleAlert("[部门代码]不允许包含特殊符号<br/>不能包含|'\"。、，+*/%^=\\!&:;~`#<>$", "info", 2000, {
			model : true
		});
		return false;
	}
	if (f == 'departmentType' && checkSymbols(f, true, false, false)) {
		$.simpleAlert("[部门类型]不允许包含特殊符号<br/>不能包含|'\"。、，+*/%^=\\!&:;~`#<>$", "info", 2000, {
			model : true
		});
		return false;
	}
	var b = orgExtendParams.grid.validate(f,v);
	if(!b){
		return b;
	}
	return true;
}

function closeWin() {
	parent.FrmDialog.close();
}
