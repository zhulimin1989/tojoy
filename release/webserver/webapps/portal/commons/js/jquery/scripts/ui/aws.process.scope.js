var processRangMobileData = "";
var processScopeMobileUi = {
	scrollTop: 0,
	openMobileProcessUi: function (boItemName, config) {
		processScopeMobileUi.openMobileDialog();
		var html = "<header class='mui-bar mui-bar-nav' id='userHeader'>";
		html += "<a class='mui-icon mui-icon-left-nav mui-pull-left'  id='" + boItemName + "chooseUserBack'>";
		html += "<font size='4'>返回</font>";
		html += "</a>";
		html += "<a id='" + boItemName + "ClearProcessScopeValue' style='right:86px;' class='mui-icon mui-pull-right' onclick=''>";
		html += "<font size='4'>清空</font>";
		html += "</a>";
		html += "<a id='" + boItemName + "SetProcessScopeValue' class='mui-icon mui-pull-right' onclick=''>";
		html += "<font size='4'>" + 确定 + "</font>";
		html += "</a>";
		html += "</header>";
		html += "<div class='contentItem' style='width:100%;height:" + ($(window).height() - 50) + "px;padding:0 10px;margin-top:50px;overflow:auto;' id='" + boItemName + "open-mobile-ui-div'>";
		html += "</div>";
		$("#boItemNameSearch_div").html(html);
		$.simpleAlert("正在加载数据", "loading");
		processScopeMobileUi.getProcessDataForMobile(boItemName, config);
		//选择
		$("#" + boItemName + "SetProcessScopeValue").off("click").on("click", function (e) {
			$("#" + boItemName + "UserSuper").find("#" + boItemName + "ScopeDate").html("");
			tempContext = [];
			context = [];
			if (config.processType == "nodeProcess") {
				$(".taskDivItem input[taskselbox='" + boItemName + "']:checked").each(function () {
					if ($(this).is(":checked")) {
						var p = $(this);
						tempContext.push({
							value: p.attr("processdefid") + "|" + p.attr("id"),
							name: p.attr("processdefname") + "/" + p.attr("processTaskName"),
						});
					}
				});
			}
			else{
				if (config.processDefSetting.choiceType == "single") {
					$("." + boItemName + "processScopeMobileDiv input:radio:checked").each(function () {
						if ($(this).is(":checked")) {
							var p = $(this);
							tempContext.push({
								value: p.attr("id"),
								name: p.attr("processShowName")
							});
						}
					});
				}else {
					$("." + boItemName + "processScopeMobileDiv input:checkbox:checked").each(function () {
						if ($(this).is(":checked")) {
							var p = $(this);
							tempContext.push({
								value: p.attr("id"),
								name: p.attr("processShowName")
							});
						}
					});
				}
				
			}
			
			if(tempContext.length<=0){
				clearBackValue(boItemName, config);
				$.simpleAlert("没有选择数据","info",{
					callback:function(){
						processScopeMobileUi.close();
					}
				});
			}else {
				if (config.isAdvMode) {
					var data = getProcessDefValMobile(boItemName, config);
				}
				for (v in tempContext) {
					processScopeInit.addProcessScopeDate(tempContext[v].value, tempContext[v].name, true, boItemName,config);
				}
				
				//处理值
				var gridValue = [];
				for (var tagVal in tempContext) {
					if(tempContext.hasOwnProperty(tagVal)){
						if (config.processType == "nodeProcess") {
							gridValue.push(tempContext[tagVal].value);
						}
						else {
							gridValue.push(tempContext[tagVal].value);
						}
					}
					
				}
				var valStr = gridValue.join(",");
				$("#" + boItemName).val(valStr);//将值写到文本隐藏域中
				$("#" + boItemName + "ScopeBackData").val(valStr);
				processScopeMobileUi.close();
			}
			
			
		});
		$("#" + boItemName + "ClearProcessScopeValue").off("click").on("click", function () {
			$("." + boItemName + "processScopeMobileDiv input:checked").removeProp("checked");
			$("#" + boItemName + "UserSuper").children("div:first").html("");
			tempContext = [];
			context = [];
			clearBackValue(boItemName, config);
		});
		$("#" + boItemName + "chooseUserBack").off("click").on("click", function () {
			processScopeMobileUi.close();
		});
		return;
	},
	openMobileDialog: function () {
		processScopeMobileUi.scrollTop = getBodyScrollTop();
		$("#frmMain").hide();
		$("#boItemNameSearch_div").show();
	},
	close: function (isSelf) {
		$("#boItemNameSearch_div").hide();
		$("#boItemNameSearch_div").html("");
		$("#frmMain").show();
		setTimeout(function () {
			setBodyScrollTop(processScopeMobileUi.scrollTop);
			processScopeMobileUi.scrollTop = 0;
		}, 30);
	},
	checkEvent: function (obj, type) {
		var choiceType = $(obj).attr("choiceType");
		var appId = $(obj).attr("appId");
		if ($(obj).attr("processType") == "nodeProcess") {//选择节点
			var taskTitle = $(obj).attr('name');
			if (type == 0) {
				$(".contentItem").find("input[ckeckAllTag='" + taskTitle + "']").each(function () {
					if ($(this).prop("checked")) {
						$(this).removeProp("checked");
					} else {
						$(this).prop("checked", true);
					}
				})
			} else {
				$(".contentItem").find("input[ckeckAllTag='" + taskTitle + "']").each(function () {
					$(this).prop("checked", true);
				})
			}
			//$("input:name")
		}else {
			if (choiceType == "single") {
				var checkboxs = $(".mui-input-row[appid = '" + appId + "']").find("input[type='radio']");
			} else {
				var checkboxs = $(".mui-input-row[appid = '" + appId + "']").find("input[type='checkbox']");
			}
			if (type == 0) {
				//反选
				checkboxs.each(function (e) {
					if ($(this).prop("checked")) {
						$(this).removeProp("checked");
					} else {
						$(this).prop("checked", true);
					}
				});
			} else {
				//全选
				checkboxs.prop("checked", true);
			}
		}
		
	},
	getProcessDataForMobile:function(boItemName, config){
		config.appId = $("#appId").val();
		if (processRangMobileData != "") {
			processScopeMobileUi.initProcessScopeDataMobile("", boItemName, config);
		} else {
			awsui.ajax.request({
				url: './jd',
				method: 'POST',
				//async:false,
				data: {
					sid: $("#sid").val(),
					cmd: "CLIENT_UI_PROCESS_DEF_SCOPE_INIT_DATE",
					config: awsui.encode(config)
				},
				success: function (r) {
					processRangMobileData=r.data.list;
					processScopeMobileUi.initProcessScopeDataMobile("", boItemName, config);
				}
			});
		}
		
	},
	taskItemClick:function(obj){
		var taskId = $(obj).attr("id");
		if($(obj).attr("showtag") == 'false'){
			var forwardIcon = "<span id=\"address-history-forword\" class='imgTaskDiv awsui-iconfont' style=\"color: #E8E8E8\">&#xe717;</span>";
			$("#taskDivItems" + taskId).hide();
			$(obj).attr('showtag', 'true');
			$(obj).children('.imgTaskDiv').replaceWith(forwardIcon);
		}
		else {
			var downIcon = "<span id=\"address-history-forword\" class='imgTaskDiv awsui-iconfont' style=\"color: #E8E8E8\">&#xe716;</span>";
			$("#taskDivItems" + taskId).show();
			$(obj).attr('showtag', 'false');
			$(obj).children('.imgTaskDiv').replaceWith(downIcon);
		}
	},
	initProcessScopeDataMobile:function(appNameStr, boItemName, config){
		processScopeInit.rebackScopeDate(boItemName, config);
		var processType = config.processType;
		if (processRangMobileData != null&&processRangMobileData!="") {
			var list = processRangMobileData;
			var oldAppId = null;
			var backDataTemp = [];
			var taskBackDataTemp = [];
			var selectType = "mui-checkbox";
			var checkClass = "checkbox";
			var checkLabel = "awsui-checkbox-label";
			if (config) {
				if (config.processDefSetting.choiceType == "single") {
					selectType = "mui-radio";
					checkClass = "radio";
					checkLabel = "awsui-radio-label";
				}
			}
			if ($("#" + boItemName).val() != null && $("#" + boItemName).val() != "") {
				var backData = $("#" + boItemName).val().split(",");
				for (var i = 0; i < backData.length; i++) {
					if (config.processType == "nodeProcess") {//选择流程
						var nodeValue = backData[i].split("|")[0];
						backDataTemp.push({
							value: nodeValue
						});
						taskBackDataTemp.push({
							value: backData[i].split("|")[1]
						});
					} else {
						backDataTemp.push({
							value: backData[i]
						});
					}
				}
			}
			var choiceType = config.processDefSetting.choiceType;
			for (var i = 0; i < list.length; i++) {
				var processDef = list[i];
				var processGroupName = processDef.processGroupName;
				var appIcon = processDef.appIcon;
				var appIconFontCode = processDef.appIconFontCode;
				var appIconFontColor = processDef.appIconFontColor;
				var appName = processDef.appName;
				var appId = processDef.appId;
				var processDefId = processDef.processDefId;
				var processDefName = processDef.name;
				var processDefShowName = processDef.name;
				var categoryName = processDef.categoryName;
				var processDefGetVal = "APPID=" + appId + '  ';
				processDefGetVal += "APPNAME=" + appName + '  ';
				processDefGetVal += "CATEGORYNAME=" + categoryName + '  ';
				processDefGetVal += "PROCESSGROUPID=" + processGroupId + '  ';
				processDefGetVal += "PROCESSID=" + processDefId + '  ';
				processDefGetVal += "PROCESSNAME=" + processDefShowName + '  ';
				processDefGetVal += "PROCESSGROUPNAME=" + processGroupName + '  ';
				
				if (oldAppId != appId) {
					$("#" + boItemName + "open-mobile-ui-div").append("<div class='mui-input-row mui-open-ui' name='" + boItemName + appId + "'></div>");
					var iconHtml = "<img src='" + appIcon + "'/>";
					if (appIconFontCode) {
						iconHtml = "<div style='background:" + appIconFontColor + ";width: 28px;height: 28px;border-radius: 50%;text-align: center;margin-right: 8px;display: inline-block;vertical-align: middle;'><i class='awsui-iconfont' style='font-size: 16px;line-height: 28px;color: #ffffff;vertical-align: 11px;'>" + appIconFontCode + "</i></div>";
					}
					$(".mui-input-row[name='" + boItemName + appId + "']").append("<legend class='processAppName' id='" + appId + "'>" +
						iconHtml + appName + "<span class='mobileCheckTool rcheck' name='" + boItemName + appId + "' processType='" + processType + "' onclick='processScopeMobileUi.checkEvent(this,0)' choiceType='" + choiceType + "' appId='" + appId + "'>反选</span>" +
						"<span class='mobileCheckTool checkA' name='" + boItemName + appId + "' processType='" + processType + "' onclick='processScopeMobileUi.checkEvent(this,1)' choiceType='" + choiceType + "' appId='" + appId + "'>全选</span></legend>");
					oldAppId = appId;
				}
				var checked = "";
				for (key in backDataTemp) {
					if (backDataTemp[key].value == processDefId) {
						checked = "checked='checked'";
						break;
					}
				}
				//选择节点
				if (config.processType == "nodeProcess") {
					var taskDivItem="";
					var taskList = processDef.taskList;
					for (var j = 0; j < taskList.length; j++) {
						var taskChecked = "";
						var taskDefId = taskList[j].taskDefId;
						var taskDefName = taskList[j].taskDefName;
						for (var key = 0; key < taskBackDataTemp.length; key++) {
							if (taskBackDataTemp[key].value == taskDefId) {
								taskChecked = "checked='checked'";
								break;
							}
						}
						taskDivItem = taskDivItem + "<div class='taskDivItem'>" +
							"<label class='" + checkLabel + "' for='" + taskDefId + "'>" + taskDefName + "</label>" +
							"<input taskselbox='" + boItemName + "'  " + processDefGetVal + " class='" + checkClass + " taskDef' " + taskChecked + " processdefname='" + processDefName + "' processdefid='" + processDefId + "' id='" + taskDefId + "'  value='" + taskDefId + "' processTaskName='" + taskDefName + "' name='processGroupRadio' type='" + checkClass + "' ckeckAllTag='" + boItemName + appId + "' style=\"right: 4px\" />" +
							"</div>";
					}
					var taskDiv = "<div id='taskDiv" + processDefId + "' >" +
						"<div onclick='processScopeMobileUi.taskItemClick(this)' class='taskDiv'  id='" + processDefId + "' showtag='false' class=\"mui-address-history-div  mui-address-dept-div mui-deparment-list-ellipsis\" ><span class='fullDeptName'>" + processGroupName + "/" + processDefName + "</span> <span id=\"address-history-forword\" class='imgTaskDiv awsui-iconfont' style=\"color: #E8E8E8\">&#xe716;</span></div>" +
						"<div id='taskDivItems" + processDefId + "' style='height: auto' class='mui-input-row mui-open-ui mui-radio " + boItemName + "processScopeMobileDiv " + selectType + " ' name='" + processDefId + "'>" + taskDivItem + "</div>" +
						"</div>";
					var rootMobileHtml = $("#" + boItemName + "open-mobile-ui-div").html();
					rootMobileHtml = rootMobileHtml + taskDiv;
					$("#" + boItemName + "open-mobile-ui-div").html(rootMobileHtml);
				}
				else {//选择流程
					var processScopeMobileDiv = "<div class='mui-input-row mui-open-ui "+selectType+" " + boItemName + "processScopeMobileDiv'  appid = '" + appId + "'>" +
						"<label >" + processGroupName + "/" + processDefName + "</label>" +
						"<input style='top:10px;' class='processDef' " + checked + " " + processDefGetVal + " id='" + processDefId + "' processShowName='" + processDef.name + "'  name='processGroupRadio'  value='" + processDefId + "' type='"+checkClass+"' />" +
						"</div>";
					var rootMobileHtml = $("#" + boItemName + "open-mobile-ui-div").html();
					rootMobileHtml = rootMobileHtml + processScopeMobileDiv;
					$("#" + boItemName + "open-mobile-ui-div").html(rootMobileHtml);
				}
			}
			//$(".taskDef").check();
			if (config.processDefSetting.choiceType == "single") {
				$(".mobileCheckTool").hide();
			}
			$.simpleAlert("close");
		} else {
			$("#" + boItemName + "Content").css("height", $("#" + boItemName + "Content").parent().height() - 100);
			$("#" + boItemName + "ScopeDataList").css("height", $("#" + boItemName + "Content").parent().height() - 140);
			var noDataHtml = '<div id="' + boItemName + 'nocontent" class="content" style="padding-top:30px;width: 100%;text-align: center">';
			noDataHtml += '<span class="icon" message-type="no_content" style="width: 100%"><img style="width: 100px;height: 100px;"  src="../commons/js/jquery/themes/default/ui/images/messagePage/no_content.png"></span>';
			noDataHtml += '<span class="title" style="display: inline-block;width: 100%">暂无数据</span>';
			noDataHtml += '</div>';
			$(".contentItem").append(noDataHtml);
			$.simpleAlert("close");
		}
	},
	
	initMobileBtn: function (boItemName, config) {
		$("#" + boItemName + "AddScopeButton").on("click", function () {
			processScopeMobileUi.openMobileProcessUi(boItemName,config);
		});
	}
};
var processRangData ="";

var processScopeInit = {
	
	initProcessScope: function (boItemName, config) {
		if (config) {
			var processDefSettingV = config.processDefSetting;
			if (processDefSettingV == undefined) {//兼容旧数据 未配置默认多选
				processDefSettingV = {
					choiceType: "multiple",
					delimiter: " ",
				};
			}
		}
		if ($("#isMobile").val() == "true" || $("#isMobile").val() == true) {
			if ($("#" + boItemName).val() != null && $("#" + boItemName).val() != "") {
				var content = $("#" + boItemName + "UserSuper").find("#" + boItemName + "ScopeDate");
				if(content.children.length>0){
					content.find(".close").on("click", function () {
						processScopeInit.removeItemMobile(boItemName,config,$(this));
					});
				}
			}
			processScopeMobileUi.initMobileBtn(boItemName, config);
		}
		else {
			var initScope = "<div id='" + boItemName + "ProcessScopeDlg' title='流程范围' style='display:none;width:90%;height:70%;'> " +
				"<div id='" + boItemName + "Content' class='dlg-content awsui-ux'>" +
				"<div class='awsui-toolbar'>" +
				"<div style='width:250px; float:right;'>" +
				"<input type='text' style='width:200px; border: 1px solid #ccc;' id='" + boItemName + "BtnScopeLiveSearch' search-name='" + boItemName + "' class='txt' placeholder='搜索查询APP名称、流程名称及节点名称'>" +
				"</div>" +
				"</div>" +
				"<div id='" + boItemName + "ScopeDataList' style='overflow: auto;'>" +
				"<table class='awsui-ux' id='" + boItemName + "ProcessRange'>" +
				"<tbody id='" + boItemName + "InitScopeDate'>" +
				"</tbody>" +
				"</table>" +
				"</div>" +
				"</div>" +
				"</div>" +
				"<input type='hidden' name='" + boItemName + "ScopeBackData' id='" + boItemName + "ScopeBackData' value=''>";
			$("#" + boItemName + "UserSuper").append(initScope);
			processScopeInit.initPcBtn(boItemName, config);
		}
	},
	initPcBtn: function (boItemName, config) {
		var contH = window.innerHeight - 486;
		$("#" + boItemName + "UserSuper").css('max-height', contH + 'px');
		$("#" + boItemName + "BtnScopeLiveSearch").buttonedit({
			onLiveSearch: function (e) {
				$.simpleAlert("正在加载数据", "loading");
				processScopeInit.initProcessScopeData($("#" + boItemName + "BtnScopeLiveSearch").val(), boItemName, config);
			}
		});
		var content = $("#" + boItemName + "UserSuper").find("#" + boItemName + "ScopeDate");
		if(content.children.length>0){
			content.find(".close").on("click", function () {
				processScopeInit.removeItem(boItemName,config,$(this));
			});
		}
		
		//获取数据
		$("#" + boItemName + "AddScopeButton").on("click", function () {
			//boItemName = $(this).val();
			//根据配置文件获取数据
			processScopeInit.openScopeDialog(true, boItemName, config);
			//$.simpleAlert("正在加载数据", "loading");
			processScopeInit.getProcessScopeData(boItemName, config);
			
		});
	},
	
	getProcessScopeData: function (boItemName,config) {
		config.appId = $("#appId").val();
		awsui.ajax.request({
			url: './jd',
			method: 'POST',
			data: {
				sid: $("#sid").val(),
				cmd: "CLIENT_UI_PROCESS_DEF_SCOPE_INIT_DATE",
				config: awsui.encode(config)
			},
			success: function (r) {
				processRangData = r.data.list;
				processScopeInit.initProcessScopeData("", boItemName, config);
			}
		});
	},
	initProcessScopeData: function (appNameStr, boItemName, config) {
		//根据配置文件获取数据
		
		$("#" + boItemName + "ProcessRange").find('#' + boItemName + 'InitScopeDate').html("");
		processScopeInit.rebackScopeDate(boItemName, config);
		var list = processRangData;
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
			var appIconFontCode = processDef.appIconFontCode;
			var appIconFontColor = processDef.appIconFontColor;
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
					if($(".app[name='" + boItemName + appId + "']").find("td[name='" + boItemName+appId + "']").length == 0){
						$(".app[name='" + boItemName + appId + "']").append("<td name='" + boItemName + appId + "' style='width: 100%;'></td>");
					}
					if($("td[name='" + boItemName + appId + "']").find("legend[id='" +boItemName+ appId + "']").length == 0) {
						var iconHtml = "<img src='" + appIcon + "'/>";
						if (appIconFontCode) {
							iconHtml = "<div style='background:" + appIconFontColor + ";width: 28px;height: 28px;border-radius: 50%;text-align: center;margin-right: 8px;display: inline-block;'><i class='awsui-iconfont' style='font-size: 16px;line-height: 28px;color: #ffffff;'>" + appIconFontCode + "</i></div>";
						}
						$("td[name='" + boItemName + appId + "']").append("<legend class='processAppName' id='" + boItemName + appId + "'>" +
							iconHtml + appName + "<span style='display: block' class='checkTool rcheck' processType='" + processType + "' onclick='checkEvent(this,0)'>反选</span>" +
							"<span class='checkTool checkA'  processType='" + processType + "' onclick='checkEvent(this,1)'>全选</span></legend>");
					}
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
	},
	//将默认值遍历到范围框中
	rebackScopeDate: function (boItemName, config) {
		var content = $("#" + boItemName + "UserSuper").find("#" + boItemName + "ScopeDate");
		var defaultRangeVal = [];
		if ($("#" + boItemName).val() != "") {
			defaultRangeVal = $("#" + boItemName).val().split(",");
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
						processScopeInit.removeItem(boItemName,config,$(this));
					});
				}
			}
		}
	},
	
	openScopeDialog: function (isGetData, boItemName, config) {
		$.simpleAlert("正在加载数据", "loading");
		$("#" + boItemName + "BtnScopeLiveSearch").val("");
		$("#" + boItemName + "ProcessScopeDlg").dialog({
			model:true,
			buttons: [{
				text: '确定',
				cls: "blue",
				handler: function () {
					$("#" + boItemName + "UserSuper").find("#" + boItemName + "ScopeDate").html("");
					tempContext = [];
					
					if (config.processType == "nodeProcess") {
						$("#"+boItemName+"ProcessScopeDlg input[taskselbox='" + boItemName + "']:checked").each(function () {
							if ($(this).is(":checked")) {
								var p = $(this);
								tempContext.push({
									value: p.attr("processdefid") + "|" + p.attr("id"),
									name: p.attr("processdefname") + "/" + p.attr("processTaskName"),
								});
							}
						});
					}
					 else{
						$("#"+boItemName+"ProcessScopeDlg input[scopebox='" + boItemName + "']:checked").each(function () {
							if ($(this).is(":checked")) {
								var p = $(this);
								tempContext.push({
									value: p.attr("id"),
									name: p.attr("processShowName")
								});
							}
						});
					}
					//关闭对话框
					//$("#" + boItemName + "ProcessScopeDlg").dialog("close");
					if(tempContext.length<=0){
						clearBackValue(boItemName, config);
						$.simpleAlert("没有选择数据","info",{
							callback:function(){
								console.log('I was closed.');
								$("#" + boItemName + "ProcessScopeDlg").dialog("close");
							}
						});
					}
					else {
						if (config.isAdvMode) {
							var data = getProcessDefVal(boItemName, config);
						}
						for (var v in tempContext) {
							if(tempContext.hasOwnProperty(v)){//判断是否为原型上的属性来排除在原型上扩展的方法
								processScopeInit.addProcessScopeDate(tempContext[v].value, tempContext[v].name, true, boItemName, config);
							}
							
						}
						//处理值
						var gridValue = [];
						for (var tagVal in tempContext) {
							if(tempContext.hasOwnProperty(tagVal)){
								if (config.processType == "nodeProcess") {
									gridValue.push(tempContext[tagVal].value);
								}
								else {
									gridValue.push(tempContext[tagVal].value);
								}
							}
							
						}
						var valStr = gridValue.join(",");
						$("#" + boItemName).val(valStr);
						$("#" + boItemName + "ScopeBackData").val(valStr);
						$("#" + boItemName + "ProcessScopeDlg").dialog("close");
					}
					
				}
			}]
		});
		$("#" + boItemName + "Content").css("height", $("#" + boItemName + "Content").parent().height() - 100);
		$("#" + boItemName + "ScopeDataList").css("height", $("#" + boItemName + "Content").parent().height() - 140);
		var noDataHtml = '<div id="' + boItemName + 'nocontent" class="content" style="display:none;padding-top:30px;width: 100%;text-align: center">';
		noDataHtml += '<span class="icon" message-type="no_content" style="width: 100%"><img style="width: 100px;height: 100px;"  src="../commons/js/jquery/themes/default/ui/images/messagePage/no_content.png"></span>';
		noDataHtml += '<span class="title" style="display: inline-block;width: 100%">暂无数据</span>';
		noDataHtml += '</div>';
		$("#" + boItemName + "ScopeDataList").append(noDataHtml);
	},
	//将选择的流程展现流程范围框中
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
	removeItem:function(boItemName,config,obj){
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
		} else {
			$("#" + boItemName).val(removeData);
			$("#" + boItemName + "ScopeBackData").val(removeData);
		}
		if (config.isAdvMode) {
			/*var sourceFields = config.sourceField.split(",");
			var scopeTargetFields = config.scopeTargetField.split(",");
			var value = {};
			for (var i = 0; i < scopeTargetFields.length; i++) {
				var sf = sourceFields[i];
				var tf = scopeTargetFields[i];
				var arr = [];
				$("input[scopebox='" + boItemName + "']").each(function (i, item) {
					if ($(this).is(":checked")) {
						if ($(item).attr(sf.toLocaleLowerCase())) {
							arr.push($(item).attr(sf));
						}
					}
				});
				value[tf] = arr.join(config.processDefSetting.delimiter);
			}
			for (var key in value) {
				if(value.hasOwnProperty(key)){
					$("#" + key).val("");
					$("#" + key).attr("readonly", "readonly");
				}
				
			}*/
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
	},
	//移动端
	removeItemMobile:function(boItemName,config,obj){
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
			//getProcessDefValMobile(boItemName, config);
		}
		if (config.processType == "nodeProcess") {//选择流程
			$("#" + val.split("|")[1]).check("uncheck");
		}
		else {
			$("#" + val).check("uncheck");
		}
		obj.parent().remove();
	}
	
}

function checkEvent(obj, type) {
	if ($(obj).attr("processType") == "nodeProcess") {//选择节点
		var checkboxs = $(obj).parent().parent().find(".taskDiv:visible .awsui-checkbox");
		if (type == 0) {
			//反选
			checkboxs.each(function (e) {
				if ($(this).prop("checked")) {
					$(this).check("option", "checked", false);
				} else {
					$(this).check("option", "checked", true);
				}
			});
		} else {
			//全选
			checkboxs.check("option", "checked", true);
		}
	} else {
		var checkboxs = $(obj).parent().parent().find(".processDiv:visible .awsui-checkbox");
		if (type == 0) {
			//反选
			checkboxs.each(function (e) {
				if ($(this).prop("checked")) {
					$(this).check("option", "checked", false);
				} else {
					$(this).check("option", "checked", true);
				}
			});
		} else {
			//全选
			checkboxs.check("option", "checked", true);
		}
	}
}
//当没有选择数据时，将回填的值清空
function clearBackValue(boItemName, config) {
	var scopeTargetFields = "";
	var sourceFields = "";
	if (config.isAdvMode) {
		scopeTargetFields = config.scopeTargetField.split(",");
		for (var i = 0; i < scopeTargetFields.length; i++) {
			$("#" + scopeTargetFields[i]).val("");
		}
	}
	$("#" + boItemName).val("");
	$("#" + boItemName + "ScopeBackData").val("");
}

function getProcessDefVal(boItemName, config) {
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

function getProcessDefValMobile(boItemName, config) {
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
				$(".taskDivItem input[taskselbox='" + boItemName + "']:checked").each(function (i, item) {
					if ($(item).attr(sf.toLocaleLowerCase())) {
						arr.push($(item).attr(sf));
					} else {
						showValueTemp.push($(item).attr("processShowName"));
					}
				});
			}
			else{
				$("." + boItemName + "processScopeMobileDiv input:checked").each(function (i, item) {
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
document.write("<style>.fullDeptName{ max-width:90%;white-space: nowrap;text-overflow: ellipsis;overflow: hidden;} " +
	".taskDivTitle{position: relative; line-height: 30px; height: 30px;vertical-align: middle;margin-bottom: 5px;}" +
	".imgTaskDiv{position: relative; right: -40px;float: right;width: 16px;height: 16px;}" +
	".taskDivItem{height: 30px;line-height: 30px;vertical-align: middle;padding-bottom: 5px;position: relative;}" +
	"</style>");