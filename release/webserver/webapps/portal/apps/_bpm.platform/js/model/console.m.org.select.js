/**
 * @author zhangmeng
 * add 2014-01-12
 */

function ARS() {
	this.title = 设置角色;
	this.width = 530;
	this.height = 280;
}

//部门树
ARS.prototype.openDepartment = function(name, id) {
	FrmDialog.open({
		title : 设置部门,
		width : 530,
		height : 280,
		url : "./w",
		id:"deptTree",
		data : {
			sid : frmMain.sid.value,
			cmd : 'CONSOLE_M_ORG_DEPARTMENT_SELECT'
		},
		buttons : [{
			text : 确定,
			cls : "blue",
			handler : function() {
				var departTree = $("#id-awsui-win-frm-2013-frmdeptTree")[0].contentWindow.departTree;
				var node = departTree.getSelectedNode();
				if (node.iconCls == 'treeNodeDepartment') {
					jQuery("#" + name).text(node.name);
					$("#" + id).val(node.id.substring(15));
					FrmDialog.close();
				} else {
					$.simpleAlert(请选择部门节点, 'info', 2000, {
						model : true
					});
				}
			}
		}, {
			text : 关闭,
			handler : function() {
				FrmDialog.close();
			}
		}]
	});
};
//虚拟部门树
ARS.prototype.openVDept = function(name, id) {
	FrmDialog.open({
		title : 设置虚拟部门,
		width : 530,
		height : 280,
		url : "./w",
		id : "VDeptTree",
		data : {
			sid : frmMain.sid.value,
			cmd : 'CONSOLE_M_ORG_VDEPT_SELECT'
		},
		buttons : [{
			text : 确定,
			cls : "blue",
			handler : function() {
				var vDepartTree = $("#id-awsui-win-frm-2013-frmVDeptTree")[0].contentWindow.vDepartTree;
				var node = vDepartTree.getSelectedNode();
				if (node.iconCls == 'treeNodeDepartment') {
					$("#" + name).html(node.name);
					$("#" + id).val(node.id.substring(15));
					FrmDialog.close();
				} else {
					$.simpleAlert(请选择部门节点, 'info', 2000, {
						model : true
					});
				}
			}
		}, {
			text : 关闭,
			handler : function() {
				FrmDialog.close();
			}
		}]
	});
};

ARS.prototype.openRoles = function(name, id) {
	FrmDialog.open({
		title : 设置角色,
		width : 530,
		height : 280,
		url : "./w",
		id : "roleTree",
		data : {
			sid : frmMain.sid.value,
			cmd : 'CONSOLE_M_ORG_ROLES_SELECT'
		},
		buttons : [{
			text : 确定,
			cls : "blue",
			handler : function() {
				var roleTree = $("#id-awsui-win-frm-2013-frmroleTree")[0].contentWindow.roleTree;
				var node = roleTree.getSelectedNode();
			}
		}, {
			text : 关闭,
			handler : function() {
				FrmDialog.close();
			}
		}]
	});
};
