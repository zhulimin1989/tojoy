$(document).ready(function () {
	if (engineType == 1) {
		$(".labelmarginleft").removeClass("labelmarginleft");
		var formListOpt = {
			width: 200,
			minimumResultsForSearch: "Infinity",
			data: formListData
		};
		$("#formlist").select2(formListOpt);
	} else if (engineType == 0) {
		var processListOpt = {
			width: 200,
			minimumResultsForSearch: "Infinity",
			data: processDefData
		}
		$("#processListspan").show();
		$("#processList").select2(processListOpt);
		$("#processList").on("change", function (e) {
			var curProcessDefId = $("#processList").val();
			var formListOpt = {
				width: 200,
				minimumResultsForSearch: "Infinity"
			};
			for (var i = 0; i < processDefData.length; i++) {
				var processData = processDefData[i];
				if (processData.id == curProcessDefId) {
					formListOpt.data = processData.formListData;
					break;
				}
			}
			$("#formlist").select2(formListOpt);
		});
		$("#processList").val(processDefData[0].id).trigger("change");
	}
	$("#addform").on("click", function () {
		addFormConfig();
	});
	initConfig(config);
	if (typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth) {
		$(".deletebtn,downbtn,.upbtn").remove();
	}
});
var index = 1;
var group_index = 1;
var formInfo = {};
var tabArray = [];
function initConfig(config) {
	for (var i = 0; i < config.length; i++) {
		var $group = initFormGroup("", "", config[i]);
		$(".formconfigmain").append($group);
		formGroupHoverEvent();
		initUI();
		group_index++;
	}
	$("a[tit^='addimport']").click();
	for (var i = 0; i < tabArray.length; i++) {
		tabArray[i].resizeTab();
	}
}

function importChange() {
	setTimeout(function () {
		for (var i = 0; i < tabArray.length; i++) {
			tabArray[i].resizeTab();
		}
	}, 200);
}

function initTab($tab, $contentPanel, formDefId, importStrategy, boList) {
	var options = {
		contentPanel: $contentPanel,
		onClick: function (tab) {
			return true;
		},
		height: 35,
		nogradient: true
	};
	var awsTabs = awsui.tabs.init($tab, options);
	tabArray.push(awsTabs);
	if (boList && boList.length > 0) {
		var boModels = formInfo[formDefId].boModels;
		for (var i = 0; i < boList.length; i++) {
			for (var j = 0; j < boModels.length; j++) {
				if (boList[i].boDefName == boModels[j].boDefName) {
					var boDefId = boModels[j].boDefId;
					var boDefName = boModels[j].boDefName;
					var boDefTitle = boModels[j].boDefTitle;
					addTab(awsTabs, false, formDefId, boDefName, boDefId, boDefTitle, importStrategy, boList[i]);
				}
			}
		}
	} else {
		var boDefId = formInfo[formDefId].mainBomodel.boDefId;
		var boDefName = formInfo[formDefId].mainBomodel.boDefName;
		var boDefTitle = formInfo[formDefId].mainBomodel.boDefTitle;
		addTab(awsTabs, false, formDefId, boDefName, boDefId, boDefTitle, importStrategy);
	}
	$tab.find(".awsui-tabs-container").append("<img id=\"addbotab\"  style='cursor:pointer;margin-top:10px;margin-left:10px' src=\"../commons/img/add1_16.png\">");
	$tab.find("#addbotab").on("click", function () {
		addBOModelConfig(awsTabs, true, formDefId, importStrategy);
	});
}

function addTab(awsTabs, isclose, formDefId, boDefName, boDefId, boDefTitle, importStrategy, boModelData) {
	var keyFieldArr = [];
	var initItems;
	if (boModelData) {
		var keyFields = boModelData.keyFields;
		initItems = boModelData.boItems;
		if (keyFields && keyFields.length > 0) {
			keyFieldArr = keyFields.split(",");
		}
	}
	var time = (new Date().valueOf());
	$gridSelector = $("<div class=\"awsui-tab-content-item\" index=\"" + boDefName + "\" style=\"width:810px;height:200px;float:left;display:none\">" + time + "</div>");
	initBoItems(formDefId, boDefName, boDefId, $gridSelector, initItems, importStrategy, keyFieldArr);
	var height = $gridSelector.height();
	if (!awsTabs.existsTab(boDefName)) {
		var setting = {
			item: {
				url: "",
				title: boDefTitle + "(" + boDefName + ")",
				index: boDefName,
				content: $gridSelector
			},
			contextMenu: true,
			contextMenuTarget: "contextMenu1",
			close: isclose,
			onCloseTab: function () {
				var obj = awsTabs.getTabFirst();
				var curIndex = obj.attr("index");
				$(".awsui-tabs-items").removeClass("current");
				$(".awsui-tabs-items[index=" + curIndex + "]").addClass("current");
				$(".awsui-tab-content-item").removeClass("awsui-tab-this");
				$(".awsui-tab-content-item[index=" + curIndex + "]").addClass("awsui-tab-this");
			},
			onClick: function (tab) {
				var curIndex = tab.index;
				$(".awsui-tabs-items").removeClass("current");
				$(".awsui-tabs-items[index=" + curIndex + "]").addClass("current");
				$(".awsui-tab-content-item").removeClass("awsui-tab-this");
				$(".awsui-tab-content-item[index=" + curIndex + "]").addClass("awsui-tab-this");
			}
		};
		awsTabs.addTab(setting);
	} else {
		$.simpleAlert(已存在);
	}
}

function addBOModelConfig(awsTabs, isclose, formDefId, importStrategy) {
	var boListData = [];
	var boModels = formInfo[formDefId].boModels;
	for (var i = 0; i < boModels.length; i++) {
		var boModel = boModels[i];
		var boData = {};
		boData.text = boModel.boDefTitle;
		boData.id = boModel.boDefName;
		boListData.push(boData);
	}
	var boListOpt = {
		width: 255,
		data: boListData
	};
	$("#bolist").select2(boListOpt);
	$("#selectbo").dialog({
		buttons: [
			{
				text: 确定, cls: "blue", handler: function () {
					var boDefName = $("#bolist").val();
					var boDefTitle = $("#bolist option:selected").text();
					addTab(awsTabs, isclose, formDefId, boDefName, '', boDefTitle, importStrategy);
					$("#selectbo").dialog("close");
				}
			},
			{
				text: 取消, handler: function () {
					$("#selectbo").dialog("close");
				}
			}
		]
	});
}

function addFormConfig() {
	var formName = $("#formlist option:selected").text();
	var formDefId = $("#formlist").val();
	if (formDefId == null || formDefId == '') {
		$.simpleAlert(表单名称不能为空);
		return;
	}
	var processDefId = $("#processList").val();
	var processName = $("#processList option:selected").text();
	if (engineType == 1) {
		var already = false;
		$(".formconfiggroup .formDefId").each(function () {
			if ($(this).val() == formDefId) {
				already = true;
			}
		});
		if (already) {
			$.simpleAlert(已经存在配置);
			return;
		}
	} else {
		var already = false;
		$(".formconfiggroup .formDefId").each(function () {
			if ($(this).val() == formDefId && $(this).next().val() == processDefId) {
				already = true;
			}
		});
		if (already) {
			$.simpleAlert(已经存在配置);
			return;
		}
	}
	var $group = initFormGroup(formName, formDefId, undefined, processDefId, processName);
	$(".formconfigmain").prepend($group);
	formGroupHoverEvent();
	initUI();
	group_index++;
}

function deleteFormComfig(obj) {
	if ($(obj).parent().parent().hasClass("formconfiggroup")) {
		$(obj).parent().parent().remove();
		$("#awsui_tooltip").remove();
	}
	if ($(".formconfigmain").find(".formconfiggroup").length == 0) {
		//$(".no-" + ruleType.toLowerCase()).show();
	}
}

//上移事件
function upGroup(obj) {
	var current = $(obj).parent().parent();
	var before = current.prev();
	before.before(current);
	$(obj).hide();
}

//下移事件
function downGroup(obj) {
	var current = $(obj).parent().parent();
	var after = current.next();
	after.after(current);
	$(obj).hide();
}

function initFormGroup(formName, formDefId, config, processDefId, processName) {
	var formBase;
	var formimpstrategy;
	var javaEvents;
	var importStrategy;
	var exist = true;
	if (config) {
		formName = config.formName;
		exist = config.exist;
		processName = config.processName;
		processDefId = config.formDefId.split("|")[0];
		formDefId = config.formDefId.split("|")[1];
		for (var i = 0; i < formListData.length; i++) {
			if (formListData[i].id == formDefId) {
				formName = formListData[i].text;
				break;
			}
		}
		importStrategy = config.importStrategy;
		javaEvents = config.javaEvents;
	}
	initFormInfo(formDefId);
	var sb = "";
	var $sb;
	sb += "<div class = 'formconfiggroup'>";
	if (engineType == 0) {
		sb += "	   <div class=\"formname\" style=\"display:inline-block\">" + formName + "</div><div style=\"margin-left:10px;display:inline-block\" class=\"processName\">" + processName + "</div>" + (exist ? "" : "<div style=\"color:red;margin-left:10px;display:inline-block\">（已删除）</div>");
	} else {
		sb += "	   <div class=\"formname\" style=\"display:inline-block\">" + formName + "</div>" + (exist ? "" : "<div style=\"color:red;margin-left:10px;display:inline-block\">（已删除）</div>");
	}
	sb += "	   <input class=\"formDefId\" type='hidden' value='" + formDefId + "'/>";
	sb += "	   <input class=\"processDefId\" type='hidden' value='" + processDefId + "'/>";
	sb += "	   <div class=\"formbase\"> </div>";
	sb += "	   <div class=\"formimpstrategy\"></div>";
	sb += "	   <div class=\"formjavaevent\"></div>";
	sb += "    <div class=\"groupbtn\" style=\"display:inline-block;cursor:pointer;position:absolute;top:10px;right:10px;\">";
	sb += "	      <span class=\"deletebtn\" style=\"float: right; cursor: pointer; display: none;\" onclick=\"deleteFormComfig(this)\"><img src=\"../commons/img/delete1_16.png\"></span>";
	sb += "	      <span class=\"downbtn\" style=\"float: right; cursor: pointer; display: none;\" onclick=\"downGroup(this)\"><img src=\"../apps/_bpm.platform/img/model/navdown.gif\"></span>";
	sb += "	      <span class=\"upbtn\" style=\"float: right; cursor: pointer; display: none;\" onclick=\"upGroup(this)\"><img src=\"../apps/_bpm.platform/img/model/navup.gif\"></span>";
	sb += "	   </div>";
	sb += "</div>";
	$sb = $(sb);
	$sb.find(".formbase").html(initFormBase(config));
	$sb.find(".formimpstrategy").html(initFormimpStrategy(formDefId, config));
	$sb.find(".formjavaevent").html(initJavaEvents(javaEvents));
	return $sb;
}

function initFormBase(config) {
	var formExcelShowName = "";
	var maxRow = 20000;
	var enableAddImport = true;
	var enableupdateimport = true;
	var requiredImport = false;
	if (config) {
		formExcelShowName = config.formExcelShowName;
		maxRow = config.maxRow;
		enableAddImport = config.enableAddImport;
		enableupdateimport = config.enableupdateimport;
		requiredImport = config.requiredImport;
	}
	var sb = "";
	var $sb;
	sb += '<div class="baseitem">';
	sb += '	<span class="label">' + Excel模板名称 + '</span><span class="required"></span><input tip="' + Excel模板名称不能为空 + '" class="txt excelshowname configinput" value="' + formExcelShowName + '"/>';
	sb += '</div>';
	sb += '<div class="baseitem">';
	sb += '   <div style="height:28px;line-height:28px;">';
	sb += '	    <input class="awsui-checkbox importchecked" ' + (enableAddImport ? "checked" : "") + ' disabled id="addimport_' + group_index + '"   value="addimport" type="checkbox" >';
	sb += '	    <label class="awsui-checkbox-label" for="addimport_' + group_index + '">' + 新增导入 + '</label>';
	sb += '	    <input class="awsui-checkbox importchecked" ' + (enableupdateimport ? "checked" : "") + '  id="updateimport_' + group_index + '"  value="updateimport" type="checkbox" >';
	sb += '	    <label class="awsui-checkbox-label" for="updateimport_' + group_index + '">' + 更新导入 + '</label>';
	sb += '	  </div>';
	sb += '</div>';
	sb += '<div class="baseitem">';
	sb += '	<span class="label">' + 最大行数 + '</span><span class="required"></span><input style="width:40px" tip="' + 最大行数不能为空 + '" class="txt maxrow configinput" value="' + maxRow + '"/>';
	sb += '	<input class="awsui-checkbox " ' + (requiredImport ? "checked" : "") + '  id="requiredImport_' + group_index + '"   value="requiredImport" type="checkbox" >';
	sb += '	<label class="awsui-checkbox-label" for="requiredImport_' + group_index + '">' + 必须导入 + '</label>';
	sb += '</div>';
	$sb = $(sb);
	return $sb;
}

function initFormimpStrategy(formDefId, config) {
	var addImport;
	var updateImport;
	var importStrategy;
	var enableAddImport = true;
	var enableupdateimport = true;
	if (config) {
		importStrategy = config.importStrategy;
		enableAddImport = config.enableAddImport;
		enableupdateimport = config.enableupdateimport;
	}
	if (importStrategy) {
		addImport = importStrategy.addImport;
		updateImport = importStrategy.updateImport;
	}
	var strategybase = "firstnodecreate";
	if (engineType == 1) {
		strategybase = "maintainable";
	}
	var addImportBoList = [];
	if (addImport) {
		strategybase = addImport.strategybase;
		addImportBoList = addImport.boList;
	}
	var updateendprocess = true;
	var updateImportBoList = [];
	if (updateImport) {
		updateendprocess = updateImport.updateendprocess;
		updateImportBoList = updateImport.boList;
	}
	var sb = "";
	var $sb;
	sb += '<div style="padding:0px 10px;" class="awsui-simple-tab" contentid="content' + group_index + '" id="content_tab' + group_index + '" cookie="true">';
	sb += '	  <a onclick="importChange()" tit="addimport_' + group_index + '" class="active" ' + (enableAddImport ? "" : "style=\"display:none\"") + '>' + 新增导入 + '</a>';
	sb += '	  <a onclick="importChange()" tit="updateimport_' + group_index + '" ' + (enableupdateimport ? "" : "style=\"display:none\"") + '>' + 更新导入 + '</a>';
	sb += '</div>';
	sb += '<div id="content' + group_index + '" class="aws-simple-tab-content">';
	sb += '	  <div tit="addimport_' + group_index + '" class="active" style="padding:20px;">';
	sb += '	     <div class="formimpstrategybase">';
	if (engineType == 0) {
		sb += '	         <label class="awsui-checkbox-label">' + 初始流程状态 + '</label>';
		sb += '	         <input class="awsui-radio" ' + (strategybase == 'firstnodecreate' ? "checked" : "") + ' name="strategybase_' + group_index + '" id="firstnodecreate_' + group_index + '" value="firstnodecreate" type="radio" >';
		sb += '	         <label class="awsui-radio-label" for="firstnodecreate_' + group_index + '">' + 首节点待办 + '</label>';
		sb += '	         <input class="awsui-radio" ' + (strategybase == 'processend' ? "checked" : "") + ' name="strategybase_' + group_index + '" id="processend_' + group_index + '" value="processend" type="radio">';
		sb += '	         <label class="awsui-radio-label" for="processend_' + group_index + '">' + 归档结束 + '</label>';
	} else {
		sb += '	         <input class="awsui-radio" ' + (strategybase == 'onlyimportdata' ? "checked" : "") + ' name="strategybase_' + group_index + '" id="firstnodecreate_' + group_index + '" value="onlyimportdata" type="radio" >';
		sb += '	         <label class="awsui-radio-label" for="onlyimportdata_' + group_index + '">' + 仅导入数据 + '</label>';
		sb += '	         <input class="awsui-radio" ' + (strategybase == 'maintainable' ? "checked" : "") + '  name="strategybase_' + group_index + '" id="processend_' + group_index + '" value="maintainable" type="radio">';
		sb += '	         <label class="awsui-radio-label" for="maintainable_' + group_index + '">' + 可维护管理 + '</label>';
	}
	sb += '	     </div>';
	sb += '	     <div class="formboconfig">';
	sb += '	          <div class="awsui-tabs"></div>';
	sb += '	          <div class="awsui-tabs-panel"></div>';
	sb += '	     </div>';
	sb += '	  </div>';
	sb += '	  <div tit="updateimport_' + group_index + '" style="padding:20px;display:none;">';
	sb += '	     <div class="formimpstrategybase">';
	if (engineType == 0) {
		sb += '          <span style="margin-left:20px;">';
		sb += '	             <input class="awsui-checkbox" ' + (updateendprocess ? "checked" : "") + '  id ="updateendprocess_' + group_index + '" value="updateendprocess" type="checkbox" >';
		sb += '              <label class="awsui-checkbox-label" for="updateendprocess_' + group_index + '">' + 是否允许更新结束流程的数据 + '</label>';
		sb += '          </span>';
	}
	sb += '	     </div>';
	sb += '	     <div class="formboconfig">';
	sb += '	          <div class="awsui-tabs"></div>';
	sb += '	          <div class="awsui-tabs-panel"></div>';
	sb += '	     </div>';
	sb += '	  </div>';
	sb += '</div>';
	$sb = $(sb);
	initTab($sb.find("div[tit^='addimport']").find(".awsui-tabs"), $sb.find("div[tit^='addimport']").find(".awsui-tabs-panel"), formDefId, "", addImportBoList);
	initTab($sb.find("div[tit^='updateimport']").find(".awsui-tabs"), $sb.find("div[tit^='updateimport']").find(".awsui-tabs-panel"), formDefId, "update", updateImportBoList);
	return $sb;
}

function initJavaEvents(javaEvents) {
	var sb = "";
	var $sb;
	sb += '<fieldset>';
	sb += '    <legend style="font-size:14px;">';
	sb += '	    ' + Java事件;
	sb += '	   </legend>';
	sb += '	   <div style="margin-left:20px;position:relative;height:95px;">';
	sb += '	        <table width="100%">';
	sb += '	            <tr>';
	sb += '	                <td width="100px">' + Java类名 + '</td>';
	sb += '	                <td><input class="txt classname" style="width:98%"/></td><td width="30px"><span onclick="showUseInfo()" class="awsui-iconfont" style="cursor:pointer;font-size:25px;color:#E8574E"></span></td>';
	sb += '	            </tr>';
	sb += '             <tr>';
	sb += '                 <td>' + 事件类型 + '</td>';
	sb += '	                <td><select class="triggervalue" style="width:100%"></select></td><td></td>';
	sb += '             </tr>';
	sb += '         </table>';
	sb += '         <div style="display:inline-block;position:absolute;bottom:0px;right:5%;"><button id="addBtn" style="margin-right:2px;" class="button green" type="button" onclick="addImportEvent(this)">' + 注册 + '</button></div>';
	sb += '    </div>';
	sb += '</fieldset>';
	sb += '<fieldset>';
	sb += '    <legend style="font-size:14px;">';
	sb += '	       ' + Java事件;
	sb += '	   </legend>';
	sb += '	   <div class="triggerContent" style="margin-left:20px">';
	sb += '	        <div class="textareaContent">';
	sb += '         </div>';
	sb += '    </div>';
	sb += '</fieldset>';
	$sb = $(sb);
	var optEvent = {
		data: [{text: 校验事件, id: "ideValidateImportEvent"},
			{text: 导入前事件, id: "ideBeforeImportEvent"},
			{text: 导入后事件, id: "ideAfterImportEvent"}
		],
		"minimumResultsForSearch": "Infinity"
	}
	$sb.find(".triggervalue").select2(optEvent);
	if (javaEvents) {
		//去后台校验事件
		awsui.ajax.request({
			type: "POST",
			url: "./jd",
			data: {
				sid: $("#sid").val(),
				cmd: 'CONSOLE_M_DW_IDE_IMPORT_INITEVENTVALIDATE',
				processGroupName: processGroupName,
				processGroupId: processGroupId,
				events: awsui.encode(javaEvents),
				appId: appId
			},
			success: function (r) {
				$sb.find('.textareaContent').append(r.data.html);
				if (typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth) {
					$sb.find("button.red").remove();
				}
			}
		});
	}
	return $sb;
}

function initAddImport() {
}

function initUpdateImport() {
}

function changeImportCheck(obj) {
	var tit = $(obj).attr("id");
	var checked = $(obj).prop("checked");
	if (checked) {
		if (tit.indexOf("addimport") > -1) {
			var updateTit = tit.replace("add", "update");
			if ($("a[tit=" + tit + "]").hasClass("active")) {
				$("a[tit=" + updateTit + "]").show();
				$("a[tit=" + updateTit + "]").click();
				$("#" + updateTit).check("option", "checked", true);
			}
		} else {
			var addTit = tit.replace("update", "add");
			if ($("a[tit=" + tit + "]").hasClass("active")) {
				$("a[tit=" + addTit + "]").show();
				$("a[tit=" + addTit + "]").click();
				$("#" + addTit).check("option", "checked", true);
			}
		}
		$("a[tit=" + tit + "]").hide();
	} else {
		$("a[tit=" + tit + "]").show();
	}
}

function addImportEvent(obj) {
	var classname = $(obj).parent().prev().find(".classname").val();
	var triggerValue = $(obj).parent().prev().find(".triggervalue").val();
	if (classname == null || !(classname.length > 0)) {
		$.simpleAlert(Java类名不允许为空, "info", 2000);
		return false;
	}
	if (classname != "" && !checkClassLink(classname)) {
		$.simpleAlert(Java类名格式不正确, "info", 2000);
		return;
	}
	if (triggerValue == null || !(triggerValue.length > 0)) {
		$.simpleAlert(事件类型不允许为空, "info", 2000);
		return false;
	}
	var isExistEvent = false;
	$(obj).parents(".formconfiggroup").find('.textareaContent').find(".flopName").each(function (index, element) {
		if ($(this).attr("eventtype") == triggerValue) {
			$.simpleAlert(此事件类型已经被注册, "info", 2000);
			isExistEvent = true;
			return false;
		}
	});
	if (isExistEvent) {
		return;
	}
	awsui.ajax.request({
		type: "POST",
		url: "./jd",
		data: {
			sid: $("#sid").val(),
			cmd: 'CONSOLE_M_DW_IDE_IMPORT_EVENTVALIDATE',
			processGroupName: processGroupName,
			processGroupId: processGroupId,
			eventType: triggerValue,
			appId: appId,
			className: classname
		},
		success: function (r) {
			$(obj).parents(".formconfiggroup").find('.textareaContent').append(r.data.html);
		}
	});
}

function removeImportEvent(obj) {
	$(obj).parents(".flopName").remove();
}

function initBoItems(formDefId, boDefName, boDefId, $selector, boItems, importStrategy, keyFields) {
	var boItemListData = [];
	if (importStrategy == "update") {
		var boModels = formInfo[formDefId].boModels;
		for (var i = 0; i < boModels.length; i++) {
			var boModel = boModels[i];
			if (boModel.boDefName == boDefName) {
				var boItemsTemp = boModel.boItems;
				for (var j = 0; j < boItemsTemp.length; j++) {
					var boItemData = {};
					boItemData.text = boItemsTemp[j].title;
					boItemData.id = boItemsTemp[j].name;
					boItemListData.push(boItemData);
				}
			}
		}
	}
	var boItemListOpt = {
		width: 200,
		multiple: true,
		data: boItemListData
	};
	var data;
	var boModels = formInfo[formDefId].boModels;
	if (boDefName) {
		for (var i = 0; i < boModels.length; i++) {
			var boModel = boModels[i];
			if (boModel.boDefName == boDefName) {
				data = boModel.boItems;
				break;
			}
		}
	} else {
		data = boModels[0].boItems;
	}
	var dataRef = data.slice(0);
	if (boItems) {
		data = boItems;
	}
	var obj = {
		width: 810,
			flexHeight: true,
			wrap: false,
			scrollModel: {autoFit: true, horizontal: false, vertical: false},
			rowDrag: true,
			editable: true
		}
	;
	var items = [];
	var editableflag = false;
	var colModels = [];
	if (!(typeof isReadOnlyAppAuth != 'undefined' && isReadOnlyAppAuth)) {
		editableflag = true;
		items.push({
				type: 'button', label: 新增, render: function () {
					var gridData = $selector.awsGrid("option").dataModel.data;
					var addBoItems = [];
					for (var i = 0; i < dataRef.length; i++) {
						if (!inArray(gridData, dataRef[i].name)) {
							addBoItems.push(dataRef[i]);
						}
					}
					var html = "";
					for (var i = 0; i < addBoItems.length; i++) {
						var fieldid = addBoItems[i].name;
						var title = addBoItems[i].title;
						html += "<tr for=\"" + fieldid + "\"><td style=\"padding: 3px;text-align: center;\"><input fieldtitle=\"" + title + "\"  type=\"checkbox\" value=\"" + fieldid + "\" class=\"awsui-checkboxtr\"/></td>";
						html += "<td style=\"padding: 3px;\"><label style=\"line-height:25px\">" + fieldid + "</label></td>";
						html += "<td style=\"padding: 3px;\"><label style=\"line-height:25px\">" + title + "</label></td></tr>";
					}
					$("#addItemTb").html(html);
					$("#addItem_Dialog input[type='checkbox']").check();
					$("#addItem_Dialog #allc").on("ifToggled", function () {
						var checked = $(this).prop("checked");
						if (checked) {
							$("#addItem_Dialog #addItemTb input[type='checkbox']").check("option", "checked", true);
						} else {
							$("#addItem_Dialog #addItemTb input[type='checkbox']").check("option", "checked", false);
						}
					});
					$("#addItem_Dialog").dialog({
						height: $(window).height() - 80,
						buttons: [
							{
								text: 确定, cls: "blue", handler: function () {
									var selectItems = [];
									$("#addItem_Dialog #addItemTb input[type='checkbox']:checked").each(function () {
										var selectItem = {};
										selectItem.name = $(this).val();
										selectItem.title = $(this).attr("fieldtitle");
										selectItems.push(selectItem);
									});
									for (var i = 0; i < selectItems.length; i++) {
										var newRowData = selectItems[i];
										var dataModel = $selector.awsGrid("option");
										$selector.awsGrid("addRow", newRowData, "bottom");
									}
									$("#addItem_Dialog").dialog("close");
								}
							},
							{
								text: 取消, handler: function () {
									$("#addItem_Dialog").dialog("close");
								}
							}
						]
					});
					$("#addItem_Dialog").find(".dlg-content").css("overflow", "auto");
				}
			},
			{
				type: 'button', label: 删除, cls: 'red', render: function () {
					var $tr = $selector.awsGrid("getSelectedRow");
					if ($tr.length == 0) {
						$.simpleAlert(请选择要删除的行, "info", 2000);
						return false;
					}
					$.confirm({
						title: 提示,
						content: 确定要删除选定的记录吗,
						onConfirm: function () {
							var rowIndexs = $selector.awsGrid("getSelectRowIndx");
							var gridData = $selector.awsGrid("option").dataModel.data;
							var deleteRows = new Array();
							for (var i = 0; i < rowIndexs.length; i++) {
								deleteRows.push(gridData[rowIndexs[i]]);
							}
							$selector.awsGrid("deleteRows", deleteRows, "local");
						}
					});
				}
			});
		colModels.push({title: "", checkbox: true, resizable: false, align: "center", width: 30});
	}
	colModels.push({
			title: 列名, width: 200, dataType: "string", dataIndx: "name", resizable: false, editable: false
		},
		{
			title: Excel模板列名称, width: 300, dataType: "string", dataIndx: "title", editable: editableflag, getEditCellData: function (ui) {
				var $cell = ui.$cell, rowIndx = ui.rowIndxPage;
				var value = $cell.find("input[type=text]").val();
				var data = $selector.awsGrid("getData");
				for (var i = 0; i < data.length; i++) {
					if (data[i].title == value && i != rowIndx) {
						$.simpleAlert(已经存在 + "【" + value + "】");
						return "";
					}
				}
				return $cell.find("input[type=text]").val();
			}
		});
	obj.toolbar = {
		cls: "ui-grid-toolbar",
		items: items
	}
	if (importStrategy == "update") {
		obj.toolbar.items.push({
			type: '<span style="display:inline-block;margin-right:10px">' + 关键字段 + ':</span><span class="required"></span>', cls: 'text'
		});
		obj.toolbar.items.push({
			type: 'select', cls: "keyfields"
		});
	}
	obj.colModel = colModels;
	//localization(obj, "cn"); //国际化方法
	obj.selectionModel = {type: "row"}
	obj.dataModel = {
		data: data,
		location: "local",
		sorting: "local"
	};
	var grid = $selector.awsGrid(obj);
	if (importStrategy == "update") {
		$selector.find(".keyfields").select2(boItemListOpt);
		$selector.find(".keyfields").val(keyFields).trigger("change");
	}
	grid.awsGrid("option", "rowDragCallback", function (source, target) {
		return true;
	});
	grid.awsGrid("option", "rowDragSuccessCallback", function (source, target) {
	});
	grid.on("awsgridquiteditmode", function (evt, ui) {
		if (evt.keyCode != 27 && evt.keyCode != 9) {
			grid.awsGrid("saveEditCell");
		}
	});
}

function addBoItem() {
}

function deleteBoItem() {
}

function initFormInfo(formDefId) {
	awsui.ajax.request({
		url: './jd',
		method: 'POST',
		dataType: 'json',
		async: false,
		data: {
			sid: $("#sid").val(),
			cmd: 'CONSOLE_M_DW_IDE_CONFIG_GETFORMINFO',
			processGroupName: processGroupName,
			processGroupId: processGroupId,
			formDefId: formDefId
		},
		success: function (r, options) {
			formInfo[formDefId] = r.data.formInfo;
		}
	});
}

/**
 * 给组绑定hover事件，增加移动
 */
function formGroupHoverEvent() {
	$(".formconfiggroup").hover(function () {
		//计算当前group的排序
		$(this).find(".groupbtn").children("span").show();
		var groups = $(this).parent().children(".formconfiggroup");
		if (this == groups[0]) {//第一个
			$(this).find(".groupbtn").children(".upbtn").hide();
		}
		if (this == groups[groups.length - 1]) {//最后一个
			$(this).find(".groupbtn").children(".downbtn").hide();
		}
	}, function () {
		$(this).find(".groupbtn").children("span").hide();
	});
}

function initUI() {
	$(".awsui-checkbox").check();
	$(".importchecked").on("ifClicked", function () {
		changeImportCheck(this);
	});
	$(".awsui-radio").check();
	initAWSUITab();
	initAWSUITabEvent();
	initAWSUITabCookie();
}

//检查类名是否合法
function checkClassLink(classNam) {
	classNam = $.trim(classNam);
	var classes = classNam.split(".");
	var exp = /^[A-Za-z\$]+.*/;
	var exp2 = /[~!@#%\^\&\*\(\)\-\=\{\}\[\]\+\\|:;"'<>,\.\/\?]/g
	var isok = true;
	for (var i = 0; i < classes.length; i++) {
		if (!exp.test(classes[i]) || exp2.test(classes[i])) {
			isok = false;
			break;
		}
	}
	return isok;
}

function getImportConfig() {
	var importConfigs = [];
	var btnName = $(".btnname").val();
	$(".formconfiggroup").each(function () {
		var importConfig = {};
		importConfig.btnName = btnName;
		var $group = $(this);
		var formDefId = "";
		var processName = "";
		if (engineType == 1) {
			formDefId = processDefId + "|" + $group.find(".formDefId").val();
		} else {
			formDefId = $group.find(".processDefId").val() + "|" + $group.find(".formDefId").val();
			processName = $group.find(".processName").text();
		}
		importConfig.formDefId = formDefId;
		var formName = $group.find(".formname").text();
		importConfig.formName = formName;
		importConfig.processName = processName;
		var formExcelShowName = $group.find(".excelshowname").val();
		importConfig.formExcelShowName = formExcelShowName;
		var maxRow = $group.find(".maxrow").val();
		importConfig.maxRow = maxRow;
		var javaEvents = [];
		$group.find(".textareaContent").find(".flopName").each(function () {
			var javaEvent = {};
			javaEvent.eventType = $(this).attr("eventtype");
			javaEvent.className = $(this).attr("classname");
			javaEvents.push(javaEvent);
		});
		importConfig.javaEvents = javaEvents;
		var importStrategy = {};
		var enableAddImport = $group.find("[id^='addimport_']").prop("checked");
		var enableupdateimport = $group.find("[id^='updateimport_']").prop("checked");
		var enablerequiredimport = $group.find("[id^='requiredImport_']").prop("checked");
		importConfig.enableAddImport = enableAddImport;
		importConfig.enableupdateimport = enableupdateimport;
		importConfig.requiredImport = enablerequiredimport;
		if (enableAddImport) {
			var addImport = {};
			var strategybase = $group.find("input[name^='strategybase_']:checked").val();
			addImport.strategybase = strategybase;
			var boList = [];
			$group.find("[tit^='addimport']").find(".awsui-tabs-items").each(function () {
				var bo = {};
				var boDefName = $(this).attr("index");
				var boModels = formInfo[$group.find(".formDefId").val()].boModels;
				for (var j = 0; j < boModels.length; j++) {
					if (boDefName == boModels[j].boDefName) {
						var isFieldTable = boModels[j].isFieldTable;
						var fieldTableBoDefId = boModels[j].fieldTableBoDefId;
						var fieldTableBoDefName = boModels[j].fieldTableBoDefName;
						var gridData = $group.find("[tit^='addimport']").find(".awsui-tab-content-item[index='" + boDefName + "']").awsGrid("option").dataModel.data;
						bo.boDefName = boDefName;
						if (isFieldTable) {
							bo.isFieldTable = isFieldTable;
							bo.fieldTableBoDefId = fieldTableBoDefId;
							bo.fieldTableBoDefName = fieldTableBoDefName;
						}
						bo.boItems = gridData;
						boList.push(bo);
					}
				}
			});
			addImport.boList = boList;
			importStrategy.addImport = addImport;
		}
		if (enableupdateimport) {
			var updateImport = {};
			var updateendprocess = $group.find("[id^=updateendprocess_]").prop("checked");
			if (updateendprocess) {
				updateImport.updateendprocess = updateendprocess;
			}
			var boList = [];
			$group.find("[tit^='updateimport']").find(".awsui-tabs-items").each(function () {
				var bo = {};
				var boDefName = $(this).attr("index");
				var boModels = formInfo[$group.find(".formDefId").val()].boModels;
				for (var j = 0; j < boModels.length; j++) {
					if (boDefName == boModels[j].boDefName) {
						var isFieldTable = boModels[j].isFieldTable;
						var fieldTableBoDefId = boModels[j].fieldTableBoDefId;
						var fieldTableBoDefName = boModels[j].fieldTableBoDefName;
						var gridData = $group.find("[tit^='updateimport']").find(".awsui-tab-content-item[index='" + boDefName + "']").awsGrid("option").dataModel.data;
						bo.boDefName = boDefName;
						if (isFieldTable) {
							bo.isFieldTable = isFieldTable;
							bo.fieldTableBoDefId = fieldTableBoDefId;
							bo.fieldTableBoDefName = fieldTableBoDefName;
						}
						bo.boItems = gridData;
						var keyFields = $group.find("[tit^='updateimport']").find(".awsui-tab-content-item[index='" + boDefName + "']").find("select.keyfields").val();
						keyFields = keyFields == null ? "" : keyFields.join(",");
						bo.keyFields = keyFields;
						boList.push(bo);
					}
				}
			});
			updateImport.boList = boList;
			importStrategy.updateImport = updateImport;
		}
		importConfig.importStrategy = importStrategy;
		importConfigs.push(importConfig);
	});
	return awsui.encode(importConfigs);
}

function getBtnName() {
	return $(".btnname").val();
}
//保存前校验
function validate() {
	var flag = true;
	$(".configinput").each(function () {
		var isRequired = false;
		if ($(this).prev().length > 0) {
			if ($(this).prev().hasClass("required")) {
				isRequired = true;
			}
		}
		if (isRequired) {
			//是否显示
			if ($(this).val() == '') {
				var temp = $(this); //获取select对象
				var pos = temp.offset().top;
				var selectorId = "html,body";
				$(selectorId).animate({
					scrollTop: pos - 100
				}, 500, function () {
					var options = {}; //配置对象
					options.positon = "bottom";
					options.text = temp.attr("tip");
					options.bordercolor = "#ff0000";
					options.color = "#ff0000";
					options.close = true;
					temp.tooltip(options);
				});
				flag = false;
				return false;
			}
		}
		if ($(this).hasClass("maxrow")) {
			var maxRow = $(this).val();
			if (!isNaN(maxRow)) {
				if (maxRow < 1 || maxRow > 20000) {
					var temp = $(this); //获取select对象
					var pos = temp.offset().top;
					var selectorId = "html,body";
					$(selectorId).animate({
						scrollTop: pos - 100
					}, 500, function () {
						var options = {}; //配置对象
						options.positon = "bottom";
						options.text = 最大行数必须在 + " 1-20000 " + 范围内;
						options.bordercolor = "#ff0000";
						options.color = "#ff0000";
						options.close = true;
						temp.tooltip(options);
					});
					flag = false;
					return false;
				}
			} else {
				var temp = $(this); //获取select对象
				var pos = temp.offset().top;
				var selectorId = "html,body";
				$(selectorId).animate({
					scrollTop: pos - 100
				}, 500, function () {
					var options = {}; //配置对象
					options.positon = "bottom";
					options.text = 最大行数必须是数字;
					options.bordercolor = "#ff0000";
					options.color = "#ff0000";
					options.close = true;
					temp.tooltip(options);
				});
				flag = false;
				return false;
			}
		}
	});
	$(".keyfields").each(function () {
		if ($(this).val() == '' || $(this).val() == null) {
			if ($("#" + $(this).parents("div[tit^='updateimport']").attr("tit")).prop("checked")) {
				if ($(this).parents("div[tit^='updateimport']").css("display") == "none") {//更新导入隐藏
					$("a[tit='" + $(this).parents("div[tit^='updateimport']").attr("tit") + "']").click();
				}
				if ($(this).parents("div.awsui-tab-content-item").css("display") == "none") {
					$("div.awsui-tabs-items[index='" + $(this).parents("div.awsui-tab-content-item").attr("index") + "']").click();
				}
				var temp = $(this).next(); //获取select对象
				var pos = temp.offset().top;
				var selectorId = "html,body";
				$(selectorId).animate({
					scrollTop: pos - 100
				}, 500, function () {
					var options = {}; //配置对象
					options.positon = "bottom";
					options.text = 关键字段不能为空;
					options.bordercolor = "#ff0000";
					options.color = "#ff0000";
					options.close = true;
					temp.tooltip(options);
				});
				flag = false;
				return false;
			}
		}
	});
	return flag;
}

function inArray(array, element) {
	for (var i = 0; i < array.length; i++) {
		if (array[i].name == element) {
			return true;
		}
	}
	return false;
}

function showUseInfo() {
	var event = $(".triggervalue").val();
	var showFunc = function (id) {
		$("div[example=true]").each(function () {
			if ($(this).attr("id") == id) {
				$(this).show();
			} else {
				$(this).hide();
			}
		});
	}
	if (event == "ideValidateImportEvent") {
		showFunc("ideValidateImportEvent");
	} else if (event == "ideBeforeImportEvent") {
		showFunc("ideBeforeImportEvent");
	} else if (event == "ideAfterImportEvent") {
		showFunc("ideAfterImportEvent");
	}
	var auto = autoWinSize();
	$("#showUseInfo").dialog({
		height: auto.height,
		width: auto.width,
		scrollDiv: $("#content"),
		buttons: [{
			text: '取消',
			cls: "blue",
			handler: function () {
				$("#showUseInfo").dialog("close");
			}
		}]
	});
	$("#content").css({
		height: auto.height - 111,
		padding: "11px"
	});
	$(".dialog-wrap.dlg-content").css({"padding-bottom": "1px"});
}

function autoWinSize() {
	var clientHeight = document.documentElement.clientHeight - 100;
	var clientWidth = document.documentElement.clientWidth * 0.85;
	var ex = getExplorer();
	var exheight = 24;
	if ("Firefox" == ex) {
		exheight += 10;
	}
	if ("IE" == ex) {
		exheight += 15;
	}
	if (clientWidth < 600) {
		clientWidth = 600;
	}
	if (clientWidth > 800) {
		clientWidth = 800;
	}
	if (clientHeight < 200) {
		clientHeight = 200;
	}
	if (clientHeight > 496) {
		clientHeight = 496 + exheight;
	}
	return {
		height: clientHeight,
		width: clientWidth
	}
}
