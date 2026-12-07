$(document).ready(function () {
	if (frmMain.user_id.value == 0) {
		$(".width_td").attr("colspan", 6);
		$(".width_td_uid").attr("colspan", 3);
	}
	if (frmMain.roleId.value.length == 0) {
		$(".roleTypeLabel").text(角色岗位);
		$("#tool").css({
			display: "none"
		});
		$(".awsui-toolbar").next().hide();
		$("#canlendar").css({
			display: "none"
		});
		$("#userIp").css({
			display: "none"
		});
		if ($(".awsui-select-span").width() < 120) {
			$(".awsui-select-span").css("width", "120px");
			$(".awsui-select-span select").css("width", "128px");
			$(".awsui-select-span span").css("width", "113px");
			// $(".awsui-buttonedit-wrap
			// .awsui-buttonedit").css("padding-right", "4px");
			// $(".awsui-buttonedit-wrap .awsui-buttonedit-search").css("left",
			// "102px");
		}
	}else{
		if(frmMain.roleType.value =="0"){
			$(".roleTypeLabel").text("角色");
		}else if(frmMain.roleType.value=="1"){
			$(".roleTypeLabel").text("岗位");
		}
	}
	var workcal = $('#workcanlendar').select2({
		multiple: false,
		width: '100%',
		data: workCalendarDatas,
		allowClear: true,
		placeholder: 请选择
	});
	$('#workcanlendar').val(workCalendarDefaultData).trigger("change");
	if (frmMain.user_id.value == "") {
		$("#save").css("display", "");
		$("#initPwd").css("display", "none");
		$("#disable").css("display", "none");
		$("#unDisabledUser").css("display", "none");
	} else {
		if (frmMain.isDisabled.value == "false") {
			$("#unDisabledUser").css("display", "none");
		} else {
			$("#save").css("display", "none");
			$("#initPwd").css("display", "none");
			$("#disable").css("display", "none");
			$("#workcanlendar").attr("disabled", true);
			$("#roleName").attr("disabled", "disabled");
			$("select[name=timeZoneId]").attr("disabled", "disabled");
		}
	}
	var securityUserType = $("#securityUserType").val();
	if (parent.isReadOnly) {
		$("#tool").css({
			display: "none"
		});
		$(".awsui-toolbar").next().hide();
		$(".txt").addClass("disable").attr("readonly", "readonly");
		$(".awsui-select").attr("disabled", "true");
		$("#workcanlendar").attr("disabled", true);
		$("select[name=timeZoneId]").attr("disabled", "disabled");
		$("#viewDiv").find("a").attr("onclick", "");
		$("#viewDiv").find("a").attr("awsui-qtip", "");
		$("#viewDiv").find("a").attr("title", "");
		$("#viewDiv").find("a").css("cursor", "default");
		$(".aws-i18n-icon").hide();
	} else {
		if (frmMain.user_id.value != "") {
			$("#tool").css({
				display: "block"
			});
		}
		if (securityUserType != "sys") {
			if (frmMain.isDisabled.value == "false") {
				$("#roleName").buttonedit({
					onClick: openRoleWin
				});
			}
		}
		if (securityUserType == "sec") {
			$(".txt").addClass("disable").attr("readonly", "readonly");
			// $(".awsui-select").attr("disabled", "true");
			$("#initPwd").hide();
			$("#disable").hide();
			$("#unDisabledUser").hide();
			$("#workcanlendar").attr("disabled", true)
		}
	}
	setTimeout(function () {
		if (!isUpdateSec) {
			$("#securityLevel").attr("disabled", "true");
		} else {
			$("#securityLevel").removeAttr("disabled").removeClass("disable");
			$("#securityLevel").parent().removeClass("disable");
		}
	}, 300);
	//系统管理员拥有初始化密码的功能
	if (frmMain.user_id.value != "") {
		if (securityUserType.length > 0) {
			if (securityUserType == 'sys') {
				$("#initPwd").show();
			} else {
				$("#initPwd").hide();
			}
		} else {
			$("#initPwd").show();
		}
	}
	try {
		if (parent.parent.$("#versionState").val() == "design") {
			$("#initPwd").hide();
		}
	} catch (e) {
	}
	if (orgIdentityManagedByThird) {
		$("#disable,#unDisabledUser,#initPwd").remove();
	}
	if (frmMain.isDisabled.value == "true") {
		$("#initPwd").hide();
		$("input[name^=extend]").attr("disabled", true);
	}
	$("#workcanlendar_Tip").width($("input[name=userName]").width() + 8);
	$(window).on('resize', function (e) {
		$("#workcanlendar_Tip").width($("input[name=userName]").width() + 8);
		$('select[name=isManager]').next().css("width", $("input[name=uid]").width() + 10);
		$('select[name=isManager]').css("width", $("input[name=uid]").width());
		$('#roleName').css("width", $("input[name=uid]").width() - 23);
		$('#roleName').parent().css("width", $("input[name=uid]").width() - 20);
		$('select[name=isManager]').prev().css("width", $("input[name=uid]").width() - 10);
		$("#workcanlendar").next().css("width", $("input[name=uid]").width() + 10);
		$("select[name=isSingleLogin]").parent().css("width", $("input[name=userIp]").width());
		$('select[name=isSingleLogin]').css("width", $("input[name=userIp]").width() - 23);
		$('select[name=isSingleLogin]').prev().css("width", $("input[name=userIp]").width() - 16);
		$("select[name=timeZoneId]").next().css("width", $("input[name=uid]").width() + 10);
		$("#securityLevel").parent().css("width", $("input[name=userIp]").width());
		$("#securityLevel").css("width", $("input[name=userIp]").width() - 23);
		$("#securityLevel").prev().css("width", $("input[name=userIp]").width() - 16);
		setTimeout(function () {
			$("#userName").css("width", $("input[name=uid]").width() - 15);
			$("#userName").parent().css("width", $("input[name=uid]").width() + 10);
			$("#userName").next().css("left", $("input[name=uid]").width() - 15);
		}, 500)
	
	});
	$("#workcanlendar").next().css("width", $("input[name=uid]").width() + 10);
	$("select[name=isSingleLogin]").parent().css("width", $("input[name=userIp]").width());
	var closed = $("#Closed").switchButton({
		swwidth: 100,
		color: "red",
		secondaryColor: "green",
		ontext: 注销,
		offtext: 有效,
		onColor: "#ffffff",
		offColor: "#ffffff"
	});
	if (isClosed) {
		if ($("#orgExtendParamsBtn") != undefined) {
			$("#orgExtendParamsBtn").css('display', 'none');
		}
	}
	var deptOpt = {
		width: (frmMain.user_id.value == "" ? ($("input#userName").width() + 10) : ($("input[name=uid]").width() + 10))
	};
	$("select[name='isManager']").select2(deptOpt);
	
	TimeZone();
});

function openRoleDialog() {
	parent.parent.openRoleDialog();
	// parent.
}

// modify by zhangmeng
var ars;

// 设置角色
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
	window
		.open(
			'../commons/img/waiting.gif',
			newSystem,
			getWindowMaxSize()
			+ 'location=no,menubar=no,toolbar=no,status=no,directories=no,scrollbars=no,resizable=no');
	form.target = newSystem;
	form.submit();
	return false;
}

function saveUser() {
	var validate = /^[a-zA-Z0-9_\.\-@\u4e00-\u9fa5]+$/;
	if (frmMain.uid.value.trim().length < 1) {
		$.simpleAlert(帐户不允许为空, "info", 1000, {
			model: true
		});
		return false;
	}
	if (frmMain.userName.value.trim().length < 1) {
		$.simpleAlert(姓名不允许为空, "info", 1000, {
			model: true
		});
		return false;
	}
	if (frmMain.roleName.value.length < 1) {
		$.simpleAlert(角色不允许为空, "info", 1000, {
			model: true
		});
		return false;
	}
	if (!validate.test(frmMain.uid.value)) {
		$.simpleAlert(账户不允许包含特殊符号 + "<br/>" + 只能包含字母数字汉字英文半角的句点减号下划线, "info",
			3000, {
				model: true
			});
		return false;
	}
	if (orgCheckSymbols(frmMain.userName.value, true)) { //55026 用户名称字符过滤，之前的过滤方法没有生效。
		$.simpleAlert(姓名不允许包含特殊符号 + "<br/>" + 不能包含 + "|?\"。、，+/^\\!~<>$", "info", 2000, {
			model: true
		});
		return false;
	}
	if (frmMain.email.value.length > 0
		&& !validateEmail(邮箱, frmMain.email.value)) {
		return false;
	}
	if (!orgExtendParams.saveValidata()) {
		return false;
	}
	try {
		parent.parent.disableAll();
	} catch (e) {
	}
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		dataType: "JSON",
		loadingText: 正在保存 + "...",
		data: {
			sid: frmMain.sid.value,
			cmd: 'CONSOLE_M_ORG_USER_SAVE',
			companyId: frmMain.companyId.value,
			departmentId: frmMain.departmentId.value,
			user_id: frmMain.user_id.value == 0 ? "" : frmMain.user_id.value,
			uid: frmMain.uid.value,
			userName: frmMain.userName.value,
			roleId: frmMain.roleId.value,
			isManager: frmMain.isManager.value,
			userNo: frmMain.userNo.value,
			officeTel: frmMain.officeTel.value,
			officeFax: frmMain.officeFax.value,
			homeTel: '',
			mobile: frmMain.mobile.value,
			email: frmMain.email.value,
			userIp: frmMain.userIp.value,
			isSingleLogin: frmMain.isSingleLogin.value,
			extend1: frmMain.extend1.value,
			extend2: frmMain.extend2.value,
			positionLayer: frmMain.positionLayer.value,
			positionNo: frmMain.positionNo.value,
			positionName: frmMain.positionName.value,
			extend3: frmMain.extend3.value,
			extend4: frmMain.extend4.value,
			extend5: frmMain.extend5.value,
			workcanlendar: frmMain.workcanlendar != null ? frmMain.workcanlendar.value : "",
			securityLevel: $("#securityLevel").val(),
			reportTo: frmMain.reportTo.value,
			timeZoneId: frmMain.timeZoneId.value
		},
		success: function (r) {
			// 如果是新增，重新定位页面至新增页面
			var parentTree;
			if (frmMain.user_id.value == 0) {
				// 添加tree节点
				if (r.result == "ok") {
					parentTree = parent.parent.parent.orgTree;
					parentTree.addNode((r.data.data), parentTree
							.getNodeDomById('AWS_NODE_RT_ID_Org'),
						function () {
							parentTree.initStyles();
							parentTree.initIcon(r.data.data);
						});
					parentTree.initEvent();
					var id = "AWS_NODE_OD_ID_"
						+ frmMain.departmentId.value;
					var node = parentTree.getNodeById(id);
					if (node != undefined) {
						parentTree = parent.parent.parent
							.loadOrgTreeNode(node);
					}
					// 刷新表格
					parent.parent.departmentGrid
						.awsGrid("refreshDataAndView");
					parent.parent.window.location = encodeURI("./w?sid="
						+ frmMain.sid.value
						+ "&cmd=CONSOLE_M_ORG_DEPT_LIST&boxType="
						+ parent.parent.document
							.getElementById("boxType").value
						+ "&companyId="
						+ frmMain.companyId.value
						+ "&parentId="
						+ parent.parent.document
							.getElementById("parentId").value);
					parent.parent.FrmDialog.close();
				}
			} else {
				// 修改时刷新树节点
				var id = "AWS_NODE_OD_ID_" + frmMain.departmentId.value;
				var node = parent.parent.orgTree.getNodeById(id);
				if (node != undefined) {
					parentTree = parent.parent.loadOrgTreeNode(node);
				}
				parent.parent.orgTab.setTitle(frmMain.user_id.value,
					frmMain.userName.value);
				setTimeout(function () {// 刷新user表单
					parent.window.location = encodeURI("./w?sid="
						+ frmMain.sid.value
						+ "&cmd=CONSOLE_M_ORG_USER_OPEN&user_id="
						+ frmMain.user_id.value
						+ "&select_company="
						+ frmMain.companyId.value + "&select_dept="
						+ frmMain.departmentId.value);
				}, 500);
			}
			if (r.result != "ok") {
				parent.parent.enableAll();
				parent.enableAll();
			}
		}
	});
}

// 初始化密码
function initPwd() {
	awsui.MessageBox.confirm(提示, 确认重新初始化用户登录口令吗 + "?<br\>" + 初始化后的登录口令为 + ":"
		+ frmMain.pwdDefault.value, function () {
		btnActionHandle("CONSOLE_M_ORG_USER_PASSWORD_INIT", true);
	});
}

// 注销帐户
function disableUser() {
	if (frmMain.user_id.value == "196") {
		$.simpleAlert("<b>" + 超级管理员 + "</b>" + 帐户不能被注销, "error", 2000, {
			model: true
		});
		return;
	}
	awsui.MessageBox.confirm(提示, 确认要注销吗 + "<br\>" + 注销后系统会保留全部有关数据 + "，" + 但该账户将不能再次登录系统,
		function () {
			btnActionHandle("CONSOLE_M_ORG_USER_DISABLE", true);
		});
}

// 激活帐户
function unDisableUser() {
	awsui.MessageBox.confirm(提示, 确认要激活吗 + "<br\>" + 激活后该账户将可重新正常登录系统, function () {
		btnActionHandle("CONSOLE_M_ORG_USER_UNDISABLE", true);
	});
}

function btnActionHandle(cmd, flag) {
	if (flag) {
		awsui.ajax.request({
			url: './jd',
			method: 'POST',
			dataType: "JSON",
			data: {
				sid: frmMain.sid.value,
				cmd: cmd,
				companyId: frmMain.companyId.value,
				departmentId: frmMain.departmentId.value,
				user_id: frmMain.user_id.value
			}, // end params
			ok: function (r) {
				// 增加导航树的节点
				parent.window.location = encodeURI("./w?sid="
					+ frmMain.sid.value
					+ "&cmd=CONSOLE_M_ORG_USER_OPEN&user_id="
					+ frmMain.user_id.value + "&select_company="
					+ frmMain.companyId.value + "&select_dept="
					+ frmMain.departmentId.value);
			}
		});
	}
}

/**
 * 帐户中英文校验
 *
 * @param {}
 *                temps
 * @return {Boolean}
 */
function validateUser(temps) {
	var p1 = /[a-zA-Z0-9-_,\.@]/;
	var p2 = /[\u4e00-\u9fa5]/;
	var str_array = new Array();
	for (var i = 0; i < temps.length; i++) {
		str_array[i] = temps.substring(i, i + 1);
	}
	for (var i = 0; i < str_array.length; i++) {
		var temp = str_array[i];
		if (!p1.test(temp) && !p2.test(temp)) {
			$.simpleAlert(帐户包含不支持字符 + '：' + temp, 'info', 2000, {
				model: true
			});
			return false;
		}
	}
	return true;
}

/**
 * 打开当前人员头像，编辑窗口
 */
function openShutPhotoWindow() {
	openUploadLogoDialog(frmMain.uid.value, frmMain.user_id.value, photoURL);
}

// 打开角色
function openRoleWin() {
	try {
		parent.parent.disableAll();
	} catch (e) {
	}
	var dHeight = frmMain.user_id.value.length == 0 ? 520 : 600;
	var dWidth = frmMain.user_id.value.length == 0 ? 320 : 400;
	var winWidth = frmMain.user_id.value.length == 0 ? 220 : 295;
	var html = "<div id='settingRole' title='" + 选择角色岗位 + "' style='width:"
		+ dHeight
		+ "px;height:"
		+ dWidth
		+ "px;display:none;'><div id='content' class='dlg-content' style='height:"
		+ winWidth
		+ "px;'>"
		+ "<iframe name='roleDialog' id='roleDialog'  frameborder=0 style='width:100%;height:100%;'   src=''></iframe></div></div>";
	$("#displayArea").append(html);
	url = './w?sid=' + frmMain.sid.value
		+ '&cmd=CONSOLE_M_ORG_ROLES_SELECT&isMultiple=false';
	$("#roleDialog").attr("src", url);
	window.openRoleWinCallback = function (selectNode) {
		try {
			parent.parent.enableAll();
		} catch (e) {
		}
		var selectNode = $("#roleDialog")[0].contentWindow.roleTree
			.getSelectedNode();
		if (selectNode != null) {
			$("#roleDialog")[0].contentWindow
				.mouseDown(selectNode);
			$("#settingRole").dialog("close");
			if(selectNode.roleType=="0"){
				$(".roleTypeLabel").text("角色");
			}else if(selectNode.roleType=="1"){
				$(".roleTypeLabel").text("岗位");
			}
		}
	}
	$("#settingRole")
		.dialog(
			{
				title: 选择角色岗位,
				buttons: [
					{
						text: 关闭,
						handler: function () {
							try {
								parent.parent.enableAll();
							} catch (e) {
							}
							$("#settingRole").dialog("close");
						}
					}],
				onClose: function () {
					try {
						parent.parent.enableAll();
					} catch (e) {
					}
				}
			});
}

function CloseRoleWin() {
	$("#settingRole").dialog("close");
}

function TimeZone() {
	var opt = {
		placeholder: "请选择...",
		allowClear: true,
		width: (frmMain.user_id.value == "" ? ($("input#userName").width() + 10) : ($("input[name=uid]").width() + 10))
	}
	$("#timeZoneId").css("width", "100%");
	/*var width;
	if ($.browser.isFirefox) {
		width = $("#timeZoneId").width() + 37;
	} else {
		width = $("#timeZoneId").width() + 12;
	}
	$("#timeZoneId").css("width", width);*/
	if ($("#timeZoneId").length == 0) {
		$("#timeZoneTd").css("color", "#b3b3b3");
	} else {
		$("#timeZoneId").select2(opt);
	}
}
