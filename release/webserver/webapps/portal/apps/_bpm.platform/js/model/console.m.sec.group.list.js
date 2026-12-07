/**
 * 权限模型 author hzc
 *
 */
var $secListGrid;
$(document).ready(function() {
	// 新建
	$("#add").on("click", function() {
			btnAddHandle();
	});
	// 删除
	$("#delete").on("click", function() {
			btnDeleteHandle();
	});
	//初始化grid
	initGrid();
});

function initGrid() {
	var DWith = $(".awsui-toolbar").width();
	var obj = {
		width : "99.7%",
		draggable : false,
		sortable : false,
		numberCellWidth : 30,
		roundCorners : false,
		height : $(document).height() - $(".awsui-toolbar").height() - 11,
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
		hidden : !isManager,
		width: 30,
		render: function (ui) {
			var rowData = ui.rowData;
			if (rowData.id == "ff6a0ce9-1a01-4091-b8c2-7eb3547b0c31") {
				return "";
			} else {
				var isCheck = (rowData.selectedRow != null && rowData.selectedRow == true) ? true : false;
				return "<input type='checkbox' " + (isCheck ? "checked=checked" : "") + " />";
			}
		}
	}, {
		title : "权限组",
		width : DWith*0.2,
		dataType : "string",
		dataIndx : "group"
	}, {
		title : "说明",
		width : DWith*0.6,
		dataType : "string",
		dataIndx : "desc"
	}, {
		title : "操作",
		width : DWith*0.1,
		dataType : "string",
		dataIndx : "operation",
		align : "center"		
	}, {
		title : "id",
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
		sortDir : "up", // 排序规则
		filterIndx : "",
		filterValue : "",
		getUrl : function() {
			return {
				url : "./jd",
				data : "sid=" + document.getElementById("sid").value + "&cmd=CONSOLE_M_SEC_GROUP_JSON_DATA&" + "categoryName=" + encodeURI(frmMain.categoryName.value) + "&start=" + this.curPage + "&limit=" + this.rPP
			};
		},
		getData : function(r) {
			return {
				data : r.data,
				totalRecords : r.totalRecords,
				curPage : r.curPage
			};
		}
	};
	$secListGrid = $("#secListGrid").awsGrid(obj);

	$secListGrid.awsGrid({
		rowClick : function(event, ui) {//单击一行后触发
			clickGridSelectTree(event, ui);
		}
	});



	// 选中行的事件
	$secListGrid.on("awsgridrowselect", function(evt, ui) {
		var rowIndx = ui.rowIndx, data = ui.dataModel.data;
		data[rowIndx][1] = true;
		$secListGrid.awsGrid("refreshCell", {
			rowIndx : rowIndx,
			dataIndx : 1
		});
		var selectionArray = $secListGrid.awsGrid("getSelectedRow");
		if (selectionArray.length >= 1) {
			$("#delete").show();
		}
	});

	// 关闭选中行事件
	$secListGrid.on("awsgridrowunselect", function(evt, ui) {
		var rowIndx = ui.rowIndx, data = ui.dataModel.data;
		data[rowIndx][1] = false;
		var selectionArray = $secListGrid.awsGrid("getSelectedRow");
		if (selectionArray.length <= 1) {
			$("#delete").hide();
		}
		if (data[rowIndx]["id"] == 'ff6a0ce9-1a01-4091-b8c2-7eb3547b0c31') {
			$("#delete").show();
		}
		$secListGrid.awsGrid("refreshCell", {
			rowIndx : rowIndx,
			dataIndx : 1
		});
	});

	// 单击单元格事件
	$secListGrid.on("awsgridcellclick", function(evt, ui) {
		var rowIndx = ui.rowIndx, colIndx = ui.colIndx, column = ui.column, dataModel = ui.dataModel, data = dataModel.data;
		var check = ui.$td.find("input[type=checkbox]");
		if (column && column.dataIndx == 1) {
			if (data[rowIndx]["selectedRow"]) {
				$secListGrid.awsGrid("selection", {
					type : 'row',
					method : 'remove',
					rowIndx : rowIndx
				});
			} else {
				$secListGrid.awsGrid("selection", {
					type : 'row',
					method : 'add',
					rowIndx : rowIndx
				});
			}
			evt.stopPropagation();
			return false;
		}
	});
}

//选择grid行同步选择树节点
var oldTreeId = null;
function clickGridSelectTree(event, ui) {
	var rowIndx = ui.rowIndx;
	var id = "AWS_NODE_SG_ID_" + ui.dataModel.data[rowIndx].id;
	var parentTree = parent.getTrees();
	var newTreeObj = parentTree.getNodeDomById(id);
	//展开一个节点，参数为（节点DOM模型，是否级联展开父节点，是否包含选中样式，保持展开状态）。
	parentTree.expandNodes(newTreeObj, true, true);
	//使指定节点选中
	parent.setNodeSelect(id);

	oldTreeId = id;
}

// 新建权限组
function btnAddHandle() {
	if (!$("#add").hasClass("disable")) {
		$("#add").addClass("disable");
		document.frmMain.groupId.value = 0;
		$("#perminssionName").val("");
		$("#perminssionDesc").val("");
		$("#dialog-normal").dialog({
			title: "新建权限组",
			buttons: [{
				text: '确定',
				cls: "blue",
				handler: function () {
					add();
					$("#add").removeClass("disable");
				}
			}, {
				text: '取消',
				handler: function () {
					$.simpleAlert("close");
					$("#dialog-normal").dialog("close");
					$("#add").removeClass("disable");
				}
			}],
			onClose: function () {
				enableAll();
				$.simpleAlert("close");
			}
		});
	}
}

function validateName(ui) {
	var valid = /[\?]+/;
	return (valid.test(ui));
}

function add() {
	var perminssionName = $("#perminssionName").val();
	var perminssionDesc = $("#perminssionDesc").val();
	if (perminssionName.length == 0) {
		$.simpleAlert("[权限组名称]不允许为空", "info", 2000, {
			model : true
		});
		enableAll();
		return false;
	}
	if ($.trim(perminssionName) != perminssionName) {
		$.simpleAlert('[权限组名称]不允许两端包含空格', 'info', 2000, {
			model : true
		});
		enableAll();
		return false;
	}
	if (validateName(perminssionName)) {
		$.simpleAlert('[权限组名称]不允许包含字符?', 'info', 2000, {
			model: true
		});
		enableAll();
		return false;
	}
	awsui.ajax.request({
		type : "POST",
		url : "./jd",
		data : {
			sid : frmMain.sid.value,
			cmd : 'CONSOLE_M_SEC_GROUP_CREATE',
			groupName : perminssionName,
			perminssionDesc : perminssionDesc,
			categoryName : frmMain.categoryName.value
		},
		dataType : "json",
		success : function(r) {
			if (r.result == "ok") {
				var idVal = r.data.t;
				parent.SecurityListZone.location = encodeURI("./w?sid=" + frmMain.sid.value + "&cmd=CONSOLE_M_SEC_GROUP_LIST&categoryName=" + frmMain.categoryName.value);
				var parentTree = parent.getTrees();
				var currentNode = parentTree.getSelectedNode();
				if (currentNode.hasOwnProperty('open')) {
					parent.loadList(currentNode);
				} else {
					var parentNode = parentTree.getNodeById(currentNode.pid);
					parent.loadList(parentNode);
				}
			} 
		}
	});
}

// 删除权限组
function btnDeleteHandle() {
	var data = $secListGrid.awsGrid("getRows");
	var datas = [];
	if (data.length == 1) {
		if (data[0]["id"] == "ff6a0ce9-1a01-4091-b8c2-7eb3547b0c31") {
			$.simpleAlert("请选择要删除的记录", "info", 2000);
			return false;
		}
	}
	if (data.length < 1) {
		$.simpleAlert("请选择要删除的记录", "info", 2000);
		return false;
	} else {
		var options = {
			title : "提示",
			content : "确定要删除吗？</br>删除选中的权限组后，用户相关权限也将被删除",
			onConfirm : function() {
				//获取选中的数据
				for (var i = 0; i < data.length; i++) {
					if (data[i].id != "ff6a0ce9-1a01-4091-b8c2-7eb3547b0c31") {
						datas.push(data[i].id);
					}
				}
				datas = datas.join(" ");
				//删除权限
				awsui.ajax.request({
					type : "POST",
					url : "./jd",
					data : {
						sid : frmMain.sid.value,
						cmd : 'CONSOLE_M_SEC_GROUP_REMOVE',
						categoryName : document.frmMain.categoryName.value,
						groupId : datas
					},
					dataType : "json",
					success : function(r) {
						if (r.result == 'ok') {
							$.simpleAlert("删除成功", "ok", 2000, {
								model : true,
								callback : function() {// 关闭删除的tab
									for (var i = 0; i < datas.length; i++) {
										var index = "AWS_NODE_SG_ID_" + datas[i].trim();
										parent.getTabs().closeTab(index);
									}
									// 刷新列表 重新初始化树节点
									parent.SecurityListZone.location = encodeURI("./w?sid=" + document.frmMain.sid.value + "&cmd=CONSOLE_M_SEC_GROUP_LIST&categoryName=" + document.frmMain.categoryName.value);
									var parentTree = parent.getTrees();
									var currentNode = parentTree.getSelectedNode();
									if (currentNode.hasOwnProperty('open')) {
										parent.loadList(currentNode);
									} else {
										var parentNode = parentTree.getNodeById(currentNode.pid);
										parent.loadList(parentNode);
									}
								}
							});
						} else {
							// $.simpleAlert(r.msg, r.result, 2000);
						}
					}
				});
			},
			onCancel : function() {
				return 1;
			}
		};
		$.confirm(options);
	}
}

function openSecurity(form, groupId, mycmd, groupName) {
	var url = "./w?sid=" + form.sid.value + "&cmd=" + mycmd + "&groupId=" + groupId;
	var treeNode = {
		name : groupName,
		id : "AWS_NODE_SG_ID_" + groupId,
		url : url
	};
	parent.createViewTab(treeNode);
}

function selectChecked(form) {
	var x = "";
	for (var i = 0; i < form.elements.length; i++) {
		if ((true == form.elements[i].checked) && (form.elements[i].type == 'checkbox')) {
			x = (x + " " + form.elements[i].value);
		}
	}
	return x;

}

function trim(str) {// 删除左右两端的空格
	return str.replace(/(^\s*)|(\s*$)/g, "");
}

function refresh() {
	$("#secListGrid").awsGrid("refreshDataAndView");
	$.simpleAlert(数据已刷新, 'info', 1000, {
		model: true
	});
}