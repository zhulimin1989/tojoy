/**
 * add by zhangmeng 2013-12-10
 * 员工兼职js
 */
function $$(arg) {
	return document.getElementById(arg) ? document.getElementById(arg) : document.getElementsByName(arg)[0];
}


$(document).ready(function() {
	if ($(".awsui-message-page").length > 0) {
		$(".awsui-message-page").height((window.innerHeight / 2) + 182);
	}
	awsui.parse();
	if(parent.isReadOnly){
		$("#batchNew").hide();
		$("#del").hide();
    	$("#add_table").hide();
		$("input[type='checkbox']").attr("disabled", "disabled");
	} else {
		$("#roleName").buttonedit({
			onClick : openRoleWin
		});
		$("#DEPT").buttonedit({
			onClick : openDepartmentTree
		});
	}
	$("input[type='checkbox']").on("ifChecked", function () {
		if ($("input[type='checkbox'][group='all1']:checked").length > 0) {
			$("#del").show();
		} else {
			$("#del").hide();
		}
	});
	$("input[type='checkbox']").on("ifUnchecked", function () {
		if ($("input[type='checkbox'][group='all1']:checked").length > 0) {
			$("#del").show();
		} else {
			$("#del").hide();
		}
	});
});
function getContentWindow(id) {
	var ifrm = $("#"+id)[0];
	return ifrm.contentWindow ? ifrm.contentWindow : (ifrm.contentDocument.document ? ifrm.contentDocument.document : ifrm.contentDocument);
}

function openDepartmentTree(form, valueType, idField, nameField, grid, entityName) {
	FrmDialog.open({
		title : 部门,
		width : 650,
		height : 380,
		url : "./w",
		id : "openDepartmentTree",
		data : {
			sid : frmMain.sid.value,
			cmd : 'CONSOLE_M_TREEDICT_DEPARTMENT',
			groupstyle : 0,
			valueType: "{}",
			idField : "DEPTID",
			nameField : "DEPT",
			entityName : false,
			grid : ""
		},
		buttons : [{
			text : 确定,
			cls : "blue",
			handler : function() {
				var win = getContentWindow("id-awsui-win-frm-2013-frmopenDepartmentTree");
				if($(win.document).find(".searchCont").is(":visible")){
					win.getVal();
				} else {
					var selectNode = win.departmentTree.getSelectedNode();
					win.mouseDown(selectNode, "");
				}
			}
		}, {
			text : 取消,
			handler : function() {
				FrmDialog.close();
			}
		}]
	});
}

//初始化部门combox
function initDepartmentCombox() {
	$("#DEPT_COMBO").combobox({
		width : 420,
		multiple : true,
		hiddenName : "value2",
		listHeight : 120,
		editable : false,
		source : deptJSArray
	});
}

//初始化角色combox
function initRoleCombox() {
	$("#ROLE_COMBO").combobox({
		width : 420,
		multiple : false,
		hiddenName : "value1",
		listHeight : 120,
		editable : false,
		source : roleJSArray
	});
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
		title : 角色,
		width : 650,
		height : 350,
		url : "./w",
		id : "openRoleWin",
		data : {
			sid : frmMain.sid.value,
			cmd : 'CONSOLE_M_ORG_ROLES_SELECT'
		},
		id : "openRoleWin",
		buttons : [{
			text : 取消,
			handler : function() {
				FrmDialog.close();
			}
		}]
	});

}

function CloseRoleWin() {
	FrmDialog.close();
}

//toolbar上按钮相关的操作
function execMyCommand(form, mycmd) {
	form.cmd.value = mycmd;
	if (mycmd == 'CONSOLE_M_ORG_USER_MAP_CREATE') {
		if ($("#DEPT").val() == '') {
			$.simpleAlert(兼任部门不允许为空, 'info', 1000, {
				model : true
			});
			return false;
		}
		if ($("#roleName").val() == '') {
			$.simpleAlert(兼任角色岗位不允许为空, 'info', 1000, {
				model : true
			});
			return false;
		}
		awsui.ajax.request({
			async : false,
			url : './jd',
			method : 'POST',
			data : {
				sid : form.sid.value,
				cmd : 'CONSOLE_M_ORG_USER_MAP_CREATE',
				departmentIds : form.DEPTID.value,
				roleId : form.roleId.value,
				user_id : form.uid.value,
				isManager : form.isManager.value,
				isShow : form.isShow.value
			},
			ok : function(r) {
				var id = "AWS_NODE_OD_ID_" + form.DEPTID.value;
				var node = parent.parent.orgTree.getNodeById(id);
				if (node != undefined) {
					parentTree = parent.parent.loadOrgTreeNode(node);
				}
				window.location = "./w?cmd=CONSOLE_M_ORG_USER_MAP_LIST&sid=" + form.sid.value + "&user_id=" + form.uid.value + "&companyId=" + form.companyId.value;
			}
		});
	} else if (mycmd == 'CONSOLE_M_ORG_USER_MAP_REMOVE') {
		var selectList = selectChecked(form);
		selectList = selectList.replace("on", "").trim();
		if (selectList.length == 0) {
			$.simpleAlert(请选择要删除的的兼任职位, 'info', 1000, {
				model : true
			});
			return false;
		}
		form.mapId.value = selectList;
		awsui.MessageBox.confirm(提示, 确认删除选中的兼任职位吗, function() {
			awsui.ajax.request({
				async : false,
				url : './jd',
				method : 'POST',
				data : {
					sid : form.sid.value,
					cmd : 'CONSOLE_M_ORG_USER_MAP_REMOVE',
					mapId : form.mapId.value,
					user_id : form.uid.value,
					companyId : form.companyId.value
				},
				ok : function(r) {
					for (var i = 0; i < r.data.data.length; i++) {
						var deptId = r.data.data[i];
						var id = "AWS_NODE_OD_ID_" + deptId;
						var node = parent.parent.orgTree.getNodeById(id);
						if (node != undefined) {
							parentTree = parent.parent.loadOrgTreeNode(node);
						}
					}
					window.location = "./w?cmd=CONSOLE_M_ORG_USER_MAP_LIST&sid=" + form.sid.value + "&user_id=" + form.uid.value + "&companyId=" + form.companyId.value;
				}
			});
		});
	} else if (mycmd == 'CONSOLE_M_ORG_USER_MAP_BATCH') {
		FrmDialog.open({
			title: 批量添加兼任,
			width: 750,
			height: 600,
			url: "./w",
			id: "batchAddUserMap",
			data: {
				sid: form.sid.value,
				cmd: mycmd,
				batchType: "user",
				userId: form.uid.value
			},
			buttons: [{
				text: 确定,
				cls: "blue",
				handler: function () {
					if ($("#id-awsui-win-frm-2013-frmbatchAddUserMap")[0].contentWindow.saveRecords("./w?cmd=CONSOLE_M_ORG_USER_MAP_LIST&sid=" + form.sid.value + "&user_id=" + form.uid.value + "&companyId=" + form.companyId.value)) {
						/*var id = "AWS_NODE_OD_ID_" + form.DEPTID.value;
						var node = parent.parent.orgTree.getNodeById(id);
						if (node != undefined) {
							parentTree = parent.parent.loadOrgTreeNode(node);
						}*/
						//FrmDialog.close();
					}
				}
			}, {
				text: 关闭,
				handler: function () {
					FrmDialog.close();
				}
			}]
		});
	} else {
		window.location = "./w?cmd=CONSOLE_M_ORG_USER_MAP_LIST&sid=" + form.sid.value + "&user_id=" + form.uid.value + "&companyId=" + form.companyId.value;
		disableAll(frmMain);
		if (mycmd != '') {
			form.target = "_self";
			form.submit();
		}
	}
	//
	return false;
}

function selectChecked(form) {
	var x = "";
	for (var i = 0; i < form.elements.length; i++) {
		if ((true == form.elements[i].checked) && (form.elements[i].type == 'checkbox' )) {
			x = (x + " " + form.elements[i].value);
		}
	}
	return x;

}


