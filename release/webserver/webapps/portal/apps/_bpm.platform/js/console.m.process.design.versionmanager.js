var p;
var versionGrid;
$(document).ready(function () {
	if (!PALProcessUpdate) {
		$('.developProc').remove();
	}
	createGrid();
	$("#newGroupName").combobox({
		multiple: false,
		value: "",
		listHeight: 90,
		source: processDefGroupNames
	});
	if (!isDevelopApp) {
		$(".developProc").remove();
	}
	if (parent.isReadOnlyAppAuth) {
		$(".publicProc").remove();
	}
});

function createGrid() {
	var obj = {
		width: parent.$("#dialog_wf_version_area").width() - 2,
		topVisible: false,
		height: 207, //与height互斥 默认false
		bottomVisible: false,
		editable: true,
		scrollModel: {
			horizontal: false
		},
		selectionModel: {
			type: "row",
			mode: "single"
		}
	};
	obj.colModel = [{
		title: 版本,
		width: 50,
		dataType: "string",
		dataIndx: "version",
		editable: false,
		align: "left"
	}, {
		title: 流程名称,
		width: 220,
		dataType: "string",
		dataIndx: "processName",
		editable: false,
		align: "left"
	},  {
		title: 数量,
		width: 60,
		dataType: "String",
		dataIndx: "processCount",
		editable: false,
		align: "right"
	},{
		title: 发布时间,
		width: 150,
		dataType: "string",
		hidden: false,
		dataIndx: "releaseTime",
		editable: false,
		align: "center"
	}, {
		title: 状态,
		width: 70,
		dataType: "string",
		hidden: false,
		dataIndx: "newVersionStatus",
		editable: false,
		align: "left"
	}, {
		title: "UUID",
		width: 271,
		dataType: "string",
		hidden: false,
		dataIndx: "ID",
		editable: true,
		align: "center",
		render: function (ui) {
			var rowData = ui.rowData, dataIndx = ui.dataIndx, cellData = rowData[dataIndx];
			return "<span style='font-family: \"Courier New\";'>" + cellData + "</span>";
		},
		editor: function (ui) {
			var $cell = ui.$cell, data = ui.data, rowIndx = ui.rowIndxPage, colIndx = ui.colIndx;
			var dataCell = $.trim(data[rowIndx][colIndx]);
			$cell.append("<input id='id' readonly='readonly' class='aws-grid-editor-default' type='text' value='" + dataCell + "'>");
		}
	}, {
		title: "isFirst",
		width: 0,
		dataType: "string",
		hidden: true,
		dataIndx: "isFirst"
	}];
	obj.dataModel = {
		location: "remote",
		sorting: "remote",
		paging: "remote",
		dataType: "JSON",
		method: "POST",
		curPage: 1, //当前页
		rPP: 10, //页数
		sortDir: "up", //排序规则
		getUrl: function () {
			return {
				url: "./jd",
				data: 'appId=' + parent.jQuery("#appId").val() + '&sid=' + sessionId + "&cmd=CONSOLE_M_PROCESS_VERSION_MANAGER_DATA_JSON&processDefId=" + processDefId
			};
		},
		getData: function (r) {
			return {
				curPage: r.data.curPage,
				totalRecords: r.data.totalRecords,
				data: r.data.data
			};
		}
	};
	versionGrid = $("#grid").awsGrid(obj);
	versionGrid.on("awsgridrowselect", function (evt, ui) {
		var rowIndx = ui.rowIndx, data = ui.dataModel.data;
		data[rowIndx][1] = true;
		versionGrid.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: 1
		});
	});
	versionGrid.on("awsgridrowunselect", function (evt, ui) {
		var rowIndx = ui.rowIndx, data = ui.dataModel.data;
		data[rowIndx][1] = false;
		versionGrid.awsGrid("refreshCell", {
			rowIndx: rowIndx,
			dataIndx: 1
		});
	});
	versionGrid.on("awsgridcellclick", function (evt, ui) {
		var rowIndx = ui.rowIndx, colIndx = ui.colIndx, column = ui.column, dataModel = ui.dataModel, data = dataModel.data;
		var check = ui.$td.find("input[type=checkbox]");
		if (column && column.dataIndx == 1) {
			if (data[rowIndx]["selectedRow"]) {
				versionGrid.awsGrid("selection", {
					type: 'row',
					method: 'remove',
					rowIndx: rowIndx
				});
			} else {
				versionGrid.awsGrid("selection", {
					type: 'row',
					method: 'add',
					rowIndx: rowIndx
				});
			}
			evt.stopPropagation();
			return false;
		}
	});
	$(".ui-grid-toolbar span").each(function () {
		if ($(this).html() != "") {
			$(this).css("marginTop", 5);
		}
	});
}

function openProcess(processDefinitionId, title, iconClass, appId) {
	parent.parent.document.getElementById('bm_navigation').contentWindow.openProcessDefCard(processDefinitionId, title, iconClass, appId);
	parent.parent.setTabNameByIndex(null, title);
}

//新建操作
function add() {
	var rows = versionGrid.awsGrid("getRows");
	if (rows.length == 0) {
		$.simpleAlert(请选择相应的流程创建新版本, "info", 2000);
		return false;
	}
	var rs = versionGrid.awsGrid("getData");
	var tmp = rs[0].versionNo;
	//截取最大版本号
	var versionNo = tmp;
	var versionId = parent.processDefVersionId;
	if (versionId == "") {
		versionId = rows[0].ID;
	}
	if (getSelected()) {
		var defId = getSelected();
		$.confirm({
			title: 提示,
			content: 确认将选中的版本流程为模板创建新版本流程吗 + "？",
			onConfirm: function () {
				$.simpleAlert(正在创建版本 + "...", "loading");
				parent.BPMNBiz.createNewVersion(defId, versionId, versionNo, null, function () {
					$.simpleAlert("close");
					$.simpleAlert(新版本创建成功将在设计器中打开, "ok", 2000, {
						model: true, callback: function () {
							parent.BPMNBiz.refreshNavAndList();
							var name = parent.process.title + " v" + parent.process.version + ".0(" + 设计 + ")";
							//设置当前标题
							try {
								parent.parent.setTabNameByIndex(null, name);
							} catch (e) {
							}
							setTimeout(function () {
								var newsrc = "./w?sid=" + sessionId + "&cmd=CONSOLE_M_PROCESS_DESIGNER_PORTAL";
								newsrc += "&processDefId=" + parent.process.processDefId;
								newsrc += "&categoryName=" + encodeURI(parent.categoryName);
								newsrc += "&processGroupId=" + parent.processGroupId;
								newsrc += "&processGroupName=" + encodeURI(parent.processGroupName);
								newsrc += "&isSupport=" + supports_canvas();
								newsrc += "&appId=" + parent.$("#appId").val();
								parent.window.location.href = newsrc;
							}, 200);
						}
					});
				});
			}
		});
	}
}

function getSelected() {
	var v = "";
	var rows = versionGrid.awsGrid("getRows");
	if (rows.length == 0 || rows == undefined) {
		$.simpleAlert(请选择流程, "info", 2000);
		return;
	}
	v = rows[0].ID;
	return v;
}

//删除操作
function del(com, grid) {
	var v = "";
	var rows = versionGrid.awsGrid("getRows");
	if (rows.length == 0) {
		$.simpleAlert(请选择要删除的记录, "info", 2000);
		return;
	}
	var selectedProcess = rows[0];
	var isContainFirstVersion = false;
	if (selectedProcess.isFirst == true) {
		isContainFirstVersion = true;
	}
	var allRows = versionGrid.awsGrid("getAllRows");
	if (allRows.length > 1 && isContainFirstVersion == true) {
		$.simpleAlert(第一个版本不允许删除, "warning", 2000);
		return;
	}
	v = selectedProcess.ID;
	$.confirm({
		title: 提示,
		content: 确认要删除吗,
		onConfirm: function () {
			$.simpleAlert(正在处理 + "...", "loading");
			var params = {
				sid: sessionId,
				cmd: "CONSOLE_M_PROCESS_VERSION_MANAGER_REMOVE",
				appId: parent.$("#appId").val(),
				processDefId: v,
				currentProcessDefId: parent.process.processDefId
			};
			awsui.ajax.request({
				url: "./jd",
				data: params,
				alert: false,
				success: function (data) {
					$.simpleAlert("close");
					$.mask("close");
					if (data.result == "error") {
						$.simpleAlert(data.msg, data.result, 2000);
					} else {
						if (parent.process.processDefId == v) {
							$.simpleAlert(删除成功页面将被关闭, "ok", 2000, {
								callback: function () {
									refreshGrid();
									parent.BPMNBiz.refreshNavAndList();
									parent.parent.closeCurrentTab();
								}
							});
						} else {
							$.simpleAlert(删除成功, "ok", 2000, {
								callback: function () {
									refreshGrid();
									//修正当前打开的版本信息
									parent.process.processDefId = data.data.processDefId;
									parent.process.versionStatus = data.data.versionStatus;
									parent.process.version = data.data.version;
									parent.processDefVersionId = data.data.processDefVersionId;
									parent.BPMNBiz.refreshVersion(parent.process.version, parent.process.versionStatus);
									parent.BPMNBiz.refreshNavAndList();
								}
							});
						}
					}
				}
			});
		}
	});
}

//刷新操作
function refreshGrid() {
	$("#grid").awsGrid("refreshDataAndView");
}

function supports_canvas() {
	return !!document.createElement('canvas').getContext;
}

//发布操作
function publishVersion(com, grid) {
	var versionStatus = '0';
	var v;
	var pName = "";
	if (getSelected()) {
		var rows = versionGrid.awsGrid("getRows");
		if (rows.length == 0) {
			$.simpleAlert(请选择要发布的流程, "info", 2000);
			return false;
		}
		versionStatus = rows[0].versionStatus;
		v = rows[0].ID;
		//pName=rows[0].
		if (versionStatus == '1') {
			$.simpleAlert(版本已经是发布状态, "info", 2000);
			return false;
		}
        try {
            wpsNpsEvent('click', '', wpsNpsFuncParam, 'publish', '', wpsNpsModuleParam, wpsNpsKey2Param);
        } catch (e) {
        }
		$.confirm({
			title: 提示,
			content: 确认将选中的流程设置为运行版本一旦设定成功将无法再转回到设计状态,
			height: 140,
			width: 300,
			onConfirm: function () {
				$.simpleAlert(正在发布流程 + "...", "loading");
				var params = {
					sid: sessionId,
					cmd: "CONSOLE_M_PROCESS_VERSION_MANAGER_PUBLISH",
					processDefId: v
				};
				parent.Util.ajax({
					url: "./w",
					data: params,
					success: function (data) {
						if (data != "") {
							$.mask("close");
                            try {
                                wpsNpsEvent('success', '', wpsNpsFuncParam, 'publish', '', wpsNpsModuleParam, "1");
                            } catch (e) {
                            }
							$.simpleAlert(data, "ok", 2000, {
								callback: function () {
									$.mask("close");
									refreshGrid();
									parent.BPMNBiz.refreshNavAndList();
									var isReload = false;
									var currentTab = parent.parent.bmtabs.getCurrentTab();
									currentTab.find(".awsui-iconfont").remove();
									var title = "";
									if (currentTab.text().indexOf("(") > -1) {
										title = currentTab.text().substring(0, currentTab.text().indexOf("("));
									}
									if (parent.process.processDefId == v) {
										//设置当前标题
										title += "(" + 运行 + ")";
										try {
											parent.parent.setTabNameByIndex(currentTab.attr("index"), title);
										} catch (e) {
										}
										isReload = true;
									}
									if (parent.process.versionStatus == "1") {
										//设置当前标题
										title += "(" + 停用 + ")";
										try {
											parent.parent.setTabNameByIndex(currentTab.attr("index"), title);
										} catch (e) {
										}
										isReload = true;
									}
									if (isReload) {
										setTimeout(function () {
											var appId = parent.$("#appId").val();
											var newsrc = "./w?sid=" + sessionId + "&cmd=CONSOLE_M_PROCESS_DESIGNER_PORTAL";
											newsrc += "&processDefId=" + parent.process.processDefId;
											newsrc += "&categoryName=" + encodeURI(parent.categoryName);
											newsrc += "&processGroupId=" + parent.processGroupId;
											newsrc += "&processGroupName=" + encodeURI(parent.processGroupName);
											newsrc += "&isSupport=" + supports_canvas();
											newsrc += "&appId=" + appId;
											parent.window.location.href = newsrc;
										}, 200);
									}
								}
							});
						}
					}
				});
			}
		});
	}
}

function copy() {
	if (getSelected()) {
		$("#dlg_title").dialog();
	}
}

//查找该流程是否在已存在的流程组中
function isProcessGroupName(processDefGroupNames, groupName) {
	if (processDefGroupNames) {
		for (var i = 0; i <= processDefGroupNames.length; i++) {
			if (processDefGroupNames[i] == groupName) {
				return true;
			}
		}
	}
	return false;
}

function doCopy() {
	document.getElementById("processGroupId").value = parent.processGroupId;
	var newFlowName = $.trim($('#newProcessName').val());
	if (newFlowName == '') {
		$.simpleAlert("[" + 新流程名称 + "]" + 不允许为空, "info", 2000);
		return false;
	}
	var newGroupName = $.trim($("#newGroupName").val());
	if (newGroupName == '') {
		$.simpleAlert("[" + 新流程组名称 + "]" + 不允许为空, "info", 2000);
		return false;
	}
	if (!checkValues(newFlowName, "[" + 新流程名称 + "]" + 不允许出现特殊符号)) {
		return;
	}
	if (!checkValues(newGroupName, "[" + 新流程组名称 + "]" + 不允许出现特殊符号)) {
		return;
	}
	var isExt = isProcessGroupName(processDefGroupNames, newGroupName);
	if (!isExt) {
		document.getElementById("processGroupId").value = "";
		// 清空版本管理页面的值，不需要处理父页面的，否则会导致父页面出现问题 zhanghf 2020-07-16
		// parent.processGroupId = "";
	} else {
		for (var i = 0; i < processDefGroupNames.length; i++) {
			if (processDefGroupNames[i] == newGroupName) {
				document.getElementById("processGroupId").value = processDefGroupIds[i];
				break;
			}
		}
	}
	var processGroupId = document.getElementById("processGroupId").value;
	var defId = getSelected();
	$.simpleAlert(正在复制 + "...", "loading");
	disableAll();
	var appId = parent.$("#appId").val();
	var params = {
		sid: sessionId,
		cmd: "CONSOLE_M_PROCESS_DESIGNER_COPY_PROCESSDEF",
		appId: appId,
		sourceProcessDefId: defId,
		newFlowName: newFlowName,
		newProcessGroupId: document.getElementById("processGroupId").value,
		newGroupName: newGroupName
	};
	awsui.ajax.request({
		url: "./jd",
		data: params,
		ok: function (r) {
			enableAll();
			$("#newProcessName").val("");
			$("#newGroupName").setComboboxVal("");
			$("#processGroupId").val("");
			$("#dlg_title").dialog("close");
			$.simpleAlert("close");
			refreshTree();
			$.confirm({
				title: 提示,
				content: 流程模型复制成功是否打开 + "？",
				onConfirm: function () {
					var newProcessDefId = r.data.newProcessDefId;
					var frameName = "AWS_BM_Tab_WF" + newProcessDefId;
					var htmlSrc = "./w?sid=" + sessionId + "&cmd=CONSOLE_M_PROCESS_DESIGNER_PORTAL&appId=" + appId + "&processDefId=" + newProcessDefId;
					parent.parent.createViewTab(newProcessDefId, "<i class='awsui-iconfont' style='color:#73abec;font-size: 16px;padding-right: 5px;'>&#58981;</i> " + newFlowName, "", htmlSrc, frameName);
				}
			});
		},
		err: function (r) {
			enableAll();
		}
	});
}

function checkValues(str, info, isNumber) {
	if (isNumber) {
		if (isNaN(str)) {
			$.simpleAlert(不是一个数值, "info", 2000);
			return false;
		}
	}
	if (str.indexOf(">") > -1) {
		alertInfos(info);
		return false;
	}
	if (str.indexOf("<") > -1) {
		alertInfos(info);
		return false;
	}
	if (str.indexOf("[") > -1) {
		alertInfos(info);
		return false;
	}
	if (str.indexOf("]") > -1) {
		alertInfos(info);
		return false;
	}
	if (str.indexOf("{") > -1) {
		alertInfos(info);
		return false;
	}
	if (str.indexOf("}") > -1) {
		alertInfos(info);
		return false;
	}
	if (str.indexOf("\\") > -1) {
		alertInfos(info);
		return false;
	}
	if (str.indexOf('/') > -1) {
		alertInfos(info);
		return false;
	}
	if (str.indexOf("'") > -1) {
		alertInfos(info);
		return false;
	}
	if (str.indexOf('"') > -1) {
		alertInfos(info);
		return false;
	}
	if (str.indexOf('&') > -1) {
		alertInfos(info);
		return false;
	}
	if (str.indexOf('%') > -1) {
		alertInfos(info);
		return false;
	}
	return true;
}

function alertInfos(info) {
	if (info) {
		$.simpleAlert(info, "info", 2000);
	}
}

function refreshTree() {
	var bmnvWin = parent.parent.document.getElementById('bm_navigation').contentWindow;
	bmnvWin.refreshBMTree();
}
function openCONSOLEPRMPortal(processDefId){
	var frameObj = $("iframe[name=" + parent.window.name + "]", parent.parent.window.document);
	$(frameObj).attr("processDefId_param1",processDefId);
	var sid = $("#sid",parent.window.document).val();
	parent.location.href = "./w?sid=" + sid + "&cmd=CONSOLE_PRM_PORTAL_OPEN&openType=processDef&processDefVersionId="+processDefId;
}
