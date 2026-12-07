$(document).ready(function() {
	if (!isSuperMaster) {
		$("input[type='checkbox']").check("disable");
	}
	if (isnull) {
		$("#no-security").show();
	}
	//初始化toolbar
	initToolBar();
	//添加
	$("#btnAdd").click(function() {
		addRole(document.frmMain);
	});
	$("#btnAddORGRole").click(function() {
		var form = document.frmMain;
		FrmDialog.open({
			title: "为[" + form.permissionName.value + "]" + 分配组织角色岗位,
			width : 640,
			height : 615,
			url : "./w",
			data : {
				sid : form.sid.value,
				cmd : "CONSOLE_COMMON_ASSIGN_ORGROLE",
				groupId : form.groupId.value,
			},
			id : "addRole",
			buttons : [{
				text : '确定',
				cls : "blue",
				handler : function() {
					FrmDialog.win().saveOrgrole();
				}
			}, {
				text : '取消',
				handler : function() {
					FrmDialog.close();
				}
			}]
		});
	});
	//移走
	$("#btnDelete").click(function() {
		execMyCommand(document.frmMain, 'CONSOLE_M_SEC_GROUP_ROLESECURITY_REMOVE');
	});
	//刷新
	$("#btnRefresh").click(function() {
		execMyCommand(document.frmMain, 'CONSOLE_M_SEC_GROUP_ROLESECURITY_OPEN');
	});
	//全部选中
	$("#btnSelectAll").click(function() {
		selectAll(document.frmMain);
	});
	//全部不选
	$("#btnSelectNone").click(function() {
		selectNone(document.frmMain);
	});
});

function initToolBar() {
	if (isSuperMaster) {
	} else {
		$("#btnDelete").hide();
	}
}

function execMyCommand(form, mycmd) {
	form.cmd.value = mycmd;
	if (mycmd == 'CONSOLE_M_SEC_GROUP_ROLESECURITY_REMOVE') {
		form.securityList.value = selectChecked(form);
		if (form.securityList.value == '') {
			$.simpleAlert("请选择要移走的角色", "info", 2000);
			return false;
		}
		var isMove = {
			title : "提示",
			content : "确定要移走吗？<br>移走后该角色的相关权限被收回",
			onConfirm : function() {
				awsui.ajax.request({
					type : "POST",
					url : "./jd",
					data : {
						sid : frmMain.sid.value,
						cmd : mycmd,
						securityList : form.securityList.value,
						groupId : form.groupId.value
					},
					dataType : "json",
					success : function(r) {
						location.href = encodeURI("./w?sid=" + form.sid.value + "&cmd=CONSOLE_M_SEC_GROUP_ROLESECURITY_OPEN&groupId=" + form.groupId.value);
					}
				});
			},
			onCancel : function() {
				return 1;
			}
		};
		$.confirm(isMove);
	} else {
		$.simpleAlert('已刷新', "info", 1000, {
			model : true,
			callback : function() {
				form.cmd.value = mycmd;
				form.target = "_self";
				form.submit();
				disableAll(form);
			}
		});
	}
}

//添加角色
function addRole(form, mycmd) {
	FrmDialog.open({
		title: "为[" + form.permissionName.value + "]" + 分配角色岗位,
		width : 640,
		height : 615,
		url : "./w",
		data : {
			sid : form.sid.value,
			cmd : "CONSOLE_M_SEC_GROUP_ROLELIST",
			groupId : form.groupId.value,
			roleName:'',
    		roleGroupName:'',
			pageNum: "1",
			pageLimit: pageLimit
		},
		id : "addRole",
		buttons : [{
			text : '确定',
			cls : "blue",
			handler : function() {
				disableAll();
				FrmDialog.win().assignRole();
			}
		}, {
			text : '取消',
			handler : function() {
				FrmDialog.close();
			}
		}]
	});
}