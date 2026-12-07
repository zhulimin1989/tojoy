/**
 * add  by zhangmeng
 * 虚拟部门添加
 *
 */
function saveVoDepartment() {
	if (checkSymbols(frmMain.departmentName.value, false, false, false)) {
		$.simpleAlert("[部门名称]不允许包含特殊符号<br/>不能包含|'\"。、，+*/%^=\\!&:;~`#<>$", "info", 2000, {
			model : true
		});
		return false;
	}
	if (frmMain.departmentName.value.trim() == '') {
		$.simpleAlert('[部门名称]不允许为空', "info", 2000, {
			model : true
		});
		return false;
	}
	if (checkSymbols(frmMain.departmentNo.value, false, false, false)) {
		$.simpleAlert("[部门代码]不允许包含特殊符号<br/>不能包含|'\"。、，+*/%^=\\!&:;~`#<>$", "info", 2000, {
			model : true
		});
		return false;
	}
	awsui.ajax.request({
		url : './jd',
		method : 'POST',
		loadingText : "正在保存...",
		data : {
			sid : frmMain.sid.value,
			cmd : 'CONSOLE_M_ORG_V_DEPARTMENT_SAVE',
			departmentId : frmMain.departmentId.value == 0 ? "" : frmMain.departmentId.value,
			companyId : frmMain.companyId.value,
			departmentName : frmMain.departmentName.value,
			parentDepartmentId : frmMain.parentDepartmentId.value,
			departmentNo : frmMain.departmentNo.value,
			ext1 : frmMain.ext1.value,
			ext2 : frmMain.ext2.value,
			ext3 : frmMain.ext3.value,
			ext4 : frmMain.ext4.value,
			ext5 : frmMain.ext5.value
		}, // end params
		ok : function(r) {
			if (frmMain.departmentId.value == 0) {
				// 如果是新增，重新定位页面至新增页面
				var parentTree = parent.parent.orgTree;
				parentTree.addNode(r.data, parentTree.getNodeDomById('AWS_NODE_VG_ID'), function() {
					parentTree.initStyles();
					parentTree.initIcon(r.data);
				});
				parentTree.initEvent();
				// 刷新grid
				parent.voDepartmentGrid.awsGrid("refreshDataAndView");
				setTimeout(function() {
					var parentDepartmentId = frmMain.parentDepartmentId.value;
					if (parentDepartmentId == "0") {
						parent.window.location = encodeURI("./w?sid=" + frmMain.sid.value + "&cmd=CONSOLE_M_ORG_V_DEPARTMENT_LIST&companyId=" + frmMain.companyId.value + "&parentId=0");
					} else {
						parent.window.location = encodeURI("./w?sid=" + frmMain.sid.value + "&cmd=CONSOLE_M_ORG_V_DEPARTMENT_LIST&parentId=" + parentDepartmentId + "&companyId=" + frmMain.companyId.value);
					}

					parent.FrmDialog.close();
				}, 1000);

			} else {
				var parentDepartmentId = frmMain.parentDepartmentId.value;
				if (parentDepartmentId == "0") {
					var id = "AWS_NODE_VC_ID_" + frmMain.companyId.value;
					var node = parent.orgTree.getNodeById(id);
					var pid = node.pid;
					var pNode = parent.orgTree.getNodeById(pid);
					parent.loadOrgTreeNode(pNode);
				} else {
					var id = "AWS_NODE_VD_ID_" + frmMain.departmentId.value;
					var node = parent.orgTree.getNodeById(id);
					var pid = node.pid;
					var pNode = parent.orgTree.getNodeById(pid);
					parent.loadOrgTreeNode(pNode);
				}
				parent.orgTab.setTitle(frmMain.departmentId.value, frmMain.departmentName.value);
			}
		}
	});
}

function clear() {
	$("input[type='text']").val("");
	$("textarea").val("");
}
