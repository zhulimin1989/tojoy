var scrollTop = 0;
$(document).ready(function () {
	//显示第一页的数据
	WorklistDataEvent.showTableData(taskData);
});
var WorklistDataEvent = {
	// 显示查看页的数据 data是后台获取的分页数据
	showTableData: function (data) {
		$.simpleAlert(parent.正在加载数据请稍候, "loading");
		//清空表格数据
		$("#tableData>tbody").html("");
		var length = data.length - 1;
		$("#noDataTip").remove();
		sumData = data[length].sumData;
		pageNumGlobal = Math.ceil(sumData / limit);
		//更新待办未读任务
		WorklistDataEvent.util.updateNoreadTaskCount(data[length].noReadTaskCount);
		if (length == 0) {
			$("#listDiv").append('<div id="noDataTip" class="apps-no-record">' + 暂无记录 + '</div>');
			$.simpleAlert("close");
			return;
		}
		if ('2' == boxType) {
			WorklistDataEvent.showDataByType.getMyTask(data, data[length].user, length);
		} else if ('5' == boxType) {
			//更新过滤条数
			WorklistDataEvent.util.updateRepeativeTaskCount(data[length].repeativeTaskCount, data[length].repeativeTaskCountText);
			WorklistDataEvent.showDataByType.getHistoryTask(data, length);
		} else if ('1' == boxType) {
			WorklistDataEvent.showDataByType.getSendTask(data, length);
		}
		//遍历数据至表格后重新设置表头
		WorklistUISetting.setScrollPage();
		$.simpleAlert("close");
	},
	showDataByType: {
		//遍历待办任务以表格形式展示
		getMyTask: function (data, user, length) {
			var boxType = $("#boxType").val();
			var processGroupId = $("#processGroupId").val();
			for (var i = 0; i < length; i++) {
				var task = data[i][0];
				var taskData = data[i][1].data;
				//未读任务样式“icon-read_no”,已读没有样式
				var Noread = task.readTime == '' ? ' task-read_no' : '';
				//样式-任务实例状态
				var activityType = task.activityType;
				var controlState = ' row-controlstate-' + (task.processGroupId == processGroupId ? task.controlState : "callActivity");//如果不在同一个流程组，则是子流程
				//委托任务:task-wt;一般任务无样式
				var taskType = user != task.target && task.claimType == 0 && activityType == 'userTask' ? ' task-wt' : '';
				var title = taskData.i18nTitle;
				var ownerUid = task.owner.split("|")[0];
				var ownerName = task.owner.split("|")[1];
				title = title.replace(/"/g, '&quot');
				var taskTitle = taskData.i18nTitle;
				if (taskData.newTitle != "") {
					taskTitle = taskData.newTitle;
				}
				if (task.processGroupId != processGroupId) {//说明不在同一个流程组
					title += "<br/>" + 点击打开子流程任务;
				}
				var taskOpenType = taskData.taskOpenType;
				var wtTaskTitle = taskType != '' ? 'title="<b>' + $('<span/>').text(title).html() + '</b></br>' + 此任务是由委托人 + '[' + taskData.targetName + ']' + 委托的任务 + '"' : 'title="' + $('<span/>').text(title).html() + '"';
				//var wtTaskTitle = taskType != '' ? 'title="' + 此任务是由委托人 + '[' + taskData.targetName + ']' + 委托的任务 + '"' : '';
				var onclick = "WorklistTaskEvent.openTask.showTaskPage('" + task.processInstId + "','" + task.id + "','" + task.state + "'," + boxType + ",'" + taskOpenType + "');return true;";
				var stateSpan = '<span class="stateicon icon_taskstate_' + task.state + '" title="' + WorklistDataEvent.util.getTaskStateStr(task.state) + '"></span>';
				stateSpan = task.claimType != 0 && task.target == "" ? '<span class="stateicon icon_taskstate_pool" title="' + WorklistDataEvent.util.getTaskStateStr("pool") + '"></span>' : stateSpan;
				var prioritySpan = '<span class="icon-16 icon-priority' + task.priority + '" title="' + WorklistDataEvent.util.getTaskPriorityStr(task.priority) + '"></span>';
				var check = function (event) {
					event.cancelBubble = true;
					event.preventDefault();
					event.stopPropagation();
					if (event && event.stopPropagation) {
						event.cancelBubble = true;
					} else {
						event.defaultPrevented();
						event.stopPropagation();
					}
					return false;
				};
				var beginTime = task.beginTime.split("|");
				$('#tableData').append('<tr id="tr' + i + '" class="tdata' + controlState + Noread + taskType + '"></tr>');
				//数据
				$('#tr' + i).append('<td class="task task-num task-index" align="center">' + parseInt(i + 1) + '</td>');
				//判断该任务是否允许删除
				if (taskData.isDraftRemove && task.parentTaskInstId == '00000000-0000-0000-0000-000000000000' && task.state == 1) {
					$('#tr' + i).append('<td class="task task-num" align="center" ><input class="awsui-checkbox" type="checkbox" value="' + task.id + '"/></td>');
				} else {
					if (parent.displayCheckBox) {
						$('#tr' + i).append('<td class="task task-num" align="center" ><input class="awsui-checkbox" type="checkbox" value="" disabled="disabled"/></td>');
					} else {
						$('#tr' + i).append('<td class="task task-num" align="center" ></td>');
					}
				}
				//!!!!如果屏蔽，只设置 isPingBi = true
				var newLink = " <a onclick=\"window.open('http://localhost:3000/#/?processInstId=" + task.processInstId + "&taskInstId=" + task.id + "&openState=" + task.state + "');return false;\" style='color:red'><i>新流程运行测试</i></a>";
				var oldLink = " <a onclick=\"window.open('./w?sid=" + $("#sid").val() + "&cmd=CLIENT_BPM_FORM_MAIN_PAGE_OPEN&processInstId=" + task.processInstId + "&taskInstId=" + task.id + "&openState=" + task.state + "&extParam=" + encodeURIComponent("{old:true}") + "');return false;\" style='color:red'><i>旧版本模拟运行</i></a>";
				var pcFormLink = " <a onclick=\"window.open('http://localhost:3000/runtime-pc/index.html?processInstId=" + task.processInstId + "&taskInstId=" + task.id + "&openState=" + task.state + "');return false;\" style='color:blue'><i>PC表单测试</i></a>";
				var mobileFormLink = " <a onclick=\"window.open('http://localhost:3000/runtime-mobile/index.html?processInstId=" + task.processInstId + "&taskInstId=" + task.id + "&openState=" + task.state + "');return false;\" style='color:green'><i>移动表单测试</i></a>";
				$('#tr' + i).append('<td class="task task-owner" align="center" onclick="' + onclick + '"><span userid="' + ownerUid + '" class="awsui-user-profile owner">' + ownerName + '</span></td>');
				$('#tr' + i).append('<td class="task task-title ' + taskType + '" onclick="' + onclick + '">' + prioritySpan + stateSpan + '<span class="navBox" ' + wtTaskTitle + '>' + taskTitle + oldLink + newLink + pcFormLink + mobileFormLink + '</span></td>');
				$('#tr' + i).append('<td class="task task-date" align="center" onclick="' + onclick + '"><span title="' + beginTime[0] + '">' + beginTime[1] + '</span></td>');
				$('#tr' + i).append('<td class="task task-date" align="center">' + WorklistDataEvent.util.getDistanceDay(task.dueTime, task.delayTimes, taskData.currentTimeMillis) + '</td>');
			}
			$(".task .awsui-checkbox").check();
			WorklistTaskEvent.checkAllTask();
			WorklistTaskEvent.checkTask();
		},
		//遍历已办任务以表格形式展示现在是这样，
		getHistoryTask: function (data, length) {
			var boxType = $("#boxType").val();
			var trackOpenStyle = data[data.length - 1].trackOpenStyle;
			for (var i = 0; i < length; i++) {
				var task = data[i][0];
				var taskData = data[i][1].data;
				//任务状态
				var controlState = ' row-controlstate-' + task.controlState;
				//样式-任务实例状态    委托任务:task-wt;一般任务无样式
				var taskType = task.delegateUser != "" ? " task-wt" : "";
				var title = task.title;
				title = title.replace(/"/g, '&quot');
				var taskOpenType = taskData.taskOpenType;
				var ownerUid = task.owner.split("|")[0];
				var ownerName = task.owner.split("|")[1];
				// var wtTaskTitle = taskType == " task-wt" ? 'title="<b>' + $('<span/>').text(title).html() + '</b><br/>' + 此任务已由代理人 + '[' + taskData.delegateUserName + ']' + 处理完成 + '"' : 'title="' + $('<span/>').text(title).html() + '"';
				var wtTaskTitle = taskType == " task-wt" ? 'title="' + 此任务已由代理人 + '[' + taskData.delegateUserName + ']' + 处理完成 + '"' : '';
				var stateSpan = '<span class="stateicon icon_taskstate_' + task.state + '" title="' + WorklistDataEvent.util.getTaskStateStr(task.state) + '"></span>';
				stateSpan = task.claimType != 0 && task.target == "" ? '<span class="stateicon icon_taskstate_pool" title="' + WorklistDataEvent.util.getTaskStateStr("pool") + '"></span>' : stateSpan;
				var prioritySpan = '<span class="icon-16 icon-priority' + task.priority + '" title="' + WorklistDataEvent.util.getTaskPriorityStr(task.priority) + '"></span>';
				var onclick = "WorklistTaskEvent.openTask.showTaskPage('" + task.processInstId + "','" + task.id + "','2'," + boxType + ",'" + taskOpenType + "');return true;";
				var track = '<a onclick="WorklistTaskEvent.openTrack(\'' + task.processInstId + '\',\'' + trackOpenStyle + '\');return false;"><span class="icon-16 icon-track" title="' + titleTrack + '"></span></a>';
				var isTrack = taskData.isTrack;
				if (isTrack == false) {
					track = "";
				}
				var revoke = taskData.isCancelTask == false ? "" : '<a onclick="WorklistTaskEvent.openRevoke(\'' + task.id + '\',\'' + title + '\');return false;"><span class="icon-16 icon-revoke" title="' + titleRevoke + '"></span></a>';
				var executeCostTime = WorklistDataEvent.util.getCostTimeStr(task.executeCostTime, true);//task.beginTime);
				var state = WorklistDataEvent.util.getControlstateStr(task.controlState);
				var endTime = task.endTime.split("|");
				$('#tableData').append('<tr id="tr' + i + '" class="tdata' + controlState + taskType + '" onclick="' + onclick + '"></tr>');
				$('#tr' + i).append('<td class="task task-num task-index" align="center">' + parseInt(i + 1) + '</td>');
				$('#tr' + i).append('<td class="task task-owner" align="center"><span userid="' + ownerUid + '" class="awsui-user-profile owner">' + ownerName + '</span></td>');
				var taskTitle = task.title;
				if (taskData.newTitle != "") {
					taskTitle = taskData.newTitle;
				}
				$('#tr' + i).append('<td class="task task-title">' + prioritySpan + stateSpan + '<span class="navBox" ' + wtTaskTitle + '>' + taskTitle + '</span></td>');
				$('#tr' + i).append('<td class="task task-date" align="center"><span title="' + endTime[0] + '">' + endTime[1] + '</span></td>');
				$('#tr' + i).append('<td class="task task-date" align="center" >' + executeCostTime + '</td>');
				$('#tr' + i).append('<td class="task task-owner" align="center">' + state + '</td>');
				$('#tr' + i).append('<td class="task task-num" align="center">' + track + '</td>');
				$('#tr' + i).append('<td class="task task-num" align="center">' + revoke + '</td>');
			}
		},
		//遍历发起任务以表格形式展示
		getSendTask: function (data, length) {
			var boxType = $("#boxType").val();
			var trackOpenStyle = data[data.length - 1].trackOpenStyle;
			for (var i = 0; i < length; i++) {
				var task = data[i][0];
				var isRevocation = data[i][1].data.revocation;
				var isShortProcess = data[i][1].data.shortProcess;
				var taskId = data[i][1].data.taskId;
				var isTrack = data[i][1].data.isTrack;
				var processInstId = task.id;
				var title = task.title;
				title = title.replace(/"/g, '&quot');
				var taskOpenType = data[i][1].data.taskOpenType;
				//var trClass = (taskId == ""|| isShortProcess)? "row-controlstate-delete" : "tdata";
				var trClass = (isShortProcess) ? "row-controlstate-delete" : "tdata";
				var onclick = (isShortProcess) ? "" : "WorklistTaskEvent.openTask.showTaskPage('" + processInstId + "','" + taskId + "','2'," + boxType + ",'" + taskOpenType + "');return true;";
				var track = '<a onclick="WorklistTaskEvent.openTrack(\'' + processInstId + '\',\'' + trackOpenStyle + '\');return false;"><span class="icon-16 icon-track" title="' + titleTrack + '"></span></a>';
				if (isTrack == false) {
					track = "";
				}
				var email = task.end || isShortProcess ? "" : '<a onclick="WorklistTaskEvent.pressCall(\'' + processInstId + '\');return false;" href=""><span class="awsui-iconfont" title="' + titleNotify + '">&#59167;</span></a>';
				var sms = task.end || (taskId == "" || isShortProcess) || !data[length].isHaveSMS ? "" : '&nbsp&nbsp<a onclick="WorklistTaskEvent.pressCallSMS();return false;" href=""><span class="icon-16 icon-sms" title="' + titleSMS + '"></span></a>';
				sms = "";//暂时关闭催办
				var lock = '<a><span class="icon-16 icon-lock" title="' + titleLock + '"></span></a>';
				//撤销栏-不能撤销
				var revocation = '<a onclick="WorklistTaskEvent.openRevocation(\'' + processInstId + '\',\'' + title + '\');return false;"><span class="icon-16 icon-revocation" title="' + titleRevocation + '"></span></a>';
				var revocationSpan = (task.end == true || !isRevocation) ? lock : revocation;
				var createTime = task.createTime.split("|");
				$('#tableData').append('<tr id="tr' + i + '" class="' + trClass + '" onclick="' + onclick + '"></tr>');
				$('#tr' + i).append('<td class="task task-num" align="center">' + parseInt(i + 1) + '</td>');
				$('#tr' + i).append('<td class="task task-title" ><span class="navBox" title="' + $('<span/>').text(title).html() + '">' + task.title + '</span></td>');
				$('#tr' + i).append('<td class="task task-date" align="center" ><span title="' + createTime[0] + '">' + createTime[1] + '</span></td>');
				$('#tr' + i).append('<td class="task task-num" align="center">' + track + '</td>');
				$('#tr' + i).append('<td class="task task-owner" align="center">' + email + sms + '</td>');
				$('#tr' + i).append('<td class="task task-num" align="center">' + revocationSpan + '</td>');
			}
		}
	},
	//模糊搜索 --确定
	searchData: function (owner, dataTitle, searchTimeStart, searchTimeEnd, start, refreshFlag, iobd, ior, ios, ioc, extObj) {
		$.simpleAlert("", "loading");
		awsui.ajax.request({
			type: "POST",
			url: "./jd",
			dataType: "json",
			data: {
				cmd: "CLIENT_BPM_WORKLIST_TASK_SRAECH",
				sid: frmMain.sid.value,
				appId: parent.$("#appId").val(),
				boxType: frmMain.boxType.value,
				processGroupId: frmMain.processGroupId.value,
				start: start,
				limit: limit,
				owner: owner,
				title: dataTitle,
				begin: searchTimeStart,
				end: searchTimeEnd,
				iobd: iobd,
				ior: ior,
				ios: ios,
				ioc: ioc,
				extObj: awsui.encode(extObj || {})
			},
			success: function (data) {
				if (data != '') {
					WorklistDataEvent.showTableData(data);
					if (refreshFlag) {
						$("#Pagination").html("");
						pagination.loadPagination(parent.currentpage);
					}
				}
			},
			complete: function () {
				$.simpleAlert("close");
			}
		});
	},
	util: {
		dataTip: function (data) {
			if (data.result) {
				if (data.result == "error") {
					$.simpleAlert(data.msg, 'error', 2000, {
						model: true
					});
				}
			}
			if (typeof (data) == 'string') {
				if (data.indexOf("<!DOCTYPE") == 0 && data.indexOf(检测用户Session时) > -1) {
					jQuery.simpleAlert(这个用户会话不存在或会话已经断开与服务器的连接将提示您重新登录, "error", 4000);
					setTimeout(function () {
						if (top.actionsoftConsoleMenu == undefined) {
							top.window.location.href = '../';
						} else {
							top.window.location.href = '../console';
						}
					}, 2000);
				} else if (data.indexOf("<!DOCTYPE") == 0 && data.indexOf(可能是服务未启动或网络异常) > -1) {
					jQuery.simpleAlert('Web' + 向服务建立连接时失败可能是服务未启动或网络异常将提示您重新登录, "error", 4000);
					setTimeout(function () {
						if (top.actionsoftConsoleMenu == undefined) {
							top.window.location.href = '../';
						} else {
							top.window.location.href = '../console';
						}
					}, 2000);
				}
			}
		},
		//获取待办未读任务
		updateNoreadTaskCount: function (noReadTaskCount) {
			if (noReadTaskCount == 0) {
				$(".operation", parent.document).hide();
				$(".operation-simple", parent.document).hide();
			} else {
				$(".operation", parent.document).html("" + noReadTaskCount);
				$(".operation", parent.document).show();
				$(".operation-simple", parent.document).html("" + noReadTaskCount);
				$(".operation-simple", parent.document).show();
			}
		},
		//获取已办耗时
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
		//获取已办任务状态国际化title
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
		//获取任务状态国际化title
		getTaskStateStr: function (taskState) {
			var str = {
				1: parent.taskState1,
				2: parent.taskState2,
				3: parent.taskState3,
				4: parent.taskState4,
				9: parent.taskState9,
				11: parent.taskState11,
				pool: parent.pool
			};
			return str[taskState];
		},
		//获取任务优先级国际化title
		getTaskPriorityStr: function (priority) {
			var str = {
				0: parent.priority0,
				1: parent.priority1,
				2: parent.priority2,
				3: parent.priority3
			};
			return str[priority];
		},
		//获取期限
		getDistanceDay: function (dueTime, delayTime, currentTimeMillis) {
			//dueTime为yyyy-MM-dd HH:mm:ss,delayTime为毫秒
			if (delayTime != 0) {//已逾期
				var delayDay = (delayTime / 1000 / 60 / 60 / 24).toFixed(1);
				var title = delayDay + day;
				if (delayDay == 0.0) {
					title = justoverdue;
				}
				return "<span style='color:red;font-weight:bold;' title='" + title + "'>" + overdue + "</span>";
			} else {//未逾期
				if (dueTime && dueTime != '') {
					var dueDate = stringToDate(dueTime.split('|')[0], "yyyy-MM-dd HH:mm:ss");
					var goingOverDueMills = dueDate.getTime() - currentTimeMillis;
					if (goingOverDueMills < 0) {
						return "<span style='color:red;font-weight:bold;'>" + overdue + "</span>";
					}
					goingOverDueMills = goingOverDueMills / 1000;
					var years = (goingOverDueMills > (3600 * 24 * 365)) ? Math.floor(goingOverDueMills / (3600 * 24 * 365)) : 0;//防止很小时间时候出现科学计数法导致错误显示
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
		updateRepeativeTaskCount: function (repeativeTaskCountArg, repeativeTaskCountText) {
			if (repeativeTaskCountArg > 0) {
				$("#repeativeTaskCountDiv").show();
				$("#repeativeTaskCountDiv").text(repeativeTaskCountText);
			}
		}
	}
};

