/**
 * add by zhangmeng
 * 2013-12-19
 * 批量添加虚拟部门
 */
var batchVoDepartmentGrid;
$(document).ready(function() {
	initBatchVoDepartmentGrid();
});
function initBatchVoDepartmentGrid() {
	var ww = (window.innerWidth - 30) / 7;
	var obj = {
		width : "100%",
		numberCell : false,
		columnBorders : false,
		editable : true,
		freezeCols : 3,
		editable : true,
		height : $(document).height() - $(".awsui-toolbar").height() - 10,
		topVisible : false,
		bottomVisible : false,
		roundCorners : false,
		selectionModel : {
			type : "none"
		},
		wrap : false, // 单元格内容超出后内容隐藏显示
		scrollModel : {
			horizontal : true
		}

	};
	obj.colModel = [{
		title : "",
		dataIndx : 1,
		checkbox : true,
		cls : 'awsui-checkbox',
		id : "ck_parent",
		editable : false,
		resizable : false,
		align : "center",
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
		sortable : false,
		width: ww
	}, {
		title : "部门代码",
		sortable : false,
		dataIndx : 'departmentNo',
		width: ww
	}, {
		title : "扩展属性1",
		dataIndx : 'ext1',
		sortable : false,
		width: ww
	}, {
		title : "扩展属性2",
		dataIndx : 'ext2',
		sortable : false,
		width: ww
	}, {
		title : "扩展属性3",
		dataIndx : 'ext3',
		sortable : false,
		width: ww
	}, {
		title : "扩展属性4",
		dataIndx : 'ext4',
		sortable : false,
		width: ww
	}, {
		title : "扩展属性5",
		dataIndx : 'ext5',
		sortable : false,
		width: ww
	}, {
		title : "行ID",
		dataIndx : 'rowId',
		hidden : true,
		width: ww
	}];
	obj.dataModel = {
		location : "remote",
		sorting : "remote",
		paging : "remote",
		dataType : "JSON",
		method : "GET",
		curPage : 1, // 当前页
		rPP : 50, // 页数
		sortDir : "up", // 排序规则
		filterIndx : "",
		filterValue : "",
		getUrl : function() {
			return {
				url : "./jd",
				data : 'sid=' + sessionId + '&cmd=CONSOLE_M_ORG_V_BATCH_REG_DATA_JSON&batchRegType=department' + '&data=' + "&result="
			};
		},
		getData : function(jsonArray) {
			return {
				data : jsonArray.data.data
			};
		}
	};
	batchVoDepartmentGrid = $("#editor-grid").awsGrid(obj);

	// 选中行的事件
	batchVoDepartmentGrid.on("awsgridrowselect", function(evt, ui) {
		var rowIndx = ui.rowIndx, data = ui.dataModel.data;
		data[rowIndx][1] = true;
		batchVoDepartmentGrid.awsGrid("refreshCell", {
			rowIndx : rowIndx,
			dataIndx : 1
		});
	});

	// 取消选中行事件
	batchVoDepartmentGrid.on("awsgridrowunselect", function(evt, ui) {
		var rowIndx = ui.rowIndx, data = ui.dataModel.data;
		data[rowIndx][1] = false;
		batchVoDepartmentGrid.awsGrid("refreshCell", {
			rowIndx : rowIndx,
			dataIndx : 1
		});
	});

	// 单击单元格事件
	batchVoDepartmentGrid.on("awsgridcellclick", function(evt, ui) {
		var rowIndx = ui.rowIndx, colIndx = ui.colIndx, column = ui.column, dataModel = ui.dataModel, data = dataModel.data;
		var check = ui.$td.find("input[type=checkbox]");
		if (column && column.dataIndx == 1) {
			if (data[rowIndx]["selectedRow"]) {
				batchVoDepartmentGrid.awsGrid("selection", {
					type : 'row',
					method : 'remove',
					rowIndx : rowIndx
				});
			} else {
				batchVoDepartmentGrid.awsGrid("selection", {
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
	batchVoDepartmentGrid.on("awsgridquiteditmode", function(evt, ui) {
		if (evt.keyCode != 27 || evt.keyCode != 9) {
			//保存当前正在编辑的单元格
			batchVoDepartmentGrid.awsGrid("saveEditCell");
		}
	});
};
//插入一行
function addRecords() {
	var newRowData = {
		departmentName : '',
		departmentNo : '',
		ext1 : '',
		ext2 : '',
		ext3 : '',
		ext4 : '',
		ext5 : '',
		rowId : '0'
	};
	batchVoDepartmentGrid.awsGrid("addRow", newRowData, 'bottom');
}

//删除行
function delRecords() {
	var data = batchVoDepartmentGrid.awsGrid("getRows");
	if (data.length < 1) {
		$.simpleAlert("请选择要删除的记录", "info", 2000, {
			model : true
		});
		return;
	} else {
		batchVoDepartmentGrid.awsGrid("deleteRows", data);
	}
}

//保存数据
function saveRecords() {
	batchVoDepartmentGrid.awsGrid("quitEditMode");
	var modifyData = batchVoDepartmentGrid.awsGrid("getEditData");
	if (modifyData == null) {
		$.simpleAlert("请填写内容", "info", 2000, {
			model : true
		});
		return false;
	}
	var bindDataStr0 = '';
	var bindDataStr1 = '';
	for (var index = 0; index < modifyData.length; index++) {
		var rec = modifyData[index];
		bindDataStr0 = bindDataStr0 + rec.rowIndx + " ";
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
		bindDataStr1 = bindDataStr1 + '}AWSSHEETMODIFYRECORD' + rec.rowIndx + '_ ';
	}
	bindDataStr1 = '_AWSSHEETMODIFYCOUNT{' + bindDataStr0.trim() + '}AWSSHEETMODIFYCOUNT_ ' + bindDataStr1 + '}AWSSHEETMODIFYRECORD' + rec.rowIndx + '_ ';

	awsui.ajax.request({
		url : './jd',
		method : 'POST',
		alert :false,
		data : {
			sid : sessionId,
			cmd : 'CONSOLE_M_ORG_V_DEPARTMENT_BATCH_REG_SAVE',
			companyId : companyId,
			departmentId : departmentId,
			data : bindDataStr1
		},
		success : function(r) {
			if (r.result!="ok") {
				var msgArray = msg.split("|");
				var error = msgArray[0];
				var success = msgArray[1];
				var result = msgArray[2];
				$.simpleAlert("表格中的数据由于以下原因没有保存成功<br/>" + error.substring(2) + "<br/>请修改后重试！", "info", 1000, {
					model : true
				});
				try {
					parent.parent.eval(success);
				} catch(e) {
				}
			} else {
				parent.parent.parent.$.simpleAlert(r.msg, r.result, 1000, {
					model : true
				});
				try {
					parent.voDepartmentGrid.awsGrid("refreshDataAndView");
					var id = "";
					if (departmentId == 0) {
						id = "AWS_NODE_VC_ID_" + companyId;
						parent.window.location = encodeURI("./w?sid=" + frmMain.sid.value + "&cmd=CONSOLE_M_ORG_V_DEPARTMENT_LIST&companyId=" + companyId + "&parentId=0");
					} else {
						id = "AWS_NODE_VD_ID_" + departmentId;
						parent.window.location = encodeURI("./w?sid=" + frmMain.sid.value + "&cmd=CONSOLE_M_ORG_V_DEPARTMENT_LIST&parentId=" + departmentId + "&companyId=" + companyId);
					}
					var node = parent.parent.orgTree.getNodeById(id);
					parent.parent.loadOrgTreeNode(node);
					parent.parent.FrmDialog.close();
				} catch(e) {
				}
				parent.parent.FrmDialog.close();
			}
		}
	});
}

function validataCellValue(f, v) {
	if (f == 'departmentName' && v.trim() == '') {
		$.simpleAlert('[部门名称]不允许为空', "info", 2000, {
			model : true
		});
		return false;
	}
	if (f == 'departmentName' && !validateLengthAndSpace('部门名称', v, 50, true, false)) {
		return false;
	}
	if (f == 'departmentName' && checkSymbols(v, false, false, false)) {
		$.simpleAlert("[部门名称]不允许包含特殊符号<br/>不能包含|'\"。、，+*/%^=\\!&:;~`#<>$", "info", 2000, {
			model : true
		});
		return false;
	}
	if (f == 'departmentNo' && v != "" && checkSymbols(v, false, false, false)) {
		$.simpleAlert("[部门代码]不允许包含特殊符号<br/>不能包含|'\"。、，+*/%^=\\!&:;~`#<>$", "info", 2000, {
			model : true
		});
		return false;
	}
	return true;
}

function closeWin() {
	parent.FrmDialog.close();
}
