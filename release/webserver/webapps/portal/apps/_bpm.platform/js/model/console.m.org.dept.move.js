/**
 * add by zhangmeng
 * 2013-12-13
 */

$(document).ready(function() {
	$("#DEPT").buttonedit({
		onClick : function() {
			openDepartmentTree(frmMain, "", "DEPTID", "DEPT", false, "");
			return false;
		}
	});
	$("#DEPT").attr("disabled", "disabled");
});
function btnOKHandle() {
	if (frmMain.DEPT.value == "") {
		$.simpleAlert(请选择目标部门, "info", 1000, {
			model : true
		});
		return;
	}
	awsui.ajax.request({
		url : './jd',
		method : 'POST',
		loadingText : 正在移动,
		data : {
			sid : frmMain.sid.value,
			cmd : 'CONSOLE_M_ORG_DEPT_MOVE_SAVE',
			companyId : frmMain.COMPANYID.value,
			departmentId : selectedKeys,
			newDeptId : frmMain.DEPTID.value,
			point : "append"
		},
		success : function(r) {
			if (r.result == "ok") {
				var oldId, newId;
				if (departmentId == "") {
					oldId = "AWS_NODE_OC_ID_" + companyId;
				} else if (departmentId.length > 1) {
					oldId = "AWS_NODE_OD_ID_" + departmentId;
				}
				if (frmMain.DEPTID.value == "") {
					newId = "AWS_NODE_OC_ID_" + frmMain.COMPANYID.value;
				} else if (frmMain.DEPTID.value.length > 1) {
					newId = "AWS_NODE_OD_ID_" + frmMain.DEPTID.value;
				}
				var oldNode = parent.parent.orgTree.getNodeById(oldId);
				var newNode = parent.parent.orgTree.getNodeById(newId);
				parent.parent.loadOrgTreeNode(oldNode);
				parent.parent.loadOrgTreeNode(newNode);

				// 刷新grid
				parent.departmentGrid.awsGrid("refreshDataAndView");
				parent.$("#new").dialog("close");

			}
			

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
	parent.openDepartmentTree(form, valueType, idField, nameField, grid, entityName)

}

function closeDepartmentDialog() {
	$("#settingDialog").dialog("close");
	$("#settingDialog").remove();
}
