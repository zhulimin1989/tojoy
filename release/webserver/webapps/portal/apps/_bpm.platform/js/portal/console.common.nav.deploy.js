$(function () {
	if (isReadOnlyAppAuth) {
		$(".add-cls").remove();
		parent.$(".button.blue").remove();
	}
	$("#sysname").on("change", loadMenu);
	loadSecurity();
	$("#add_sys").click(create_sys);
	$("#add_dir").click(create_dir);
	try {
		parent.$("#BTN_Extend_Action").show();
		parent.$("#BTN_Extend_Action").html(部署);
	} catch (e) {
	}
});
var isCreateSys = false;
function create_sys() {
	if (!isManager) {
		$.simpleAlert("无法添加子系统<br/>没有该应用的维护权限，请先在开发小组中进行授权");
		return false;
	}
	$("#t_name").val("");// 清空输入框
	if (parent.openDeploy9521) {
		parent.openDeploy9521.exec("toDisableBtn", true);
	}
	$("#dlg").dialog({
		title: 新建子系统,
		onClose: function () {
			if (parent.openDeploy9521) {
				parent.openDeploy9521.exec("toDisableBtn", false);
			}
		},
		buttons: [{
			text: 确定, cls: "blue", handler: function () {
				if (!check()) {
					return;
				}
				disableAll();
				var ownerAppId = frmMain.appId.value;
				awsui.ajax.request({
					data: {
						id: "",
						sid: $("#sid").val(),
						cmd: "CLIENT_P_NAV_DESIGN_SYSTEM_SAVE",
						linkUrl: "/",
						isActivity: "1",
						workTarget: "mainFrame",
						appid: ownerAppId,
						icon16: appIcon,
						icon64: appIcon64,
						icon96: appIcon96,
						systemName: $("#t_name").val()
					},
					ok: function (r) {
						enableAll();
						$('#sysname').append($('<option>', {
							value: r.data.id,
							text: r.data.name
						}));
						$("#sysname").customSelect(r.data.id);
						loadMenu();
						isCreateSys = true;
						$("#dlg").dialog("close");
					}
				});
			}
		}]
	});
}

function check() {
	var t_n = $("#t_name").val();
	if (t_n == "") {
		$.simpleAlert('[' + 名称 + ']' + 不允许为空, 'info');
		return false;
	}
	if (!validateLengthAndSpace(名称, t_n)) {
		return false;
	}
	if (!validateLengthAndSpace(名称, t_n, 120, true, false)) {
		return false;
	}
	if ($.trim(t_n) != t_n) {
		$.simpleAlert('[' + 名称 + ']' + 不允许两端包含空格, 'info');
		return false;
	}
	return true;
}

var isCreateDir = false;

function create_dir() {
	if ($("#sysname").val() == "") {
		$.simpleAlert(请选择子系统);
		return;
	}
	if (!isManager) {
		$.simpleAlert("无法添加目录<br/>没有该应用的维护权限，请先在开发小组中进行授权");
		return false;
	}
	$("#t_name").val("");// 清空输入框
	if(parent.openDeploy9521){
		parent.openDeploy9521.exec("toDisableBtn",true);
	}
	$("#dlg").dialog({
		title: 新建目录,
		onClose : function(){
			if(parent.openDeploy9521){
				parent.openDeploy9521.exec("toDisableBtn",false);
			}
		},
		buttons: [{
			text: 确定, cls: "blue", handler: function () {
				if (!check()) {
					return;
				}
				disableAll();
				var ownerAppId = frmMain.appId.value;
				awsui.ajax.request({
					data: {
						id: "",
						sid: $("#sid").val(),
						cmd: "CLIENT_P_NAV_DESIGN_DIRECTORY_SAVE",
						systemId: $("#sysname").val(),
						directoryTarget: "mainFrame",
						directoryName: $("#t_name").val(),
						appid: ownerAppId,
						isActivity: "1",
						directoryUrl: "/"
					},
					ok: function (r) {
						enableAll();
						$('#menuname').append($('<option>', {
							value: r.data.id,
							text: r.data.name
						}));
						$("#menuname").customSelect(r.data.id);
						isCreateDir = true;
						$("#dlg").dialog("close");
					}
				});
			}
		}]
	});
}

function loadSecurity() {
	//授权url
	var id = frmMain.functionId.value == "" ? frmMain.directoryId.value : frmMain.functionId.value;
	var securityUrl = './w?sid=' + $("#sid").val() + '&cmd=CLIENT_M_COMMON_SECURITYGROUP_OPEN&permissionType=nav&id=' + id;
	$("#security").attr("src", securityUrl);
}

function loadImg(o) {
	var imgsrc = o.target.value;
	$("#imgshow").attr("src", imgsrc);
	refreshIcon();
}

function refreshIcon() {
	if ($("#icon").val().length == 0) {
		$("#imgshow").hide();
	} else {
		$("#imgshow").show();
	}
}

var FUNC_DEPLOY_WIN_KEY = "FUNC_DEPLOY_WIN_KEY";

function ok() {
	deployFunction();
}

function deployFunction() {
	if (deployLayer == 2) {
		if (parent.openDeploy9521) {
			parent.openDeploy9521.exec("loading", false);
			parent.openDeploy9521.exec("showMessage", "success", "部署成功");
			parent.openDeploy9521.exec("toClose");
			if (parent.openDeploy9521.guide) {
				window.parent.parent['onRenderIntroStep34']();
			}
		} else {
			$.simpleAlert("部署成功", "info", 2000);
			parent.enableAll();
			if (parent.FrmDialog.get("deploy")) {//部署
				try {
					var index = $("#awsui-tabs .awsui-tabs-items.current", window.parent.document).attr('index');
					var frame = $("iframe[index=" + index + "]", window.parent.document).contents();
					frame.find("#not_deploy_tip").hide();
					$("iframe[index=" + index + "]", window.parent.document)[0].contentWindow.isDeploy = true;
				} catch (e) {
				}
				parent.FrmDialog.get("deploy").close();
			}
		}
		return;
	}
	$("#security").contents().find("#btnAdd,#btnEmpowerOrg").hide();
	var sid = $("#sid").val();
	var gname = $("#name").val();
	var systemId = $("#sysname").val();
	var directoryId = $("#menuname").val();
	var funcEL = $("#functionId");
	/*if (gname == '') {
		$.simpleAlert("[" + 功能名称 + "]" + 不允许为空);
		$("#security").contents().find("#btnAdd,#btnEmpowerOrg").show();
		return;
	}*/
	if (systemId == '') {
		$.simpleAlert("[" + 子系统 + "]" + 不允许为空);
		$("#security").contents().find("#btnAdd,#btnEmpowerOrg").show();
		return;
	}
	if (directoryId == '') {
		$.simpleAlert("[" + 目录 + "]" + 不允许为空);
		$("#security").contents().find("#btnAdd,#btnEmpowerOrg").show();
		return;
	}
	var systemIdForCustom = "";
	if (isNewSystem) {
		//如果是从自定义部署进来时创建了新的子系统，则传到后台，如果使用的不是这个新的子系统，则删除掉这个子系统
		systemIdForCustom = newSystemId;
	}
	var directoryIdForCustom = "";
	if (isNewDirectory) {
		directoryIdForCustom = newDirectoryId;
	}
	if(parent.openDeploy9521) {
		parent.openDeploy9521.exec("loading",true);
	}else{
		parent.disableAll();
	}
	awsui.ajax.request({
		url: '../r/jd',
		type: 'POST',
		dataType: 'json',
		alert:false,
		data: {
			sid: sid,
			cmd: 'CLIENT_COMMON_NAVIGATION_DESIGN_DEPLOY_SAVE',
			systemId: systemId,
			directoryId: directoryId,
			functionId: funcEL.val(),
			functionUrl: $("#url").val(),
			workTarget: $("#workTarget").val(),
			functionName: gname,
			navIcon: $("#icon").val(),
			isCreateSys: isCreateSys,
			isCreateDir: isCreateDir,
			systemIdForCustom: systemIdForCustom,
			directoryIdForCustom: directoryIdForCustom
		},
		err: function () {
			if(parent.openDeploy9521) {
				parent.openDeploy9521.exec("loading",false);
			}else{
				parent.enableAll();
			}
		},
		ok: function (r) {
			if(parent.openDeploy9521) {
				parent.openDeploy9521.exec("loading",false);
				parent.openDeploy9521.exec("showMessage","success",r.msg);
				parent.openDeploy9521.exec("toClose");
				if(parent.openDeploy9521.guide) {
					window.parent.parent['onRenderIntroStep34']();
				}
			}else{
				$.simpleAlert(r.msg,"info",2000);
				parent.enableAll();
				if (parent.FrmDialog.get("deploy")) {//部署
					try {
						var index = $("#awsui-tabs .awsui-tabs-items.current", window.parent.document).attr('index');
						var frame = $("iframe[index=" + index + "]", window.parent.document).contents();
						frame.find("#not_deploy_tip").hide();
						$("iframe[index=" + index + "]", window.parent.document)[0].contentWindow.isDeploy = true;
					} catch (e) {
					}
					parent.FrmDialog.get("deploy").close();
				}
			}
		}
	});
}

function loadMenu() {
	var sid = $("#sid").val();
	var systemId = $("#sysname").val();
	if (systemId == '') {
		loadOption();
		return;
	}
	awsui.ajax.request({
		url: './jd',
		type: 'POST',
		dataType: "json",
		data: {
			sid: sid,
			cmd: 'CLIENT_COMMON_NAVIGATION_DESIGN_DEPLOY_DIRECTORYOFSYS_HTML',
			systemId: systemId
		},// end params
		ok: function (r) {
			loadOption(r.data);
		}
	});
}

function loadOption(ay) {
	ay = ay || [];
	var exist = false;
	for (var i = 0; i < ay.length; i++) {
		if (ay[i]["id"] == "") {
			exist = true;
			break;
		}
	}
	if (!exist) {
		ay.unshift({
			id: "",
			name: 请选择
		});
	}
	$("#menuname").empty();
	for (var i = 0; i < ay.length; i++) {
		$("<option value='" + ay[i]["id"] + "'>" + ay[i]["name"] + "</option>").appendTo("#menuname")//添加下拉框的option
	}
	$("#menuname").customSelect("");
}
