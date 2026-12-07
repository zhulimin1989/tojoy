/**
 * add by zhangmeng
 * 2013-12-13
 */
$(document).ready(function () {
	$("#DEPT").buttonedit({
		onClick: function () {
			openDepartmentTree(frmMain, "", "DEPTID", "DEPT", false, "");
			return false;
		}
	});
	$("#DEPT").attr("disabled", "disabled");
});

function btnOKHandle() {
	if (frmMain.DEPT.value == "") {
		$.simpleAlert(请选择目标部门, "info", 1000, {
			model: true
		});
		parent.enableAll();
		return;
	}
	awsui.MessageBox.confirm(提示, 合并后将删除原部门你确定要合并吗, function () {
		awsui.ajax.request({
			url: './jd',
			method: 'POST',
			loadingText: 正在处理,
			data: {
				sid: frmMain.sid.value,
				cmd: 'CONSOLE_M_ORG_DEPT_MERGE_SAVE',
				companyId: companyId,
				departmentId: departmentId,
				newDeptId: frmMain.DEPTID.value,
				idList: selectedKeys
			}, // end params
			success: function (r) {
				if (r.result == "ok") {
					var id;
					if (departmentId == "") {
						id = "AWS_NODE_OC_ID_" + companyId;
					} else if (departmentId.length > 1) {
						id = "AWS_NODE_OD_ID_" + departmentId;
					}
					var node = parent.parent.orgTree.getNodeById(id);
					parent.parent.loadOrgTreeNode(node);
					// 刷新grid
					parent.departmentGrid.awsGrid("refreshDataAndView");
					setTimeout(function () {
						parent.$("#new").dialog("close");
					}, 2000);
				}
			}
		});
	}, function () {
		parent.enableAll();
	}, function () {
		parent.enableAll();
	});
}

//打开部门组织字典
function openDepartmentTree(form, valueType, idField, nameField, grid, entityName) {
	valueType = valueType == null ? "" : valueType;
	idField = idField == null ? "" : idField;
	nameField = nameField == null ? "" : nameField;
	grid = grid == null ? false : grid;
	entityName = entityName == null ? "" : entityName;
	parent.openDepartmentTree(form, valueType, idField, nameField, grid, entityName);
}

function closeDepartmentDialog() {
	$("#settingDialog").dialog("close");
	$("#settingDialog").remove();
}
