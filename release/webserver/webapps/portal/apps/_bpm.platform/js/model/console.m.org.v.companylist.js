/**
 * add by zhangmeng
 * 虚拟组织
 */
$(document).ready(function() {
	if (orgIdentityManagedByThird) {
		$("#add,#remove").remove();
	}
	initVCompanyGrid();
	if (!orgNumber) {
		$("#remove").addClass("disable").hide();
		$("#add").addClass("disable").hide();
		$(".separator").hide();
	}
});
function openAc(form, resourceId, resourceType) {
	$("#actype").val("");
	FrmDialog.open({
		title: 二级管理员,
		width: getWidthOfContentWin(),
		height: getHeightOfContentWin(),
		url : "./w",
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

function openVCompany(form, departmentId, companyId, parentId) {
	var htmlSrc = "./w?sid=" + form.sid.value + "&cmd=CONSOLE_M_ORG_V_DEPARTMENT_LIST&companyId=" + companyId + "&parentId=0";
	parent.OrgListZone.location = htmlSrc;
}
function changeStatus(form, id, status, name) {
	awsui.MessageBox.confirm(提示, 确定 + (status == 0 ? 注销 : 激活) + 该虚拟组织吗 + "?", function() {
		var myURL = encodeURI("./jd?cmd=CONSOLE_M_ORG_V_COMPANY_SETSTATUS&companyId=" + id + "&sid=" + form.sid.value);
		awsui.ajax.request({
			type : "POST",
			url : myURL,
			dataType : "json",
			ok : function(r) {
				window.location = encodeURI("./w?sid=" + form.sid.value + "&cmd=CONSOLE_M_ORG_V_COMPANY_LIST&groupName=" + form.groupName.value);
			}
		});

	});

}

function delVoTeam(form, mycmd) {
	if($("#remove").hasClass("disable")){
		return;
	}
	var selectionArray = vCompanyGrid.awsGrid("getSelectedRow");
	if (selectionArray.length > 0) {
		awsui.MessageBox.confirm(提示, 确定要删除吗 , function() {
			var flag = true;
			var selectList = "";
			$(selectionArray).each(function(index, dom) {
				if (parseInt(dom.totleDepartmentSize) > 0) {
					$.simpleAlert(虚拟组织 + "[" + dom.name + "]" + 已存在部门不允许删除, "info", 2000, {
						model : true
					});
					flag = false;
					return;
				}
				selectList += " " + dom.id;
			});
			if (selectList != '') {
				var arr = selectList.split(' ');
				arr.shift();
				// 去除第一个空格
				selectList = arr.join(' ');
				form.companyId.value = selectList;
			}
			if (flag) {
				awsui.ajax.request({
					url : './jd',
					method : 'POST',
					data : {
						sid : form.sid.value,
						cmd : mycmd,
						companyId : selectList
					}, // end params
					ok : function(r) {
						var id = "AWS_NODE_VRT_ID_VOrg";
						var node = parent.orgTree.getNodeById(id);
						parent.loadOrgTreeNode(node);
						window.location = encodeURI("./w?sid=" + form.sid.value + "&cmd=CONSOLE_M_ORG_V_COMPANY_LIST&groupName=" + form.groupName.value);
					}
				});
			}

		});
	} else {
		$.simpleAlert(请选择要删除的记录, "info", 1000, {
			model : true
		});
	}

}

function addVoTeam(form, mycmd, companyGroup) {
	if($("#add").hasClass("disable")){
		return;
	}
	var buttons = [{
		text : 确定,
		cls : "blue",
		handler : function() {
			window.frames["new_vcompany"].saveVoCompany();
		}
	}, {
		text : 关闭,
		handler : function() {
			$("#new").dialog("close");
		}
	}];
	var sid = form.sid.value;
	var htmlSrc = "./w?sid=" + sid + "&cmd=" + mycmd + "&companyGroup=" + encodeURI(companyGroup) + "&companyId=";
	openDialog(htmlSrc, 新建虚拟单元, buttons);

}

function execMyCommand(form, mycmd) {
	form.cmd.value = mycmd;
	if (mycmd == 'CONSOLE_M_ORG_V_COMPANY_REMOVE') {
		var selectList = selectChecked(form);
		if (selectList == '') {
			$.simpleAlert(请选择要删除的记录, "info", 2000, {
				model : true
			});
			return false;
		} else {
			awsui.MessageBox.confirm(提示, 确定要删除吗, function() {
				form.companyId.value = selectList;
				form.target = "_self";
				disableAll(form);
				form.submit();
				return false;

			});
		}
	}

}

function execMyCommand2(form, companyId, mycmd, name) {
	if (mycmd == "CONSOLE_M_ORG_V_COMPANY_OPEN") {
		var url = encodeURI("./w?sid=" + document.getElementById("sid").value + "&cmd=" + mycmd + "&companyId=" + companyId);
		var setting = {
			item : {
				title : name,
				index : companyId
			},
			contextMenu : true,
			contextMenuTarget : "contextMenu1",
			close : true
		};
		if (!parent.orgTab.existsTab(companyId)) {
			$("<iframe index='" + companyId + "' frameborder='0' height='100%' width='100%' class='awsui-layout-iframe' src='" + url + "'></iframe>").appendTo(parent.orgTab.tabContentPanel);
		}
		parent.orgTab.addTab(setting);
	} else {
		form.cmd.value = mycmd;
		form.companyId.value = companyId;
		form.target = "_self";
		disableAll(form);
		form.submit();
		return false;
	}
}

function gotoUnitDV(url) {
	var newWin = getNewTarget();
	window.open(url, newWin, 'width=750,height=380,location=no,menubar=no,toolbar=no,status=no,directories=no,scrollbars=yes,resizable=yes');
	return false;
}

var vCompanyGrid;
function initVCompanyGrid() {
	var tWidth = $(".awsui-toolbar").width();
	var uuidW =270;
	var obj = {
		width : "99.8%",
		draggable : false,
		sortable : false,
		numberCellWidth : 30,
		roundCorners : false,
		height : $(document).height() - $(".awsui-toolbar").height() - 8,
		topVisible : false,
		editable:true,
		bottomVisible : true,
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
		width : 30
	}, {
		title : 名称,
		width : tWidth*0.5,
		dataType : "string",
		dataIndx : "name",
		editable : false,
	}, {
		title : 操作,
		width : tWidth*0.1,
		align : "center",
		dataType : "string",
		editable : false,
		dataIndx : "operatecommand"
	}, {
		title : 唯一标识,
		width :uuidW,
		dataType : "string",
		align : "center",
		dataIndx : "uuid",
		cls:"monospaced",
		editable : true,
		editor : function(ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			var idval = data[rowIndx].id;
			$("<input type='text' class='monospaced' sytle='text-align:center;'  readonly=true value='" + idval + "'/>").appendTo($cell);
			$(document).off("selectstart").on("selectstart", "input", function() {
				return true;
			});
		}
	}, {
		dataType : "string",
		hidden : true,
		dataIndx : "id"
	}, {
		hidden : true,
		dataType : "string",
		dataIndx : "totleDepartmentSize"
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
				data : 'sid=' + frmMain.sid.value + '&cmd=CONSOLE_M_ORG_V_COMPANY_JSON&start=' + this.curPage + "&limit=" + this.rPP + "&groupName=" + encodeURI(frmMain.groupName.value)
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
	vCompanyGrid = $("#center").awsGrid(obj);

	// 选中行的事件
	vCompanyGrid.on("awsgridrowselect", function(evt, ui) {
		var rowIndx = ui.rowIndx, data = ui.dataModel.data;
		data[rowIndx][1] = true;
		var id = data[rowIndx].id
		var itemId = parent.orgTree.config.treeObj.find("[tbindex='" + id + "']");
		parent.orgTree.config.treeObj.find(".tree-items.current").removeClass("current");
		parent.$("a[tbindex$=" + id + "]").addClass("current");
		vCompanyGrid.awsGrid("refreshCell", {
			rowIndx : rowIndx,
			dataIndx : 1
		});
		var selectionArray = vCompanyGrid.awsGrid("getSelectedRow");
		if (selectionArray.length >= 2) {
			$("#batchAC").css("display", "inline-block");
		}
		if (orgNumber) {
			if (selectionArray.length > 0) {
				$('#remove').show();
			} else {
				$('#remove').hide();
			}
		}
	});

	// 关闭选中行事件
	vCompanyGrid.on("awsgridrowunselect", function(evt, ui) {
		var rowIndx = ui.rowIndxPage, data = ui.dataModel.data;
		data[rowIndx][1] = false;
		vCompanyGrid.awsGrid("refreshCell", {
			rowIndx : rowIndx,
			dataIndx : 1
		});
		var selectionArray = vCompanyGrid.awsGrid("getSelectedRow");
		if (selectionArray.length <= 2) {
			$("#batchAC").css("display", "none");
		}
		if (orgNumber) {
			if (selectionArray.length > 1) {
				$('#remove').show();
			} else {
				$('#remove').hide();
			}
		}
	});

	// 单击单元格事件
	vCompanyGrid.on("awsgridcellclick", function(evt, ui) {
		var rowIndx = ui.rowIndxPage, colIndx = ui.colIndx, column = ui.column, dataModel = ui.dataModel, data = dataModel.data;
		var check = ui.$td.find("input[type=checkbox]");
		if (column && column.dataIndx == 1) {
			if (data[rowIndx]["selectedRow"]) {
				vCompanyGrid.awsGrid("selection", {
					type : 'row',
					method : 'remove',
					rowIndx : rowIndx
				});
			} else {
				vCompanyGrid.awsGrid("selection", {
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

function refresh() {
	vCompanyGrid.awsGrid("refreshDataAndView");
	$.simpleAlert(数据已刷新, 'info', 2000, {
		model : true
	});
}

function contentWinHeight() {
	var w = $(window).height() * 0.7;
	return w > 480 ? w : 480;
}
function openDialog(url, title, buttons) {
	$("#new_vcompany").attr("src", url);
	$("#new").attr("title", title);
	$("#new").dialog(
		{
			width: 700,
			height: contentWinHeight(),
		buttons : buttons
	});
	$("#content").css({height: ($("#new").height() - 82) + "px"});
	return false;
}
