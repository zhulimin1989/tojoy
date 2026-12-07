/**
 * add by zhangmeng
 * 2013-12-12
 * @type Number
 */
// grid和布局的全局变量
var pageSize = 100;

function openDirectory(form, departmentId, companyId, parentId) {
	form.cmd.value = 'CONSOLE_M_ORG_V_DEPARTMENT_LIST';
	form.departmentId.value = departmentId;
	form.companyId.value = companyId;
	form.parentId.value = parentId;
	disableAll(form);
	form.target = "_self";
	form.submit();
}

function openRoot(companyId) {
	frmMain.cmd.value = 'CONSOLE_M_ORG_V_DEPARTMENT_LIST';
	frmMain.departmentId.value = '0';
	frmMain.companyId.value = companyId;
	frmMain.parentId.value = '0';
	disableAll(frmMain);
	frmMain.target = "_self";
	frmMain.submit();
}

function moveLocaction(form, departmentId, companyId, mycmd) {
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		dataType: "JSON",
		data: {
			sid: sessionId,
			cmd: mycmd,
			companyId: companyId,
			departmentId: departmentId
		},
		success: function (r) {
			// 刷新表格
			voDepartmentGrid.awsGrid("refreshDataAndView");
			//刷新tree
			var id = departmentFullId;
			var dId = frmMain.departmentId.value;
			if (dId != 0) {
				id = "AWS_NODE_VD_ID_" + dId;
			}
			var node = parent.orgTree.getNodeById(id);
			parent.loadOrgTreeNode(node);
		}
	});
}

function moveUserLocaction(form, companyId, departmentId, user_id, mycmd) {
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		dataType: "JSON",
		data: {
			sid: sessionId,
			cmd: mycmd,
			companyId: companyId,
			departmentId: departmentId,
			user_id: user_id,
			isSetSecurity: 0,
			portal: 'deptList'
		},
		success: function (r) {
			// 刷新表格
			voDepartmentGrid.awsGrid("refreshDataAndView");
			//刷新tree
			var id = departmentFullId;
			var dId = frmMain.departmentId.value;
			if (dId != 0) {
				id = "AWS_NODE_VD_ID_" + dId;
			}
			var node = parent.orgTree.getNodeById(id);
			parent.loadOrgTreeNode(node);
		}
	});
}

// 打开一个部门的信息
function execMyCommand2(form, departmentId, companyId, deptName) {
	var setting = {
		item: {
			title: deptName,
			index: departmentId
		},
		contextMenu: true,
		contextMenuTarget: "contextMenu1",
		close: true
	};
	var htmlSrc = "./w?sid=" + form.sid.value + "&cmd=CONSOLE_M_ORG_V_DEPARTMENT_OPEN&companyId=" + companyId + "&parentId=" + frmMain.parentId.value + "&departmentId=" + departmentId;
	if (!parent.orgTab.existsTab(departmentId)) {
		html = $("<iframe index='" + departmentId + "' frameborder='0' height='100%' width='100%' class='awsui-layout-iframe' src='" + htmlSrc + "'></iframe>").appendTo(parent.orgTab.tabContentPanel);
	}
	parent.orgTab.addTab(setting);
}

// 打开一个用户的信息
function execMyCommand3(form, companyId, departmentId, user_id, userName, isManager) {
	var setting = {
		item: {
			title: userName,
			index: user_id
		},
		contextMenu: true,
		contextMenuTarget: "contextMenu1",
		close: true
	};
	var htmlSrc = "./w?sid=" + form.sid.value + "&cmd=CONSOLE_M_ORG_V_USER_OPEN&user_id=" + user_id + "&select_company=" + companyId + "&select_dept=" + departmentId;
	if (!parent.orgTab.existsTab(user_id)) {
		html = $("<iframe index='" + user_id + "' frameborder='0' height='100%' width='100%' class='awsui-layout-iframe' src='" + htmlSrc + "'></iframe>").appendTo(parent.orgTab.tabContentPanel);
	}
	parent.orgTab.addTab(setting);
}

function openCompanyList(form, mycmd) {
	form.cmd.value = mycmd;
	form.target = "_self";
	form.parentId.value = 0;
	disableAll(form);
	form.submit();
	return false;
}

function changeBox(form, boxType) {
	form.cmd.value = "CONSOLE_M_ORG_V_DEPARTMENT_LIST";
	try {
		form.companyId.value = form.select_company.value;
	} catch (e) {
	}
	form.target = "_self";
	form.parentId.value = 0;
	form.submit();
	disableAll(form);
	return false;
}

// 查看流程引用情况
function viewSystemRelated(userId) {
	openExtWindow("查看流程引用情况", 700, 350);
	frmMain.userId.value = userId;
	frmMain.cmd.value = 'VOrg_User_ViewSystemRelated';
	frmMain.target = iframeId;
	frmMain.submit();
}

var voDepartmentGrid;
$(document).ready(function () {
	if (orgIdentityManagedByThird) {
		$("#addDept,#batchAddUser,#batchAddDept,#batchDeleteDept,#addUser,#batchDeleteUser").remove();
	}
	if (disableDeptBtn) {
		$("#addDept").hide();
		$("#batchAddDept").hide();
		$("#batchDeleteDept").hide();
		$("#batchDeleteDept").hide();
	} else {
		$("#addDept").show();
		$("#batchAddDept").show();
		$("#batchDeleteDept").show();
		$("#batchDeleteDept").show();
	}
	if (disableUserBtn) {
		$("#addUser").hide();
		$("#batchAddUser").hide();
		$("#batchDeleteUser").hide();
	} else {
		$("#addUser").show();
		$("#batchAddUser").show();
		$("#batchDeleteUser").show();
	}
	initVoDepartmentGrid();
});

function initVoDepartmentGrid() {
	var obj = {
		width: "100%",
		height: $(document).height() - $(".i-job-title").height() - $(".awsui-toolbar").height() - 20,
		topVisible: false,
		flexHeight: false, // 与height互斥 默认false
		bottomVisible: true,
		editable: true,
		wrap: false, // 单元格内容超出后内容隐藏显示
		scrollModel: {
			horizontal: true
		}
	};
	var DWith = $(".awsui-toolbar").width();
	var uuidW = 275;
	var opW = (DWith - 60) * 0.05;
	if (uuidW > 340) {
		uuidW = 340;
	}
	if (opW > 80) {
		opW = 80;
	}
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
		width: 30,
		render: function (ui) {
			var rowData = ui.rowData;
			if (rowData.ID.indexOf("DEPT_") > -1 && !rowData.isDeptWriteMaster) {
				return "";
			} else if (rowData.ID.indexOf("USER_") > -1 && !rowData.isParentManager) {
				return "";
			} else {
				var isCheck = (rowData.selectedRow != null && rowData.selectedRow == true) ? true : false;
				return "<input type='checkbox' " + (isCheck ? "checked=checked" : "") + " />";
			}
		}
	}, {
		title: '名称',
		dataIndx: 'name',
		sortable: false,
		menuDisabled: true,
		editable: false,
		fixed: true,
		width: (DWith - 60) * 0.5
	}, {
		title: '操作',
		dataIndx: 'operatecommand',
		fixed: true,
		align: "center",
		sortable: false,
		menuDisabled: true,
		editable: false,
		width: opW
	}, {
		title: '排序',
		dataIndx: 'orderby',
		align: "center",
		sortable: false,
		fixed: true,
		resizable: false,
		menuDisabled: true,
		editable: false,
		width: 62
	}, {
		title: '唯一标识',
		dataIndx: 'uuid',
		align: "center",
		sortable: false,
		fixed: true,
		resizable: false,
		menuDisabled: true,
		width: uuidW,
		editable: true,
		editor: function (ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			var idval = data[rowIndx].uuidCopy;
			$("<input type='text' class='monospaced' sytle='text-align:center;'  readonly=true value='" + idval + "'/>").appendTo($cell);
			$(document).off("selectstart").on("selectstart", "input", function () {
				return true;
			});
		}
	}, {
		title: '扩展信息',
		dataIndx: 'extendinfo',
		sortable: false,
		hidden: true,
		menuDisabled: true,
		width: 0
	}];
	obj.dataModel = {
		location: "remote",
		sorting: "remote",
		paging: "remote",
		dataType: "JSON",
		method: "GET",
		curPage: 1, // 当前页
		rPP: 100, // 页数
		sortDir: "up", // 排序规则
		filterIndx: "",
		filterValue: "",
		getUrl: function () {
			return {
				url: "./jd",
				data: "sid=" + sessionId + '&cmd=CONSOLE_M_ORG_V_DEPTLISTANDUSERLIST_DATA_JSON&companyId=' + frmMain.companyId.value + '&parentId=' + frmMain.parentId.value + "&start=" + this.curPage + "&limit=" + this.rPP
			};
		},
		getData: function (jsonArray) {
			return {
				data: jsonArray.data.data.data,
				totalRecords: jsonArray.data.data.totalRecords,
				curPage: jsonArray.data.data.curPage
			};
		}
	};
	voDepartmentGrid = $("#center").awsGrid(obj);
	//选中行的事件
	voDepartmentGrid.on("awsgridrowselect", function (evt, ui) {
		var rowIndx = ui.rowIndx, data = ui.dataModel.data;
		data[rowIndx][1] = true;
		var id = data[rowIndx].ID;
		if (id.indexOf("USER_") >= 0) {
			id = id.substring(5);
		} else {
			id = id.substring(5);
		}
		var itemId = parent.orgTree.config.treeObj.find("[tbindex='" + id + "']");
		parent.orgTree.config.treeObj.find(".tree-items.current").removeClass("current");
		parent.$("a[tbindex$=" + id + "]").addClass("current");
		voDepartmentGrid.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: 1
		});
		var selectionArray = voDepartmentGrid.awsGrid("getSelectedRow");
		if (selectionArray.length >= 2) {
			var allDept = true;
			for (var i = 0; i < selectionArray.length; i++) {
				if (selectionArray[i].ID.substring(0, 4) == "USER") {
					allDept = false;
				}
			}
			if (allDept) {
				$("#batchGradeSecurity").show();
			} else {
				$("#batchGradeSecurity").hide();
			}
		}
	});
	//关闭选中行事件
	voDepartmentGrid.on("awsgridrowunselect", function (evt, ui) {
			var rowIndx = ui.rowIndx, data = ui.dataModel.data;
			data[rowIndx][1] = false;
			voDepartmentGrid.awsGrid("refreshCell", {
				rowIndx: rowIndx,
				dataIndx: 1
			});
			var selectionArray = voDepartmentGrid.awsGrid("getSelectedRow");
			if (selectionArray.length <= 2) {
				$("#batchGradeSecurity").hide();
			} else {
				var rowIndx = ui.rowIndx;
				var currentData = ui.data[rowIndx];
				var allDept = true;
				for (var i = 0; i < selectionArray.length; i++) {
					if (selectionArray[i].ID != currentData.ID) {
						if (selectionArray[i].ID.substring(0, 4) == "USER") {
							allDept = false;
						}
					}
				}
				if (allDept) {
					$("#batchGradeSecurity").show();
				} else {
					$("#batchGradeSecurity").hide();
				}
			}
		}
	);
	//单击单元格事件
	voDepartmentGrid.on("awsgridcellclick", function (evt, ui) {
		var rowIndx = ui.rowIndx, colIndx = ui.colIndx, column = ui.column, dataModel = ui.dataModel, data = dataModel.data;
		var check = ui.$td.find("input[type=checkbox]");
		if (column && column.dataIndx == 1) {
			if (data[rowIndx]["selectedRow"]) {
				voDepartmentGrid.awsGrid("selection", {
					type: 'row',
					method: 'remove',
					rowIndx: rowIndx
				});
			} else {
				voDepartmentGrid.awsGrid("selection", {
					type: 'row',
					method: 'add',
					rowIndx: rowIndx
				});
			}
			evt.stopPropagation();
			return false;
		}
	});
};

//控制删除按钮 展示
function showRemoveBut() {
	var selectionArray = departmentGrid.awsGrid("getSelectedRow");
	var user = 0;
	var dep = 0;
	if (selectionArray.length > 0) {
		$(selectionArray).each(function (index, dom) {
			if (dom[1] && dom.ID.indexOf("USER_") >= 0) {
				user++;
			}
			if (dom[1] && dom.ID.indexOf("DEPT") > -1) {
				dep++;
			}
		});
		if (user > 0 && dep > 0) {
			$('#remove,#logOff,#activate,#move,#merge').hide();
		} else if (user == 0 && dep == 0) {
			$('#remove,#logOff,#activate,#move,#merge').hide();
		} else {
			$('#remove,#move').show();
			if (isCurrentComMaster) {
				$('#move').show();
				if (user > 0) {
					removeType = 'user';
					$('#logOff,#activate').show();
				} else {
					removeType = 'dep';
					$('#merge').show();
				}
			}
		}
	}
}

var rowIndex;

function openGradeSecurity(form, departmentId, obj) {
	if ($(obj).parent().parent().parent().parent().attr("pq-row-indx")) {
		rowIndex = parseInt($(obj).parent().parent().parent().parent().attr("pq-row-indx"));
	} else {
		rowIndex = parseInt($(obj).parent().parent().parent().attr("pq-row-indx"));
	}
	var url = "./w?sid=" + $("#sid").val() + "&cmd=CONSOLE_M_ORG_DEPT_GRADESECURITY_OPEN&departmentId=" + departmentId + "&type=virtual";
	$("#ac_win").attr("src", url);
	$("#new_ac").dialog({
		title: "二级管理员",
		buttons: [{
			text: '关闭',
			handler: function () {
				commonGradeSecurity(rowIndex);
				$("#new_ac").dialog("close");
			}
		}],
		onClose: function () {
			commonGradeSecurity(rowIndex);
		}
	});
	return false;
}

function openBatchGradeSecurity() {
	var selectionArray = voDepartmentGrid.awsGrid("getSelectedRow");
	if (selectionArray.length >= 1) {
		var departmentIds = "";
		for (var i = 0; i < selectionArray.length; i++) {
			departmentIds += selectionArray[i].ID.substring(5) + ",";
		}
		if (departmentIds.length > 0) {
			departmentIds = departmentIds.substring(0, departmentIds.length - 1);
		}
		var url = "./w?sid=" + $("#sid").val() + "&cmd=CONSOLE_M_ORG_DEPT_GRADESECURITY_OPEN&isBatch=true&departmentId=" + departmentIds + "&type=virtual";
		$("#ac_win").attr("src", url);
		$("#new_ac").dialog({
			title: "二级管理员",
			buttons: [{
				text: "添加",
				cls: "blue",
				handler: function () {
					var win = $(window.document).find("#ac_win").get(0).contentWindow;
					win.addMaster();
				}
			}, {
				text: '关闭',
				handler: function () {
					var win = $(window.document).find("#ac_win").get(0).contentWindow;
					var modify = win.getModify();
					if (modify) {
						var selectedRowIndx = voDepartmentGrid.awsGrid("getSelectRowIndx");
						for (var i = 0; i < selectedRowIndx.length; i++) {
							commonGradeSecurity(selectedRowIndx[i]);
						}
					}
					$("#new_ac").dialog("close");
				}
			}],
			onClose: function () {
				var win = $(window.document).find("#ac_win").get(0).contentWindow;
				var modify = win.getModify();
				if (modify) {
					var selectedRowIndx = voDepartmentGrid.awsGrid("getSelectRowIndx");
					for (var i = 0; i < selectedRowIndx.length; i++) {
						commonGradeSecurity(selectedRowIndx[i]);
					}
				}
			}
		});
	}
	return false;
}

function commonGradeSecurity(rowIndex) {
	var rowData = voDepartmentGrid.awsGrid("getRowData", rowIndex);
	var astr = "<a href=''  onclick=\"openGradeSecurity(frmMain,'" + rowData.uuidCopy + "',this);return false;\"><img border='0' src='../apps/_bpm.platform/img/model/primaryKey.gif'  awsui-qtip=\"&#34;text&#34;:&#34;设置二级管理员权限&#34;\"  ></a>&nbsp;";
	var titleStr = "";
	var indx = 0;
	$("#ac_win").contents().find(".user-security-item .username").each(function () {
		var name = $(this)[0].innerText;
		if (indx == 0) {
			astr += "<img src=\"../apps/_bpm.platform/img/model/online_member.gif\">" + name;
		}
		titleStr += name + ",";
		indx++;
	});
	if (titleStr.length > 0) {
		titleStr = titleStr.substring(0, titleStr.length - 1);
		astr = "<span title='" + titleStr + "'>" + astr;
		if (indx > 1) {
			astr += "...";
		}
		astr += "</span>";
	}
	rowData.secondaryadmin = astr;
	voDepartmentGrid.awsGrid("setEditData", rowData);
	voDepartmentGrid.awsGrid("refreshCell", {
		rowIndx: rowIndex,
		dataIndx: 'secondaryadmin'
	});
}

function refresh() {
	voDepartmentGrid.awsGrid("refreshDataAndView");
	$.simpleAlert("数据已刷新", 'info', 2000, {
		model: true
	});
}

var UserWin = null;

function contentWinHeight() {
	var w = $(window).height() * 0.7;
	return w > 480 ? w : 480;
}
//grid toolbar
function execMyCommand(form, mycmd) {
	var pageWidth = document.body.clientWidth;
	form.cmd.value = mycmd;
	form.companyId.value = form.select_company.value;
	if (mycmd == 'CONSOLE_M_ORG_V_USER_OPEN') {
		form.departmentId.value = form.select_dept.value;
		FrmDialog.open({
			title: "新建虚拟人员",
			width: 700,
			height: contentWinHeight(),
			url: "./w",
			id: "addVUser",
			data: {
				sid: sessionId,
				cmd: 'CONSOLE_M_ORG_V_USER_OPEN',
				select_dept: form.select_dept.value,
				select_company: form.select_company.value,
				user_id: 0
			},
			buttons: [{
				text: '确定',
				cls: "blue",
				handler: function () {
					$("#id-awsui-win-frm-2013-frmaddVUser")[0].contentWindow.saveVoUser();
				}
			}, {
				text: '关闭',
				handler: function () {
					FrmDialog.close();
				}
			}]
		});
	} else if (mycmd == 'CONSOLE_M_ORG_V_DEPARTMENT_OPEN') {
		FrmDialog.open({
			title: "新建虚拟部门",
			width: 700,
			height: contentWinHeight(),
			url: "./w",
			id: "addVDept",
			data: {
				sid: sessionId,
				cmd: 'CONSOLE_M_ORG_V_DEPARTMENT_OPEN',
				departmentId: 0,
				companyId: form.companyId.value,
				parentId: form.parentId.value
			},
			buttons: [{
				text: '确定',
				cls: "blue",
				handler: function () {
					$("#id-awsui-win-frm-2013-frmaddVDept")[0].contentWindow.saveVoDepartment();
					$("#id-awsui-win-frm-2013-frmaddVDept")[0].contentWindow.clear();
				}
			}, {
				text: '关闭',
				handler: function () {
					FrmDialog.close();
				}
			}]
		});
	} else if (mycmd == 'CONSOLE_M_ORG_V_DEPARTMENT_BATCH_REG_PAGE') {
		FrmDialog.open({
			title: "批量新建虚拟部门",
			width: window.innerWidth * 0.95,
			height: 400,
			url: "./w",
			id: "batchAddVDept",
			data: {
				sid: sessionId,
				cmd: 'CONSOLE_M_ORG_V_DEPARTMENT_BATCH_REG_PAGE',
				departmentId: form.departmentId.value,
				companyId: form.companyId.value,
				parentId: form.parentId.value
			},
			buttons: [{
				text: '确定',
				cls: "blue",
				handler: function () {
					$("#id-awsui-win-frm-2013-frmbatchAddVDept")[0].contentWindow.saveRecords();
				}
			}, {
				text: '关闭',
				handler: function () {
					FrmDialog.close();
				}
			}]
		});
	} else if (mycmd == 'CONSOLE_M_ORG_V_USER_BATCH_REG_PAGE') {
		var url = encodeURI('./w?sid=' + sessionId + '&cmd=CONSOLE_M_ORG_V_USER_BATCH_REG_PAGE&departmentId=' + form.departmentId.value + '&companyId=' + form.companyId.value + "&parentId=" + form.parentId.value);
		FrmDialog.open({
			title: "批量新建虚拟人员",
			width: window.innerWidth * 0.95,
			height: 400,
			url: "./w",
			id: "batchAddVUser",
			data: {
				sid: sessionId,
				cmd: 'CONSOLE_M_ORG_V_USER_BATCH_REG_PAGE',
				departmentId: form.departmentId.value,
				companyId: form.companyId.value,
				parentId: form.parentId.value
			},
			buttons: [{
				text: '确定',
				cls: "blue",
				handler: function () {
					$("#id-awsui-win-frm-2013-frmbatchAddVUser")[0].contentWindow.saveRecords();
				}
			}, {
				text: '关闭',
				handler: function () {
					FrmDialog.close();
				}
			}]
		});
	} else {
		$.simpleAlert("未定义的Socket命令", "info", 2000, {
			model: true
		});
	}
	return false;
}

/**
 * add by zhangmeng
 */
//刷新
//新建部门
function addDepartment() {
	execMyCommand(frmMain, 'CONSOLE_M_ORG_V_DEPARTMENT_OPEN');
}

//新建人员
function addUser() {
	execMyCommand(frmMain, 'CONSOLE_M_ORG_V_USER_OPEN');
}

//批量新建部门
function batchAddDepartment() {
	execMyCommand(frmMain, 'CONSOLE_M_ORG_V_DEPARTMENT_BATCH_REG_PAGE');
}

//批量新建人员
function batchAddUser() {
	execMyCommand(frmMain, 'CONSOLE_M_ORG_V_USER_BATCH_REG_PAGE');
}

//批量删除部门
function batchDeleteDepartment() {
	var selectionArray = voDepartmentGrid.awsGrid("getSelectedRow");
	if (selectionArray.length > 0) {
		var flag = true;
		$(selectionArray).each(function (index, dom) {
			if (dom.ID.indexOf("DEPT_") >= 0) {
			} else {
				$.simpleAlert('只能选择部门', "info", 2000, {
					model: true
				});
				flag = false;
				return;
			}
		});
		if (!flag) {
			return;
		}
		awsui.MessageBox.confirm('提示', "确定要删除吗", function () {
			var selectedKeys = "[";
			var flag = true;
			$(selectionArray).each(function (index, dom) {
				if (dom.ID.indexOf("DEPT_") >= 0) {
					selectedKeys += "\"" + dom.ID + "\",";
				} else {
					$.simpleAlert('只能选择部门', "info", 2000, {
						model: true
					});
					flag = false;
					return;
				}
			});
			if (selectedKeys.endWith(",")) {
				selectedKeys = selectedKeys.substring(0, selectedKeys.length - 1) + "]";
			}
			if (flag) {
				awsui.ajax.request({
					url: './jd',
					method: 'POST',
					data: {
						sid: sessionId,
						cmd: 'CONSOLE_M_ORG_V_DEPARTMENT_REMOVE',
						companyId: frmMain.companyId.value,
						departmentId: selectedKeys
					},
					success: function (r) {
						voDepartmentGrid.awsGrid("refreshDataAndView");
						var id = departmentFullId;
						var dId = frmMain.departmentId.value;
						if (dId != 0) {
							id = "AWS_NODE_VD_ID_" + dId;
						}
						var node = parent.orgTree.getNodeById(id);
						parent.loadOrgTreeNode(node);
					}
				});
			}
		});
	} else {
		$.simpleAlert('请选择要删除的记录', "info", 1000, {
			model: true
		});
	}
}

//批量删除人员
function batchDeleteUser() {
	var selectionArray = voDepartmentGrid.awsGrid("getSelectedRow");
	if (selectionArray.length > 0) {
		var flag = true;
		$(selectionArray).each(function (index, dom) {
			if (dom.ID.indexOf("DEPT") > -1) {
				$.simpleAlert("只能选择人员", "info", 2000, {
					model: true
				});
				flag = false;
				return;
			}
		});
		if (!flag) {
			return;
		}
		awsui.MessageBox.confirm('提示', "确定要删除吗", function () {
			var selectedKeys = "[";
			var flag = true;
			$(selectionArray).each(function (index, dom) {
				if (dom.ID.indexOf("USER_") >= 0) {
					selectedKeys += "\"" + dom.ID + "\",";
				}
				if (dom.ID.indexOf("DEPT") > -1) {
					$.simpleAlert("只能选择人员", "info", 2000, {
						model: true
					});
					flag = false;
					return;
				}
			});
			if (selectedKeys.endWith(",")) {
				selectedKeys = selectedKeys.substring(0, selectedKeys.length - 1) + "]";
			}
			if (flag) {
				awsui.ajax.request({
					url: './jd',
					method: 'POST',
					data: {
						sid: sessionId,
						cmd: 'CONSOLE_M_ORG_V_USER_REMOVE',
						companyId: frmMain.companyId.value,
						departmentId: frmMain.departmentId.value,
						user_id: selectedKeys
					},
					success: function (r) {
						voDepartmentGrid.awsGrid("refreshDataAndView");
						var id = departmentFullId;
						var dId = frmMain.departmentId.value;
						if (dId != 0) {
							id = "AWS_NODE_VD_ID_" + dId;
						}
						var node = parent.orgTree.getNodeById(id);
						parent.loadOrgTreeNode(node);
					}
				});
			}
		});
	} else {
		$.simpleAlert('请选择要删除的记录', "info", 1000, {
			model: true
		});
	}
}

function openAc(form, resourceId, resourceType) {
	$("#actype").val("");
	FrmDialog.open({
		title: '二级管理员',
		width: getWidthOfContentWin(),
		height: getHeightOfContentWin(),
		url: "./w",
		id: "openAc",
		data: {
			sid: $("#sid").val(),
			cmd: "CLIENT_COMMON_AC_ACTION_OPEN",
			resourceId: resourceId,
			resourceType: resourceType
		},
		buttons: [{
			text: '添加',
			cls: "blue",
			handler: function () {
				FrmDialog.win().saveAC();
			}
		}, {
			text: '关闭',
			handler: function () {
				FrmDialog.close();
			}
		}]
	});
}
