/**
 * add by zhangmeng 2013-12-12
 *
 * @type
 */
$(document).ready(function () {
	if (isNew) {
		var options = {
			filter: {
				addressType: "user",
				isAdvMode: true,
				addressSetting: {
					range: "department|position|role|team",
					delimiter: " ",
					choiceType: "single",
					leafType: "user"
				},
				sourceField: "UID",
				targetField: "uid"
			}
		};
		$("#uid").address(options);
	}
	if (isDeptWriteMaster != "true") {
		$(".awsui-toolbar").hide();
		$(".awsui-toolbar").next().hide();
	}
	var securityUserType = $("#securityUserType").val();
	if (securityUserType != "sys") {
		$("#roleName").buttonedit({
			onClick: function () {
				openRoleWin();
			}
		});
	}
	if (frmMain.roleId.value.length == 0) {
		$(".roleTypeLabel").text(角色岗位);
		$("#tool").css({
			display: "none"
		});
		$(".awsui-toolbar").next().hide();
	} else {
		if (frmMain.roleType.value == "0") {
			$(".roleTypeLabel").text("角色");
		} else if (frmMain.roleType.value == "1") {
			$(".roleTypeLabel").text("岗位");
		}
	}
	new LiveSearch("uid", frmMain.sid.value, {
		shortUid: true,
		useFilter: true
	});
	if (user_id == "" || user_id == null) {
		var options = {
			filter: {
				"addressSetting": {
					"choiceType": "single",
					"delimiter": " ",
					"filterClass": "",
					"isDisplayMap": false,
					"isDisplayOtherMap": false,
					"layerFrom": "",
					"layerTo": "",
					"leafType": "user",
					"range": "department",
					"rootDetpId": ""
				},
				"addressType": "user",
				"isAdvMode": true,
				"sourceField": "UID",
				"targetField": "uid"
			}
		};
		$("#uid").address(options);
		$("#entryTr").hide();
	}
	var opt = {};
	$("select[name=isManager]").select2(opt);
});

// add a user
function execMyCommand2(form, mycmd) {
	form.cmd.value = mycmd;
	form.user_id.value = 0;
	form.target = "_self";
	disableAll(form);
	form.submit();
	return false;
}

function fingerWin(form, mycmd, userId) {
	form.cmd.value = mycmd;
	form.userId.value = userId;
	var newSystem = getNewTarget();
	window.open('../commons/wait.htm', newSystem, getWindowMaxSize() + 'location=no,menubar=no,toolbar=no,status=no,directories=no,scrollbars=no,resizable=no');
	form.target = newSystem;
	form.submit();
	return false;
}

function openmailtree(mail_target) {
	var metaDataMapUUID = '<range>ORG</range><selector>OPTION</selector><root></root><sourceField>ORGUSER.sUID</sourceField><targetField>' + mail_target + '</targetField><leafType>USER</leafType><layer>|</layer><filterClass></filterClass>';
	var url = encodeURI('./w?sid=' + frmMain.sid.value + '&cmd=CLIENT_UI_ADVANCEADDRESS_OPEN&groupstyle=0&mail_user=&metaDataMapUUID=' + metaDataMapUUID);
	window.open(url, '_blank', 'left=350,top=50,width=360,height=380,location=no,menubar=no,toolbar=no,status=no,directories=no,scrollbars=no,resizable=no');
	return false;
}

/**
 * 帐户中英文校验
 *
 * @param {}
 *            temps
 * @return {Boolean}
 */
function validateUser(temps) {
	var p1 = /[a-zA-Z0-9-,]/;
	var p2 = /[\u4e00-\u9fa5]/;
	var str_array = new Array();
	for (var i = 0; i < temps.length; i++) {
		str_array[i] = temps.substring(i, i + 1);
	}
	for (var i = 0; i < str_array.length; i++) {
		var temp = str_array[i];
		if (!p1.test(temp) && !p2.test(temp)) {
			$.simpleAlert('帐户包含不支持字符:' + temp, "info", 1000, {
				model: true
			});
			return false;
		}
	}
	return true;
}

// -----------------------------------------
// 设置角色 add by zhangnmeng
//打开角色
function openRoleWin() {
	try {
		parent.disableAll();
	} catch (e) {
	}
	var dHeight = frmMain.roleId.value.length == 0 ? 550 : 600;
	var dWidth = frmMain.roleId.value.length == 0 ? 320 : 400;
	var winWidth = frmMain.roleId.value.length == 0 ? 220 : 295;
	var html = "<div id='settingRole' title='选择角色' style='width:" + dHeight + "px;height:" + dWidth + "px;display:none;'><div id='content' class='dlg-content awsui-ux' style='height:" + winWidth + "px;'>" + "<iframe name='roleDialog' id='roleDialog'  frameborder=0 style='width:100%;height:100%;'   src=''></iframe></div></div>";
	$("#displayArea").append(html);
	url = './w?sid=' + frmMain.sid.value + '&cmd=CONSOLE_M_ORG_ROLES_SELECT';
	$("#roleDialog").attr("src", url);
	window.openRoleWinCallback = function (selectNode){
		try {
			parent.enableAll();
		} catch (e) {
		}
		var selectNode = $("#roleDialog")[0].contentWindow.roleTree.getSelectedNode();
		if (selectNode != null) {
			$("#roleDialog")[0].contentWindow.mouseDown(selectNode);
			$("#settingRole").dialog("close");
			if (selectNode.roleType == "0") {
				$(".roleTypeLabel").text("角色");
			} else if (selectNode.roleType == "1") {
				$(".roleTypeLabel").text("岗位");
			}
		}
	}
	$("#settingRole").dialog({
		buttons: [{
			text: '关闭',
			handler: function () {
				try {
					parent.enableAll();
				} catch (e) {
				}
				$("#settingRole").dialog("close");
			}
		}],
		onClose: function () {
			try {
				parent.enableAll();
			} catch (e) {
			}
		}
	});
}

function CloseRoleWin() {
	$("#settingRole").dialog("close");
}

function saveVoUser() {
	if (frmMain.uid.value == "") {
		$.simpleAlert("请选择一个账户", "info", 1000, {
			model: true
		});
		return false;
	}
	/** ********************************************** */
	if (frmMain.roleId.value.trim().length < 1) {
		$.simpleAlert("[角色/岗位]不允许为空", "info", 1000, {
			model: true
		});
		return false;
	}
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		alert: false,
		data: {
			sid: frmMain.sid.value,
			cmd: 'CONSOLE_M_ORG_V_USER_SAVE',
			companyId: frmMain.companyId.value,
			departmentId: frmMain.departmentId.value,
			user_id: frmMain.user_id.value == 0 ? "" : frmMain.user_id.value,
			uid: frmMain.uid.value,
			roleId: frmMain.roleId.value,
			isManager: frmMain.isManager.value,
			ext1: frmMain.ext1.value,
			ext2: frmMain.ext2.value,
			ext3: frmMain.ext3.value,
			ext4: frmMain.ext4.value,
			ext5: frmMain.ext5.value
		},
		success: function (r) {
			//r = awsui.decode(r);
			if (r.msg.indexOf("不是合法的AWS账户") > -1) {
				$.simpleAlert(r.msg, "info", 1000, {
					model: true
				});
			} else {
				$.simpleAlert(r.msg, r.result, 2000, {
					model: true
				});
			}
			if (r.result = "ok") {
				// 刷新树
				// 如果是新增，重新定位页面至新增页面
				var parentTree = parent.orgTree;
				if (frmMain.user_id.value == 0) {
					parentTree = parent.parent.orgTree;
					parentTree.addNode(r.data.data, parentTree.getNodeDomById('AWS_NODE_VRT_ID_VOrg'), function () {
						parentTree.initStyles();
						parentTree.initIcon(r.data.data);
					});
					parentTree.initEvent();
					var id = "AWS_NODE_VD_ID_" + frmMain.departmentId.value;
					var node = parentTree.getNodeById(id);
					if (node != undefined) {
						parentTree = parent.parent.loadOrgTreeNode(node);
					}
					// 刷新表格
					parent.voDepartmentGrid.awsGrid("refreshDataAndView");
					setTimeout(function () {
						parent.window.location = encodeURI("./w?sid=" + frmMain.sid.value + "&cmd=CONSOLE_M_ORG_V_DEPARTMENT_LIST&parentId=" + frmMain.departmentId.value + "&companyId=" + frmMain.companyId.value);
						parent.FrmDialog.close();
					}, 2000);
				} else {
					parentTree.initEvent();
					var id = "AWS_NODE_VD_ID_" + frmMain.departmentId.value;
					var node = parentTree.getNodeById(id);
					if (node != undefined) {
						parentTree = parent.loadOrgTreeNode(node);
					}
				}
			}
		}
	});
}

function openUserTab(id, d, c, isM, name) {
	var setting = {
		item: {
			title: name,
			index: id
		},
		contextMenu: true,
		contextMenuTarget: "contextMenu1",
		close: true
	};
	var htmlSrc = "./w?sid=" + frmMain.sid.value + "&cmd=CONSOLE_M_ORG_USER_OPEN&user_id=" + id + "&select_company=" + c + "&select_dept=" + d;
	html = $("<iframe index='" + id + "' frameborder='0' height='100%' width='100%' class='awsui-layout-iframe' src='" + htmlSrc + "'></iframe>").appendTo(parent.orgTab.tabContentPanel);
	parent.orgTab.addTab(setting);
}