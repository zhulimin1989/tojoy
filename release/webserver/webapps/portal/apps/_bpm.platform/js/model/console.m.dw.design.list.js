var managedBut;
$(document).ready(function () {
	$("#add").bind("click", function () {
		var appId = document.getElementById("frmMain").appId.value;
		parent.processCreateModel(parent.bmCategoryDW, categoryName, appId);
	});
	$("#delete").bind("click", function () {
		handerRemove();
	});
	$("#upMF").bind("click", function () {
		openUploadDialog();
	});
	$("#downMF").bind("click", function () {
		requestDownXMLDialog();
	});
	parent.refreshAddButton(addtoolbar);
	checkOne();
	checkAll();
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
	// 		$.simpleAlert(请选择数据窗口模型);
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
	// 		$.simpleAlert(请选择数据窗口模型);
	// 	} else {
	// 		$('#transferAddr').next().click(); // 授权移交
	// 		f();
	// 	}
	// 	return false;
	// });
	if (parent.subAdminPower) { // 派生管理员隐藏工具栏
		$(".awsui-toolbar").hide();
	}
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
		ids += $(checkbox).attr("gid") + " ";
	});
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		data: {
			sid: $("#sid").val(),
			cmd: cmd,
			type: 'dw',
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

function saveButDis() {
	if ($("table .awsui-checkbox[name]:checked").length == 1) {
		if ($("table .awsui-checkbox[name]:checked").attr('dwType') == '0') {
			$('#saveAs').hide();
		} else {
			$('#saveAs').show();
		}
		//$('#openTest').show();
	} else {
		$('#saveAs').hide();
		//$('#openTest').hide();
	}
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
			saveButDis();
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
			saveButDis();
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
		saveButDis();
	});
	$(".check-group").on("ifUnchecked", function () {
		checkObjs.each(function (i) {
			$(this).prop("checked", false);
			$(this).check("update");
		});
		hideRemoveBtn();
		saveButDis();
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

// 上传xml文件
function openUploadDialog() {
	//TODO 上传需要重构
	// var sessionId = document.getElementsByName('sid')[0].value;
	// var filter = '[["*.zip;*.jar;","*.zip;*.jar;"]]';
	// FlexWindow.get("CC_Flex_File", {
	// width : 550,
	// height : 350
	// }).show({
	// sid : sessionId,
	// flag1 : 'Model',
	// flag2 : 'Workflow',
	// rootDir : "tmp",
	// maxFileSize : 2 * 1024 * 1024,
	// maxUpLength : 1,
	// filesToFilter : filter
	// });
	return false;
}

// 下载模型文件的对话框
function requestDownXMLDialog() {
	var selectList = selectChecked(document.frmMain);
	if (selectList == '') {
		$.simpleAlert(请选中要下载的模型, "info", 2000);
		return false;
	}
	openWindow(下载模型文件, 600, 350);
	document.frmMain.cmd.value = "CONSOLE_M_PROCESS_DOWNLOADXML_DATA_JSON";
	document.frmMain.target = "AWS_DW_Operate_DlgPage";
	document.frmMain.submit();
	return false;
}

function importAction(form, cmd) {
	$.simpleAlert(正在加载模型 + "...", "loading", "no", {
		model: true
	});
	awsui.ajax.request({
		url: './w',
		type: 'POST',
		data: "sid=" + encodeURIComponent($('#sid').val()) + "&cmd=" + cmd + "&processGroupName=",
		success: function (msg) {
			$.simpleAlert("close");
			$.simpleAlert(msg, "info", 2000);
			window.location.reload(true);
		}
	});
}

// 上传数据窗口模型xml
function openXMLUploadDialog(processGroupName) {
	//TODO 重构
	// var sessionId = document.getElementsByName('sid')[0].value;
	// var filter = '[["*.xml","*.xml"]]';
	// FlexWindow.get("CC_Flex_File", {
	// width : 550,
	// height : 350
	// }).show({
	// sid : sessionId,
	// flag1 : 'DWXML',
	// flag2 : processGroupName,
	// rootDir : "tmp",
	// maxFileSize : 2 * 1024 * 1024,
	// maxUpLength : 1,
	// filesToFilter : filter
	// });
	return false;
}

// 上传dwxml文件后回调
function importXMLAction(form, cmd, processGroupName) {
	$.simpleAlert(正在上传数据窗口模型文件 + "...", "loading", "no", {
		model: true
	});
	awsui.ajax.request({
		url: './w',
		type: 'POST',
		data: "sid=" + encodeURIComponent($('#sid').val()) + "&cmd=" + cmd + "&processGroupName=",
		success: function (msg) {
			$.simpleAlert("close");
			$.simpleAlert(msg, "info", 2000);
			window.location.reload(true);
		}
	});
}

// 下载 xml文件的对话框
function requestDownDWXMLDialog(form, id, mycmd, title) {
	if (id == '') {
		$.simpleAlert(请选中要下载的模型, "info", 2000);
		return false;
	}
	openWindow(下载模型文件, 600, 350);
	document.frmMain.cmd.value = "CONSOLE_M_PROCESS_DOWNLOADXML_DATA_JSON";
	document.frmMain.target = "AWS_DW_Operate_DlgPage";
	document.frmMain.submit();
	return false;
}

function openWindow(title, width, height) {
	$("form").append("<div title=" + title + " style='width:" + width + "px;height:" + height + "px;display:none;' id='dialog-normal'><div style='height:100%;width:100%'><iframe name='AWS_DW_Operate_DlgPage' id='AWS_DW_Operate_DlgPage'></iframe></div></div>");
	$("#dialog-normal").attr("title", title);
	$("#dialog-normal").dialog();
}

// 打开编辑数据方案tab页
function editingTheProgramData(tabTitle, processDefId, iconClassName, url) {
	var frameName = "AWS_BM_Tab_WF_" + processDefId;
	var tabId = frameName;
	var htmlSrc = url;
	parent.parent.createViewTab(tabId, tabTitle, iconClassName, htmlSrc, frameName);
}

function selectCheckedProcessGroupId(form) {
	var x = "DataWindow";
	for (var i = 0; i < form.elements.length; i++) {
		var obj = form.elements[i];
		var gid = obj.attributes.gid;
		if ((true == obj.checked) && (obj.type == 'checkbox') && (false == obj.disabled) && gid != null) {
			x = (x + " DataWindow" + gid.value);
		}
	}
	if (x != '') {
		var arr = x.split(' ');
		arr.shift();
		//去除第一个空格
		x = arr.join(' ');
	}
	return x;
}

function handerRemove(checkDatas) {
    var selectList = checkDatas.join(" ");
	var selectListGroup = selectCheckedProcessGroupId(document.frmMain);
	if (checkDatas.length == 0) {
		$.simpleAlert(请选中要删除的数据窗口模型, "info", 2000);
		return false;
	} else {
		var options = {
			title: 提示,
			content: 确认要删除选中的数据窗口模型吗 + "？",
			onConfirm: function () {
				$.simpleAlert(正在删除选中数据窗口模型请稍候 + "...", "loading", "no", {
					model: true
				});
				awsui.ajax.request({
					url: './jd',
					type: 'POST',
					dataType: "json",
					alert: false,
					data: {
						cmd: "CONSOLE_M_DW_VIEW_REMOVE",
						sid: $("#sid").val(),
						ids: selectList,
						appId: $("#appId").val()
					},
					success: function (ro) {
						$.mask("close");
						$.simpleAlert("close");
						if (ro.result == "ok") {
							// 刷新当前窗口和树
							$.simpleAlert(删除成功, "ok", 2000);
							refreshHtml(ro.data.html);
							parent.refreshLastList();
							parent.parent.closeModelTab(selectListGroup);
							dwApp.refreshCurrentList();
						} else {
							$.simpleAlert(ro.msg, ro.result, 2000);
							if (ro.data.isrefresh) {
								refreshHtml(ro.data.html);
								parent.refreshLastList();
								parent.parent.closeModelTab(selectListGroup);
							}
						}
						if ($("table .awsui-checkbox:checked").length == 0) {
							hideRemoveBtn();
						}
					}
				});
			}
		};
		$.confirm(options);
		return false;
	}
}

/** *****************uploadresult******************* */
function uploadresult() {
	var msg = document.frmMain.uploadResult.value;
	if (msg == '<#uploadResult>') {
	} else if (msg == 'upfileError') {
		$.simpleAlert(上传模型错误请上传正确的模型, "error", 2000);
	} else if (msg == 'none') {
	} else {
		$.simpleAlert(msg, "info", 2000);
	}
	if (parent.BMView.getCurrentNode()) {
		if (!parent.BMView.getCurrentNode().leaf) {
			parent.BMView.getCurrentNode().reload();
		} else {
			if (parent.BMView.getCurrentNode().parentNode)
				parent.BMView.getCurrentNode().parentNode.reload();
		}
	}
}

// 打开新建数据窗口模型界面
function btnWFUserWorklistDesignHandle(form, processDefId, processGroupName, title) {
	var url = "./w?sid=" + form.sid.value + "&cmd=CONSOLE_M_DW_DESIGN_PAGE&processGroupName=" + encodeURI(processGroupName) + "&title=" + encodeURI(title);
	if (title == "" || title == undefined) {
		parent.parent.createViewTab("DataWindow" + processDefId, processGroupName, "", url);
	} else {
		parent.parent.createViewTab("DataWindow" + processDefId, title, "", url);
	}
	try {
		parent.refreshNavAndList();
	} catch (e) {
		parent.parent.refreshNavAndList();
	}
}


// 创建数据窗口模型
function createDataWindow(form, processDefId, categoryName, processGroupId, title) {
	var processGroupName = $("input[value="+processDefId+"]").attr("dwtitle");
	var url = "./w?sid=" + form.sid.value + "&cmd=CONSOLE_M_DW_DESIGNER_CONFIG_OPEN&processDefId=" + processDefId + "&processGroupName=" + encodeURI(processGroupName) + "&processGroupId=" + processGroupId +
		"&title=" + encodeURI(title) + "&appId=" + $("#appId").val();
	parent.parent.createViewTab("DataWindowVue" + processGroupId, "<i class='awsui-iconfont' style='color:#5bc376;font-size: 16px;padding-right: 5px;'>&#59804;</i> " + title, "", url);
}

//最后删除
function openNewDataWindow() {
	var form = document.frmMain;
	var processDefId = selectChecked(document.frmMain);
	var processGroupName = $("input[value="+processDefId+"]").attr("dwtitle");
	var processGroupId = $("input[value="+processDefId+"]").attr("gid");
	var title = processGroupName;
	var url = "./w?sid=" + form.sid.value + "&cmd=CONSOLE_M_DW_DESIGN_PAGE&processDefId=" + processDefId + "&processGroupName=" + encodeURI(processGroupName) + "&processGroupId=" + processGroupId + "&title=" + encodeURI(title) + "&appId=" + $("#appId").val();
	if (title == "" || title == undefined) {
		parent.parent.createViewTab("DataWindow" + processGroupId, "<i class='awsui-iconfont' style='color:#5bc376;font-size: 16px;padding-right: 5px;'>&#59804;</i> " + processGroupName+"(preV)", "", url);
	} else {
		parent.parent.createViewTab("DataWindow" + processGroupId, "<i class='awsui-iconfont' style='color:#5bc376;font-size: 16px;padding-right: 5px;'>&#59804;</i> " + title+"(preV)", "", url);
	}
}

//动态刷新列表
function refreshHtml(html) {
	$("#list tr").each(function (i) {
		if (i != 0) {
			$(this).remove();
		}
	});
	$("#list").append(html);
	$("#list input[type='checkbox']").each(function () {
		$(this).check();
		$(this).parent().css({
			position: "relative"
		});
	});
	checkOne();
}

//刷新页面
function refreshThisPage() {
	//var selectList = selectChecked(document.frmMain);
	awsui.ajax.request({
		url: './jd',
		type: 'POST',
		dataType: "json",
		data: {
			cmd: "CONSOLE_M_DW_VIEW_GETDWLISTHTML_JSON",
			sid: $("#sid").val(),
			categoryName: categoryName,
			appId: $("#appId").val()
		},
		success: function (ro) {
			// 刷新当前窗口和树
			refreshHtml(ro.data.html);
			parent.refreshLastList();
			//parent.parent.closeModelTab(selectList);
		}
	}, false);
}

function getDwNavList() {
	var chkObj = $("table .awsui-checkbox[name]:checked");
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		dataType: "json",
		data: {
			sid: $('#sid').val(),
			cmd: 'CONSOLE_M_DW_DESIGN_GET_NAV_LIST',
			proGroupId: chkObj.attr("gid"),
			appId: $('#appId').val()
		},
		ok: function (r) {
			if (r.result == 'ok') {
				var htm = r.data.htm;
				var obj = $("#navList tbody");
				obj.empty();
				obj.append(htm);
				$("#navList input[type='checkbox']").check();
			}
		},
		err: function () {
		}
	});
}

function getAppList() {
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		dataType: "json",
		data: {
			sid: $('#sid').val(),
			cmd: 'CONSOLE_M_BM_TREE_DATA_JSON_LIST',
			requestType: "BMRoot",
			param1: "0",
			appId: $("#appId").val()
		},
		ok: function (r) {
			var options = r.data.newArr;
			var opt = {
				width: 370,
				data: options
			};
			var appid = $("#appId").val();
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
			sid: $('#sid').val(),
			cmd: 'CONSOLE_M_BM_TREE_DATA_JSON_LIST',
			requestType: "BMApps",
			param1: appid,
			param2: appid,
			appId: appid
		},
		ok: function (r) {
			var options = r.data.newArr;
			var optgrop = {
				width: 370,
				data: options,
				tags: true,
				allowClear: true,
				placeholder: 请选择或输入一个应用分类
			};
			$("#saveAsCatogeryName").empty()
			;
			$("#saveAsCatogeryName").select2(optgrop);
		},
		err: function () {
		}
	});
}

//另存为 bo
function saveAsBut(checkDatas) {
	if(checkDatas.length > 1) {
		$.simpleAlert("请勾选一条记录", "error", "no");
		return;
	}
	if(checkDatas[0].dwType == 0){
		$.simpleAlert("流程视图不允许另存为", "error", "no");
		return;
	}
	enableAll();
	managedBut.changeStatus(false);
	$('#saveAsDwTitle').val('');
	getDwNavList();
	//另存为对话框
	var opt = {
		title: 另存 + "...",
		buttons: [{
			text: 确定,
			cls: 'blue',
			handler: function () {
				disableAll();
				saveAsOkFun(checkDatas);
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
	var chkObj = $("table .awsui-checkbox[name^=chk_]:checked");
}

function saveAsOkFun(checkDatas) {
	var saveAsCatogeryName = $.trim($("#saveAsCatogeryName").val());
	var saveAsDwTitle = $.trim($('#saveAsDwTitle').val());
	var oldTitle = checkDatas[0].title;
	var dwdefid =checkDatas[0].processGroupId?checkDatas[0].processGroupId:"";
	if (saveAsCatogeryName == '') {
		$.simpleAlert('[' + 应用分类 + ']' + 不允许为空, 'info');
		enableAll();
		return false;
	}
	if (saveAsDwTitle == '') {
		$.simpleAlert('[' + 数据窗口名称 + ']' + 不允许为空, 'info');
		enableAll();
		return false;
	}
	if (checkSymbols(saveAsCatogeryName)) {
		$.simpleAlert("[" + 应用分类 + "]" + 不允许包含 + "|'\"。、，+*/%^=\\!&:;~`#<>$" + 等字符, 'info');
		enableAll();
		return false;
	}
	if (checkSymbols(saveAsDwTitle, false)) {
		$.simpleAlert("[" + 数据窗口名称 + "]" + 不允许包含 + "|'\"。、，+*/%^=\\!&:;~`#<>$" + 等字符, "info", 2000);
		enableAll();
		return false;
	}
	if ($.trim(oldTitle) == saveAsDwTitle) {
		$.simpleAlert('[' + oldTitle + ']' + 已存在, 'info');
		enableAll();
		return false;
	}
	var navIds = "";
	$('.nav-chk:checked').each(function () {
		navIds += $.trim($(this).val()) + ",";
	});
	if (navIds.length > 0) navIds = navIds.substring(0, navIds.length - 1);
	$.simpleAlert(正在保存 + "...", "loading");
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		dataType: "json",
		data: {
			sid: $('#sid').val(),
			cmd: 'CONSOLE_M_DW_COPY_MODEL',
			appid: $("#saveAsAppId").val(),
			modelType: "DW",
			dwDefId: dwdefid,
			dwTitle: $.trim(saveAsDwTitle),
			catgoryName: saveAsCatogeryName,
			processDefId: checkDatas[0].processDefId?checkDatas[0].processDefId:"",
			managed: $('#ifManaged').prop("checked"),
			navIds: navIds
		},
		ok: function (r) {
			if (r.result == 'ok') {
				$.simpleAlert("close");
				enableAll();
				$.simpleAlert(保存成功, 'ok');
				$("#dialogSaveAs").dialog('close');
				parent.refreshBMTree();
				dwApp.refreshCurrentList();
			}
		},
		err: function () {
			$.simpleAlert("close");
			enableAll();
		}
	})
	;
}
function updateDWTitleName(newName,modelId,appId,processGroupId){
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		dataType: "json",
		data: {
			sid: sid,
			cmd: 'CONSOLE_UPDATE_MODEL_NAME',
			requestType:"BMDWCategory",
			modelId:modelId,
			newName:newName,
			appId:appId,
			processGroupId:processGroupId
		},
		ok: function (r) {
			if (r.result == 'ok') {
				$.simpleAlert("close");
				$.simpleAlert(保存成功, 'ok');
				dwApp.refreshCurrentList();
			}
		},
		err: function () {
			$.simpleAlert("close");
			enableAll();
		}
	});
}
function openStart(processDefId,dwType) {
	var title = 启动权限;
	if(dwType == 1){
		title = 增删权限;
	}
	var url = './w?sid=' + sid + '&cmd=CONSOLE_M_COMMON_SECURITYGROUP_OPEN&id=' + processDefId + "&permissionType=process";
	var height = 500;
	var width = 700;
	$("#moduleACDialog").height(height - 80);
	$("#moduleACDialog").width(width);
	$("#startupFrame").height(height - 165);
	var opt = {
		buttons: [{
			text: 关闭,
			handler: function () {
				$("#moduleACDialog").dialog("close");
			}
		}]
	};
	if (title) {
		opt.title = title;
	}
	$("#moduleACDialog").dialog(opt);
	$("#startupFrame").attr("src", url);
}