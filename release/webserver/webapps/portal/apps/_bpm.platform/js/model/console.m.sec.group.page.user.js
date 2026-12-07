$(document).ready(function () {
	if (!isSuperMaster) {
		$("input[type='checkbox']").check("disable");
	}
	if (isnull) {
		$("#no-security").show();
	}
	// 初始化toolbar
	initToolBar();
	// 添加
	$("#btnAdd").click(function () {
		$('#JOINUSER_ADDR').next().click();
	});
	// 移走
	$("#btnDelete").click(function () {
		execMyCommand(document.frmMain, 'CONSOLE_M_SEC_GROUP_USER_REMOVE');
	});
	// 刷新
	$("#btnRefresh").click(function () {
		execMyCommand(document.frmMain, 'CONSOLE_M_SEC_GROUP_USER_OPEN');
	});
	// 全部选中
	$("#btnSelectAll").click(function () {
		selectAll(document.frmMain);
	});
	// 全部不选
	$("#btnSelectNone").click(function () {
		selectNone(document.frmMain);
	});
	var opts = {
		title: "分配到指定组织",
		width: 700,
		resourceType: "platform.companyAdmin",
		defAssignmentTypes: 'department,user',
		targetField: 'JOINUSER_ADDR',
		okHandler: function () {
			var data = window.frames["id-awsui-win-frm-2013-frmAC_FRAMEDLG"].getSelectedNode();
			if (data != false) {
				var values = data.split(";");
				$("#JOINUSER_ADDR").val(values);
				awsui.ajax.request({
					type: 'POST',
					url: './jd?sid=' + $('input[name=sid]').val() + '&cmd=CONSOLE_M_SEC_GROUP_ADDUSER',
					data: 'groupId=' + $('input[name="groupId"]').val() + '&userList=' + encodeURIComponent(values),
					success: function (msg) {
						if (msg.result == 'ok') {
							window.location = "./w?sid=" + $("input[name='sid']").val() + "&cmd=CONSOLE_M_SEC_GROUP_USER_OPEN&groupId=" +$("input[name='groupId']").val();
						}
					}
				});
			}
			FrmDialog.close();
		}
	};
	$("#JOINUSER_ADDR").acAddress(opts);// 调用ac地址簿
});
function initToolBar() {
	if (isSuperMaster) {
	} else {
		$("#btnDelete").hide();
	}
}
function execMyCommand(form, mycmd) {
	form.cmd.value = mycmd;
	if (mycmd == 'CONSOLE_M_SEC_GROUP_USER_REMOVE') {
		form.securityList.value = selectChecked(form);
		if (form.securityList.value == '') {
			$.simpleAlert("请选择要移走的组织", "info", 2000);
			return false;
		}
		var isMove = {
			title: "提示",
			content: "确定要移走吗？<br>移走后相关组织的权限被收回",
			onConfirm: function () {
				awsui.ajax.request({
					type: "POST",
					url: "./jd",
					data: {
						sid: frmMain.sid.value,
						cmd: mycmd,
						securityList: form.securityList.value,
						groupId: form.groupId.value
					},
					dataType: "json",
					success: function (r) {
						location.href = encodeURI("./w?sid=" + form.sid.value + "&cmd=CONSOLE_M_SEC_GROUP_USER_OPEN&groupId=" + form.groupId.value);
					}
				});
			}
		};
		$.confirm(isMove);
	} else {
		$.simpleAlert('已刷新', "info", 1000, {
			model: true,
			callback: function () {
				form.cmd.value = mycmd;
				form.target = "_self";
				form.submit();
				disableAll(form);
			}
		});
	}
}