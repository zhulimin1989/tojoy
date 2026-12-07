$(document).ready(function () {
	showSecurityTable(isFormDataModify);
	$("#isFormDataAdd").check("option", "checked", isFormDataAdd);
	//$("#isFormDataModify").check("option", "checked", isFormDataModify);
	$("#isFormDataRemove").check("option", "checked", isFormDataRemove);
	//$("#isFormDataSnapshot").check("option", "checked", isFormDataSnapshot);
	$("#isFormDataSnapshotList").check("option", "checked", isFormDataSnapshotList);
	$("#isSaveRequired").check("option", "checked", isSaveRequired);
	$("#isEditSecurity").check("option", "checked", isEditSecurity);
	if (!isFormDataModify) {
		$("#isSaveRequired").parent().hide();
		$("#isSaveRequired").parent().next().hide();
	}
	//初始化switchbtn
	isFormDataModifyBtn = initSwitchButton("isFormDataModify", isFormDataModify, function () {
		if ($("#isFormDataModify").prop("checked") == true) {
			$("#isSaveRequiredBtn").show();
			$("#isEditSecurityBtn").show();
			$("input[name=fieldIsRead]").each(function () {
				if ($(this).attr("boitemmodify") === "false") {
					return;
				}
				$(this).check("enable");
			});
			$("input[name='isFormDataAdd']").check("option", "checked", true);
			$("input[name='isFormDataRemove']").check("option", "checked", true);
		} else {
			$("#isSaveRequiredBtn").hide();
			$("#isEditSecurityBtn").hide();
			$("input[name=fieldIsRead]").each(function () {
				if ($(this).attr("boitemmodify") === "false") {
					return;
				}
				$(this).check("disable");
			});
			$("input[name='isFormDataAdd']").check("option", "checked", false);
			$("input[name='isFormDataRemove']").check("option", "checked", false);
		}
	});
	//初始化switchbtn
	isFormDataSnapshotBtn = initSwitchButton("isFormDataSnapshot", isFormDataSnapshot, function () {
		if ($("#isFormDataSnapshot").prop("checked") == true) {
			$("#isFormDataSnapshotListBtn").show();
		} else {
			$("#isFormDataSnapshotListBtn").hide();
		}
	});
	initSelectDown();
	$("#isFormDataModify").on("ifChanged", function () {
		var opa = getFormOPA();
		parent.setFormOPA(opa[0].formDefId, opa);
		if ($(this).prop("checked")) {
			$("input[name=fieldIsRead]").each(function () {
				if ($(this).attr("boitemmodify") === "false") {
					return;
				}
				$(this).check("enable");
			})
			$("#isSaveRequired").parent().show();
			$("#isSaveRequired").parent().next().show();
			$("input[name='isFormDataAdd']").check("option", "checked", true);
			$("input[name='isFormDataRemove']").check("option", "checked", true);
		} else {
			$("input[name=fieldIsRead]").each(function () {
				if ($(this).attr("boitemmodify") === "false") {
					return;
				}
				$(this).check("disable");
			});
			$("#isSaveRequired").parent().hide();
			$("#isSaveRequired").parent().next().hide();
			$("input[name='isFormDataAdd']").check("option", "checked", false);
			$("input[name='isFormDataRemove']").check("option", "checked", false);
		}
		// var frm = parent.document.getElementsByName('frmMain3')[0];
		// frm.cmd.value = 'CONSOLE_M_PROCESS_USERTASK_ACTIVEAPP_ACCESSLIST_PAGE';
		// frm.formId.value = opa.formDefId;
		// frm.formSets.value = parent.jQuery("#formSets").val();
		// frm.opa.value = parent.jQuery("#operatingAuthorization").val();
		// frm.target = "rIframe";
		// frm.submit();
	});
	if (parent.$("#sequentials").val() == "1") {
		$("#isEditSecurityDiv").show();
	}
	$("input[name=isFormDataAdd]").on("ifChanged", function () {
		var td = $(this).parent().parent().parent();
		if ($(this).prop("checked")) {
			td.find("span[name=isFISaveMainWhenAddedSpan]").show();
			td.find("span[name=isFIRefBtnSpan]").hide();
		} else {
			td.find("span[name=isFIRefBtnSpan]").show();
			td.find("span[name=isFISaveMainWhenAddedSpan]").hide();
		}
	});
	consolePropertiesListClickEvent.init("#console-item-td");
});

function initSwitchButton(id, isChecked, changeEvent) {
	var op = getConsolePropertiesListSWStyle(changeEvent);
	var switchBtn = $("#" + id).switchButton(op);
	switchBtn.changeStatus(isChecked);
	var consoleOptTitle = $("div[itemname=" + id + "]").find(".console-opt-title");
	if (isChecked) {
		consoleOptTitle.addClass("console-txt-open");
	} else {
		consoleOptTitle.removeClass("console-txt-open");
	}
	$(".console-item[itemname=" + id + "]").attr("checkboxname", id + "SwBtn");
	return switchBtn;
}

function initSelectDown() {
	var datalist = [
		{
			id: "isSave",
			name: "校验",
			active: true
		},
		{
			id: "isNotSave",
			name: "不校验"
		}
	];
	var datalistNo = [
		{
			id: "isSave",
			name: "校验",
		},
		{
			id: "isNotSave",
			name: "不校验",
			active: true
		}
	];
	var isEditSecurityDataList = [
		{
			id: "isEditSecurity",
			name: "使用",
			active: true
		},
		{
			id: "isNotEditSecurity",
			name: "不使用"
		}
	];
	var isEditSecurityDataListNo = [
		{
			id: "isEditSecurity",
			name: "使用"
			
		},
		{
			id: "isNotEditSecurity",
			name: "不使用",
			active: true
		}
	];
	var isFormDataSnapshotData = [
		{
			id: "isFormDataSnapshotList",
			name: "允许显示",
			active: true
		},
		{
			id: "isNotFormDataSnapshotList",
			name: "不允许显示"
		}
	];
	var isFormDataSnapshotDataNo = [
		{
			id: "isFormDataSnapshotList",
			name: "允许显示",
		},
		{
			id: "isNotFormDataSnapshotList",
			name: "不允许显示",
			active: true
		}
	];
	if (typeof isReadOnlyAppAuth != "undefined" && isReadOnlyAppAuth) {
		datalist = [];
		datalistNo = [];
		isEditSecurityDataList = [];
		isEditSecurityDataListNo = [];
		isFormDataSnapshotData = [];
		isFormDataSnapshotDataNo = [];
	}
	if (isSaveRequired) {
		isSaveRequiredList = {
			btnId: "isSaveRequiredBtn",
			name: "保存时校验数据",
			type: "radio",//单选类型的
			active: true,
			id: "isSave",
			width: 150,
			popbox: {
				width: 150,
				title: "保存时校验数据",
				selectAllBtn: true,//单选时无效
				dataList: datalist
			},
			callback: function (btnId, item) {
				var id = item.attr("id");
				if (id == "isSave") {
					$("#" + btnId).find(".console-menu-btn-txt").text("保存时校验数据");
					$("#isSaveRequired").check("check");
				} else {
					$("#" + btnId).find(".console-menu-btn-txt").text("保存时不校验数据");
					$("#isSaveRequired").check("uncheck");
				}
			}
		};
	} else {
		isSaveRequiredList = {
			btnId: "isSaveRequiredBtn",
			name: "保存时不校验数据",
			type: "radio",//单选类型的
			active: true,
			width: 150,
			id: "isNotSave",
			popbox: {
				width: 150,
				title: "保存时不校验数据",
				selectAllBtn: true,//单选时无效
				dataList: datalistNo
			},
			callback: function (btnId, item) {
				var id = item.attr("id");
				if (id == "isSave") {
					$("#" + btnId).find(".console-menu-btn-txt").text("保存时校验数据");
					$("#isSaveRequired").check("check");
				} else {
					$("#" + btnId).find(".console-menu-btn-txt").text("保存时不校验数据");
					$("#isSaveRequired").check("uncheck");
				}
			}
		};
	}
	isSaveRequiredSelectDown = [];
	isSaveRequiredSelectDown.push(isSaveRequiredList);
	if (parent.$("#sequential").val() == "1") {
		if (isEditSecurity) {
			isEditSecurityList = {
				btnId: "isEditSecurityBtn",
				name: "使用编辑权",
				type: "radio",//单选类型的
				active: true,
				id: "isEditSecurity",
				width: 100,
				popbox: {
					width: 100,
					dataList: isEditSecurityDataList
				},
				callback: function (btnId, item) {
					var id = item.attr("id");
					if (id == "isEditSecurity") {
						$("#" + btnId).find(".console-menu-btn-txt").text("使用编辑权");
						$("#isEditSecurity").check("option", "checked", true)
					} else {
						$("#" + btnId).find(".console-menu-btn-txt").text("不使用编辑权");
						$("#isEditSecurity").check("option", "checked", false)
					}
				}
			};
		} else {
			isEditSecurityList = {
				btnId: "isEditSecurityBtn",
				name: "不使用编辑权",
				type: "radio",//单选类型的
				active: true,
				id: "isNotEditSecurity",
				width: 100,
				popbox: {
					width:100,
					dataList: isEditSecurityDataListNo
				},
				callback: function (btnId, item) {
					var id = item.attr("id");
					if (id == "isEditSecurity") {
						$("#" + btnId).find(".console-menu-btn-txt").text("使用编辑权");
						$("#isEditSecurity").check("option", "checked", true);
					} else {
						$("#" + btnId).find(".console-menu-btn-txt").text("不使用编辑权");
						$("#isEditSecurity").check("option", "checked", false)
					}
				}
			};
		}
		isSaveRequiredSelectDown.push(isEditSecurityList);
	}
	$('#isSaveRequiredSelectDown').downSelect(isSaveRequiredSelectDown);
	if ($("#isSaveRequiredBtn").find(".console-menu-btn-txt").text() == "校验") {
		$("#isSaveRequiredBtn").find(".console-menu-btn-txt").text("保存时校验数据");
	} else if ($("#isSaveRequiredBtn").find(".console-menu-btn-txt").text() == "不校验") {
		$("#isSaveRequiredBtn").find(".console-menu-btn-txt").text("保存时不校验数据");
	}
	if ($("#isEditSecurityBtn").find(".console-menu-btn-txt").text() == "使用") {
		$("#isEditSecurityBtn").find(".console-menu-btn-txt").text("使用编辑权");
	} else if ($("#isEditSecurityBtn").find(".console-menu-btn-txt").text() == "不使用") {
		$("#isEditSecurityBtn").find(".console-menu-btn-txt").text("不使用编辑权");
	}
	
	if (isFormDataSnapshotList) {
		isFormDataSnapshotListList = {
			btnId: "isFormDataSnapshotListBtn",
			name: "允许显示版本列表",
			type: "radio",//单选类型的
			active: true,
			width: 150,
			popbox: {
				width: 150,
				title: "允许显示版本列表",
				selectAllBtn: true,//单选时无效
				dataList: isFormDataSnapshotData
			},
			callback: function (btnId, item) {
				var id = item.attr("id");
				if (id == "isFormDataSnapshotList") {
					$("#" + btnId).find(".console-menu-btn-txt").text("允许显示版本列表");
					$("#isFormDataSnapshotList").check("check");
				} else {
					$("#" + btnId).find(".console-menu-btn-txt").text("不允许显示版本列表");
					$("#isFormDataSnapshotList").check("uncheck");
				}
			}
		}
	} else {
		isFormDataSnapshotListList = {
			btnId: "isFormDataSnapshotListBtn",
			name: "不允许显示版本列表",
			type: "radio",//单选类型的
			active: true,
			width: 150,
			popbox: {
				width: 150,
				title: "不允许显示版本列表",
				selectAllBtn: true,//单选时无效
				dataList: isFormDataSnapshotDataNo
			},
			callback: function (btnId, item) {
				var id = item.attr("id");
				if (id == "isFormDataSnapshotList") {
					$("#" + btnId).find(".console-menu-btn-txt").text("允许显示版本列表");
					$("#isFormDataSnapshotList").check("check");
				} else {
					$("#" + btnId).find(".console-menu-btn-txt").text("不允许显示版本列表");
					$("#isFormDataSnapshotList").check("uncheck");
				}
			}
		}
	}
	isFormDataSnapshotListSelectDown = [];
	isFormDataSnapshotListSelectDown.push(isFormDataSnapshotListList);
	$('#isFormDataSnapshotListSelectDown').downSelect(isFormDataSnapshotListSelectDown);
	if ($("#isFormDataSnapshotListBtn").find(".console-menu-btn-txt").text() == "允许显示") {
		$("#isFormDataSnapshotListBtn").find(".console-menu-btn-txt").text("允许显示版本列表");
	} else if ($("#isFormDataSnapshotListBtn").find(".console-menu-btn-txt").text() == "不允许显示") {
		$("#isFormDataSnapshotListBtn").find(".console-menu-btn-txt").text("不允许显示版本列表");
	}
	$("#isFormDataSnapshotListBtn").css("max-width", "100%");
	$("#isFormDataSnapshotListBtn").css("top", "12px");
	$("#isSaveRequiredBtn").css("max-width", "100%");
	$("#isEditSecurityBtn").css("max-width", "100%");
	/*$("#isEditSecurityBtn").hover(function () {
		$("div[data-id=isEditSecurityBtn]").css("left","600px");
	})*/
	
	if (!isFormDataModify) {
		$("#isSaveRequiredBtn").hide();
		$("#isEditSecurityBtn").hide();
	}
	if (!isFormDataSnapshot) {
		$("#isFormDataSnapshotListBtn").hide();
	}
}

function showSecurityTable(isShow) {
	if (isShow) {
		$("input[name=fieldIsRead]").each(function () {
			if ($(this).attr("boitemmodify") === "false") {
				return;
			}
			$(this).check("enable");
		});
	} else {
		$("input[name=fieldIsRead]").each(function () {
			if ($(this).attr("boitemmodify") === "false") {
				return;
			}
			$(this).check("disable");
		});
	}
}

function getFormOPA() {
	var opas = [];
	var opa = {};
	opa["formDefId"] = $("#formDefId").val();
	opa["isFormDataAdd"] = $("#isFormDataAdd").check("option", "checked");
	opa["isFormDataModify"] = $("#isFormDataModify").prop("checked");
	opa["isFormDataRemove"] = $("#isFormDataRemove").check("option", "checked");
	opa["isFormDataSnapshot"] = $("#isFormDataSnapshot").prop("checked");
	opa["isFormDataSnapshotList"] = $("#isFormDataSnapshotList").prop("checked");
	opa["isSaveRequired"] = $("#isSaveRequired").check("option", "checked");
	opa["isEditSecurity"] = $("#isEditSecurity").check("option", "checked");
	opas.push(opa);
	var removes = $("input[name=isFormDataRemove]");
	var saveMains = $("input[name=isFISaveMainWhenAdded]");
	$("input[name=isFormDataAdd]").each(function (i) {
		var opaItem = {};
		opaItem["formItemDefId"] = $(this).attr("value");
		var formRem = removes.eq(i);
		var saveMain = saveMains.eq(i);
		var isFIRefBtn = $("input[name=isFIRefBtn][value='" + opaItem["formItemDefId"] + "']"); //参考录入操作不是每个都有
		opaItem["isFormDataAdd"] = $(this).check("option", "checked");
		opaItem["isFormDataRemove"] = formRem.check("option", "checked");
		opaItem["isFISaveMainWhenAdded"] = saveMain.check("option", "checked");
		opaItem["isFIRefBtn"] = isFIRefBtn.check("option", "checked");
		opas.push(opaItem);
	});
	return opas;
}

function saveFieldSecurityAll() {
	if ($("#SecurityTable").is(":visible")) {
		var list = [];
		jQuery("#SecurityTable tbody tr").each(function (i) {
			var boProperty = {};
			if ($(this).find("input[type='hidden']").attr("boDefId")) {
				boProperty["id"] = $(this).find("input[type='hidden']").attr("id");
				boProperty["boDefId"] = $(this).find("input[type='hidden']").attr("boDefId");
				boProperty["fieldName"] = $(this).find("input[type='hidden']").attr("fieldName");
				boProperty["acSetting"] = $(this).find("input[type='hidden']").attr("acSetting");
				boProperty["hidden"] = $(this).find("input[type='checkbox'][ftype='hidden']").prop("checked");
				boProperty["readonly"] = $(this).find("input[type='checkbox'][ftype='readonly']").prop("checked");
				var acCustom = {acCustom: {}};
				acCustom.acCustom.rule = $(this).find("input[name='accustomrule']").val();
				acCustom.acCustom.acmode = $(this).find("select[name='accustommode']").val();
				boProperty["ext"] = JSON.stringify(acCustom);
				list.push(boProperty);
			}
		});
		var params = {
			sid: $("#sid").val(),
			cmd: "CONSOLE_M_PROCESS_USERTASK_ACTIVEAPP_BINDFIELD_SAVE",
			formDefId: $("#formDefId").val(),
			boPorpertyStr: awsui.encode(list),
			formSets: parent.jQuery("#formSets").val()
		};
		$.ajax({
			type: "POST",
			url: './jd',
			data: params,
			success: function (rs) {
				if (rs.result == "ok") {
					parent.jQuery("#formSets").val(awsui.encode(rs.data.formSets));
					parent.jQuery("#rDialog").dialog("close");
				}
			}
		});
	} else {
		parent.jQuery("#rDialog").dialog("close");
	}
}

function saveFieldSecurity(id, form, mycmd, i, reportId, metaDataId, fieldName, obj, isSub) {
	var domHiddenId = isSub ? "#sfieldIsDisplay_" : "#fieldIsDisplay_";
	var domReadId = isSub ? "#sfieldIsRead_" : "#fieldIsRead_";
	var spanDomId = isSub ? "#bindFieldS_" : "#bindField_";
	var imgDomId = isSub ? "#imgs_" : "#img_";
	var o1 = jQuery(domHiddenId + i).prop("checked");
	var o2 = jQuery(domReadId + i).prop("checked");
	if (!o1) {//不隐藏时
		$(spanDomId + i).show();
		$(imgDomId + i).show();
	} else {
		$(spanDomId + i).hide();
		$(imgDomId + i).hide();
	}
}

function removeBindReport(form, mycmd, id) {
	var options = {
		title: 提示,
		content: 确认删除绑定的这个表单吗,
		model: false,
		onConfirm: function () {
			form.cmd.value = mycmd;
			form.target = "_self";
			form.idList.value = " " + id;
			form.submit();
			disableAll(form);
		}
	};
	$.confirm(options);
}

//打开权限对话框
function openAc(resourceId, resourceType) {
	parent.$("#rDialog").hide();
	var height = $(parent.window).height() - 60;
	var isDw = parent.$("#li1:hidden").length;
	var width = 740;
	width = isDw != 1 ? width : (($(parent.parent.window).width() - 70) > width ? width : ($(parent.parent.window).width() - 70));
	var frmdlg = isDw == 1 && $(parent.window).width() < 685 ? parent.parent.FrmDialog : parent.FrmDialog;
	frmdlg.open({
		id: "acVisitFormBO",
		title: "AC" + 授权,
		width: width,
		height: height,
		url: "./w",
		data: {
			sid: $("input[name=sid]").val(),
			cmd: "CLIENT_COMMON_AC_ACTION_OPEN",
			resourceId: resourceId,
			resourceType: resourceType
		},
		onClose: function () {
			parent.$("#rDialog").show();
		},
		buttons: [{
			text: 添加,
			cls: "blue",
			handler: function () {
				frmdlg.win().saveAC();
			}
		}, {
			text: 关闭,
			handler: function () {
				parent.$("#rDialog").show();
				frmdlg.close("acVisitFormBO");
			}
		}]
	});
}

function selectDisplayList(form) {
	for (var i = 0; i < form.elements.length; i++) {
		if (form.elements[i].name.indexOf("fieldIsDisplay") > -1 && !form.elements[i].disabled) {
			form.elements[i].checked = !form.elements[i].checked;
		}
	}
}

function selectOnlyReadList(form) {
	for (var i = 0; i < form.elements.length; i++) {
		if (form.elements[i].name.indexOf("fieldIsRead") > -1 && !form.elements[i].disabled) {
			form.elements[i].checked = !form.elements[i].checked;
		}
	}
}
