$(window).ready(function() {
	initRoleGroupGrid();
});
var roleGroupGrid;

function initRoleGroupGrid() {
	var DWith = $(document).width();
	var obj = {
		width : "99.7%",
		draggable : false,
		sortable : false,
		numberCellWidth : 30,
		roundCorners : false,
		height : $(document).height() - $(".awsui-toolbar").height() - 8,
		topVisible : false,
		bottomVisible : true,
		wrap : false, // 单元格内容超出后内容隐藏显示
		scrollModel : {
			horizontal : false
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
		width: 30,
		render: function (ui) {
			var rowData = ui.rowData;
			if (rowData.isManager) {
				var isCheck = (rowData.selectedRow != null && rowData.selectedRow == true) ? true : false;
				return "<input type='checkbox' " + (isCheck ? "checked=checked" : "") + " />";
			} else {
				return "";
			}
		}
	}, {
		title : 分类,
		width: DWith * 0.7,
		dataType : "string",
		dataIndx: "groupName",
		i18n: {
			sid: $("#sid").val(),
			appId: "_bpm.platform",
			keyColumn: "id", //对应该条数据的ID字段名称
			getValue: function (a) {
				return $(a.ele).find("a").html();
			},
			metadataType: $.awsui.i18nHelp.metadataType.META_TYPE_ROLE_GROUP_NAME
		}
	}, {
		title : 数量,
		width: 62,
		align : "center",
		dataType : "string",
		dataIndx : "totalSize"
	}, {
		title : 操作,
		width: 62,
		align : "center",
		dataType : "string",
		dataIndx : "operatecommand"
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
				data : 'sid=' + frmMain.sid.value + '&cmd=CONSOLE_M_ORG_ROLEGROUP_USER_JSON&start=' + this.curPage + "&limit=" + this.rPP
			};
		},
		getData : function(jsonArray) {
			return {
				data : jsonArray.data.data.data,
				totalRecords : jsonArray.data.data.totalRecords,
				curPage : jsonArray.data.data.curPage
			};
		}
	};
	roleGroupGrid = $("#center").awsGrid(obj);

	// 选中行的事件
	roleGroupGrid.on("awsgridrowselect", function(evt, ui) {
		var rowIndx = ui.rowIndx, data = ui.dataModel.data;
		data[rowIndx][1] = true;
		var id = data[rowIndx].treeId;
		var itemId = parent.orgTree.config.treeObj.find("[tbindex='" + id + "']");
		parent.orgTree.config.treeObj.find(".tree-items.current").removeClass("current");
		parent.$("a[tbindex$=" + id + "]").addClass("current");
		roleGroupGrid.awsGrid("refreshCell", {
			rowIndx : rowIndx,
			dataIndx : 1
		});
		var selectionArray = roleGroupGrid.awsGrid("getSelectedRow");
		if (selectionArray.length >= 2) {
			var allManager = true;
			for (var i = 0; i < selectionArray.length; i++) {
				if (!selectionArray[i].isManager) {
					allManager = false;
				}
			}
			if (allManager) {
				$("#batchAC").show();
			} else {
				$("#batchAC").hide();
			}
		}
	});

	// 关闭选中行事件
	roleGroupGrid.on("awsgridrowunselect", function(evt, ui) {
		var rowIndx = ui.rowIndx, data = ui.dataModel.data;
		data[rowIndx][1] = false;
		roleGroupGrid.awsGrid("refreshCell", {
			rowIndx : rowIndx,
			dataIndx : 1
		});
		var selectionArray = roleGroupGrid.awsGrid("getSelectedRow");
		if (selectionArray.length <= 2) {
			$("#batchAC").hide();
		} else {
			var rowIndx = ui.rowIndx;
			var currentData = ui.data[rowIndx];
			var allManager = true;
			for (var i = 0; i < selectionArray.length; i++) {
				if (selectionArray[i].id != currentData.ID) {
					if (!selectionArray[i].isManager) {
						allManager = false;
					}
				}
			}
			if (allManager) {
				$("#batchAC").show();
			} else {
				$("#batchAC").hide();
			}
		}
	});

	// 单击单元格事件
	roleGroupGrid.on("awsgridcellclick", function(evt, ui) {
		var rowIndx = ui.rowIndx, colIndx = ui.colIndx, column = ui.column, dataModel = ui.dataModel, data = dataModel.data;
		var check = ui.$td.find("input[type=checkbox]");
		if (column && column.dataIndx == 1) {
			if (data[rowIndx]["selectedRow"]) {
				roleGroupGrid.awsGrid("selection", {
					type : 'row',
					method : 'remove',
					rowIndx : rowIndx
				});
			} else {
				roleGroupGrid.awsGrid("selection", {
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
/* 按钮事件结束 */
/**
 * modify by zhangmeng
 */
function refresh() {
	roleGroupGrid.awsGrid("refreshDataAndView");
	$.simpleAlert(数据已刷新, 'info', 2000, {
		model : true
	});
}

// 显示下级列表
function listDetial(groupName, mycmd) {
	frmMain.cmd.value = mycmd;
	frmMain.groupName.value = groupName;
	;
	frmMain.target = "_self";
	frmMain.submit();
	return false;
}

// 修改分类
var group;
function modifyRolgGroup(groupName) {
	group = groupName;
	$("#new_modify").dialog();
}

// 设置权限
function openAc(resourceId, resourceType) {
	$("#actype").val("");
	FrmDialog.open({
		title: 二级管理员,
		width: getWidthOfContentWin(),
		height: getHeightOfContentWin(),
		url : "./w",
		id : "openAC",
		data : {
			sid : $("input[name=sid]").val(),
			cmd : "CLIENT_COMMON_AC_ACTION_OPEN",
			resourceId : resourceId,
			resourceType : resourceType
		},
		buttons : [{
			text : 添加,
			cls : "blue",
			handler : function() {
				FrmDialog.win().saveAC();
			}
		}, {
			text : 关闭,
			handler : function() {
				FrmDialog.close();
			}
		}]
	});
}

function Cancle() {
	$('#new_modify').dialog("close");
}

function selfCheckSymbols(ui) {
	var valid = /[\？\?]+/;
	return (valid.test(ui));
}
//修改角色分类名
function Ok() {
	var gName = $("#group").val();
	if (gName.length > 24) {
		$.simpleAlert(新分类名称长度不能超过个字节, 'info', 1000, {
			model : true
		});
		return false;
	}
	if (gName == "" || gName == null) {
		$.simpleAlert(新分类名称不允许为空, 'info', 1000, {
			model : true
		});
		return false;
	} else if (selfCheckSymbols(gName)) {
		$.simpleAlert("新分类名称不允许包含符号?", 'info', 1000, {
			model: true
		});
		return false;
	} else {
		frmMain.newGroupName.value = gName;
		awsui.ajax.request({
			url : './jd',
			method : 'POST',
			data : {
				sid : frmMain.sid.value,
				cmd : "CONSOLE_M_ORG_ROLE_GROUP_MODIFY",
				newGroupName : gName,
				groupName : group
			},
			success : function(r) {
				var parentTree = parent.orgTree;
				var rid = "AWS_NODE_RT_ID_Role";
				var node = parentTree.getNodeById(rid);
				parent.loadOrgTreeNode(node);
				window.location = encodeURI("./w?sid=" + frmMain.sid.value + "&cmd=CONSOLE_M_ORG_ROLE_GROUP_LIST");
			}
		});
	}
}

function mergeCatagroyCancel() {
	$("#mergeCatagroy").dialog("close");
}

//保存合并角色
function mergeCatagroyOk() {
	var selectList;
	var selectionArray = roleGroupGrid.awsGrid("getSelectedRow");
	var selectList = '_AWSSHEETMODIFYCOUNT{' + selectionArray.length + '}AWSSHEETMODIFYCOUNT_ ';
	$(selectionArray).each(function(index, dom) {
		selectList = selectList + '_AWSSHEETMODIFYRECORD' + index + '{'+dom.id+'}AWSSHEETMODIFYRECORD' + index + '_ ';
	});
	if (orgCheckSymbols($("#newgroup").val(), false)) {
		$.simpleAlert(新分类名称不允许包含特殊符号 + "<br/>" + 不能包含 + "?|'\"。、，+*/%^=\\!&:;~`#<>$", "info", 2000, {
			model : true
		});
		return false;
	}
	if ($("#newgroup").val().trim() == "") {
		$.simpleAlert(新分类名称不允许为空, 'info', 1000, {
			model : true
		});
		return false;
	}
	awsui.ajax.request({
		url : './jd',
		method : 'POST',
		data : {
			sid : frmMain.sid.value,
			cmd : "CONSOLE_M_ORG_ROLE_GROUP_MERGE",
			newGroupName : $("#newgroup").val(),
			groupName : selectList
		},
		success : function(r) {
			var parentTree = parent.orgTree;
			var rid = "AWS_NODE_RT_ID_Role";
			var node = parentTree.getNodeById(rid);
			parent.loadOrgTreeNode(node);
			window.location = encodeURI("./w?sid=" + frmMain.sid.value + "&cmd=CONSOLE_M_ORG_ROLE_GROUP_LIST");
		}
	});
}

//弹出合并角色的dialog
function mergeCatagroy() {
	var selectList = "";
	var selectionArray = roleGroupGrid.awsGrid("getSelectedRow");
	if (selectionArray.length > 0) {
		if (selectionArray.length<2) {
			$.simpleAlert(至少选定个要合并的分类名, 'info', 1000, {
				model : true
			});
			return false;
		} else {
			$("#mergeCatagroy").dialog();
		}
	} else {
		$.simpleAlert(请选择要合并的分类, 'info', 1000, {
			model : true
		});
		return false;
	}

}

