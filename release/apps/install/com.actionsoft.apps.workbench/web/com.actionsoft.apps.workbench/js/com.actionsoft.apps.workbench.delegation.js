//搜索条件-来自
var owner = "";
// 搜索条件-标题
var title = "";
// 搜索条件-开始时间
var begin = "";
// 搜索条件-结束时间
var end = "";
var limit = parent.limit;
// 分页-总页数
var pageNumGlobal = 0;
// 总行数
var sumData = "";
// 分页-当前页码
var pageNO = 1;
//确定后选择的流程
var context = [];
//范围流程临时存放
var tempContext = [];
$(document).ready(function () {
	try {
		if (!delegationIfShowProcessNode) {
			$("#radio4").hide();
		}
	} catch (e) {
	}
	var isMobile = $("#isMobile").val();
	/*-------------移动端代码-------------*/
	if (isMobile == "true" || isMobile == true) {
		$("#addButton").off("click").on("click", function () {
			mobileProcessUi.openMobileProcessUi("SCOPE");
		});
		WorkbenchDataEvent.initScopeShow();
	} else {
		$("#addBtn-process").off("click").on("click", function () {
			WorkbenchDataEvent.openDelegationRange(true);
		});
		try {
			if (delegationList != null) {
				WorkbenchDataEvent.util.datepickerSetting();
				// 初始化组件
				awsui.parse();
				$(".purview").hide();
				// 显示第一页的数据
				WorkbenchDataEvent.showTableData(delegationList);
				$(window).resize(function () {
					WorkbenchUISetting.setScrollPage();
					WorkbenchUISetting.setTableHeight();
				});
				WorkbenchUISetting.setScrollPage();
				WorkbenchUISetting.setTableHeight();
				// 分页
				Pagination.loadPagination(parent.currentpage);
				pageNO = parent.currentpage + 1;
				parent.currentpage = 0;
				// WorkbenchDataEvent.initDelegationRangeData();
			}
		} catch (e) {
		}
		WorkbenchDataEvent.changeRangeRadio();
		WorkbenchDataEvent.initScopeShow();
		$("#buttoneditLiveSearch").buttonedit({
			onLiveSearch: function (e) {
				WorkbenchDataEvent.initDelegationRangeData($("#buttoneditLiveSearch").val());
				WorkbenchDataEvent.supplementDelegationRangeData();
			}
		});
		//页面自适应  流程 框
		var contH = window.innerHeight - 486;
		$('#usersuper').css('max-height', contH + 'px');
		$(window).resize(function () {
			$('#delegationModifyPage').css('height', (window.innerHeight - 30) + 'px');
		});
	}
});
var firstOpenTypePart = false;//初始化流程数据类型
var WorkbenchDataEvent = {
	getDelegationRangeData: function (type) {
		if (rangeDataList == null) {
			if (type == 'part') {
				firstOpenTypePart = true;
			}
			awsui.ajax.request({
				type: "POST",
				url: "./jd",
				dataType: "json",
				alert: false,
				data: {
					cmd: "com.actionsoft.apps.workbench_delegation_processlist",
					sid: $('#sid').val(),
					type: type
				},
				success: function (data) {
					rangeDataList = data;
					WorkbenchDataEvent.initDelegationRangeData();
					WorkbenchDataEvent.supplementDelegationRangeData();
				}
			});
		}
	},
	getDelegationTaskRangeData: function (type) {
		if (rangeTaskDataList == null) {
			awsui.ajax.request({
				type: "POST",
				url: "./jd",
				dataType: "json",
				async: true,
				alert: false,
				data: {
					cmd: "com.actionsoft.apps.workbench_delegation_processlist",
					sid: $('#sid').val(),
					type: "all"
				},
				success: function (data) {
					rangeTaskDataList = data;
					WorkbenchDataEvent.initDelegationTaskRangeData();
				}
			});
		}
	},
	initScopeShow: function () {
		//估计已经废弃
		if ($("input[name=SCOPETYPE]:checked").val() == 1 || $("#SCOPETYPE").val() == 1) {
			$("#processRangeTr").show();
			var valArray = awsui.decode($("#SCOPE").val());
			$("#usersuper").children("div:first").html("");
			for (v in valArray) {
				if ($("#readonly").val() == "true") {
					$("#addButton").hide();
					WorkbenchDataEvent.addDelegationRange(valArray[v].value, valArray[v].name);
				} else {
					WorkbenchDataEvent.addDelegationRange(valArray[v].value, valArray[v].name, true);
				}
			}
			if ($("#readonly").val() == "true") {
				$("#addBtn-process").hide();
			}
		} else if ($("input[name=SCOPETYPE]:checked").val() == 2 || $("#SCOPETYPE").val() == 2) {
			$("#processRangeTr").hide();
			$("#deptRangeTr").show();
		} else if ($("input[name=SCOPETYPE]:checked").val() == 3 || $("#SCOPETYPE").val() == 3) {
			$("#processRangeTr").show();
			var valArray = awsui.decode($("#SCOPE").val());
			$("#usersuper").children("div:first").html("");
			for (v in valArray) {
				if ($("#readonly").val() == "true") {
					$("#addButton").hide();
					WorkbenchDataEvent.addDelegationRange(valArray[v].value, valArray[v].name);
				} else {
					WorkbenchDataEvent.addDelegationRange(valArray[v].value, valArray[v].name, true);
				}
			}
			if ($("#readonly").val() == "true") {
				$("#addBtn-process").hide();
			}
		} else if ($("input[name=SCOPETYPE]:checked").val() == 4 || $("#SCOPETYPE").val() == 4) {
			$("#roleRangeTr").show();
			var valArray = awsui.decode($("#SCOPE").val());
			var delegaterole = "";
			var delegateroleId = "";
			for (v in valArray) {
				delegaterole += valArray[v].name + ",";
				delegateroleId += valArray[v].value + ",";
			}
			if (delegaterole.length > 0) {
				delegaterole = delegaterole.substring(0, delegaterole.length - 1);
			}
			if (delegateroleId.length > 0) {
				delegateroleId = delegateroleId.substring(0, delegateroleId.length - 1);
			}
			$("#delegaterole").val(delegaterole);
			$("#delegaterole").attr("title", delegaterole);
			$("#delegateroleId").val(delegateroleId);
			if ($("#readonly").val() != "true") {
				if (!$("#delegaterole").parent().hasClass("awsui-buttonedit-wrap")) {
					$("#delegaterole").buttonedit({
						onClick: WorkbenchDataEvent.openRoleWin,
						clearField: "delegateroleId",
						isClearData: true
					});
				}
			}
		} else {
			$("#processRangeTr").hide();
			$('#processRangeTr').css('visibility', 'hidden');
			$("#deptRangeTr").hide();
		}
	},
	//范围：全部、部分；点击事件触发流程框
	changeRangeRadio: function () {
		//非审批流程
		$("input[name='radio']").on("ifClicked", function () {
			if ($(this).val() == 'purview') {
				$("#deptRangeTr").hide();
				$("#roleRangeTr").hide();
				$("#processRangeTr").show();
				$('#processRangeTr').css('visibility', 'visible');
				//初始化数据
				WorkbenchDataEvent.getDelegationRangeData("part");
			} else if ($(this).val() == 'deptview') {
				$("#processRangeTr").hide();
				$('#processRangeTr').css('visibility', 'hidden');
				$("#roleRangeTr").hide();
				$("#deptRangeTr").show();
				if ($("#awsui-address-delegatedept").length > 0) {
					$("#awsui-address-delegatedept").after($("#delegatedept"));
					$("#awsui-address-delegatedept").remove();
					$("#delegatedept").show();
				}
				$("#delegatedept").address({
					separator: " ",
					inDialog: true,
					isAdvMode: true,
					filter: {
						placeholder: 代理来自该部门的申请人的待办任务,
						addressType: "dept",
						isLiveSearch: true,
						addressSetting: {
							delimiter: " ",
							choiceType: "multiple",
							leafType: "dept",
							isDisplayMap: false // 是否显示兼职
						},
						range: "all",
						isFullDeptPath: false,
						deptSourceField: "DEPTID",
						deptTargetField: "delegatedept"
					}
				});
			} else if ($(this).val() == 'taskview') {
				$("#deptRangeTr").hide();
				$("#roleRangeTr").hide();
				$("#processRangeTr").show();
				$('#processRangeTr').css('visibility', 'visible');
			} else if ($(this).val() == 'roleview') {
				$("#deptRangeTr").hide();
				$("#processRangeTr").hide();
				$('#processRangeTr').css('visibility', 'hidden');
				$("#roleRangeTr").show();
				if (!$("#delegaterole").parent().hasClass("awsui-buttonedit-wrap")) {
					if (!$("#delegaterole").parent().hasClass("awsui-buttonedit-wrap")) {
						$("#delegaterole").buttonedit({
							onClick: WorkbenchDataEvent.openRoleWin,
							clearField: "delegateroleId",
							isClearData: true
						});
					}
				}
			} else {
				$("#deptRangeTr").hide();
				$("#processRangeTr").hide();
				$('#processRangeTr').css('visibility', 'hidden');
				$("#roleRangeTr").hide();
			}
		});
		//流程审批界面
		$("input[name='SCOPETYPE']").on("ifClicked", function () {
			if ($(this).val() == '1') {
				$("#deptRangeTr").hide();
				$("#roleRangeTr").hide();
				$("#processRangeTr").show();
				$('#processRangeTr').css('visibility', 'visible');
				WorkbenchDataEvent.getDelegationRangeData("part");
			} else if ($(this).val() == '2') {
				$("#processRangeTr").hide();
				$('#processRangeTr').css('visibility', 'hidden');
				$("#roleRangeTr").hide();
				$("#deptRangeTr").show();
				AWSFormUI.setComponentAutoWidth($("#DELEGATEDEPT"));
			} else if ($(this).val() == '3') {
				$("#deptRangeTr").hide();
				$("#roleRangeTr").hide();
				$("#processRangeTr").show();
				$('#processRangeTr').css('visibility', 'visible');
			} else if ($(this).val() == '4') {
				$("#deptRangeTr").hide();
				$("#processRangeTr").hide();
				$('#processRangeTr').css('visibility', 'hidden');
				$("#roleRangeTr").show();
				if (!$("#delegaterole").parent().hasClass("awsui-buttonedit-wrap")) {
					$("#delegaterole").buttonedit({
						onClick: WorkbenchDataEvent.openRoleWin,
						clearField: "delegateroleId",
						isClearData: true
					});
				}
			} else {
				$("#deptRangeTr").hide();
				$("#processRangeTr").hide();
				$('#processRangeTr').css('visibility', 'hidden');
				$("#roleRangeTr").hide();
			}
		});
		$("#addButton").off("click").on("click", function () {
			WorkbenchDataEvent.openDelegationRange(true);
		});
		$("#addTaskButton").off("click").on("click", function () {
			WorkbenchDataEvent.openDelegationRange(true);
		});
		if ($("#processRange").find("tbody").length == 0) {
			$("#processRange").append("<tbody></tbody>");
		}
	},
	openRoleWin: function () {
		FrmDialog.open({
			title: "角色",
			width: 650,
			height: 350,
			url: "./w",
			id: "openRoleWin",
			data: {
				sid: $("#sid").val(),
				cmd: 'com.actionsoft.apps.workbench_roleselect',
				isMultiple: true,
				targetRoleId: "delegateroleId",
				targetRoleName: "delegaterole"
			},
			id: "openRoleWin",
			buttons: [{
				text: 确定,
				cls: "blue",
				handler: function () {
					var selectNode = $("#id-awsui-win-frm-2013-frmopenRoleWin")[0].contentWindow.roleTree.getCheckedNodes();
					if (selectNode != null && selectNode.length > 0) {
						$("#id-awsui-win-frm-2013-frmopenRoleWin")[0].contentWindow.setMultipleValues();
						var roleIds = $("#delegateroleId").val().split(",");
						var roleNames = $("#delegaterole").val().split(",");
						var scopeArr = [];
						for (var i = 0; i < roleIds.length; i++) {
							var scope = {};
							scope.name = roleNames[i];
							scope.value = roleIds[i];
							scopeArr.push(scope);
						}
						if ($("#SCOPE").length > 0) {
							$("#SCOPE").val(JSON.stringify(scopeArr));
						}
						FrmDialog.close();
					}
				}
			}, {
				text: 取消,
				handler: function () {
					FrmDialog.close();
				}
			}]
		});
	}
	,
	clearDelegationRangeData: function () {
		for (v in context) {
			if (context[v].value.indexOf("|") > -1) {
				$("#" + context[v].value.split("|")[1]).check("uncheck");
			} else {
				$("#" + context[v].value).check("uncheck");
			}
		}
		context = [];
		$("#processRangeTr").hide();
		$("#usersuper").children("div:first").html("");
		$("#addButton").show();
		$(".awsui-superinput").css("border", "1px solid #ccc");
		$(".awsui-superinput").css("min-height", "60px");
		$(".awsui-superinput").css("max-height", "215px");
		$(".awsui-superinput").css("overflow", "hidden auto");
		$("#rdo2").check("check");
		//$("#rdo2").check("uncheck");
	},
	//打开流程选择框
	openDelegationRange: function (isGetData) {
		$.simpleAlert("正在加载数据", "loading");
		$("#delegationRangeDlg").dialog({
			buttons: [{
				text: 确定,
				cls: "blue",
				handler: function () {
					$("#usersuper").children("div:first").html("");
					tempContext = [];
					context = [];
					if ($("#rdo1").prop("checked") || $("#SCOPETYPE_1").prop("checked")) {//选择流程
						$("input.processDef:checkbox:checked").each(function () {
							var p = $(this);
							tempContext.push({
								value: p.attr("id"),
								name: p.attr("name")
							});
						});
					} else if ($("#rdo4").prop("checked") || $("#SCOPETYPE_3").prop("checked")) {
						$("input.taskDef:checkbox:checked").each(function () {
							var p = $(this);
							tempContext.push({
								value: p.attr("processdefid") + "|" + p.attr("id"),
								name: p.attr("processdefname") + "/" + p.attr("name"),
							});
						});
					}
					for (v in tempContext) {
						WorkbenchDataEvent.addDelegationRange(tempContext[v].value, tempContext[v].name, true);
					}
					if ($("#SCOPE").length > 0) {
						$("#SCOPE").val(JSON.stringify(tempContext));
					}
					$("#delegationRangeDlg").dialog("close");
				}
			}]
		});
		if (firstOpenTypePart && rangeDataList != null && ($("#rdo4").prop("checked") || $("#SCOPETYPE_3").prop("checked"))) {
			rangeDataList = null;
			firstOpenTypePart = false;
		}
		if (isGetData && rangeDataList == null && ($("#rdo4").prop("checked") || $("#SCOPETYPE_3").prop("checked"))) {
			$.simpleAlert("正在加载数据", "loading");
			WorkbenchDataEvent.getDelegationRangeData("all");
		} else {
			$("#buttoneditLiveSearch").val("");
			WorkbenchDataEvent.initDelegationRangeData();
			WorkbenchDataEvent.supplementDelegationRangeData();
		}
		$("#content").css("height", $("#content").parent().height() - 100);
		$("#delegationDataList").css("height", $("#content").parent().height() - 130);
		var noDataHtml = '<div id="nocontent" class="content" style="display:none;padding-top:80px;width: 100%;text-align: center">';
		noDataHtml += '<span class="icon" message-type="no_content" style="width: 100%"><img style="width: 100px;height: 100px;"  src="../commons/js/jquery/themes/default/ui/images/messagePage/no_content.png"></span>';
		noDataHtml += '<span class="title" style="display: inline-block;width: 100%">暂无数据</span>';
		noDataHtml += '</div>';
		$("#delegationDataList").append(noDataHtml);
	},
	//处理选择流程还是节点
	supplementDelegationRangeData: function () {
		if ($("#rdo1").prop("checked") || $("#SCOPETYPE_1").prop("checked")) {//选择流程
			$(".processDef").parent().show();
			$(".taskListDiv").hide();
			$(".processDiv").css("float", "left");
		} else if ($("#rdo4").prop("checked") || $("#SCOPETYPE_3").prop("checked")) {//选择节点
			$(".processDiv").css("float", "");
			$(".processDef").parent().hide();
			$(".taskListDiv").show();
		}
	},
	//将默认值遍历到范围框中
	rebackDelegationVal: function () {
		var content = $("#usersuper").children("div:first");
		for (key in defaultRangeVal) {
			if (defaultRangeVal[key] != "{}" && typeof (defaultRangeVal[key]) == "object") {
				var name = defalutArrTemp[key].name;
				var value = defalutArrTemp[key].value;
				var defaulthtml = $("<span class='awsui-supertext-items'>" + defalutArrTemp[key].name + "<span class='forms-icon down close'></span></span>").appendTo(content);
				context.push({
					value: value,
					name: name
				});
				tempContext.push({
					value: value,
					name: name
				});
				defaulthtml.find(".close").on("click", function () {
					$(this).parent().fadeOut(function () {
						context.splice($.inArray({
							value: value,
							name: name
						}, context), 1);
						tempContext.splice($.inArray({
							value: value,
							name: name
						}, context), 1);
						$("#" + value).check("uncheck");
						$(this).remove();
					});
				});
			}
		}
	},
	//初始化流程数据，将获取的json以表格形式展现
	initDelegationRangeData: function (appNameStr) {
		$("#processRange").children('tbody').html("");
		WorkbenchDataEvent.rebackDelegationVal();
		if (window.rangeDataList) {
			var list = rangeDataList.data.list;
			var oldProcessGroupId = null;
			var oldAppId = null;
			var showNum = 0;
			$("#delegationDataList #nocontent").hide();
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
				var hasTaskDef = false;
				if ($("#rdo1").prop("checked") || $("#SCOPETYPE_1").prop("checked")) {//选择流程
				} else {
					var taskList = processDef.taskList;
					if (!taskList) {
						taskList = [];
					}
					for (var j = 0; j < taskList.length; j++) {
						var taskDefId = taskList[j].taskDefId;
						var taskDefName = taskList[j].taskDefName;
						if (taskDefName.indexOf(appNameStr) > -1) {
							hasTaskDef = true;
						}
					}
				}
				if (!appNameStr || appName.indexOf(appNameStr) > -1 || appId.indexOf(appNameStr) > -1 || processDefName.indexOf(appNameStr) > -1 || hasTaskDef) {
					showNum++;
					if (oldAppId != appId) {
						if ($("#processRange").children('tbody').find("tr[name='" + appId + "']").length == 0) {
							$("#processRange").children('tbody').append("<tr class='app' name='" + appId + "'></tr>");
						}
						if ($(".app[name='" + appId + "']").find("td[name='" + appId + "']").length == 0) {
							$(".app[name='" + appId + "']").append("<td name='" + appId + "'></td>");
						}
						if ($("td[name='" + appId + "']").find("legend[id='" + appId + "']").length == 0) {
							var iconHtml = "<img src='" + appIcon + "'/>";
							if (appIconFontCode) {
								iconHtml = "<div style='background:" + appIconFontColor + ";width: 28px;height: 28px;border-radius: 50%;text-align: center;margin-right: 8px;display: inline-block;'><i class='awsui-iconfont' style='font-size: 16px;line-height: 28px;color: #ffffff;'>" + appIconFontCode + "</i></div>";
							}
							$("td[name='" + appId + "']").append("<legend class='processAppName' id='" + appId + "'>" + iconHtml + appName + "<span class='checkTool rcheck' onclick='checkEvent(this,0)'>" + 反选 + "</span><span class='checkTool checkA' onclick='checkEvent(this,1)'>" + 全选 + "</span></legend>");
						}
						oldAppId = appId;
					}
					var checked = "";
					for (key in context) {
						if (key.value == processDefId) {
							checked = "checked='checked'";
							return;
						}
					}
					var processDiv = "<div class='processDiv' title='" + processGroupName + "/" + processDefName + "' name='" + processDefId + "'><input class='awsui-checkbox processDef' " + checked + " id='" + processDefId + "' name='" + processDef.name + "' value='" + processDefId + "' type='checkbox' /><label class='awsui-checkbox-label' for='" + processDefId + "'>" + processGroupName + "/" + processDefName + "</label></div>";
					$("td[name='" + appId + "']").append(processDiv);
					$(".processDiv[name='" + processDefId + "']").after("<div name='" + processDefId + "' class='clearfix taskListDiv'></div>");
					var taskList = processDef.taskList;
					for (var j = 0; j < taskList.length; j++) {
						var taskDefId = taskList[j].taskDefId;
						var taskDefName = taskList[j].taskDefName;
						var taskDiv = "<div class='taskDiv' title='' ><input class='awsui-checkbox taskDef' " + checked + " processdefname='" + processDefName + "' processdefid='" + processDefId + "' id='" + taskDefId + "'  value='" + taskDefId + "' name='" + taskDefName + "' type='checkbox' /><label class='awsui-checkbox-label' for='" + taskDefId + "'>" + taskDefName + "</label></div>";
						$(".taskListDiv[name='" + processDefId + "']").append(taskDiv);
					}
				}
			}
			if (showNum == 0) {
				$("#delegationDataList #nocontent").show();
			}
			$(".processDef").check();
			$(".taskDef").check();
			$.simpleAlert("close");
		}
	},
	//将选择的流程展现流程范围框中
	addDelegationRange: function (val, name, canClose) {
		if (name.indexOf(" v") > -1) {//兼容旧数据 带有版本号
			name = name.substring(0, name.lastIndexOf(' '));//截取流程名称，去掉版本类型和版本号SUNLH  当前只展示第一个版本流程，不展示版本号
		}
		var close = canClose ? "<span class='forms-icon down close'></span>" : "";
		var content = $("#usersuper").children("div:first");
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
		var html = $("<span class='awsui-supertext-items'>" + name + close + "</span>").appendTo(content);
		html.hide();
		html.fadeIn();
		html.find(".close").on("click", function () {
			$(this).parent().fadeOut(function () {
				context.splice($.inArray({
					value: val,
					name: name
				}, context), 1);
				if ($("#SCOPE").length > 0) {
					$("#SCOPE").val(JSON.stringify(context));
				}
				tempContext.splice($.inArray({
					value: val,
					name: name
				}, context), 1);
				$("#" + val).check("uncheck");
				$(this).remove();
			});
		});
	},
	// 显示查看页的数据 data是后台获取的分页数据
	showTableData: function (data) {
		$.simpleAlert(正在加载数据请稍候, "loading");
		// 清空表格数据c
		$("#tableData>tbody").html("");
		var length = data.length - 1;
		$("#noDataTip").remove();
		sumData = data[length].sumData;
		// 更新待办未读任务
		//WorkbenchUISetting.updateNoreadTaskCount(data[length].noReadTaskCount);
		// 更新待办未读任务
		//WorkbenchUISetting.updateNoreadNoticeCount(data[length].noReadNoticeCount);
		pageNumGlobal = Math.ceil(sumData / limit);
		if (length == 0) {
			$("#listDiv").append('<div id="noDataTip" class="apps-no-record">' + 暂无委托事项 + '</div>');
			$.simpleAlert("close");
			return;
		}
		WorkbenchDataEvent.getDelegationList(data, length);
		// 遍历数据至表格后重新设置表头
		WorkbenchUISetting.setScrollPage();
		if(window.isYijingWechat) {
			var querySelector = document.querySelectorAll('ww-open-data');
			try {
				if (self.frameElement && self.frameElement.tagName == "IFRAME") {
					top.window.WWOpenData.bindAll(querySelector);
				} else {
					window.WWOpenData.bindAll(querySelector);
				}
			} catch (e) {
				console.log("WWOpenData.bind不存在");
			}
		}
		$.simpleAlert("close");
	},
	// 遍历委托申请以表格形式展示
	getDelegationList: function (data, length) {
		var boxName = $("#boxName").val();
		for (var i = 0; i < length; i++) {
			var delegation = data[i];
			var state = WorkbenchDataEvent.util.getDelegationState(delegation.endTime);
			var delegateUser = WorkbenchDataEvent.util.getDelegateUserName(delegation.delegateUser).trim();
			var delegateUserTitle = delegateUser;
			if(window.isYijingWechat){
				delegateUser = "<ww-open-data type=\"userName\" style=\"display:inline-block;\" openid=\"" + delegateUser + "\"></ww-open-data>";
				delegateUserTitle = "";
			}
			var reason = delegation.delegateReason;
			var css = state == "失效" ? ' delegation-invalid' : "";
			var click = ' onclick="parent.WorkbenchContentEvent.contentEvent.changeDelegationPage(\'update\',\'' + delegation.id + '\');"';
			$('#tableData').append('<tr id="tr' + i + '" class="tdata' + css + '"></tr>');
			// 数据
			var beginTime = delegation.beginTime.split("|");
			var endTime = delegation.endTime.split("|");
			$('#tr' + i).append('<td class="task task-index" align="center"' + click + '>' + parseInt(i + 1) + '</td>');
			$('#tr' + i).append('<td class="task" align="center" ><input class="awsui-checkbox"  type="checkbox" value="' + delegation.id + '"></td>');
			$('#tr' + i).append('<td class="task" align="center" ' + click + '><span title="' + $('<span/>').text(delegateUserTitle).html() + '">' + delegateUser + '</span></td>');
			$('#tr' + i).append('<td class="task" ' + click + '><span class="navBox" title="' + $('<span/>').text(reason).html() + '">' + reason + '</span></td>');
			$('#tr' + i).append('<td class="task" align="center" ' + click + '><span title="' + beginTime[0] + '">' + beginTime[1] + '</span></td>');
			$('#tr' + i).append('<td class="task" align="center" ' + click + '><span title="' + endTime[0] + '">' + endTime[1] + '</span></td>');
			$('#tr' + i).append('<td class="task" align="center"' + click + '>' + WorkbenchDataEvent.util.getDelegationState(delegation.endTime) + '</td>');
		}
		$(".task .awsui-checkbox").check();
		WorkbenchDelegationEvent.checkAllDelegation();
		WorkbenchDelegationEvent.checkDelegation();
		// 分组事件绑定；
		loadGroupClick({
			callback: function () {
				WorkbenchUISetting.setScrollPage();
			}
		});
	},
	// 模糊搜索 --确定
	searchData: function (owner, dataTitle, begin, end, start, refreshFlag, callback) {
		awsui.ajax.request({
			type: "POST",
			url: "./jd",
			dataType: "json",
			data: {
				cmd: "com.actionsoft.apps.workbench_delegation_data",
				sid: $('#sid').val(),
				start: start
			},
			success: function (data) {
				if (data != '') {
					WorkbenchDataEvent.showTableData(data);
					if (refreshFlag) {
						$("#Pagination").html("");
						Pagination.loadPagination(0);
					}
				}
				callback;
			}
		});
	},
	util: {
		getDelegateUserName: function (delegateUser) {
			var delegateUsers = delegateUser.split(" ");
			var users = "";
			for (var i = 0; i < delegateUsers.length; i++) {
				var user = delegateUsers[i];
				user = user.replace(/(.*?)</g, "");
				user = user.replace(/>(.*?)/g, "");
				users += user + " ";
			}
			return users;
		},
		datepickerSetting: function () {
			var today = WorkbenchDataEvent.util.getCurrent("yyyy-MM-dd");
			$("#beginTime").val(today);
			$("#beginTime").attr("awsui-props", "{dateFmt:'yyyy-MM-dd',value:'" + today + "',minDate:'" + today + "'}");
			$("#endTime").attr("awsui-props", "{dateFmt:'yyyy-MM-dd',minDate:'" + today + "'}");
		},
		getDelegationState: function (endTime) {
			var currentTime = WorkbenchDataEvent.util.getCurrent("yyyy-MM-dd HH:mm:ss");
			var current = stringToDate(currentTime, "yyyy-MM-dd HH:mm:ss");
			endTime = endTime.split("|")[0];
			var end = stringToDate(endTime + " 23:59:59", "yyyy-MM-dd HH:mm:ss");
			if (end.getTime() < current.getTime()) {
				return "失效";
			}
			return "有效";
		},
		getCurrent: function (format) {
			var d = new Date(),
				str = '';
			// 获取当前年份
			str += d.getFullYear() + "-";
			// 获取当前月份（0——11）
			var month = d.getMonth() + 1 + "";
			str += month.length == 1 ? "0" + month + "-" : month + "-";
			var day = d.getDate();
			str += day.length == 1 ? "0" + day : day;
			if (format == "yyyy-MM-dd")
				return str;
			str += " " + d.getHours() + ":";
			str += d.getMinutes() + ":";
			str += d.getSeconds();
			if (format == "yyyy-MM-dd HH:mm:ss")
				return str;
		}
	}
};
var mobileProcessUi = {
	openMobileProcessUi: function (boItemName) {
		mobileProcessUi.openMobileDialog();
		fieldName = boItemName;
		var h = $("#aws-form-container").height();
		var divName = boItemName + "_div";
		var iframename = boItemName + "_ifm";
		var width = $(window).width();
		var height = $(window).height();
		var html = "<header class='mui-bar mui-bar-nav' id='userHeader'>";
		html += "<a class='mui-icon mui-icon-left-nav mui-pull-left'  id='chooseUserBack'>";
		html += "<font size='4'>返回</font>";
		html += "</a>";
		html += "<a id='clearProcessValue' style='right:86px;' class='mui-icon mui-pull-right' onclick=''>";
		html += "<font size='4'>清空</font>";
		html += "</a>";
		html += "<a id='setProcessValue' class='mui-icon mui-pull-right' onclick=''>";
		html += "<font size='4'>" + 确定 + "</font>";
		html += "</a>";
		html += "</header>";
		html += "<div style='width:100%;height:" + ($(window).height() - 50) + "px;padding:0 10px;margin-top:50px;overflow:auto;' id='open-mobile-ui-div'>";
		html += "</div>";
		$("#boItemNameSearch_div").html(html);
		awsui.ajax.request({
			type: "POST",
			url: "./jd",
			dataType: "json",
			async: false,
			data: {
				cmd: "com.actionsoft.apps.workbench_getprocessrange",
				sid: $('#sid').val()
			},
			success: function (data) {
				var list = data.data.rangeDataList;
				var oldProcessGroupId = null;
				var oldAppId = null;
				for (var i = 0; i < list.length; i++) {
					var processDef = list[i];
					var processGroupId = processDef.processGroupId;
					var processGroupName = processDef.processGroupName;
					var appIcon = processDef.appIcon;
					var appName = processDef.appName;
					var appId = processDef.appId;
					var processDefId = processDef.processDefId;
					var processDefName = processDef.name;
					if (oldAppId != appId) {
						$("#open-mobile-ui-div").append('<div class="mui-input-row  mui-open-ui" name="' + appId + '"></div>');
						$(".mui-input-row[name='" + appId + "']").append("<legend class='processAppName' id='" + appId + "'><img src='" + appIcon + "'/>" + appName + "<span class='checkTool rcheck' onclick='mobileProcessUi.checkEvent(\"" + appId + "\",0)'>反选</span><span class='checkTool checkA' onclick='mobileProcessUi.checkEvent(\"" + appId + "\",1)'>全选</span></legend>");
						oldAppId = appId;
					}
					var checked = "";
					for (key in context) {
						if (context[key].value == processDefId) {
							checked = "checked='checked'";
							break;
						}
					}
					var processDiv = "<div class='mui-input-row mui-open-ui  mui-checkbox processDiv' appid = '" + appId + "' ><label >" + processGroupName + "/" + processDefName + "</label><input style='top:10px;' class='processDef' " + checked + " id='" + processDefId + "' name='" + processDef.name + "' value='" + processDefId + "' type='checkbox' /></div>";
					$(".mui-input-row[name='" + appId + "']").after(processDiv);
				}
			}
		});
		$("#setProcessValue").off("click").on("click", function (e) {
			$("#usersuper").children("div:first").html("");
			tempContext = [];
			context = [];
			$(".processDiv input:checkbox:checked").each(function () {
				var p = $(this);
				tempContext.push({
					value: p.attr("id"),
					name: p.attr("name")
				});
			});
			for (v in tempContext) {
				WorkbenchDataEvent.addDelegationRange(tempContext[v].value, tempContext[v].name, true);
			}
			if ($("#SCOPE").length > 0) {
				$("#SCOPE").val(JSON.stringify(tempContext));
			}
			mobileProcessUi.close();
		});
		$("#clearProcessValue").off("click").on("click", function () {
			$(".processDiv input:checkbox:checked").removeProp("checked");
			$("#usersuper").children("div:first").html("");
			tempContext = [];
			context = [];
			$("#SCOPE").val("");
		});
		$("#chooseUserBack").off("click").on("click", function () {
			mobileProcessUi.close();
		});
		return;
	},
	openMobileDialog: function () {
		mobileProcessUi.scrollTop = $("body").scrollTop();
		$("#frmMain").hide();
		$("#boItemNameSearch_div").show();
	},
	close: function (isSelf) {
		$("#boItemNameSearch_div").hide();
		$("#boItemNameSearch_div").html("");
		$("#frmMain").show();
		$("body").scrollTop(mobileProcessUi.scrollTop);
		mobileChooseDivShow.scrollTop = 0;
	},
	checkEvent: function (appId, type) {
		var checkboxs = $(".mui-input-row[appid = '" + appId + "']").find("input[type='checkbox']");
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
};

function checkEvent(obj, type) {
	if ($("#rdo1").prop("checked") || $("#SCOPETYPE_1").prop("checked")) {//选择流程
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
	} else if ($("#rdo4").prop("checked") || $("#SCOPETYPE_3").prop("checked")) {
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
	}
}

