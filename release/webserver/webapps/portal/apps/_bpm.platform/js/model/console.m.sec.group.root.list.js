/**
 * 权限模型 author hzc
 *
 */
var $secGroupGrid;
$(document).ready(function() {
	// 合并分类
	$("#toolbar .awsui-toolbar").hide();
	$("#toolbar div").eq(1).css("padding","5px 0px 0px");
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
		height : $(document).height() - $(".awsui-toolbar").height() - 14,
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
			if (rowData.val == "系统") {
				return "";
			} else if (!rowData.isManager) {
				return "";
			} else {
				var isCheck = (rowData.selectedRow != null && rowData.selectedRow == true) ? true : false;
				return "<input type='checkbox' " + (isCheck ? "checked=checked" : "") + " />";
			}
		}
	}, {
		title : "分类",
		width : DWith * 0.6,
		dataType : "string",
		dataIndx : "secCategory"
	}, {
		title : "数量",
		width : DWith * 0.1,
		dataType : "string",
		dataIndx : "secNum",
		align : "center"		
	}, {
		title : "操作",
		width : DWith * 0.1,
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
				data : 'sid=' + document.getElementById("sid").value + '&cmd=CONSOLE_M_SEC_GROUP_JSON_DATA&categoryName=&start=' + this.curPage + "&limit=" + this.rPP
			};
		},
		getData : function(r) {
			if (r.data.length > 0) {
				$("#toolbar .awsui-toolbar").show();
				$("#toolbar div").eq(1).css("padding", "41px 0px 0px");
				$("#merge").addClass("disable");
				// 新建
				$("#add").off("click").on("click", function () {
					btnAddHandle();
				});
				// 删除
				$("#delete").off("click").on("click", function () {
					btnDeleteHandle();
				});
			}
			if(r.data.length>2) {
				$("#merge").removeClass("disable");
				$("#merge").off("click").on("click", function () {
					if ($("#merge").hasClass("disable")) {
						return;
					}
					btnMergeHandle();
				});
			}
			return {
				data : r.data,
				totalRecords : r.totalRecords,
				curPage : r.curPage
			};
		}
	};
	$secGroupGrid = $("#secGroupGrid").awsGrid(obj);

	$secGroupGrid.awsGrid({
		rowClick : function(event, ui) {//单击一行后触发
			clickGridSelectTree(event, ui);
		}
	});


	// 选中行的事件
	$secGroupGrid.on("awsgridrowselect", function(evt, ui) {
		var rowIndx = ui.rowIndx, data = ui.dataModel.data;
		data[rowIndx][1] = true;
		$secGroupGrid.awsGrid("refreshCell", {
			rowIndx : rowIndx,
			dataIndx : 1
		});
		var selectionArray = $secGroupGrid.awsGrid("getSelectedRow");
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
		if (selectionArray.length >= 1) {
			$("#delete").show();
		}
	});
	// 关闭选中行事件
	$secGroupGrid.on("awsgridrowunselect", function(evt, ui) {
		var rowIndx = ui.rowIndx, data = ui.dataModel.data;
		data[rowIndx][1] = false;
		if (data[rowIndx]["val"] == '系统') {
			$("#delete").show();
		}
		$secGroupGrid.awsGrid("refreshCell", {
			rowIndx : rowIndx,
			dataIndx : 1
		});
		var selectionArray = $secGroupGrid.awsGrid("getSelectedRow");
		if (selectionArray.length <= 2) {
			$("#batchAC").hide();
		} else {
			var rowIndx = ui.rowIndx;
			var currentData = ui.data[rowIndx];
			var allManager = true;
			for (var i = 0; i < selectionArray.length; i++) {
				if (selectionArray[i].ID != currentData.ID) {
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
		if (selectionArray.length <= 1) {
			$("#delete").hide();
		}
	});

	// 单击单元格事件
	$secGroupGrid.on("awsgridcellclick", function(evt, ui) {
		var rowIndx = ui.rowIndx, colIndx = ui.colIndx, column = ui.column, dataModel = ui.dataModel, data = dataModel.data;
		var check = ui.$td.find("input[type=checkbox]");
		if (column && column.dataIndx == 1) {
			if (data[rowIndx]["selectedRow"]) {
				$secGroupGrid.awsGrid("selection", {
					type : 'row',
					method : 'remove',
					rowIndx : rowIndx
				});
			} else {
				$secGroupGrid.awsGrid("selection", {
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
	var id = "AWS_NODE_SC_ID_" + ui.dataModel.data[rowIndx].val;
	var parentTree = parent.getTrees();
	var newTreeObj = parentTree.getNodeDomById(id);
	//展开一个节点，参数为（节点DOM模型，是否级联展开父节点，是否包含选中样式，保持展开状态）。
	parentTree.expandNodes(newTreeObj, true, true);

	//使指定节点选中
	parent.setNodeSelect(id);

	oldTreeId = id;
}

// 合并分类
function btnMergeHandle() {
	//获取选中的行数据
	var selectionArray = $secGroupGrid.awsGrid("getRows");
	var datas = [];
	if (selectionArray.length < 2) {
		$.simpleAlert("请至少选定2个要合并的分类名", "info", 2000);
		return false;
	}
	var selectList = '_AWSSHEETMODIFYCOUNT{' + selectionArray.length + '}AWSSHEETMODIFYCOUNT_ ';
	$(selectionArray).each(function(index, dom) {
		if (dom.val != '系统') {
			selectList = selectList + '_AWSSHEETMODIFYRECORD' + index + '{' + dom.val + '}AWSSHEETMODIFYRECORD' + index + '_ ';
		}
	});

	var options = {
		title : "合并",
		content : "<div style='height:40px;' class='dlg-content  awsui-ux'><table><tr><td class='awsui-ux-title'>新分类名称</td><td class='required'><input id='mergeText' class='txt' type='text'/></td></tr></table></div>",
		onConfirm : function() {
			var text = $("#mergeText").val().trim();
			if (text.length < 1) {
				$.simpleAlert('[新分类名称]不允许为空', 'info', 1000, {
					model : true
				});
				return false;
			}
			if (orgCheckSymbols(text, false)) {
				$.simpleAlert("[分类名称]不允许包含特殊符号<br/>不能包含|?'\"。、，+*/%^=\\!&:;~`#<>$", "info", 2000, {
					model : true
				});
				return false;
			}
			if ($.trim(text) != text) {
				$.simpleAlert('[新分类名称]不允许两端包含空格', 'info', 2000, {
					model : true
				});
				return false;
			}
			if (text != null) {
				awsui.ajax.request({
					type : "POST",
					url : "./jd",
					data : {
						sid : document.frmMain.sid.value,
						cmd : 'CONSOLE_M_SEC_GROUP_CATEGORY_MERGE',
						categoryName : selectList,
						newCategoryName : text
					},
					dataType : "json",
					alert:false,
					success : function(r) {
						if (r.result == "ok") {
							// 重新加载权限组树节点
							$.simpleAlert("合并成功", "ok", 2000, {
								model : true,
								callback : function() {
									parent.SecurityListZone.location = encodeURI("./w?sid=" + document.frmMain.sid.value + "&cmd=CONSOLE_M_SEC_GROUP_LIST");
									parent.$("#SecurityTree").html("");
									parent.initTrees();
								}
							});
						} else {
							$.simpleAlert(r.msg, r.result, 2000);
						}
					}
				});
			}
		}
	};
	$.confirm(options);
}

function listDetial(form, categoryName, mycmd) {
	form.cmd.value = mycmd;
	form.categoryName.value = categoryName;
	;
	form.target = "_self";
	form.submit();
	return false;
}

// 设置权限
function openAc(resourceId, resourceType) {
	$("#actype").val("");
	FrmDialog.open({
		title : "二级管理员",
		width : getWidthOfContentWin(),
		height : getHeightOfContentWin(),
		url : "./w",
		data : {
			sid : $("input[name=sid]").val(),
			cmd : "CLIENT_COMMON_AC_ACTION_OPEN",
			resourceId : resourceId,
			resourceType : resourceType
		},
		id : 'openAC',
		buttons : [{
			text : '添加',
			cls : "blue",
			handler : function() {
				FrmDialog.win().saveAC();
			}
		}, {
			text : '关闭',
			handler : function() {
				FrmDialog.close();
			}
		}]
	});
}

// 修改分类
function modifySecurityCategory(category) {
	$("#newcat_dialog").dialog({
		title : '修改',
		buttons : [{
			text : '确定',
			cls : "blue",
			handler : function() {
				modifyCategory(category);
			}
		}, {
			text : '取消',
			handler : function() {
				$("#newcat_dialog").dialog("close");
			}
		}]
	});
}

function modifyCategory(category) {
	var text = $("#newSecName").val().trim();
	if (text.length < 1) {
		$.simpleAlert('[新分类名称]不允许为空', 'info', 2000, {
			model : true
		});
		return false;
	}
	if ($.trim(text) != text) {
		$.simpleAlert('[新分类名称]不允许两端包含空格', 'info', 2000, {
			model : true
		});
		return false;
	}
	if (orgCheckSymbols(text, false)) {
		$.simpleAlert("[新分类名称]不允许包含特殊符号<br/>不能包含|?'\"。、，+*/%^=\\!&:;~`#<>$", "info", 2000, {
			model : true
		});
		return false;
	}
	awsui.ajax.request({
		type : "POST",
		url : "./jd",
		data : {
			sid : document.frmMain.sid.value,
			cmd : 'CONSOLE_M_SEC_GROUP_CATEGORY_MODIFY',
			categoryName : category,
			newCategoryName : text
		},
		dataType : "json",
		alert:false,
		success : function(r) {
			if (r.result == 'ok') {
				$.simpleAlert("修改成功", "ok", 2000, {
					callback : function() {// 重新加载角色树节点
						parent.SecurityListZone.location = encodeURI("./w?sid=" + document.frmMain.sid.value + "&cmd=CONSOLE_M_SEC_GROUP_LIST");
						parent.$("#SecurityTree").html("");
						parent.initTrees();
					}
				});
				$("#newcat_dialog").dialog("close");
			} else {
				$.simpleAlert(r.msg, r.result, 2000);
			}
		}
	});
}

function btnDeleteHandle() {
	var data = $secGroupGrid.awsGrid("getRows");
	var datas = [];
	if (data.length == 1) {
		if (data[0]["val"] == "系统") {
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
			content : "确定要删除吗？</br>删除选中的权限组分类后，所属权限组也将被删除",
			onConfirm : function() {
				//获取选中的数据
				for (var i = 0; i < data.length; i++) {
					if (data[i]["val"] != "系统") {
						datas.push(data[i].val);
					}
				}
				datas = datas.join(" ");
				//删除权限
				awsui.ajax.request({
					type : "POST",
					url : "./jd",
					alert : false,
					data : {
						sid : frmMain.sid.value,
						cmd : 'CONSOLE_M_SEC_GROUP_CATEGORY_REMOVE',
						categoryNames : datas
					},
					dataType : "json",
					success : function(r) {
						if (r.result == 'ok') {
							$.simpleAlert("删除成功", "ok", 2000, {
								model : true,
								callback : function() {
									// 刷新列表 重新初始化树节点
									parent.SecurityListZone.location.reload();
									parent.$("#SecurityTree").html("");
									parent.initTrees();
								}
							});
						} else {
							$.simpleAlert(r.msg, r.result, 2000);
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

function btnAddHandle() {
	$("#cat").val("");
	//设置分类名称为空值
	//新建权限组分类dialog
	$("#cat_dialog").dialog({
		title: '新建权限组分类',
		buttons: [{
			text: '确定',
			cls: "blue",
			handler: function () {
				disableAll();
				var f = addCategory();
				if (f) {
					$("#cat_dialog").dialog("close");
				} else {
					enableAll();
				}
			}
		}, {
			text: '取消',
			handler: function () {
				$("#cat_dialog").dialog("close");
			}
		}]
	});
}

function getCreateSecDialog(catVal) {
	//设置权限组分类值及不可编辑
	$("#catName").val(catVal).attr("disabled", "disabled");
	$("#per_dialog").dialog({
		title : '新建权限组',
		buttons : [{
			text : '确定',
			cls : "blue",
			handler : function() {
				disableAll();
				saveCatAndSec(catVal);
			}
		}, {
			text : '取消',
			handler : function() {
				$("#catName").val("");
				$("#perminssionName").val("");
				$("#perminssionDesc").val("");
				$("#per_dialog").dialog("close");
			}
		}],
		onClose:function(){
			enableAll();
			$("#catName").val("");
			$("#perminssionName").val("");
			$("#perminssionDesc").val("");
		}
	});

}

function selfCheckSymbols(ui) {
	var valid = /[\？\?]+/;
	return (valid.test(ui));
}

//保存权限组分类及权限组
function saveCatAndSec(catVal) {
	var perminssionName = $("#perminssionName").val();
	var perminssionDesc = $("#perminssionDesc").val();
	if ($.trim(perminssionName) != perminssionName) {
		$.simpleAlert('[权限组名称]不允许两端包含空格', 'info', 2000, {
			model : true
		});
		enableAll();
		return false;
	}
	if (perminssionName.trim() == "" || perminssionName == null) {
		$.simpleAlert("[权限组名称]不允许为空");
		enableAll();
		return false;
	}
	if (selfCheckSymbols(perminssionName.trim())) {
		$.simpleAlert("[权限组名称]不允许包含字符?");
		enableAll();
		return false;
	}
	if ($("#perminssionDesc").val().length > 0 && !validateLengthAndSpace('说明', $("#perminssionDesc").val(), 200, true, false)) {
		enableAll();
		return false;
	}
	awsui.ajax.request({
		type : "POST",
		url : "./jd",
		data : {
			sid : document.frmMain.sid.value,
			cmd : 'CONSOLE_M_SEC_GROUP_CATEGORY_CREATE',
			categoryName : catVal,
			perminssionName : perminssionName,
			perminssionDesc : perminssionDesc
		},
		dataType : "json",
		success : function(r) {
			if (awsui.ajax.ok(r)) {
				parent.SecurityListZone.location = encodeURI("./w?sid=" + document.frmMain.sid.value + "&cmd=CONSOLE_M_SEC_GROUP_LIST");
				parent.$("#SecurityTree").html("");
				parent.initTrees();

			} else {
				enableAll();
			}
		}
	});
}

function addCategory() {
	var val = $("#cat").val();
	if (val.trim() == "") {
		$.simpleAlert("[分类名称]不允许为空", "info", 2000, {
			model : true
		});
		return false;
	}
	if ($.trim(val) != val) {
		$.simpleAlert('[分类名称]不允许两端包含空格', 'info', 2000, {
			model : true
		});
		return false;
	}
	if (orgCheckSymbols(val, false)) {
		$.simpleAlert("[分类名称]不允许包含特殊符号<br/>不能包含|?'\"。、，+*/%^=\\!&:;~`#<>$", "info", 2000, {
			model : true
		});
		return false;
	}
	getCreateSecDialog(val);
	return true;

	function btnDeleteHandle() {
		var data = $secGroupGrid.awsGrid("getRows");
		var datas = [];
		if (data.length < 1) {
			$.simpleAlert("请选择要删除的记录", "info", 2000);
			return false;
		} else {
			var options = {
				title : "提示",
				content : "确定要删除吗？</br>删除选中的权限组分类后，所属权限组也将被删除",
				onConfirm : function() {
					//获取选中的数据
					for (var i = 0; i < data.length; i++) {
						datas.push(data[i].val);
					}
					datas = datas.join(" ");
					//删除权限
					awsui.ajax.request({
						type : "POST",
						url : "./jd",
						data : {
							sid : frmMain.sid.value,
							cmd : 'CONSOLE_M_SEC_GROUP_CATEGORY_REMOVE',
							categoryNames : datas
						},
						dataType : "json",
						alert : false,
						success : function(r) {
							if (r.result == 'ok') {
								$.simpleAlert("删除成功", "ok", 2000, {
									model : true,
									callback : function() {
										// 刷新列表 重新初始化树节点
										parent.SecurityListZone.location.reload();
										parent.$("#SecurityTree").html("");
										parent.initTrees();
									}
								});
							} else {
								$.simpleAlert(r.msg, r.result, 2000);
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

function refresh() {
	$("#secGroupGrid").awsGrid("refreshDataAndView");
	$.simpleAlert(数据已刷新, 'info', 1000, {
		model: true
	});
}