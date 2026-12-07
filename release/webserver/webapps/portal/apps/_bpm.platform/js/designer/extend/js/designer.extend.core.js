//右键菜单添加"属性"和"流程属性" 功能
Designer.contextMenu.show = function (x, y) {
	this.menuPos.x = x;
	this.menuPos.y = y;
	var menu = $("#designer_contextmenu");
	var currentFocus = Utils.getShapeByPosition(x, y, false);
	menu.children().hide();
	menu.children("li[ac=selectall]").show();
	menu.children(".devi_selectall").show();
	menu.children("li[ac=drawline]").show();
	menu.children("li[ac=processAttribute]").show();
	var clipLen = Designer.clipboard.elements.length;
	if (currentFocus == null) {
		//画布
		if (clipLen > 0) {
			menu.children("li[ac=paste]").show();
			menu.children(".devi_clip").show();
		}
	} else {
		var shape = currentFocus.shape;
		this.menuPos.shape = shape;
		//形状
		if (shape.locked) {
			//如果形状是锁定的
			if (clipLen > 0) {
				menu.children("li[ac=paste]").show();
				menu.children(".devi_clip").show();
			}
			menu.children("li[ac=unlock]").show();
			menu.children(".devi_shape").show();
			if ($("#isTpl").val() == "true") {
				menu.children("li[ac=attribute]").show();
			}
		} else {
			menu.children("li[ac=cut]").show();
			menu.children("li[ac=copy]").show();
			menu.children("li[ac=duplicate]").show();
			if (clipLen > 0) {
				menu.children("li[ac=paste]").show();
			}
			menu.children(".devi_clip").show();
			menu.children("li[ac=front]").show();
			menu.children("li[ac=back]").show();
			menu.children("li[ac=lock]").show();
			var selectedIds = Utils.getSelectedIds();
			var count = selectedIds.length;
			if (count >= 2) {
				menu.children("li[ac=group]").show();
				$("#ctxmenu_align").show();
			}
			var groupCount = Utils.getSelectedGroups().length;
			if (groupCount >= 1) {
				menu.children("li[ac=ungroup]").show();
			}
			menu.children(".devi_shape").show();
			if (count == 1 && shape.name != "linker" && shape.link) {
				menu.children("li[ac=changelink]").show();
			}
			if (shape.name == "linker" || shape.attribute.editable) {
				menu.children("li[ac=edit]").show();
			}
			menu.children("li[ac=delete]").show();
			menu.children(".devi_del").show();
			//形状属性
			menu.children("li[ac=attribute]").show();
			if (shape.bpmnName == BPMN_TYPE_CALL_ACTIVITY_CALLING_PROCESS) {
				//子流程设计
				menu.children("li[ac=subProcess]").show();
			}
			if (shape.bpmnName == BPMN_TYPE_USER_TASK) {
				menu.children("li[ac=copyFormToAll]").show();
				menu.children("li[ac=copyCommentsToAll]").show();
				menu.children("li[ac=copyEventTriggerToAll]").show();
			}
			if (shape.bpmnName == BPMN_TYPE_USER_TASK || shape.name == "linker") {
				if (window.PropertiesTpl) {
					menu.children(".devi_propertiestpl").show();
					menu.children("li[ac=exportPropertiesToTpl]").show();
					menu.children("li[ac=refencePropertiesTpl]").show();
				}
			}
		}
		if ($("#hasDerive").val() == "true" || $("#tplSource").val() != "") {
			$("#ctxmenu_align").next().hide();
			menu.children("li[ac=lock]").hide();
			menu.children("li[ac=unlock]").hide();
		}
		//添加 "属性" 显示或隐藏
		if (shape) {
			menu.children("li[ac=processAttribute]").hide();
		}
	}
	if (Designer.status == "running") {
		menu.children("li[ac=delete]").hide();
		menu.children("li[ac=cut]").hide();
		menu.children("li[ac=copy]").hide();
		menu.children("li[ac=duplicate]").hide();
		menu.children("li[ac=paste]").hide();
		$(".devi_clip").hide();
	}
	menu.css({
		display: "block",
		"z-index": Model.orderList.length + 3,
		left: x,
		top: y
	});
	if (menu.children("li[menu=aws]:visible").length == 0) {
		menu.children("li[ac=processAttribute]").next().hide();
	}
	$(document).bind("mousedown.ctxmenu", function () {
		Designer.contextMenu.hide();
	});
};
//右键菜单中添加"属性"和"流程属性"功能
Designer.contextMenu.execAction = function (item) {
	var action = item.attr("ac");
	if (action == "cut") {
		Designer.clipboard.cut();
	} else if (action == "copy") {
		Designer.clipboard.copy();
	} else if (action == "paste") {
		Designer.clipboard.paste(this.menuPos.x, this.menuPos.y);
	} else if (action == "duplicate") {
		Designer.clipboard.duplicate();
	} else if (action == "front") {
		Designer.layerShapes("front");
	} else if (action == "back") {
		Designer.layerShapes("back");
	} else if (action == "lock") {
		Designer.lockShapes();
	} else if (action == "unlock") {
		Designer.unlockShapes();
	} else if (action == "group") {
		Designer.group();
	} else if (action == "ungroup") {
		Designer.ungroup();
	} else if (action == "align_shape") {
		var align = item.attr("al");
		Designer.alignShapes(align);
	} else if (action == "edit") {
		Designer.op.editShapeText(this.menuPos.shape);
	} else if (action == "delete") {
		Designer.op.removeShape();
	} else if (action == "selectall") {
		Designer.selectAll();
	} else if (action == "drawline") {
		Designer.op.changeState("creating_free_linker");
	} else if (action == "changelink") {
		UI.showInsertLink();
	} else if (action == "attribute") {
		BPMNBiz.showPropertiesDialog(false, this.menuPos.shape);
	} else if (action == "subProcess") {
		BPMNBiz.openSubProcess(this.menuPos.shape);
	} else if (action == "copyFormToAll") {
		BPMNBiz.copyFormToAllFunc();
	} else if (action == "processAttribute") {
		BPMNBiz.showPropertiesDialog(true);
	} else if (action == "copyCommentsToAll") {
		BPMNBiz.copyCommentsToAllFun(true);
	} else if (action == "copyEventTriggerToAll") {
		BPMNBiz.copyEventTriggerToAllFun(true);
	} else if (action == "exportPropertiesToTpl") {
		PropertiesTpl.exportPropertiesToTpl(this.menuPos.shape);
	} else if (action == "refencePropertiesTpl") {
		PropertiesTpl.refencePropertiesTpl(this.menuPos.shape);
	}
};
/**
 * 重写设计器中op的removeShape方法，删除图形时校验是否有实例数据
 */
Designer.op.removeShape = function () {
	if (role == "running") {
		return;
	}
	var selected = Utils.getSelected();
	if (selected.length > 0) {
		Utils.unselect();
		//获取吸附的图形，一起删除
		var attachedShapes = Utils.getAttachedShapes(selected);
		selected = selected.concat(attachedShapes);
		var childrenShapes = [];
		for (var i = 0; i < selected.length; i++) {
			var children = Utils.getChildrenShapes(selected[i]);
			childrenShapes = childrenShapes.concat(children);
		}
		selected = selected.concat(childrenShapes);
		var shape = selected[0];
		if (operateType.indexOf("edit") == 0 && shape && shape.groupName == "task" || shape.bpmnName == "callActivityCallingProcess") {
			//发送检测请求，检查实例情况决定是否可以删除
			awsui.ajax.request({
				type: "POST",
				url: "../r/jd",
				dataType: "json",
				data: {
					cmd: "CONSOLE_M_PROCESS_DESIGNER_REMOVE_NODE_CHECK",
					sid: $("#sid").val(),
					appId: $("#appId").val(),
					processDefId: process.processDefId,
					elementId: shape.id,
					nodeType: shape.bpmnName
				},
				ok: function (r) {
					Model.remove(selected);
				},
				err: function (r) {
				}
			});
		} else {
			Model.remove(selected);
		}
	}
};
/**
 * 重写设计器中op的cancel方法，让只读的设计器支持链接操作
 */
Designer.op.cancel = function () {
	var canvas = $("#designer_canvas");
	var container = $("#canvas_container");
	//绑定在画布上鼠标移动时，显示移动、连线，还是框选
	container.unbind("mousemove.operate").bind("mousemove.operate", function (hoverEvent) {
		if (Designer.op.state != null) {
			return;
		}
		//鼠标移动一下，就重新初始化鼠标操作
		Designer.op.destroy();
		var relativePos = Utils.getRelativePos(hoverEvent.pageX, hoverEvent.pageY, canvas);
		var focus = Utils.getShapeByPosition(relativePos.x, relativePos.y);
		if (focus != null) {
			if (focus.type == "dataAttribute") {
				Designer.op.linkClickable(focus.attribute.value, relativePos);
			} else if (focus.type == "shape") {
				if (focus.shape.link) {
					if (isIE()) {
						$("#" + focus.shape.id).attr("onclick", focus.shape.link);
						$("#" + focus.shape.id).css("cursor", "pointer");
					} else {
						Designer.op.linkClickable(focus.shape.link, relativePos);
					}
				}
				try {
					if ((typeof PALProcessLockState != "undefined" && PALProcessLockState) || (typeof isReadOnlyAppAuth != "undefined" && isReadOnlyAppAuth)) {
						if (focus.shape.locked) {
							container.css("cursor", "default");
							Designer.op.shapeEditable(focus.shape);//AWS修改，锁定的支持双击，AWS已经将双击动作改为打开属性对话框动作
						} else {
							container.css("cursor", "move");
							Designer.op.shapeSelectable(focus.shape);
							Designer.op.shapeEditable(focus.shape);
						}
					}
				} catch (e) {
				}
			}
			try {
				if ((typeof PALProcessLockState != "undefined" && PALProcessLockState) || (typeof isReadOnlyAppAuth != "undefined" && isReadOnlyAppAuth)) {
					if (focus.type == "linker") {
						container.css("cursor", "pointer");
						Designer.op.shapeSelectable(focus.shape);
						var linker = focus.shape;
						var index = focus.pointIndex; //鼠标在第几个拐点之间，由此来判断是否可重置折线
						Designer.op.linkerEditable(linker);
					}
					if (focus.type == "linker") {
						container.css("cursor", "pointer");
						var linker = focus.shape;
						var index = focus.pointIndex; //鼠标在第几个拐点之间，由此来判断是否可重置折线
						// Designer.op.linkClickable()
						Designer.op.linkerEditable(linker);
					} else if (focus.type == "linker_point") {
						container.css("cursor", "move");
						Designer.op.linkerEditable(focus.shape);
					} else if (focus.type == "linker_text") {
						container.css("cursor", "text");
						Designer.op.linkerEditable(focus.shape);
					}
				}
			} catch (e) {
			}

		}
	});
	this.destroy();
};
Designer.op.shapeSelectable = function (shape) {
	var canvas = $("#designer_canvas");
	canvas.bind("mousedown.select", function (downE) {
		// Designer.op.changeState("seelcting_shapes");
		var shapeId = shape.id;
		var selectIds = [];
		if (downE.ctrlKey) {
			//如果按着ctrl，可以多选
			var selectIds = Utils.getSelectedIds();
			if (Utils.isSelected(shapeId)) {
				//如果选中了，取消选择
				Utils.removeFromArray(selectIds, shapeId);
			} else {
				selectIds.push(shapeId);
			}
			Utils.unselect();
			if (selectIds.length > 0) {
				Utils.selectShape(selectIds);
			}
		} else if (Utils.selectIds.indexOf(shapeId) < 0) {
			Utils.unselect();
			Utils.selectShape(shapeId);
		}
		$(document).bind("mouseup.select", function () {
			Designer.op.resetState();
			canvas.unbind("mousedown.select");
			$(document).unbind("mouseup.select");
		});
	});
}
Utils.selectShape = function (shapeIds, withCallback) {
	//如果是字符串，则为选择一个
	if (typeof shapeIds == "string") {
		var shapeId = shapeIds;
		shapeIds = [];
		shapeIds.push(shapeId);
	}
	if (shapeIds.length <= 0) {
		return;
	}
	var selectIds = Utils.mergeArray([], shapeIds); //构建一个新的数组
	//先进行循环，找到与图形组合的图形，一并选中
	for (var i = 0; i < shapeIds.length; i++) {
		var shape = Model.getShapeById(shapeIds[i]);
		if (shape.group) {
			var groupedShapeIds = Model.getGroupShapes(shape.group);
			Utils.mergeArray(selectIds, groupedShapeIds);
		}
	}
	//重新构建一下，如果子元素不允许缩放，选中子元素时，让其选中父元素
	var ids = [];
	for (var i = 0; i < selectIds.length; i++) {
		var id = selectIds[i];
		var shape = Model.getShapeById(id);
		if (shape.parent && shape.resizeDir.length == 0 && ids.indexOf(shape.parent) < 0) {
			ids.push(shape.parent);
		} else if (ids.indexOf(id) < 0) {
			ids.push(id);
		}
	}
	shapeIds = ids;
	Utils.removeAnchors();
	Utils.selectIds = [];
	//设置选中状态
	for (var index = 0; index < shapeIds.length; index++) {
		var shapeId = shapeIds[index];
		var shape = Model.getShapeById(shapeId);
		Utils.selectIds.push(shapeId);
		if (shape.name == "linker") {
			if (this.isLocked(shape.id)) {
				//锁定，显示叉号
				Utils.showLockers(shape);
			} else {
				Designer.painter.renderLinker(shape);
			}
		} else {
			if (this.isLocked(shape.id)) {
				//锁定，显示叉号
				Utils.showLockers(shape);
			} else {
				Utils.showAnchors(shape);
			}
		}
	}
	//拿到选中的图形，不包括锁定的，给这些图形绘制控制器
	var ids = Utils.getSelectedIds();
	var onlyOneLinker = false
	try {
		if (!((typeof PALProcessLockState != "undefined" && PALProcessLockState) || (typeof isReadOnlyAppAuth != "undefined" && isReadOnlyAppAuth))) {
			if (ids.length == 1) {
				var first = Model.getShapeById(ids[0]);
				if (first.name == "linker") {
					onlyOneLinker = true;
					Utils.showLinkerControls();
				}
			}
		}
	} catch (e) {
	}

	if (ids.length > 0 && !onlyOneLinker) {
		try {
			if ((typeof PALProcessLockState != "undefined" && PALProcessLockState) || (typeof isReadOnlyAppAuth != "undefined" && isReadOnlyAppAuth)) {
			} else {
				var control = Designer.painter.drawControls(ids);
			}
		} catch (e) {
			var control = Designer.painter.drawControls(ids);
		}
	}
	if (typeof withCallback == "undefined") {
		withCallback = true
	}
	if (this.selectCallback && withCallback) {
		this.selectCallback();
	}
	Designer.events.push("selectChanged");
	try {
		if ((typeof PALProcessLockState != "undefined" && PALProcessLockState) || (typeof isReadOnlyAppAuth != "undefined" && isReadOnlyAppAuth)) {
		} else {
			this.showLinkerCursor();
		}
	} catch (e) {
		this.showLinkerCursor();
	}
}
//重写
Designer.contextMenu.destroy = function () {
	try {
		if ((typeof PALProcessLockState != "undefined" && PALProcessLockState) || (typeof isReadOnlyAppAuth != "undefined" && isReadOnlyAppAuth)) {
			$("#canvas_container").unbind("contextmenu");
			Designer.contextMenu.init();
		} else {
			$("#canvas_container").unbind("contextmenu");
			this.hide();
		}
	} catch (e) {
		$("#canvas_container").unbind("contextmenu");
		this.hide();
	}
}
/**
 * 重写设计器的linkClickable方法，让链接支持javascript调用
 */
Designer.op.linkClickable = function (url, pos) {
	if(!/^javascript:/.test(url)){
		// PAL设置链接之后，节点点击会出现点击动作，暂时关闭 zhanghf 2019-10-27 排除流程跟踪中的javascript调用
		return;
	}
	var spot = $("#link_spot");
	if (spot.length == 0) {
		spot = $("<a id='link_spot'></a>").appendTo("#designer_canvas");
	}
	if (url.trim().toLowerCase().indexOf("javascript") == -1 && url.trim().toLowerCase().indexOf("http") == -1) {
		url = "http://" + url;
		spot.attr("target", "_blank");
	}
	spot.attr("href", url);
	spot.show().css({
		left: pos.x - 50,
		top: pos.y - 50,
		"z-index": "9999999"//修改节点使头像能盖住连线后，这个就需要调整大小了防止被挡住
		//"z-index" : Model.orderList.length + 1
	});
};
Designer.op.shapeEditable = function (shape) {
	var canvas = $("#designer_canvas");
	if (shape.attribute.editable == false) {
		return;
	}
	canvas.unbind("dblclick.edit").bind("dblclick.edit", function () {
		if (shape.name == "textAnnotation") {
			Designer.op.editShapeText(shape);
		} else {
			//AWS修改，流程设计器在运行时刻需要隐藏节点
			if (!(shape.locked && $("#tplSource").val() != "")) {
				BPMNBiz.showPropertiesDialog(false, shape);
			}
			//AWS修改结束
		}
		canvas.unbind("dblclick.edit");
	});
};
/**
 * 编辑连接线文本
 * @param {} linker
 */
Designer.op.linkerEditable = function (linker) {
	var canvas = $("#designer_canvas");
	canvas.unbind("dblclick.edit_linker").bind("dblclick.edit_linker", function () {
		//Designer.op.editLinkerText(linker);
		//AWS修改，流程设计器在运行时刻需要隐藏节点
		if (!(linker.locked && $("#tplSource").val() != "")) {
			BPMNBiz.showPropertiesDialog(false, linker);
		}
		//AWS修改结束
		canvas.unbind("dblclick.edit_linker");
	});
};
/**
 * 绘制图形的数据属性
 */
Designer.painter.renderDataAttributes = function (shape, shapeBox) {
	$("#" + shape.id).children(".attr_canvas").remove();
	if (!shape.dataAttributes || shape.dataAttributes.length == 0) {
		return;
	}
	var shapeCenter = {
		x: shape.props.w / 2,
		y: shape.props.h / 2
	};
	for (var i = 0; i < shape.dataAttributes.length; i++) {
		var attr = shape.dataAttributes[i];
		if (attr.showType == "none") {
			continue;
		}
		var text = "";
		var icon = "";
		if (attr.showName) {
			text = attr.name;//16.9.29 状态文字放在在图标左边，不需要：
		}
		if (attr.showType == "text") {
			text += attr.value;
		} else if (attr.showType == "icon") {
			icon = attr.icon;
		}
		if (text == "" && icon == "") {
			continue;
		}
		renderAttribute(attr, text, icon);
	}

	function renderAttribute(attr, text, icon) {
		var horizontal = attr.horizontal;
		var vertical = attr.vertical;
		var canvas = $("<canvas id='attr_canvas_" + attr.id + "' class='attr_canvas'></canvas>").appendTo($("#" + shape.id));
		if (attr.title) {
			canvas.attr("title", attr.title);
		}
		var ctx = canvas[0].getContext("2d");
		var font = "12px ";
		font += shape.fontStyle.fontFamily;
		ctx.font = font;
		var w = ctx.measureText(text).width;
		if (attr.w) {
			w = attr.w;
		}
		if (attr.textw) {
			w = attr.textw;
		}
		var h = 20;
		if (attr.h) {
			h = attr.h;
		}
		if (attr.texth) {
			h = attr.texth;
		}
		if (icon != "" && text != "") {
			w += 20;
		}
		var x, y;
		//给x坐标加上2像素的偏移量，离线条有2像素的间隙
		if (horizontal == "mostleft") {
			x = -w - 2;
		} else if (horizontal == "leftedge") {
			x = -w / 2;
		} else if (horizontal == "left") {
			x = 2;
		} else if (horizontal == "center") {
			x = (shape.props.w - w) / 2;
		} else if (horizontal == "right") {
			x = shape.props.w - w - 2;
		} else if (horizontal == "rightedge") {
			x = shape.props.w - w / 2;
		} else if (horizontal == "rightedge2") {
			//16.9.29 状态靠右些
			x = shape.props.w - w / 2 - 10;
		} else {
			x = shape.props.w + 2;
		}
		if (vertical == "mosttop") {
			y = -h - 3;
		} else if (vertical == "topedge") {
			y = -h / 2;
		} else if (vertical == "top") {
			y = 2;
		} else if (vertical == "middle") {
			y = (shape.props.h - h) / 2;
		} else if (vertical == "bottom") {
			y = shape.props.h - h;
		} else if (vertical == "bottomedge") {
			y = shape.props.h - h / 2;
		} else {
			y = shape.props.h + 5;
		}
		//文本的坐标信息
		var textBox = {
			x: x,
			y: y,
			w: w,
			h: h
		};
		//旋转后的坐标信息
		var rotated = Utils.getRotatedBox(textBox, shape.props.angle, shapeCenter);
		canvas.attr({
			width: rotated.w.toScale(), height: rotated.h.toScale()
		});
		ctx.font = font;
		//相对于图形容器的坐标，因为之前的坐标都是相对于图形的，所以要加上图形与图形容器的偏移量
		var relativeX = (rotated.x + (shape.props.x - shapeBox.x) + 10).toScale();
		var relativeY = (rotated.y + (shape.props.y - shapeBox.y) + 10).toScale();
		canvas.css({
			left: relativeX, top: attr.modelType == "userTask" || attr.modelType == "serviceTask" || attr.modelType == null ? relativeY : (relativeY + 20)
		});
		if (attr.radius) {
			canvas.css({
				"border-radius": attr.radius + "px"
			});
		}
		ctx.scale(Designer.config.scale, Designer.config.scale);
		//围绕画布中心做旋转
		ctx.translate(rotated.w / 2, rotated.h / 2);
		ctx.rotate(shape.props.angle);
		ctx.translate(-rotated.w / 2, -rotated.h / 2);
		ctx.translate((rotated.w - textBox.w) / 2, (rotated.h - textBox.h) / 2);
		ctx.globalAlpha = shape.shapeStyle.alpha;
		if (attr.type == "link") {
			ctx.fillStyle = "#4183C4";
		} else {
			ctx.fillStyle = "#333";
		}
		ctx.textBaseline = "middle";
		ctx.fillText(text, horizontal != "rightedge2" ? 0 : 22, h / 2);
		if (icon != "") {
			if(icon.indexOf("&#")!=-1){ // iconfont
				var iconfont = icon.substring(0, icon.indexOf('|'));
				var iconColor = icon.substring(icon.indexOf('|') + 1);
				if (iconfont.indexOf('&#x') == -1 && iconfont.indexOf('&#') != -1) {
					iconfont = "&#x" + parseInt(iconfont.substring(2, iconfont.length - 1)).toString(16) + ";";
				}
				ctx.font = "17px awsui-iconfont";
				ctx.fillStyle = iconColor;
				ctx.fillText(eval(('("' + iconfont).replace('&#x', '\\u').replace(';', '') + '")'), 0, 8);
			}else{
				var location = icon;
				var image = $(".shape_img[src='" + location + "']");
				if (image.length == 0) {
					image = $("<img class='shape_img' loaded='false' src='" + location + "'/>").appendTo("#shape_img_container");
				}
				var imgW = 20;
				var imgH = 20;
				if (attr.w) {
					imgW = attr.w;
				}
				if (attr.h) {
					imgH = attr.h;
				}
				var imgT = 0;
				if (attr.imgT) {
					imgT = attr.imgT;
				}
				if (image.attr("loaded") == "true") {
					//如果图片没加载完，不执行重绘
					ctx.drawImage(image[0], horizontal != "rightedge2" ? textBox.w - imgW : 0, imgT, imgW, imgH);
				} else {
					image.bind("load.drawshape", function () {
						//如果图片没加载完，需要在图片加载完后，回调
						$(this).attr("loaded", "true");
						ctx.drawImage(image[0], horizontal != "rightedge2" ? textBox.w - imgW : 0, imgT, imgW, imgH);
					});
				}
			}
		}
		ctx.beginPath();
		ctx.rect(0, 0, w, h);
		ctx.closePath();
	}
};
/**
 * 更换图形 (变换图形时同步bpmnname)
 * @param {} targetShape
 * @param {} shapeName
 */
Model.changeShape = function (targetShape, shapeName) {
	var schemaShape = Schema.shapes[shapeName];
	targetShape.name = shapeName;
	targetShape.title = schemaShape.shapeName;
	targetShape.attribute = schemaShape.attribute;
	targetShape.dataAttributes = schemaShape.dataAttributes;
	targetShape.path = schemaShape.path;
	targetShape.textBlock = schemaShape.textBlock;
	targetShape.anchors = schemaShape.anchors;
	//AWS增加的内容开始
	//更新bpmnName属性
	targetShape.bpmnName = shapeName;
	//变更名称
	targetShape.text = schemaShape.text;
	//变更样式
	targetShape.lineStyle = schemaShape.lineStyle;
	targetShape.fillStyle = schemaShape.fillStyle;
	//AWS增加的内容结束
	Schema.initShapeFunctions(targetShape);
	Designer.painter.renderShape(targetShape);
};
/**
 * 添加多个形状
 * @param {} shapes
 */
Model.addMulti = function (shapes, popMsg) {
	if (typeof popMsg == "undefined") {
		popMsg = true;
	}
	var addShapes = [];
	for (var i = 0; i < shapes.length; i++) {
		var shape = shapes[i];
		if (shape.name != "linker") {
			shape.textBlock = shape.getTextBlock();
			//更新bpmnName属性
			shape.bpmnName = shape.name;
		} else {
			//更新bpmnName属性
			shape.bpmnName = "sequenceFlow";
		}
		addShapes.push(Utils.copy(shape));
		this.define.elements[shape.id] = Utils.copy(shape);
		//重新创建，以免互相影响
		this.persistence.elements[shape.id] = Utils.copy(shape);
		//AWS修改，给task类 和 activity类的元素设置orderindex
		OrderIndexOpt.putOrderIndexToMap(shape);
		//AWS修改结束
	}
	this.build();
	if (popMsg) {
		MessageSource.send("create", addShapes);
	}
};
/**
 * 更新多个形状定义
 * @param {} shapes
 */
Model.updateMulti = function (shapes) {
	var updateShapes = [];
	var oriShapes = [];
	for (var i = 0; i < shapes.length; i++) {
		var shape = shapes[i];
		if (shape.name != "linker") {
			shape.textBlock = shape.getTextBlock();
		}
		if (this.define.elements[shape.id]) {
			//判断更新的图形是否还存在，可能有在修改过程中被他人删除的情况
			this.define.elements[shape.id] = Utils.copy(shape);
			//添加更新以前的图形
			oriShapes.push(Utils.copy(this.getPersistenceById(shape.id)));
			//添加更新后的图形
			updateShapes.push(Utils.copy(shape));
			//持久化图形
			this.persistence.elements[shape.id] = Utils.copy(shape);
		}
	}
	this.build();
	var msgContent = {
		shapes: oriShapes,
		updates: updateShapes
	};
	MessageSource.send("update", msgContent);
};
MessageSource.submit = function (opt) {
	if (opt == "restoreVersion") {//如果当操作为恢复版本,则先执行保存操作 在执行输入新列表操作
		saveDesigner(undefined, undefined, undefined, true);
		//最后一个参数设置为true表示为单纯保存 不去关闭版本列表
	}
	if (MessageSource.batchSize == 0 && MessageSource.messages.length != 0) {
		//更新Dock窗口
		if (MessageSource.withDock) {
			Dock.update(true);
		}
		if (MessageSource.withMessage == false) {
			//如果不需要发送消息，比如在接收别人发来的消息时
			MessageSource.messages = [];
			return;
		}
		//当没有活动的批处理时，才提交
		if (MessageSource.withUndo) {
			//将事件压入撤销堆栈
			MessageSource.undoStack.push(MessageSource.messages);
		}
		if (chartId != "" && isNeedPutMessage) {
			var messagesStr = JSON.stringify(MessageSource.messages);
			putMessage(MessageSource.messages);
		}
		isSave = false;
		isNeedPutMessage = true;
		MessageSource.messages = [];
	}
};
//重写快捷键
Designer.hotkey.init = function () {
	//初始化快捷键
	var movingShapes = null;
	//在外围定义movingShapes变量，目的是在移动形状时，不重复获取
	$(document).unbind("keydown.hotkey").bind("keydown.hotkey", function (e) {
		if (e.ctrlKey && e.keyCode == 65) {
			//全选ctrl+a
			Designer.selectAll();
			e.preventDefault();
		} else if (e.keyCode == 46 || e.keyCode == 8) {
			//删除 Delete或者Backspace
			Designer.op.removeShape();
			e.preventDefault();
		} else if (e.ctrlKey && e.keyCode == 90) {
			//撤销ctrl+z
			MessageSource.undo();
			e.preventDefault();
		} else if (e.ctrlKey && e.keyCode == 89) {
			//恢复ctrl+y
			MessageSource.redo();
			e.preventDefault();
		} else if (e.ctrlKey && !e.shiftKey && e.keyCode == 67) {
			//复制ctrl+c
			//包含task类型时，禁用快捷键
			if (Designer.status == "running") {
				var selecteds = Utils.getSelected();
				for (var i = 0; i < selecteds.length; i++) {
					var task = selecteds[i];
					if (task.groupName == "task") {
						return;
					}
				}
			}
			Designer.clipboard.copy();
			e.preventDefault();
		} else if (e.ctrlKey && e.keyCode == 88) {
			//剪切ctrl+x
			//包含task类型时，禁用快捷键
			if (checkSeletedNodeType()) {
				return;
			}
			Designer.clipboard.cut();
			e.preventDefault();
		} else if (e.ctrlKey && e.keyCode == 86) {
			//粘贴ctrl+v
			//包含task类型时，禁用快捷键
			if (checkSeletedNodeType()) {
				return;
			}
			Designer.clipboard.paste();
			e.preventDefault();
		} else if (e.ctrlKey && e.keyCode == 68) {
			//复用ctrl+d
			//包含task类型时，禁用快捷键
			if (checkSeletedNodeType()) {
				return;
			}
			Designer.clipboard.duplicate();
			e.preventDefault();
		} else if (e.ctrlKey && e.shiftKey && e.keyCode == 66) {
			//格式刷ctrl+b
			Designer.clipboard.brush();
			e.preventDefault();
		} else if (e.ctrlKey && e.keyCode == 190) {
			//放大ctrl+ >
			Designer.zoomIn();
			e.preventDefault();
		} else if (e.ctrlKey && e.keyCode == 188) {
			//缩小ctrl+ <
			Designer.zoomOut();
			e.preventDefault();
		} else if (e.keyCode >= 37 && e.keyCode <= 40) {
			//移动选中的图形，上下左右
			if (movingShapes == null) {
				var selected = Utils.getSelected();
				//先获取形状的家族图形，一起移动，父级、子级、兄弟
				var familyShapes = Utils.getFamilyShapes(selected);
				selected = selected.concat(familyShapes);
				//获取包含的图形，一起移动
				var containedShapes = Utils.getContainedShapes(selected);
				selected = selected.concat(containedShapes);
				//获取吸附的图形，一起移动
				var attachedShapes = Utils.getAttachedShapes(selected);
				selected = selected.concat(attachedShapes);
				//获取选中形状上的连接线
				var outlinkers = Utils.getOutlinkers(selected);
				movingShapes = selected.concat(outlinkers);
			}
			if (movingShapes.length > 0) {
				e.preventDefault();
				//步长为10，如果按着ctrl，为微调，步长为1
				var step = 10;
				if (e.ctrlKey) {
					step = 1;
				}
				if (e.keyCode == 37) {
					//左移
					Designer.op.moveShape(movingShapes, {
						x: -step,
						y: 0
					});
				} else if (e.keyCode == 38) {
					//上移
					Designer.op.moveShape(movingShapes, {
						x: 0,
						y: -step
					});
				} else if (e.keyCode == 39) {
					//右移
					Designer.op.moveShape(movingShapes, {
						x: step,
						y: 0
					});
				} else if (e.keyCode == 40) {
					//下移
					Designer.op.moveShape(movingShapes, {
						x: 0,
						y: step
					});
				}
				$(document).unbind("keyup.moveshape").bind("keyup.moveshape", function () {
					//发生了拖动，修改定义
					Model.updateMulti(movingShapes);
					movingShapes = null;
					$(document).unbind("keyup.moveshape");
					Designer.op.hideTip();
				});
			}
		} else if (e.keyCode == 221 && e.ctrlKey) {
			//顶层、上移一层ctrl+]
			var type = "front";
			if (e.shiftKey) {
				type = "forward";
			}
			Designer.layerShapes(type);
		} else if (e.keyCode == 219 && e.ctrlKey) {
			//底层、下移一层ctrl+[
			var type = "back";
			if (e.shiftKey) {
				type = "backward";
			}
			Designer.layerShapes(type);
		} else if (e.keyCode == 71 && e.ctrlKey) {
			/*e.preventDefault();
			 //组合、取消组合ctrl+G
			 if (e.shiftKey) {
			 Designer.ungroup();
			 } else {
			 Designer.group();
			 }*/
		} else if (e.keyCode == 76 && e.ctrlKey) {
			e.preventDefault();
			//锁定、解锁ctrl+L
			if ($("#hasDerive").val() != "true" && $("#tplSource").val() == "") {
				if (e.shiftKey) {
					Designer.unlockShapes();
				} else {
					Designer.lockShapes();
				}
			}
		} else if (e.keyCode == 18) {
			//Alt，可拖动画布
			Designer.op.changeState("drag_canvas");
		} else if (e.keyCode == 27) {
			//Esc
			if (!Designer.op.state) {
				Utils.unselect();
				$(".menu.list").hide();
				$(".menu").hide();
				$(".color_picker").hide();
				//AWS添加的内容
				$(".dock_view").hide();
				//强制显示导航小窗口
				$(".dock_view_navigator").show();
				//关闭格式刷相关内容
				$("#bar_brush").button("unselect");
				$("#designer_op_help").hide();
				$(document).unbind("keydown.cancelbrush");
				Utils.selectCallback = null;
				$("#bar_brush").button("disable");
			} else if (Designer.op.state == "creating_free_text" || Designer.op.state == "creating_free_linker") {
				Designer.op.resetState();
			}
			/**关闭窗口属性窗口**/
			$('#dialog_properties').dialog('close');
			$('#dialog_wf_doc').dialog('close');
			$('#dialog_bpmn').dialog('close');
			$('#dialog_wf_version').dialog('close');
		} else if (e.keyCode == 84 && !e.ctrlKey) {
			//T，插入文本
			$(".menu.list").hide();
			Designer.op.changeState("creating_free_text");
		} else if (e.keyCode == 73 && !e.ctrlKey) {
			//I，插入图片
			// $(".menu.list").hide();
			// UI.showImageSelect(function(fileId, w, h) {
			// UI.insertImage(fileId, w, h);
			// });
			// $("#designer_contextmenu").hide();
		} else if (e.keyCode == 76 && !e.ctrlKey) {
			//T，插入文本
			$(".menu.list").hide();
			Designer.op.changeState("creating_free_linker");
			$("#designer_contextmenu").hide();
		} else if (e.keyCode == 66 && e.ctrlKey) {
			//Ctrl + B，加粗
			var selectedIds = Utils.getSelectedIds();
			if (selectedIds.length > 0) {
				var shape = Model.getShapeById(selectedIds[0]);
				Designer.setFontStyle({
					bold: !shape.fontStyle.bold
				});
				UI.update();
			}
			e.preventDefault();
		} else if (e.keyCode == 73 && e.ctrlKey) {
			//Ctrl + I，斜体
			var selectedIds = Utils.getSelectedIds();
			if (selectedIds.length > 0) {
				var shape = Model.getShapeById(selectedIds[0]);
				Designer.setFontStyle({
					italic: !shape.fontStyle.italic
				});
				UI.update();
			}
			e.preventDefault();
		} else if (e.keyCode == 85 && e.ctrlKey) {
			//Ctrl + U，下划线
			var selectedIds = Utils.getSelectedIds();
			if (selectedIds.length > 0) {
				var shape = Model.getShapeById(selectedIds[0]);
				Designer.setFontStyle({
					underline: !shape.fontStyle.underline
				});
				UI.update();
			}
			e.preventDefault();
		} else if (e.keyCode == 32 && !e.ctrlKey) {
			//空格，编辑文本
			var selectedIds = Utils.getSelectedIds();
			if (selectedIds.length == 1) {
				var shape = Model.getShapeById(selectedIds[0]);
				Designer.op.editShapeText(shape);
			}
			e.preventDefault();
		} else if (e.shiftKey && e.keyCode == 80) {
			//添加打开全局属性的和节点属性的快捷键   Shift+P
			BPMNBiz.showPropertiesDialog();
		} else if (e.keyCode == 121) {
			//F10，进入演示视图
			e.preventDefault();
			Dock.enterPresentation();
		}
	});
	$("input,textarea,select").die().live("keydown.hotkey", function (e) {
		//阻止冒泡
		e.stopPropagation();
	});
};
Designer.initialize.initModel = function () {
	Model.define = {
		page: Utils.copy(definition.page),
		elements: {}
	};
	Model.persistence = {
		page: Utils.copy(definition.page),
		elements: {}
	};
};
/**
 * 初始化布局
 */
Designer.initialize.initLayout = function () {
	//Init designer layout.
	$(window).bind("resize.designer", function () {
		var height = $(window).height() - $("#designer_header").outerHeight() - $("#designer_footer").outerHeight();
		try {
			if (processDesignerOpenByTab == "true") {
				height = height - 45;
			}
		} catch (e) {
		}
		$(".layout").height(height);
		if ($("#demo_signup").length) {
			$("#designer_layout").height(height - $("#demo_signup").outerHeight());
		}
	});
	$(window).trigger("resize.designer");
}

Designer.painter.renderShape = function (shape) {
    if (shape.name == "linker") {
        this.renderLinker(shape);
        return;
    }
    //AWS修改，调整已经存在的图形的背景，边框
    //定义元素颜色
    if (shape && typeof(ExtColorUtil) != "undefined") {
        ExtColorUtil.setShapeProperties(shape);
    }
    //AWS修改结束
    var shapeBox = $("#" + shape.id);
    if (shapeBox.length == 0) {
        //如果不存在，要执行创建
        var superCanvas = $("#designer_canvas");
        shapeBox = $("<div id='" + shape.id + "' class='shape_box'><canvas class='shape_canvas'></canvas></div>").appendTo(superCanvas);
    }
    //得到图形旋转后的矩形边界
    var box = Utils.getShapeBox(shape);
    //修改图形画布的宽高，坐标等信息
    var canvasWidth = (box.w + 20).toScale();
    var canvasHeight = (box.h + 20).toScale();
    shapeBox.find(".shape_canvas").attr({
        width: canvasWidth,
        height: canvasHeight
    });
    shapeBox.css({
        left: (box.x - 10).toScale() + "px",
        top: (box.y - 10).toScale() + "px",
        width: canvasWidth,
        height: canvasHeight
    });
    //对图形执行绘制
    var ctx = shapeBox.find(".shape_canvas")[0].getContext("2d");
    ctx.clearRect(0, 0, shape.props.w + 20, shape.props.h + 20);
    ctx.scale(Designer.config.scale, Designer.config.scale);
    ctx.translate(10, 10);
    ctx.translate(shape.props.x - box.x, shape.props.y - box.y);
    ctx.translate(shape.props.w / 2, shape.props.h / 2);
    ctx.rotate(shape.props.angle);
    ctx.translate(-(shape.props.w / 2), -(shape.props.h / 2));
    var style = shape.lineStyle;
    ctx.globalAlpha = shape.shapeStyle.alpha;
    ctx.lineJoin = "round";
    this.renderShapePath(ctx, shape);
    //绘制BPMN Marker
    this.renderMarkers(ctx, shape);
//			//再绘制一节，用来响应鼠标，默认为画法最后一节
    var paths = shape.getPath();
    var respondPath = Utils.copy(paths[paths.length - 1]);
    respondPath.fillStyle = {type: "none"};
    respondPath.lineStyle = {lineWidth: 0};
    var respondPaths = [respondPath];
    this.renderPath(ctx, shape, respondPaths);
    //绘制文本
    this.renderText(shape, box);
    this.renderDataAttributes(shape, box);
}

/**
 * 获取容器图形中包含的图形（未选中的）
 * @param {} shapes
 */
Utils.getContainedShapes = function (shapes) {
	var containedShapes = [];
	var containedIds = [];
	for (var i = 0; i < shapes.length; i++) {
		var shape = shapes[i];
		if (shape.name != "linker" && shape.attribute && shape.attribute.container) {
			var shapeContained = getContained(shape);
			containedShapes = containedShapes.concat(shapeContained);
		}
	}

	/**
	 * 获取一个容器图形包含的图形
	 */
	function getContained(shape) {
		var contained = [];
		for (var i = Model.orderList.length - 1; i >= 0; i--) {
			var shapeId = Model.orderList[i].id;
			//不是自己，并且没有选中，并且不是容器
			if (shape.id != shapeId && !Utils.isSelected(shapeId) && containedIds.indexOf(shapeId) < 0) {
				var testShape = Model.getShapeById(shapeId);
				//并且不是容器
				if (!testShape.attribute || typeof testShape.attribute.container == "undefined" || testShape.attribute.container == false || testShape.name == 'callActivityCallingProcess') {
					//并且不是家族图形
					if (!Utils.isFamilyShape(testShape, shape)) {
						//被判断图形的中心为依据
						var rotatedProps = Utils.getShapeBox(testShape);
						if (Utils.rectInRect(rotatedProps, shape.props)) {
							contained.push(testShape);
							containedIds.push(shapeId);
						}
					}
				}
			}
		}
		return contained;
	}

	return containedShapes;
};
