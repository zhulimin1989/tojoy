/**
 * add by zhangmeng
 * 2013-12-12
 */
$(document).ready(function () {
	initDepartmentGrid(true);
	if (!isCurrentComMaster) {
		$('#add').hide();
	}
	if (!is3PAuditor) {
		var disableopt = {
			swwidth: 120,
			swheight: 25,
			ontext: 显示注销,
			offtext: 隐藏注销,
			change: function () {//事件
				var ifShowLogOffDept = $("#ifShowLogOffDept").prop("checked");
				initDepartmentGrid(ifShowLogOffDept);
				$('#remove,#logOff,#activate,#move,#merge').hide();
				$("#merge").parent().hide();
			}
		};
		var changeCheckbox = $("#ifShowLogOffDept").switchButton(disableopt);
		changeCheckbox.changeStatus(true);
	} else {
		$("#ifShowLogOffDept").hide();
	}
	//组织服务由第三方受管，不允许以下操作
	if (orgIdentityManagedByThird) {
		$("#logOff,#remove,#move,#merge,#activate,#add").remove();
	}
});
// grid和布局的全局变量
var pageSize = 100;

function openDirectory(form, departmentId, companyId, parentId) {
	var htmlSrc = "./w?sid=" + form.sid.value + "&cmd=CONSOLE_M_ORG_DEPT_LIST&companyId=" + companyId + "&parentId=" + parentId + "&departmentId=" + departmentId;
	parent.OrgListZone.location = htmlSrc;
}

function openRoot(companyId) {
	frmMain.cmd.value = 'CONSOLE_M_ORG_DEPT_LIST';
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
			boxType: form.boxType.value,
			companyId: companyId,
			departmentId: departmentId
		},
		success: function (r) {
			// 刷新表格
			departmentGrid.awsGrid("refreshDataAndView");
			try {// 刷新树
				var id = frmMain.parentId.value;
				if (id == "0") {
					id = "AWS_NODE_OC_ID_" + frmMain.companyId.value;
				} else if (id.length > 1) {
					id = "AWS_NODE_OD_ID_" + frmMain.departmentId.value;
				}
				var node = parent.orgTree.getNodeById(id);
				//parent.orgTree.refreshNodeById(node);
				parent.loadOrgTreeNode(node);
			} catch (e) {
			}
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
			departmentGrid.awsGrid("refreshDataAndView");
			try {// 刷新树
				var id = frmMain.parentId.value;
				if (id == "0") {
					id = "AWS_NODE_OC_ID_" + frmMain.companyId.value;
				} else if (id.length > 1) {
					id = "AWS_NODE_OD_ID_" + frmMain.departmentId.value;
				}
				var node = parent.orgTree.getNodeById(id);
				loadTreeNode(node);
			} catch (e) {
			}
		}
	});
}

// 打开一个部门的信息
function execMyCommand2(form, departmentId, companyId, deptName) {
	var htmlSrc = "./w?sid=" + frmMain.sid.value + "&cmd=CONSOLE_M_ORG_DEPT_OPEN&companyId=" + companyId + "&parentId=" + frmMain.parentId.value + "&departmentId=" + departmentId;
	var setting = {
		item: {
			title: deptName,
			index: departmentId
		},
		contextMenu: true,
		contextMenuTarget: "contextMenu1",
		close: true
	};
	if (!parent.orgTab.existsTab(departmentId)) {
		$("<iframe index='" + departmentId + "' frameborder='0' height='100%' width='100%' class='awsui-layout-iframe' src='" + htmlSrc + "'></iframe>").appendTo(parent.orgTab.tabContentPanel);
	}
	parent.orgTab.addTab(setting);
}

// 打开一个用户的信息
function execMyCommand3(form, companyId, departmentId, user_id, userName, isManager) {
	var htmlSrc = "./w?sid=" + form.sid.value + "&cmd=CONSOLE_M_ORG_USER_OPEN&user_id=" + user_id + "&select_company=" + companyId + "&select_dept=" + departmentId;
	var setting = {
		item: {
			title: userName,
			index: user_id
		},
		contextMenu: true,
		contextMenuTarget: "contextMenu1",
		close: true
	};
	if (!parent.orgTab.existsTab(user_id)) {
		$("<iframe index='" + user_id + "' frameborder='0' height='100%' width='100%' class='awsui-layout-iframe' src='" + htmlSrc + "'></iframe>").appendTo(parent.orgTab.tabContentPanel);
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
	form.cmd.value = "CONSOLE_M_ORG_DEPT_LIST";
	form.boxType.value = boxType;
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

var rowIndex;

function openGradeSecurity(form, departmentId, obj) {
	rowIndex = parseInt($(obj).parent().parent().parent().parent().attr("pq-row-indx"));
	var url = "./w?sid=" + $("#sid").val() + "&cmd=CONSOLE_M_ORG_DEPT_GRADESECURITY_OPEN&departmentId=" + departmentId;
	$("#ac_win").attr("src", url);
	$("#new_ac").dialog({
		title: 二级管理员,
		buttons: [{
			text: 关闭,
			handler: function () {
				commonGradeSecurity();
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
	var selectionArray = departmentGrid.awsGrid("getSelectedRow");
	if (selectionArray.length >= 1) {
		var departmentIds = "";
		for (var i = 0; i < selectionArray.length; i++) {
			departmentIds += selectionArray[i].ID.substring(5) + ",";
		}
		if (departmentIds.length > 0) {
			departmentIds = departmentIds.substring(0, departmentIds.length - 1);
		}
		var url = "./w?sid=" + $("#sid").val() + "&cmd=CONSOLE_M_ORG_DEPT_GRADESECURITY_OPEN&isBatch=true&departmentId=" + departmentIds;
		$("#ac_win").attr("src", url);
		$("#new_ac").dialog({
			title: 二级管理员,
			buttons: [{
				text: "添加",
				cls: "blue",
				handler: function () {
					var win = $(window.document).find("#ac_win").get(0).contentWindow;
					win.addMaster();
				}
			}, {
				text: 关闭,
				handler: function () {
					commonGradeSecurity();
					$("#new_ac").dialog("close");
				}
			}],
			onClose: function () {
				var win = $(window.document).find("#ac_win").get(0).contentWindow;
				var modify = win.getModify();
				if (modify) {
					var selectedRowIndx = departmentGrid.awsGrid("getSelectRowIndx");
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
	var rowData = departmentGrid.awsGrid("getRowData", rowIndex);
	var astr = "<a href=''  onclick=\"openGradeSecurity(frmMain,'" + rowData.uuidCopy + "',this);return false;\"><img border='0' src='../apps/_bpm.platform/img/model/primaryKey.gif'  awsui-qtip=\"&#34;text&#34;:&#34;设置二级管理员权限&#34;\"  ></a>&nbsp;";
	var titleStr = "";
	var indx = 0;
	$("#ac_win").contents().find(".user-security-item .username").each(function () {
		if (!$(this).hasClass("super-master")) {
			var name = $(this)[0].innerText;
			if (indx == 0) {
				astr += "<div class='user-item'><span class='awsui-iconfont'>&#58939;</span>" + name + "</div>";
			}
			titleStr += name + ",";
			indx++;
		}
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
	departmentGrid.awsGrid("setEditData", rowData);
	departmentGrid.awsGrid("refreshCell", {
		rowIndx: rowIndex,
		dataIndx: 'secondaryadmin'
	});
}

//打开部门组织字典
function openDepartmentTree(form, valueType, idField, nameField, grid, entityName) {
	valueType = valueType == null ? "" : valueType;
	idField = idField == null ? "" : idField;
	nameField = nameField == null ? "" : nameField;
	grid = grid == null ? false : grid;
	disableAll();
	FrmDialog.open({
		title: 部门,
		width: 640,
		height: 450,
		url: "./w",
		id: "部门字典",
		data: {
			sid: frmMain.sid.value,
			cmd: 'CONSOLE_M_TREEDICT_DEPARTMENT',
			groupstyle: 0,
			valueType: valueType,
			idField: idField,
			nameField: nameField,
			entityName: entityName,
			grid: grid
		},
		buttons: [{
			text: 确定,
			cls: "blue",
			handler: function () {
				enableAll();
				var cwin = getContentWindow("id-awsui-win-frm-2013-frm部门字典");
				var searcherTr = cwin.$(".hov.current:visible")
				if (searcherTr.length > 0) {
					var backValWin = $("#AddNewObject")[0].contentWindow;
					var b = cwin.getVal(backValWin.selectedKeys);
					if (b != false) {
						backValWin.$("#DEPT").val(searcherTr.attr("name"));
						backValWin.$("#DEPTID").val(searcherTr.attr("id"));
						FrmDialog.close();
					}
				} else {
					var selectNode = cwin.departmentTree.getSelectedNode();
					if (selectNode != null) {
						cwin.mouseDown(selectNode, getContentWindow("AddNewObject"));
					}
				}
			}
		}, {
			text: 取消,
			handler: function () {
				enableAll();
				FrmDialog.close();
			}
		}],
		onClose: function () {
			enableAll();
		}
	});
}

//打开角色
function openRoleDialog() {
	var dHeight = 500;
	var dWidth = 400;
	var winWidth = 295;
	var html = "<div id='settingRole' title='" + 选择角色 + "' style='width:" + dHeight + "px;height:" + dWidth + "px;display:none;'><div id='content' class='dlg-content awsui-ux' style='height:" + winWidth + "px;'>" + "<iframe name='roleDialog' id='roleDialog'  frameborder=0 style='width:100%;height:100%;'   src=''></iframe></div></div>";
	$("#displayArea").append(html);
	url = './w?sid=' + frmMain.sid.value + '&cmd=CONSOLE_M_ORG_ROLES_SELECT';
	$("#roleDialog").attr("src", url);
	$("#settingRole").dialog({
		title: 选择角色
	});
}

function getContentWindow(id) {
	var ifrm = $("#" + id)[0];
	return ifrm.contentWindow ? ifrm.contentWindow : (ifrm.contentDocument.document ? ifrm.contentDocument.document : ifrm.contentDocument);
}

function closeWin() {
	$("#new_ac").dialog("close");
}

// 查看流程引用情况
function viewSystemRelated(userId) {
	var url = "./w?sid=" + document.getElementsByName("sid")[0].value + "&cmd=CONSOLE_M_ORG_USER_VIEWSYSTEMRELATED&userId=" + encodeURI(userId);
	$("#new_ac").attr("title", 查看流程引用情况);
	$("#ac_win").attr("src", url);
	$("#new_ac").dialog();
}

// 查看角色引用情况
function viewRoleInfo(deptId) {
	var url = "./w?sid=" + document.getElementsByName("sid")[0].value + "&cmd=CONSOLE_M_ORG_DEPT_VIEWROLEINFO&deptId=" + deptId;
	var wh = document.documentElement.clientHeight;
	if (wh > 700) {
		titleh = 490;
		conh = 412;
		$("#new_acRole").height(wh - 680 + titleh);
		$("#contentRole").height(wh - 680 + conh);
	}
	$("new_acRole").height();
	$("#new_acRole").attr("title", 查看角色引用情况);
	$("#ac_winRole").attr("src", url);
	$("#new_acRole").dialog();
}

var departmentGrid;
//更改索引的对象数组
var departmentIndexArr = [];

function initDepartmentGrid(ifShowLogOffDept) {
	var DWith = $(".awsui-toolbar").width();
	var uuidW = 275;
	var opW = (DWith - 60) * 0.05;
	if (opW > 80) {
		opW = 80;
	}
	if (opW < 56) {
		opW = 56;
	}
	var canEditorIndex = true;
	if (is3PAuditor || !isCurrentComMaster) {
		canEditorIndex = false;
	}
	var obj = {
		width: "99.8%",
		draggable: false,
		sortable: false,
		numberCellWidth: 30,
		roundCorners: false,
		height: window.innerHeight - $(".i-job-title").height() - $(".awsui-toolbar").height() - 18,
		topVisible: false,
		bottomVisible: true,
		editable: true,
		wrap: false, // 单元格内容超出后内容隐藏显示
		scrollModel: {
			horizontal: true
		}
	};
	obj.colModel = [{
		title: "",
		dataIndx: 1,
		checkbox: true,
		resizable: false,
		align: "center",
		sortable: false,
		width: 30,
		hidden: false,//$("#isSecUser").val() == "true" ? true : false,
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
		title: 名称,
		width: (DWith - 60 - 62 - 80 - 40) * 0.6,
		dataType: "string",
		dataIndx: "name",
		editable: false,
		i18n: {
			sid: sessionId,
			appId: "_bpm.platform",
			valColumn: "namebase",
			createKey: function (ele, obj) {
				var rowData = obj.rowData;
				var id = rowData.ID;
				var key = '';
				if (id.substring(0, 4) == "DEPT") {
					key = $.awsui.i18nHelp.metadataType.META_TYPE_DEPARTMENT_NAME + id.substring(5);
				} else if (id.substring(0, 4) == "USER") {
					key = $.awsui.i18nHelp.metadataType.META_TYPE_USER_NAME + rowData.uid;
				}
				return key;
			}
		},
	}, {
		title: 操作,
		width: 80,
		dataType: "string",
		align: "center",
		dataIndx: "operatecommand",
		editable: false,
	}, {
		title: 排序,
		width: 62,
		dataType: "string",
		align: "center",
		dataIndx: "orderby",
		hidden: $("#isSecUser").val() == "true" ? true : false,
		editable: false,
	}, {
		title: 顺序,
		width: 40,
		dataType: "integer",
		align: "center",
		dataIndx: "orderindex",
		hidden: true,//$("#isSecUser").val() == "true" ? true : false,
		editable: canEditorIndex,
		render: function (ui) {
			var record = ui.rowData;
			var orderIndex = record.orderindex;
			return "<span>" + orderIndex + "</span>";
		},
		editor: function (ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			var dataCell = data[rowIndx][colIndx];
			var id = $.trim(data[rowIndx]['ID']);
			if (data[rowIndx]['ID'].indexOf("DEPT_") > -1 && isSuperMaster == "false") {
				$cell.append("<input id='" + id + "'  class='aws-grid-editor-default' style='text-align: center;' type='text' disabled value='" + dataCell + "'>");
			} else {
				$cell.append("<input id='" + id + "'  class='aws-grid-editor-default' style='text-align: center;' type='text' value='" + dataCell + "'>");
				$("#saveIndex").show();
			}
		},
		getEditCellData: function (ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			if (data[rowIndx]) {
				var oldVal = data[rowIndx].orderindex;
				var value = $cell.children().val();
				currtid = ui.dataModel.tid;
				if (value == '') {
					$.simpleAlert("[顺序]值不能为空", "info", 2000);
					return oldVal;
				}
				if (!(/(^[1-9]\d*$)/.test(value))) {
					$.simpleAlert("[顺序]值必须是正整数", "info", 2000);
					return oldVal;
				}
			}
			return value;
		}
	}, {
		title: 唯一标识,
		width: uuidW,
		dataType: "string",
		align: "center",
		dataIndx: "uuid",
		editable: true,
		render: function (ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage;
			var id = data[rowIndx]['ID'];
			return "<span class='monospaced'>" + data[rowIndx].uuidCopy + "</span>";
		},
		editor: function (ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage;
			var idval = data[rowIndx].uuidCopy;
			var id = data[rowIndx]['ID'];
			$("<input type='text' class='monospaced' sytle='text-align:center;' readonly=true value='" + idval + "'/>").appendTo($cell);
			$(document).off("selectstart").on("selectstart", "input", function () {
				return true;
			});
		}
	}, {
		title: 扩展信息,
		hidden: true,
		dataType: "string",
		dataIndx: "extendinfo",
		render: function (ui) {
		}
	}, {
		title: "ID",
		hidden: true,
		width: 50,
		dataType: "string",
		dataIndx: "ID"
	}, {
		title: 是否有子级,
		hidden: true,
		width: 50,
		dataType: "string",
		dataIndx: "hasChild"
	}];
	obj.dataModel = {
		location: "remote",
		sorting: "remote",
		paging: "remote",
		dataType: "JSON",
		method: "GET",
		curPage: 1, // 当前页
		rPP: 50, // 页数
		sortDir: "up", // 排序规则
		filterIndx: "",
		filterValue: "",
		getUrl: function () {
			var roleId = getRoleId();
			return {
				url: "./jd",
				data: 'sid=' + sessionId + '&cmd=CONSOLE_M_ORG_DEPTLISTANDUSERLIST_DATA_JSON&companyId=' + frmMain.companyId.value + '&parentId=' + frmMain.parentId.value + "&start=" + this.curPage + "&limit=" + this.rPP + "&ifShowLogOffDept=" + ifShowLogOffDept + "&roleId=" + roleId
			};
		},
		getData: function (jsonArray) {
			var datas = jsonArray.data.data.data;
			for (var i = 0, size_i = datas.length; i < size_i; i++) {
				var data = datas[i];
				if (data.ID.indexOf("DEPT_") > -1 && !data.isDeptWriteMaster) {
					data.AWS_Grid_noCheckbox = true;
				} else if (data.ID.indexOf("USER_") > -1 && !data.isParentManager) {
					data.AWS_Grid_noCheckbox = true;
				}
			}
			return {
				data : datas,
				totalRecords : jsonArray.data.data.totalRecords,
				curPage : jsonArray.data.data.curPage
			};
		}
	};
	departmentGrid = $("#center").awsGrid(obj);
	departmentGrid.awsGrid({
		cellSave: function (event, ui) {
			var data = ui.data, rowIndx = ui.rowIndx, column = ui.column;
			if (column["dataIndx"] == "orderindex") {
				//saveOrgIndex();
			}
		},
		rowSelect: function (event, ui) {
			var selectionArray = departmentGrid.awsGrid("getSelectedRow");
			if (selectionArray.length >= 2) {
				var allDept = true;
				var allManager = true;
				for (var i = 0; i < selectionArray.length; i++) {
					if (selectionArray[i].ID.substring(0, 4) == "USER") {
						allDept = false;
					}
					if (selectionArray[i].ID.substring(0, 4) == "DEPT" && !selectionArray[i].isDeptWriteMaster) {
						allManager = false;
					}
				}
				if (allDept && allManager) {
					$("#batchGradeSecurity").show();
				} else {
					$("#batchGradeSecurity").hide();
				}
			}
		},
		rowUnSelect: function (event, ui) {
			var selectionArray = departmentGrid.awsGrid("getSelectedRow");
			if (selectionArray.length <= 2) {
				$("#batchGradeSecurity").hide();
			} else {
				var rowIndx = ui.rowIndxPage;
				var currentData = ui.data[rowIndx];
				var allDept = true;
				var allManager = true;
				for (var i = 0; i < selectionArray.length; i++) {
					if (selectionArray[i].ID != currentData.ID) {
						if (selectionArray[i].ID.substring(0, 4) == "USER") {
							allDept = false;
						}
						if (selectionArray[i].ID.substring(0, 4) == "DEPT" && !selectionArray[i].isDeptWriteMaster) {
							allManager = false;
						}
					}
				}
				if (allDept && allManager) {
					$("#batchGradeSecurity").show();
				} else {
					$("#batchGradeSecurity").hide();
				}
			}
		}
	});
	departmentGrid.on("awsgridquiteditmode", function (evt, ui) {
		if (evt.keyCode != 27 && evt.keyCode != 9) {
			departmentGrid.awsGrid("saveEditCell");
		}
	});
	// 选中行的事件
	departmentGrid.on("awsgridrowselect", function (evt, ui) {
		var rowIndxPage = ui.rowIndxPage, data = ui.data;
		if ($("tr[pq-row-indx='" + rowIndxPage + "']").find(".checkboxColumn").find("input[type=checkbox]").length > 0) {
			data[rowIndxPage][1] = true;
			var id = data[rowIndxPage].ID;
			if (id.indexOf("USER_") >= 0) {
				id = id.substring(5);
			} else {
				id = id.substring(5);
			}
			var itemId = parent.orgTree.config.treeObj.find("[tbindex='" + id + "']");
			parent.orgTree.config.treeObj.find(".tree-items.current").removeClass("current");
			parent.$("a[tbindex$=" + id + "]").addClass("current");
			departmentGrid.awsGrid("refreshCell", {
				rowIndx: rowIndxPage,
				dataIndx: 1
			});
			//三员开启情况下，如果是安全保密管理员 展示 解锁 按钮
			if ($("#isSecUser").val() == "true") {
				showUnfreezeBtn();
			} else {
				//展示删除按钮事件
				showRemoveBut();
				showUnfreezeBtn();
			}
		}
	});
	departmentGrid.on("awsgrideditkeydown", function (evt, ui) {
		if (evt.keyCode == $.ui.keyCode.ENTER) {
			var data = ui.data, dataIndx = ui.dataIndx, colIndx = ui.colIndx, rowIndx = ui.rowIndx;
			if (data.length == rowIndx + 1) {
				return;//最后一行不触发
			}
			departmentGrid.awsGrid("editCell", {colIndx: colIndx, rowIndx: rowIndx + 1});
		}
	});
	// 关闭选中行事件
	departmentGrid.on("awsgridrowunselect", function (evt, ui) {
		var rowIndxPage = ui.rowIndxPage, data = ui.data;
		data[rowIndxPage]["1"] = false;
		departmentGrid.awsGrid("refreshCell", {
			rowIndx: rowIndxPage,
			dataIndx: 1
		});
		//三员开启情况下，如果是安全保密管理员 展示 解锁 按钮
		if ($("#isSecUser").val() == "true") {
			showUnfreezeBtn();
		} else {
			//展示删除按钮事件
			showRemoveBut();
			showUnfreezeBtn();
		}
	});
	// 单击单元格事件
	departmentGrid.on("awsgridcellclick", function (evt, ui) {
		var rowIndx = ui.rowIndx, colIndx = ui.colIndx, column = ui.column, dataModel = ui.dataModel, data = ui.data;
		var check = ui.$td.find("input[type=checkbox]");
		if (column && column.dataIndx == 1) {
			if (data[rowIndx]["selectedRow"]) {
				departmentGrid.awsGrid("selection", {
					type: 'row',
					method: 'remove',
					rowIndx: rowIndx
				});
			} else {
				departmentGrid.awsGrid("selection", {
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
/* 按钮事件结束 */

//三员 展示 解锁 按钮
function showUnfreezeBtn() {
	var selectionArray = departmentGrid.awsGrid("getSelectedRow");
	var showBtnFlog = true;//判断选中的是否为 冻结用户,选中部门 或者未冻结账户，都不展示 解锁 按钮
	var num = 0;
	var hasOtherHighUser = false;//是否含有其他三员账户
	if (selectionArray.length > 0) {
		$(selectionArray).each(function (index, dom) {
			if (dom[1]) {
				if (dom.ID.indexOf("USER_") >= 0) {
					var uid = dom.uid;
					if ($("#isSecUser").val() == 'true') {
						if (uid == 'system1' || uid == 'system2' || uid == 'auditor1' || uid == 'auditor2') {
							hasOtherHighUser = true;
						}
					} else if ($("#isSysUser").val() == 'true') {
						if (uid == 'system1' || uid == 'system2') {
						} else {
							hasOtherHighUser = true;
						}
					} else if ($("#isAuditUser").val() == 'true') {
						if (uid == 'system1' || uid == 'system2' || uid == 'security1' || uid == 'security2') {
							hasOtherHighUser = true;
						}
					}
					if (dom.name.indexOf('[' + 已冻结 + ']') < 0) {
						showBtnFlog = false;
					} else {
						num++;
					}
				} else {
					showBtnFlog = false;
				}
			}
		});
	}
	if (!hasOtherHighUser && showBtnFlog && num > 0) {
		$("#unfreezeUser").show();
	} else {
		$("#unfreezeUser").hide();
	}
}

//展示删除按钮判断
var removeType = '';
var userFlag = false;
var deptFlag = false;

function showRemoveBut() {
	var selectionArray = departmentGrid.awsGrid("getSelectedRow");
	var user = 0;
	var dep = 0;
	var logOffFlag = true; //判断注销  激活按钮展示状态
	var avtFlag = true;
	if (selectionArray.length > 0) {
		$(selectionArray).each(function (index, dom) {
			if (dom[1] && dom.ID.indexOf("USER_") >= 0) {
				if (dom.name.indexOf('[' + 已注销 + ']') > -1) {
					logOffFlag = false;
				} else {
					avtFlag = false;
				}
				user++;
			}
			if (dom[1] && dom.ID.indexOf("DEPT") > -1) {
				if (dom.name.indexOf('[' + 已注销 + ']') > -1) {
					logOffFlag = false;
				} else {
					avtFlag = false;
				}
				dep++;
			}
		});
		if ((user == 0 && dep == 0) || disableDeptBtn) {
			$('#remove,#logOff,#activate,#move,#merge').hide();
			$("#merge").parent().hide();
		} else {
			$('#remove,#move,#merge').show();
			$("#merge").parent().show();
			if (isCurrentComMaster) {
				$('#move').show();
				if (logOffFlag) {
					$('#logOff').show();
				} else {
					$('#logOff').hide();
				}
				if (avtFlag) {
					$('#activate').show();
				} else {
					$('#activate').hide();
				}
				if (user > 0) {
					removeType = 'user';
					userFlag = true;
				} else {
					userFlag = false;
				}
				if (dep > 0) {
					removeType = 'dep';
					$('#merge').show();
					$("#merge").parent().show();
					deptFlag = true;
				} else {
					deptFlag = false;
				}
			}
		}
	}
}

/**
 * modify by zhangmeng
 */
function refresh() {
	$("#center").awsGrid("refreshDataAndView");
	$.simpleAlert(数据已刷新, 'info', 2000, {
		model: true
	});
}

function execMyCommand(form, mycmd) {
	form.cmd.value = mycmd;
	form.companyId.value = form.select_company.value;
	if (mycmd == 'CONSOLE_M_ORG_USER_OPEN') {
		FrmDialog.open({
			title: 新建人员,
			width: 700,
			height: contentWinHeight(),
			url: "./w",
			id: "newUser",
			data: {
				sid: $("#sid").val(),
				cmd: 'CONSOLE_M_ORG_USER_OPEN',
				roleId : getRoleId(),
				select_dept: $("#select_dept").val(),
				select_company: $("#select_company").val(),
				user_id: ''
			},
			buttons: [{
				text: 确定,
				cls: "blue",
				handler: function () {
					$("#id-awsui-win-frm-2013-frmnewUser")[0].contentWindow.$("#AWS_ORG_FORM")[0].contentWindow.saveUser();
				}
			}, {
				text: 关闭,
				handler: function () {
					FrmDialog.close();
				}
			}]
		});
	} else if (mycmd == 'CONSOLE_M_ORG_DEPT_OPEN') {
		var companyId = $("#select_company").val();
		var parentId = $("#parentId").val();
		FrmDialog.open({
			title: 新建部门,
			width: 700,
			height: contentWinHeight(),
			url: "./w",
			id: "newDept",
			data: {
				sid: $("#sid").val(),
				cmd: 'CONSOLE_M_ORG_DEPT_OPEN',
				departmentId: "",
				companyId: companyId,
				parentId: parentId
			},
			buttons: [{
				text: 确定,
				cls: "blue",
				handler: function () {
					$("#id-awsui-win-frm-2013-frmnewDept")[0].contentWindow.$("#AWS_ORG_FORM")[0].contentWindow.saveDepartment();
				}
			}, {
				text: 关闭,
				handler: function () {
					FrmDialog.close();
				}
			}]
		});
	} else if (mycmd == 'CONSOLE_M_ORG_DEPT_BATCH_REG_PAGE') {
		FrmDialog.open({
			title: 批量新建部门,
			width: $(window).width() * 0.95,
			height: 400,
			url: "./w",
			id: "batchNewDept",
			data: {
				sid: $("#sid").val(),
				cmd: 'CONSOLE_M_ORG_DEPT_BATCH_REG_PAGE',
				departmentId: $("#departmentId").val(),
				companyId: $("#select_company").val()
			},
			buttons: [{
				text: 确定,
				cls: "blue",
				handler: function () {
					$("#id-awsui-win-frm-2013-frmbatchNewDept")[0].contentWindow.saveRecords();
				}
			}, {
				text: 关闭,
				handler: function () {
					FrmDialog.close();
				}
			}]
		});
	} else if (mycmd == 'CONSOLE_M_ORG_USER_BATCH_REG_PAGE') {
		FrmDialog.open({
			title: 批量新建人员,
			width: contentWinWidth(),
			height: 400,
			url: "./w",
			id: "batchNewUser",
			data: {
				sid: $("#sid").val(),
				roleId : getRoleId(),
				cmd: 'CONSOLE_M_ORG_USER_BATCH_REG_PAGE',
				departmentId: $("#departmentId").val(),
				companyId: $("#select_company").val()
			},
			buttons: [{
				text: 确定,
				cls: "blue",
				handler: function () {
					$("#id-awsui-win-frm-2013-frmbatchNewUser")[0].contentWindow.saveRecords();
				}
			}, {
				text: 关闭,
				handler: function () {
					FrmDialog.close();
				}
			}]
		});
	} else {
		$.simpleAlert(未定义的Socket命令, "info", 1000, {
			model: true
		});
	}
	return false;
}

function closeDialog() {
	$("#new_ac").dialog("close");
}

/* Grid-Toolbar按钮事件 */
function btnRegDeptHandle() {
	execMyCommand(frmMain, 'CONSOLE_M_ORG_DEPT_OPEN');
}

function btnBatchRegDeptHandle() {
	execMyCommand(Ext.getDom("frmMain"), 'CONSOLE_M_ORG_DEPT_BATCH_REG_PAGE');
}

//注销用户
function btnDisabledUserHandle() {
	var selectionArray = departmentGrid.awsGrid("getSelectedRow");
	var comminfo = 确认注销当前所选记录吗所选记录注销后系统保留全部有关数据但所选帐户将不能再登录系统所选部门将不在前台显示;
	if (userFlag && deptFlag) {
	} else if (userFlag) {
		comminfo = 确认注销当前帐户吗该帐户注销后系统保留全部有关数据但该帐户将不能再登录系统;
	} else {
		comminfo = 确认注销当前部门吗该部门注销后系统保留全部有关数据但该部门将不在前台显示;
	}
	if (selectionArray.length > 0) {
		awsui.MessageBox.confirm(提示, comminfo, function () {
			var userSelectedKeys = "[";
			var deptSelectKeys = "[";
			var flag = true;
			$(selectionArray).each(function (index, dom) {
				if (dom.ID.indexOf("USER_196") >= 0) {
					$.simpleAlert(所选择用户中包含的超级管理员帐户超级管理员帐户不能被注销, "info", 1000, {
						model: true
					});
					flag = false;
					return false;
				}
				if (dom.ID.indexOf("USER_") >= 0) {
					userSelectedKeys += "\"" + dom.ID + "\",";
				} else if (dom.ID.indexOf("DEPT_") >= 0) {
					deptSelectKeys += "\"" + dom.ID + "\",";
				}
			});
			if (userSelectedKeys.endWith(",")) {
				userSelectedKeys = userSelectedKeys.substring(0, userSelectedKeys.length - 1) + "]";
			}
			if (deptSelectKeys.endWith(",")) {
				deptSelectKeys = deptSelectKeys.substring(0, deptSelectKeys.length - 1) + "]";
			}
			if (flag && userSelectedKeys.length > 2) {
				userHandle('CONSOLE_M_ORG_USER_DISABLE', userSelectedKeys);
			}
			if (deptSelectKeys.length > 2) {
				deptHandle('CONSOLE_M_ORG_DEPT_DISABLE', deptSelectKeys);
			}
		});
	} else {
		$.simpleAlert(请选择要注销的记录, "info", 1000, {
			model: true
		});
	}
}

//激活用户
function btnUndisableUserHandle() {
	var selectionArray = departmentGrid.awsGrid("getSelectedRow");
	var comminfo = 确认激活当前所选记录吗该帐户激活后将可重新正常登录系统该部门激活后将可重新在前台展示;
	if (userFlag && deptFlag) {
	} else if (userFlag) {
		comminfo = 确认激活当前帐户吗该帐户激活后将可重新正常登录系统;
	} else {
		comminfo = 确认激活当前部门吗该部门激活后将可重新在前台展示;
	}
	if (selectionArray.length > 0) {
		awsui.MessageBox.confirm(提示, comminfo, function () {
			var userSelectedKeys = "[";
			var deptSelectedKeys = "[";
			var flag = true;
			$(selectionArray).each(function (index, dom) {
				if (dom.ID.indexOf("USER_") >= 0) {
					userSelectedKeys += "\"" + dom.ID + "\",";
				} else if (dom.ID.indexOf("DEPT_") >= 0) {
					deptSelectedKeys += "\"" + dom.ID + "\",";
				}
			});
			if (userSelectedKeys.endWith(",")) {
				userSelectedKeys = userSelectedKeys.substring(0, userSelectedKeys.length - 1) + "]";
			}
			if (deptSelectedKeys.endWith(",")) {
				deptSelectedKeys = deptSelectedKeys.substring(0, deptSelectedKeys.length - 1) + "]";
			}
			if (flag && userSelectedKeys.length > 2) {
				userHandle("CONSOLE_M_ORG_USER_UNDISABLE", userSelectedKeys);
			}
			if (deptSelectedKeys.length > 2) {
				deptHandle('CONSOLE_M_ORG_DEPT_ACTIVE', deptSelectedKeys);
			}
		});
	} else {
		$.simpleAlert(请选择要激活的记录, "info", 1000, {
			model: true
		});
	}
}

function deptHandle(cmd, dept_id) {
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		data: {
			sid: frmMain.sid.value,
			cmd: cmd,
			companyId: frmMain.companyId.value,
			dept_id: dept_id
		},
		success: function (r) {
			departmentGrid.awsGrid("refreshDataAndView");
			$.simpleAlert(r.msg, r.result, 2000, {
				model: true
			});
			//刷新左侧树
			var id = frmMain.parentId.value;
			if (id == "0") {
				id = "AWS_NODE_OC_ID_" + frmMain.companyId.value;
			} else if (id.length > 1) {
				id = "AWS_NODE_OD_ID_" + frmMain.departmentId.value;
			}
			var node = parent.orgTree.getNodeById(id);
			loadTreeNode(node);
			// 刷新表格
			var url = encodeURI("./w?sid=" + frmMain.sid.value + "&cmd=CONSOLE_M_ORG_DEPT_LIST&boxType=" + frmMain.boxType.value + "&companyId=" + frmMain.companyId.value + "&parentId=" + frmMain.parentId.value);
			window.location = url;
		}
	});
}

function userHandle(cmd, user_id) {
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		data: {
			sid: frmMain.sid.value,
			cmd: cmd,
			companyId: frmMain.companyId.value,
			departmentId: frmMain.departmentId.value,
			user_id: user_id
		},
		success: function (r) {
			departmentGrid.awsGrid("refreshDataAndView");
			$.simpleAlert(r.msg, r.result, 2000, {
				model: true
			});
			//刷新左侧树
			var id = frmMain.parentId.value;
			if (id == "0") {
				id = "AWS_NODE_OC_ID_" + frmMain.companyId.value;
			} else if (id.length > 1) {
				id = "AWS_NODE_OD_ID_" + frmMain.departmentId.value;
			}
			var node = parent.orgTree.getNodeById(id);
			loadTreeNode(node);
			// 刷新表格
			var url = encodeURI("./w?sid=" + frmMain.sid.value + "&cmd=CONSOLE_M_ORG_DEPT_LIST&boxType=" + frmMain.boxType.value + "&companyId=" + frmMain.companyId.value + "&parentId=" + frmMain.parentId.value);
			window.location = url;
		}
	});
}

//用户移动
function userMove() {
	var selectionArray = departmentGrid.awsGrid("getSelectedRow");
	if (selectionArray.length > 0) {
		var flag = true;
		var selectedKeys = "[";
		$(selectionArray).each(function (index, dom) {
			if (dom.ID.indexOf("USER_") >= 0) {
				selectedKeys += "\"" + dom.ID + "\",";
			}
			if (dom.ID.indexOf("DEPT") > -1) {
				$.simpleAlert(请只选择人员信息, "info", 1000, {
					model: true
				});
				flag = false;
				
			}
		});
		if (selectedKeys.endWith(",")) {
			selectedKeys = selectedKeys.substring(0, selectedKeys.length - 1) + "]";
		}
		if (flag) {
			var buttons = [{
				text: 确定,
				cls: "blue",
				handler: function () {
					$("#AddNewObject")[0].contentWindow.btnOKHandle();
					$('#remove,#logOff,#activate,#move,#merge').hide();
					$("#merge").parent().hide();
				}
			}, {
				text: 关闭,
				handler: function () {
					$("#new").dialog("close");
				}
			}];
			var htmlSrc = "./w?sid=" + $("#sid").val() + "&cmd=CONSOLE_M_ORG_USER_MOVE_PAGE&idList=" + encodeURI(selectedKeys) + "&companyId=" + frmMain.companyId.value + "&departmentId=" + frmMain.departmentId.value;
			openDialog(htmlSrc, 人员移动向导, buttons);
		}
	} else {
		$.simpleAlert(请选择要移动的记录, "info", 1000, {
			model: true
		});
	}
}

//部门合并
function deptMerge() {
	var selectionArray = departmentGrid.awsGrid("getSelectedRow");
	if (selectionArray.length > 0) {
		var selectedKeys = "[";
		var flag = true;
		$(selectionArray).each(function (index, dom) {
			var deptName = dom.name;
			var extendinfo = dom.extendinfo.split("|");
			var idVal = extendinfo[0];
			if (idVal.indexOf("DEPT") > -1) {
				if (deptName.indexOf("(0)</a>") > -1) {
					selectedKeys += "\"" + idVal + "\",";
				} else {
					$.simpleAlert(部门 + "[" + extendinfo[1] + "]" + 存在子部门不能进行合并请重新选择, "info", 1000, {
						model: true
					});
					flag = false;
					
				}
			} else {
				$.simpleAlert(请只选择部门, "info", 1000, {
					model: true
				});
				flag = false;
				
			}
		});
		if (selectedKeys.endWith(",")) {
			selectedKeys = selectedKeys.substring(0, selectedKeys.length - 1) + "]";
		}
		if (selectedKeys == "[") {
			// $.simpleAlert("没有可被合并的记录", "info", 1000, {
			// model : true
			// });
			return;
		}
		if (selectedKeys.indexOf("USER") > -1) {
			$.simpleAlert(请只选择部门, "info", 1000, {
				model: true
			});
			return;
		}
		if (flag) {
			var buttons = [{
				text: 确定,
				cls: "blue",
				handler: function () {
					disableAll();
					$("#AddNewObject")[0].contentWindow.btnOKHandle();
					$('#remove,#logOff,#activate,#move,#merge').hide();
					$("#merge").parent().hide();
				}
			}, {
				text: 关闭,
				handler: function () {
					$("#new").dialog("close");
				}
			}];
			var htmlSrc = "./w?sid=" + $("#sid").val() + "&cmd=CONSOLE_M_ORG_DEPT_MERGE_PAGE&idList=" + encodeURI(selectedKeys) + "&companyId=" + encodeURI(frmMain.companyId.value) + "&departmentId=" + encodeURI(frmMain.departmentId.value);
			openDialog(htmlSrc, 部门合并向导, buttons);
		}
	} else {
		$.simpleAlert(请选择要合并的记录, "info", 1000, {
			model: true
		});
		
	}
}

//部门移动
function deptMove() {
	var selectionArray = departmentGrid.awsGrid("getSelectedRow");
	if (selectionArray.length > 0) {
		var selectedKeys = "[";
		var flag = true;
		$(selectionArray).each(function (index, dom) {
			if (dom.ID.indexOf("DEPT") >= 0) {
				selectedKeys += "\"" + dom.ID + "\",";
			}
			if (dom.ID.indexOf("USER") > -1) {
				$.simpleAlert(请只选择部门, "info", 1000, {
					model: true
				});
				flag = false;
				
			}
		});
		if (selectedKeys.endWith(",")) {
			selectedKeys = selectedKeys.substring(0, selectedKeys.length - 1) + "]";
		}
		if (selectedKeys == "[") {
			$.simpleAlert(没有可被移动的记录, "info", 1000, {
				model: true
			});
			return;
		}
		if (selectedKeys.indexOf("USER") > -1) {
			$.simpleAlert(请只选择部门, "info", 1000, {
				model: true
			});
			return;
		}
		if (flag) {
			var buttons = [{
				text: 确定,
				cls: "blue",
				handler: function () {
					$("#AddNewObject")[0].contentWindow.btnOKHandle();
					$('#remove,#logOff,#activate,#move,#merge').hide();
					$("#merge").parent().hide();
				}
			}, {
				text: 关闭,
				handler: function () {
					$("#new").dialog("close");
				}
			}];
			var htmlSrc = "./w?sid=" + $("#sid").val() + "&cmd=CONSOLE_M_ORG_DEPT_MOVE_PAGE&idList=" + encodeURI(selectedKeys) + "&companyId=" + frmMain.companyId.value + "&departmentId=" + frmMain.departmentId.value;
			openDialog(htmlSrc, 部门移动向导, buttons);
		}
	} else {
		$.simpleAlert(请选择要移动的记录, "info", 1000, {
			model: true
		});
		
	}
}

/* 按钮事件结束 */
/**
 * modify by zhangmeng
 */
//添加 toolbar
function add() {
	var isDepartmentRoleFilter = getRoleId() != "";
	var options = {
		target: $("#add"),
		items: [{
			text: 新建部门,
			disabled: disableDeptBtn || isDepartmentRoleFilter,
			tit: "newDepartment",
			method: function () {
				closeMenu();
				execMyCommand(frmMain, 'CONSOLE_M_ORG_DEPT_OPEN');
			}
		}, {
			text: 新建人员,
			tit: "newUser",
			disabled: disableUserBtn,
			method: function () {
				closeMenu();
				execMyCommand(frmMain, 'CONSOLE_M_ORG_USER_OPEN');
			}
		}, {
			text: 批量新建部门,
			disabled: disableDeptBtn || isDepartmentRoleFilter,
			tit: "batchAddDepartment",
			method: function () {
				closeMenu();
				execMyCommand(frmMain, 'CONSOLE_M_ORG_DEPT_BATCH_REG_PAGE');
			}
		}, {
			text: 批量新建人员,
			tit: "batchAddUser",
			disabled: disableUserBtn,
			method: function () {
				closeMenu();
				execMyCommand(frmMain, 'CONSOLE_M_ORG_USER_BATCH_REG_PAGE');
			}
		}]
	};
	if (!$('#add').hasClass('disable')) {
		$("#contextMenu1").menu(options);
		$('#contextMenu1 li[tit="newUser"]').after("<span style='width:104px;margin-top:3px;margin-bottom:3px;margin-left:23px;height:0.5px;background:#e5e5e5;display:block'></span>");
	}
}

//批量删除 总按钮
function batchRemove() {
	if (removeType == 'user') {
		batchDelUsers();
	} else {
		batchDelDepartment();
	}
}

//移动 事件
function moveFun() {
	if (removeType == 'user') {
		userMove();
	} else {
		deptMove();
	}
}

//批量删除部门
function batchDelDepartment() {
	closeMenu();
	var selectionArray = departmentGrid.awsGrid("getSelectedRow");
	var flag = true;
	if (selectionArray.length > 0) {
		$(selectionArray).each(function (index, dom) {
			if (dom.ID.indexOf("DEPT_") >= 0) {
				var hasChild = dom.hasChild.split('|');
				if (hasChild[1] == "true") {
					flag = false;
					if (hasChild[2] != '0') {
						$.simpleAlert(部门 + '【' + hasChild[0] + '】' + 下已存在子部门不允许删除);
					} else {
						$.simpleAlert(部门 + '【' + hasChild[0] + '】' + 下已存在人员不允许删除);
					}
					return false;
				}
			}
		});
		if (flag) {
			awsui.MessageBox.confirm(提示, 确定要删除吗, function () {
				var selectedKeys = "[";
				var flag = true;
				$(selectionArray).each(function (index, dom) {
					if (dom.ID.indexOf("DEPT_") >= 0) {
						selectedKeys += "\"" + dom.ID + "\",";
					}
				});
				if (selectedKeys.endWith(",")) {
					selectedKeys = selectedKeys.substring(0, selectedKeys.length - 1) + "]";
				}
				if (flag) {
					awsui.ajax.request({
						url: './jd',
						method: 'POST',
						loadingText: 正在删除 + " ...",
						data: {
							sid: sessionId,
							cmd: 'CONSOLE_M_ORG_DEPT_REMOVE',
							companyId: frmMain.companyId.value,
							departmentId: selectedKeys
						},
						success: function (r) {
							$.simpleAlert('close');
							departmentGrid.awsGrid("refreshDataAndView");
							var id = frmMain.parentId.value;
							if (id == "0") {
								id = "AWS_NODE_OC_ID_" + frmMain.companyId.value;
							} else if (id.length > 1) {
								id = "AWS_NODE_OD_ID_" + frmMain.departmentId.value;
							}
							var node = parent.orgTree.getNodeById(id);
							loadTreeNode(node);
							$('#remove,#logOff,#activate,#move,#merge').hide();
							$("#merge").parent().hide();
						}
					});
				}
			});
		}
	} else {
		$.simpleAlert(请选择要删除的记录, "info", 1000, {
			model: true
		});
	}
}

function loadTreeNode(treeNode) {
	var id = frmMain.companyId.value;
	var dataUrl = './w?sid=' + sessionId + '&cmd=CONSOLE_M_ORG_TREE_JSON&requestType=' + treeNode.type + '&param1=' + treeNode.param1 + '&param2=isSetSecurity&param3=' + treeNode.param1;
	parent.orgTree.setting.dataModel.url = dataUrl;
	parent.orgTree.setting.dataModel.dataType = "text";
	parent.orgTree.setting.dataModel.method = "POST";
	var data = parent.orgTree.getData(parent.orgTree.setting.dataModel, treeNode.id);
	parent.orgTree.buildChilren(data, treeNode, 'reload');
	parent.$("ul[id$='" + treeNode.param1 + "']").css({
		display: ""
	});
}

//批量删除用户
function batchDelUsers() {
	closeMenu();
	var selectionArray = departmentGrid.awsGrid("getSelectedRow");
	if (selectionArray.length > 0) {
		awsui.MessageBox.confirm(提示, 确定要删除吗, function () {
			var selectedKeys = "[";
			var flag = true;
			$(selectionArray).each(function (index, dom) {
				if (dom.ID.indexOf("USER_") >= 0) {
					selectedKeys += "\"" + dom.ID + "\",";
				}
			});
			if (selectedKeys.endWith(",")) {
				selectedKeys = selectedKeys.substring(0, selectedKeys.length - 1) + "]";
			}
			if (flag) {
				awsui.ajax.request({
					url: './jd',
					method: 'POST',
					loadingText: 正在删除 + " ...",
					data: {
						sid: sessionId,
						cmd: 'CONSOLE_M_ORG_USER_REMOVE',
						companyId: frmMain.companyId.value,
						departmentId: frmMain.departmentId.value,
						user_id: selectedKeys
					},
					success: function (r) {
						$.simpleAlert('close');
						departmentGrid.awsGrid("refreshDataAndView");
						var id = frmMain.parentId.value;
						id = "AWS_NODE_OD_ID_" + frmMain.departmentId.value;
						var node = parent.orgTree.getNodeById(id);
						loadTreeNode(node);
						return false;
						$('#remove,#logOff,#activate,#move,#merge').hide();
						$("#merge").parent().hide();
					}
				});
			}
		});
	} else {
		$.simpleAlert(请选择要删除的记录, "info", 1000, {
			model: true
		});
	}
}

//解锁账户
function unfreezeUser() {
	var selectionArray = departmentGrid.awsGrid("getSelectedRow");
	if (selectionArray.length > 0) {
		awsui.MessageBox.confirm(提示, 确定要解锁选定账户吗 + "？", function () {
			var selectedKeys = "[";
			var flag = true;
			$(selectionArray).each(function (index, dom) {
				if (dom.ID.indexOf("USER_") >= 0) {
					selectedKeys += "\"" + dom.ID + "\",";
				}
			});
			if (selectedKeys.endWith(",")) {
				selectedKeys = selectedKeys.substring(0, selectedKeys.length - 1) + "]";
			}
			if (flag) {
				awsui.ajax.request({
					url: './jd',
					method: 'POST',
					loadingText: 正在解锁 + " ...",
					data: {
						sid: sessionId,
						cmd: 'CONSOLE_M_ORG_USER_UNFREEZE_USER',
						user_id: selectedKeys
					},
					success: function (r) {
						$.simpleAlert('close');
						departmentGrid.awsGrid("refreshDataAndView");
						var id = frmMain.parentId.value;
						id = "AWS_NODE_OD_ID_" + frmMain.departmentId.value;
						var node = parent.orgTree.getNodeById(id);
						if (!is3PAuditor) {
							loadTreeNode(node);
						}
						$('#remove,#logOff,#activate,#move,#merge,#unfreezeUser').hide();
						$("#merge").parent().hide();
						return false;
					}
				});
			}
		});
	}
}

// 关闭菜单
function closeMenu() {
	$("#contextMenu1").menu("close");
}

function openDialog(url, title, buttons) {
	$("#AddNewObject").attr("src", url);
	$("#new").attr("title", title);
	$("#new").dialog({
		title: title,
		buttons: buttons
	});
	return false;
}

function contentWinWidth() {
	return $(window).width() * 0.9;
}

function contentWinHeight() {
	var w = $(window).height() * 0.7;
	return w > 480 ? w : 480;
}

//保存  索引更改
function saveOrgIndex() {
	/*确保单元格退出编辑状态*/
	departmentGrid.awsGrid("quitEditMode");
	var data = departmentGrid.awsGrid("getEditData");
	if (data != null && data.length > 0) {
		for (var i = 0; i < data.length; i++) {
			var departmentIndex = {"id": data[i].ID, "orderIndex": data[i].orderindex};
			departmentIndexArr.push(departmentIndex);
		}
	}
	if (departmentIndexArr.length > 0) {
		awsui.ajax.request({
			url: './jd',
			method: 'POST',
			dataType: "JSON",
			data: {
				sid: sessionId,
				cmd: 'CONSOLE_M_ORG_TREENODE_SAVE_ORDERINDEX',
				departmentIndexArr: JSON.stringify(departmentIndexArr)
			},
			success: function (r) {
				// 刷新表格
				departmentGrid.awsGrid("refreshDataAndView");
				try {// 刷新树
					var id = frmMain.parentId.value;
					if (id == "0") {
						id = "AWS_NODE_OC_ID_" + frmMain.companyId.value;
					} else if (id.length > 1) {
						id = "AWS_NODE_OD_ID_" + frmMain.departmentId.value;
					}
					var node = parent.orgTree.getNodeById(id);
					//parent.orgTree.refreshNodeById(node);
					parent.loadOrgTreeNode(node);
					$("#saveIndex").hide();
				} catch (e) {
				}
			}
		});
	} else {
		$.simpleAlert("没有修改的内容");
	}
}

function openAc(form, resourceId, resourceType) {
	$("#actype").val("");
	FrmDialog.open({
		title: 二级管理员,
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
			text: 添加,
			cls: "blue",
			handler: function () {
				FrmDialog.win().saveAC();
			}
		}, {
			text: 关闭,
			handler: function () {
				FrmDialog.close();
			}
		}]
	});
}

//根据父节点判断是否有新建等权限
function refreshToolbar() {
}

function getRoleId(){
	//return $("#roleId").length > 0 && $("#roleId").val().length > 28 ? $("#roleId").val() : "";
	return $("#roleId").val();
}