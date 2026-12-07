/**
 * add by zhangmeng
 * 2013-12-19
 * 批量添加user
 */
var batchUserGrid;
$(document).ready(function () {
	initBatchUserGrid();
});

//初始化gird
function initBatchUserGrid() {
	var manager = ["否", "是"];
	var obj = {
		width: "100%",
		numberCell: false,
		columnBorders: false,
		editable: true,
		height: $(document).height() - $(".awsui-toolbar").height() - 10,
		topVisible: false,
		bottomVisible: false,
		roundCorners: false,
		selectionModel: {
			type: "none"
		},
		freezeCols: 0,
		wrap: false, // 单元格内容超出后内容隐藏显示
		scrollModel: {
			horizontal: true
		}
	};
	obj.colModel = [{
		title: "",
		checkbox: true,
		resizable: false,
		align: "center",
		width: 30
	}, {
		title: "登录帐户(<font color='red'>*</font>)",
		dataIndx: 'uid',
		width: 100
	}, {
		title: "姓名(<font color='red'>*</font>)",
		dataIndx: 'userName',
		width: 100
	}, {
		title: 角色岗位+"(<font color='red'>*</font>)",
		dataIndx: 'roleId',
		width: 100,
		editor: function (ui) {
			initSelect(ui, roleList);
		},
		render: function (ui) {
			var record = ui.rowData;
			var dataIndx = ui.dataIndx;
			var value = record[dataIndx];
			for (var i = 0; i < roleList.length; i++) {
				if (value == roleList[i][0]) {
					return roleList[i][1];
				}
			}
		},
		getEditCellData: saveCell
	}, {
		id: 'isManager',
		title: "是否管理者(<font color='red'>*</font>)",
		dataIndx: 'isManager',
		width: 100,
		editor: function (ui) {
			editSelect(ui, manager);
		},
		getEditCellData: saveCell
	}, {
		title: "电话",
		dataIndx: 'officeTel',
		width: 100,
		hidden: false
	}, {
		title: "手机",
		dataIndx: 'mobile',
		width: 100,
		hidden: false
	}, {
		title: "传真",
		dataIndx: 'officeFax',
		width: 100,
		hidden: false
	}, {
		title: "邮箱",
		dataIndx: 'email',
		width: 100,
		hidden: false
	}, {
		title: "员工代码",
		dataIndx: 'userNo',
		width: 100
	}, {
		title: "职位等级",
		dataIndx: 'positionLayer',
		width: 100
	}, {
		title: "职位编码",
		dataIndx: 'positionNo',
		width: 100
	}, {
		title: "职位名称",
		dataIndx: 'positionName',
		width: 100
	}, {
		title: "扩展标记1",
		dataIndx: 'ext1',
		width: 100
	}, {
		title: "扩展标记2",
		dataIndx: 'ext2',
		width: 100
	}, {
		title: "扩展标记3",
		dataIndx: 'ext3',
		width: 100
	}, {
		title: "扩展标记4",
		dataIndx: 'ext4',
		width: 100
	}, {
		title: "扩展标记5",
		dataIndx: 'ext5',
		width: 100
	}, {
		title: "行ID",
		dataIndx: 'rowId',
		hidden: true,
		width: 100
	}];
	orgExtendParams.grid.initColModel(obj.colModel);
	obj.dataModel = {
		location: "remote",
		sorting: "remote",
		dataType: "JSON",
		method: "GET",
		curPage: 1, // 当前页
		rPP: 50, // 页数
		sortDir: "up", // 排序规则
		filterIndx: "",
		filterValue: "",
		getUrl: function () {
			return {
				url: "./jd",
				data: 'sid=' + sessionId + '&cmd=CONSOLE_M_ORG_BATCH_REG_DATA_JSON&batchRegType=user&data=&result='
			};
		},
		getData: function (jsonArray) {
			var datas = jsonArray.data.datas;
			for (var i = 0, size_i = datas.length; i < size_i; i++) {
				var data = datas[i];
				if(data.roleId == ""){
					data.roleId = defaultRoleId;
				}
			}
			return {
				data :orgExtendParams.grid.buildDefault( jsonArray.data.datas)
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

	batchUserGrid = $("#editor-grid").awsGrid(obj);

	// 单击单元格事件
	batchUserGrid.on("awsgridcellclick", function (evt, ui) {
		var rowIndx = ui.rowIndx, colIndx = ui.colIndx, column = ui.column, dataModel = ui.dataModel, data = dataModel.data;
		var check = ui.$td.find("input[type=checkbox]");
		if (column && column.dataIndx == 1) {
			if (data[rowIndx]["selectedRow"]) {
				batchUserGrid.awsGrid("selection", {
					type: 'row',
					method: 'remove',
					rowIndx: rowIndx
				});
			} else {
				batchUserGrid.awsGrid("selection", {
					type: 'row',
					method: 'add',
					rowIndx: rowIndx
				});
			}
			evt.stopPropagation();
			return false;
		}
	});
	batchUserGrid.on("awsgridquiteditmode", function (evt, ui) {
		if (evt.keyCode != 27 || evt.keyCode != 9) {
			// 保存当前正在编辑的单元格
			batchUserGrid.awsGrid("saveEditCell");
		}
	});
};

//添加一条记录
function addRecords() {
	var roleId = "";
	if (roleList.length == 1) {
		roleId = roleList[0][0];
	}
	if(roleId == ""){
		roleId = defaultRoleId;
	}
	var newRowData = {
		uid: '',
		userName: '',
		roleId: roleId,
		isManager: '否',
		userNo: '',
		positionLayer: '',
		positionNo: '',
		positionName: '',
		ext1 : '',
		ext2 : '',
		ext3 : '',
		ext4 : '',
		ext5 : '',
		officeTel: '',
		mobile: '',
		officeFax: '',
		email: '',
		rowId: '0'
	};
	orgExtendParams.grid.buildDefault([newRowData]);
	batchUserGrid.awsGrid("addRow", newRowData, 'bottom');
}

//删除 非物理的记录
function delRecords() {
	var data = batchUserGrid.awsGrid("getRows");
	if (data.length < 1) {
		$.simpleAlert("请选择要删除的记录", "info", 2000, {
			model: true
		});
		return;
	} else {
		batchUserGrid.awsGrid("deleteRows", data, "local");
	}
}

//保存记录
function saveRecords() {
	batchUserGrid.awsGrid("quitEditMode");
	var modifyData = batchUserGrid.awsGrid("getEditData");
	if (modifyData == null) {
		$.simpleAlert("请填写内容", "info", 1000, {
			model: true
		});
		return false;
	}
	var bindDataStr0 = '';
	var bindDataStr1 = '';
	for (var index = 0; index < modifyData.length; index++) {
		var rec = modifyData[index];
		var isEmpty = true;
		for (var fileName in rec) {
			var fieldName = fileName;
			if (fieldName != '' && fieldName != '1' && fileName != "selectedRow" && fileName != "rowId" && fileName != "rowIndx" && fileName != "isManager") {
				var cellValue = rec[fieldName];
				if (cellValue != "") {
					isEmpty = false;
				}
			}
		}
		if (isEmpty) {
			continue;
		}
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
	if (bindDataStr0 == '') {
		$.simpleAlert("请填写内容", "info", 1000, {
			model: true
		});
		return false;
	}
	bindDataStr1 = '_AWSSHEETMODIFYCOUNT{' + bindDataStr0.trim() + '}AWSSHEETMODIFYCOUNT_ ' + bindDataStr1 + '}AWSSHEETMODIFYRECORD' + rec.rowIndx + '_ ';
	parent.disableAll();
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		dataType: "JSON",
		data: {
			sid: sessionId,
			cmd: 'CONSOLE_M_ORG_USER_BATCH_REG_SAVE',
			companyId: companyId,
			departmentId: departmentId,
			data: bindDataStr1
		},
		ok: function (r) {
			parent.enableAll();
			parent.departmentGrid.awsGrid("refreshDataAndView");
			try {
				var id = "AWS_NODE_OD_ID_" + departmentId;
				var node = parent.parent.orgTree.getNodeById(id);
				parent.parent.loadOrgTreeNode(node);
			} catch (e) {
			}
			window.location = encodeURI("./w?sid=" + sessionId + "&cmd=CONSOLE_M_ORG_USER_BATCH_REG_PAGE&companyId=" + companyId + "&departmentId=" + departmentId);
			parent.FrmDialog.close();
		},
		err: function () {
			parent.enableAll();
		}
	});
}

function closeWin() {
	parent.FrmDialog.close();
}

function validataCellValue(f, v) {
	if (f == 'userName' && v.trim() == '') {
		$.simpleAlert('[姓名]不允许为空', 'info', 2000, {
			model: true
		});
		return false;
	}
	if (f == 'roleId' && v.trim() == '') {
		$.simpleAlert('['+角色岗位+']不允许为空', 'info', 2000, {
			model: true
		});
		return false;
	}
	if (f == 'uid' && v.trim() == '') {
		$.simpleAlert('[登录帐户]不允许为空', 'info', 2000, {
			model: true
		});
		return false;
	}
	if (f == 'uid' && checkSymbols(v, true, true, true)) {
		$.simpleAlert("[账户]不允许包含特殊符号" + "<br/>只能包含字母数字汉字英文半角的句点减号下划线", "info",
			3000, {
				model: true
			});
		return false;
	}
	if (f == 'userName' && orgCheckSymbols(v, true)) {
		$.simpleAlert("[姓名]不允许包含特殊符号" + "<br/>不能包含 |?\"。、，+/^\\!~<>$", "info", 2000, {
			model: true
		});
		return false;
	}
	if (f == 'email' && v != '' && !validateEmail('邮箱', v)) {
		return false;
	}
	var b = orgExtendParams.grid.validate(f, v);
	if (!b) {
		return b;
	}
	return true;
}

/**
 * 帐户中英文校验
 * @param {} temps
 * @return {Boolean}
 */
function validateUser(temps) {
	var p1 = /[a-zA-Z0-9-_,\.@]/;
	var p2 = /[\u4e00-\u9fa5]/;
	var str_array = new Array();
	for (var i = 0; i < temps.length; i++) {
		str_array[i] = temps.substring(i, i + 1);
	}
	for (var i = 0; i < str_array.length; i++) {
		var temp = str_array[i];
		if (!p1.test(temp) && !p2.test(temp)) {
			$.simpleAlert('[帐户]不允许包含空格等特殊符号', 'info', 2000, {
				model: true
			});
			return false;
		}
	}
	return true;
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
}