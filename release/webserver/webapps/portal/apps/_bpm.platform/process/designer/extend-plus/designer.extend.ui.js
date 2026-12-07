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
    try {
        if (isDingDingDaRuntime) {
            window.vueSimpleAlert("info","当前环境不支持该操作");
            return;
        }
    } catch (e) {
    }
	if (document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement) {
        window.vueSimpleAlert("info","当前已为全屏状态");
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

/**
 * 工具桶初始化和联动
 */
UI.update = function(isInitSelect){
    //工具桶初始化值对象
    var toolBarrelInitValueObj = {
        "fontFamily": "Arial",//字体
        "fontSize": 13,//字号
        "fontBold": true,//字体粗体
        "fontItalic": true,//字体斜体
        "fontUnderline": true,//字体下划线
        "fontColor": "50,50,50",//字体颜色
        "lineColor": "0,100,0",//线条颜色
        "fillStyle": {//填充样式
            "type": "solid",//填充类型，还有一个类型是gradient(颜色梯度设置)
            "color": "255,255,255"
        },
        "textAlignLeft": false,//文字靠左
        "textAlignCenter": true,//文字居中
        "textAlignRight": false,//文字靠右
        "textAlignTop": false,//文字靠上
        "textAlignMiddle": true,//文字上下居中
        "textAlignBottom": false,//文字靠下

        "shapeLeftAlign": false,//图形对齐-左对齐
        "shapeCenterAlign": false,//图形对齐-居中对齐
        "shapeRightAlign": false,//图形对齐-右对齐
        "shapeRightTop": false,//图形对齐-顶端对齐
        "shapeRightMiddle": false,//图形对齐-垂直居中对齐
        "shapeRightBottom": false,//图形对齐-底端对齐

        "arrangeMatchH":false,//匹配大小-高度
        "arrangeMatchW":false,//匹配大小-宽度
        "arrangeMatchHW":false,//匹配大小-高度和宽度

        "arrangeDistH": false,//图形分布-水平平均分布
        "arrangeDistV": false,//图形分布-垂直平均分布
        "lineStyle": "solid",//线条-样式
        "lineType": "broken",//线条-类型
        "lineWidth": 2,//线条宽度
    }
    //工具桶初始化是否开启对象
    var toolBarrelInitEnableObj = {
        "fontFamily": false,//字体
        "fontSize": false,//字号
        "fontBold": false,//字体粗体
        "fontItalic": false,//字体斜体
        "fontUnderline": false,//字体下划线
        "fontColor": false,//字体颜色
        "lineColor": false,//线条颜色
        "fillStyle": false,//填充样式,
        "textAlignLeft": false,//文字靠左
        "textAlignCenter": false,//文字居中
        "textAlignRight": false,//文字靠右
        "textAlignTop": false,//文字靠上
        "textAlignMiddle": false,//文字上下居中
        "textAlignBottom": false,//文字靠下

        "shapeLeftAlign": false,//图形对齐-左对齐
        "shapeCenterAlign": false,//图形对齐-居中对齐
        "shapeRightAlign": false,//图形对齐-右对齐
        "shapeRightTop": false,//图形对齐-顶端对齐
        "shapeRightMiddle": false,//图形对齐-垂直居中对齐
        "shapeRightBottom": false,//图形对齐-底端对齐

        "arrangeMatchH":false,//匹配大小-高度
        "arrangeMatchW":false,//匹配大小-宽度
        "arrangeMatchHW":false,//匹配大小-高度和宽度

        "arrangeDistH": false,//图形分布-水平平均分布
        "arrangeDistV": false,//图形分布-垂直平均分布
        "lineStyle": false,//线条-样式
        "lineType": false,//线条-类型
        "lineWidth": false,//线条宽度
    }
    var selectedIds = Utils.getSelectedIds();
    var count = selectedIds.length;
    var linkerIds = Utils.getSelectedLinkerIds();
    var linkerCount = linkerIds.length;
    var shapeIds = Utils.getSelectedShapeIds();
    var shapeCount = shapeIds.length;
    var lockedCount = Utils.getSelectedLockedIds().length;
    var groupCount = Utils.getSelectedGroups().length;
    //排列菜单
    var arrangeMenu = $("#bar_list_arrange");
    if(count == 0){
        //字体
        toolBarrelInitEnableObj.fontFamily = false;
        toolBarrelInitEnableObj.fontSize = false;
        toolBarrelInitEnableObj.fontBold = false;
        toolBarrelInitEnableObj.fontItalic = false;
        toolBarrelInitEnableObj.fontUnderline = false;
        toolBarrelInitEnableObj.fontColor = false;
        toolBarrelInitEnableObj.lineColor = false;
        toolBarrelInitEnableObj.fillStyle = false;

        toolBarrelInitEnableObj.textAlignLeft=false;
        toolBarrelInitEnableObj.textAlignCenter=false;
        toolBarrelInitEnableObj.textAlignRight=false;
        toolBarrelInitEnableObj.textAlignTop=false;
        toolBarrelInitEnableObj.textAlignMiddle=false;
        toolBarrelInitEnableObj.textAlignBottom=false;
        toolBarrelInitEnableObj.arrangeMatchH=false,
        toolBarrelInitEnableObj.arrangeMatchW=false,
        toolBarrelInitEnableObj.arrangeMatchHW=false,
        toolBarrelInitEnableObj.arrangeDistH=false;
        toolBarrelInitEnableObj.arrangeDistV=false;
        toolBarrelInitEnableObj.lineStyle=false;
        toolBarrelInitEnableObj.lineType=false;
        toolBarrelInitEnableObj.lineWidth=false;

        //顶层底层
        /*$("#bar_front").button("disable");
        $("#bar_back").button("disable");*/
        //锁定
        /*$("#bar_lock").button("disable");*/
        //编辑菜单
        /*var editMenu = $("#bar_list_edit");
        editMenu.children("li[ac=cut]").menuitem("disable");
        editMenu.children("li[ac=copy]").menuitem("disable");
        editMenu.children("li[ac=duplicate]").menuitem("disable");
        editMenu.children("li[ac=brush]").menuitem("disable");
        editMenu.children("li[ac=delete]").menuitem("disable");
        //排列菜单
        arrangeMenu.children("li[ac=front]").menuitem("disable");
        arrangeMenu.children("li[ac=back]").menuitem("disable");
        arrangeMenu.children("li[ac=forward]").menuitem("disable");
        arrangeMenu.children("li[ac=backward]").menuitem("disable");
        arrangeMenu.children("li[ac=lock]").menuitem("disable");*/
    }else{
        toolBarrelInitEnableObj.fontFamily = true;
        toolBarrelInitEnableObj.fontSize = true;
        toolBarrelInitEnableObj.fontBold = true;
        toolBarrelInitEnableObj.fontItalic = true;
        toolBarrelInitEnableObj.fontUnderline = true;
        toolBarrelInitEnableObj.fontColor = true;
        toolBarrelInitEnableObj.lineColor = true;
        toolBarrelInitEnableObj.fillStyle = true;

        toolBarrelInitEnableObj.textAlignLeft=false;
        toolBarrelInitEnableObj.textAlignCenter=false;
        toolBarrelInitEnableObj.textAlignRight=false;
        toolBarrelInitEnableObj.textAlignTop=false;
        toolBarrelInitEnableObj.textAlignMiddle=false;
        toolBarrelInitEnableObj.textAlignBottom=false;
        toolBarrelInitEnableObj.arrangeMatchH=false,
        toolBarrelInitEnableObj.arrangeMatchW=false,
        toolBarrelInitEnableObj.arrangeMatchHW=false,
        toolBarrelInitEnableObj.arrangeDistH=false;
        toolBarrelInitEnableObj.arrangeDistV=false;

        toolBarrelInitEnableObj.lineStyle=true;
        toolBarrelInitEnableObj.lineType=false;
        toolBarrelInitEnableObj.lineWidth=true;

        /*$("#bar_font_family").button("enable");
        $("#bar_font_size").button("enable");
        $("#bar_font_bold").button("enable");
        $("#bar_font_italic").button("enable");
        $("#bar_font_underline").button("enable");
        $("#bar_font_color").button("enable");
        $("#bar_font_align").button("enable");
        //线条
        $("#bar_line_color").button("enable");
        $("#bar_line_width").button("enable");
        $("#bar_line_style").button("enable");
        //顶层底层
        $("#bar_front").button("enable");
        $("#bar_back").button("enable");
        //锁定
        $("#bar_lock").button("enable");
        //编辑菜单
        var editMenu = $("#bar_list_edit");
        editMenu.children("li[ac=cut]").menuitem("enable");
        editMenu.children("li[ac=copy]").menuitem("enable");
        editMenu.children("li[ac=duplicate]").menuitem("enable");
        editMenu.children("li[ac=brush]").menuitem("enable");
        editMenu.children("li[ac=delete]").menuitem("enable");
        //排列菜单
        arrangeMenu.children("li[ac=front]").menuitem("enable");
        arrangeMenu.children("li[ac=back]").menuitem("enable");
        arrangeMenu.children("li[ac=forward]").menuitem("enable");
        arrangeMenu.children("li[ac=backward]").menuitem("enable");
        arrangeMenu.children("li[ac=lock]").menuitem("enable");*/
        //设置Toolbar样式
        var shape = Model.getShapeById(selectedIds[0]);
        toolBarrelInitValueObj.fontFamily = shape.fontStyle.fontFamily;
        toolBarrelInitValueObj.fontSize = shape.fontStyle.size;
        toolBarrelInitValueObj.fontBold = shape.fontStyle.bold;
        toolBarrelInitValueObj.fontItalic = shape.fontStyle.italic;
        toolBarrelInitValueObj.fontUnderline = shape.fontStyle.underline;
        toolBarrelInitValueObj.fontColor = shape.fontStyle.color;
        toolBarrelInitValueObj.lineColor = shape.lineStyle.lineColor;
    }

    //通过图形的数量，判读是否可以填充
    if(shapeCount == 0){
        toolBarrelInitEnableObj.fillStyle = false;
    }else{
        toolBarrelInitEnableObj.fillStyle = true;
        var shape = Model.getShapeById(shapeIds[0]);
        //图形填充
        if(shape.fillStyle.type == "solid"){
            toolBarrelInitValueObj.fillStyle.color = shape.fillStyle.color;
        }else if(shape.fillStyle.type == "gradient"){
            toolBarrelInitValueObj.fillStyle.color = shape.fillStyle.endColor;
        }
    }
    //通过连接线的数量，判断是否可以修改箭头等
    if(linkerCount == 0){
        toolBarrelInitEnableObj.lineType=false;
        toolBarrelInitEnableObj.lineStyle=false;
    }else{
        toolBarrelInitEnableObj.lineType=true;
        var shape = Model.getShapeById(linkerIds[0]);
        toolBarrelInitValueObj.lineType = shape.linkerType.toLowerCase();
        toolBarrelInitValueObj.lineWidth = shape.lineStyle.lineWidth;
        toolBarrelInitValueObj.lineStyle = shape.lineStyle.lineStyle;
    }
    //通过锁定的数量，判断是否可以解除锁定
   /* if(lockedCount == 0){
        $("#bar_unlock").button("disable");
        arrangeMenu.children("li[ac=unlock]").menuitem("disable");
    }else{
        $("#bar_unlock").button("enable");
        arrangeMenu.children("li[ac=unlock]").menuitem("enable");
    }*/
    //是否激活组合、对齐，条件是选中图形要不少于2个
    if(count < 2){
        toolBarrelInitEnableObj.textAlignLeft=false;
        toolBarrelInitEnableObj.textAlignCenter=false;
        toolBarrelInitEnableObj.textAlignRight=false;
        toolBarrelInitEnableObj.textAlignTop=false;
        toolBarrelInitEnableObj.textAlignMiddle=false;
        toolBarrelInitEnableObj.textAlignBottom=false;
        toolBarrelInitEnableObj.shapeLeftAlign=false;
        toolBarrelInitEnableObj.shapeCenterAlign=false;
        toolBarrelInitEnableObj.shapeRightAlign=false;
        toolBarrelInitEnableObj.shapeRightTop=false;
        toolBarrelInitEnableObj.shapeRightMiddle=false;
        toolBarrelInitEnableObj.shapeRightBottom=false;
    }else{
        toolBarrelInitEnableObj.textAlignLeft=true;
        toolBarrelInitEnableObj.textAlignCenter=true;
        toolBarrelInitEnableObj.textAlignRight=true;
        toolBarrelInitEnableObj.textAlignTop=true;
        toolBarrelInitEnableObj.textAlignMiddle=true;
        toolBarrelInitEnableObj.textAlignBottom=true;
        toolBarrelInitEnableObj.shapeLeftAlign=true;
        toolBarrelInitEnableObj.shapeCenterAlign=true;
        toolBarrelInitEnableObj.shapeRightAlign=true;
        toolBarrelInitEnableObj.shapeRightTop=true;
        toolBarrelInitEnableObj.shapeRightMiddle=true;
        toolBarrelInitEnableObj.shapeRightBottom=true;
    }

    //是否激活匹配大小，条件是选中形状要不少于2个
    if(shapeCount < 2){
        toolBarrelInitEnableObj.arrangeMatchH=false;
        toolBarrelInitEnableObj.arrangeMatchW=false;
        toolBarrelInitEnableObj.arrangeMatchHW=false;
    }else{
        toolBarrelInitEnableObj.arrangeMatchH=true;
        toolBarrelInitEnableObj.arrangeMatchW=true;
        toolBarrelInitEnableObj.arrangeMatchHW=true;
    }

    //是否激活排列图形菜单，条件是选中图形要不少于3个
    if(count < 3){
        toolBarrelInitEnableObj.arrangeDistH=false;
        toolBarrelInitEnableObj.arrangeDistV=false;
    }else{
        toolBarrelInitEnableObj.arrangeDistH=true;
        toolBarrelInitEnableObj.arrangeDistV=true;
    }
    var isFirstInitSelecte = false;
    if (typeof (isInitSelect) != "undefined" && isInitSelect) {
        isFirstInitSelecte = true
    }
    window.toolBarrelInitParams(toolBarrelInitEnableObj, toolBarrelInitValueObj, isFirstInitSelecte);
},


//扩展鹰眼初始化
Navigator.setView = function(){
    var navigator = $("#navigation_eye");
    //设计器可见视图
    var layout = $("#designer_layout");
    var viewW = layout.width();
    var viewH = layout.height();
    //鹰眼视图画布
    var canvas = $("#navigation_canvas");
    var navW = canvas.width();
    var navH = canvas.height();
    //设计器画布
    var designerCanvas = $("#designer_canvas");
    var canvasW = designerCanvas.width();
    var canvasH = designerCanvas.height();
    var margin = Designer.config.pageMargin;
    //得到设计器画布在可视窗口中的left, top
    var visibleLeft = margin - layout.scrollLeft();
    var visibleRight = visibleLeft + canvasW;
    if(visibleLeft < 0){
        visibleLeft = 0;
    }else if(visibleLeft > viewW){
        visibleLeft = viewW;
    }
    if(visibleRight > viewW){
        visibleRight = viewW;
    }else if(visibleRight < 0){
        visibleRight = 0;
    }
    var visibleTop = margin - layout.scrollTop();
    var visibleBottom = visibleTop + canvasH;
    if(visibleTop < 0){
        visibleTop = 0;
    }else if(visibleTop > viewH){
        visibleTop = viewH;
    }
    if(visibleBottom > viewH){
        visibleBottom = viewH;
    }else if(visibleBottom < 0){
        visibleBottom = 0;
    }
    var visibleW = visibleRight - visibleLeft;
    var visibleH = visibleBottom - visibleTop;
    if(visibleW == 0 || visibleH == 0){
        //画布已经不可见
        navigator.hide();
    }else{
        //换算成鹰眼视图中的left, top
        var navLeft = layout.scrollLeft() - margin;
        if(navLeft < 0){
            navLeft = 0;
        }
        navLeft = navLeft * (navW / canvasW);
        var navTop = layout.scrollTop() - margin;
        if(navTop < 0){
            navTop = 0;
        }
        navTop = navTop * (navH / canvasH);
        var navViewW = visibleW * (navW / canvasW);
        var navViewH = visibleH * (navH / canvasH);
        navigator.css({
            left: navLeft-1,
            top: navTop-1,
            width: 60,
            height: 20
        }).show();
    }
}

var _extend_uiReady = function(){
    $("#page_size_w").spinner("setValue", Model.define.page.width + "px");
    $("#page_size_h").spinner("setValue", Model.define.page.height + "px");
}

if(window.devReady){
    window.devReady(_extend_uiReady);
}else{
    $(_extend_uiReady);
}