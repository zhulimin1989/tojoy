/**
 * add by zhangmeng
 * 2013.11.22
 * 团队form表单保存
 */
var opType = parent.window.opType;
$(document).ready(function () {
	if (parent.window.name == 'id-awsui-win-frm-2013-frmaddressTeamDlg') {
		$("#buttom").show();
		$("#buttom").height(48);
	}
	if (opType != 'updateTeam') {
		var frmMainHei = parent.window.innerHeight + 18;
		if ($('#awsui-tabs .awsui-tabs-container', parent.window.document).length > 0) {
			frmMainHei = frmMainHei - 33;
		}
		$('#frmMain').css('height', frmMainHei + 'px');
		$(".scrolller_div").css("top", "0px");
	} else {
		$("#team_name").i18n({
			metadataType: "TEAM_NAME_",
			keyID: frmMain.team_id.value,
			uiType: 'input',
			appId: "_bpm.platform", //页面上有appId的input可以不用写
			sid: frmMain.sid.value //页面上有sid的input可以不用写
		});
	}
	if (frmMain.team_id.value.length == 0) {
		var rootDetpId = '';
		if (opType == 'addressAddTeam') {
			rootDetpId = "private";
		}
		var opt = {
			filter: {
				addressSetting: {
					title: 上级群组,
					range: "team",
					choiceType: "single",
					leafType: "team",
					rootDetpId: rootDetpId
				},
				sourceField: "TEAMNAME,TEAMID",
				targetField: "pname,pid"
			},
			inDialog: true
		};
		if ($.browser.isFirefox) {
			if (opType != 'updateTeam') {
			} else {
				$("#pname").width(511);
			}
		}
		if (opType == 'addTeam') {
			var parentId = parent.parent.parid;
			if (parentId.length > 10) {
				$('#pid').val(parentId);
				$('#pname').val(parent.parent.pteamName);
			} else {
				$("#pname").address(opt);
			}
		} else {
			$("#pname").address(opt);
		}
		var w = $("#team_name").width() - 6;
		if ($.browser.isFirefox) {
			w -= 7;
		}
		$("#pname").parent().width(w);
		$("#pname").parent().find("#awsui-placeholder-pname").width(w - 19);
	}
	if (parent.window.opType == 'addressAddTeam') {
		$('#goBack').show();
	}
	resize();
	$(window).resize(function () {
		resize();
	});
	$("#remove").off("click").on("click", function () {
		removeTeam();
	});
	$("#share").off("click").on("click", function () {
		openGradeSecurity();
	});
	if(isReadOnlyAppAuth){
		$("#buttom").hide();
		$("#orgExtendParamsBtn").hide();
		$("#first").find("tr").not(":last").each(function (index, item) {
			$(item).find("input").each(function (index1,item1){
				$(item1).attr("disabled","disabled");
			})
		});
		$(".aws_i18n_setting_holder").css("pointer-events","none");
	}
});

function removeTeam() {
	awsui.MessageBox.confirm(提示, 确定要删除吗, function () {
		awsui.ajax.request({
			url: './jd',
			method: 'POST',
			data: {
				sid: frmMain.sid.value,
				cmd: "CONSOLE_M_ORG_TEAM_REMOVE",
				team_id: frmMain.team_id.value == 0 ? "" : frmMain.team_id.value
			},
			ok: function (r) {
				parentTree = parent.parent.orgTree;
				var id = "AWS_NODE_RT_ID_Team";
				var node = parentTree.getNodeById(id);
				parent.parent.loadOrgTreeNode(node);
				parent.parent.$("#OrgListZone")[0].contentWindow.location.reload();
				parent.parent.$("div[index=" + frmMain.team_id.value + "]").find(".close").trigger("click");
			}
		});
	});
}

function openGradeSecurity() {
	var dlg = FrmDialog.open({
		title: 共享群组,
		width: 650,
		height: 430,
		url: "./w",
		data: {
			sid: frmMain.sid.value,
			cmd: "CLIENT_COMMON_AC_ACTION_OPEN",
			resourceId: frmMain.team_id.value == 0 ? "" : frmMain.team_id.value,
			resourceType: "platform.shareTeam"
		},
		buttons: [{
			text: 添加,
			cls: "blue",
			handler: function () {
				dlg.win().saveAC();
			}
		}, {
			text: 关闭,
			handler: function () {
				dlg.close();
			}
		}]
	});
}

//控制页面滚动条样式
function resize() {
	var winW = window.innerWidth;
	var winH = $('#tabs-panel', parent.window.document).height();
	$('#buttom').css('width', (winW - 34) + 'px');
	var hh = winH;
	if (opType == 'updateTeam') {
		winH = winH - 48
	}
	$('.scrolller_div').css('height', (winH) + 'px');
}

function saveTeam(pid) {
	if (checkSymbols(frmMain.team_name.value, false)) {
		$.simpleAlert(团队名称不允许包含特殊符号 + "<br/>" + 不能包含 + "|'\"。、，+*/%^=\\!&:;~`#<>$", "info", 2000, {
			model: true
		});
		return false;
	}
	if (frmMain.team_name.value.trim().length < 1) {
		$.simpleAlert(团队名称不允许为空, "info", 1000, {
			model: true
		});
		return false;
	}
	if(!orgExtendParams.saveValidata()){
		return false;
	}
	frmMain.member_user.value = $('#ext_member_user').val();
	var flag = 'update';
	if (frmMain.team_id.value == '') {
		flag = 'add';
	}
	var savePid = frmMain.pid.value;  //上级群组id
	if (opType == 'addressAddTeam') {
		awsui.ajax.request({
			type: "POST",
			url: "./jd",
			loadingText: 正在保存 + "...",
			data: {
				teamid: frmMain.team_id.value == 0 ? "" : frmMain.team_id.value,
				team_name: frmMain.team_name.value,
				pteam_id: savePid,
				teamDesc: frmMain.teamDesc.value,
				ext1: frmMain.extend1.value,
				ext2: frmMain.extend2.value,
				ext3: frmMain.extend3.value,
				ext4: frmMain.extend4.value,
				ext5: frmMain.extend5.value,
				sid: frmMain.sid.value,
				cmd: 'CLIENT_M_ORG_TEAM_MANAGER_ADDORUPDATE'
			},
			ok: function (r) {
				var teamId = r.data.teamId;
				frmMain.team_id.value = teamId;
				if (frmMain.member_user.value != '') {
					comAddUser(frmMain.sid.value, teamId, frmMain.member_user.value, flag);
				} else {
					$.simpleAlert(保存成功, 'ok');
				}
				$("#awsui-address-ext_member_user .deleteAll").click();
			},
			err: function (r) {
			}
		});
	} else {
		awsui.ajax.request({
			url: './jd',
			method: 'POST',
			loadingText: 正在保存 + "...",
			data: {
				sid: frmMain.sid.value,
				cmd: 'CONSOLE_M_ORG_TEAM_SAVE',
				team_id: frmMain.team_id.value == 0 ? "" : frmMain.team_id.value,
				team_name: frmMain.team_name.value,
				teamDesc: frmMain.teamDesc.value,
				pid: savePid,
				ext1: frmMain.extend1.value,
				ext2: frmMain.extend2.value,
				ext3: frmMain.extend3.value,
				ext4: frmMain.extend4.value,
				ext5: frmMain.extend5.value
			},
			ok: function (r) {
				var teamId = r.data.teamId;
				if (frmMain.member_user.value != '') {
					comAddUser(frmMain.sid.value, teamId, frmMain.member_user.value, '');
				} else {
					$.simpleAlert(保存成功, 'ok');
				}
				var parentTree;
				var pid = parent.parent.window.parid;
				if (frmMain.team_id.value == '') {
					//添加tree子节点
					parentTree = parent.parent.parent.orgTree;
					if (opType == 'updateTeam') {
						parentTree.addNode(r.data.data, parentTree.getNodeDomById('AWS_NODE_RT_ID_Team'), function () {
							parentTree.initStyles();
							parentTree.initIcon(r.data.data);
						});
					}
					parentTree.initEvent();
					//关闭dialog
					setTimeout(function () {   //pid  展开的树节点 对应的节点id值
						parent.parent.parent.OrgListZone.location = encodeURI("./w?sid=" + frmMain.sid.value + "&cmd=CONSOLE_M_ORG_TEAM_LIST&pid=" + pid);
					}, 600);
					//刷新团队列表
					//刷新组织树
					var id = "AWS_NODE_RT_ID_Team";
					var node = parentTree.getNodeById(id);
					parent.parent.parent.loadOrgTreeNode(node);
					parentTree.expandNode(parentTree.getNodeDomById('AWS_NODE_RT_ID_Team'), true);
					if (pid == '') {
						pid = 'public';
					}
					parentTree.expandNode(parentTree.getNodeDomById('AWS_NODE_OT_ID_' + pid), true);
					setTimeout(function () {
						parent.FrmDialog.close();
					}, 700);
				} else {
					$("#UpdateDate").val(r.data.updateDate);
					//刷新组织树
					parentTree = parent.parent.orgTree;
					var id = "AWS_NODE_RT_ID_Team";
					var node = parentTree.getNodeById(id);
					parent.parent.orgTab.setTitle(frmMain.team_id.value, frmMain.team_name.value);
					parent.parent.loadOrgTreeNode(node);
					var teamType = parent.teamType;
					parentTree.expandNode(parentTree.getNodeDomById('AWS_NODE_RT_ID_Team'), true);
					if (teamType == '1') {
						parentTree.expandNode(parentTree.getNodeDomById('AWS_NODE_OT_ID_private'), true);
					} else {
						parentTree.expandNode(parentTree.getNodeDomById('AWS_NODE_OT_ID_public'), true);
					}
				}
				$("#ext_member_user").val("").trigger("change");
			}
		});
	}
	return false;
}

function comAddUser(sid, teamId, member_user, opType) {
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		alert: false,
		data: {
			sid: frmMain.sid.value,
			cmd: 'CLIENT_M_ORG_TEAM_MANAGER_MEMBER_ADD',
			team_id: teamId,
			member_user: member_user
		},
		success: function (r) {
			if (r.result == "ok") {
				$.simpleAlert(r.msg, "ok", 1500, {
					callback: function () {
						$('#ext_member_user').val('').trigger("change");
						teamMemberGrid.awsGrid("refreshDataAndView");
						if (opType == 'add') {
							parent.window.location = encodeURI('./w?sid=' + frmMain.sid.value + '&cmd=CLIENT_M_ORG_TEAM_ADDRESS_OPEN&team_id=' + teamId + '&opType=addressAddTeam');
						}
					}
				})
				;
			}else{
				$.simpleAlert(r.msg, r.result);
			}
		}
	});
}

function goback() {
	$('#id-awsui-win-frm-2013-frmaddressTeamDlg', parent.parent.window.document)[0].src = './w?sid=' + frmMain.sid.value + '&cmd=CLIENT_M_ORG_TEAM_ADDRESS_MANAGER&flag=addressTeam';
	$('#id-awsui-win-frm-2013addressTeamDlg .dialog-button-wrap ', parent.parent.window.document).show();
}

function execMyCommand(form, mycmd) {
	form.cmd.value = mycmd;
	form.target = "_parent";
	disableAll(form);
	form.submit();
	return false;
}
