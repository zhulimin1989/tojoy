//var list;
$(document).ready(function() {
	var initScope = "";//"<div id='" + boItemName + "ProcessScopeDlg' title='流程范围' style='display:none;width:90%;height:70%;'> " +
		initScope+="<div id='"+boItemName+"Content' class='dlg-content awsui-ux'>";
		initScope+="<div class='awsui-toolbar'>";
		initScope+="<div style='width:250px; float:right;'>";
		initScope+="<input type='text' style='width:200px; border: 1px solid #ccc;' id='"+boItemName+"BtnScopeLiveSearch' search-name='"+boItemName+"' class='txt' placeholder='搜索查询APP名称、流程名称及节点名称'>";
		initScope+="</div>";
		initScope+="</div>";
		initScope+="<div id='"+boItemName+"ScopeDataList'>";
		initScope+="<table class='awsui-ux' id='"+boItemName+"ProcessRange'>";
		initScope+="<tbody id='"+boItemName+"InitScopeDate'>";
		initScope+="</tbody>";
		initScope+="</table>";
		initScope+="</div>";
		initScope+="</div>";
	$("#"+boItemName+"UserSuper").append(initScope);
	initProcessScopeData("",boItemName,config);
});


function initProcessScopeData(appNameStr, boItemName, config) {
	//根据配置文件获取数据
	$("#" + boItemName + "ProcessRange").find('#' + boItemName + 'InitScopeDate').html("");
	rebackScopeDate(boItemName, config);
	//var list = list;
	var oldAppId = null;
	var showNum = 0;
	var backDataTemp = [];
	var taskBackDataTemp = [];
	$("#" + boItemName + "nocontent").hide();
	if ($("#" + boItemName + "ScopeBackData").val() != null && $("#" + boItemName + "ScopeBackData").val() != "") {
		var backData = $("#" + boItemName + "ScopeBackData").val().split(",");
		for (var i = 0; i < backData.length; i++) {
			if (config.processType == "nodeProcess") {//选择流程
				var nodeValue = backData[i].split("|")[0];
				backDataTemp.push({
					value: nodeValue
				});
				taskBackDataTemp.push({
					value: backData[i].split("|")[1]
				});
			}
			else {
				backDataTemp.push({
					value: backData[i]
				});
			}
		}
	}
	var selectType = "checkbox";
	var checkClass = "awsui-checkbox";
	var checkLabel = "awsui-checkbox-label";
	if (config) {
		if (config.processDefSetting.choiceType == "single") {
			selectType = "radio";
			checkClass = "awsui-radio";
			checkLabel = "awsui-radio-label";
		}
	}
	for (var i = 0; i < list.length; i++) {
		var processDef = list[i];
		var processGroupId = processDef.processGroupId;
		var processGroupName = processDef.processGroupName;
		var appIcon = processDef.appIcon;
		var appName = processDef.appName;
		var appId = processDef.appId;
		var processDefId = processDef.processDefId;
		var processDefName = processDef.name;
		var processDefShowName = processDef.name;
		var categoryName = processDef.categoryName;
		//展示节点还是范围
		var processType = config.processType;
		var hasTaskDef = false;
		if (config.processType == "nodeProcess") {//选择流程
			var taskList = processDef.taskList;
			if (!taskList) {
				taskList = [];
			}
			for (var j = 0; j < taskList.length; j++) {
				var taskDefName = taskList[j].taskDefName;
				if (taskDefName.indexOf(appNameStr) > -1) {
					hasTaskDef = true;
				}
			}
		}
		if (processDefName.indexOf(" v") > -1) {//兼容旧数据 带有版本号
			processDefShowName = processDefName.substring(0, processDefName.lastIndexOf(' '));//截取流程名称，去掉版本类型和版本号SUNLH  当前只展示第一个版本流程，不展示版本号
		}
		var processDefGetVal = "APPID=" + appId + '  ';
		processDefGetVal += "APPNAME=" + appName + '  ';
		processDefGetVal += "CATEGORYNAME=" + categoryName + '  ';
		processDefGetVal += "PROCESSGROUPID=" + processGroupId + '  ';
		processDefGetVal += "PROCESSID=" + processDefId + '  ';
		processDefGetVal += "PROCESSNAME=" + processDefShowName + '  ';
		processDefGetVal += "PROCESSGROUPNAME=" + processGroupName + '  ';
		if (!appNameStr || appName.indexOf(appNameStr) > -1 || appId.indexOf(appNameStr) > -1 || processDefName.indexOf(appNameStr) > -1 || hasTaskDef) {
			showNum++;
			if (oldAppId != appId) {
				$("#" + boItemName + "ProcessRange").find('#' + boItemName + 'InitScopeDate').append("<tr class='app' id='addtr" + i + boItemName + "' name='" + boItemName + appId + "'></tr>");
				$(".app[name='" + boItemName + appId + "']").append("<td name='" + boItemName + appId + "' style='width: 100%;'></td>");
				$("td[name='" + boItemName + appId + "']").append("<legend class='processAppName' id='" + boItemName + appId + "'>" +
					"<img src='" + appIcon + "'/>" + appName + "<span style='display: block' class='checkTool rcheck' processType='" + processType + "' onclick='checkEvent(this,0)'>反选</span>" +
					"<span class='checkTool checkA'  processType='" + processType + "' onclick='checkEvent(this,1)'>全选</span></legend>");
				oldAppId = appId;
			}
			var checked = "";
			if (config.processType != "nodeProcess") {
				for (var key = 0; key < backDataTemp.length; key ++) {
					if (backDataTemp[key].value == processDefId) {
						checked = "checked='checked'";
						break;
					}
				}
			}
			//全部流程
			var processDiv = "<div class='processDiv processScopeState' title='" + processGroupName + "/" + processDefName + "' name='" + processDefId + "'>" +
				"<input scopebox='" + boItemName + "' " + processDefGetVal + " class='" + checkClass + " processDef' " + checked + "  id='" + processDefId + "' processShowName='" + processDef.name + "' name='processGroupRadio' value='" + processDefId + "' type='" + selectType + "' />" +
				"<label class='" + checkLabel + " processNameClass' for='" + processDefId + "'>" + processGroupName + "/" + processDefName + "</label></div>";
			$("td[name='" + boItemName + appId + "']").append(processDiv);
			$(".processDiv[name='" + processDefId +"']").after("<div name='" + processDefId + "' class='clearfix taskListDiv'></div>");
			//流程节点
			if (config.processType == "nodeProcess") {
				var taskList = processDef.taskList;
				for (var j = 0; j < taskList.length; j++) {
					var taskChecked = "";
					var taskDefId = taskList[j].taskDefId;
					var taskDefName = taskList[j].taskDefName;
					for (var key = 0; key < taskBackDataTemp.length; key ++) {
						if (taskBackDataTemp[key].value == taskDefId) {
							taskChecked = "checked='checked'";
							break;
						}
					}
					var taskDiv = "<div class='taskDiv' title='' >" +
						"<input taskselbox='" + boItemName + "'  " + processDefGetVal + " class='" + checkClass + " taskDef' " + taskChecked + " processdefname='" + processDefName + "' processdefid='" + processDefId + "' id='" + taskDefId + "'  value='" + taskDefId + "' processTaskName='" + taskDefName + "' name='processGroupRadio' type='" + selectType + "' />" +
						"<label class='" + checkLabel + "' for='" + taskDefId + "'>" + taskDefName + "</label></div>";
					$(".taskListDiv[name='" + processDefId + "']").append(taskDiv);
				}
			}
			
			
		}
	}
	if (config.processDefSetting.choiceType == "single") {
		$(".checkTool").hide();
	}
	if (showNum == 0) {
		$("#" + boItemName + "ScopeDataList").show();
		$("#" + boItemName + "nocontent").show();
	}
	
	//处理选择流程还是节点d
	if (config.processType == "nodeProcess") {
		$(".processDef").check();
		$(".taskDef").check();
		$(".processDiv").css("float", "");
		$(".processDef").parent().hide();
		$(".taskListDiv").show();
	}
	else {
		$('.processDef').each(function(i){
			var $that = $(this);
			setTimeout(function(){
				$that.check();
			},5*i);
		});
		$(".processDef").parent().show();
		$(".taskListDiv").hide();
		$(".processDiv").css("float", "left");
		
	}
	$.simpleAlert("close");
}


function rebackScopeDate(boItemName, config) {
	var content = $("#" + boItemName + "UserSuper").find("#" + boItemName + "ScopeDate");
	var defaultRangeVal = [];
	if ($("#" + boItemName).val() != "") {
		//defaultRangeVal = $("#" + boItemName).val().split(",");
		$("#" + boItemName + "ScopeBackData").val($("#" + boItemName).val());
	}
	for (var key in defaultRangeVal) {
		if(defaultRangeVal.hasOwnProperty(key)){
			var context = [];
			var tempContext = [];
			if (defaultRangeVal[key] != "{}" && typeof (defaultRangeVal[key]) == "object") {
				var name = defaultRangeVal[key].name;
				var value = defaultRangeVal[key].value;
				/*var defaulthtml = $("<span class='awsui-supertext-items " + boItemName + "'></span>").appendTo(content);*/
				context.push({
					value: value,
					name: name
				});
				tempContext.push({
					value: value,
					name: name
				});
				content.find(".close").on("click", function () {
					removeItem(boItemName,config,$(this));
				});
			}
		}
	}
}
function removeItem(boItemName,config,obj){
	var removeData;
	var val = obj.attr('value');
	if ($("#" + boItemName).val()) {
		removeData = $("#" + boItemName).val().split(",");
	}
	if (removeData.length >= 0) {
		
		for (var key in removeData) {
			if(removeData.hasOwnProperty(key)){
				if (removeData[key] == val) {
					removeData.splice(key, 1);
					if(config.isAdvMode){
						var  delimiter =config.processDefSetting.delimiter;
						var targetFields = config.scopeTargetField.split(",");
						for(var i in targetFields){
							var targetFieldsValue = $("#"+targetFields[i]).val();
							var targetFieldsValues = targetFieldsValue.split(delimiter);
							targetFieldsValues.splice(key,1);
							targetFieldsValues=targetFieldsValues.join(delimiter);
							$("#"+targetFields[i]).val(targetFieldsValues);
						}
					}
					break;
				}
			}
			
		}
	}
	if (removeData.length == 0) {
		$("#" + boItemName).val("");
		$("#" + boItemName + "ScopeBackData").val("");
	}
	else {
		$("#" + boItemName).val(removeData);
		$("#" + boItemName + "ScopeBackData").val(removeData);
	}
	if (config.isAdvMode) {
		if (config.processType == "nodeProcess") {//选择流程
			$("#" + val.split("|")[1]).check("uncheck");
		}
		else {
			$("#" + val).check("uncheck");
		}
		//getProcessDefVal(boItemName, config);
	}
	if (config.processType == "nodeProcess") {//选择流程
		$("#" + val.split("|")[1]).check("uncheck");
	}
	else {
		$("#" + val).check("uncheck");
	}
	obj.parent().remove();
}

var scopeGrid = {
//当没有选择数据时，将回填的值清空
	clearBackValue:function (boItemName, config) {
	var scopeTargetFields = "";
	var sourceFields = "";
	if (config.isAdvMode) {
		scopeTargetFields = config.scopeTargetField.split(",");
		for (var i = 0; i < scopeTargetFields.length; i++) {
			$("#" + scopeTargetFields[i]).val("");
		}
	}
},
	addProcessScopeDate: function (val, name, canClose, boItemName, config) {
		var close = canClose ? "<span class='forms-icon down close' id='close" + boItemName + "' value='"+val+"'></span>" : "";
		if (canClose) {
			var content = $("#" + boItemName + "UserSuper").find("#" + boItemName + "ScopeDate");
			var context = [];
			var tempContext = [];
			content.css({
				"padding-right": "15px",
				"padding-left": "5px"
			});
			if ($.inArray({
				value: val,
				name: name
			}, context) >= 0) {
				return;
			}
			context.push({
				value: val,
				name: name
			});
			var html = $("<span class='awsui-supertext-items " + boItemName + "'>" + name + close + "</span>").appendTo(content);
			html.hide();
			html.fadeIn();
			html.find(".close").on("click", function () {
				if($("#isMobile").val() == "true" || $("#isMobile").val() == true){
					processScopeInit.removeItemMobile(boItemName,config,$(this));
				}
				else {
					processScopeInit.removeItem(boItemName,config,$(this));
				}
			});
		}
	},
	getProcessDefVal:function (boItemName, config) {
	var scopeTargetFields = "";
	var sourceFields = "";
	if (config.isAdvMode) {
		sourceFields = config.sourceField.split(",");
		scopeTargetFields = config.scopeTargetField.split(",");
		var data = {};
		var value = {};
		var showValue = {};
		for (var i = 0; i < scopeTargetFields.length; i++) {
			var sf = sourceFields[i];
			var tf = scopeTargetFields[i];
			var arr = [];
			var showValueTemp = [];
			if (config.processType == "nodeProcess") {
				$("#"+boItemName+"ProcessScopeDlg input[taskselbox='" + boItemName + "']:checked").each(function (i, item) {
					if ($(item).attr(sf.toLocaleLowerCase())) {
						arr.push($(item).attr(sf));
					} else {
						showValueTemp.push($(item).attr("processShowName"));
					}
				});
			}
			else{
				$("#"+boItemName+"ProcessScopeDlg input[scopebox='" + boItemName + "']:checked").each(function (i, item) {
					if ($(item).attr(sf.toLocaleLowerCase())) {
						arr.push($(item).attr(sf));
					} else {
						showValueTemp.push($(item).attr("processShowName"));
					}
				});
			}
			value[tf] = arr.join(config.processDefSetting.delimiter);
			showValue[tf] = showValueTemp.join(config.processDefSetting.delimiter);
		}
		data.value = value;
		data.showValue = showValue;
		//单选暂时处理 TODO
		for (var key in value) {
			if(value.hasOwnProperty(key)){
				$("#" + key).val(value[key]);
				$("#" + key).attr("readonly", "readonly");
			}
			
		}
		return data;
	}
}

}