/**
 * add by zhangmeng
 * 2013-12-12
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
		$.simpleAlert("请选择目标部门", "info", 1000, {
			model: true
		});
		return;
	}
	$.simpleAlert("正在处理...", "loading", "no", {
		model: true
	});
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		data: {
			sid: frmMain.sid.value,
			cmd: 'CONSOLE_M_ORG_USER_MOVE_SAVE',
			companyId: companyId,
			userId: selectedKeys,
			newDeptId: frmMain.DEPTID.value,
			point: "append"
		},
		ok: function (r) {
			//刷新移动部门id
			try {
				var id = "AWS_NODE_OD_ID_" + frmMain.DEPTID.value;
				var node = parent.parent.orgTree.getNodeById(id);
				if (node) {
					parent.parent.loadOrgTreeNode(node);
				}
				//刷新用户当前部门
				var id = "AWS_NODE_OD_ID_" + departmentId;
				var node = parent.parent.orgTree.getNodeById(id);
				parent.parent.loadOrgTreeNode(node);
			} catch (e) {
			}
			// 刷新grid
			parent.departmentGrid.awsGrid("refreshDataAndView");
			$.simpleAlert("close");
			parent.$("#new").dialog("close");
		}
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
