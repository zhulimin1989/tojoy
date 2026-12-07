/**
 * add by zhangmeng 2014-03-02
 */
$(window).ready(function () {
	$("#add").addClass("disable");
	$("#remove").addClass("disable");
	initCompanyGrid();
	$("#searchKey").buttonedit({
		iconCls: "forms-icon search",
		onLiveSearch: function () {
			initCompanyGrid();
		}
	});
});

function execMyCommand(form, mycmd) {
	form.cmd.value = mycmd;
	if (mycmd == 'CONSOLE_M_ORG_COMPANY_REMOVE') {
		var selectList = selectChecked(form);
		if (selectList == '') {
			$.simpleAlert(请选择要删除的记录, "info", 1000, {
				model: true
			});
			return false;
		} else {
			awsui.MessageBox.confirm(提示, 确定要删除吗, function () {
				form.companyId.value = selectList;
				form.target = "_self";
				disableAll(form);
				form.submit();
				return false;
			});
		}
		form.companyId.value = selectList;
	} else if (mycmd == 'CONSOLE_M_ORG_COMPANY_OPEN') {
		form.companyId.value = "";
	}
	form.target = "_self";
	disableAll(form);
	form.submit();
	return false;
}

function openCompany(form, departmentId, companyId, parentId) {
	var htmlSrc = "./w?sid=" + form.sid.value + "&cmd=CONSOLE_M_ORG_DEPT_LIST&companyId=" + companyId + "&parentId=0";
	parent.OrgListZone.location = htmlSrc;
}
function contentWinHeight() {
	var w = $(window).height() * 0.7;
	return w > 480 ? w : 480;
}
// 新建
function addCompany() {
	if ($("#add").hasClass("disable")) {
		return;
	}
	FrmDialog.open({
		title: 新建组织单元,
		width: 700,
		height: contentWinHeight(),
		url: "./w",
		id: "addCompany",
		data: {
			sid: $("#sid").val(),
			cmd: 'CONSOLE_M_ORG_COMPANY_OPEN',
			companyId: ''
		},
		buttons: [{
			text: 确定,
			cls: "blue",
			handler: function () {
				disableAll();
				$("#id-awsui-win-frm-2013-frmaddCompany")[0].contentWindow.$("#AWS_ORG_FORM")[0].contentWindow.saveCompany();
			}
		}, {
			text: 关闭,
			handler: function () {
				enableAll();
				FrmDialog.close();
			}
		}]
	});
}

// 删除
function delCompany() {
	removeCompany(frmMain, 'CONSOLE_M_ORG_COMPANY_REMOVE');
}

function trim(str) {// 删除左右两端的空格
	return str.replace(/(^\s*)|(\s*$)/g, "");
}

function removeCompany(form, mycmd) {
	if ($("#remove").hasClass("disable")) {
		return;
	}
	var selectionArray = companyGrid.awsGrid("getSelectedRow");
	if (selectionArray.length == 1) {
		if (selectionArray[0]["id"] == "8911e732-b42a-4556-853f-ad32761bcbee") {
			$.simpleAlert(请选择要删除的记录, "info", 1000, {
				model: true
			});
			return false;
		}
	}
	if (selectionArray.length > 0) {
		awsui.MessageBox.confirm(提示, 确定要删除吗, function () {
			var flag = true;
			var selectList = "";
			$(selectionArray).each(function (index, dom) {
				if (parseInt(dom.number) > 0) {
					$.simpleAlert(单位 + "[" + dom.name + "]" + 已存在部门不允许删除, "info", 2000, {
						model: true
					});
					flag = false;
					return;
				}
				if (dom.id != "8911e732-b42a-4556-853f-ad32761bcbee") {
					selectList += " " + dom.id;
				}
			});
			if (selectList != '') {
				var arr = selectList.split(' ');
				arr.shift();
				// 去除第一个空格
				selectList = arr.join(' ');
			}
			if (flag) {
				awsui.ajax.request({
					type: "POST",
					url: "./jd",
					dataType: "json",
					data: {
						sid: $("#sid").val(),
						cmd: mycmd,
						companyId: selectList
					},
					ok: function (ro) {
						setTimeout(function () {
							window.location = "./w?sid=" + document.getElementById("sid").value + "&cmd=CONSOLE_M_ORG_COMPANY_LIST";
						}, 1000);
						var id = "AWS_NODE_RT_ID_Org";
						var node = parent.orgTree.getNodeById(id);
						parent.loadOrgTreeNode(node);
					},
					err: function (r) {
						setTimeout(function () {
							window.location = "./w?sid=" + document.getElementById("sid").value + "&cmd=CONSOLE_M_ORG_COMPANY_LIST";
						}, 500);
						var id = "AWS_NODE_RT_ID_Org";
						var node = parent.orgTree.getNodeById(id);
						parent.loadOrgTreeNode(node);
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

function execMyCommand2(form, companyId, mycmd, name) {
	if (mycmd == "CONSOLE_M_ORG_COMPANY_OPEN") {
		var url = encodeURI("./w?sid=" + document.getElementById("sid").value + "&cmd=" + mycmd + "&companyId=" + companyId);
		var setting = {
			item: {
				title: name,
				index: companyId
			},
			contextMenu: true,
			contextMenuTarget: "contextMenu1",
			close: true
		};
		if (!parent.orgTab.existsTab(companyId)) {
			$("<iframe index='" + companyId + "' frameborder='0' height='100%' width='100%' class='awsui-layout-iframe' src='" + url + "'></iframe>").appendTo(parent.orgTab.tabContentPanel);
		}
		parent.orgTab.addTab(setting);
	} else {
		awsui.ajax.request({
			url: './jd',
			method: 'POST',
			dataType: 'json',
			data: {
				sid: form.sid.value,
				cmd: mycmd,
				companyId: companyId
			},
			success: function (r) {
				$.simpleAlert(r.msg, r.result, 2000, {
					model: true,
					callback: function () {
						try {
							var node = parent.orgTree.getNodeById("AWS_NODE_RT_ID_Org");
							parent.loadOrgTreeNode(node);
						} catch (e) {
						}
						window.location = "./w?sid=" + document.getElementById("sid").value + "&cmd=CONSOLE_M_ORG_COMPANY_LIST";
					}
				});
			}
		});
	}
	return false;
}

function changeBox(form, boxType) {
	form.cmd.value = "CONSOLE_M_ORG_COMPANY_LIST";
	form.boxType.value = boxType;
	form.target = "_self";
	form.submit();
	disableAll(form);
	return false;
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
function gotoUnitDV(url) {
	var newWin = getNewTarget();
	window.open(url, newWin, 'width=750,height=380,location=no,menubar=no,toolbar=no,status=no,directories=no,scrollbars=yes,resizable=yes');
	return false;
}

function selectChecked(form) {
	var x = "";
	for (var i = 0; i < form.elements.length; i++) {
		if ((true == form.elements[i].checked) && (form.elements[i].type == 'checkbox'))
			x = x + " " + form.elements[i].value;
	}
	return x;
}

var companyGrid;

function initCompanyGrid() {
	var DWith = $(".awsui-toolbar").width();
	var uuidW = (DWith - 60) * 0.4;
	if (uuidW > 340) {
		uuidW = 340;
	}
	var obj = {
		width: "99.7%",
		draggable: false,
		sortable: false,
		numberCellWidth: 30,
		roundCorners: false,
		height: $(document).height() - $(".awsui-toolbar").height() - 14,
		topVisible: false,
		bottomVisible: true,
		editable: true,
		wrap: false, // 单元格内容超出后内容隐藏显示
		scrollModel: {
			horizontal: false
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
		editable: false,
		sortable: false,
		width: 30,
		render: function (ui) {
			var rowData = ui.rowData;
			if (rowData.id == "8911e732-b42a-4556-853f-ad32761bcbee") {
				return "";
			} else if (!rowData.isManager) {
				return "";
			} else {
				var isCheck = (rowData.selectedRow != null && rowData.selectedRow == true) ? true : false;
				return "<input type='checkbox' " + (isCheck ? "checked=checked" : "") + " />";
			}
		}
	}, {
		title: 代码,
		width: (DWith - 60) * 0.11,
		editable: false,
		dataType: "string",
		dataIndx: "companyNo"
	}, {
		title: 名称,
		width: (DWith - 60) * 0.34,
		editable: false,
		dataType: "string",
		dataIndx: "name",
		i18n: {
			sid: $("#sid").val(),
			appId: "_bpm.platform",
			keyColumn: "id", //对应该条数据的ID字段名称
			metadataType: $.awsui.i18nHelp.metadataType.META_TYPE_COMPANY_NAME,
			getValue: function (ele, obj) {
				var rowData = obj.rowData;
				return rowData.originname;
			}
		}
	}, {
		title: 操作,
		width: (DWith - 60) * 0.08,
		editable: false,
		align: "center",
		dataType: "string",
		dataIndx: "operatecommand"
	}, {
		title: 排序,
		width: (DWith - 60) * 0.08,
		editable: false,
		dataType: "string",
		align: "center",
		dataIndx: "orderby"
	}, {
		title: 唯一标识,
		width: (DWith - 60) * 0.4,
		dataType: "string",
		align: "center",
		dataIndx: "uuid",
		editable: true,
		editor: function (ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			var idval = data[rowIndx].id;
			$("<input type='text' class='monospaced' sytle='text-align:center;'  readonly=true value='" + idval + "'/>").appendTo($cell);
			$(document).off("selectstart").on("selectstart", "input", function () {
				return true;
			});
		}
	}, {
		hidden: true,
		dataType: "string",
		dataIndx: "id",
	}, {
		hidden: true,
		dataType: "string",
		dataIndx: "number"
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
			return {
				url: "./jd",
				data: 'sid=' + document.getElementById("sid").value + '&cmd=CONSOLE_M_ORG_COMPANY_DATA_JSON&searchKey=' + encodeURIComponent($("#searchKey").val()) + '&start=' + this.curPage + "&limit=" + this.rPP
			};
		},
		getData: function (jsonArray) {
			if (jsonArray.data.data.data.length > 0) {
				$("#add").removeClass("disable");
				$("#remove").removeClass("disable");
			}
			return {
				data: jsonArray.data.data.data,
				totalRecords: jsonArray.data.data.totalRecords,
				curPage: jsonArray.data.data.curPage
			};
		}
	};
	companyGrid = $("#center").awsGrid(obj);
	// 选中行的事件
	companyGrid.on("awsgridrowselect", function (evt, ui) {
		var rowIndx = ui.rowIndxPage, data = ui.dataModel.data;
		data[rowIndx][1] = true;
		var id = data[rowIndx].id;
		// var itemId = parent.orgTree.config.treeObj.find("[tbindex='" + id + "']");
		try {
			parent.orgTree.config.treeObj.find(".tree-items.current").removeClass("current");
		} catch (e) {
		}
		parent.$("a[tbindex$=" + id + "]").addClass("current");
		companyGrid.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: 1
		});
		var selectionArray = companyGrid.awsGrid("getSelectedRow");
		if (selectionArray.length >= 2) {
			var allManager = true;
			for (var i = 0; i < selectionArray.length; i++) {
				if (!selectionArray[i].isManager) {
					allManager = false;
				}
			}
			if (allManager) {
				$("#batchsetac").show();
			} else {
				$("#batchsetac").hide();
			}
		}
		if (selectionArray.length >= 1) {
			$("#remove").show();
		}
		
	});
	// 关闭选中行事件
	companyGrid.on("awsgridrowunselect", function (evt, ui) {
		var rowIndx = ui.rowIndxPage, data = ui.dataModel.data;
		data[rowIndx][1] = false;
		companyGrid.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: 1
		});
		var selectionArray = companyGrid.awsGrid("getSelectedRow");
		if (selectionArray.length <= 2) {
			$("#batchsetac").hide();
		} else {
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
				$("#batchGradeSecurity").show();
			} else {
				$("#batchGradeSecurity").hide();
			}
		}
		
		if (selectionArray.length <= 1) {
			$("#remove").hide();
		}
	});
	// 单击单元格事件
	companyGrid.on("awsgridcellclick", function (evt, ui) {
		var rowIndx = ui.rowIndx, colIndx = ui.colIndx, column = ui.column, dataModel = ui.dataModel, data = dataModel.data;
		var check = ui.$td.find("input[type=checkbox]");
		if (column && column.dataIndx == 1) {
			if (data[rowIndx]["selectedRow"]) {
				companyGrid.awsGrid("selection", {
					type: 'row',
					method: 'remove',
					rowIndx: rowIndx
				});
			} else {
				companyGrid.awsGrid("selection", {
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

function exportUsers() {
	$.simpleAlert(正在导出, "loading", 3000, {model: true});
	disableAll();
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		alert: false,
		data: {
			sid: document.getElementById("sid").value,
			cmd: 'CLIENT_ORG_USER_EXPORT_USERS'
		},
		success: function (ro) {
			enableAll();
			$.simpleAlert("close");
			if (ro.result == "ok") {
				$("#downFileFrame").attr("src", ro.msg);
			} else {
				$.simpleAlert(ro.msg, ro.result);
			}
		}
	});
}

function refresh() {
	$("#center").awsGrid("refreshDataAndView");
	$.simpleAlert(数据已刷新, 'info', 1000, {
		model: true
	});
}