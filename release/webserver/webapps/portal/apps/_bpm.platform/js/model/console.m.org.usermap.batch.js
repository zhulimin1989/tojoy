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
	initBatchUserMapGrid();
	initRecordDatas();
});
/**
 * 初始化grid
 *
 */
var userMapGrid;

function initBatchUserMapGrid() {
	var Dwidth = $(".awsui-toolbar").width();
	var manager = ["否", "是"];
	var userEditable = true;
	var departmentEditable = true;
	var roleEditable = true;
	var roleTitle = 兼任角色岗位;
	if (batchType == "user") {
		userEditable = false;
	} else if (batchType == "dept") {
		departmentEditable = false;
	} else if (batchType == "role") {
		roleEditable = false;
		if (roleType == "0") {
			roleTitle = 兼任角色;
		} else {
			roleTitle = 兼任岗位;
		}
	}
	var obj = {
		width: "100%",
		numberCell: false,
		columnBorders: false,
		editable: true,
		height: $(document).height() - $(".m-batchAdd-title").height() - $(".awsui-toolbar").height() - 56,
		topVisible: false,
		bottomVisible: false,
		roundCorners: false,
		selectionModel: {
			type: "none"
		},
		scrollModel: {
			vertical: true,
			horizontal: false
		},
		wrap: false // 单元格内容超出后内容隐藏显示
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
		id: 'userName',
		title: 用户名称 + "(<font color='red'>*</font>)",
		dataIndx: 'userName',
		width: 120,
		editable: userEditable,
		editor:
			function (ui) {
				editUser(ui)
			}
		,
		getEditCellData: saveUser
	},
		{
			id: 'departmentName',
			title: 兼任部门 + "(<font color='red'>*</font>)",
			dataIndx: 'departmentName',
			editable: departmentEditable,
			width: 235,
			editor:
				function (ui) {
					editDepartment(ui)
				}
			,
			getEditCellData: saveDepartment
		}
		,
		{
			id: 'roleName',
			title: roleTitle + "(<font color='red'>*</font>)",
			dataIndx: 'roleName',
			editable: roleEditable,
			width: 190,
			editor:
				function (ui) {
					editRole(ui);
				}
			,
			getEditCellData: saveRole
		}
		,
		{
			id: 'isManager',
			title: 是否管理者,
			dataIndx: 'isManager',
			width: 80,
			align: 'center',
			editable: false,
			render: renderCheckBox
		}
		,
		{
			id: 'ifShow',
			title: 是否显示,
			dataIndx: 'ifShow',
			width: 80,
			align: 'center',
			editable: false,
			render: renderCheckBox
		},
		{
			id: 'roleId',
			title: "兼任角色ID",
			dataIndx: 'roleId',
			width: 120,
			hidden: true
		}
		,
		{
			id: 'userId',
			title: "用户ID",
			dataIndx: 'userId',
			width: 120,
			hidden: true
		}
		,
		{
			id: 'departmentId',
			title: "兼任部门ID",
			dataIndx: 'departmentId',
			width: 120,
			hidden: true
		}
	]
	;
	obj.dataModel = {
		location: "local",
		sorting: "local",
		dataType: "JSON",
		method: "GET",
		curPage: 1, // 当前页
		rPP: 50, // 页数
		sortDir: "up", // 排序规则
		filterIndx: "",
		filterValue: "",
		data: []
	};
	
	//rendercheckbox
	function renderCheckBox(ui) {
		var record = ui.rowData;
		var dataIndx = ui.dataIndx;
		var value = record[dataIndx];
		var rowIndx = ui.rowIndx;
		var colIndx = ui.colIndx;
		if (value == "true" || value == true) {
			return "<input style='margin-top:3px' type='checkbox' checked=checked onclick=changeCheckValue(this," + rowIndx + ",'" + dataIndx + "')></input>";
		} else {
			return "<input style='margin-top:3px' type='checkbox' onclick=changeCheckValue(this," + rowIndx + ",'" + dataIndx + "')></input>";
		}
	}
	function saveCell(ui) {
		var $cell = ui.$cell;
		return $cell.find(".awsui-radio:checked").val();
	}
	function editSelect(ui, arr) {
		var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
		var dataCell = $.trim(data[rowIndx][colIndx]);
		var redioHtml = "";
		if (dataCell == "是") {
			redioHtml = '&nbsp;&nbsp;&nbsp;<input class="awsui-radio"  id="ismanager_1" name="ismanager" value="否" type="radio">';
			redioHtml += '<label class="awsui-radio-label" for="ismanager_1" >否</label>';
			redioHtml += '&nbsp;&nbsp;&nbsp;<input class="awsui-radio" id="ismanager_2" name="ismanager" value="是" checked type="radio">';
			redioHtml += '<label class="awsui-radio-label" for="ismanager_2">是</label>';
		} else {
			redioHtml = '&nbsp;&nbsp;&nbsp;<input class="awsui-radio"  id="ismanager_1" name="ismanager" checked value="否" type="radio">';
			redioHtml += '<label class="awsui-radio-label" for="ismanager_1" >否</label>';
			redioHtml += '&nbsp;&nbsp;&nbsp;<input class="awsui-radio" id="ismanager_2" name="ismanager" value="是" type="radio">';
			redioHtml += '<label class="awsui-radio-label" for="ismanager_2">是</label>';
		}
		var $sel = $("<div style='margin-top:2px;'>" + redioHtml + "</div>").appendTo($cell);
		$(".awsui-radio").check();
		
	}
	
	function editUser(ui) {
		var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
		var dataCell = $.trim(data[rowIndx][colIndx]);
		var userId = $.trim(data[rowIndx]['userId']);
		var $sel = $('<input class="awsui-textbox" type="text" name="userName" id="userName" value="' + dataCell + '"  style="width:100%;" readonly="readonly"><input type=\'text\' name=\'userId\' id=\'userId\' class=\'txt\' value=\'' + userId + '\' style="display:none;"/>').appendTo($cell);
		var options = {
			filter: {
				addressType: "user",
				isAdvMode: true,
				addressSetting: {
					range: "department|position|role|team",
					delimiter: " ",
					choiceType: "single",
					leafType: "user"
				},
				sourceField: "USERNAME,UID",
				targetField: "userName,userId"
			},
			inDialog: true,
			dialogId: "id-awsui-win-frm-2013-frmbatchAddUserMap",
			isLiveSearch: true
		};
		$("#userName").address(options);
	}
	
	function saveUser(ui) {
		var $cell = ui.$cell, rowIndx = ui.rowIndxPage;
		var userId = $cell.find("#userId").val();
		var data = userMapGrid.awsGrid("getData");
		var row = data[rowIndx];//row是每行数据
		row.userId = userId;
		userMapGrid.awsGrid("setEditData", row);
		userMapGrid.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: "userId"
		});
		return $cell.find("#userName").val();
	}
	
	function editDepartment(ui) {
		var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
		var dataCell = $.trim(data[rowIndx][colIndx]);
		var deptId = $.trim(data[rowIndx]['departmentId']);
		var $sel = $('<input class="awsui-textbox" type="text" name="DEPT" id="DEPT" value="' + dataCell + '"  style="width:100%;" readonly="readonly"><input type=\'text\' name=\'DEPTID\' id=\'DEPTID\' class=\'txt\' value=\'' + deptId + '\' style="display:none;"/>').appendTo($cell);
		var options = {
			filter: {
				addressType: "dept",
				isAdvMode: true,
				addressSetting: {
					range: "department|position|role|team",
					delimiter: " ",
					choiceType: "single",
					leafType: "dept"
				},
				isLiveSearch: true,
				sourceField: "DEPTNAME,DEPTID",
				targetField: "DEPT,DEPTID"
			},
			inDialog: true,
			dialogId: "id-awsui-win-frm-2013-frmbatchAddUserMap"
		};
		$("#DEPT").address(options);
	}
	
	function saveDepartment(ui) {
		var $cell = ui.$cell, rowIndx = ui.rowIndxPage;
		var deptId = $cell.find("#DEPTID").val();
		var data = userMapGrid.awsGrid("getData");
		var row = data[rowIndx];//row是每行数据
		row.departmentId = deptId;
		userMapGrid.awsGrid("setEditData", row);
		userMapGrid.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: "departmentId"
		});
		return $cell.find("#DEPT").val();
	}
	
	function editRole(ui) {
		var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
		var dataCell = $.trim(data[rowIndx][colIndx]);
		var roleId = $.trim(data[rowIndx]['roleId']);
		var $sel = $('<input class="awsui-textbox" type="text"  name="roleName" id="roleName" value="' + dataCell + '"  style="width:100%;" readonly="readonly"><input type=\'text\'  id=\'roleId\' class=\'txt\' name = \'roleId\' value=\'' + roleId + '\' style="display:none;"/>').appendTo($cell);
		$("#roleName").buttonedit({
			onClick: openRoleWin
		});
		$("#roleName").trigger("click");
	}
	
	function saveRole(ui) {
		var $cell = ui.$cell, rowIndx = ui.rowIndxPage;
		var roleId = $cell.find("#roleId").val();
		var data = userMapGrid.awsGrid("getData");
		var row = data[rowIndx];//row是每行数据
		row.roleId = roleId;
		userMapGrid.awsGrid("setEditData", row);
		userMapGrid.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: "roleId"
		});
		return $cell.find("#roleName").val();
	}
	
	function openRoleWin() {
		window.openRoleWinCallback = function (selectNode) {
			var selectNode = $("#id-awsui-win-frm-2013-frmopenRoleWin")[0].contentWindow.roleTree.getSelectedNode();
			if (selectNode != null) {
				$("#id-awsui-win-frm-2013-frmopenRoleWin")[0].contentWindow.mouseDown(selectNode);
				FrmDialog.close();
			}
		}
		FrmDialog.open({
			title: 角色岗位,
			width: 650,
			height: 350,
			url: "./w",
			id: "openRoleWin",
			data: {
				sid: frmMain.sid.value,
				cmd: 'CONSOLE_M_ORG_ROLES_SELECT'
			},
			id: "openRoleWin",
			buttons: [{
				text: 取消,
				handler: function () {
					FrmDialog.close();
				}
			}]
		});
	}
	
	userMapGrid = $("#editor-grid").awsGrid(obj);
	// 选中行的事件
	userMapGrid.on("awsgridrowselect", function (evt, ui) {
		var rowIndx = ui.rowIndx, data = ui.dataModel.data;
		data[rowIndx][1] = true;
		userMapGrid.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: 1
		});
	});
	// 取消选中行事件
	userMapGrid.on("awsgridrowunselect", function (evt, ui) {
		var rowIndx = ui.rowIndx, data = ui.dataModel.data;
		data[rowIndx][1] = false;
		userMapGrid.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: 1
		});
	});
	// 单击单元格事件
	userMapGrid.on("awsgridcellclick", function (evt, ui) {
		var rowIndx = ui.rowIndx, colIndx = ui.colIndx, column = ui.column, dataModel = ui.dataModel, data = dataModel.data;
		var check = ui.$td.find("input[type=checkbox]");
		if (column && column.dataIndx == 1) {
			if (data[rowIndx]["selectedRow"]) {
				userMapGrid.awsGrid("selection", {
					type: 'row',
					method: 'remove',
					rowIndx: rowIndx
				});
			} else {
				userMapGrid.awsGrid("selection", {
					type: 'row',
					method: 'add',
					rowIndx: rowIndx
				});
			}
			evt.stopPropagation();
			return false;
		}
	});
	userMapGrid.on("awsgridquiteditmode", function (evt, ui) {
		if (evt.keyCode != 27 || evt.keyCode != 9) {
			// 保存当前正在编辑的单元格
			userMapGrid.awsGrid("saveEditCell");
		}
	});
}
;

function closeWin() {
	parent.FrmDialog.close();
}

function changeCheckValue(obj, rowIndex, dataIndx) {
	var rowData = userMapGrid.awsGrid("getRowData", rowIndex);
	if ($(obj).is(":checked")) {
		rowData[dataIndx] = true;
	} else {
		rowData[dataIndx] = false;
	}
	userMapGrid.awsGrid("setEditData", rowData);
}
//添加一行
function addRecords(location) {
	var newRowData;
	if ("user" == batchType) {
		newRowData = {
			userName: initUserName,
			userId: initUserId,
			departmentName: '',
			departmentId: '',
			roleName: '',
			roleId: '',
			isManager: false,
			ifShow: false
		};
	} else if ("dept" == batchType) {
		newRowData = {
			userName: '',
			userId: '',
			departmentName: initDepartmentName,
			departmentId: initDepartmentId,
			roleName: '',
			roleId: '',
			isManager: false,
			ifShow: false
		};
	} else if ("role" == batchType) {
		newRowData = {
			userName: '',
			userId: '',
			departmentName: '',
			departmentId: '',
			roleName: initRoleName,
			roleId: initRoleId,
			isManager: false,
			ifShow: false
		};
	} else {
		newRowData = {
			userName: '',
			userId: '',
			departmentName: '',
			departmentId: '',
			roleName: '',
			roleId: '',
			isManager: false,
			ifShow: false
		};
	}
	userMapGrid.awsGrid("addRow", newRowData, location);
	
}

function initRecordDatas() {
	for (var i = 0; i < 5; i++) {
		addRecords("top");
	}
}
//删除选中的记录
function delRecords() {
	var data = userMapGrid.awsGrid("getRows");
	if (data.length < 1) {
		$.simpleAlert(请选择要删除的记录, "info", 2000, {
			model: true
		});
		return;
	} else {
		userMapGrid.awsGrid("deleteRows", data, "local");
	}
}

//验证记录
function validataCellValue(f, v) {
	if (f == 'userName' && v.trim() == '') {
		$.simpleAlert(用户名称不允许为空, "info", 2000, {
			model: true
		});
		return false;
	}
	if (f == 'departmentName' && v.trim() == '') {
		$.simpleAlert(兼任部门不允许为空, "info", 2000, {
			model: true
		});
		return false;
	}
	if (f == 'roleName' && v.trim() == '') {
		$.simpleAlert(兼任角色岗位不允许为空, "info", 2000, {
			model: true
		});
		return false;
	}
	return true;
}

//保存grid所有数据
function saveRecords(parentReloadUrl) {
	var flag = true;
	userMapGrid.awsGrid("quitEditMode");
	var m = userMapGrid.awsGrid("getEditData");
	if (m == null) {
		$.simpleAlert(请填写内容, "info", 2000, {
			model: true
		});
		return false;
	}
	for (var i = 0, len = m.length; i < len; i++) {
		var rec = m[i];
		if (batchType == "user") {
			var isEmpty = true;
			for (var fileName in rec) {
				var fieldName = fileName;
				if (fieldName == 'departmentName' || fileName == 'roleName') {
					var cellValue = rec[fieldName];
					if (cellValue != "") {
						isEmpty = false;
					}
				}
			}
			if (isEmpty) {
				rec.isEmpty = true;
				continue;
			}
		} else if (batchType == "dept") {
			var isEmpty = true;
			for (var fileName in rec) {
				var fieldName = fileName;
				if (fieldName == 'userName' || fileName == 'roleName'
				) {
					var cellValue = rec[fieldName];
					if (cellValue != "") {
						isEmpty = false;
					}
				}
			}
			if (isEmpty) {
				rec.isEmpty = true;
				continue;
			}
		} else if (batchType == "role") {
			var isEmpty = true;
			for (var fileName in rec) {
				var fieldName = fileName;
				if (fieldName == 'departmentName' || fieldName == 'userName') {
					var cellValue = rec[fieldName];
					if (cellValue != "") {
						isEmpty = false;
					}
				}
			}
			if (isEmpty) {
				rec.isEmpty = true;
				continue;
			}
		}
		rec.isEmpty = false;
		for (var fileName in rec) {
			var fieldName = fileName;
			if (fieldName == 'departmentName' || fieldName == 'userName' || fileName == 'roleName') {
				var cellValue = rec[fieldName];
				if (!validataCellValue(fieldName, cellValue)) {
					flag = false;
					break;
				}
			}
		}
		if (!flag) {
			break;
		}
	}
	if (flag) {
		var mFinal = [];
		//去除空行
		for (var i = 0, len = m.length; i < len; i++) {
			if (!m[i].isEmpty) {
				mFinal.push(m[i]);
			}
		}
		if (mFinal.length == 0) {
			$.simpleAlert(请填写内容, "info", 2000, {
				model: true
			});
			return false;
		}
		awsui.ajax.request({
			async: false,
			url: './jd',
			method: 'POST',
			data: {
				sid: sessionId,
				cmd: 'CONSOLE_M_ORG_USER_MAP_BATCH_CREATE',
				recordDatas: JSON.stringify(mFinal)
			},
			ok: function (r) {
				if (r.result != "ok") {
					var msgArray = r.msg.split("|");
					var error = msgArray[0];
					var success = msgArray[1];
					var result = msgArray[2];
					$.simpleAlert(error, "error", 1000, {
						moddel: true
					});
				} else {
					// 修改时刷新树节点
					var noRepeat = {};
					for (var i = 0, size_i = mFinal.length; i < size_i; i++) {
						var nFinalElement = mFinal[i],departmentId = nFinalElement.departmentId;
						if(noRepeat[departmentId]){
							continue;
						}
						noRepeat[departmentId] = true;
						var id = "AWS_NODE_OD_ID_" + departmentId;
						var treeFrame = parent.parent.parent;
						var node = treeFrame.orgTree.getNodeById(id);
						if (node != undefined) {
							treeFrame.loadOrgTreeNode(node);
						}
					}
					$.simpleAlert(r.msg, r.result, 2000, {
						model: true,callback:function(){
							if(parentReloadUrl != null){
								parent.location.href = parentReloadUrl;
							}
							parent.FrmDialog.close();
						}
					});
				}
			}
		});
	}
	return flag;
}

function getContentWindow(id) {
	var ifrm = $("#" + id)[0];
	return ifrm.contentWindow ? ifrm.contentWindow : (ifrm.contentDocument.document ? ifrm.contentDocument.document : ifrm.contentDocument);
}
