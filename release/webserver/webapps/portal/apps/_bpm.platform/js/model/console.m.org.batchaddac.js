function openBatchAc() {
	var selectionArray;
	var resourceId = "";
	if (window.roleGroupGrid != undefined) {
		selectionArray = roleGroupGrid.awsGrid("getSelectedRow");
		resourceId = selectionArray[0]["id"];
	} else if (window.companyGrid != undefined) {
		selectionArray = companyGrid.awsGrid("getSelectedRow");
		resourceId = selectionArray[0]["id"];
	} else if (window.navGrid != undefined) {
		selectionArray = navGrid.awsGrid("getSelectedRow");
		resourceId = selectionArray[0]["fullId"];
	} else if (window.$secGroupGrid != undefined) {
		selectionArray = $secGroupGrid.awsGrid("getSelectedRow");
		resourceId = selectionArray[0]["val"];
	} else if (window.vCompanyGrid != undefined) {
		selectionArray = vCompanyGrid.awsGrid("getSelectedRow");
		resourceId = selectionArray[0]["id"];
	} else if (window.departmentGrid != undefined) {
		selectionArray = departmentGrid.awsGrid("getSelectedRow");
		resourceId = selectionArray[0]["ID"].substring(5);
	} else if (window.voDepartmentGrid != undefined) {
		selectionArray = voDepartmentGrid.awsGrid("getSelectedRow");
		resourceId = selectionArray[0]["ID"].substring(5);
	}
	if (selectionArray.length == 0) {
		$.simpleAlert("请至少选择一条数据");
		return;
	}
	$("#actype").val("batchAC");
	FrmDialog.open({
		title: "二级管理员",
		width: getWidthOfContentWin(),
		height: getHeightOfContentWin(),
		url: "./w",
		id: "openAc",
		data: {
			sid: $("#sid").val(),
			cmd: "CLIENT_COMMON_AC_ACTION_OPEN",
			resourceId: resourceId,
			resourceType: resourceType
		},
		buttons: [{
			text: "添加",
			cls: "blue",
			handler: function () {
				FrmDialog.win().saveAC();
			}
		}, {
			text: "关闭",
			handler: function () {
				FrmDialog.close();
				$("#actype").val("");
			}
		}]
	});
}

function changeACAfter(data) {
	if ($("#actype").val() == "batchAC") {
		var selectionArray;
		var resourceIds = "";
		if (window.roleGroupGrid != undefined) {
			selectionArray = roleGroupGrid.awsGrid("getSelectedRow");
			if (selectionArray.length > 1) {
				for (var i = 1; i < selectionArray.length; i++) {
					resourceIds += selectionArray[i]["id"] + ",";
				}
				if (resourceIds.length > 0) {
					resourceIds = resourceIds.substring(0, resourceIds.length - 1);
				}
			}
		} else if (window.companyGrid != undefined) {
			selectionArray = companyGrid.awsGrid("getSelectedRow");
			if (selectionArray.length > 1) {
				for (var i = 1; i < selectionArray.length; i++) {
					resourceIds += selectionArray[i]["id"] + ",";
				}
				if (resourceIds.length > 0) {
					resourceIds = resourceIds.substring(0, resourceIds.length - 1);
				}
			}
		} else if (window.navGrid != undefined) {
			selectionArray = navGrid.awsGrid("getSelectedRow");
			if (selectionArray.length > 1) {
				for (var i = 1; i < selectionArray.length; i++) {
					resourceIds += selectionArray[i]["fullId"] + ",";
				}
				if (resourceIds.length > 0) {
					resourceIds = resourceIds.substring(0, resourceIds.length - 1);
				}
			}
		} else if (window.$secGroupGrid != undefined) {
			selectionArray = $secGroupGrid.awsGrid("getSelectedRow");
			if (selectionArray.length > 1) {
				for (var i = 1; i < selectionArray.length; i++) {
					resourceIds += selectionArray[i]["val"] + ",";
				}
				if (resourceIds.length > 0) {
					resourceIds = resourceIds.substring(0, resourceIds.length - 1);
				}
			}
		} else if (window.vCompanyGrid != undefined) {
			selectionArray = vCompanyGrid.awsGrid("getSelectedRow");
			if (selectionArray.length > 1) {
				for (var i = 1; i < selectionArray.length; i++) {
					resourceIds += selectionArray[i]["id"] + ",";
				}
				if (resourceIds.length > 0) {
					resourceIds = resourceIds.substring(0, resourceIds.length - 1);
				}
			}
		} else if (window.departmentGrid != undefined) {
			selectionArray = departmentGrid.awsGrid("getSelectedRow");
			if (selectionArray.length > 1) {
				for (var i = 1; i < selectionArray.length; i++) {
					resourceIds += selectionArray[i]["ID"].substring(5) + ",";
				}
				if (resourceIds.length > 0) {
					resourceIds = resourceIds.substring(0, resourceIds.length - 1);
				}
			}
		} else if (window.voDepartmentGrid != undefined) {
			selectionArray = voDepartmentGrid.awsGrid("getSelectedRow");
			if (selectionArray.length > 1) {
				for (var i = 1; i < selectionArray.length; i++) {
					resourceIds += selectionArray[i]["ID"].substring(5) + ",";
				}
				if (resourceIds.length > 0) {
					resourceIds = resourceIds.substring(0, resourceIds.length - 1);
				}
			}
		}
		awsui.ajax.request({
			url: './jd',
			method: 'POST',
			dataType: 'json',
			data: {
				sid: $("#sid").val(),
				cmd: "CONSOLE_M_ORG_BATCHADDAC",
				resourceIds: resourceIds,
				data: awsui.encode(data),
				resourceType: resourceType
			},
			ok: function (r) {
				$.simpleAlert("批量重设成功", "ok");
			},
			err: function (r) {
			}
		});
	}
}
