$(document).ready(function () {
	new LiveSearch('departmentMaster', document.getElementById('sid').value, {listHeight: 150});
	$("#departmentMaster").address({
		filter: {
			addressType: "user",//地址簿类型
			isAdvMode: true,//是否启用高级模式
			addressSetting: {
				rootDetpId: "",
				isDisplayMap: false,
				isDisplayOtherMap: false,
				range: "department",//department:仅显示部门； role:仅显示角色；team:仅显示团队
				delimiter: " ",
				choiceType: "multiple",//single:单选; multiple:多选
				leafType: "user",//叶子节点类型,user:用户; dept:部门
				filterClass: ""//过滤事件
			},
			sourceField: "UID",//字典的数据源字段，通常是orguser表中的字段 ,多个用逗号隔开;回填值选择：
			targetField: "departmentMaster"
		},
		valueType: 0, //0:aliasname; 1:uid; 2:username
		separator: " ", //逗号 空格……分隔符
		inDialog: true, //是否在dialog内部
		target: null, //回填对象
		isGrid: false,
		callback: function () {
			createMaster();
		}
	});
	$("#add").click(function () {
		createMaster();
	});
	$(".user-security-op .awsui-checkbox").on('ifChanged', function () {
		createMaster(true);
	});
	if (departmentFullName.length > 0) {
		$("#new_ac", parent.document).find(".dlg-title").html(departmentFullName);
	}
	$(".user-security-item").off("mouseover").on("mouseover", function () {
		$(this).find(".user-security-remove").show();
	}).off("mouseout").on("mouseout", function () {
		$(this).find(".user-security-remove").hide();
	});
});

function removeMaster(form, departmentMaster) {
	form.cmd.value = "CONSOLE_M_ORG_DEPT_GRADESECURITY_REMOVE";
	form.departmentMaster.value = departmentMaster;
	departmentMaster = departmentMaster.replace("|W", "").replace("|R", "");
	var userName = $("div[sourceid='" + departmentMaster + "']").find(".username").text();
	awsui.MessageBox.confirm("提示", "确认要取消[" + userName + "]的管理权限吗?", function () {
		form.target = "_self";
		disableAll(form);
		form.submit();
		return false;
	}, function () {
		form.departmentMaster.value = "";
		$(".confirm-window").dialog("close");
		return false;
	});
}

function addMaster() {
	$("#departmentMaster").val("").trigger("change");
	$("#awsui-address-departmentMaster").find(".awsui-address-btn").click();
	
}

function getModify() {
	return modify;
}
function createMaster(isUpdate) {
	modify = true;
	frmMain.cmd.value = "CONSOLE_M_ORG_DEPT_GRADESECURITY_CREATE";
	var master = "";
	if (isUpdate) { // 更新
		if ($(".user-security-op .awsui-checkbox").length == 0) {
			$.simpleAlert("没有要更新的内容", "info", 2000, {
				model: true
			});
			parent.enableAll();
			return false;
		}
		$(".user-security-op .awsui-checkbox").each(function (i, ckbox) {
			var wr = $(ckbox).prop("checked") ? "|W" : "|R";
			var id = $(ckbox).attr("id");
			master += (id + wr + " ");
		});
	} else { // 添加
		if (frmMain.departmentMaster.value == "") {
			$.simpleAlert("[部门管理员]不允许为空", "info", 2000, {
				model: true
			});
			parent.enableAll();
			return false;
		}
		var wr = "|W";
		if (defaultPower && defaultPower == "R") {
			wr = "|R";
		}
		var uids = frmMain.departmentMaster.value;
		var arr = uids.trim().split(" ");
		$.each(arr, function (i, uid) {
			master += (uid + wr + " ");
		});
	}
	var originAdministators = "";
	$(".user-security-item").each(function () {
		if (!$(this).hasClass("super-master")) {
			originAdministators += $(this).attr('sourceid') + "|";
		}
	});
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		alert: false,
		data: {
			sid: frmMain.sid.value,
			cmd: 'CONSOLE_M_ORG_DEPT_GRADESECURITY_CREATE',
			type: $("input[name=type]").val(),
			departmentMaster: master.trim(),
			departmentId: frmMain.departmentId.value,
			isBatch: isBatch,
			originAdministators: originAdministators
		},
		success: function (r) {
			if (r.result == "ok") {
				if (isUpdate) {
					$(".user-security-op .awsui-checkbox").each(function (i, ckbox) {
						var wr = $(ckbox).prop("checked") ? "|W" : "|R";
						var id = $(ckbox).attr("id");
						$("div[removeid='" + id + "']").find("a").off("click").on("click", function () {
							removeMaster(frmMain, id + wr);
						});
					});
				} else {
					$.simpleAlert(r.msg, r.result, 1000, {
						callback: function () {
							var url = "./w?sid=" + frmMain.sid.value + "&cmd=CONSOLE_M_ORG_DEPT_GRADESECURITY_OPEN&departmentId=" + frmMain.departmentId.value + "&type=" + $("input[name=type]").val() + "&isBatch=" + isBatch + "&refresh=true&modify=" + modify;
							window.location = url;
						}
					});
				}
			} else if (r.msg.indexOf("不合法") > -1) {
				$.simpleAlert(r.msg, "info", 1000, {
					model: true
				});
			} else {
				$.simpleAlert(r.msg, r.result, 1000, {
					model: true
				});
			}
			parent.enableAll();
		}
	});
}

function closeWin() {
	parent.closeWin();
}

function disableAll(frm) {
	for (i = 0; i < frm.elements.length; i++) {
		if (frm.elements[i].type == 'button') {
			frm.elements[i].disabled = true;
		}
	}
	try {
		parent.topFrame.loadingProcessBar();
	} catch (e) {
		try {
			parent.opener.parent.topFrame.loadingProcessBar();
		} catch (e1) {
			try {
				parent.parent.parent.topFrame.loadingProcessBar();
			} catch (e2) {
			}
		}
	}
	try {
		parent.topFrame.resetProcessBar();
	} catch (e) {
		try {
			parent.opener.parent.topFrame.resetProcessBar();
		} catch (e1) {
			try {
				parent.parent.parent.topFrame.resetProcessBar();
			} catch (e2) {
				try {
					parent.parent.parent.parent.topFrame.resetProcessBar();
				} catch (e3) {
				}
			}
		}
	}
}