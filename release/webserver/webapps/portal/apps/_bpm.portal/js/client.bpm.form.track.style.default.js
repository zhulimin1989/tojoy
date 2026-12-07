var dontUnLoad = false;
jQuery(document).ready(function () {
	var winHeight = $(window).height();
	jQuery("#AWS_PROCESS_TRACK").height(winHeight - $(".headcls").outerHeight());
	$(window).resize(function () {
		var winHeight = $(window).height();
		jQuery("#AWS_PROCESS_TRACK").height(winHeight - $(".headcls").outerHeight());
	});
	$(window).unload(function () {
		onUnloadEvent();
	});
	if (window.isYijingWechat) {
		$("#fileform").html(replaceWWOpenData($("#fileform").html()));
		$("#fileform").attr("title", "");
		var title = replaceWWOpenData($(".headtitle").html());
		$(".headtitle").html(title);
		bindAllWWOpenData();
	} else {
		$(".headtitle").attr("title", title);
	}

});

function onUnloadEvent() {
	if (dontUnLoad || formInfo.isCreate == "false") {
		return true;
	}
	var taskInstId = $("#taskInstId").val();
	var processInstId = $("#processInstId").val();
	var processDefId = $("#processDefId").val();
	var userTaskDefId = $("#userTaskDefId").val();
	var isParallelTask = $("#isParallelTask").val();
	var parentProcessInstId = $("#parentProcessInstId").val();
	var parentTaskInstId = $("#parentTaskInstId").val();
	//此处处理清理数据的工作
	//包括新建的没有业务数据的流程实例，清理BO附件表中的临时数据
	awsui.ajax.request({
		type: "POST",
		url: "./jd",
		async: false,
		dataType: "json",
		alert: false,
		data: {
			cmd: "CLIENT_BPM_WORKLIST_TASK_NOBO_REMOVE",
			sid: $("#sid").val(),
			processInstId: formInfo.processInstId,
			taskInstId: formInfo.taskInstId,
			processDefId: formInfo.processDefId,
			userTaskDefId: formInfo.userTaskDefId,
			isParallelTask: formInfo.isParallelTask,
			parentProcessInstId: formInfo.parentProcessInstId,
			parentTaskInstId: formInfo.parentTaskInstId
		},
		success: function (data) {
			try {
				//如果是新窗口打开的，刷新父页面
				if (window.opener.parent.newProcessInstOpenStyle == 'newwindow') {
					window.opener.parent.WorklistContentEvent.contentEvent.refreshTask();
				}
			} catch (e) {
			}
		}
	});
}

function initNodeTipInfo() {
	for (var i = 0; i < tipInfoIds.length; i++) {
		var id = tipInfoIds[i];
		jQuery("#AWS_PROCESS_TRACK")[0].contentWindow.jQuery("#" + id).find(".shape_canvas").attr("awsui-qtip", eval(id));
	}
}

function onElementMouseMoveEvent(activityId, type, x, y) {
	hiddenTipInfo();
	try {
		if (type.indexOf("Task") > -1 || type == "callActivityCallingProcess") {
			hiddenTipInfo();
		} else {
			var top = (jQuery("#" + activityId).height() + y + 95) + "px";
			var left = (x + 10) + "px";
			jQuery("#" + activityId).show();
			jQuery("#" + activityId).css("top", top);
			jQuery("#" + activityId).css("left", left);
		}
	} catch (e) {
	}
}

function onElementBusinessPropertyMouseMoveEvent(activityId, type, x, y, bpName) {
	try {
		var top = (jQuery("#" + activityId).height() + y + (bpName != "" ? 170 : 110)) + "px";
		var left = (x + 15) + "px";
		var id = "#" + activityId + (bpName != "" ? "_" + bpName : "");
		jQuery(id).show();
		jQuery(id).css("top", top);
		jQuery(id).css("left", left);
	} catch (e) {
	}
}

function onCanvasMouseMoveEvent(x, y) {
	try {
		hiddenTipInfo();
	} catch (e) {
	}
}

function extendBPMNDesigner() {
	try {
		//样式
		for (var i = 0; i < jsonIds.length; i++) {
			var id = jsonIds[i];
			var arr = json[i];
			for (var m = 0; m < arr.length; m++) {
				var j = arr[m];
				jQuery("#AWS_PROCESS_TRACK")[0].contentWindow.BPMNBiz.setNodeStyle(j.styleCategory, j.value, id);
			}
		}
	} catch (e) {
		console.log(e);
	}
	try {
		//执行状态
		for (var i = 0; i < stateJsonIds.length; i++) {
			var key = stateJsonIds[i];
			var bp = stateJson[i];
			jQuery("#AWS_PROCESS_TRACK")[0].contentWindow.Designer.addDataAttributeById(key, bp);
		}
	} catch (e) {
		console.log(e);
	}
	try {
		//头像及图标
		for (var i = 0; i < headIconJsonIds.length; i++) {
			var key = headIconJsonIds[i];
			var id = key.substring(0, key.lastIndexOf("_"));
			var bp = headIconJson[i];
			jQuery("#AWS_PROCESS_TRACK")[0].contentWindow.Designer.addDataAttributeById(id, bp);
		}
	} catch (e) {
		console.log(e);
	}
	try {
		//节点动作
		for (var i = 0; i < nodeActionIds.length; i++) {
			var key = nodeActionIds[i];
			var id = key;
			var link = "javascript:" + nodeAction[i];
			jQuery("#AWS_PROCESS_TRACK")[0].contentWindow.BPMNBiz.setNoteLink(id, link);
		}
	} catch (e) {
		console.log(e);
	}
	try {
		//i18N
		for (var i = 0; i < nodeI18ns.length; i++) {
			var i18nNode = nodeI18ns[i];
			// jQuery("#AWS_PROCESS_TRACK")[0].contentWindow.$("#" + i18nNode.id + " textarea[forshape=" + i18nNode.id + "]").val(i18nNode.text);
			var shape = jQuery("#AWS_PROCESS_TRACK")[0].contentWindow.Model.getShapeById(i18nNode.id);
			shape.text = shape.title = i18nNode.text;
			var box = jQuery("#AWS_PROCESS_TRACK")[0].contentWindow.Utils.getShapeBox(shape);
			jQuery("#AWS_PROCESS_TRACK")[0].contentWindow.Designer.painter.renderText(shape, box);
		}
	} catch (e) {
	}
	initNodeTipInfo();
}

function replaceWWOpenData(title) {
	if (window.isYijingWechat && title) {
		title = title.replace(/&lt;&lt;/g, "<<");
		title = title.replace(/&gt;&gt;/g, ">>");
		var userNameArr = [];
		var result = title.match(/<<([^>]*)>>/g);
		if (result) {
			for (var i = 0; i < result.length; i++) {
				userNameArr.push(result[i].substring(2, result[i].length - 2));
			}
		}
		for (var i = 0; i < userNameArr.length; i++) {
			var reg = "/<<" + userNameArr[i] + ">>/g";
			title = title.replace(eval(reg), "<ww-open-data type=\"userName\" style=\"display:inline-block;\" openid=\"" + userNameArr[i] + "\"></ww-open-data>")
		}
		var deptNameArr = [];
		var result = title.match(/\[\[([^\]]*)\]\]/g);
		if (result) {
			for (var i = 0; i < result.length; i++) {
				deptNameArr.push(result[i].substring(2, result[i].length - 2));
			}
		}
		for (var i = 0; i < deptNameArr.length; i++) {
			var reg = "/\\[\\[" + deptNameArr[i] + "\\]\\]/g";
			title = title.replace(eval(reg), "<ww-open-data type=\"departmentName\" style=\"display:inline-block;\" openid=\"" + deptNameArr[i] + "\"></ww-open-data>")
		}
		;
		console.log(title);
	}
	return title;
}

function bindAllWWOpenData() {
	if (window.isYijingWechat) {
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
}