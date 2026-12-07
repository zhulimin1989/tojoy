var WorklistTEDW = {
	// 取消冒泡
	stopPropagation : function() {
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
	// 已办任务/发出任务--跟踪
	openTrack : function(processInstId) {
		var url = "./w?sid=" + $("#sid").val() + "&cmd=CLIENT_BPM_FORM_TRACK_OPEN" + "&processInstId=" + processInstId;
		if($("#trackOpenStyle").val() ==  "newwindow"){
			openPage(OPEN_TARGET_BLANKWIN, processInstId, "流程跟踪", url);
		}else{
			openPage(OPEN_TARGET_TAB, processInstId, "流程跟踪", url);
		}
	},
	// 已办任务--收回
	openRevoke : function(taskInstId, taskTitle) {
		$("#undoTaskId").val(taskInstId);
		$("#undoTaskTitle").val(taskTitle);
		$("#undoTask").dialog({
			title : "收回",
			model : true,
			onClose : function() {
				$("#undoReason").val('');
			}
		});
		//取消冒泡
		var e = arguments.callee.caller.arguments[0] || event;
		if (e && e.stopPropagation) {
			e.stopPropagation();
		} else if (window.event) {
			window.event.cancelBubble = true;
		}
	},
	cancelRevoke : function() {
		$('#undoTask').dialog('close');
		$("#undoReason").val('');
	},
	okRevoke : function() {
		var time = 2000;
		var undoReason = $("#undoReason").val();
		var taskInstId = $("#undoTaskId").val();

		if (undoReason == "") {
			$.simpleAlert("[收回原因]不允许为空", "info", time);
			return;
		}
		awsui.ajax.request({
			type : "POST",
			url : "./jd",
			dataType : "json",
			data : {
				cmd : "CLIENT_BPM_WORKLIST_TASK_UNDO",
				sid : $("#sid").val(),
				taskInstId : taskInstId,
				undoReason : undoReason
			},
			success : function(data) {
				if (awsui.ajax.ok(data)) {
					$('#undoTask').dialog('close');
					$("#undoReason").val('');
					//dw刷新
					$grid.awsGrid("refreshDataAndView");
				}
			}
		});

	},
	//流程催办， type包含sms(短信)、email（邮件）两种方式
	remind : function(processInstId, type) {
		var options = {
			title : tips,
			content : 确认要催办当前的办理者吗,
			onConfirm : function() {
				awsui.ajax.request({
					type : "POST",
					url : "./jd",
					dataType : "json",
					data : {
						cmd : "com.actionsoft.apps.workbench_process_reminders",
						sid : frmMain.sid.value,
						processInstId : processInstId,
						type : type
					},
					success : function(data) {

					}
				});
			},
			onCancel : function() {
			}
		};
		$.confirm(options);
		//取消冒泡
		var e = arguments.callee.caller.arguments[0] || event;
		if (e && e.stopPropagation) {
			e.stopPropagation();
		} else if (window.event) {
			window.event.cancelBubble = true;
		}
	},
	// 发出任务--撤销
	openRevocation : function(processInstId, processTitle) {
		$("#revocationProcessInstId").val(processInstId);
		$("#revocationProcessTitle").val(processTitle);
		$("#revocationProcess").dialog({
			title : "撤销",
			model : true,
			onClose : function() {
				$("#revocationReason").val('');
			}
		});
		//取消冒泡
		var e = arguments.callee.caller.arguments[0] || event;
		if (e && e.stopPropagation) {
			e.stopPropagation();
		} else if (window.event) {
			window.event.cancelBubble = true;
		}
	},
	//撤销操作的返回
	cancelRevocation : function() {
		$('#revocationProcess').dialog('close');
		$("#revocationReason").val('');
	},
	//撤销操作的确定
	okRevocation : function() {
		var time = 2000;
		var revocationReason = $("#revocationReason").val();
		var processInstId = $("#revocationProcessInstId").val();
		if (revocationReason.trim().length < 1) {
			$.simpleAlert("[撤销原因]不允许为空", "info", 1000, {
				model : true
			});
			return false;
		}
		awsui.ajax.request({
			type : "POST",
			url : "./jd",
			dataType : "json",
			data : {
				cmd : "CLIENT_BPM_WORKLIST_PROCESS_REVOCATION",
				sid : $("#sid").val(),
				processInstId : processInstId,
				revocationReason : revocationReason
			},
			success : function(data) {
				if (awsui.ajax.ok(data)) {
					$('#revocationProcess').dialog('close');
					$("#revocationReason").val('');
					//dw刷新
					$grid.awsGrid("refreshDataAndView");
				}
			}
		});
	}
}