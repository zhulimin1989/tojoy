/**
 * add by zhangmeng
 * 2013-12-10
 */
$(document).ready(function () {
	$("#BeginDate,#EndDate").css("width", $("input[name=departmentNo]").width() + 10);
	if (frmMain.departmentId.value.length == 0 || parent.isReadOnly) {
		$("#tool").css({
			display: "none"
		});
		$(".awsui-toolbar").next().hide();
		$("#fullId").css({
			display: "none"
		});
	}
	var workcal = $('#workcanlendar').select2({
		multiple: false,
		width: '100%',
		data: datas
	});
	$('#workcanlendar').val(defaultValue).trigger("change");
	if (frmMain.openstyle.value == '0' && parent.isReadOnly) {
		$(".txt").addClass("disable").attr("readonly", "readonly");
		$('#workcanlendar').prop("disabled", true);
		$(".awsui-input").addClass("disable").attr("disabled", "disabled");
		$("input").each(function () {
			if ($(this).attr("data-switchery") == "true") {//开关
				var switchButton = eval($(this).attr("id") + "SwBtn");
				switchButton.disable();
			}
			if ($(this).hasClass("select2-hidden-accessible")) {//select2
				$(this).prop("disabled", true);
			}
		});
	} else if (orgIdentityManagedByThird) {
		$(".switchery").css("cursor", "default");
		$("input").each(function () {
			if ($(this).attr("data-switchery") == "true") {//开关
				var switchButton = eval($(this).attr("id") + "SwBtn");
				switchButton.disable();
			}
		});
	}
	$("#workcanlendar_Tip").width($("input[name=departmentName]").width() + 8);
	$(window).on('resize', function (e) {
		$("#workcanlendar_Tip").width($("input[name=departmentName]").width() + 8);
		$("#workcanlendar").next().css("width", $("#departmentType").width() + 10);
		$("#BeginDate,#EndDate").css("width", $("input[name=departmentNo]").width() + 10);
	});
	$("#workcanlendar").next().css("width", $("#workcanlendar").next().width() + 10)
	
	
});

function testSymbol(v){
    var valid = /[\|\'\"\+\*\/\%\^\=\\\!\:\;\~\`\#\<\>\$]+/;
   return valid.test(v);
}

function saveDepartment() {
	if (frmMain.departmentName.value.trim().length < 1) {
		$.simpleAlert(部门名称不允许为空, "info", 1000, {
			model: true
		});
		return false;
	}
	var valid = /[\|\"\'\+\*\/\%\^\=\\\!\:\;\~\`\#\<\>\$]+/;
	if (orgCheckSymbols(frmMain.departmentName.value, false)) {
		$.simpleAlert(部门名称不允许包含特殊符号 + "<br/>" + 不能包含 + "|?'\"。、，+*/%^=\\!&:;~`#<>$", "info", 2000, {
			model: true
		});
		return false;
	}
	if (testSymbol(frmMain.departmentNo.value)) {
    	$.simpleAlert(部门代码不允许包含特殊符号 + "<br/>" + 不能包含 + "\|\'\"\+\*\/\%\^\=\\\!\:\;\~\`\#\<\>\$", "info", 2000, {
			model: true
		});
		return false;
	}
	if (testSymbol(frmMain.departmentType.value)) {
    	$.simpleAlert( 部门类型不允许包含特殊符号 + "<br/>" + 不能包含 + "\|\'\"\+\*\/\%\^\=\\\!\:\;\~\`\#\<\>\$", "info", 2000, {
			model: true
		});
		try {
			parent.parent.enableAll();
		} catch (e) {
		}
		return false;
	}
	if (frmMain.departmentType.value.length > 0 && !validateLengthAndSpace(部门类型, frmMain.departmentType.value, 128, true, false)) {
		try {
			parent.parent.enableAll();
		} catch (e) {
		}
		return false;
	}
	if(!orgExtendParams.saveValidata()){
		return false;
	}
	var param = {};
	for (var i = 1; i <= 5; i++) {
		param["Ext" + i] = $("#extend" + i).val();
	}
	param.BeginDate = $("#BeginDate").val();
	param.EndDate = $("#EndDate").val();
	param.Closed = $("#Closed").prop("checked");
	param.departmentType = $("#departmentType").val();
	try {
		parent.parent.disableAll();
	} catch (e) {
	}
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		loadingText: 正在保存 + "...",
		data: {
			sid: frmMain.sid.value,
			cmd: 'CONSOLE_M_ORG_DEPT_SAVE',
			departmentId: frmMain.departmentId.value == 0 ? "" : frmMain.departmentId.value,
			companyId: frmMain.companyId.value,
			workcalendar: $("#workcanlendar").val(),
			departmentName: frmMain.departmentName.value,
			parentDepartmentId: frmMain.parentDepartmentId.value,
			departmentNo: frmMain.departmentNo.value,
			departmentZone: frmMain.departmentZone.value,
			param: awsui.encode(param)
		}, // end params
		success: function (r) {
			if (r.result == "ok") {
				if (parent.parent.departmentGrid) {//刷新部门grid
					parent.parent.departmentGrid.awsGrid("refreshDataAndView");
					var parentTree = parent.parent.parent.orgTree;
					//刷新树节点
					parentTree.addNode((r.data.data), parentTree.getNodeDomById('AWS_NODE_RT_ID_Org'), function () {
						parentTree.initStyles();
						parentTree.initIcon(r.data.data);
					});
					parent.parent.window.location = encodeURI("./w?sid=" + frmMain.sid.value + "&cmd=CONSOLE_M_ORG_DEPT_LIST&boxType=" + parent.parent.document.getElementById("boxType").value + "&companyId=" + frmMain.companyId.value + "&parentId=" + parent.parent.document.getElementById("parentId").value);
					parentTree.initEvent();
					parent.parent.FrmDialog.close();
					//关闭dialog
				} else {
					var parentTree = parent.parent.orgTree;
					//刷新树节点
					var did = "AWS_NODE_OD_ID_" + frmMain.departmentId.value;
					var node = parentTree.getNodeById(did);
					if(node){ //刷新此部门在树的展示，如果父级没有展开没必要刷新
						var pNode = parentTree.getNodeById(node.pid);
						parent.parent.loadOrgTreeNode(pNode);
						parent.parent.orgTab.setTitle(frmMain.departmentId.value, frmMain.departmentName.value);
					}
					setTimeout(function () {//刷新部门form表单
						parent.window.location = encodeURI("./w?sid=" + frmMain.sid.value + "&cmd=CONSOLE_M_ORG_DEPT_OPEN&companyId=" + frmMain.companyId.value + "&parentId=" + frmMain.parentDepartmentId.value + "&departmentId=" + frmMain.departmentId.value);
					}, 100);
				}
			} else {
				try {
					parent.parent.enableAll();
				} catch (e) {
				}
			}
		}
	});
}
