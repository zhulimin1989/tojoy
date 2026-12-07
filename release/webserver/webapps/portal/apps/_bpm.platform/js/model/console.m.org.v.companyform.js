/**
 *
 * @param {} form表单名称
 * @param {} valueType
 * @param {} idField 部门id
 * @param {} nameField 部门name
 * @param {} grid
 * @param {} entityName
 */
//打开部门组织字典
function openDepartmentTree(form, valueType, idField, nameField, grid, entityName) {
	valueType = valueType == null ? "" : valueType;
	idField = idField == null ? "" : idField;
	nameField = nameField == null ? "" : nameField;
	grid = grid == null ? false : grid;
	entityName = entityName == null ? "" : entityName;

	try {
		parent.disableAll();
	} catch(e) {
	}
	FrmDialog.open({
		title : 部门,
		width : 500,
		height : 310,
		url : "./w",
		id:"VDeptTree",
		data : {
			sid : frmMain.sid.value,
			cmd : 'CONSOLE_M_TREEDICT_DEPARTMENT',
			groupstyle : 0,
			valueType : valueType,
			idField : idField,
			nameField : nameField,
			entityName : entityName,
			grid : grid
		},
		buttons : [{
			text : 确定,
			cls : "blue",
			handler : function() {
				try {
					parent.enableAll();
				} catch(e) {
				}
				var selectNode = getContentWindow("id-awsui-win-frm-2013-frmVDeptTree").departmentTree.getSelectedNode();
				if (selectNode != null) {
					getContentWindow("id-awsui-win-frm-2013-frmVDeptTree").mouseDown(selectNode, "");
				}
			}
		}, {
			text : 取消,
			handler : function() {
				try {
					parent.enableAll();
				} catch(e) {
				}
				FrmDialog.close();
			}
		}],
		onClose : function() {
			try {
				parent.enableAll();
			} catch(e) {
			}
		}
	});

}

function getContentWindow(id) {
	var ifrm = $("#"+id)[0];
	return ifrm.contentWindow ? ifrm.contentWindow : (ifrm.contentDocument.document ? ifrm.contentDocument.document : ifrm.contentDocument);
}

function closeDepartmentDialog() {
	$("#settingDialog").dialog("close");
	$("#settingDialog").remove();
}

function saveVoCompany() {
	if (frmMain.companyName.value.trim().length< 1) {
		$.simpleAlert(名称不允许为空, "info", 1000, {
			model : true
		});
		return false;
	}
	if (checkSymbols(frmMain.companyName.value, false,false,false)) {
		$.simpleAlert(名称不允许包含特殊符号 + "<br/>" + 不能包含 + "|'\"。、，+*/%^=\\!&:;~`#<>$", "info", 2000, {
			model : true
		});
		return false;
	}
	if (frmMain.companyGroup.value.trim().length < 1) {
		$.simpleAlert(分类不允许为空, "info", 1000, {
			model : true
		});
		return false;
	}
	if (checkSymbols(frmMain.companyGroup.value, false,false,false)) {
		$.simpleAlert(分类不允许包含特殊符号 + "<br/>" + 不能包含 + "|'\"。、，+*/%^=\\!&:;~`#<>$", "info", 2000, {
			model : true
		});
		return false;
	}
	awsui.ajax.request({
		url : './jd',
		method : 'POST',
		loadingText :正在保存 + "...",
		data : {
			sid : frmMain.sid.value,
			cmd : 'CONSOLE_M_ORG_V_COMPANY_SAVE',
			companyId : frmMain.companyId.value == 0 ? "" : frmMain.companyId.value,
			rDeptId : frmMain.rDeptId.value,
			companyName : frmMain.companyName.value,
			companyDesc : frmMain.companyDesc.value,
			companyGroup : frmMain.companyGroup.value,
			companyMaster : frmMain.companyMaster.value,
			status : frmMain.status.value,
			ext1 : frmMain.ext1.value,
			ext2 : frmMain.ext2.value,
			ext3 : frmMain.ext3.value,
			ext4 : frmMain.ext4.value,
			ext5 : frmMain.ext5.value
		}, // end params
		success : function(r) {
			if (frmMain.companyId.value == "") {
				if (r.result == "ok") {
					var id = "AWS_NODE_VRT_ID_VOrg";
					var node = parent.parent.orgTree.getNodeById(id);
					parent.parent.loadOrgTreeNode(node);
					parent.parent.OrgListZone.location = encodeURI("./w?sid=" + frmMain.sid.value + "&cmd=CONSOLE_M_ORG_V_COMPANY_LIST&groupName=" + $("#companyGroup").val());
					parent.FrmDialog.close();
				}
			} else {
				var id = "AWS_NODE_VG_ID_" + $("#md5Group").val();
				var node = parent.orgTree.getNodeById(id);
				parent.orgTab.setTitle(frmMain.companyId.value, frmMain.companyName.value,50);
				parent.loadOrgTreeNode(node);
			}
		}
	});
	/** ********************************************** */
}

function execMyCommand(form, mycmd) {
	form.cmd.value = mycmd;
	form.target = "_self";
	disableAll(form);
	form.submit();
	return false;
}
