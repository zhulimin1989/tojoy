$(document).ready(function () {
	checkOne();
	checkAll();
	if (parent.subAdminPower) { // 派生管理员隐藏工具栏
		$(".awsui-toolbar").hide();
	}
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
	// 		$.simpleAlert(请选择BO模型);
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
	// 		$.simpleAlert(请选择BO模型);
	// 	} else {
	// 		$('#transferAddr').next().click(); // 授权移交
	// 		f();
	// 	}
	// 	return false;
	// });
	$("#datasource,#target").select2();
	//另存为下拉框初始化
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
			sid: sessionId,
			cmd: cmd,
			type: 'bo',
			modelId: ids.trim(),
			target: target
		},
		success: function (r) {
			$('.addr').val("");
			if (type == "transfer") {
				parent.refreshBMTree();
				boApp.refreshCurrentList();
			}
		}
	});
}

function createBOModel() {
	var appId = document.getElementById("frmMain").appId.value;
	parent.processCreateModel('BMBOCategory', groupName, appId);
}

function checkOne() {
	var checkObjs = $("table .awsui-checkbox[name^=chk_]");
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
			getLenChk();
			showRemoveBtn();
		});
		$(this).on("ifUnchecked", function () {
			var length = checkObjs.length - 1;
			if (length == -1)
				return;
			$(".check-group").prop("checked", false);
			$(".check-group").check("update");
			if ($("table .awsui-checkbox[name^=chk_]:checked").length == 0) {
				hideRemoveBtn();
			}
			getLenChk();
		});
	});
}

function checkAll() {
	var checkObjs = $("table .awsui-checkbox[name^=chk_]");
	$(".check-group").on("ifChecked", function () {
		checkObjs.each(function (i) {
			$(this).prop("checked", true);
			$(this).check("update");
		});
		showRemoveBtn();
		getLenChk();
	});
	$(".check-group").on("ifUnchecked", function () {
		checkObjs.each(function (i) {
			$(this).prop("checked", false);
			$(this).check("update");
		});
		hideRemoveBtn();
		getLenChk();
	});
}

function showRemoveBtn() {
	$("#remove").show();
	$("#add").css("margin-right", "0px");
}

function hideRemoveBtn() {
	$("#remove").hide();
	$("#add").css("margin-right", "10px");
}

function showSaveAsBtn() {
	//另存为
	$('#saveAs').parent().show();
}

function hideSaveAsBtn() {
	$('#saveAs').parent().hide();
}

function getLenChk() {
	var len = $("table .awsui-checkbox[name^=chk_]:checked").length;
	if (len == 1) {
		showSaveAsBtn();
	} else {
		hideSaveAsBtn();
	}
}

function removeBOModel() {
	execMyCommand(frmMain, 'CONSOLE_M_BO_DESIGN_REMOVE');
}

// 加载bo数据
function loadFromBOModel(tableName, isImpData) {
	if(window.isDingDingDaRuntime){
		openUpgradeService("外部表结构");
		return;
	}
	parent.$("#window-masks").show();
	var options = {
		width: '100%',
		height: 380,
		nextCls: 'button btn',
		prevCls: 'button btn',
		finishCls: 'button btn',
		items: [
			{title: 基本信息, des: ""},
			{title: 表信息预览, des: ""},
			{title: 导入, des: 点击完成按钮完成BO加载}
		],
		onNext: function (options) {
			if (options.currentStep == 0) {  //加载表信息
				if ($("#tableName").val().trim() == '') {
					$.simpleAlert(表名称不允许为空, "info", 2000);
					return false;
				}
				if ($("#tableName").val().trim().toUpperCase().indexOf('BO_') == 0) {
					$.simpleAlert(只允许加载非AWSBO表, "info", 2000);
					return false;
				} else {
					if ($("#isImpData").prop("checked")) {
						$("#tableData").show();
					}
					if (!loadBoItemsData()) {
						return false;
					}
					loadBoData();
				}
			} else if (options.currentStep == 1) {
				if (!checkBoTabName()) {
					return false;
				}
				if ($("#isImpData").prop('checked')) {
					$("#finishContent").hide();
				} else {
					$("#finishContent").show();
				}
			}
			return true;
		},
		onPrev: function (options) {
			return true;
		},
		onFinish: function (options) {
			if ($("#isImpData").prop('checked')) {
				$("#jinduDiv").show();
			}
			createMetadata();
			return true;
		}
	};
	var options2 = {
		onClose: function () {
			parent.$("#window-masks").hide();
		}
	};
	$("#awsui-wizard").wizard("destroy");
	$("#awsui-wizard").wizard(options);
	$("#wizard-dig").dialog(options2);
	$(".dlg-close").unbind().bind("click", function () {
		if (isCreate) {
			if (msg.length > 0) {
				parent.$("#window-masks").hide();
				window.location = "./w?sid=" + sessionId + "&cmd=CONSOLE_M_BO_DESIGN_LIST&groupName=" + encodeURI($("#groupName").val()) + "" + "&appId=" + $("#appId").val();
			} else {
				$.simpleAlert(请求未执行完毕不能关闭, "info", 2000);
			}
		} else {
			parent.$("#window-masks").hide();
			$("#wizard-dig").dialog("close");
			$("#awsui-wizard").find(".awsui-wizard-head").remove();
			$("#awsui-wizard").find(".awsui-wizard-bar").remove();
			$("#awsui-wizard").find(".awsui-wizard-bottom").remove();
		}
	});
}

//加载BO的数据
function loadBoData() {
	if (!$("#isImpData").prop('checked')) {
		$("#tableDataDiv").hide();
		return;
	}
	$("#tableDataDiv").show();
	awsui.ajax.request({
		url: './jd',
		dataType: 'json',
		data: {
			sid: sessionId,
			cmd: 'CONSOLE_M_BO_DESIGN_LOADBODATA',
			tableName: $("#tableName").val(),
			datasource: $("#datasource").val()
		},
		success: function (r) {
			var data = r.data;
			$("#boDataList").html(data);
		}
	});
}

//加载BO的列信息
function loadBoItemsData() {
	var re = false;
	var isImpData = $("#isImpData").prop('checked');
	awsui.ajax.request({
		url: './jd',
		dataType: 'json',
		async: false,
		data: {
			sid: sessionId,
			cmd: 'CONSOLE_M_BO_DESIGN_LOADBOITEMS',
			groupName: $("#groupName").val(),
			tableName: $("#tableName").val(),
			isImpData: isImpData,
			datasource: $("#datasource").val(),
			appId: $("#appId").val()
		},
		ok: function (r) {
			re = true;
			var data = r['data'];
			//$("#boName").val(r['boName']);
			$("#entityExit").html(data['tablePrefix']);
			$("#boName").val(data['boName']);
			$("#lists").html(data['data']);
		}
	});
	return re;
}

function checkBoTabName() {
	var re = false;
	var boName = $("#boName").val();
	var valid = /[\|\'\"\.\。\、\，\+\*\/\%\^\=\\\!\&\:\;\~\`\#\$\@]+/;
	var isIncSpace = /\s/;
	if (valid.test(boName)) {
		$.simpleAlert(BO表名不合法, "info", 2000);
		return re;
	}
	if (isIncSpace.test(boName)) {
		$.simpleAlert(BO表名不允许包含空格, "info", 2000);
		return re;
	}
	awsui.ajax.request({
		url: './jd',
		dataType: 'json',
		async: false,
		data: {
			sid: sessionId,
			cmd: 'CONSOLE_M_BO_DESIGN_CHECKBONAME',
			appId: $("#appId").val(),
			target: $("#target").val(),
			boTabName: boName,
			tableName: $("#tableName").val()
		},
		ok: function (r) {
			re = true;
		}
	});
	return re;
}

var msg = '';  //执行完请求的返回信息
var isCreate = false;  //导入表是否点击了完成按钮
var bar;

function go() {
	var obj = document.getElementById("bar");
	obj.style.width = parseInt(obj.style.width) + 1 + "%";
	obj.innerHTML = obj.style.width;
	if (obj.style.width == "100%") {
		window.clearInterval(bar);
	}
}

function createMetadata() {
	isCreate = true;
	var isImpData = $("#isImpData").prop("checked");
	if (isImpData) {
		//getExportedDataCount();
	} else {
		$.simpleAlert(正在提交数据请稍候 + "...", "loading", 30000, {
			model: false
		});
	}
	var createFailOperat = '';
	if (isImpData) {
		createFailOperat = $("input[name='errorOper']:checked").val();
	}
	awsui.ajax.request({
		url: './jd',
		dataType: 'json',
		data: {
			sid: sessionId,
			cmd: 'CONSOLE_M_BO_DESIGN_CREATEMETADATA',
			appId: $("#appId").val(),
			groupName: $("#groupName").val(),
			tableName: $("#tableName").val(),
			isImpData: isImpData,
			datasource: $("#datasource").val(),
			createFailOperat: createFailOperat,
			boTabName: $("#boName").val(),
			target: $("#target").val()
		},
		err: function (response, options) {
			msg = "error";
			$.simpleAlert(response.err, response.result, 2000);
			return false;
		},
		ok: function (response, options) {
			var data = response.data;
			msg = "ok";
			if (!isImpData) {
				$.simpleAlert(存储创建成功, "ok", 2000, {
					model: false
				});
			}
			$("#jinduInfo").html(data);
		}
	});
}

function downloadBOModel() {
	awsui.MessageBox.alert(提示, 开发中);
	return false;
}

function uploadBOModel() {
	awsui.MessageBox.alert(提示, 开发中);
	return false;
}

function execMyCommand(form, mycmd) {
	form.cmd.value = mycmd;
	if (mycmd == 'CONSOLE_M_BO_DESIGN_REMOVE') {
		var selectList = selectChecked(form);
		if (selectList == '') {
			$.simpleAlert(请选择要删除的存储模型 + " ", "info", 2000, {
				model: false
			});
			return false;
		} else {
			var options = {
				title: 提示,
				content: 确定要删除吗 + 删除选中的BO模型后业务数据也将被删除,
				onConfirm: function () {
					$.simpleAlert(正在提交数据请稍候 + "...", "loading", 30000, {
						model: false
					});
					var myURL = encodeURI("./jd?sid=" + sessionId + "&cmd="
						+ mycmd + '&groupName=' + groupName + '&boDefId='
						+ selectList);
					awsui.ajax.request({
						url: myURL,
						method: 'POST',
						ok: function (response, options) {
							boApp.refreshCurrentList();
							parent.refreshLastList();
							parent.parent.closeModelTab(selectList);
						}
					});
				}
			};
			$.confirm(options);
			return false;
		}
	}
}
function removeBOModel(checkDatas) {
	var selectList = checkDatas.join(" ");
	if (selectList == '') {
		$.simpleAlert(请选择要删除的存储模型 + " ", "info", 2000, {
			model: false
		});
		return false;
	} else {
		var options = {
			title: 提示,
			content: 确定要删除吗 + 删除选中的BO模型后业务数据也将被删除,
			onConfirm: function () {
				$.simpleAlert(正在提交数据请稍候 + "...", "loading", 30000, {
					model: false
				});
				var myURL = encodeURI("./jd?sid=" + sessionId + "&cmd=CONSOLE_M_BO_DESIGN_REMOVE"
					+ '&groupName=' + groupName + '&boDefId='
					+ selectList);
				awsui.ajax.request({
					url: myURL,
					method: 'POST',
					ok: function (response, options) {
						$.simpleAlert("close");
						boApp.refreshCurrentList();
						parent.refreshLastList();
						parent.parent.closeModelTab(selectList);
					}
				});
			}
		};
		$.confirm(options);
		return false;
	}
}
function checkBOStruct(checkDatas) {
	var ids = checkDatas.join(" ");
	var url = "./w?sid=" + sessionId + "&cmd=CONSOLE_M_BO_DESIGN_CHECKBOSTRUCTURE&groupName=" + encodeURI($("#groupName").val()) + "&appId=" + $("#appId").val() + "&selects=" + ids;
	parent.$('#checkStructModelIframe').attr('src', url);
	parent.$('#checkStructModel-dialog').attr('title', 结构检查);
	parent.$("#checkStructModel-dialog").dialog({
		height: 400,
		width: 760,
		onClose: function () {
			//window.location = "./w?sid=" + sessionId + "&cmd=CONSOLE_M_BO_DESIGN_LIST&groupName=" + encodeURI($("#groupName").val()) + "" + "&appId=" + $("#appId").val();
			boApp.refreshCurrentList();
		}
	});
}

function ajaxRepairModel(ids, that) {
	var all = false;
	if (ids == '') {
		all = true;
		ids = boModelIds;
	} else {
		ids += ',';
	}
	var param = {"errModelIdArr": ids};
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		dataType: "json",
		loadingText: 正在修复请稍等 + "...",
		data: {
			sid: sid,
			cmd: 'CONSOLE_M_BO_DESIGN_REPAIRBOSTRUCT',
			params: awsui.encode(param)
		},
		ok: function (r) {
			if (all) {
				parent.$("#checkStructModel-dialog").dialog("close");
			} else if ($("#checkInfoTab").find("tr").length < 3) {
				parent.$("#checkStructModel-dialog").dialog("close");
			} else {
				$(that).closest("tr").remove();
			}
		}
	});
}

function autoSelectAll(form) {
	var selCount = 0;
	var totalCount = 0;
	$("#mainTab input[type='checkbox']").each(function () {
		totalCount++;
		if ($(this).prop("checked")) {
			selCount++;
		}
	});
	if (totalCount == selCount) {
		$("#mainTab input[type='checkbox']").each(function () {
			$(this).check("option", "checked", false);
		});
	} else {
		$("#mainTab input[type='checkbox']").each(function () {
			$(this).check("option", "checked", true);
		});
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
				var prefix = e.params.data.prefix;
				$('#newNntityExit').val(getSelectType() + prefix + "_");
				appIdChangeFun(curappid);
			});
		},
		err: function () {
		}
	});
}

function getSelectType(checkDatas) {
	if (checkDatas&&checkDatas.length == 1) {
		var entitytype = checkDatas[0].entityType;
		if (entitytype == 'VIEW') {
			return 'VIEW_';
		}
	}
	return "BO_";
}

//select change事件
var categoryData = undefined;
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
			categoryData = options;
			var optgrop = {
				width: 370,
				data: options,
				tags: true,
				allowClear: true,
				placeholder: 请选择或输入一个应用分类
			};
			$("#saveAsGroupName").empty();
			$("#saveAsGroupName").select2(optgrop);
			$("#saveAsGroupName").val($("#groupName").val()).trigger("change");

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
	enableAll();
	managedBut.changeStatus(false);
	$('#saveAsTableName').val('');
	$('#saveAsTableTitle').val('');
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
				enableAll();
				saveAsDialog.dialog('close');
			}
		}
		],
		onClose: function () {
			enableAll();
		}

	};
	var saveAsDialog = $("#dialogSaveAs").dialog(opt);
	var ss = $('#newNntityExit').val();
	$('#newNntityExit').val(getSelectType(checkDatas) + ss.substring(ss.indexOf('_') + 1));
}

function saveAsOkFun(checkDatas) {
	var saveAsGroupName = $.trim($("#saveAsGroupName").val());
	var saveAsTableName = $.trim($("#saveAsTableName").val());
	var entityName = $.trim($('#newNntityExit').val()) + saveAsTableName;
	var entityTitle = $.trim($("#saveAsTableTitle").val());
	var bodefid = checkDatas[0].id;
	var oldEntityName = checkDatas[0].name;
	var boType =checkDatas[0].entityType;
	if (entityName == oldEntityName) {
		$.simpleAlert('[' + oldEntityName + ']' + 表已存在, 'info');
		enableAll();
		return false;
	}
	if (saveAsGroupName == '') {
		$.simpleAlert(模型分类不可为空, 'info');
		enableAll();
		return false;
	}
	if (entityTitle == '') {
		$.simpleAlert(存储模型标题不可为空, 'info');
		enableAll();
		return false;
	}
	if (checkSymbols(entityTitle)) {
		$.simpleAlert(存储模型标题不允许包含 + "|'\"。、，+*/%^=\\!&:;~`#<>$" + 等字符, 'info', 2000, {
			model: true
		});
		enableAll();
		return false;
	}
	if (saveAsTableName == "") {
		saveAsTableName = 系统默认;
	}
	$.simpleAlert(正在保存 + "...", "loading");
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		dataType: "json",
		data: {
			sid: sessionId,
			cmd: 'CONSOLE_M_BM_COPY_METADATA_MODEL',
			appid: $("#saveAsAppId").val(),
			modelType: "Bo",
			boDefId: bodefid,
			entityName: saveAsTableName,
			groupName: saveAsGroupName,
			boType: boType,
			entityTitle: entityTitle,
			managed: $('#ifManaged').prop("checked")
		},
		ok: function (r) {
			if (r.result == 'ok') {
				$.simpleAlert("close");
				$.simpleAlert(保存成功, 'ok');
				$("#dialogSaveAs").dialog('close');
				var node = parent.bmtree.getSelectedNode();
				parent.refreshBMTree();
				parent.tryExpandListNode(node);
				boApp.refreshCurrentList();
			}
		},
		err: function () {
			$.simpleAlert("close");
			enableAll();
		}
	});
}
function updateBOTitleName(newName,modelId){
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		dataType: "json",
		data: {
			sid: sessionId,
			cmd: 'CONSOLE_UPDATE_MODEL_NAME',
			requestType:"BMBOCategory",
			modelId:modelId,
			newName:newName,
		},
		ok: function (r) {
			if (r.result == 'ok') {
				$.simpleAlert("close");
				$.simpleAlert(保存成功, 'ok');
				boApp.refreshCurrentList();
                try {
                    parent.refreshLastList();
                } catch (e) {
                }
			}
		},
		err: function () {
			$.simpleAlert("close");
			enableAll();
		}
	});
}
