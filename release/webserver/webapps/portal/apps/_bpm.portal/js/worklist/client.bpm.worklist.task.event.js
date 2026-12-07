$(document).ready(function () {
	// 设置内容框中数据列表的高度
	$(window).resize(function () {
		var ContentH = $(window).height() - $("#titleTb").height() - $("#table-bottom").height() - 50;
		$("#listDiv").css("height", ContentH + "px");
		$("#dataList").css("width", $(window).width() - $("#navDiv").width());
		$("#dataForm").css("width", $(window).width() - $("#navDiv").width());
		WorklistUISetting.setScrollPage();
	});
	// 设置表格数据栏的高度
	WorklistUISetting.setTableHeight();
	WorklistUISetting.setScrollPage();
	// 隐藏搜索框
	$(document).click(function (event) {
		// 隐藏div的方法
		$("#processSearchTable", parent.document).css("display", "none");
		$("#processMenu", parent.document).css("display", "none");
	});
});
var WorklistUISetting = {
	setScrollPage: function () {
		var obj = document.getElementById("listDiv");
		if (obj.scrollHeight > obj.clientHeight) {
			if (navigator.userAgent.indexOf("Firefox") > 0 || navigator.userAgent.indexOf("MSIE") > 0) {
				$(".th-last").css("padding-right", "20px");
			} else {
				$(".th-last").css("padding-right", obj.offsetWidth - obj.scrollWidth + 5);
			}
		} else {
			$(".th-last").css("padding-right", "5px");
		}
	},
	setTableHeight: function () {
		var ContentH = $(window).height() - $("#titleTb").height() - $("#table-bottom").height() - 50;
		$("#listDiv").css("height", ContentH + "px");
	}
};
var WorklistTaskEvent = {
	// 取消冒泡
	stopPropagation: function () {
		var e = arguments.callee.caller.arguments[0] || event;
		// 若省略此句，下面的e改为event，IE运行可以，但是其他浏览器就不兼容
		if (e && e.stopPropagation) {
			// this code is for Mozilla and Opera
			e.stopPropagation();
		} else if (window.event) {
			// this code is for IE
			window.event.cancelBubble = true;
		}
	},
	// 删除选中的任务
	deleteTask: function (form) {
		var selectList = WorklistTaskEvent.getCheckTaskList();
		if (selectList == '') {
			$.simpleAlert(deleteWarning, "info");
			return false;
		} else {
			var options = {
				title: tips,
				content: deleteSure,
				onConfirm: function () {
					awsui.ajax.request({
						type: "POST",
						url: "./jd",
						dataType: "json",
						loading: true,
						loadingText: "",
						data: {
							cmd: "CLIENT_BPM_WORKLIST_TASK_REMOVE",
							sid: frmMain.sid.value,
							processGroupId: frmMain.processGroupId.value,
							ids: selectList,
							owner: parent.owner,
							title: parent.title,
							begin: parent.searchTimeStart,
							end: parent.searchTimeEnd
						},
						success: function (data) {
							WorklistDataEvent.util.updateNoreadTaskCount(data.data.noread);
							pageNumGlobal = Math.ceil(data.data.total / limit);
							if (awsui.ajax.ok(data) || (data.result === 'warning' && data.data.refresh === true)) {
								// 刷新数据
								parent.WorklistContentEvent.contentEvent.refreshTask();
							}
						}
					});
				},
				onCancel: function () {
				}
			};
			$.confirm(options);
		}
	},
	// 选中或者取消选中一条任务
	checkTask: function () {
		$(".task .awsui-checkbox").on("ifChecked", function () {
			var flag = false;
			var length = $(".task .awsui-checkbox:enabled").length - 1;
			if (length == -1)
				return;
			$(".check-group").prop("checked", true);
			$(".check-group").check("update");
			$(".task .awsui-checkbox:enabled").each(function (i, v) {
				// 判断标题check是否勾选
				if (!$(v).prop("checked")) {
					$(".check-group").prop("checked", false);
					$(".check-group").check("update");
				} else {
					flag = true;
				}
				if (i == length) {
					if (flag) {
						$('#deleteButton', parent.document).show();
					}
				}
			});
		});
		$(".task .awsui-checkbox:enabled").on("ifUnchecked", function () {
			var flag = false;
			var length = $(".task .awsui-checkbox:enabled").length - 1;
			if (length == -1)
				return;
			$(".check-group").prop("checked", false);
			$(".check-group").check("update");
			$(".task .awsui-checkbox:enabled").each(function (i, v) {
				// 判断标题check是否勾选
				if ($(v).prop("checked")) {
					isBatchComplete = true;
					isRemove = true;
					flag = true;
					if ($(v).attr("isbatchcomplete") == "false")
						isBatchComplete = false;
					if ($(v).attr("isremove") == "false")
						isRemove = false;
				}
				if (i == length) {
					if (!flag) {
						$('#deleteButton', parent.document).hide();
					}
				}
			});
		});
	},
	// 全选或者不全选
	checkAllTask: function () {
		$(".check-group").off("ifChecked").on("ifChecked", function () {
			$(".task .awsui-checkbox:enabled").each(function () {
				$(this).check("option", "checked", true);
			});
		});
		$(".check-group").off("ifUnchecked").on("ifUnchecked", function () {
			$(".task .awsui-checkbox:enabled").each(function () {
				$(this).check("option", "checked", false);
			});
		});
	},
	// 获取选中check数据
	getCheckTaskList: function () {
		var x = "";
		$(".task .awsui-checkbox:enabled").each(function (i, v) {
			if (v.checked) {
				x = (x + " " + v.value);
			}
		});
		if (x != '') {
			var arr = x.split(' ');
			arr.shift();
			// 去除第一个空格
			x = arr.join(' ');
		}
		return x;
	},
	// 按钮-新建
	createProcessInst: function (processGroupId, processDefId, taskOpenType, isQuickStart) {
		var openWin = function (url) {
			if ($.browser.isIE8) {
				window.open(url, 'newInstwindow', 'width=' + (screen.availWidth - 15) + ',height=' + (screen.availHeight - 60) + ',location=no,menubar=no,toolbar=no,status=no,directories=no,scrollbars=yes,resizable=yes');
			} else {
				window.open(url, url);
			}
		};
		awsui.ajax.request({
			type: "POST",
			url: "./w",
			data: {
				cmd: "CLIENT_BPM_WORKLIST_PROCESSINST_CREATE_AJAX_PREPAGE",
				sid: $("#sid").val(),
				processGroupId: processGroupId,
				processDefId: processDefId
			},
			success: function (url) {
				if (taskOpenType == "_blank") {
					openWin(url);
				} else {
					if (parent.newProcessInstOpenStyle == 'inner') {
						scrollTop = $("#listDiv").scrollTop();
						// 表单页面高度、左右边距设置
						var ContentH = $(window).height();
						$("#dataForm").css("height", ContentH + "px");
						$("#dataForm").css("width", $("#contentDiv").width() + "px");
						$("#dataForm").css("right", $("#contentDiv").width() + "px");
						$("#dataList").hide();
						$("#dataForm").show();
						$("#dataForm").css("top", '0px');
						$("#dataForm").animate({
							right: "0px"
						}, 500);
						var p = '';
						p += '<html>';
						p += '<head>';
						p += '<title>loading...</title>';
						p += '<meta http-equiv="Content-Type" content="text/html; charset=UTF-8">';
						p += '<body style="overflow:hidden;">';
						p += '<p>&nbsp;</p>';
						// p += '<p align="center"><img src="../commons/img/waiting.gif" style="width:40px;"></p>';
						p += '<p>&nbsp;</p>';
						p += "<form style='display: none;' action='./w' method='post' target='_self' id='create_process_form'>";
						var url2 = url.substring(url.indexOf("?") + 1);
						var params = url2.split("&");
						for (var i = 0; i < params.length; i++) {
							var param = params[i];
							var param2 = param.split("=");
							p += "<textarea name='" + param2[0] + "' id='" + param2[0] + "' >" + param2[1] + "</textarea>";
						}
						p += "</form>";
						p += '</body>';
						p += '</html>';
						var doc = document.getElementById("formFrame").contentWindow.document;
						doc.write(p);
						setTimeout(function () {
							document.getElementById("formFrame").contentWindow.document.getElementById('create_process_form').submit();
						}, 2);
						// 切换页面显示
						$('#toolbar.awsui-toolbar', parent.document).hide();
					} else if (parent.newProcessInstOpenStyle == 'newwindow') {
						openWin(url)
					}
				}
			},
			complete: function () {
				//请求完成，关闭WorklistContentEvent.contentEvent.createProcessInst打开的模式alert
				parent.$.simpleAlert("close");
			}
		});
	},
	// 通过标题打开任务
	openTask: {
		showTaskPage: function (processInstId, taskInstId, openState, boxType, taskOpenType) {
			var openTask = function (processInstId, taskInstId, openState, boxType, taskOpenType) {
				var url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_BPM_FORM_MAIN_PAGE_OPEN" + "&processInstId=" + processInstId + "&taskInstId=" + taskInstId + "&openState=" + openState;
				var openWin = function () {
					if ($.browser.isIE8) {
						var param = 'width=' + (screen.availWidth - 15) + ',height=' + (screen.availHeight - 60) + ',location=no,menubar=no,toolbar=no,status=no,directories=no,scrollbars=yes,resizable=yes';
						window.open(url, taskInstId.replace(/-/g, ""), param);
					} else {
						window.open(url, taskInstId.replace(/-/g, ""));
					}
				};
				if (taskOpenType == "_blank") {
					openWin();
				} else {
					if (parent.newProcessInstOpenStyle == 'inner') {
						scrollTop = $("#listDiv").scrollTop();
						// 表单页面高度、左右边距设置
						// 切换
						$('#toolbar.awsui-toolbar', parent.document).hide();
						$("#dataForm").css("right", $("#contentDiv").width() + "px");
						WorklistTaskEvent.openTask.switchPage();
						$("#dataForm").animate({
							right: "0px"
						}, 500, function () {
							$("#formFrame").attr('src', url);
						});
					} else if (parent.newProcessInstOpenStyle == 'newwindow') {
						openWin();
					} else {
						$.simpleAlert(无效的打开方式);
					}
				}
			};
			if (taskInstId.length > 0) {
				openTask(processInstId, taskInstId, openState, boxType, taskOpenType);
			} else {
				awsui.ajax.request({
					type: "POST",
					url: "./jd",
					dataType: "json",
					data: {
						cmd: "CLIENT_BPM_WORKLIST_TASK_GET_TASKINSTID",
						sid: $("#sid").val(),
						processInstId: processInstId,
						extendParam: "{}"
					},
					ok: function (rs) {
						taskInstId = rs.data.taskInstId;
						if (taskInstId != "") {
							openTask(processInstId, rs.data.taskInstId, openState, boxType, taskOpenType);
						} else {
							$.simpleAlert(任务实例不存在);
						}
					}
				});
			}
		},
		switchPage: function () {
			var ContentH = $(window).height();
			$("#dataForm").css("height", ContentH + "px");
			$("#dataForm").css("width", $("#contentDiv").width() + "px");
			$("#dataForm").css("top", '0px');
			$("#dataList").hide();
			$("#dataForm").show();
		}
	},
	// 从表单页面返回任务列表页面
	returnTaskListPage: function () {
		try {
			var officeObj = $("#formFrame").contents().find("#iweboffice");
			if (officeObj.length > 0) {
				var parentTable = officeObj.parents("#table_container");
				if (parentTable.length > 0) {
					var parentCon = $(parentTable[0]).parent();
					if (parentCon.hasClass('aws-form-ux-tab-item') && parentCon.hasClass("show")) {
						$(officeObj).css({
							"position": "absolute",
							"top": "-1500",
							"left": "-1000"
						});
						if (officeObj.parent() && officeObj.parent().hasClass("required")) {
							officeObj.parent().hide();
						}
					}
				}
			}
		} catch (e) {
		}
		var gotoList = function () {
			$('#toolbar.awsui-toolbar', parent.document).show();
			$('#taskReturnButton', parent.document).hide();
			$("#dataForm").hide();
			$("#formFrame").get(0).contentWindow.location = "../commons/wait.htm";
			$("#dataList").show();
			// 数据列表总左至右滑动显示效果
			$("#dataList").css("width", $("#contentDiv").width() + "px");
			$("#dataList").css("right", "-" + $("#contentDiv").width() + "px");
			$("#dataList").css("top", '0px');
			$("#dataList").animate({
				right: "0px"
			}, 500, function () {
				parent.WorklistContentEvent.contentEvent.refreshTask();
			});
			$("#listDiv").animate({
				scrollTop: scrollTop
			}, 1000);
		};
		var flag = false;
		try {
			flag = window.frames["formFrame"].contentWindow.AWSFormUtil.checkModifyState();
		} catch (e) {
			try {
				flag = window.frames["formFrame"].AWSFormUtil.checkModifyState();
			} catch (e) {
			}
		}
		if (flag == false) {// 都已经保存
			gotoList();
		} else {
			var msg = 如果离开本页面所做的更改将会丢失;
			var messConfirm = function () {
				gotoList();
			};
			var messCancel = function () {
				try {
					var officeObj = $("#formFrame").contents().find("#iweboffice");
					if (officeObj.length > 0) {
						var parentTable = officeObj.parents("#table_container");
						if (parentTable.length > 0) {
							var parentCon = $(parentTable[0]).parent();
							if (parentCon.hasClass('aws-form-ux-tab-item') && parentCon.hasClass("show")) {
								$(officeObj).css({
									"position": "",
									"top": "",
									"left": ""
								})
								if (officeObj.parent() && officeObj.parent().hasClass("required")) {
									officeObj.parent().show();
								}
							}
						}
					}
				} catch (e) {
				}
			};
			if ($(".confirm-window").length > 0) {
				return;
			}
			awsui.MessageBox.confirm(提示, msg, messConfirm, messCancel);
		}
	},
	// 已办任务/发出任务--跟踪
	openTrack: function (processInstId, trackOpenStyle) {
		var isSupportCanvas = !!document.createElement('canvas').getContext;
		var url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_BPM_FORM_TRACK_OPEN" + "&processInstId=" + processInstId + "&supportCanvas=" + isSupportCanvas;
		if (trackOpenStyle == 'inner') {// 窗口内切换页面e
			$('#taskReturnButton', parent.document).show();
			scrollTop = $("#listDiv").scrollTop();
			// 表单页面高度、左右边距设置
			// 切换
			$('#toolbar.awsui-toolbar', parent.document).hide();
			$("#dataForm").css("right", $("#contentDiv").width() + "px");
			WorklistTaskEvent.openTask.switchPage();
			$("#dataForm").animate({
				right: "0px"
			}, 500);
			$("#formFrame").get(0).contentWindow.location = url;
		} else {
			var windowName = processInstId.replace(/\-/g, "");
			var param = 'left=0,top=0,width=' + (screen.availWidth - 15) + ',height=' + (screen.availHeight - 60) + ',location=no,menubar=no,toolbar=no,status=no,directories=no,scrollbars=yes,resizable=no';
			if (trackOpenStyle == 'newwindow') {// 新窗口打开
				window.open(url, windowName, param);
			} else if (trackOpenStyle == 'newTab') {
				if ($.browser.isIE8) {
					win = window.open(url, windowName, param);
				} else {
					win = window.open(url, windowName);
				}
			}
		}
		// 取消冒泡
		var e = arguments.callee.caller.arguments[0] || event;
		if (e && e.stopPropagation) {
			e.stopPropagation();
		} else if (window.event) {
			window.event.cancelBubble = true;
		}
	},
	// 已办任务--收回
	openRevoke: function (taskInstId, taskTitle) {
		enableAll();
		$("#undoTaskId").val(taskInstId);
		$("#undoTaskTitle").val(taskTitle);
		$("#undoTask").dialog({
			title: 收回,
			model: true,
			onClose: function () {
				$("#undoReason").val('');
			}
		});
		// $.simpleAlert(你选中了已办任务收回, "info");
		// 取消冒泡
		var e = arguments.callee.caller.arguments[0] || event;
		if (e && e.stopPropagation) {
			e.stopPropagation();
		} else if (window.event) {
			window.event.cancelBubble = true;
		}
	},
	cancelRevoke: function () {
		$('#undoTask').dialog('close');
		$("#undoReason").val('');
	},
	okRevoke: function () {
		disableAll();
		var time = 2000;
		var undoReason = $("#undoReason").val();
		var taskInstId = $("#undoTaskId").val();
		if (undoReason == "") {
			$.simpleAlert(收回原因不允许为空, "info", time);
			enableAll();
			return;
		}
		awsui.ajax.request({
			type: "POST",
			url: "./jd",
			dataType: "json",
			alert: false,
			data: {
				cmd: "CLIENT_BPM_WORKLIST_TASK_UNDO",
				sid: $("#sid").val(),
				taskInstId: taskInstId,
				undoReason: undoReason
			},
			alert: false,
			ok: function (data) {
				$('#undoTask').dialog('close');
				$("#undoReason").val('');
				enableAll();
				$.simpleAlert("操作成功", "ok", {
					callback: function () {
						// 刷新数据
						if (parent.WorklistContentEvent != null) {
							parent.WorklistContentEvent.contentEvent.refreshTask();
						} else if ($grid != null) {
							// dw刷新
							$grid.awsGrid("refreshDataAndView");
						}
					}
				});
			},
			err: function (r) {
				$.simpleAlert(r.data.desc, "info");
				enableAll();
			}
		});
	},
	// 发出任务--邮件催办
	pressCall: function (processInstId) {
		var options = {
			title: 催办,
			content: 确认要催办当前的办理者吗,
			onConfirm: function () {
				awsui.ajax.request({
					type: "POST",
					url: "./jd",
					dataType: "json",
					data: {
						cmd: "CLIENT_BPM_WORKLIST_PROCESS_REMINDERS",
						sid: $("#sid").val(),
						processInstId: processInstId,
						type: "email"
					},
					success: function (data) {
					}
				});
			},
			onCancel: function () {
			}
		};
		$.confirm(options);
		// 取消冒泡
		var e = arguments.callee.caller.arguments[0] || event;
		if (e && e.stopPropagation) {
			e.stopPropagation();
		} else if (window.event) {
			window.event.cancelBubble = true;
		}
	},
	// 发出任务--短信催办
	pressCallSMS: function () {
		$.simpleAlert(你选中了发出任务短信催办, "info");
		// 取消冒泡
		var e = arguments.callee.caller.arguments[0] || event;
		if (e && e.stopPropagation) {
			e.stopPropagation();
		} else if (window.event) {
			window.event.cancelBubble = true;
		}
	},
	// 发出任务--撤销
	openRevocation: function (processInstId, processTitle) {
		$("#revocationProcessInstId").val(processInstId);
		$("#revocationProcessTitle").val(processTitle);
		awsui.ajax.request({
			type: "POST",
			url: "./jd",
			dataType: "json",
			data: {
				cmd: "CLIENT_BPM_TASK_CHECK_OPERATION",
				sid: $("#sid").val(),
				processInstId: processInstId,
				taskInstId: "",
				op: "REVOCATION"
			},
			ok: function (r) {
				$("#revocationProcess").dialog({
					title: 撤销,
					model: true,
					onClose: function () {
						$("#revocationReason").val('');
					}
				});
			}
		});
		// 取消冒泡
		var e = arguments.callee.caller.arguments[0] || event;
		if (e && e.stopPropagation) {
			e.stopPropagation();
		} else if (window.event) {
			window.event.cancelBubble = true;
		}
	},
	// 撤销操作的返回
	cancelRevocation: function () {
		$('#revocationProcess').dialog('close');
		$("#revocationReason").val('');
	},
	// 撤销操作的确定
	okRevocation: function () {
		$('#BTN_Default_Action').parent().find('button').attr('disabled', 'disabled');
		var time = 2000;
		var revocationReason = $("#revocationReason").val();
		var processInstId = $("#revocationProcessInstId").val();
		if ($.trim(revocationReason).length < 1) {
			$.simpleAlert(撤销原因不允许为空, "info", 1000, {
				model: true
			});
			$('#BTN_Default_Action').parent().find('button').removeAttr('disabled');
			return false;
		}
		awsui.ajax.request({
			type: "POST",
			url: "./jd",
			dataType: "json",
			data: {
				cmd: "CLIENT_BPM_WORKLIST_PROCESS_REVOCATION",
				sid: $("#sid").val(),
				processInstId: processInstId,
				revocationReason: revocationReason
			},
			success: function (data) {
				$('#BTN_Default_Action').parent().find('button').removeAttr('disabled');
				if (awsui.ajax.ok(data)) {
					$('#revocationProcess').dialog('close');
					$("#revocationReason").val('');
					// 刷新数据
					if (parent.WorklistContentEvent != null) {
						parent.WorklistContentEvent.contentEvent.refreshTask();
					} else if ($grid != null) {
						// dw刷新
						$grid.awsGrid("refreshDataAndView");
					}
				}
			},
			error: function () {
				$('#BTN_Default_Action').parent().find('button').removeAttr('disabled');
			}
		});
	}
};
