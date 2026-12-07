function Hashtable() {
	this._hash = new Object();
	this.add = function (key, value) {
		if (typeof(key) != "undefined") {
			if (this.contains(key) == false) {
				this._hash[key] = typeof(value) == "undefined" ? null : value;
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

$(document).ready(function () {
	initBatchRoleGrid();
});
/**
 * 初始化grid
 *
 */
var roleGrid;

function initBatchRoleGrid() {
	var roleTypeHidden = !showPositionFlag;
	var Dwidth = $(".awsui-toolbar").width();
	var roleType = [角色, 岗位];
	var ww = window.innerWidth - 150;
	var obj = {
		width: "100%",
		numberCell: false,
		columnBorders: false,
		editable: true,
		height: $(document).height() - $(".m-batchAdd-title").height() - $(".awsui-toolbar").height() - 30,
		topVisible: false,
		bottomVisible: false,
		roundCorners: false,
		selectionModel: {
			type: "none"
		},
		wrap: false, // 单元格内容超出后内容隐藏显示
		scrollModel: {
			horizontal: true
		}
	};
	obj.colModel = [{
		title: "",
		dataIndx: 1,
		checkbox: true,
		cls: 'awsui-checkbox',
		id: "ck_parent",
		resizable: false,
		align: "center",
		sortable: false,
		editable: false,
		width: 30
	}, {
		id: 'roleName',
		title: 角色名称 + "(<font color='red'>*</font>)",
		dataIndx: 'roleName',
		width: 120
	}, {
		id: 'groupName',
		title: 所属分类 + "(<font color='red'>*</font>)",
		dataIndx: 'groupName',
		width: ww * 0.1,
		editor: function (ui) {
			initGroup(ui);
		},
		getEditCellData: saveMenuCell
	}, {
		id: 'roleType',
		title: 类型+"(<font color='red'>*</font>)",
		dataIndx: 'roleType',
		width: 100,
		editor: function (ui) {
			editSelect(ui, roleType);
			//initRoleType(ui);
		},
		getEditCellData: saveCell
	}, {
		id: 'roleNo',
		title: 角色代码,//角色代码(<font color='red'>*</font>)
		dataIndx: 'roleNo',
		width: ww * 0.15
	}, {
		id: 'roleDesc',
		title: 角色描述,
		dataIndx: 'roleDesc',
		width: ww * 0.15
	}, {
		title: extend1Label,
		dataIndx: 'ext1',
		width: ww * 0.12
	}, {
		title: extend2Label,
		dataIndx: 'ext2',
		width: ww * 0.12
	}, {
		title: extend3Label,
		dataIndx: 'ext3',
		width: ww * 0.12
	}, {
		title: extend4Label,
		dataIndx: 'ext4',
		width: ww * 0.12
	}, {
		title: extend5Label,
		dataIndx: 'ext5',
		width: ww * 0.12
	}, {
		id: 'lookAndFeel',
		title: 效果类型 + "(<font color='red'>*</font>)",
		dataIndx: 'lookAndFeel',
		width: 200,
		hidden: true
	}, {
		id: 'rowId',
		title: "行ID",
		dataIndex: 'rowId',
		width: 100,
		hidden: true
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
				data: 'sid=' + $("#sid").val() + '&cmd=CONSOLE_M_ORG_BATCH_REG_DATA_JSON&batchRegType=role&data=&result='
			};
		},
		getData: function (jsonArray) {
			return {
				data :orgExtendParams.grid.buildDefault( jsonArray.data.datas)
			};
		}
	};

	function saveMenuCell(ui) {
		var $cell = ui.$cell;
		return $cell.children().val();
	}

	function saveCell(ui) {
		var $cell = ui.$cell;
		return $cell.children().val();
	}

	function initLookAndFeel(ui) {
		var dataCell = $.trim(data[rowIndx][colIndx]);
		$cell.append("<input style='width:98%;height:20px;border:0px;outline:none;' type='text' id='look'>");
		$("#look").val(dataCell);
		$("#look").combobox({
			width: 200,
			editable: false,
			listHeight: 180,
			source: lookAndFeel,
			select: function () {
				$("#look").focus();
			}
		});
	}

	function initGroup(ui) {
		var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
		var dataCell = $.trim(data[rowIndx][colIndx]);
		var str = "";
		for (var i = 0; i < roleGroupList.length; i++) {
			var tempValue = roleGroupList[i];
			if (dataCell == tempValue)
				str += "<option selected value='" + tempValue + "'>" + tempValue + "</option>";
			else
				str += "<option value='" + tempValue + "'>" + tempValue + "</option>";
		}
		var $sel = $("<select id='Group' style='width:100%;outline:none;border:1px solid transparent;padding:2px 0px'>" + str + "</select>").appendTo($cell);
	}
	
	function initRoleType(ui) {
		var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
  		var str = "";
		str += "<option selected value='0'>角色</option>";
		str += "<option value='1'>岗位</option>";
		var $sel = $("<select id='roleType' style='width:100%;outline:none;border:1px solid transparent;padding:2px 0px'>" + str + "</select>").appendTo($cell);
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

	roleGrid = $("#editor-grid").awsGrid(obj);

	// 选中行的事件
	roleGrid.on("awsgridrowselect", function (evt, ui) {
		var rowIndx = ui.rowIndx, data = ui.dataModel.data;
		data[rowIndx][1] = true;
		roleGrid.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: 1
		});
	});
	// 取消选中行事件
	roleGrid.on("awsgridrowunselect", function (evt, ui) {
		var rowIndx = ui.rowIndx, data = ui.dataModel.data;
		data[rowIndx][1] = false;
		roleGrid.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: 1
		});
	});
	// 单击单元格事件
	roleGrid.on("awsgridcellclick", function (evt, ui) {
		var rowIndx = ui.rowIndx, colIndx = ui.colIndx, column = ui.column, dataModel = ui.dataModel, data = dataModel.data;
		var check = ui.$td.find("input[type=checkbox]");
		if (column && column.dataIndx == 1) {
			if (data[rowIndx]["selectedRow"]) {
				roleGrid.awsGrid("selection", {
					type: 'row',
					method: 'remove',
					rowIndx: rowIndx
				});
			} else {
				roleGrid.awsGrid("selection", {
					type: 'row',
					method: 'add',
					rowIndx: rowIndx
				});
			}
			evt.stopPropagation();
			return false;
		}
	});
	roleGrid.on("awsgridquiteditmode", function (evt, ui) {
		if (evt.keyCode != 27 || evt.keyCode != 9) {
			// 保存当前正在编辑的单元格
			roleGrid.awsGrid("saveEditCell");
		}
	});
};

function closeWin() {
	parent.FrmDialog.close();
}

//添加一行
function addRecords() {
	var newRowData = {
		roleName: '',
		roleNo: '',
		groupName: '',
		roleType: "角色",
		lookAndFeel: '',
		ext1 : '',
		ext2 : '',
		ext3 : '',
		ext4 : '',
		ext5 : '',
		rowId: '0'
	};
	orgExtendParams.grid.buildDefault([newRowData]);
	roleGrid.awsGrid("addRow", newRowData, 'bottom');
}

//删除选中的记录
function delRecords() {
	var data = roleGrid.awsGrid("getRows");
	if (data.length < 1) {
		$.simpleAlert(请选择要删除的记录, "info", 2000, {
			model: true
		});
		return;
	} else {
		roleGrid.awsGrid("deleteRows", data, "local");
	}
}

//验证记录
function validataCellValue(f, v) {
	if (f == 'roleName' && v.trim() == '') {
		if (checkSymbols(v, true, false)) {
			$.simpleAlert(角色名称不允许包含特殊符号 + "<br/>" + 不能包含 + "|'\"。、，+*/%^=\\!&:;~`#<>$", "info", 2000, {
				model: true
			});
			return false;
		}
		$.simpleAlert(角色名称不允许为空, "info", 2000, {
			model: true
		});
		return false;
	}
	if (f == 'groupName' && v.trim() == '') {
		$.simpleAlert(所属分类不允许为空, "info", 2000, {
			model: true
		});
		return false;
	}
	
	if (f == 'roleType' && v.trim() == '') {
		$.simpleAlert("类型不允许为空", "info", 2000, {
			model: true
		});
		return false;
	}
	/*if (f == 'roleNo' && v.trim() == '') {
		$.simpleAlert(角色代码不允许为空, "info", 2000, {
			model : true
		});
		return false;
	}*/
	var b = orgExtendParams.grid.validate(f,v);
	if(!b){
		return b;
	}
	return true;
}

//保存grid所有数据
function saveRecords() {
	roleGrid.awsGrid("quitEditMode");
	var m = roleGrid.awsGrid("getEditData");
	if (m == null) {
		$.simpleAlert(请填写内容, "info", 2000, {
			model: true
		});
		return false;
	}
	// alert(m);
	var bindDataStr1 = "";
	var validCount = 0;
	for (var i = 0, len = m.length; i < len; i++) {
		var rec = m[i];
		var isEmpty = true;
		for (var fileName in rec) {
			var fieldName = fileName;
			if (fieldName != '' && fieldName != '1' && fileName != "selectedRow" && fileName != "rowId" && fileName != "rowIndx" && fileName != "roleType") {
				var cellValue = rec[fieldName];
				if (cellValue != "") {
					isEmpty = false;
				}
			}
		}
		if (isEmpty) {
			continue;
		}
		bindDataStr1 = bindDataStr1 + '_AWSSHEETMODIFYRECORD' + validCount + '{';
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
		bindDataStr1 = bindDataStr1 + '}AWSSHEETMODIFYRECORD' + validCount + '_ ';
		validCount++;
	}
	if (validCount == 0) {
		$.simpleAlert("请填写内容", "info", 1000, {
			model: true
		});
		return false;
	}
	bindDataStr1 = '_AWSSHEETMODIFYCOUNT{' + validCount + '}AWSSHEETMODIFYCOUNT_ ' + bindDataStr1;
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		alert: false,
		data: {
			sid: sessionId,
			cmd: 'CONSOLE_M_ORG_ROLE_BATCH_REG_SAVE',
			groupName: groupName,
			data: bindDataStr1
		},
		success: function (r) {
			if (r.result != "ok") {
				var msgArray = r.msg.split("|");
				var error = msgArray[0];
				var success = msgArray[1];
				var result = msgArray[2];
				$.simpleAlert(error, "error", 1000, {
					moddel: true
				});
				try {
					parent.parent.eval(success);
				} catch (e) {
				}
			} else {
				$.simpleAlert(r.msg, r.result, 2000, {
					model: true
				});
				//刷新树节点
				var parentTree = parent.parent.orgTree;
				var roleNode = parentTree.getNodeById("AWS_NODE_RT_ID_Role");
				parent.parent.loadOrgTreeNode(roleNode);
				//刷新页面
				setTimeout(function () {
					parent.parent.OrgListZone.location = encodeURI("./w?sid=" + sessionId + "&cmd=CONSOLE_M_ORG_ROLE_LIST&groupName=" + groupName);
					parent.closeRole();
				}, 1000);
			}
		}
	});
}
