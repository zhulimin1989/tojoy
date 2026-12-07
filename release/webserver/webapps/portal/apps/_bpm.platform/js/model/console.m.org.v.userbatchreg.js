/**
 * add by zhangmeng
 * 2013-12-19
 * 批量添加虚拟user
 */
var batchVoDepartmentGrid;
$(document).ready(function() {
	initBatchVoUserGrid();
	new LiveSearch("uid", sessionId, {
		shortUid : true,
		useFilter : true
	});
});
var batchVoUserGrid;
function initBatchVoUserGrid() {
	var ww = window.innerWidth - 30;
	var manager = ["否", "是"];
	var obj = {
		width : "100%",
		numberCell : false,
		columnBorders : false,
		editable : true,
		editable : true,
		freezeCols : 4,
		height : $(document).height() - $(".awsui-toolbar").height() - 10,
		topVisible : false,
		bottomVisible : false,
		sortable : false,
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
		resizable : false,
		align : "center",
		sortable : false,
		editable : false,
		width : 30
	}, {
		id : 'uid',
		title : "登录帐户(<font color='red'>*</font>)",
		dataIndx : 'uid',
		width: ww * 0.2,
		editor : function(ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			var dataCell = $.trim(data[rowIndx][colIndx]);
			$cell.append("<input autocomplete='off' style='height:15px;padding:2px;border:0;vertical-align:bottom;width:90%;outline:none;' type='text' id='uid' name='uid'>");
			$("#uid").val(dataCell);
			new LiveSearch("uid", frmMain.sid.value, {
				shortUid : true,
				useFilter : true
			});
		},
		getEditCellData : saveCell
	}, {
		id : 'roleId',
		title: 角色岗位 + "(<font color='red'>*</font>)",
		dataIndx : 'roleId',
		width: ww * 0.1,
		editor : function(ui) {
			initSelect(ui, roleList);
		},
		render : function(ui) {
			var record = ui.rowData;
			var dataIndx = ui.dataIndx;
			var value = record[dataIndx];
			for (var i = 0; i < roleList.length; i++) {
				if (value == roleList[i][0]) {
					return roleList[i][1];
				}
			}
		},
		getEditCellData : saveCell
	}, {
		id : 'isManager',
		title : "是否管理者",
		dataIndx : 'isManager',
		width: ww * 0.1,
		editor : function(ui) {
			editSelect(ui, manager);
		},
		getEditCellData : saveCell
	}, {
		id : 'ext1',
		title : "扩展属性1",
		dataIndx : 'ext1',
		width: ww * 0.12,
		editor : function(ui) {
		}
	}, {
		id : 'ext2',
		title : "扩展属性2",
		dataIndx : 'ext2',
		width: ww * 0.12,
		editor : function(ui) {
		}
	}, {
		id : 'ext3',
		title : "扩展属性3",
		dataIndx : 'ext3',
		width: ww * 0.12,
		editor : function(ui) {
		}
	}, {
		id : 'ext4',
		title : "扩展属性4",
		dataIndx : 'ext4',
		width: ww * 0.12,
		editor : function(ui) {
		}
	}, {
		id : 'ext5',
		title : "扩展属性5",
		dataIndx : 'ext5',
		width: ww * 0.12,
		editor : function(ui) {
		}
	}, {
		id : 'rowId',
		title : "行ID",
		dataIndx : 'rowId',
		hidden : true,
		width : 100,
		editor : function(ui) {
		}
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
				data : 'sid=' + sessionId + '&cmd=CONSOLE_M_ORG_V_BATCH_REG_DATA_JSON&batchRegType=user&data=&result='
			};
		},
		getData : function(jsonArray) {
			return {
				data : jsonArray.data.data
			};
		}
	};
	function saveCell(ui) {
		var $cell = ui.$cell;
		return $cell.children().val();
	}

	function initSelect(ui, arr) {
		var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
		var dataCell = $.trim(data[rowIndx][colIndx]);
		var str = "";
		for (var i = 0; i < arr.length; i++) {
			var tempLabel = arr[i][1];
			var tempValue = arr[i][0];
			if (dataCell == tempLabel)
				str += "<option selected value='" + tempValue + "'>" + tempLabel + "</option>";
			else
				str += "<option value='" + tempValue + "'>" + tempLabel + "</option>";
		}
		var $sel = $("<select style='width:100%;outline:none;border:1px solid transparent;padding:2px 0px'>" + str + "</select>").appendTo($cell);
	}

	function editSelect(ui, arr) {
		var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
		var dataCell = $.trim(data[rowIndx][colIndx]);
		var str = "";
		for (var i = 0; i < arr.length; i++) {
			if (dataCell == arr[i])
				str += "<option selected>" + arr[i] + "</option>";
			else
				str += "<option>" + arr[i] + "</option>";
		}
		var $sel = $("<select style='width:100%;outline:none;border:1px solid transparent;padding:2px 0px'>" + str + "</select>").appendTo($cell);
	}

	batchVoUserGrid = $("#editor-grid").awsGrid(obj);

	// 选中行的事件
	batchVoUserGrid.on("awsgridrowselect", function(evt, ui) {
		var rowIndx = ui.rowIndx, data = ui.dataModel.data;
		data[rowIndx][1] = true;
		batchVoUserGrid.awsGrid("refreshCell", {
			rowIndx : rowIndx,
			dataIndx : 1
		});
	});

	// 取消选中行事件
	batchVoUserGrid.on("awsgridrowunselect", function(evt, ui) {
		var rowIndx = ui.rowIndx, data = ui.dataModel.data;
		data[rowIndx][1] = false;
		batchVoUserGrid.awsGrid("refreshCell", {
			rowIndx : rowIndx,
			dataIndx : 1
		});
	});

	// 单击单元格事件
	batchVoUserGrid.on("awsgridcellclick", function(evt, ui) {
		var rowIndx = ui.rowIndx, colIndx = ui.colIndx, column = ui.column, dataModel = ui.dataModel, data = dataModel.data;
		var check = ui.$td.find("input[type=checkbox]");
		if (column && column.dataIndx == 1) {
			if (data[rowIndx]["selectedRow"]) {
				batchVoUserGrid.awsGrid("selection", {
					type : 'row',
					method : 'remove',
					rowIndx : rowIndx
				});
			} else {
				batchVoUserGrid.awsGrid("selection", {
					type : 'row',
					method : 'add',
					rowIndx : rowIndx
				});
			}
			evt.stopPropagation();
			return false;
		}
	});
	batchVoUserGrid.on("awsgridquiteditmode", function(evt, ui) {
		if (evt.keyCode != 27 || evt.keyCode != 9) {
			// 保存当前正在编辑的单元格
			batchVoUserGrid.awsGrid("saveEditCell");
		}
	});
};
function addRecords() {
	var newRowData = {
		uid : '',
		roleId : '',
		isManager : '否',
		ext1 : '',
		ext2 : '',
		ext3 : '',
		ext4 : '',
		ext5 : '',
		rowId : '0'
	};
	batchVoUserGrid.awsGrid("addRow", newRowData, 'bottom');
}

function delRecords() {
	var data = batchVoUserGrid.awsGrid("getRows");
	if (data.length < 1) {
		$.simpleAlert("请选择要删除的记录", "info", 2000, {
			model : true
		});
		return;
	} else {
		batchVoUserGrid.awsGrid("deleteRows", data);
	}
}

function saveRecords() {
	batchVoUserGrid.awsGrid("quitEditMode");
	var modifyData = batchVoUserGrid.awsGrid("getEditData");
	if (modifyData == null) {
		$.simpleAlert("请填写内容", "info", 1000, {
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
		alert : false,
		data : {
			sid : sessionId,
			cmd : 'CONSOLE_M_ORG_V_USER_BATCH_REG_SAVE',
			companyId : companyId,
			departmentId : departmentId,
			data : bindDataStr1
		},
		success : function(r) {
			var msg = r.msg;
			if (r.result == "error") {
				var msgArray = msg.split("|");
				var error = msgArray[0];
				var success = msgArray[1];
				var result = msgArray[2];
				$.simpleAlert("数据没有全部保存成功,请修改后重试:<br/>" + error, "info", 2000, {
					model : true
				});
				try {
					parent.parent.eval(success);
					parent.voDepartmentGrid.awsGrid("refreshDataAndView");
					var id = "";
					if (departmentId == 0) {
						id = "AWS_NODE_VC_ID_" + companyId;
					} else {
						id = "AWS_NODE_VD_ID_" + departmentId;
					}
					var node = parent.parent.orgTree.getNodeById(id);
					parent.parent.loadOrgTreeNode(node);
				} catch(e) {
				}
			} else {
				$.simpleAlert('操作已成功', "ok", 1000, {
					callback : function() {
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
							parent.FrmDialog.close();
						} catch(e) {
						}
					}
				});
			}
		}
	});
}

function closeWin() {
	parent.FrmDialog.close();
}

function validataCellValue(f, v) {
	if (f == 'uid' && v.trim() == '') {
		$.simpleAlert('[登录账户]不允许为空', "info", 1000, {
			model : true
		});
		return false;
	}
	if (f == 'roleId' && v.trim() == '') {
		$.simpleAlert('[角色/岗位]不允许为空', "info", 1000, {
			model : true
		});
		return false;
	}
	return true;
}
