/**
 * 设置一个BPMN元素的标准属性
 */
Dock.saveBPMNAttr = function (elementId, attr) {
	//BPMN数据属性规则
	var shape = Model.getShapeById(elementId);
	if (attr.category == "default" && shape.category == "bpmn") {
		if (!shape.attribute) {
			shape.attribute = {};
		}
		if (!shape.attribute.markers) {
			shape.attribute.markers = [];
		}
		var markers = shape.attribute.markers;
		if (attr.name == "loopCharacteristics") {
			Utils.removeFromArray(markers, "loop");
			Utils.removeFromArray(markers, "sequential");
			Utils.removeFromArray(markers, "parallel");
			if (attr.value == "StandardLoopCharacteristics") {
				//显示循环
				Utils.addToArray(markers, "loop");
			} else if (attr.value == "MultipleLoopCharacteristics") {
				var sequantial = Designer.getDefaultDataAttrByName("isSequantial");
				if (sequantial != null) {
					if (sequantial.value == "true") {
						//显示三条横线
						Utils.addToArray(markers, "sequential");
					} else {
						//显示三条竖线
						Utils.addToArray(markers, "parallel");
					}
				}
			}
		} else if (attr.name == "isSequantial") {
			Utils.removeFromArray(markers, "sequential");
			Utils.removeFromArray(markers, "parallel");
			var loop = Designer.getDefaultDataAttrByName("loopCharacteristics");
			if (loop != null && loop.value == "MultipleLoopCharacteristics") {
				if (attr.value == "true") {
					//显示三条横线
					Utils.addToArray(markers, "sequential");
				} else {
					//显示三条竖线
					Utils.addToArray(markers, "parallel");
				}
			}
		} else if (attr.name == "isForCompensation") {
			//显示两个左箭头
			Utils.removeFromArray(markers, "compensation");
			if (attr.value == "true") {
				Utils.addToArray(markers, "compensation");
			}
		} else if (attr.name == "isCollection" || attr.name == "ParticipantMultiplicity") {
			Utils.removeFromArray(markers, "parallel");
			if (attr.value == "true") {
				//显示三条竖线
				Utils.addToArray(markers, "parallel");
			}
		} else if (attr.name == "loopType") {
			Utils.removeFromArray(markers, "loop");
			Utils.removeFromArray(markers, "sequential");
			Utils.removeFromArray(markers, "parallel");
			if (attr.value == "Standard") {
				//显示循环
				Utils.addToArray(markers, "loop");
			} else if (attr.value == "MultiInstanceSequential") {
				//显示三条横线
				Utils.addToArray(markers, "sequential");
			} else if (attr.value == "MultiInstanceParallel") {
				//显示三条竖线
				Utils.addToArray(markers, "parallel");
			}
		}
	}
	Designer.updateDataAttribute(attr);
};
/**
 * 打开一个历史版本
 */
Dock.openHistory = function (definition) {
	if (this.currentDefinition == null) {
		this.currentDefinition = $.extend(true, {}, Model.define);
	}
	Utils.unselect();
	Designer.open(definition);
	//取消快捷键
	Designer.hotkey.cancel();
	Designer.op.cancel();
	$("#menu_bar").children().addClass("readonly");
	$(".diagram_title").addClass("readonly");
	$(".dock_buttons").children().addClass("disabled");
	//$("#dock_btn_history").removeClass("disabled");
	$(".panel_box").addClass("readonly");
	//禁用保存
	$("#bar_save").button("disable");
	$("#bar_save").unbind("click");
	//撤销重做
	$("#bar_undo").button("disable");
	$("#bar_redo").button("disable");
	//禁用插入和视图
	$("#bar_view").button("disable");
	$("#bar_insert").button("disable");
	//禁用校验
	$("#dock_btn_validate").unbind("click");
	//中止监听
	//CLB.stopListen();
};
/**
 * 关闭历史版本
 */
Dock.closeHistory = function () {
	if (this.currentDefinition != null) {
		Designer.open(this.currentDefinition);
		this.currentDefinition = null;
		this.activeOperation();
	}
	//激活保存事件
	$("#bar_save").button("enable");
	$("#bar_save").bind("click", function () {
		BPMNBiz.saveDesigner();
	});
	//撤销重做
	if (MessageSource.undoStack.stack.length > 1) {
		$("#bar_undo").button("enable");
	}
	if (MessageSource.redoStack.stack.length > 1) {
		$("#bar_redo").button("enable");
	}
	//激活视图和插入
	$("#bar_view").button("enable");
	$("#bar_insert").button("enable");
	//激活校验事件
	$("#dock_btn_validate").bind("click", function () {
		BPMNBiz.validateBPMN(false);
	});
};
Dock.activeOperation = function(){
	// 重新初始化快捷键
	Designer.hotkey.init();
	Designer.op.init();
	$("#menu_bar").children().removeClass("readonly");
	$(".diagram_title").removeClass("readonly");
	$(".dock_buttons").children().removeClass("disabled");
	$("#dock_btn_history").removeClass("disabled");
	$(".panel_box").removeClass("readonly");
	$("#history_versions").children(".selected").removeClass("selected");
	// 继续监听
	//CLB.listen();
	Dock.loadHistorys();
};
/**
 * 重置版本历史
 */
Dock.resetVersions = function () {
	$("#history_versions").children("li").unbind().bind("click", function () {
		if (Dock.playingTimeout != null) {
			return;
		}
		if ($(this).hasClass("selected")) {
			Dock.closeHistory();
		} else {
			$("#history_versions").children(".selected").removeClass("selected");
			$(this).addClass("selected");
			var defId = $(this).attr("def");
			Dock.showHistoryVersion(defId);
		}
		var current = $("#history_versions").children(".selected");
		if (current.length != 0 && current.attr("ind") != "0") {
			$("#spinner_play_speed").button("enable");
			$("#btn_history_play").button("enable");
			if (role == "owner") {
				$("#btn_history_restore").button("enable");
			}
		} else {
			$("#spinner_play_speed").button("disable");
			$("#btn_history_play").button("disable");
			$("#btn_history_restore").button("disable");
		}
	});
	$("#history_versions").height("auto");
	var top = $("#history_versions").offset().top;
	var bottom = top + $("#history_versions").height() + 75;
	if (bottom > $(window).height()) {
		var height = $(window).height() - top - 75;
		if (height < 140) {
			height = 140;
		}
		$("#history_versions").height(height);
	} else {
		$("#history_versions").height("auto");
	}
	try {
		if ((typeof PALProcessLockState != "undefined" && PALProcessLockState) || (typeof isReadOnlyAppAuth != "undefined" && isReadOnlyAppAuth)) {
			$("#history_versions").children("li").unbind("click");
			$("#btn_history_restore").button("disable");
		}
	} catch (e) {
	}
};
/**
 * 加载历史版本
 */
Dock.loadHistorys = function () {
	$("#spinner_play_speed").spinner({
		min: 0.5,
		max: 3.0,
		unit: "s",
		step: 0.5,
		value: 5,
			onChange: function (val) {
			}
		});
		$("#spinner_play_speed").spinner("setValue", "0.5s");
		if (chartId == "") {
			$("#history_container").html("<div style='padding: 20px 10px;'>" + 没有历史 + "</div>");
			return;
		}
		$.ajax({
			url: encodeURI("./jd?sid=" + sessionId + "&appId=" + $("#appId").val() + "&cmd=CONSOLE_M_PROCESS_DESIGNER_HISTORY_VERSIONS_DATA_JSON&processDefId=" + process.processDefId), //发送获取versions的请求
			data: {
				appId: jQuery("#appId").val(),
				chartId: chartId
			},
			dataType: "json",
			success: function (r) {
				if (r.result == "error") {
					$.simpleAlert(r.msg, r.result);
					return;
				}
				var data = r.data;
				Dock.historyVersions = data;
				if (data.versions.length == 0) {
					$("#history_container").html('<div style="padding: 20px 10px;">' + 没有历史 + '</div>');
				} else {
					$("#history_container").html('<ul class="timeline" id="history_versions"></ul>');
					var users = data.users;
					for (var i = 0, k = data.versions.length; i < data.versions.length; i++, k--) {
						var v = data.versions[i];
						var newVersion = $('<li vid="' + v.versionId + '" def="' + v.definitionId + '" ind="' + i + '">'
							+ '<div class="time">' + v.updateTimeAlias + (v.interval ? ('&nbsp;' + 持续 + ' ' + v.interval) : '') + '</div>'
							+ '<div class="number">' + k + '</div>'
							+ '<div class="content">'
							+ '<div class="version_name"></div>'
							+ '</div>'
							+ '</li>').appendTo($("#history_versions"));
						var nameContainer = newVersion.children(".content").children(".version_name");
						for (var j = 0; j < v.userIds.length; j++) {
							var userId = v.userIds[j];
							nameContainer.append("<div>" + v.userNames + "</div>");//users[userId]
						}
						var remarkContainer = $("<div class='history_remark'><div class='remark_container'><div class='remark_text'></div><a onclick='Dock.editHistoryRemark(event, \"" + v.versionId + "\")' href='javascript:'>" + 注释 + "</a></div></div>")
							.appendTo($("li[vid=" + v.versionId + "] .content"));
						if (v.remark) {
							remarkContainer.find(".remark_text").text(v.remark);
						}
						remarkContainer.append("<div class='edit_container'><textarea class='input_text' onclick='event.stopPropagation()'></textarea><a href='javascript:' class='save'>" + 保存 + "</a>&nbsp;&nbsp;<a href='javascript:' class='cancel'>" + 取消 + "</a></div>");
					}
					Dock.resetVersions();
				}
			},
			beforeSend: function (xhr) {
				//显示正在加载的图片
				$("#history_container").html('<img style="position:absolute;left:42%;top:35%" src="../apps/_bpm.platform/js/designer/themes/default/images/designer/loading.gif">');
			}
		});
	};
/*显示右侧窗口*/
Dock.showView = function (name) {
	if ($("#dock_btn_" + name).button("isDisabled")) {
		return;
	}
	$(".dock_view").hide();
	$(".dock_view_" + name).show();
	$(".dock_buttons").children().removeClass("selected");
	$("#dock_btn_" + name).addClass("selected");
	if (Dock.currentView == "history" && name != "history") {
		Dock.closeHistory();
	}
	if (name == "history") {
		Dock.loadHistorys();
	}
	this.currentView = name;
	this.update(true);
	//AWS增加的内容
	//强制显示导航小窗口
	$(".dock_view_navigator").show();
};
/**
 * 展示历史版本
 */
Dock.showHistoryVersion = function (defId) {
	//AWS增加的内容开始
	var versionNo = $("#history_versions").children(".selected").attr("vid");
	if (versionNo == defId) {
		versionNo = 0;
	}
	//AWS增加的内容结束
	$("#spinner_play_speed").button("disable");
	$("#btn_history_play").button("disable");
	$("#btn_history_restore").button("disable");
	Dock.cancelHistoryRemark();
	$.ajax({
		url: encodeURI("./jd?appId=" + jQuery("#appId").val() + "&sid=" + sessionId + "&cmd=CONSOLE_M_PROCESS_DESIGNER_HISTORY_DEFINE_DATA_JSON&processDefId=" + defId + "&versionNo=" + versionNo),
		dataType: "json",
		success: function (r) {
			var definition = r.data;
			Dock.openHistory(definition);
			if ($("#history_versions").children(".selected").attr("ind") != "0") {
				$("#spinner_play_speed").button("enable");
				$("#btn_history_play").button("enable");
				if (role == "owner") {
					$("#btn_history_restore").button("enable");
				}
			}
		}
	});
};
/**
 * 播放一个版本
 */
Dock.playOneVersion = function (index, msgIndex) {
	$("#btn_history_restore").button("disable");//播放时禁用还原版本
	var current = $("#history_versions").children("li[ind=" + index + "]");
	$("#history_versions").children(".selected").removeClass("selected");
	current.addClass("selected").addClass("playing");
	$(".ico_playing").remove();
	current.append("<div class='ico ico_playing'></div>");
	var top = current.position().top;
	if (top < 0) {
		$("#history_versions").scrollTop($("#history_versions").scrollTop() + top);
	}
	var time = $("#spinner_play_speed").spinner("getValue") * 1000;
	var version = Dock.historyVersions.versions[index];
	if (version.messages.length != 0) {
		var messageStr = version.messages[msgIndex];
		var messages = messageStr;
		//JSON.parse(messageStr);
		MessageSource.receive(messages);
		if (index == 0 && msgIndex == version.messages.length - 1) {
			this.pauseVersions();
		} else {
			if (msgIndex < version.messages.length - 1) {
				msgIndex++;
			} else {
				index = index - 1;
				msgIndex = 0;
			}
			this.playingTimeout = setTimeout(function () {
				Dock.playOneVersion(index, msgIndex);
			}, time);
		}
	} else {//如果不存在操作message(用户打开设计器后没有操作，直接保存)
		if (index == 0) {
			this.pauseVersions();
		} else {
			index = index - 1;
			this.playingTimeout = setTimeout(function () {
				Dock.playOneVersion(index, msgIndex);
			}, time);
		}
	}
};
/**
 * 编辑版本注释
 * @param {} event
 */
Dock.editHistoryRemark = function (event, versionId) {
	event.stopPropagation();
	var versionDom = $("#history_versions").children("li[vid=" + versionId + "]");
	versionDom.find(".remark_container").hide();
	var currentRemark = versionDom.find(".remark_text").text();
	var editContainer = versionDom.find(".edit_container");
	editContainer.show();
	editContainer.children("textarea").val(currentRemark).select();
	editContainer.children(".save").bind("click", function (e) {
		e.stopPropagation();
		var newRemark = editContainer.children("textarea").val();
		versionDom.find(".remark_text").text(newRemark);
		versionDom.find(".remark_container").show();
		editContainer.hide();
		if (newRemark != currentRemark) {
			$.ajax({
				url: encodeURI("./w?appId=" + jQuery("#appId").val() + "&sid=" + sessionId + "&cmd=CONSOLE_M_PROCESS_DESIGNER_REMARK_UPDATE&processDefId=" + process.processDefId + "&versionId=" + versionId + "&remark=" + newRemark),
				success: function (data) {
				}
			});
		}
	});
	editContainer.children(".cancel").bind("click", function (e) {
		e.stopPropagation();
		Dock.cancelHistoryRemark();
	});
};
/**
 * 恢复版本
 */
Dock.restoreVersion = function () {
	$.confirm({
		content: 确认将选中的历史记录恢复为新的流程版本吗 + "？",
		onConfirm: function () {
			var selected = $("#history_versions").children(".selected");
			if (selected.length) {
				var historyVersionNo = selected.attr("vid");
				var versionId = processDefVersionId;
				BPMNBiz.restoreVersion(process.processDefId, versionId, historyVersionNo, undefined, function () {
					BPMNBiz.refreshNavAndList();
					$.mask("close");
					$.simpleAlert(新版本创建成功, "ok", 2000);
				});
			}
		}
	});
};
/**
 * 进入演示视图
 */
Dock.enterPresentation = function () {
	if (isDingDingDaRuntime) {
		$.simpleAlert("当前环境不支持该操作", "info", 2000);
		return;
	}
	if (document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement) {
		$.simpleAlert(当前为全屏状态不能进入演示请退出全屏状态后重试, "info", 2000);
		return;
	}
	$("#designer").bind('webkitfullscreenchange', function (e) {
		Dock.manageFullScreen(true);
	});
	$(document).bind('mozfullscreenchange', function (e) {
		Dock.manageFullScreen(true);
	}).bind('fullscreenchange', function (e) {
		Dock.manageFullScreen(true);
	});
	Dock.fullScreen(Utils.getDomById("designer"), true);
};
/**
 * 进入全屏视图
 */
Dock.enterFullScreen = function () {
	if (isDingDingDaRuntime) {
		$.simpleAlert("当前环境不支持该操作", "info", 2000);
		return;
	}
	if (document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement) {
		$.simpleAlert(当前已为全屏状态 + "。", "info", 2000);
		return;
	}
	Dock.fullScreen(document.documentElement);
};
Dock.manageFullScreen = function (presentation) {
	var designer = Utils.getDomById("designer");
	if (document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement) {
		//如果进入全屏状态
		$("#shape_panel").addClass("readonly");
		$("#designer_viewport").addClass("readonly");
		$(window).unbind("resize.designer");
		$("#designer_layout").height(window.screen.height);
		//取消快捷键
		Designer.hotkey.cancel();
		Designer.op.cancel();
		//隐藏Dock
		$("#dock").hide();
		$(".dock_view").hide();
		Designer.contextMenu.destroy();
		Designer.op.canvasFreeDraggable();
		if (presentation) {
			$("#dock").show();
			$("#dock_btn_validate").hide();
			$("#btn_history_restore").hide();
		}
	} else {
		$("#shape_panel").removeClass("readonly");
		$("#designer_viewport").removeClass("readonly");
		Designer.initialize.initLayout();
		Designer.hotkey.init();
		Designer.op.init();
		$("#dock").show();
		if (Dock.currentView != "") {
			Dock.showView(Dock.currentView);
		}
		Designer.contextMenu.init();
		$("#designer").unbind('webkitfullscreenchange');
		$(document).unbind('mozfullscreenchange').unbind('fullscreenchange');
		if (presentation) {
			$("#dock_btn_validate").show();
			$("#btn_history_restore").show();
		}
	}
};
/**
 * 进入全屏
 */
Dock.fullScreen = function (element, presentation) {
	if (element.requestFullscreen) {
		element.requestFullscreen();
	} else if (element.mozRequestFullScreen) {
		element.mozRequestFullScreen();
	} else if (element.webkitRequestFullscreen) {
		element.webkitRequestFullscreen();
	} else {
		//无法进入全屏，提示错误
		if (presentation) {
			$("#fullscreen_tip").find(".t").text(由于您的浏览器限制无法进入演示视图);
		} else {
			$("#fullscreen_tip").find(".t").text(由于您的浏览器限制无法进入全屏视图);
		}
		$("#fullscreen_tip").fadeIn();
	}
};
$(function () {
	$("#page_size_w").spinner("setValue", Model.define.page.width + "px");
	$("#page_size_h").spinner("setValue", Model.define.page.height + "px");
});