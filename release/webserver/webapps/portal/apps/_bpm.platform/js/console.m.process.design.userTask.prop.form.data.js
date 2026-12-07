jQuery(document).ready(function () {
	checkFormList();
	$("#source").select2({minimumResultsForSearch: -1});
	actionList = {
		btnId: "actionBtn",
		name: "请选择动作",
		type: "radio",//单选类型的
		active: true,
		width: 200,
		popbox: {
			width: 200,
			dataList: []
		},
		callback: function (btnId, item) {
			$("#" + btnId).find(".console-menu-btn-txt").text(item.find('.title').text());
			var id = item.attr("id");
			$("#action").val(id);
			if (id == 'Copy') {
				$('#dataType').val('Record');
				$("#dataType").prop("disabled", true);
			} else if (id == 'exportPDF') {
				$('#source').val('mainform');
				$('#dataType').val('PDF');
				$("#dataType").prop("disabled", true);
			} else if (id == '') {
				$("#dataType").prop("disabled", false);
			} else {
				$('#dataType').val('Excel');
				$("#dataType").prop("disabled", true);
			}
			$("#dataTypeBtn").find(".console-menu-btn-txt").text($('#dataType option:selected').html());
		}
	}
	$("#action option").each(function () {
		if ($(this).attr("value") != '') {
			var data = {};
			data.id = $(this).attr("value");
			data.name = $(this).html();
			actionList.popbox.dataList.push(data);
		}
	});
	$('#actionSelectDown').downSelect([
		actionList,
		{
			btnId: "dataTypeBtn",
			type: "html",
			name: "Excel文件",
			backgroundColor:"#FFB800",
			color:"#634700",
			width:65,
			callback: function (btnId, item) { //回调函数
				console.log(item);
			}
		}
	]);
	$("#dataTypeBtn").css("cursor","default");
	
});

function checkFormList() {
	if ($("#formListHtml").find("tr").length > 0) {
		$("#FormContent").show();
		$("#FormToolbar").show();
		$("#no-form-data").hide();
		$("#toolbar-data").css("overflow", "auto");
	} else {
		$("#FormContent").hide();
		$("#FormToolbar").hide();
		$("#no-form-data").show();
		$("#toolbar-data").css("overflow", "hidden");
	}
}
function openFormModel(obj) {
	parent.parent.$("#bm_navigation").get(0).contentWindow.createViewTabs(obj);
}

function strGetParamTool(params, param, defaultVal) {
	var rep = new RegExp(".*" + param + ":(.*?),.*");
	if (rep.test(params)) {
		var val = params.replace(rep, "$1");
		if (val == "true") {
			return true;
		}
		if (val == "false") {
			return false;
		}
		return val;
	} else {
		return defaultVal == null ? false : defaultVal;
	}
}

function compatibleOlderVersions() {
	var p = $("#operatingAuthorization").val();
	var jsonArray = new Array();
	if (!/^\[.*\]$/.test(p)) {
		var ps = p.split(";");
		for (var i = 0, si = ps.length; i < si; i++) {
			var psi = ps[i];
			if (psi == "") continue;
			var psis = psi.split("~");
			for (var m = 0, sm = psis.length; m < sm; m++) {
				var json = {};
				var psism = psis[m];
				if (psism == "") continue;
				if (m == 0) {
					var formDefId = strGetParamTool(psism, "formDefId");
					json.mainFormID = formDefId;
					var jsonparam = {};
					jsonparam.isFormDataAdd = strGetParamTool(psism, "isFormDataAdd");
					jsonparam.isFormDataModify = strGetParamTool(psism, "isFormDataModify");
					jsonparam.isFormDataRemove = strGetParamTool(psism, "isFormDataRemove");
					jsonparam.isFormDataSnapshot = strGetParamTool(psism, "isFormDataSnapshot");
					jsonparam.isSaveRequired = strGetParamTool(psism, "isSaveRequired");
					jsonparam.isFormDataSnapshotList = strGetParamTool(psism, "isFormDataSnapshotList");
					json[formDefId] = jsonparam;
				} else {
					var formItemDefId = strGetParamTool(psism, "formItemDefId");
					var jsonparam = {};
					jsonparam.isFormDataAdd = strGetParamTool(psism, "isFormDataAdd");
					jsonparam.isFormDataRemove = strGetParamTool(psism, "isFormDataRemove");
					json[formItemDefId] = jsonparam;
				}
				jsonArray.push(json);
			}
		}
		$("#operatingAuthorization").val(JSON.stringify(jsonArray));
	}
}

//opa新格式
//[{主表ID:{属性对象(附加isMain:true)},子表ID:{属性对象},"mainFormID":"主表ID"}]
function setFormOPA(formDefId, opa) {
	compatibleOlderVersions();
	var operatingAuthorization = $("#operatingAuthorization").val();
	if (operatingAuthorization == "") {
		return;
	}
	var jsonArray = JSON.parse(operatingAuthorization);
	for (var i = 0, si = jsonArray.length; i < si; i++) {
		var json = jsonArray[i];
		if (json[formDefId]) {
			jsonArray.splice(i, 1);
			break;
		}
	}
	if (opa) {
		var json = {};
		for (var i = 0; i < opa.length; i++) {
			var o = opa[i];
			//兼容旧数据
			for (var j = 0, si = jsonArray.length; j < si; j++) {
				var t = jsonArray[j];
				if (i == 0) {
					if (t[o["formDefId"]]) {
						jsonArray.splice(j, 1);
						break;
					}
				} else {
					if (t[o["formItemDefId"]]) {
						jsonArray.splice(j, 1);
						break;
					}
				}
			}
			//兼容旧数据
			if (i == 0) {
				var formDefId = o["formDefId"];
				json.mainFormID = formDefId;
				var jsonparam = {};
				jsonparam.isFormDataAdd = o["isFormDataAdd"];
				jsonparam.isFormDataModify = o["isFormDataModify"];
				jsonparam.isFormDataRemove = o["isFormDataRemove"];
				jsonparam.isFormDataSnapshot = o["isFormDataSnapshot"];
				jsonparam.isSaveRequired = o["isSaveRequired"];
				jsonparam.isFormDataSnapshotList = o["isFormDataSnapshotList"];
				jsonparam.isEditSecurity = o["isEditSecurity"];
				json[formDefId] = jsonparam;
			} else {
				var formItemDefId = o["formItemDefId"];
				var jsonparam = {};
				jsonparam.isFormDataAdd = o["isFormDataAdd"];
				jsonparam.isFormDataRemove = o["isFormDataRemove"];
				jsonparam.isFIRefBtn = o["isFIRefBtn"];
				jsonparam.isFISaveMainWhenAdded = o["isFISaveMainWhenAdded"];
				json[formItemDefId] = jsonparam;
				//增加子表插入前是否检测主表保存的选项
				//isMainFormSaveRequire
			}
		}
		jsonArray.push(json);
	}
	//兼容旧数据
	if (jsonArray.length > 1) {
		for (var i = 0, size = jsonArray.length; i < size; i++) {
			var jo = jsonArray[i];
			if (jo.mainFormID == null) {
				jo = {
					"back": jo
				}
			}
		}
	}
	//兼容旧数据
	$("#operatingAuthorization").val(JSON.stringify(jsonArray));
	return;
	//以下是旧代码实现，已经作废
	// var formOpa = "formDefId:"+formDefId;
	// var formOpaIndex = operatingAuthorization.indexOf(formOpa);
	// if (formOpaIndex > -1) {
	// var tmpFormOpa = operatingAuthorization.substring(formOpaIndex);
	// var finalFormOpa = tmpFormOpa.substring(0, tmpFormOpa.indexOf(";")+1);
	// operatingAuthorization = operatingAuthorization.replace(finalFormOpa, "");
	// }
	// var newOpa = "";
	// if (opa) {
	// for(var i=0;i<opa.length;i++){
	// var o = opa[i];
	// if(i == 0){
	// newOpa += "formDefId:" + o["formDefId"] + ",";
	// newOpa += "isFormDataAdd:" + o["isFormDataAdd"] + ",";
	// newOpa += "isFormDataModify:" + o["isFormDataModify"] + ",";
	// newOpa += "isFormDataRemove:" + o["isFormDataRemove"] + ",";
	// newOpa += "isFormDataSnapshot:" + o["isFormDataSnapshot"] + ",";
	// newOpa += "isSaveRequired:" + o["isSaveRequired"] + ",";
	// newOpa += "isFormDataSnapshotList:" + o["isFormDataSnapshotList"];
	// }else{
	// newOpa += "formItemDefId:" + o["formItemDefId"] + ",";
	// newOpa += "isFormDataAdd:" + o["isFormDataAdd"] + ",";
	// newOpa += "isFormDataRemove:" + o["isFormDataRemove"];
	// //增加子表插入前是否检测主表保存的选项
	// //isMainFormSaveRequire
	// }
	// newOpa += i != opa.length -1 ? "~" : "";
	// }
	// newOpa += ";";
	// }
	// operatingAuthorization += newOpa;
	// $("#operatingAuthorization").val(operatingAuthorization.replace(/^;/,""));
}

function openForms() {
	var sessionId = jQuery('#sid').val();
	var processDefId = jQuery('#processDefId').attr('value');
	var elementId = jQuery('#elementId').attr('value');
	var appId = parent.jQuery('#appId').attr('value');
	var url = encodeURI('./w?sid=' + sessionId + '&cmd=CONSOLE_M_PROCESS_USERTASK_ACTIVEAPP_SELECTFORM_OPEN&processDefId=' + processDefId + '&elementId=' + elementId + '&appId=' + appId + '&newTime=' + new Date().toLocaleString());
	openDlg('selectFormIframe', 'selectFormDialog', 530, 270, 表单库, url, []);
}

function openDlg(iframeId, dialogId, width, height, title, url, btn, isShow) {
	if (document.getElementById(dialogId).style.display != 'none') {
		return false;
	}
	jQuery('#' + iframeId).attr('src', url);
	jQuery('#' + dialogId).attr('title', title);
	jQuery('#' + dialogId + "_content").css({
		height: $(window).height() - 140
	});
	var option = {width: width};
	if (btn) {
		option["buttons"] = btn;
	}
	if (isShow == undefined) {
		isShow = true;
	}
	option["closable"] = isShow;
	option["onClose"] = function () {
		jQuery('#' + iframeId).attr('src', "../commons/wait.htm");
	};
	jQuery("#" + dialogId).dialog(option);
	return false;
}

function selectFrom(processDefId, elementId) {
	var node = document.getElementById("selectFormIframe").contentWindow.tree.getSelectedNode();
	if (!node || !node.formId) {
		$.simpleAlert(请选择表单, "info", 2000);
		return false;
	}
	if ($("#operatingAuthorization").val().indexOf(node.formId) > -1) {
		$.simpleAlert(此表单已绑定请重新选择, "info", 2000);
		return false;
	}
	var formSets = jQuery("#formSets").val();
	var params = {};
	//绑定表单
	params = {
		sid: document.getElementById('sid').value,
		cmd: 'CONSOLE_M_PROCESS_USERTASK_ACTIVEAPP_BINDFORM_SAVE',
		processDefId: processDefId,
		elementId: elementId,
		formIdList: formSets + "|" + node.formId
	};
	jQuery.ajax({
		type: "POST",
		url: './w',
		data: params,
		success: function (data) {
			$.simpleAlert(绑定成功, "ok", 1000);
			data = JSON.parse(data);
			extendFormSet(formSets, data.formSets);
			initFormUI.resetSelected(data.formSets);//hul统一表单UI组件
			jQuery("#formListHtml").html(data.html);
			jQuery("#sourceRef").html(data.ImpExpSelectOption);
			opas = data.opaDefault;//从服务器端获取第一次添加表单的默认权限
			setFormOPA(node.formId, opas);
			jQuery("#selectFormDialog").dialog("close");
			checkFormList();
			printFormObj = data.printForm;
		}
	});
}

function extendFormSet(aSet, bSet) {
	//a是页面上已有的，b是添加的
	var aobj = JSON.parse(aSet);
	var bobj = JSON.parse(bSet);
	for (var i = 0, size_i = aobj.length; i < size_i; i++) {
		var aobjElement = aobj[i];
		for (var j = 0, size_j = bobj.length; j < size_j; j++) {
			var bobjElement = bobj[j];
			if (aobjElement.formId == bobjElement.formId) {
				bobj[j] = aobjElement; //原有的以页面为主
			}
		}
	}
	$("#formSets").val(JSON.stringify(bobj));
}

function removeBindReport(processDefId, elementId, id, isMain) {
	var options = {
		title: 提示,
		content: 确认删除绑定的这个表单吗,
		model: false,
		onConfirm: function () {
			var frmMain = document.getElementById('frmMain');
			frmMain.cmd.value = 'CONSOLE_M_PROCESS_USERTASK_ACTIVEAPP_FORM_SUB_REMOVE';
			frmMain.target = "_self";
			var params = {
				sid: jQuery('#sid').val(),
				cmd: 'CONSOLE_M_PROCESS_USERTASK_ACTIVEAPP_FORM_SUB_REMOVE',
				processDefId: processDefId,
				elementId: elementId,
				id: id,
				isMain: isMain,
				formSets: jQuery("#formSets").val()
			};
			jQuery.ajax({
				type: "POST",
				url: './w',
				data: params,
				success: function (data) {
					$.simpleAlert(删除成功, "ok", 1000);
					data = JSON.parse(data);
					extendFormSet($("#formSets").val(), data.formSets);
					initFormUI.resetSelected(data.formSets);//hul统一表单UI组件
					jQuery("#formListHtml").html(data.html);
					jQuery("#source").html(data.ImpExpSelectOption);
					setFormOPA(id);
					checkFormList();
					printFormObj = data.printForm;
				}
			});
		}
	};
	$.confirm(options);
}

function execOrder(processDefId, elementId, id, cmd) {
	var params = {
		sid: jQuery('#sid').val(),
		cmd: cmd,
		processDefId: processDefId,
		elementId: elementId,
		idList: id,
		formSets: jQuery("#formSets").val()
	};
	jQuery.ajax({
		type: "POST",
		url: './w',
		data: params,
		success: function (data) {
			data = JSON.parse(data);
			jQuery("#formSets").val(data.formSets);
			jQuery("#formListHtml").html(data.html);
		}
	});
}

/**
 * 切换内部表单和URL表单
 * @param {Object} obj 0:内部表单，1:URL表单
 */
function changeFormType(obj) {
	if (obj.value == 0) {
		$("#FormContent").show();
		$("#URLContent").hide();
		$("#FormBtn").show();
		$("#URLBtn").hide();
	} else {
		$("#FormContent").hide();
		$("#URLContent").show();
		$("#FormBtn").hide();
		$("#URLBtn").show();
	}
}

function setFieldPermission(formId) {
	var isDw = $("#li1:hidden").length;
	var width = 800;
	width = isDw != 1 ? width : (($(window).width() - 70) > width ? width : ($(window).width() - 70));
	var buttons = [];
	if (!isReadOnlyAppAuth) {
		buttons.push({
			text: 确定,
			cls: "blue",
			handler: function () {
				var opa;
				try {
					opa = window.frames["rIframe"].getFormOPA();
				} catch (e) {
					opa = window.frames["rIframe"].contentWindow.getFormOPA();
				}
				setFormOPA(opa[0].formDefId, opa);
				if (opa[0].isFormDataModify == false) {
					formReadonly = true;
					$("#FormLockFlag-" + opa[0].formDefId).html("<img src='../commons/img/lock_16.png' style='vertical-align: initial;margin-left: 5px;' title='" + 表单不可修改 + "' />");
				} else {
					$("#FormLockFlag-" + opa[0].formDefId).html("");
				}
				try {
					window.frames["rIframe"].saveFieldSecurityAll();
				} catch (e) {
					window.frames["rIframe"].contentWindow.saveFieldSecurityAll();
				}
				parent.enableAll();
			}
		});
	}
	buttons.push({
		text: 取消,
		handler: function () {
			jQuery("#rDialog").dialog("close");
			parent.enableAll();
		}
	});
	openDlg('rIframe', 'rDialog', width, $(window).height() - 140, 字段权限设置, "", buttons, false);
	var frm = document.getElementsByName('frmMain3')[0];
	frm.cmd.value = 'CONSOLE_M_PROCESS_USERTASK_ACTIVEAPP_ACCESSLIST_PAGE';
	frm.formId.value = formId;
	frm.formSets.value = jQuery("#formSets").val();
	frm.opa.value = jQuery("#operatingAuthorization").val();
	frm.target = "rIframe";
	frm.isDw.value = isDw;
	setTimeout(function () {
		frm.submit();
	}, 10);
	parent.disableAll();
	return false;
}

function saveModifyWithAjax(params, isBind) {
	jQuery.ajax({
		type: "POST",
		url: './w',
		data: params,
		success: function (data) {
			if (isBind) {
				$.simpleAlert(绑定成功, "info", 2000);
				data = JSON.parse(data);
				jQuery("#formSets").val(data.formSets);
				jQuery("#formListHtml").html(data.html);
				jQuery("#source").html(data.ImpExpSelectOption);
			}
		}
	});
}

function impAndExpFormData(formId, formTitle) {
	$("#nowFormId").val(formId);
	if ($("#source").hasClass("select2-hidden-accessible")) {
		$("#source").select2('destroy');
		$("#source").find("optgroup").remove();
	}
	$('#source optgroup').hide();
	$('#impExpListTable tbody tr').hide();
	$('#source optgroup[label="' + formTitle + '"]').show();
	$('#impExpListTable tbody tr[formname="' + formTitle + '"]').show();
	var isDw = $("#li1:hidden").length;
	var width = 800;
	width = isDw != 1 ? width : (($(window).width() - 70) > width ? width : ($(window).width() - 70));
	$('#source').val('').trigger("change");
	$('#action').val('');
	for (var i = 0; i < actionList.popbox.dataList.length; i++) {
		var data = actionList.popbox.dataList[i];
		data.active = false;
	}
	$("#actionBtn").find(".console-menu-btn-txt").text("请选择动作");
	$("#actionBtn").find(".console-menu-btn-txt").attr("id", "");
	$('#dataType').val('Excel');
	$("#dataType").prop("disabled", false);
	$("#dataTypeBtn").find(".console-menu-btn-txt").text($('#dataType option:selected').html());
	var datas = [];
	$('#sourceRef optgroup[label="' + formTitle + '"]').each(function () {
		var dataGroup = {text: formTitle};
		var children = [];
		$('#sourceRef optgroup[label="' + formTitle + '"]').find("option").each(function () {
			children.push({
				id: $(this).attr("value"),
				text: $(this).text()
			})
		});
		dataGroup.children = children;
		datas.push(dataGroup);
	});
	$("#source").select2({data: datas, minimumResultsForSearch: -1});
	$("#source").trigger("change");
	var buttons = [];
	if (!isReadOnlyAppAuth) {
		buttons.push({
			text: 确定, cls: "blue", handler: function () {
				$('tr.newAdd').removeClass('newAdd');
				$("#eDialog").dialog("close");
			}
		});
	}
	buttons.push({
		text: 取消, handler: function () {
			$('#impExpListTable tr[class="newAdd"]').each(function () {
				this.remove();
			});
			$("#eDialog").dialog("close");
		}
	});
	$("#eDialog").dialog({
		title:导入导出,
		height: $(window).height() - 52,
		width: width,
		buttons: buttons,
		onClose: function () {
			$('#impExpListTable tr[class="newAdd"]').each(function () {
				this.remove();
			});
		}
	});
	parent.disableAll();
}

function bindForm(mark) {
	var node = document.getElementById(iframeId).contentWindow.tree.getSelectedNode();
	if (!node || !node.formId) {
		$.simpleAlert(请选择表单, "info", 2000);
		return false;
	}
	var formSets = jQuery("#formSets").val();
	var params;
	//绑定表单
	params = {
		sid: document.getElementById('sid').value,
		cmd: 'CONSOLE_M_PROCESS_USERTASK_ACTIVEAPP_BINDFORM_SAVE',
		formIdList: formSets + "|" + node.formId
	};
	saveModifyWithAjax(params, true);
}

function openAC(resourceId, resourceType) {
	var isDw = $("#li1:hidden").length;
	var width = 740;
	width = isDw != 1 ? width : (($(parent.window).width() - 70) > width ? width : ($(parent.window).width() - 70));
	var frmdlg = isDw == 1 && $(window).width() < 685 ? parent.FrmDialog : FrmDialog;
	var buttons = [];
	if (!isReadOnlyAppAuth) {
		buttons.push({
			text: 添加,
			cls: "blue",
			handler: function () {
				frmdlg.win().saveAC();
				//parent.enableAll();
			}
		});
	}
	buttons.push({
		text: 关闭,
		handler: function () {
			frmdlg.close();
			//parent.enableAll();
		}
	});
	frmdlg.open({
		id: "acVisitForm",
		title: 访问权限,
		width: width,
		closable: false,
		height: $(window).height() - 50,
		url: "./w",
		data: {
			sid: $("input[name=sid]").val(),
			cmd: "CLIENT_COMMON_AC_ACTION_OPEN",
			resourceId: resourceId,
			resourceType: resourceType
		},
		buttons: buttons
	});
	parent.disableAll();
}

//表单字段值历史
function formDataHistoryField(resourceId, userTaskModelVersionId, userTaskProcessActivityId) {
	var isDw = $("#li1:hidden").length;
	var width = 800;
	width = isDw != 1 ? width : (($(window).width() - 70) > width ? width : ($(window).width() - 70));
	var buttons = [];
	if (!isReadOnlyAppAuth) {
		buttons.push({
			text: 确定,
			cls: "blue",
			handler: function () {
				//获取选中字段
				var historyConfig = {};
				var saveFrm = $("#copyIframe").contents();
				var selectField = {};
				$(saveFrm).find("input[name='formcopyfiled']").each(function (i, n) {
					var fixFormFilesArr = [];
					if ($(this).is(":checked")) {
						var bindfieldmodelid = $(this).attr("bindfieldmodelid");
						var boitemmodelid = $(this).attr("boitemmodelid");
						var bodefid = $(this).attr("bodefid");
						var fieldname = $(this).attr("fieldname");
						// fixFormFilesArr.push(bodefid);
						fixFormFilesArr.push(fieldname);
						if (selectField[bodefid] == undefined) {
							var item = {};
							item[boitemmodelid] = fixFormFilesArr.join(";");
							selectField[bodefid] = item;
						} else {
							var item = selectField[bodefid];
							item[boitemmodelid] = fixFormFilesArr.join(";");
							selectField[bodefid] = item;
						}
						// selectField[boitemmodelid] = fixFormFilesArr.join(";");
					}
				});
				historyConfig.selectField = selectField;
				var keyField = {};
				$(saveFrm).find(".keyField").each(function (i, n) {
					var bodefId = $(this).attr("bodefid");
					keyField[bodefId] = $(this).val();
				});
				historyConfig.keyField = keyField;
				historyConfig = awsui.encode(historyConfig);
				var formSetS = jQuery("#formSets").val();
				var arr = JSON.parse(formSetS);
				for (var i = 0; i < arr.length; i++) {
					if (arr[i].formId == resourceId) {
						arr[i].historyConfig = historyConfig;
						break;
					}
				}
				jQuery("#formSets").val(JSON.stringify(arr));
				jQuery("#copyDialog").dialog("close");
				parent.enableAll();
			}
		});
	}
	buttons.push({
		text: 取消,
		handler: function () {
			jQuery("#copyDialog").dialog("close");
			parent.enableAll();
		}
	})
	openDlg('copyIframe', 'copyDialog', width, $(window).height() - 140, "表单留痕", "", buttons, false);
	var frm = document.getElementsByName('frmMain3')[0];
	frm.cmd.value = 'CLIENT_COMMON_FORM_COPY';
	frm.resourceId.value = resourceId;
	frm.userTaskModelVersionId.value = userTaskModelVersionId;
	frm.userTaskProcessActivityId.value = userTaskProcessActivityId;
	frm.formSets.value = jQuery("#formSets").val();
	frm.processDefId.value = jQuery('#processDefId').attr('value');
	frm.elementId.val = jQuery('#elementId').attr('value');
	frm.copyOrHistoryType.value = "historyField";
	frm.isDw.value = isDw;
	setTimeout(function () {
		frm.target = "copyIframe";
		frm.submit();
	}, 10);
	parent.disableAll();
	return false;
}

//lining 表单复制
function openCopy(resourceId, userTaskModelVersionId, userTaskProcessActivityId) {
	var isDw = $("#li1:hidden").length;
	var width = 800;
	width = isDw != 1 ? width : (($(window).width() - 70) > width ? width : ($(window).width() - 70));
	var buttons = [];
	if (!isReadOnlyAppAuth) {
		buttons.push({
			text: 确定,
			cls: "blue",
			handler: function () {
				var copyConfig = {};
				var saveFrm = $("#copyIframe").contents();
				//是否允许复制
				var isallowcopy = $(saveFrm).find("#isAllowCopy").prop("checked") ? true : false;
				//模板类型
				var formType = $(saveFrm).find("#singleTmp").prop("checked") ? false : true;
				var fixForm = {};
				var selectField = {};
				if (formType) {
					copyConfig.copyFormType = "singleTmp";
				}
				//获取选择的模板
				else {
					copyConfig.copyFormType = "fixCopyTmp";
					var fixCopyTmp = $(saveFrm).find("#fixbackcontent div").find('input');
					$.each(fixCopyTmp, function (i, n) {
						var fixFormArr = [];
						var id = $(this).attr("id");
						var bindId = $(this).attr("bindId");
						var title = $(this).attr("value");
						var select_time = $(this).attr("select_time");
						fixFormArr.push(id);
						fixFormArr.push(bindId);
						fixFormArr.push(title);
						fixFormArr.push(select_time);
						fixForm[i] = fixFormArr.join(";");
					});
				}
				copyConfig.isAllowCopy = isallowcopy;
				copyConfig.fixForm = fixForm;
				//获取选中字段
				$(saveFrm).find("input[name='formcopyfiled']").each(function (i, n) {
					var fixFormFilesArr = [];
					if (!$(this).is(":checked")) {
						var bindfieldmodelid = $(this).attr("bindfieldmodelid");
						var boitemmodelid = $(this).attr("boitemmodelid");
						var bodefid = $(this).attr("bodefid");
						var fieldname = $(this).attr("fieldname");
						fixFormFilesArr.push(bindfieldmodelid);
						fixFormFilesArr.push(boitemmodelid);
						fixFormFilesArr.push(bodefid);
						fixFormFilesArr.push(fieldname);
						selectField[i] = fixFormFilesArr.join(";");
					}
				});
				copyConfig.selectField = selectField;
				copyConfig = awsui.encode(copyConfig);
				var formSetS = jQuery("#formSets").val();
				var arr = JSON.parse(formSetS);
				for (var i = 0; i < arr.length; i++) {
					if (arr[i].formId == resourceId) {
						arr[i].copyConfig = copyConfig;
						break;
					}
				}
				jQuery("#formSets").val(JSON.stringify(arr));
				jQuery("#copyDialog").dialog("close");
				parent.enableAll();
			}
		});
	}
	buttons.push({
		text: 取消,
		handler: function () {
			jQuery("#copyDialog").dialog("close");
			parent.enableAll();
		}
	});
	openDlg('copyIframe', 'copyDialog', width, $(window).height() - 140, 表单复制, "", buttons, false);
	var frm = document.getElementsByName('frmMain3')[0];
	frm.cmd.value = 'CLIENT_COMMON_FORM_COPY';
	frm.resourceId.value = resourceId;
	frm.userTaskModelVersionId.value = userTaskModelVersionId;
	frm.userTaskProcessActivityId.value = userTaskProcessActivityId;
	frm.formSets.value = jQuery("#formSets").val();
	frm.processDefId.value = jQuery('#processDefId').attr('value');
	frm.elementId.val = jQuery('#elementId').attr('value');
	frm.target = "copyIframe";
	frm.copyOrHistoryType.value = "copyForm";
	frm.isDw.value = isDw;
	setTimeout(function () {
		frm.submit();
	}, 10);
	parent.disableAll();
	return false;
}

function openPreviewForm(url) {
	var width = window.screen.availWidth;
	var height = window.screen.availHeight;
	w = width * 0.8;
	h = height * 0.86;
	l = (width - w) / 2;
	t = (height - h) / 2;
	window.open(url, '_blank', 'width=' + w + ',height=' + h + ',top=' + t + ',left=' + l + ',location=no,menubar=no,toolbar=no,status=no,directories=no,scrollbars=yes,resizable=yes');
}

function formDataShareLink(resourceId,processDefId,userTaskDefId) {
	var isDw = $("#li1:hidden").length;
	var width = 900;
	width = isDw != 1 ? width : (($(window).width() - 70) > width ? width : ($(window).width() - 70));
	var buttons = [];
	if (!isReadOnlyAppAuth) {
		buttons.push({
			text: 确定, cls: "blue", handler: function () {
				$("#shareLinkDialog").dialog("close");
			}
		});
	}
	buttons.push({
		text: 取消, handler: function () {
			$("#shareLinkDialog").dialog("close");
		}
	});
	
	var dlg=FrmDialog.open({
		title: "表单外链",
		width : width,
		height : $(window).height() - 52,
		url : "./w",
		id:"formsharelink",
		data : {
			sid : $('#sid').val(),
			cmd : "CONSOLE_M_PROCESS_USERTASK_ACTIVEAPP_FORM_SHARELINK",
			formDefId:resourceId,
			processDefId:processDefId,
			userTaskDefId:userTaskDefId
		},
		buttons : [{
			text: 确定,
			cls : "blue",
			handler : function() {
				var shareLinkConfig = {};
				var saveFrm = $("#id-awsui-win-frm-2013-frmformsharelink").contents();
				var acTypeSubmitDataCheckbox = saveFrm.find("#acTypeSubmitDataCheckbox").prop("checked");
				var acTypeQueryDataCheckbox = saveFrm.find("#acTypeQueryDataCheckbox").prop("checked");
				var acTypeFormDataCheckbox = saveFrm.find("#acTypeFormDataCheckbox").prop("checked");
				
				var shareLinkFields = [];
				saveFrm.find("#ShareLinkFieldsSecurityTable tbody .botr").each(function(index,ele){
					var target = $(ele);
					var bo = {};
					var boId = target.find(".boInfo").attr("boId");
					bo.id=boId;
					bo.text=target.find(".boInfo").text();
					bo.isDisplay = target.find(".allHiddenCk[group='allHidden"+boId+"']").prop("checked");
					bo.isMultify = target.find(".allReadOnlyCk[group='allReadOnly"+boId+"']").prop("checked");
					var fields=[];
					saveFrm.find("#ShareLinkFieldsSecurityTable tbody .fieldtr[boId='"+boId+"']").each(function(index,ele){
						var target = $(ele);
						var field = {};
						field.id=target.find(".fieldId").text();
						field.text=target.find(".fieldTitle").text();
						field.isDisplay = target.find(".fieldHiddenCk[group='allHidden"+boId+"']").prop("checked");
						field.isMultify = target.find(".fieldReadOnlyCk[group='allReadOnly"+boId+"']").prop("checked");
						fields.push(field);
					});
					bo.fields = fields;
					shareLinkFields.push(bo);
				});
				
				shareLinkConfig.isSubmitData=acTypeSubmitDataCheckbox;
				shareLinkConfig.isQueryData=acTypeQueryDataCheckbox;
				shareLinkConfig.isFormData=acTypeFormDataCheckbox;
				shareLinkConfig.shareLinkFields = shareLinkFields;
				
				shareLinkConfig = awsui.encode(shareLinkConfig);
				var formSetS = jQuery("#formSets").val();
				var arr = JSON.parse(formSetS);
				for (var i = 0; i < arr.length; i++) {
					if (arr[i].formId == resourceId) {
						arr[i].shareLinkConfig = shareLinkConfig;
						break;
					}
				}
				jQuery("#formSets").val(JSON.stringify(arr));
				dlg.close();
			}
		}, {
			text: 取消,
			handler : function() {
				dlg.close();
			}
		}]
	});
}
