$(document).ready(function() {
	if (!isSuperMaster) {
		$("input[type='checkbox']").check("disable");
	}
	if (isnull) {
		$("#no-security").show();
	}
	//初始化toolbar
	initToolBar();
	//移走
	$("#btnDelete").click(function() {
		execMyCommand(document.frmMain, 'CONSOLE_M_SEC_GROUP_MOBILEAPP_REMOVE');
	});
	//刷新
	$("#btnRefresh").click(function() {
		execMyCommand(document.frmMain, 'CONSOLE_M_SEC_GROUP_MOBILEAPP_OPEN');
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
	if (mycmd == 'CONSOLE_M_SEC_GROUP_MOBILEAPP_REMOVE') {
		form.securityList.value = selectChecked(form);
		if (form.securityList.value == '') {
			$.simpleAlert("请选择要移走的移动应用", "info", 2000);
			return false;
		}
		var isMove = {
			title : "提示",
			content : "确定要删除吗？<br>删除后相关的权限也将消失",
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
						if (r.result == "ok") {
							$.simpleAlert(r.msg, r.result, 2000, {
								model : true,
								callback : function() {
									location.href = encodeURI("./w?sid=" + form.sid.value + "&cmd=CONSOLE_M_SEC_GROUP_MOBILEAPP_OPEN&groupId=" + form.groupId.value);
								}
							});
						} else {
							$.simpleAlert(r.msg, "info", 2000, {
								model : true,
								callback : function() {
									location.href = encodeURI("./w?sid=" + form.sid.value + "&cmd=CONSOLE_M_SEC_GROUP_MOBILEAPP_OPEN&groupId=" + form.groupId.value);
								}
							});
						}
					}
				});
			}
		};
		$.confirm(isMove);
	} else {
		$.simpleAlert('已刷新', "info", 1000, {
			model : true,
			callback : function(){
				form.target = "_self";
				form.submit();
				disableAll(form);
			}
		});
	}

}