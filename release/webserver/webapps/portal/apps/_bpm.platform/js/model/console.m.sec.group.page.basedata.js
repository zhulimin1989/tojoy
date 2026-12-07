$(document).ready(function () {
	//初始化toolbar
	initToolbar();
	$("#btnSave").click(function () {
		execMyCommand(document.frmMain, 'CONSOLE_M_SEC_GROUP_BASE_SAVE');
	});
	/*$("#categoryName").combobox({
		width: '102.1%',
		listHeight: 90,
		data: categorys
	});*/
	$("#categoryName").select2({
		width: '100%',
		data: categorys
	});
});

function initToolbar() {
	if (!isSystem) {
	} else {
		$(".awsui-toolbar").hide();
	}
}

function selfCheckSymbols(ui) {
	var valid = /[\？\?]+/;
	return (valid.test(ui));
}

function execMyCommand(form, mycmd) {
	if (frmMain.groupName.value.trim().length == 0) {
		$.simpleAlert("[权限组名称]不允许为空", "info", 2000, {
			model: true
		});
		return false;
	}
	if ($.trim(frmMain.groupName.value) != frmMain.groupName.value) {
		$.simpleAlert('[权限组名称]不允许两端包含空格', 'info', 2000, {
			model: true
		});
		enableAll();
		return false;
	}
	if (selfCheckSymbols($.trim(frmMain.groupName.value))) {
		$.simpleAlert('[权限组名称]不允许包含字符？', 'info', 2000, {
			model: true
		});
		enableAll();
		return false;
	}
	if (frmMain.categoryName.value.length == 0) {
		$.simpleAlert("[所属分类]不允许为空", "info", 2000, {
			model: true
		});
		return false;
	}
	if (orgCheckSymbols(frmMain.categoryName.value, false)) {
		$.simpleAlert("[所属分类]不允许包含特殊符号<br/>不能包含|?'\"。、，+*/%^=\\!&:;~`#<>$", "info", 2000, {
			model: true
		});
		return false;
	}
	form.cmd.value = mycmd;
	form.target = "_self";
	if (mycmd == "CONSOLE_M_SEC_GROUP_BASE_SAVE") {
		awsui.ajax.request({
			type: "POST",
			url: "./jd",
			data: {
				sid: frmMain.sid.value,
				cmd: 'CONSOLE_M_SEC_GROUP_BASE_SAVE',
				groupId: form.groupId.value,
				groupName: form.groupName.value,
				groupDesc: form.groupDesc.value,
				categoryName: form.categoryName.value
			},
			dataType: "json",
			success: function (r) {
				if (awsui.ajax.ok(r)) {
					$.simpleAlert("保存成功", "ok", 1000, {
						callback: function () {
							var tree = parent.parent.awsTreeNode;
							var currentNode = tree.getSelectedNode();
							if (currentNode == null) {
								return;
							}
							var id = currentNode.id;
							var parentNode = tree.getNodeById(currentNode.pid);
							parent.parent.loadList2(parentNode);
							parent.parent.tabs_.setTitle("AWS_NODE_SG_ID_" + form.groupId.value, form.groupName.value);
							setTimeout(function () {
								//使指定节点选中
								parent.parent.setNodeSelect(id);
								window.location = encodeURI("./w?sid=" + frmMain.sid.value + "&cmd=CONSOLE_M_SEC_GROUP_BASE_OPEN&groupId=" + form.groupId.value);
							}, 80);
						}
					});
				}
			}
		});
	}
}