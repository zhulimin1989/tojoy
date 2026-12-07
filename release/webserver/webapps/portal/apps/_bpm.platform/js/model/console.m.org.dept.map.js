/**
 * add by zhangmeng 2013-12-10
 * 员工兼职js
 */
function $$(arg) {
	return document.getElementById(arg) ? document.getElementById(arg) : document.getElementsByName(arg)[0];
}

$(document).ready(function () {
	if (parent.isReadOnly) {
		$("#batchNew").hide();
		$("input[type='checkbox']").prop("disabled", true);
	}
	awsui.parse();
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
	var ifrm = $("#" + id)[0];
	return ifrm.contentWindow ? ifrm.contentWindow : (ifrm.contentDocument.document ? ifrm.contentDocument.document : ifrm.contentDocument);
}

//toolbar上按钮相关的操作
function execMyCommand(mycmd) {
	if (mycmd == 'CONSOLE_M_ORG_USER_MAP_REMOVE') {
		var selectList = selectChecked();
		selectList = selectList.replace("on", "").trim();
		if (selectList.length == 0) {
			$.simpleAlert(请选择要删除的的兼任职位, 'info', 1000, {
				model: true
			});
			return false;
		}
		awsui.MessageBox.confirm(提示, 确认删除选中的兼任职位吗, function () {
			awsui.ajax.request({
				async: false,
				url: './jd',
				method: 'POST',
				data: {
					sid: $("#sid").val(),
					cmd: 'CONSOLE_M_ORG_USER_MAP_REMOVE',
					mapId: selectList
				},
				ok: function (r) {
					window.location = "./w?cmd=CONSOLE_M_ORG_DEPT_OPENUSERMAP&sid=" + $("#sid").val() + "&departmentId=" + departmentId;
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
				sid: $("#sid").val(),
				cmd: mycmd,
				batchType: "dept",
				departmentId: departmentId
			},
			buttons: [{
				text: 确定,
				cls: "blue",
				handler: function () {
					if ($("#id-awsui-win-frm-2013-frmbatchAddUserMap")[0].contentWindow.saveRecords()) {
						window.location = "./w?cmd=CONSOLE_M_ORG_DEPT_OPENUSERMAP&sid=" + $("#sid").val() + "&departmentId=" + departmentId;
						FrmDialog.close();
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
		window.location = "./w?cmd=CONSOLE_M_ORG_DEPT_OPENUSERMAP&sid=" + $("#sid").val() + "&departmentId=" + departmentId;
		disableAll(frmMain);
	}
	return false;
}

function selectChecked() {
	var x = "";
	$("#userMapList").find("input[type='checkbox']:checked").each(function () {
		x = (x + " " + $(this).val());
	});
	return x;
}


