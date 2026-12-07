/**
 *@author zhangmeng
 */
$(document).ready(function() {
	$("#searchKey").buttonedit({
		iconCls : "forms-icon search",
		onLiveSearch : function() {
			searcher();
		}
	});
	initroleListGrid();
});
var roleListGrid;
function initroleListGrid() {
	var DWith = $(".awsui-toolbar").width();
	var obj = {
		width : "99.7%",
		draggable : false,
		sortable : false,
		numberCellWidth : 30,
		roundCorners : false,
		height: $(window).height() - $(".awsui-toolbar").height() - 10,
		topVisible : false,
		bottomVisible : true,
		editable : true,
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
		editable : false,
		sortable : false,
		hidden: isManager ? false : true,
		width : 30,
		render : function(ui) {
			var rowData = ui.rowData;
			if (rowData.id == "d102c89d-55f3-4865-9d5c-c00b7f47b803") {
				return "";
			} else {
				if (rowData.isManager) {
					var isCheck = (rowData.selectedRow != null && rowData.selectedRow == true) ? true : false;
					return "<input type='checkbox' " + (isCheck ? "checked=checked" : "") + " />";
				} else {
					return "";
				}
			}
		}
	}, {
		title : 分类,
		width : DWith * 0.1,
		dataType : "string",
		dataIndx : "groupName",
		editable : false,
	}, {
		title : 角色名称,
		width: DWith * 0.45,
		dataType : "string",
		dataIndx : "name",
		i18n: {
			sid: $("#sid").val(),
			appId: "_bpm.platform",
			keyColumn: "id", //对应该条数据的ID字段名称
			metadataType: $.awsui.i18nHelp.metadataType.META_TYPE_ROLE_NAME
		},
		editable : false,
	}, {
		title : 操作,
		width: 62,
		align : "center",
		dataType : "string",
		dataIndx : "operatecommand",
		editable : false,
	}, {
		title : 排序,
		width: 62,
		dataType : "string",
		align : "center",
		dataIndx : "orderby",
		editable : false,
	}, {
		title : 唯一标识,
		width : 275,
		dataType : "string",
		align : "center",
		dataIndx : "uuid",
		editable : true,
		editor : function(ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			var idval = data[rowIndx].id;
			$("<input type='text'  readonly=true class='monospaced' sytle='text-align:center;' value='" + idval + "'/>").appendTo($cell);
			$(document).off("selectstart").on("selectstart", "input", function() {
				return true;
			});
		}
	}, {
		title : "",
		hidden : true,
		dataType : "string",
		dataIndx : "id"
	}];
	obj.dataModel = {
		location : "remote",
		sorting : "remote",
		paging : "remote",
		dataType : "JSON",
		method : "GET",
		curPage : 1, // 当前页
		rPP : 50, // 页数
		getUrl : function() {
			return {
				url : "./jd",
				data : "sid=" + frmMain.sid.value + "&cmd=CONSOLE_M_ORG_ROLE_DATA_JSON&start=" + this.curPage + "&limit=" + this.rPP + "&groupName=" + encodeURIComponent(frmMain.groupName.value) + "&searchKey=" + encodeURIComponent(frmMain.searchKey.value)
			};
		},
		getData : function(jsonArray) {
			var datas = jsonArray.data.data.data;
			for (var i = 0, size_i = datas.length; i < size_i; i++) {
				var data = datas[i];
				if (data.id == "d102c89d-55f3-4865-9d5c-c00b7f47b803") {
					data.AWS_Grid_noCheckbox = true;
				}else if(!data.isManager){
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
	roleListGrid = $("#center").awsGrid(obj);

	// 选中行的事件
	roleListGrid.on("awsgridrowselect", function(evt, ui) {
		var rowIndx = ui.rowIndx, data = ui.dataModel.data;
		if (ui.dataModel.curPage > 1) {
			rowIndx = rowIndx - ui.dataModel.rPP * (ui.dataModel.curPage - 1);
		}
		data[rowIndx][1] = true;
		var id = data[rowIndx].id;
		var itemId = parent.orgTree.config.treeObj.find("[tbindex='" + id + "']");
		parent.orgTree.config.treeObj.find(".tree-items.current").removeClass("current");
		parent.$("a[tbindex$=" + id + "]").addClass("current");
		roleListGrid.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: 1
		});
		var managerCount = 0;
		var selectionArray = roleListGrid.awsGrid("getSelectedRow");
		for (var i = 0; i < selectionArray.length; i++) {
			if (selectionArray[i].isManager) {
				managerCount++;
			}
		}
		if (managerCount > 0) {
			$('#remove').show();
		} else {
			$('#remove').hide();
		}
	});

	// 关闭选中行事件
	roleListGrid.on("awsgridrowunselect", function(evt, ui) {
		var rowIndx = ui.rowIndx, data = ui.dataModel.data;
		if (ui.dataModel.curPage > 1) {
			rowIndx = rowIndx - ui.dataModel.rPP * (ui.dataModel.curPage - 1);
		}
		data[rowIndx][1] = false;
		roleListGrid.awsGrid("refreshCell", {
			rowIndx : rowIndx,
			dataIndx : 1
		});
		var selectionArray = roleListGrid.awsGrid("getSelectedRow");
		if (selectionArray.length > 1) {
			$('#remove').show();
		} else {
			$('#remove').hide();
		}
	});
	// 单击单元格事件
	roleListGrid.on("awsgridcellclick", function(evt, ui) {
		var rowIndx = ui.rowIndx, colIndx = ui.colIndx, column = ui.column, dataModel = ui.dataModel, data = dataModel.data;
		var check = ui.$td.find("input[type=checkbox]");
		if (column && column.dataIndx == 1) {
			if (data[rowIndx]["selectedRow"]) {
				roleListGrid.awsGrid("selection", {
					type : 'row',
					method : 'remove',
					rowIndx : rowIndx
				});
			} else {
				roleListGrid.awsGrid("selection", {
					type : 'row',
					method : 'add',
					rowIndx : rowIndx
				});
			}
			evt.stopPropagation();
			return false;
		}
	});
};
function refresh() {
	roleListGrid.awsGrid("refreshDataAndView");
	$.simpleAlert(数据已刷新, 'info', 2000, {
		model : true
	});
}

function contentWinHeight() {
	var w = $(window).height() * 0.7;
	return w > 480 ? w : 480;
}
var group;
//添加角色
function addRole() {
	FrmDialog.open({
		title : 新建,
		width: 700,
		height: contentWinHeight(),
		url : "./w",
		id : "newRole",
		data : {
			sid : document.getElementsByName("sid")[0].value,
			cmd : 'CONSOLE_M_ORG_ROLE_OPEN',
			role_id : "",
			groupName : frmMain.groupName.value
		},
		buttons : [{
			text : 确定,
			cls : "blue",
			handler : function() {
				$("#id-awsui-win-frm-2013-frmnewRole")[0].contentWindow.$("#AWS_ORG_FORM")[0].contentWindow.saveRole();
			}
		}, {
			text : 关闭,
			handler : function() {
				FrmDialog.close();
			}
		}]

	});
}

//批量新建角色
function batchAddRole() {
	FrmDialog.open({
		title : 批量新建,
		width: $(window).width() * 0.95,
		height : 400,
		url : "./w",
		id : "batchAddRole",
		data : {
			sid : document.getElementsByName("sid")[0].value,
			cmd : 'CONSOLE_M_ORG_ROLE_BATCH_REG_PAGE',
			groupName : frmMain.groupName.value
		},
		buttons : [{
			text : 确定,
			cls : "blue",
			handler : function() {
				$("#id-awsui-win-frm-2013-frmbatchAddRole")[0].contentWindow.saveRecords();
			}
		}, {
			text : 关闭,
			handler : function() {
				FrmDialog.close();
			}
		}]

	});
}

function closeRole() {
	$("#addRole").dialog("close");
}

//检索
function searcher() {
	initroleListGrid();

}

function trim(str) {//删除左右两端的空格
	return str.replace(/(^\s*)|(\s*$)/g, "");
}

//删除角色
function delRole() {
	var selectionArray = roleListGrid.awsGrid("getSelectedRow");
	var isManager = false;
	if (selectionArray.length == 1) {
		$(selectionArray).each(function (index, dom) {
			if (dom.id == "d102c89d-55f3-4865-9d5c-c00b7f47b803") {
				isManager = true;
			}
		});
	}
	if (selectionArray.length > 0 && !isManager) {
		awsui.MessageBox.confirm(提示, 确定要删除吗, function() {
			var flag = true;
			var selectList = "";
			$(selectionArray).each(function(index, dom) {
				if (dom.id != "d102c89d-55f3-4865-9d5c-c00b7f47b803") {
					selectList += " " + dom.id;
				}
			});
			if (selectList != '') {
				var arr = selectList.split(' ');
				arr.shift();
				// 去除第一个空格
				selectList = arr.join(' ');
			}
			awsui.ajax.request({
				url : './jd',
				method : 'POST',
				data : {
					sid : frmMain.sid.value,
					cmd : 'CONSOLE_M_ORG_ROLE_REMOVE',
					groupName : frmMain.groupName.value,
					role_id : selectList
				},
				success : function(r) {
					roleListGrid.awsGrid("refreshDataAndView");
					var id = "AWS_NODE_RG_ID_" + frmMain.md5GroupName.value;
					var node = parent.orgTree.getNodeById(id);
					var roleNode = parent.orgTree.getNodeById(node.pid);
					parent.loadOrgTreeNode(roleNode);
				}
			});

		});
	} else {
		$.simpleAlert(请选择要删除的记录, "info", 1000, {
			model : true
		});
	}

}

// 查看流程引用情况
function viewSystemRelated(role_id) {
	var url = encodeURI("./w?sid=" + document.getElementsByName("sid")[0].value + "&cmd=CONSOLE_M_ORG_ROLE_VIEWSYSTEMRELATED&role_id=" + role_id);
	$("#viewSystem").attr("src", url);
	$("#dialogWin").dialog();
}

function execMyCommand2(form, role_id, mycmd) {
	if (mycmd == 'CONSOLE_M_ORG_ROLE_OPEN') {
		var roleName = parent.OrgView.getTreePanel().getNodeById('AWS_NODE_OR_ID_' + role_id);
		var htmlSrc = "./w?sid=" + form.sid.value + "&cmd=" + mycmd + "&role_id=" + role_id;
		parent.createViewTab(role_id, roleName.text, "btnIconRole", htmlSrc, 'frame_' + role_id, false);
		return false;
	} else {
		awsui.ajax.request({
			url : './jd',
			method : 'POST',
			dataType : 'json',
			data : {
				sid : form.sid.value,
				cmd : mycmd,
				groupName : frmMain.groupName.value,
				role_id : role_id
			},
			success : function(r) {
				parent.OrgListZone.location = encodeURI("./w?sid=" + form.sid.value + "&cmd=CONSOLE_M_ORG_ROLE_LIST&groupName=" + frmMain.groupName.value);
				var id = "AWS_NODE_RG_ID_" + frmMain.md5GroupName.value;
				var node = parent.orgTree.getNodeById(id);
				parent.loadOrgTreeNode(node);

			}
		});
	}
}

//打开角色tab
function openRoleForm(form, role_id, role_name, mycmd) {
	var htmlSrc = "./w?sid=" + form.sid.value + "&cmd=" + mycmd + "&role_id=" + role_id;
	var setting = {
		item : {
			title : role_name,
			index : role_id
		},
		contextMenu : true,
		contextMenuTarget : "contextMenu1",
		close : true
	};
	if (!parent.orgTab.existsTab(role_id)) {
		$("<iframe index='" + role_id + "' frameborder='0' height='100%' width='100%' class='awsui-layout-iframe' src='" + htmlSrc + "'></iframe>").appendTo(parent.orgTab.tabContentPanel);
	}
	parent.orgTab.addTab(setting);
	return false;
}

// 返回上级列表
function listRoot(mycmd) {
	frmMain.cmd.value = mycmd;
	frmMain.target = "_self";
	frmMain.submit();
	return false;
}

function disableAll(frm) {
	for ( i = 0; i < frm.elements.length; i++) {
		if (frm.elements[i].type == 'button') {
			frm.elements[i].disabled = true;
		}
	}
	try {
		parent.topFrame.loadingProcessBar();
	} catch(e) {
		try {
			parent.opener.parent.topFrame.loadingProcessBar();
		} catch(e1) {
			try {
				parent.parent.parent.topFrame.loadingProcessBar();
			} catch(e2) {
			}
		}
	}
	try {
		parent.topFrame.resetProcessBar();
	} catch(e) {
		try {
			parent.opener.parent.topFrame.resetProcessBar();
		} catch(e1) {
			try {
				parent.parent.parent.topFrame.resetProcessBar();
			} catch(e2) {
				try {
					parent.parent.parent.parent.topFrame.resetProcessBar();
				} catch(e3) {

				}
			}
		}
	}

}
