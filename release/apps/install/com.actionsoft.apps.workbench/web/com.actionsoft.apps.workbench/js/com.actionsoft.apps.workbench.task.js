var limit = parent.limit;
if(typeof(limit)=="undefined"){
	limit = parent.parent.limit;
}
var scrollTop = 0;
// 总行数
var sumData = "";
// 分页-当前页码
var pageNO = 1;
// 分页-总页数
var pageNumGlobal = 0;
var sid = $("#sid").val();
//-------------更多显示模式-------------------------------------
var moreStyle = false;
//----------------------------------------------------------------------
$(document).ready(function () {
	moreStyle = parent.showMoreStyle && $("#boxName").val() == "history";
	MoreStyle.decideMore(firstPageData.length - 1);
	// 加载扩展列信息
	WorkbenchDataEvent.util.getExpandTh(firstPageData[0][2]);
	// 显示第一页的数据
	WorkbenchDataEvent.showTableData(firstPageData);
	$(window).resize(function () {
		$("#dataList").css("width", $(window).width() - $("#navDiv").width());
		$("#dataForm").css("width", $(window).width() - $("#navDiv").width());
		WorkbenchUISetting.setScrollPage();
		WorkbenchUISetting.setTableHeight();
	});
	WorkbenchUISetting.setScrollPage();
	WorkbenchUISetting.setTableHeight();
	// 隐藏搜索框
	$(document).click(function (event) {
		// 隐藏div的方法
		$("#processSearchTable", parent.document).css("display", "none");
		$("#groupMenu", parent.document).css("display", "none");
	});
	// 分页
	var currentpage = typeof(parent.currentpage)=="undefined"?parent.parent.currentpage:parent.currentpage;
	Pagination.loadPagination(currentpage);
	pageNO = currentpage + 1;
	parent.currentpage = 0;
	if ($("#taskInstId").val() != "") {
		// 增加判断eai任务的表单打开页面
		if (parent.$("#eaiurl").val() != "") {
			WorkbenchTaskEvent.openTask.showEAITaskPage($("#taskInstId").val(), parent.$("#eaiurl").val());
			parent.$("#eaiurl").val("");
		} else {
			WorkbenchTaskEvent.openTask.showTaskPage($("#processInstId").val(), $("#taskInstId").val(), $("#openState").val(), $("#boxName").val(), "mainframe");
		}
		parent.$("#taskInstId").val("");
	}
	if (moreStyle) {
		$("#table-bottom").hide();
		MoreStyle.init();
		parent.$("#tagDelegateQueryMode").show();
		parent.$("#tagLoadMore").show();
		//parent.$("#tagLoadMore").on("click",function() {MoreStyle.load();});
	}
});
var WorkbenchDataEvent = {
	// 显示查看页的数据 data是后台获取的分页数据
	showTableData: function (data) {
		$.simpleAlert(正在加载数据请稍候, "loading");
		var length = data.length - 1;
		MoreStyle.decideMore(length);
		// 清空表格数据
		if (!moreStyle) {
			$("#tableData>tbody").html("");
		}
		$("#noDataTip").remove();
		sumData = data[length].sumData;
		pageNumGlobal = Math.ceil(sumData / limit);
		var boxName = $("#boxName").val();
		if (boxName == "unreadNotice" && length > 1) {
			$("#tagReadTimeAllNotification", parent.document).show();
		} else {
			$("#tagReadTimeAllNotification", parent.document).hide();
		}
		if (boxName == 'todo') {
			// 更新待办未读任务
			WorkbenchUISetting.updateNoreadTaskCount(data[length].noReadTaskCount, data[length].extendsMenuCounts);
			WorkbenchUISetting.updateNoreadNoticeCount(data[length].noReadNoticeCount);
			WorkbenchUISetting.updateExtendMenusCount(data[length].extendsMenuCounts);
		} else if (boxName == 'unreadNotice') {
			// 更新待办未读任务
			WorkbenchUISetting.updateNoreadNoticeCount(data[length].noReadNoticeCount);
		}
		// 更新工作台待办未读任务
		var sum = data[length].noReadTaskCount + data[length].noReadNoticeCount;
		// 优化待办任务数量
		var b1 = parent.$("#lTask").find(".bubble-todo").is(":visible") ? parent.$("#lTask").find(".bubble-todo").text() : 0;
		var b2 = parent.$("li[boxname='unreadNotice']").find(".bubble-unreadNotice").is(":visible") ? parent.$("li[boxname='unreadNotice']").find(".bubble-unreadNotice").text() : 0;
		var sum2 = 0;
		if (!isNaN(parseInt(b1))) {
			sum2 += parseInt(b1);
		}
		if (!isNaN(parseInt(b2))) {
			sum2 += parseInt(b2);
		}
		if (sum != sum2) {
			sum = sum2;
		}
		var obj = self.parent;
		try {
			updateNavBubbleNum(sum, obj);
		} catch (e) {
			var menuName = $(".nav-area-title", parent.parent.document).text();
			var tile = parent.$("div[appid='com.actionsoft.apps.workbench']");
			if (tile.length > 0) {
				if (0 < sum && sum < 99) {
					tile.find(".nav-area-tile").css("display", "block");
					tile.find(".nav-area-tile").html(sum);
				} else if (sum == undefined || sum == 0) {
					tile.find(".nav-area-tile").css("display", "none");
				} else if (sum > 99) {
					tile.find(".nav-area-tile").css("right", "3px");
					tile.find(".nav-area-tile").html('99<span class="nav-area-tile-add">+</span>');
				}
			}
		}

		if ('todo' == boxName ) {
			if (length == 0) {
				$("#listDiv").append('<div id="noDataTip" class="apps-no-record">' + 暂无要处理的任务 + '</div>');
				$.simpleAlert("close");
				return;
			}
			WorkbenchDataEvent.showDataByType.getMyTask(data, length);
		}else if('draft' == boxName){
			if (length == 0) {
				$("#listDiv").append('<div id="noDataTip" class="apps-no-record">' + 暂无要处理的任务 + '</div>');
				$.simpleAlert("close");
				return;
			}
			$("#draft_toolbar").show();


			WorkbenchDataEvent.showDataByType.getMyDraftTask(data, length);
		} else if ('history' == boxName) {
			// 更新过滤条数
			if (length == 0 && !moreStyle) {
				$("#listDiv").append('<div id="noDataTip" class="apps-no-record">' + 暂无已处理的任务 + '</div>');
				$.simpleAlert("close");
				return;
			}
			WorkbenchDataEvent.util.updateRepeativeTaskCount(data[length].repeativeTaskCount, data[length].repeativeTaskCountText);
			WorkbenchDataEvent.showDataByType.getHistoryTask(data, length);
			if (moreStyle && length < limit && $("#noDataMoreTip").length < 1) {
				$('#tableData').append('<tr><td colspan="' + thIndex.data.thIndex.length + '" id="noDataMoreTip" style= "text-align:center;font-style:italic;height:40px;" class="">已全部加载！</td></tr>');
			}
		} else if ('track' == boxName) {
			if (length == 0) {
				$("#listDiv").append('<div id="noDataTip" class="apps-no-record">' + 暂无已申请的流程 + '</div>');
				$.simpleAlert("close");
				return;
			}
			WorkbenchDataEvent.showDataByType.getSendTask(data, length);
		} else if ('unreadNotice' == boxName) {
			if (length == 0) {
				$("#listDiv").append('<div id="noDataTip" class="apps-no-record">' + 暂无要阅读的通知 + '</div>');
				$.simpleAlert("close");
				return;
			}
			WorkbenchDataEvent.showDataByType.getNnreadNoticeTask(data, length);
		} else if ('notice' == boxName) {
			if (length == 0) {
				$("#listDiv").append('<div id="noDataTip" class="apps-no-record">' + 暂无已阅读的通知 + '</div>');
				$.simpleAlert("close");
				return;
			}
			WorkbenchDataEvent.showDataByType.getNoticeTask(data, length);
		}
		// 遍历数据至表格后重新设置表头
		WorkbenchUISetting.setScrollPage();
		$.simpleAlert("close");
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
	},
	// 遍历json以表格展示数据
	showDataByType: {
		// 遍历待办任务以表格形式展示
		getMyTask: function (data, length) {
			var boxName = $("#boxName").val();
			var user = data[length].user;
			var eaiBehavior = "";
			var preType = "";
			for (var i = 0; i < length; i++) {
				var expandData = data[i][2].data;
				var taskData = data[i][1].data;
				var task = data[i][0];
				var oldTask = i == 0 ? "" : data[i - 1][0];
				var preTaskData = i == 0 ? "" : data[i - 1][1].data;
				var taskId = task.id;
				var ownerUid = task.owner.split("|")[0];
				var ownerName = task.owner.split("|")[1];
				// 未读任务样式“icon-read_no”,已读没有样式
				var Noread = task.readTime == '' ? ' task-read_no' : '';
				// 样式-任务实例状态
				var controlState = ' row-controlstate-' + task.controlState;
				// 委托任务:task-wt;一般任务无样式
				var taskType = user != task.target && task.claimType == 0 ? ' task-wt' : '';
				var title = task.title;
				title = title.replace(/"/g, '&quot');
				var taskOpenType = taskData.taskOpenType;
				// var wtTaskTitle = taskType != '' ? 'title="<b>' + $('<span/>').text(title).html() + '</b></br>此任务是由委托人[' + taskData.targetName + ']委托的任务"' : 'title="' + $('<span/>').text(title).html() + '"';
				var wtTaskTitle = taskType != '' ? 'title="此任务是由委托人[' + taskData.targetName + ']委托的任务"' : '';
				var stateSpan = '<span class="stateicon icon_taskstate_' + task.state + '" title="' + WorkbenchDataEvent.util.getTaskStateStr(task.state) + '"></span>';
				// 公共待认领任务
				stateSpan = task.claimType != 0 && task.target == "" ? '<span class="stateicon icon_taskstate_pool" title="' + WorkbenchDataEvent.util.getTaskStateStr("pool") + '"></span>' : stateSpan;
				var prioritySpan = '<span class="stateicon icon-priority' + task.priority + '" title="' + WorkbenchDataEvent.util.getTaskPriorityStr(task.priority) + '"></span>';
				var css = 'class="tdata' + controlState + Noread + taskType + '" ';
				var onclick = "WorkbenchTaskEvent.openTask.showTaskPage('" + task.processInstId + "','" + taskId + "','" + task.state + "','" + boxName + "','" + taskOpenType + "');return true;";
				var type = task.processGroupId;
				// 如果任务为EAI任务，添加EAI样式
				if (task.eAITask || task.EAITask) {
					eaiBehavior = WorkbenchDataEvent.getBehavior(task.id, data[i][1]);
					onclick = eaiBehavior.titleOnclick;
					css += eaiBehavior.trStyle;
					// 设置任务类型
					var eaiType = eaiBehavior.type;
					type = eaiType == "" ? task.ext1 : eaiType;
				}
				var isRemove = taskData.isDraftRemove && task.parentTaskInstId == '00000000-0000-0000-0000-000000000000' && task.state == 1;
				var isBatchComplete = taskData.isBatchComplete;
				var eai = "false"
				if (taskData.eai) {
					isBatchComplete = taskData.eai.batchExecTask == "true";
					isRemove = false;
					eai = taskData.eai.taskId;
				}
				var thIndexData = thIndex.data.thIndex;
				// 分组
				WorkbenchDataEvent.getGroupType(boxName, thIndexData.length, task, oldTask, css, "", type, preType, taskData, preTaskData);
				preType = type;
				// 遍历表格列索引，根据不同的列出不同的数据
				for (var n = 0; n < thIndexData.length; n++) {
					if (thIndexData[n] == "number") {
						$('#tr-' + taskId).append('<td class="task task-index" align="center"><a name="a-' + taskId + '" id="a-' + taskId + '" > &nbsp </a>' + parseInt(i + 1) + '</td>');
					} else if (thIndexData[n] == "check") {
						if (isRemove || isBatchComplete) {
							$('#tr-' + taskId).append('<td class="task" align="center" ><input class="awsui-checkbox" isremove="' + isRemove + '" eai="' + eai + '" isbatchcomplete="' + isBatchComplete + '" type="checkbox" value="' + task.id + '"></td>');
						} else {
							$('#tr-' + taskId).append('<td class="task" align="center" ></td>');
						}
					} else if (thIndexData[n] == "owner") {
						if(window.isYijingWechat) {
							$('#tr-' + taskId).append('<td class="task" align="center" onclick="' + onclick + '">' + "<ww-open-data type=\"userName\" openid=\"" + ownerName + "\"></ww-open-data>" + '</td>');
						} else {
							$('#tr-' + taskId).append('<td class="task" align="center" onclick="' + onclick + '"><span userid="' + ownerUid + '" class="awsui-user-profile owner">' + ownerName + '</span></td>');
						}
					} else if (thIndexData[n] == "title") {
						var taskTitle = task.title;
						if (task.eAITask || task.EAITask) {
							var eaiBehavior = WorkbenchDataEvent.getBehavior(task.id, data[i][1]);
							taskTitle = eaiBehavior.title == '' ? task.title : eaiBehavior.title;
							taskTitle = replaceWWOpenData(taskTitle);
							$('#tr-' + taskId).append('<td class="task' + taskType + '" ' + eaiBehavior.titleOnclick + '><span class="navBox" ' + wtTaskTitle + '>' + taskTitle + '</span></td>');
						} else {
							taskTitle = replaceWWOpenData(taskTitle);
							$('#tr-' + taskId).append('<td class="task' + taskType + '" onclick="' + onclick + '"><span class="navBox" ' + wtTaskTitle + '>sefsw' + taskTitle + '</span></td>');
						}
					} else if (thIndexData[n] == "icon|title") {
						var taskTitle = task.title;
						if (task.eAITask || task.EAITask) {
							var iconSpan = eaiBehavior.icon == "" ? stateSpan : eaiBehavior.icon;
							taskTitle = eaiBehavior.title == '' ? taskTitle : eaiBehavior.title;
							taskTitle = replaceWWOpenData(taskTitle);
							$('#tr-' + taskId).append('<td class="task' + taskType + '" onclick="' + onclick + '" >' + prioritySpan + iconSpan + '<span class="navBox" ' + wtTaskTitle + '>' + taskTitle + '</span></td>');
						} else {
							if (taskData.newTitle != "") {
								taskTitle = taskData.newTitle;
							}
							taskTitle = replaceWWOpenData(taskTitle);
							$('#tr-' + taskId).append('<td class="task' + taskType + '" onclick="' + onclick + '">' + prioritySpan + stateSpan + '<span class="navBox" ' + wtTaskTitle + '>' + taskTitle + '</span></td>');
						}
					} else if (thIndexData[n] == "type") {
						$('#tr-' + taskId).append('<td class="task" align="left" onclick="' + onclick + '"><span title="' + type + '">' + type + '</span></td>');
					} else if (thIndexData[n] == "date") {
						var beginTime = task.beginTime.split("|");
						$('#tr-' + taskId).append('<td class="task" align="center" onclick="' + onclick + '" ><span title="' + beginTime[0] + '">' + beginTime[1] + '</span></td>');
					} else if (thIndexData[n] == "deadline") {
						$('#tr-' + taskId).append('<td class="task" align="center" onclick="' + onclick + '">' + WorkbenchDataEvent.util.getDistanceDay(task.dueTime, task.delayTimes, taskData.currentTimeMillis) + '</td>');
					} else {
						var value = expandData ? expandData[thIndexData[n].toUpperCase()].value : "";
						$('#tr-' + taskId).append('<td class="task" align="center" onclick="' + onclick + '">' + value + '</td>');
					}
				}
				if (task.eAITask || task.EAITask) {
					$('#tr-' + taskId + ' td').css("background-color", eaiBehavior.background);
				}
			}
			$(".task>.awsui-checkbox").check();
			$(".taskGroup>.awsui-checkbox").check();
			WorkbenchTaskEvent.checkAllTask();
			WorkbenchTaskEvent.checkTask();
			// 分组事件绑定；
			TableGroup.callbackArray = {
				'tableData': "WorkbenchUISetting.setScrollPage()"
			};
			TableGroup.bindEvent();
		},
		getMyDraftTask:function(data, length){//草稿
			var boxName = $("#boxName").val();
			var user = data[length].user;
			var eaiBehavior = "";
			var preType = "";
			for (var i = 0; i < length; i++) {
				var expandData = data[i][2].data;
				var taskData = data[i][1].data;
				var task = data[i][0];
				var oldTask = i == 0 ? "" : data[i - 1][0];
				var preTaskData = i == 0 ? "" : data[i - 1][1].data;
				var taskId = task.id;
				var ownerUid = task.owner.split("|")[0];
				var ownerName = task.owner.split("|")[1];
				// 未读任务样式“icon-read_no”,已读没有样式
				var Noread = task.readTime == '' ? ' task-read_no' : '';
				// 样式-任务实例状态
				var controlState = ' row-controlstate-' + task.controlState;
				// 委托任务:task-wt;一般任务无样式
				var taskType = user != task.target && task.claimType == 0 ? ' task-wt' : '';
				var title = task.title;
				title = title.replace(/"/g, '&quot');
				title = replaceWWOpenData(title);
				var taskOpenType = taskData.taskOpenType;
				// var wtTaskTitle = taskType != '' ? 'title="<b>' + $('<span/>').text(title).html() + '</b></br>此任务是由委托人[' + taskData.targetName + ']委托的任务"' : 'title="' + $('<span/>').text(title).html() + '"';
				var wtTaskTitle = taskType != '' ? 'title="此任务是由委托人[' + taskData.targetName + ']委托的任务"' : '';
				var stateSpan = '<span class="stateicon icon_taskstate_' + task.state + '" title="' + WorkbenchDataEvent.util.getTaskStateStr(task.state) + '"></span>';
				// 公共待认领任务
				stateSpan = task.claimType != 0 && task.target == "" ? '<span class="stateicon icon_taskstate_pool" title="' + WorkbenchDataEvent.util.getTaskStateStr("pool") + '"></span>' : stateSpan;
				var prioritySpan = '<span class="stateicon icon-priority' + task.priority + '" title="' + WorkbenchDataEvent.util.getTaskPriorityStr(task.priority) + '"></span>';
				var css = 'class="tdata' + controlState + Noread + taskType + '" ';
				var onclick = "WorkbenchTaskEvent.openTask.showTaskPage('" + task.processInstId + "','" + taskId + "','" + task.state + "','" + boxName + "','" + taskOpenType + "');return true;";
				var type = task.processGroupId;
				// 如果任务为EAI任务，添加EAI样式
				if (task.eAITask || task.EAITask) {
					eaiBehavior = WorkbenchDataEvent.getBehavior(task.id, data[i][1]);
					onclick = eaiBehavior.titleOnclick;
					css += eaiBehavior.trStyle;
					// 设置任务类型
					var eaiType = eaiBehavior.type;
					type = eaiType == "" ? task.ext1 : eaiType;
				}
				var isRemove = taskData.isDraftRemove && task.parentTaskInstId == '00000000-0000-0000-0000-000000000000' && task.state == 1;
				var isBatchComplete = taskData.isBatchComplete;
				var eai = "false"
				if (taskData.eai) {
					isBatchComplete = taskData.eai.batchExecTask == "true";
					isRemove = false;
					eai = taskData.eai.taskId;
				}
				var thIndexData = thIndex.data.thIndex;
				// 分组
				WorkbenchDataEvent.getGroupType(boxName, thIndexData.length, task, oldTask, css, "", type, preType, taskData, preTaskData);
				preType = type;
				// 遍历表格列索引，根据不同的列出不同的数据
				for (var n = 0; n < thIndexData.length; n++) {
					if (thIndexData[n] == "number") {
						$('#tr-' + taskId).append('<td class="task task-index" align="center"><a name="a-' + taskId + '" id="a-' + taskId + '" > &nbsp </a>' + parseInt(i + 1) + '</td>');
					} else if (thIndexData[n] == "check") {
						if (isRemove || isBatchComplete) {
							$('#tr-' + taskId).append('<td class="task" align="center" ><input class="awsui-checkbox" isremove="' + isRemove + '" eai="' + eai + '" isbatchcomplete="' + isBatchComplete + '" type="checkbox" value="' + task.id + '"></td>');
						} else {
							$('#tr-' + taskId).append('<td class="task" align="center" ></td>');
						}
					} else if (thIndexData[n] == "owner") {
						if(window.isYijingWechat) {
							$('#tr-' + taskId).append('<td class="task" align="center" onclick="' + onclick + '">' + "<ww-open-data type=\"userName\" openid=\"" + ownerName + "\"></ww-open-data>" + '</td>');
						} else {
							$('#tr-' + taskId).append('<td class="task" align="center" onclick="' + onclick + '"><span userid="' + ownerUid + '" class="awsui-user-profile owner">' + ownerName + '</span></td>');
						}
					} else if (thIndexData[n] == "title") {
						var taskTitle = task.title;
						if (task.eAITask || task.EAITask) {
							var eaiBehavior = WorkbenchDataEvent.getBehavior(task.id, data[i][1]);
							taskTitle = eaiBehavior.title == '' ? task.title : eaiBehavior.title;
							taskTitle = replaceWWOpenData(taskTitle);
							$('#tr-' + taskId).append('<td class="task' + taskType + '" ' + eaiBehavior.titleOnclick + '><span class="navBox" ' + wtTaskTitle + '>' + taskTitle + '</span></td>');
						} else {
							taskTitle = replaceWWOpenData(taskTitle);
							$('#tr-' + taskId).append('<td class="task' + taskType + '" onclick="' + onclick + '"><span class="navBox" ' + wtTaskTitle + '>sefsw' + taskTitle + '</span></td>');
						}
					} else if (thIndexData[n] == "icon|title") {
						var taskTitle = task.title;
						if (task.eAITask || task.EAITask) {
							var iconSpan = eaiBehavior.icon == "" ? stateSpan : eaiBehavior.icon;
							taskTitle = eaiBehavior.title == '' ? taskTitle : eaiBehavior.title;
							taskTitle = replaceWWOpenData(taskTitle);
							$('#tr-' + taskId).append('<td class="task' + taskType + '" onclick="' + onclick + '" >' + prioritySpan + iconSpan + '<span class="navBox" ' + wtTaskTitle + '>' + taskTitle + '</span></td>');
						} else {
							if (typeof(taskData.newTitle)!="undefined"&&taskData.newTitle != "") {
								taskTitle = taskData.newTitle;
							}
							taskTitle = replaceWWOpenData(taskTitle);
							$('#tr-' + taskId).append('<td class="task' + taskType + '" onclick="' + onclick + '">' + prioritySpan + stateSpan + '<span class="navBox" ' + wtTaskTitle + '>' + taskTitle + '</span></td>');
						}
					} else if (thIndexData[n] == "type") {
						$('#tr-' + taskId).append('<td class="task" align="left" onclick="' + onclick + '"><span title="' + type + '">' + type + '</span></td>');
					} else if (thIndexData[n] == "date") {
						var beginTime = task.beginTime.split("|");
						$('#tr-' + taskId).append('<td class="task" align="center" onclick="' + onclick + '" ><span title="' + beginTime[0] + '">' + beginTime[1] + '</span></td>');
					} else if (thIndexData[n] == "deadline") {
						$('#tr-' + taskId).append('<td class="task" align="center" onclick="' + onclick + '">' + WorkbenchDataEvent.util.getDistanceDay(task.dueTime, task.delayTimes, taskData.currentTimeMillis) + '</td>');
					} else {
						var value = expandData ? expandData[thIndexData[n].toUpperCase()].value : "";
						$('#tr-' + taskId).append('<td class="task" align="center" onclick="' + onclick + '">' + value + '</td>');
					}
				}
				if (task.eAITask || task.EAITask) {
					$('#tr-' + taskId + ' td').css("background-color", eaiBehavior.background);
				}
			}
			$(".task>.awsui-checkbox").check();
			$(".taskGroup>.awsui-checkbox").check();
			WorkbenchTaskEvent.checkAllTask();
			WorkbenchTaskEvent.checkTask();
			// 分组事件绑定；
			TableGroup.callbackArray = {
				'tableData': "WorkbenchUISetting.setScrollPage()"
			};
			TableGroup.bindEvent();

		},
		// 遍历已办任务以表格形式展示
		getHistoryTask: function (data, length) {
			var boxName = $("#boxName").val();
			var preType = "";
			var trackOpenStyle = data[data.length - 1].trackOpenStyle;
			if (trackOpenStyle == undefined) {
				trackOpenStyle = "inner";
			}
			var beginNo;
			if (moreStyle) {
				beginNo = $("#tableData tr").length + 1;
			}
			for (var i = 0; i < length; i++) {
				var task = data[i][0];
				var eaiBehavior = "";
				var taskData = data[i][1].data;
				var expandData = data[i][2].data;
				var oldTask = i == 0 ? "" : data[i - 1][0];
				var preTaskData = i == 0 ? "" : data[i - 1][1].data;
				var taskId = task.id;
				var ownerUid = task.owner.split("|")[0];
				var ownerName = task.owner.split("|")[1];
				// 任务状态
				var controlState = ' row-controlstate-' + task.controlState;
				// 样式-任务实例状态 委托任务:task-wt;一般任务无样式
				var taskType = task.delegateUser != "" ? " task-wt" : "";
				var taskOpenType = taskData.taskOpenType;
				var title = task.title;
				title = title.replace(/"/g, '&quot;');
				title = title.replace(/'/g, '\\\'');
				title = replaceWWOpenData(title);
				// var wtTaskTitle = taskType == ' task-wt' ? 'title="<b>' + $('<span/>').text(title).html() + '</b></br>此任务已由代理人[' + taskData.delegateUserName + ']处理完成"' : 'title="' + $('<span/>').text(title).html() + '"';
				var wtTaskTitle = taskType == ' task-wt' ? 'title="此任务已由代理人[' + taskData.delegateUserName + ']处理完成"' : '';
				var stateSpan = '<span class="stateicon icon_taskstate_' + task.state + '" title="' + WorkbenchDataEvent.util.getTaskStateStr(task.state) + '"></span>';
				// 公共待认领任务
				stateSpan = task.claimType != 0 ? '<span class="stateicon icon_taskstate_pool" title="' + WorkbenchDataEvent.util.getTaskStateStr("pool") + '"></span>' : stateSpan;
				var prioritySpan = '<span class="stateicon icon-priority' + task.priority + '" title="' + WorkbenchDataEvent.util.getTaskPriorityStr(task.priority) + '"></span>';
				var onclick = "WorkbenchTaskEvent.openTask.showTaskPage('" + task.processInstId + "','" + taskId + "','2','" + boxName + "','" + taskOpenType + "');return true;";
				var track = '<a onclick="WorkbenchTaskEvent.openTrack(\'' + task.processInstId + '\',\'' + trackOpenStyle + '\');return false;"><span class="icon-16 icon-track" title="' + titleTrack + '"></span></a>';
				var isTrack = taskData.isTrack;
				if (isTrack == false) {
					track = "";
				}
				var revoke = taskData.isCancelTask == false ? "" : '<a onclick="WorkbenchTaskEvent.openRevoke(\'' + taskId + '\',\'' + title + '\');return false;"><span class="icon-16 icon-revoke" title="' + titleRevoke + '"></span></a>';
				var executeCostTimeSimple = WorkbenchDataEvent.util.getCostTimeStr(task.executeCostTime, true);
				var executeCostTime = WorkbenchDataEvent.util.getCostTimeStr(task.executeCostTime, false);
				var executeCostTimeTitle = executeCostTime != '' ? 'title="' + executeCostTime + '"' : '';
				var state = WorkbenchDataEvent.util.getControlstateStr(task.controlState);
				var css = 'class="tdata' + taskType + controlState + '"';
				var type = task.processGroupId;
				// 如果任务为EAI任务，添加EAI样式
				if (task.eAITask || task.EAITask) {
					eaiBehavior = WorkbenchDataEvent.getBehavior(taskId, data[i][1], "history");
					css += eaiBehavior.trStyle;
					onclick = eaiBehavior.titleOnclick;
					// 设置任务类型
					var eaiType = eaiBehavior.type;
					type = eaiType == "" ? task.ext1 : eaiType;
				}
				var trClick = ' onclick="' + onclick + '"';
				var thIndexData = thIndex.data.thIndex;
				WorkbenchDataEvent.getGroupType(boxName, thIndexData.length, task, oldTask, css, trClick, type, preType, taskData, preTaskData);
				preType = type;
				// 遍历表格列索引，根据不同的列出不同的数据
				for (var n = 0; n < thIndexData.length; n++) {
					if (thIndexData[n] == "number") {
						var no = parseInt(i + 1);
						if (moreStyle) {
							no = beginNo++;
						}
						$('#tr-' + taskId).append('<td class="task" align="center">' + no + '</td>');
					} else if (thIndexData[n] == "owner") {
						if(window.isYijingWechat) {
							$('#tr-' + taskId).append('<td class="task" align="center" onclick="' + onclick + '">' + "<ww-open-data type=\"userName\" openid=\"" + ownerName + "\"></ww-open-data>" + '</td>');
						} else {
							$('#tr-' + taskId).append('<td class="task" align="center"><span userid="' + ownerUid + '" class="awsui-user-profile owner">' + ownerName + '</span></td>');
						}
					} else if (thIndexData[n] == "title") {
						var taskTitle = task.title;
						if (task.eAITask || task.EAITask) {
							taskTitle = eaiBehavior.title == '' ? taskTitle : eaiBehavior.title;
							taskTitle = replaceWWOpenData(taskTitle);
							$('#tr-' + taskId).append('<td class="task' + taskType + '"><span class="navBox" ' + wtTaskTitle + '>' + taskTitle + '</span></td>');
						} else {
							taskTitle = replaceWWOpenData(taskTitle);
							$('#tr-' + taskId).append('<td class="task"><span class="navBox" ' + wtTaskTitle + '>' + taskTitle + '</span></td>');
						}
					} else if (thIndexData[n] == "icon|title") {
						var taskTitle = task.title;
						if (task.eAITask || task.EAITask) {
							taskTitle = eaiBehavior.title == '' ? taskTitle : eaiBehavior.title;
							taskTitle = replaceWWOpenData(taskTitle);
							var eaiBehavior = WorkbenchDataEvent.getBehavior(task.id, data[i][1]);
							var iconSpan = eaiBehavior.icon == "" ? stateSpan : eaiBehavior.icon;
							$('#tr-' + taskId).append('<td class="task' + taskType + '">' + prioritySpan + iconSpan + '<span class="navBox" ' + wtTaskTitle + '>' + taskTitle + '</span></td>');
						} else {
							if (taskData.newTitle != "") {
								taskTitle = taskData.newTitle;
							}
							taskTitle = replaceWWOpenData(taskTitle);
							$('#tr-' + taskId).append('<td class="task">' + prioritySpan + stateSpan + '<span class="navBox" ' + wtTaskTitle + '>' + taskTitle + '</span></td>');
						}
					} else if (thIndexData[n] == "type") {
						$('#tr-' + taskId).append('<td class="task" align="left"><span title="' + type + '">' + type + '</span></td>');
					} else if (thIndexData[n] == "date") {
						var endTime = task.endTime.split("|");
						$('#tr-' + taskId).append('<td class="task" align="center" ><span title="' + endTime[0] + '">' + endTime[1] + '</span></td>');
					} else if (thIndexData[n] == "costtime") {
						$('#tr-' + taskId).append('<td class="task" align="center" ><span ' + executeCostTimeTitle + '>' + executeCostTimeSimple + '</span></td>');
					} else if (thIndexData[n] == "state") {
						$('#tr-' + taskId).append('<td class="task" align="center">' + state + '</td>');
					} else if (thIndexData[n] == "track") {
						if (task.eAITask || task.EAITask) {
							var trackUrl = eaiBehavior.trackurl;
							if (trackUrl != "") {
								var track = '<a onclick="WorkbenchTaskEvent.openEAITrack(\'' + task.id + '\',\'' + trackUrl + '\');return false;"><span class="icon-16 icon-track" title="' + titleTrack + '"></span></a>';
								$('#tr-' + taskId).append('<td class="task" align="center">' + track + '</td>');
							} else {
								$('#tr-' + taskId).append('<td class="task" align="center"></td>');
							}
						} else {
							$('#tr-' + taskId).append('<td class="task" align="center">' + track + '</td>');
						}
					} else if (thIndexData[n] == "revoke") {
						$('#tr-' + taskId).append('<td class="task" align="center">' + revoke + '</td>');
					} else {
						$('#tr-' + taskId).append('<td class="task" align="center">' + (expandData ? expandData[thIndexData[n].toUpperCase()].value : "") + '</td>');
					}
				}
			}
			// 分组事件绑定；
			TableGroup.callbackArray = {
				'tableData': "WorkbenchUISetting.setScrollPage()"
			};
			TableGroup.bindEvent();
		},
		// 遍历发起任务以表格形式展示
		getSendTask: function (data, length) {
			var boxName = $("#boxName").val();
			var preType = "";
			var trackOpenStyle = data[data.length - 1].trackOpenStyle;
			for (var i = 0; i < length; i++) {
				var expandData;
				try {
					expandData = data[i][2].data;//无数据时会报错，catch掉
				} catch (e) {
				}
				var task = data[i][0];
				var oldTask = i == 0 ? "" : data[i - 1][0];
				var preTaskData = i == 0 ? "" : data[i - 1][1].data;
				var eaiBehavior = "";
				var processId = task.id;
				var processTitle = task.title;
				processTitle = processTitle.replace(/"/g, '&quot');
				var isCancleProcess = data[i][1].data.isCancelProcess;
				var isShortProcess = data[i][1].data.shortProcess;
				var isTrack = data[i][1].data.isTrack;
				var taskId = data[i][1].data.taskId;
				var taskOpenType = data[i][1].data.taskOpenType;
				//var onclick = (taskId == "" || isShortProcess) ? "" : "WorkbenchTaskEvent.openTask.showTaskPage('" + processId + "','" + taskId + "','2','" + boxName + "','" + taskOpenType + "');return true;";
				var onclick = (isShortProcess) ? "" : "WorkbenchTaskEvent.openTask.showTaskPage('" + processId + "','" + taskId + "','2','" + boxName + "','" + taskOpenType + "');return true;";
				var track = '<a onclick="WorkbenchTaskEvent.openTrack(\'' + processId + '\',\'' + trackOpenStyle + '\');return false;"><span class="icon-16 icon-track" title="' + titleTrack + '"></span></a>';
				if (isTrack == false) {
					track = "";
				}
				var email = task.end || isShortProcess ? "" : '<a onclick="WorkbenchTaskEvent.remind(\'' + processId + '\',\'email\');return false;" href=""><span class="awsui-iconfont" title="' + titleNotify + '">&#59167;</span></a>';
				var sms = task.end || !data[length].isHaveSMS ? "" : '&nbsp&nbsp<a onclick="WorkbenchTaskEvent.remind(\'' + processId + '\',\'sms\');return false;" href=""><span class="icon-16 icon-sms" title="' + titleSMS + '"></span></a>';
				var lock = '<a><span class="icon-16 icon-lock" title="' + titleLock + '"></span></a>';
				// 撤销栏-不能撤销
				var revocation = '<a onclick="WorkbenchTaskEvent.openRevocation(\'' + processId + '\',\'' + processTitle + '\');return false;"><span class="icon-16 icon-revocation" title="' + titleRevocation + '"></span></a>';
				var revocationSpan = task.end || !isCancleProcess ? lock : revocation;
				var css = onclick == "" ? 'class="row-controlstate-delete"' : 'class="tdata"';
				var type = task.processGroupId;
				// 如果任务为EAI任务，添加EAI样式
				if (task.eAITask || task.EAITask) {
					eaiBehavior = WorkbenchDataEvent.getBehavior(task.id, data[i][1]);
					css += eaiBehavior.trStyle;
					// 设置任务类型
					var eaiType = eaiBehavior.type;
					type = eaiType == "" ? task.ext1 : eaiType;
				}
				var trClick = ' onclick="' + onclick + '"';
				var thIndexData = thIndex.data.thIndex;
				WorkbenchDataEvent.getGroupType(boxName, thIndexData.length, task, oldTask, css, trClick, type, preType);
				preType = type;
				for (var n = 0; n < thIndexData.length; n++) {
					if (thIndexData[n] == "number") {
						$('#tr-' + processId).append('<td class="task task-num" align="center">' + parseInt(i + 1) + '</td>');
					} else if (thIndexData[n] == "title") {
						processTitle = replaceWWOpenData(processTitle);
						$('#tr-' + processId).append('<td class="task task-title" ><span class="navBox" title="' + $('<span/>').text(processTitle).html() + '">' + processTitle + '</span></td>');
					} else if (thIndexData[n] == "type") {
						$('#tr-' + processId).append('<td class="task task-date" align="left" ><span title="' + type + '">' + type + '</span></td>');
					} else if (thIndexData[n] == "date") {
						var createTime = task.createTime.split("|");
						$('#tr-' + processId).append('<td class="task task-date" align="center" ><span title="' + createTime[0] + '">' + createTime[1] + '</span></td>');
					} else if (thIndexData[n] == "track") {
						$('#tr-' + processId).append('<td class="task task-num" align="center">' + track + '</td>');
					} else if (thIndexData[n] == "reminders") {
						$('#tr-' + processId).append('<td class="task task-owner" align="center">' + email + sms + '</td>');
					} else if (thIndexData[n] == "revocation") {
						$('#tr-' + processId).append('<td class="task task-num" align="center">' + revocationSpan + '</td>');
					} else {
						$('#tr-' + processId).append('<td class="task" align="center">' + (expandData ? expandData[thIndexData[n].toUpperCase()].value : "") + '</td>');
					}
				}
			}
			// 分组事件绑定；
			TableGroup.callbackArray = {
				'tableData': "WorkbenchUISetting.setScrollPage()"
			};
			TableGroup.bindEvent();
		},
		// 遍历未读通知任务以表格形式展示
		getNnreadNoticeTask: function (data, length) {
			var boxName = $("#boxName").val();
			var eaiBehavior = "";
			var preType = "";
			var user = data[length].user;
			for (var i = 0; i < length; i++) {
				var task = data[i][0];
				var expandData = data[i][2].data;
				var taskData = data[i][1].data;
				var oldTask = i == 0 ? "" : data[i - 1][0];
				var preTaskData = i == 0 ? "" : data[i - 1][1].data;
				var taskId = task.id;
				var ownerUid = task.owner.split("|")[0];
				var ownerName = task.owner.split("|")[1];
				// 未读任务样式“icon-read_no”,已读没有样式
				var controlState = ' row-controlstate-' + task.controlState;
				// 样式-任务实例状态 公共任务:task-gg;委托任务:task-wt;一般任务无样式
				var taskType = user != task.target && task.claimType == 0 ? ' task-wt' : '';
				var title = task.title;
				title = title.replace(/"/g, '&quot');
				title = replaceWWOpenData(title);
				var taskOpenType = taskData.taskOpenType;
				// var wtTaskTitle = taskType != '' ? 'title="<b>' + $('<span/>').text(title).html() + '</b></br>此任务是由委托人[' + taskData.targetName + ']委托的任务"' : 'title="' + $('<span/>').text(title).html() + '"';
				var wtTaskTitle = taskType != '' ? 'title="此任务是由委托人[' + taskData.targetName + ']委托的任务"' : '';
				var onclick = "WorkbenchTaskEvent.openTask.showTaskPage('" + task.processInstId + "','" + taskId + "','" + task.state + "','" + boxName + "','" + taskOpenType + "');return true;";
				var stateSpan = '<span class="stateicon icon_taskstate_' + task.state + '" title="' + WorkbenchDataEvent.util.getTaskStateStr(task.state) + '"></span>';
				// 公共待认领任务
				stateSpan = task.claimType != 0 ? '<span class="stateicon icon_taskstate_pool" title="' + WorkbenchDataEvent.util.getTaskStateStr("pool") + '"></span>' : stateSpan;
				var prioritySpan = '<span class="stateicon icon-priority' + task.priority + '" title="' + WorkbenchDataEvent.util.getTaskPriorityStr(task.priority) + '"></span>';
				var css = 'class="tdata task-read_no ' + taskType + '"';
				var type = task.processGroupId;
				// 如果任务为EAI任务，添加EAI样式
				if (task.eAITask || task.EAITask) {
					eaiBehavior = WorkbenchDataEvent.getBehavior(task.id, data[i][1]);
					css += eaiBehavior.trStyle;
					onclick = eaiBehavior.titleOnclick;
					// 设置任务类型
					var eaiType = eaiBehavior.type;
					type = eaiType == "" ? task.ext1 : eaiType;
				}
				var trClick = ' onclick="' + onclick + '"';
				// 数据
				var thIndexData = thIndex.data.thIndex;
				WorkbenchDataEvent.getGroupType(boxName, thIndexData.length, task, oldTask, css, trClick, type, preType, taskData, preTaskData);
				preType = type;
				for (var n = 0; n < thIndexData.length; n++) {
					if (thIndexData[n] == "number") {
						$('#tr-' + taskId).append('<td class="task task-index" align="center">' + parseInt(i + 1) + '</td>');
					} else if (thIndexData[n] == "owner") {
						if(window.isYijingWechat) {
							$('#tr-' + taskId).append('<td class="task" align="center" onclick="' + onclick + '">' + "<ww-open-data type=\"userName\" openid=\"" + ownerName + "\"></ww-open-data>" + '</td>');
						} else {
							$('#tr-' + taskId).append('<td class="task" align="center"><sapn userid="' + ownerUid + '" class="awsui-user-profile owner">' + ownerName + '</span></td>');
						}
					} else if (thIndexData[n] == "title") {
						var taskTitle = task.title;
						if (task.eAITask || task.EAITask) {
							taskTitle = eaiBehavior.title == '' ? taskTitle : eaiBehavior.title;
							taskTitle = replaceWWOpenData(taskTitle);
							$('#tr-' + taskId).append('<td class="task' + taskType + '"><span class="navBox" ' + wtTaskTitle + '>' + taskTitle + '</span></td>');
						} else {
							taskTitle = replaceWWOpenData(taskTitle);
							$('#tr-' + taskId).append('<td class="task' + taskType + '"><span class="navBox" ' + wtTaskTitle + '>' + taskTitle + '</span></td>');
						}
					} else if (thIndexData[n] == "icon|title") {
						var taskTitle = task.title;
						if (task.eAITask || task.EAITask) {
							taskTitle = eaiBehavior.title == '' ? taskTitle : eaiBehavior.title;
							taskTitle = replaceWWOpenData(taskTitle);
							var eaiBehavior = WorkbenchDataEvent.getBehavior(task.id, data[i][1]);
							var iconSpan = eaiBehavior.icon == "" ? stateSpan : eaiBehavior.icon;
							$('#tr-' + taskId).append('<td class="task' + taskType + '" ' + eaiBehavior.titleOnclick + '>' + prioritySpan + iconSpan + '<span class="navBox" ' + wtTaskTitle + '>' + taskTitle + '</span></td>');
						} else {
							taskTitle = replaceWWOpenData(taskTitle);
							$('#tr-' + taskId).append('<td class="task' + taskType + '">' + prioritySpan + stateSpan + '<span class="navBox" ' + wtTaskTitle + '>' + taskTitle + '</span></td>');
						}
					} else if (thIndexData[n] == "type") {
						$('#tr-' + taskId).append('<td class="task" align="left"><span title="' + type + '">' + type + '</span></td>');
					} else if (thIndexData[n] == "date") {
						var beginTime = task.beginTime.split("|");
						$('#tr-' + taskId).append('<td class="task" align="center"><span title="' + beginTime[0] + '">' + beginTime[1] + '</span></td>');
					} else {
						$('#tr-' + taskId).append('<td class="task" align="center">' + (expandData ? expandData[thIndexData[n].toUpperCase()].value : "") + '</td>');
					}
				}
			}
			// 分组事件绑定；
			TableGroup.callbackArray = {
				'tableData': "WorkbenchUISetting.setScrollPage()"
			};
			TableGroup.bindEvent();
		},
		// 遍历通知查询任务以表格形式展示
		getNoticeTask: function (data, length) {
			var boxName = $("#boxName").val();
			var eaiBehavior = "";
			var preType = "";
			for (var i = 0; i < length; i++) {
				var task = data[i][0];
				var taskData = data[i][1].data;
				var expandData = data[i][2].data;
				var oldTask = i == 0 ? "" : data[i - 1][0];
				var preTaskData = i == 0 ? "" : data[i - 1][1].data;
				var taskId = task.id;
				var ownerUid = task.owner.split("|")[0];
				var ownerName = task.owner.split("|")[1];
				var Noread = task.readTime == '' ? ' task-read_no' : '';
				// 未读任务样式“icon-read_no”,已读没有样式
				var controlState = ' row-controlstate-' + task.controlState;
				// 样式-任务实例状态 公共任务:task-gg;委托任务:task-wt;一般任务无样式
				var taskType = task.delegateUser != "" ? " task-wt" : "";
				var title = task.title;
				title = title.replace(/"/g, '&quot');
				title = replaceWWOpenData(title);
				var taskOpenType = taskData.taskOpenType;
				// var wtTaskTitle = taskType == ' task-wt' ? 'title="<b>' + $('<span/>').text(title).html() + '</b></br>此任务已有代理人[' + taskData.delegateUserName + ']处理完成"' : 'title="' + $('<span/>').text(title).html() + '"';
				var wtTaskTitle = taskType == ' task-wt' ? 'title="此任务已有代理人[' + taskData.delegateUserName + ']处理完成"' : '';
				var onclick = "WorkbenchTaskEvent.openTask.showTaskPage('" + task.processInstId + "','" + taskId + "','" + task.state + "','" + boxName + "','" + taskOpenType + "');return true;";
				var stateSpan = '<span class="stateicon icon_taskstate_' + task.state + '" title="' + WorkbenchDataEvent.util.getTaskStateStr(task.state) + '"></span>';
				// 公共待认领任务
				stateSpan = task.claimType != 0 ? '<span class="stateicon icon_taskstate_pool" title="' + WorkbenchDataEvent.util.getTaskStateStr("pool") + '"></span>' : stateSpan;
				var prioritySpan = '<span class="stateicon icon-priority' + task.priority + '" title="' + WorkbenchDataEvent.util.getTaskPriorityStr(task.priority) + '"></span>';
				var css = 'class="tdata ' + taskType + '"';
				var type = task.processGroupId;
				if (task.eAITask || task.EAITask) {
					eaiBehavior = WorkbenchDataEvent.getBehavior(task.id, data[i][1]);
					css += eaiBehavior.trStyle;
					onclick = eaiBehavior.titleOnclick;
					// 设置任务类型
					var eaiType = eaiBehavior.type;
					type = eaiType == "" ? task.ext1 : eaiType;
				}
				var trClick = ' onclick="' + onclick + '"';
				// 数据
				var thIndexData = thIndex.data.thIndex;
				WorkbenchDataEvent.getGroupType(boxName, thIndexData.length, task, oldTask, css, trClick, type, preType, taskData, preTaskData);
				preType = type;
				for (var n = 0; n < thIndexData.length; n++) {
					if (thIndexData[n] == "number") {
						$('#tr-' + taskId).append('<td class="task task-index" align="center">' + parseInt(i + 1) + '</td>');
					} else if (thIndexData[n] == "owner") {
						if(window.isYijingWechat) {
							$('#tr-' + taskId).append('<td class="task" align="center" onclick="' + onclick + '">' + "<ww-open-data type=\"userName\" openid=\"" + ownerName + "\"></ww-open-data>" + '</td>');
						} else {
							$('#tr-' + taskId).append('<td class="task" align="center"><sapn userid="' + ownerUid + '" class="awsui-user-profile owner">' + ownerName + '</span></td>');
						}
					} else if (thIndexData[n] == "title") {
						var taskTitle = task.title;
						if (task.eAITask || task.EAITask) {
							taskTitle = eaiBehavior.title == '' ? taskTitle : eaiBehavior.title;
							taskTitle = replaceWWOpenData(taskTitle);
							$('#tr-' + taskId).append('<td class="task' + taskType + '"><span class="navBox" ' + wtTaskTitle + '>' + taskTitle + '</span></td>');
						} else {
							taskTitle = replaceWWOpenData(taskTitle);
							$('#tr-' + taskId).append('<td class="task' + taskType + '"><span class="navBox" ' + wtTaskTitle + '>' + task.title + '</span></td>');
						}
					} else if (thIndexData[n] == "icon|title") {
						var taskTitle = task.title;
						if (task.eAITask || task.EAITask) {
							taskTitle = eaiBehavior.title == '' ? taskTitle : eaiBehavior.title;
							taskTitle = replaceWWOpenData(taskTitle);
							var eaiBehavior = WorkbenchDataEvent.getBehavior(task.id, data[i][1]);
							var iconSpan = eaiBehavior.icon == "" ? stateSpan : eaiBehavior.icon;
							$('#tr-' + taskId).append('<td class="task' + taskType + '">' + prioritySpan + iconSpan + '<span class="navBox" ' + wtTaskTitle + '>' + taskTitle + '</span></td>');
						} else {
							taskTitle = replaceWWOpenData(taskTitle);
							$('#tr-' + taskId).append('<td class="task' + taskType + '">' + prioritySpan + stateSpan + '<span class="navBox" ' + wtTaskTitle + '>' + taskTitle + '</span></td>');
						}
					} else if (thIndexData[n] == "type") {
						$('#tr-' + taskId).append('<td class="task" align="left"><span title="' + type + '">' + type + '</span></td>');
					} else if (thIndexData[n] == "date") {
						var beginTime = task.beginTime.split("|");
						$('#tr-' + taskId).append('<td class="task" align="center"><span title="' + beginTime[0] + '">' + beginTime[1] + '</span></td>');
					} else if (thIndexData[n] == "readtime") {
						var readTime = task.readTime;
						if (readTime != "") {
							readTime = readTime.split("|");
							$('#tr-' + taskId).append('<td class="task" align="center"><span title="' + readTime[0] + '">' + readTime[1] + '</span></td>');
						} else {
							$('#tr-' + taskId).append('<td class="task" align="center"><span></span></td>');
						}
					} else {
						$('#tr-' + taskId).append('<td class="task" align="center">' + (expandData ? expandData[thIndexData[n].toUpperCase()].value : "") + '</td>');
					}
				}
			}
			// 分组事件绑定；
			TableGroup.callbackArray = {
				'tableData': "WorkbenchUISetting.setScrollPage()"
			};
			TableGroup.bindEvent();
		}
	},
	getBehavior: function (taskId, data, type) {
		var eaiData = data.data.eai;
		var eaiBehavior;
		if (eaiData) {
			var trStyle = 'Style="color:' + eaiData["font-color"] + '"';
			var titleOnclick = eaiData.url == '' ? '' : 'WorkbenchTaskEvent.openTask.showEAITaskPage(\'' + taskId + '\',\'' + eaiData.url + '\',\'' + eaiData.target + '\')';
			if (type == "history") {
				titleOnclick = titleOnclick.replace("openstate%3D1", "openstate=2");
			}
			var eaiIconTitle = eaiData["icon-title"];
			var eaiBackground = eaiData["background-color"];
			var eaiIcon = eaiData.icon == '' ? '' : '<span class="stateicon" title="' + eaiIconTitle + '" style="background:url(\'' + eaiData.icon + '\');"></span>';
			eaiBehavior = {
				'trStyle': trStyle,
				'title': eaiData.title,
				'icon': eaiIcon,
				'target': eaiData.target,
				'background': eaiBackground,
				'titleOnclick': titleOnclick,
				'type': eaiData.type,
				'trackurl': eaiData.trackurl
			};
		} else {
			eaiBehavior = {
				'trStyle': '',
				'title': '',
				'icon': '',
				'target': '',
				'titleOnclick': '',
				'type': ''
			};
		}
		return eaiBehavior;
	},
	// 表格数据分组
	getGroupType: function (boxName, colspan, task, oldTask, css, click, type, preType, taskData, preTaskData) {
		if(boxName == "todo") {
			colspan = colspan - 2;
		}else{
			colspan = colspan - 1;
		}
		var taskId = task.id;
		var ownerUid = task.owner ? task.owner.split("|")[0] : task.owner;
		var ownerName = task.owner ? task.owner.split("|")[1] : task.owner;
		var oldOwnerUid = oldTask.owner ? oldTask.owner.split("|")[0] : oldTask.owner;
		var oldOwnerName = oldTask.owner ? oldTask.owner.split("|")[1] : oldTask.owner;
		var gid = "", gidprefix = "group";
		var buildGidLabel = function (g) {
			return " gid=\"" + gidprefix + g + "\" ";
		};
		var addGroupTr = function (groupName, groupValue) {
			var groupClass = $.inArray("group" + groupValue, parent.workbenchGroupCookie[boxName].expansion) == -1 ? "awsui-table-group-collapsed " : "";
			var groupIcon = groupClass == "" ? "icon-group-open" : "icon-group-close";
			// 特殊字符处理：有： : . ( ) < > # @ ; { } [ ] + = / ' " $ 空格 % ^ & * !
			var selector = groupValue.replace(/(:|\.|\(|\)|\<|\>|\#|\@|\;|\{|\}|\[|\]|\+|\=|\/|\'|\"|\$|\s|\%|\^|\&|\*|\!)/g, '\\$1');
			if (type != undefined && $("#group" + selector).length > 0) {
			} else {
				$('#tableData').append('<tr id="' + gidprefix + groupValue + '" class="awsui-table-group-head ' + groupClass + ' tdata " onclick="setExpansionCookie(this);return false;" ></tr>');
				groupValue = groupValue.replace(/(:|\.|\(|\)|\<|\>|\#|\@|\;|\{|\}|\[|\]|\+|\=|\/|\'|\"|\$|\s|\%|\^|\&|\*|\!)/g, '\\$1');
				var groupObj = $("#group" + groupValue);
				groupObj.append('<td align="center" style="width:40px; min-width:40px;max-width:40px;"><span class="icon ' + groupIcon + '"></span></td>');
				if ("todo" == boxName) {
					groupObj.append('<td class="taskGroup" align="center"><input class="awsui-checkbox" type="checkbox"/></td>');
				}
				groupObj.append('<td colspan="' + colspan + '"><span>' + groupName + '(</span><span class="countTip">' + 共0条任务.replace("0", "<span class='groupCount'>0</span>") + '</span>)</td>');
			}
		};
		// 如果传递id，则在对应id组进行增加数量，如果不传id，则在最后一组增加数量
		var getGroupCount = function (id) {
			var $count = null;
			if (id && $("#" + id + " .groupCount")) {
				$count = $("#" + id + " .groupCount");
			} else {
				$count = $(".awsui-table-group-head .groupCount").last();
			}
			var groupCount = $count.html();
			groupCount++;
			$count.html(groupCount);
		};
		if (!moreStyle && $("#groupMenu ul .active", parent.document).attr("id") == "createUserGroup") {
			// 按创建者分组
			gid = ownerName;
			if (ownerUid != oldOwnerUid) {
				addGroupTr(任务创建者 + ":" + ownerName, ownerName);
			}
			$('#tableData').append('<tr id="tr-' + taskId + '" ' + buildGidLabel(gid) + css + click + '></tr>');
			getGroupCount();
		} else if (!moreStyle && $("#groupMenu ul .active", parent.document).attr("id") == "createUserDeptGroup") {
			// 按创建者部门分组
			var ownerDepartment = taskData.ownerDepartment;
			gid = ownerDepartment;
			if (ownerDepartment != preTaskData.ownerDepartment) {
				var ownerDepartmentName = ownerDepartment == "" ? "EAI" : ownerDepartment;
				addGroupTr(任务创建者部门 + ":" + ownerDepartmentName, ownerDepartment);
			}
			$('#tableData').append('<tr id="tr-' + taskId + '" ' + buildGidLabel(gid) + css + click + '></tr>');
			getGroupCount();
		} else if (!moreStyle && $("#groupMenu ul .active", parent.document).attr("id") == "typeGroup") {
			// 按类型分组
			gid = type;
			if ((task.eAITask || task.EAITask) && preType != type) {
				addGroupTr(任务类型 + ":" + type, type);
			} else if (!(task.eAITask || task.EAITask) && preType != type) {
				addGroupTr(任务类型 + ":" + type, type);
			}
			type = type.replace(/(:|\.|\(|\)|\<|\>|\#|\@|\;|\{|\}|\[|\]|\+|\=|\/|\'|\"|\$|\s|\%|\^|\&|\*|\!)/g, '\\$1');
			// $("#group" + type).after('<tr id="tr-' + taskId + '" ' + buildGidLabel(gid) + css + click  + '></tr>');
			$('#tableData').append('<tr id="tr-' + taskId + '" ' + buildGidLabel(gid) + css + click + '></tr>');
			getGroupCount("group" + type);
		} else if (!moreStyle && $("#groupMenu ul .active", parent.document).attr("id") == "processInstNameGroup") {
			// 按实例名分组
			gid = task.id;
			if (task.title != oldTask.title) {
				addGroupTr(实例名称 + ":" + task.title, task.id);
			}
			$('#tableData').append('<tr id="tr-' + taskId + '" ' + buildGidLabel(gid) + css + click + '></tr>');
			getGroupCount();
		} else if (!moreStyle && $("#groupMenu ul .active", parent.document).attr("id") == "priorityGroup") {
			// 按优先级分组
			var priorityTitle = WorkbenchDataEvent.util.getTaskPriorityStr(task.priority);
			var prioritySpan = '<span class="stateicon icon-priority' + task.priority + '" title="' + priorityTitle + '"></span>';
			gid = "priority" + task.priority;
			if (task.priority != oldTask.priority) {
				addGroupTr(任务优先级 + ":" + prioritySpan, "priority" + task.priority);
			}
			$('#tableData').append('<tr id="tr-' + taskId + '" ' + buildGidLabel(gid) + css + click + '></tr>');
			getGroupCount();
		} else if (!moreStyle && $("#groupMenu ul .active", parent.document).attr("id") == "stateGroup") {
			// 按状态分组
			var state = task.end ? "已经结束" : "正在办理中";
			gid = state;
			if (task.end != oldTask.end) {
				addGroupTr(任务状态 + ":" + state, state);
			}
			$('#tableData').append('<tr id="tr-' + taskId + '" ' + buildGidLabel(gid) + css + click + '></tr>');
			getGroupCount();
		} else if (!moreStyle && $("#groupMenu ul .active", parent.document).attr("id") == "iobdGroup") {
			// 按业务域分组
			var iobd = task.IOBD;
			gid = iobd;
			if (iobd != oldTask.iobd) {
				addGroupTr(iobdLabel + ':' + iobd, iobd);
			}
			$('#tableData').append('<tr id="tr-' + taskId + '" ' + buildGidLabel(gid) + css + click + '></tr>');
			getGroupCount();
		} else if (!moreStyle && $("#groupMenu ul .active", parent.document).attr("id") == "iocGroup") {
			// 按自定义分组
			var ioc = task.IOC;
			gid = ioc;
			if (ioc != oldTask.ioc) {
				addGroupTr(iocLabel + ':' + ioc, ioc);
			}
			$('#tableData').append('<tr id="tr-' + taskId + '" ' + buildGidLabel(gid) + css + click + '></tr>');
			getGroupCount();
		} else if (!moreStyle && $("#groupMenu ul .active", parent.document).attr("id") == "iorGroup") {
			// 按组织区域分组
			var ior = task.IOR;
			gid = ior;
			if (ior != oldTask.ior) {
				addGroupTr(iorLabel + ':' + ior, ior);
			}
			$('#tableData').append('<tr id="tr-' + taskId + '" ' + buildGidLabel(gid) + css + click + '></tr>');
			getGroupCount();
		} else if (!moreStyle && $("#groupMenu ul .active", parent.document).attr("id") == "iosGroup") {
			// 按系统分组
			var ios = task.IOS;
			gid = ios;
			if (ios != oldTask.ios) {
				addGroupTr(iosLabel + ':' + ios, ios);
			}
			$('#tableData').append('<tr id="tr-' + taskId + '" ' + buildGidLabel(gid) + css + click + '></tr>');
			getGroupCount();
		} else {
			$('#tableData').append('<tr id="tr-' + taskId + '" ' + css + click + '></tr>');
		}
		setExpansionCookie();
	},
	// 模糊搜索 --确定
	searchData: function (owner, title, begin, end, start, refreshFlag, iobd, ior, ios, ioc, customCondition, extObj,from) {
		if (isNaN(start))
			start = 1;
		if (extObj == null) {
			extObj = {
				archives: $("#archives").val()
			};
		}
		extObj.queryMode = parent.$("#delegateMode").val();
		MoreStyle.moreIsLoading = true;
		$.simpleAlert("", "loading");
		awsui.ajax.request({
			type: "POST",
			url: "./jd",
			dataType: "json",
			data: {
				cmd: "com.actionsoft.apps.workbench_task_datalist",
				sid: $('#sid').val(),
				boxName: $('#boxName').val(),
				groupName: $("#groupMenu ul .active", parent.document).attr("id"),
				start: start,
				owner: owner,
				title: title,
				begin: begin,
				end: end,
				iobd: iobd,
				ior: ior,
				ios: ios,
				ioc: ioc,
				menuId: parent.$("#nav .active").length > 0 ? parent.$("#nav .active").attr("menuId") : "",
				extObj: awsui.encode(extObj || {}),
				customCondition: customCondition
			},
			success: function (data) {
				if (data != null) {
					WorkbenchDataEvent.showTableData(data);
					sumData = data[data.length - 1].sumData;
					if (refreshFlag) {
						$("#Pagination").html("");
						if(typeof(from)!="undefined"){//从草稿Tab执行删除以后刷新数据
                            Pagination.loadPagination(parent.parent.parent.currentpage);
                        }else{
                            Pagination.loadPagination(parent.currentpage);
                        }

					}
				}
				MoreStyle.moreIsLoading = false;
			},
			complete: function () {
				$.simpleAlert("close");
				MoreStyle.moreIsLoading = false;
			}
		});
	},
	util: {
		// 获取已办耗时
		getCostTimeStr: function (cost, isSimple) {
			cost = cost / 1000;
			if (isSimple) {
				var years = parseInt(Math.round(cost / (3600 * 24 * 365) * 100) / 100);
				var months = parseInt(Math.round(cost / (3600 * 24 * 30) * 100) / 100);
				var days = parseInt(Math.round(cost / (3600 * 24) * 100) / 100);
				var hours = parseInt(Math.round(cost / 3600 * 100) / 100);
				var min = parseInt(Math.round(cost / 60 * 100) / 100);
				var sec = parseInt(Math.round(cost % (60) * 100) / 100);
				var str = years > 0 ? years + year : "";
				str += str == "" && months > 0 ? months + month : "";
				str += str == "" && days > 0 ? days + day : "";
				str += str == "" && hours > 0 ? hours + hour : "";
				str += str == "" && min > 0 ? min + minute : "";
				str += str == "" && sec > 0 ? sec + second : "";
			} else {
				var years = parseInt(Math.round(cost / (3600 * 24 * 365) * 100) / 100);
				var months = parseInt(Math.round(cost % (3600 * 24 * 365) / (3600 * 24 * 30) * 100) / 100);
				var days = parseInt(Math.round(cost % (3600 * 24 * 30) / (3600 * 24) * 100) / 100);
				var hours = parseInt(Math.round(cost % (3600 * 24) / 3600 * 100) / 100);
				var min = parseInt(Math.round(cost % (3600) / 60 * 100) / 100);
				var sec = parseInt(Math.round(cost % (60) * 100) / 100);
				var str = years > 0 ? years + year : "";
				str += months > 0 ? months + month : "";
				str += days > 0 ? days + day : "";
				str += hours > 0 ? hours + hour : "";
				str += min > 0 ? min + minute : "";
				str += sec > 0 ? sec + second : "";
			}
			if (str === '') {
				str = 0 + second;
			}
			return str;
		},
		// 获取期限
		getDistanceDay: function (dueTime, delayTime, currentTimeMillis) {
			// dueTime为yyyy-MM-dd HH:mm:ss,delayTime为毫秒
			if (delayTime != 0) {// 已逾期
				var delayDay = (delayTime / 1000 / 60 / 60 / 24).toFixed(1);
				var title = delayDay + day;
				if (delayDay == 0.0) {
					title = justoverdue;
				}
				return "<span style='color:red;font-weight:bold;' title='" + title + "'>" + overdue + "</span>";
			} else {// 未逾期
				if (dueTime && dueTime != '') {
					var dueDate = stringToDate(dueTime.split('|')[0], "yyyy-MM-dd HH:mm:ss");
					var goingOverDueMills = dueDate.getTime() - currentTimeMillis;
					if (goingOverDueMills < 0) {
						return "<span style='color:red;font-weight:bold;'>" + overdue + "</span>";
					}
// var hours = goingOverDueMills / 1000 / 60 / 60;
// var goingOverDueDay = 0;
// if (hours < 24) {
// goingOverDueDay = hours.toFixed(1) + hour;
// } else {
// goingOverDueDay = (hours / 24).toFixed(1) + day;
// }
// var title = goingOverDueDay + within;
// if(goingOverDueDay == 0.0){
// title = goingoverdue;
// }
					goingOverDueMills = goingOverDueMills / 1000;
					var years = (goingOverDueMills > (3600 * 24 * 365)) ? Math.floor(goingOverDueMills / (3600 * 24 * 365)) : 0;// 防止很小时间时候出现科学计数法导致错误显示
					var months = Math.floor(goingOverDueMills % (3600 * 24 * 365) / (3600 * 24 * 30));
					var days = Math.floor(goingOverDueMills % (3600 * 24 * 30) / (3600 * 24));
					var hours = Math.floor(goingOverDueMills % (3600 * 24) / 3600);
					var min = Math.floor(goingOverDueMills % (3600) / 60);
					var sec = Math.floor(goingOverDueMills % (60));
					var title = years > 0 ? years + year : "";
					title += months > 0 ? months + month : "";
					title += days > 0 ? days + day : "";
					title += hours > 0 ? hours + hour : "";
					title += min > 0 ? min + minute : "";
					title += sec > 0 ? sec + second : "";
					if (title === '') {
						title = '0' + second;
					}
					return "<span style='color:red;font-weight:bold;' title='" + title + "'>" + title + "</span>";
				}
			}
			return "";
		},
		// 获取已办任务状态国际化title
		getControlstateStr: function (controlstate) {
			var str = {
				"complete": complete,
				"cancel": cancel,
				"compensate": compensate,
				"delete": deletestate,
				"terminate": terminate
			};
			return str[controlstate];
		},
		// 获取任务状态国际化title
		getTaskStateStr: function (taskState) {
			var str = {
				1: taskState1,
				2: taskState2,
				3: taskState3,
				4: taskState4,
				9: taskState9,
				11: taskState11,
				pool: pool
			};
			return str[taskState] == undefined ? "" : str[taskState];
		},
		// 获取任务优先级国际化title
		getTaskPriorityStr: function (priority) {
			var str = {
				0: priority0,
				1: priority1,
				2: priority2,
				3: priority3
			};
			return str[priority];
		},
		// 获取时限并转换成简略格式
		getDueTimeStr: function (dueTime) {
			if (dueTime != "") {
			}
			return "";
		},
		getExpandTh: function (data) {
			if (data == undefined)
				return;
			var json = data.data;
			var jsonArray = [];
			// 注释掉，因为已经在java端处理了扩展列的展示了 modify by zhanghf 2017.06.23
			// for (var d in json) {//先将json放入数组
			// var firstJson = json[d];
			// jsonArray.push(firstJson);
			// }
			// //使用json数组排序
			// jsonArray.sort(function (a, b) {
			// return a["index"] > b["index"] ? 1 : (a["index"] == b["index"] ? 0 : -1);
			// });
			// $.each(jsonArray, function(d) {
			// var itemJson = jsonArray[d];
			// if(itemJson.hidden == false){
			// var width = itemJson.width;
			// if (width.indexOf("px") == -1) {
			// width = width + "px";
			// }
			// $("#thTitle").append('<th>' + itemJson.title + '</th>');
			// $("#titleTb colgroup").append('<col align="center" style="width:' + width + ';min-width:' + width +
			// ';max-width:' + width + '">');
			// $("#tableData colgroup").append('<col align="center" style="width:' + width + ';min-width:' + width +
			// ';max-width:' + width + '">');
			// thIndex.data.thIndex.push(itemJson.name);
			// }
			// });
		},
		updateRepeativeTaskCount: function (repeativeTaskCountArg, repeativeTaskCountText) {
			if (repeativeTaskCountArg > 0) {
				$("#repeativeTaskCountDiv").show();
				$("#repeativeTaskCountDiv").text(repeativeTaskCountText);
			}
		}
	},
	readTask: function (processInstId, taskInstId) {
		//该方法会被上层调用
		$("#tr-" + taskInstId).removeClass("task-read_no");
	}
};
var setExpansionCookie = function (e) {
	var isIE9 = isIE && (browserVersion == "9.0");
	var browserFlag = $(".awsui-table-group-head").length > 0;
	// 判断所有分组是否全部合并
	if (e != undefined) {
		var boxName = $("#boxName").val();
		parent.workbenchGroupCookie[boxName].expansion = [];
		var userAgent = navigator.userAgent.toLowerCase();
		var browserVersion = (userAgent.match(/.+(?:rv|it|ra|ie)[\/: ]([\d.]+)/) || [])[1];
		var isIE = /msie/.test(userAgent) && !/opera/.test(userAgent);
		$(".awsui-table-group-head").each(function (i, v) {
			if ((e == v && v.className.indexOf("awsui-table-group-collapsed") > -1) || (e != v && v.className.indexOf("awsui-table-group-collapsed") < 0)) {
				parent.workbenchGroupCookie[boxName].expansion.push(v.id);
				if (isIE9) {
					browserFlag = false;
				}
			}
		});
		parent.LoadContent.cookieWorkbenchGroup(parent.workbenchGroupCookie);
	}
	$("#tableData>colgroup").first().show();
	$("#tableData>colgroup").last().hide();
	if (browserFlag && isIE9) {
		$("#tableData>colgroup").first().hide();
		$("#tableData>colgroup").last().show();
	}
};
function replaceWWOpenData(title) {
	if (window.isYijingWechat) {
		title = title.replace(/&lt;&lt;/g,"<<");
		title = title.replace(/&gt;&gt;/g,">>");
		var userNameArr = [];
		var result = title.match(/<<([^>]*)>>/g);
		if (result) {
			for (var item of result) {
				userNameArr.push(item.substring(2, item.length - 2));
			}
		}
		for (var userName of userNameArr) {
			var reg = "/<<" + userName + ">>/g";
			title = title.replace(eval(reg), "<ww-open-data type=\"userName\" style=\"display:inline-block;\" openid=\"" + userName + "\"></ww-open-data>")
		}
		var deptNameArr = [];
		var result = title.match(/\[\[([^\]]*)\]\]/g);
		if (result) {
			for (var item of result) {
				deptNameArr.push(item.substring(2, item.length - 2));
			}
		}
		for (var deptName of deptNameArr) {
			var reg = "/\\[\\[" + deptName + "\\]\\]/g";
			title = title.replace(eval(reg), "<ww-open-data type=\"departmentName\" style=\"display:inline-block;\" openid=\"" + deptName + "\"></ww-open-data>")
		}
		console.log(title);
	}
	return title;
}

