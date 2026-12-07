var managedBut;
$(document).ready(function () {
	// if (isReadOnlyAppAuth) {
	// 	$("input[type=checkbox]").attr('disabled', 'disabled');
	// }
	parent.refreshAddButton(addtoolbar);
	$("input[type=checkbox]").check("option", "checked", false);
	$("#add").click(function () {
		parent.openCreateFormDialog();
		return false;
	});
	$("#delete").click(function () {
		execMyCommand($("#frmMain").get(0), 'CONSOLE_M_FORM_DESIGN_REMOVE');
		return false;
	});
	// $("#downMF").click(function () {
	// 	requestDownXMLDialog(document.frmMain, 'CONSOLE_M_FORM_DESIGN_DOWNLOADXML');
	// 	return false;
	// });
	// var opt = {
	// 	callback: function () {
	// 		license("batch");
	// 	},
	// 	filter: {
	// 		isAdvMode: true,
	// 		addressSetting: {
	// 			range: "department",
	// 			delimiter: " ",
	// 			choiceType: "multiple",
	// 			filterClass: "com.actionsoft.bpms.commons.model.AppTeamsMemberFilter"
	// 		},
	// 		sourceField: "UID",
	// 		targetField: "licenseAddr"
	// 	},
	// 	isClearData: false
	// };
	// $('#licenseAddr').address(opt);
	// var f = function () {
	// 	$(".dlg-button").prepend("<div class='dlg-info'><span style='font-size: 16px;font-weight: bold;color: #3383da;'>" + 仅显示当前用户所在的开发小组中的用户 + "</span></div>");
	// };
	// $('#batchLicense').click(function () {
	// 	var cks = $("tbody .awsui-checkbox:checked");
	// 	if (cks.length == 0) {
	// 		$.simpleAlert(请选择表单模型);
	// 	} else {
	// 		$('#licenseAddr').next().click(); // 批量授权
	// 		f();
	// 	}
	// 	return false;
	// });
	// opt = {
	// 	callback: function () {
	// 		$.confirm({
	// 			title: 提示,
	// 			content: 确认要移交权限吗,
	// 			model: true,
	// 			onConfirm: function () {
	// 				license("transfer");
	// 			}
	// 		});
	// 	},
	// 	filter: {
	// 		isAdvMode: true,
	// 		addressSetting: {
	// 			range: "department",
	// 			delimiter: " ",
	// 			choiceType: "single",
	// 			filterClass: "com.actionsoft.bpms.commons.model.AppTeamsMemberFilter"
	// 		},
	// 		sourceField: "UID",
	// 		targetField: "transferAddr"
	// 	},
	// 	isClearData: false
	// };
	// $('#transferAddr').address(opt);
	// $('#transfer').click(function () {
	// 	$('.addr').val("");
	// 	var cks = $("tbody .awsui-checkbox:checked");
	// 	if (cks.length == 0) {
	// 		$.simpleAlert(请选择表单模型);
	// 	} else {
	// 		$('#transferAddr').next().click(); // 授权移交
	// 		f();
	// 	}
	// 	return false;
	// });
	checkOne();
	checkAll();
	if (parent.subAdminPower) { // 派生管理员隐藏工具栏
		$(".awsui-toolbar").hide();
	}
	//初始化应用列表
	getAppList();
	var options = {
		swheight: 26,//高度
		swwidth: 88, //宽度
		color: '#D9422F',//开背景色
		secondaryColor: '#009688',//关背景色
		onColor: '#FFFFFF',
		offColor:'#FFFFFF',
		jackColor: '#FFFFFF',
		ontext: 受管, //开显示文字
		offtext: 不受管 //关显示文字
	};
	managedBut = $("#ifManaged").switchButton(options);
});

//批量授权 、授权移交
function license(type) {
	var target = type == "batch" ? $('#licenseAddr').val() : $('#transferAddr').val();
	var cmd = type == "batch" ? 'CONSOLE_M_LICENSE_BATCH' : 'CONSOLE_M_LICENSE_TRANSFER';
	var cks = $("tbody .awsui-checkbox:checked");
	var ids = "";
	cks.each(function (i, checkbox) {
		ids += $(checkbox).attr("value") + " ";
	});
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		data: {
			sid: document.frmMain.sid.value,
			cmd: cmd,
			type: 'form',
			modelId: ids.trim(),
			target: target
		},
		success: function (r) {
			$('.addr').val("");
			if (type == "transfer") {
				parent.refreshBMTree();
				window.location.reload();
			}
		}
	});
}

function checkOne() {
	var checkObjs = $("table .awsui-checkbox[name]");
	checkObjs.each(function (i) {
		$(this).on("ifChecked", function () {
			var length = checkObjs.length - 1;
			if (length == -1)
				return;
			$(".check-group").prop("checked", true);
			$(".check-group").check("update");
			checkObjs.each(function (i) {
				if (!$(this).prop("checked")) {
					$(".check-group").prop("checked", false);
					$(".check-group").check("update");
				}
			});
			showRemoveBtn();
			if ($("table .awsui-checkbox[name]:checked").length == 1) {
				$('#saveAs').show();
			} else {
				$('#saveAs').hide();
			}
		});
		$(this).on("ifUnchecked", function () {
			var length = checkObjs.length - 1;
			if (length == -1)
				return;
			$(".check-group").prop("checked", false);
			$(".check-group").check("update");
			if ($("table .awsui-checkbox:checked").length == 0) {
				hideRemoveBtn();
			}
			if ($("table .awsui-checkbox[name]:checked").length == 1) {
				$('#saveAs').show();
			} else {
				$('#saveAs').hide();
			}
		});
	});
}

function checkAll() {
	var checkObjs = $("table .awsui-checkbox[name]");
	$(".check-group").on("ifChecked", function () {
		checkObjs.each(function (i) {
			$(this).prop("checked", true);
			$(this).check("update");
		});
		showRemoveBtn();
		if ($("table .awsui-checkbox[name]:checked").length == 1) {
			$('#saveAs').show();
		} else {
			$('#saveAs').hide();
		}
	});
	$(".check-group").on("ifUnchecked", function () {
		checkObjs.each(function (i) {
			$(this).prop("checked", false);
			$(this).check("update");
		});
		hideRemoveBtn();
		if ($("table .awsui-checkbox[name]:checked").length == 1) {
			$('#saveAs').show();
		} else {
			$('#saveAs').hide();
		}
	});
}

function showRemoveBtn() {
	$("#delete").show();
	$("#add").css("margin-right", "0px");
}

function hideRemoveBtn() {
	$("#delete").hide();
	$("#add").css("margin-right", "10px");
}

//删除
function execMyCommand(checkDatas, mycmd,callback) {
	if (mycmd == 'CONSOLE_M_FORM_DESIGN_REMOVE') {
		var selectList = checkDatas.join(" ");
		if (selectList == '') {
			$.simpleAlert(请选择要删除的记录, "info", 2000);
			return false;
		} else {
			var options = {
				title: 提示,
				content: 确定要删除吗,
				onConfirm: function () {
					awsui.ajax.request({
						type: "POST",
						url: "./jd",
						data: {
							sid: document.frmMain.sid.value,
							cmd: 'CONSOLE_M_FORM_DESIGN_REMOVE',
							formDefId: selectList
						},
						dataType: "JSON",
						success: function (r) {
							if (r.result == 'ok') {
								$.simpleAlert(删除成功, "ok", 2000, {
									callback: function () {
										//关闭删除的tab
										selectList = selectList.split(" ");
										for (var i = 0; i < selectList.length; i++) {
											parent.parent.closeModelTab(selectList[i]);
										}
                                        callback();
										//window.location.reload();
										setTimeout(function () {
											var groupName = $('input[name="groupName"]').val();
											var appId = $('input[name="appId"]').val();
											formApp.refreshCurrentList();
											parent.refreshLastList();
											$("input[type='checkbox']").check("uncheck");
										}, 10);
									}
								});
							}
						}
					});
				}
			};
			$.confirm(options);
			return false;
		}
	} else if (mycmd == 'CONSOLE_M_FORM_DESIGN_LIST') {
		return;
	}
}

function openWindow(title, width, height, mycmd, formDefId) {
	var win = "win_form";
	var url = './w?sid=' + sessionId + '&cmd=CONSOLE_M_FORM_DESIGN_DISPLAY_PREVIEW&formDefId=' + formDefId + "&client=pc";
	var wi = window.open(url, win, 'width=750,height=380,location=no,menubar=no,toolbar=no,status=no,directories=no,scrollbars=yes,resizable=yes');
	wi.moveTo(0, 0);
	wi.resizeTo(screen.availWidth, screen.availHeight);
	setTimeout(function () {
		wi.location.href = url;
	}, 100);
}

//表单模板规范
function requestFormRuleDialog(form, mycmd) {
	FrmDialog.open({
		title: 表单模板规范,
		width: 600,
		height: 350,
		url: "./w",
		data: {
			sid: sessionId,
			cmd: mycmd,
			sdType: "form"
		}
	});
	return false;
}

// 下载模型文件的对话框
function requestDownXMLDialog(form, mycmd) {
	var selectList = selectChecked(form);
	if (selectList == '') {
		$.simpleAlert(请选中要下载的模型, "info", 2000);
		return false;
	}
	openWindow(下载模型文件, 600, 350, mycmd, selectList);
	return false;
}

//表单模板预览
function viewFormCard(formDefId) {
	var w = $(window).width() - 50;
	var h = $(window).height() - 80;
	openWindow(预览模板, w, h, "CONSOLE_M_FORM_DESIGN_DISPLAY_PREVIEW", formDefId);
	return false;
}

function openMetaDataCard(a, b, c) {
	parent.openMetaDataCard(a, b, c);
	return false;
}

//全选并反选
function autoSelectAll(form) {
	var val = $("#selectAll").check("option", "checked");
	$("#selectAll").check("option", "checked", !val);
	for (var i = 0; i < form.elements.length; i++) {
		if (form.elements[i].type == "checkbox") {
			if (form.elements[i].id != "selectAll") {
				try {
					//icheck
					$(form.elements[i]).check("option", "checked", !val);
				} catch (e) {
					console.log(e);
				}
			}
		}
	}
}

function getAppList() {
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		dataType: "json",
		data: {
			sid: sessionId,
			cmd: 'CONSOLE_M_BM_TREE_DATA_JSON_LIST',
			requestType: "BMRoot",
			param1: "0",
			appId: $("input[name='appId']").val()
		},
		ok: function (r) {
			var options = r.data.newArr;
			var opt = {
				width: 498,
				data: options
			};
			var appid = $("input[name='appId']").val();
			$("#saveAsAppId").select2(opt);
			$("#saveAsAppId").val(appid).trigger("change");
			appIdChangeFun(appid);
			$("#saveAsAppId").on("select2:select", function (e) {
				var curappid = $('#saveAsAppId').val();
				appIdChangeFun(curappid);
			});
		},
		err: function () {
		}
	});
}

//select change事件
function appIdChangeFun(appid) {
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		dataType: "json",
		data: {
			sid: sessionId,
			cmd: 'CONSOLE_M_BM_TREE_DATA_JSON_LIST',
			requestType: "BMApps",
			param1: appid,
			param2: appid,
			appId: appid
		},
		ok: function (r) {
			var options = r.data.newArr;
			var optgrop = {
				width: 498,
				data: options,
				tags: true,
				allowClear: true,
				placeholder: 请选择或输入一个应用分类
			};
			$("#saveAsCatogeryName").empty();
			$("#saveAsCatogeryName").select2(optgrop);
			$("#saveAsCatogeryName").val($("input[name=groupName]").val()).trigger("change");
		},
		err: function () {
		}
	});
}

//获取引用的流程列表
function getProcessList(checkDatas) {
	var formDefId = "";
	if (checkDatas == undefined) {
		var chkObj = $("table .awsui-checkbox[name]:checked");
		formDefId = chkObj.val();
	} else {
		formDefId = checkDatas[0].id;
	}
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		dataType: "json",
		data: {
			sid: sessionId,
			cmd: 'CONSOLE_M_BM_GET_FORM_PROCESS_LIST',
			formDefId: formDefId,
			appId: $("input[name='appId']").val()
		},
		ok: function (r) {
			if (r.result == 'ok') {
				var data = r.data.proArr;
				var obj = $('#processList tbody');
				obj.empty();
				for (var i = 0; i < data.length; i++) {
					var item = data[i];
					var item_tr = "<tr><td><span class='process_name' title='" + item.processName + "'>" + item.imgSpan + item.processName + "</span></td><td style='text-align: center'><input name='procName' appid='" + item.appId + "' proDefId='" + item.processId + "'  type='checkbox' class='awsui-checkbox'></td></tr>";
					obj.append(item_tr);
				}
				$("#processList .awsui-checkbox").check();
			}
		},
		err: function () {
		}
	});
}

//另存为 bo
function saveAsBut(checkDatas,callback) {
	if (checkDatas.length > 1) {
		$.simpleAlert("请勾选一条记录", "error", "no");
		return;
	}
	getProcessList(checkDatas);
	enableAll();
	managedBut.changeStatus(false);
	$('#saveAsReportTitle').val('');
	//另存为对话框
	var opt = {
		title: 另存 + "...",
		buttons: [{
			text: 确定,
			cls: 'blue',
			handler: function () {
				saveAsOkFun(checkDatas,callback);
			}
		}, {
			text: 取消,
			handler: function () {
				saveAsDialog.dialog('close');
			}
		}
		]
	};
	var saveAsDialog = $("#dialogSaveAs").dialog(opt);
}

function saveAsOkFun(checkDatas,callback) {
	var saveAsGroupName = $.trim($("#saveAsCatogeryName").val());
	var reportTitle = $.trim($("#saveAsReportTitle").val());
	var formDefId = checkDatas[0].id;
	var proDefIds = "";
	$('#processList input[name="procName"]:checked').each(function (e) {
		proDefIds += $(this).attr('appid') + '|' + $(this).attr('proDefId') + ',';
	});
	if (proDefIds.length > 0) proDefIds = proDefIds.substring(0, proDefIds.length - 1);
	var oldTitle = checkDatas[0].formName;
	if (saveAsGroupName == '' || saveAsGroupName == null) {
		$.simpleAlert(应用分类不允许为空, 'info');
		enableAll();
		return false;
	}
	if (reportTitle == '') {
		$.simpleAlert(表单名称不允许为空, 'info');
		enableAll();
		return false;
	}
	if (reportTitle.length > 20) {
		$.simpleAlert(表单名称长度不能超过20个字符);
		enableAll();
		return false;
	}
	// if (!validateLengthAndSpace("表单名称", formTitle, 20)) {
	// return false;
	// }
	if (checkSymbols(reportTitle)) {
		$.simpleAlert("[" + 表单名称 + "]" + 不允许包含 + "|'\"+*/%^=\\!&:;~`#<>$" + 等字符);
		enableAll();
		return false;
	}
	if (checkSymbols(saveAsGroupName)) {
		$.simpleAlert("[" + 应用分类 + "]" + 不允许包含 + "|'\"+*/%^=\\!&:;~`#<>$" + 等字符);
		enableAll();
		return false;
	}
	if (reportTitle == oldTitle && $("#saveAsAppId").val() == $("#appId").val()) {
		$.simpleAlert('[' + reportTitle + ']' + 已存在, 'info');
		enableAll();
		return false;
	}
	$.simpleAlert(正在保存, "loading");
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		dataType: "json",
		data: {
			sid: sessionId,
			cmd: 'CONSOLE_M_FORM_COPY_MODEL',
			appid: $("#saveAsAppId").val(),
			modelType: "FM",
			reportTitle: reportTitle,
			formDefId: formDefId,
			groupName: saveAsGroupName,
			managed: $('#ifManaged').prop("checked"),
			proDefIds: proDefIds
		},
		ok: function (r) {
			if (r.result == 'ok') {
				$.simpleAlert("close");
				$.simpleAlert(保存成功, 'ok');
				$("#dialogSaveAs").dialog('close');
				var node = parent.bmtree.getSelectedNode();
				parent.refreshBMTree();
				parent.tryExpandListNode(node);
                callback();
			}
		},
		err: function () {
			enableAll();
			$.simpleAlert("close");
		}
	});
}
function updateFormTitleName(newName,modelId,appId,processGroupId){
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		dataType: "json",
		data: {
			sid: sessionId,
			cmd: 'CONSOLE_UPDATE_MODEL_NAME',
			requestType:"BMFormCategory",
			modelId:modelId,
			newName:newName,
			appId:appId,
			processGroupId:processGroupId
		},
		ok: function (r) {
			if (r.result == 'ok') {
				$.simpleAlert("close");
				$.simpleAlert(保存成功, 'ok');
				formApp.refreshCurrentList();
			}
		},
		err: function () {
			$.simpleAlert("close");
			enableAll();
		}
	});
}